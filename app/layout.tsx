import type { Metadata } from "next";
import { TasteProvider } from "@/components/store";
import { Header, Footer } from "@/components/chrome";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "BCLIQUOR | A world to discover", template: "%s | BCLIQUOR discovery" },
  description: "An illustrative wine discovery prototype. Discover what you love, one question at a time. For adults 19+.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><TasteProvider><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/></TasteProvider></body></html>;
}
