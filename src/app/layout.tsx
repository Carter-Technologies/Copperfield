import { Inter, Space_Grotesk } from "next/font/google";
import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Copperfield",
    template: "%s · Copperfield",
  },
  description:
    "Copperfield builds products and services for health, lifestyle, careers, focus, and education.",
  metadataBase: new URL("https://www.copperfield.ie"),
};

export const viewport: Viewport = {
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IE"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full`}
    >
      <body className="site-grid min-h-full font-sans text-text antialiased">
        <div className="flex min-h-full flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
