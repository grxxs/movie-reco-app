import type { Metadata } from "next";
import { TikTok_Sans } from "next/font/google";
import Footer from "./components/layout/footer";
import Header from "./components/layout/header";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Watchly", template: "%s | Watchly" },
};

const tiktok = TikTok_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-tiktok",
  fallback: ["system-ui", "sans-serif"],
  adjustFontFallback: false,
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl" className={tiktok.variable}>
      <body className="group/body flex min-h-dvh flex-col bg-page font-sans text-main">
        <Header />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
