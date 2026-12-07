import "server-only";
import { createTransport } from "nodemailer";

type SmtpCredentials = { user: string; pass: string };
type TransactionalEmail = {
  fromEmail: string;
  fromName: string;
  toEmail: string;
  subject: string;
  textContent: string;
  htmlContent?: string;
};

export function getBrevoSmtpCredentials(): SmtpCredentials | null {
  const { BREVO_SMTP_USER: user, BREVO_SMTP_KEY: pass } = process.env;
  return user && pass ? { user, pass } : null;
}

export async function sendBrevoSmtp(auth: SmtpCredentials, message: TransactionalEmail, timeoutMs: number) {
  const signal = AbortSignal.timeout(timeoutMs);
  const transport = createTransport({
    host: "smtp-relay.brevo.com",
    port: 465,
    secure: true,
    auth,
    connectionTimeout: timeoutMs,
    greetingTimeout: timeoutMs,
    socketTimeout: timeoutMs,
  });

  try {
    const mail = {
      from: { name: message.fromName, address: message.fromEmail },
      to: { name: "", address: message.toEmail },
      subject: message.subject,
      text: message.textContent,
      html: message.htmlContent,
      disableFileAccess: true,
      disableUrlAccess: true,
      signal,
    };
    const result = await transport.sendMail(mail);
    if (result.accepted.length === 1) return { outcome: "success" } as const;
    return { outcome: "failed", errorCode: "smtp_error" } as const;
  } catch (error) {
    const responseCode = (error as { responseCode?: unknown } | null)?.responseCode;
    if (typeof responseCode === "number") console.error("brevo_smtp_response_error", responseCode);
    return { outcome: "failed", errorCode: signal.aborted ? "timeout" : "smtp_error" } as const;
  } finally {
    transport.close();
  }
}
