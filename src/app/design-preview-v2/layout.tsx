import { kdriveFontClasses } from "@/app/fonts/kdrive-fonts";
import "./design-preview-v2.css";

export const metadata = {
  robots: { index: false, follow: false },
};

export default function DesignPreviewV2Layout({ children }: { children: React.ReactNode }) {
  return <div className={`kdv2 ${kdriveFontClasses}`}>{children}</div>;
}
