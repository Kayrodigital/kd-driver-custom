import type { Metadata } from "next";
import { kdriveFontClasses } from "@/app/fonts/kdrive-fonts";
import "./design-preview.css";

export const metadata: Metadata = {
  title: "Direction artistique | KDRIVE",
  description: "Maquette de validation — design system et variantes de page d’accueil.",
  robots: { index: false, follow: false },
};

export default function DesignPreviewLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className={`kd-preview ${kdriveFontClasses}`}>{children}</div>;
}
