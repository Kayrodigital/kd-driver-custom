import { kdriveFontClasses } from "@/app/fonts/kdrive-fonts";
import { MobileActionBar } from "@/components/booking/kd/mobile-action-bar";
import "../design-preview/design-preview.css";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`kd-preview ${kdriveFontClasses}`}>
      {children}
      <MobileActionBar />
    </div>
  );
}
