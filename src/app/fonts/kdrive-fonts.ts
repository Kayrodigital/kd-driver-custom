import localFont from "next/font/local";

const display = localFont({
  src: [
    { path: "./cormorant-garamond.woff2", weight: "400 700", style: "normal" },
    { path: "./cormorant-garamond-italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--kd-font-display",
  display: "swap",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

const sans = localFont({
  src: "./inter.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--kd-font-sans",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

export const kdriveFontClasses = `${display.variable} ${sans.variable}`;
