import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Toaster } from "@/components/ui/toast";
import { LocaleProvider } from "@/lib/i18n/locale-provider";
import "@/styles/globals.css";

const jakarta = localFont({
  src: "../fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

// Latin Extended carries the rupee sign. Loaded only when a glyph needs it.
const jakartaExt = localFont({
  src: "../fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2",
  variable: "--font-jakarta-ext",
  weight: "200 800",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: { default: "Gym owner dashboard", template: "%s | Gym owner dashboard" },
  description: "Manage members, plans, fees and attendance for your gym.",
};

export const viewport: Viewport = {
  // Browser chrome color must be a literal value; it mirrors --background.
  // eslint-disable-next-line no-restricted-syntax
  themeColor: "#FAFAF8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jakartaExt.variable}`}>
      <body>
        <LocaleProvider>
          {children}
          <Toaster />
        </LocaleProvider>
      </body>
    </html>
  );
}
