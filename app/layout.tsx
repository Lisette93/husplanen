import type { Metadata, Viewport } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  // Gör delningsbildens adress (opengraph-image, twitter-image) absolut.
  metadataBase: new URL("https://husplanen.vercel.app"),
  title: "Husplanen",
  description: "Husplanen — håller koll på huset, tillsammans.",
};

/** Webbläsarens färg utanför installerat läge — samma som theme_color i manifest.ts. */
export const viewport: Viewport = {
  themeColor: "#3a5a40",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="sv"
      className={`${fraunces.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bakgrund font-sans text-text">
        {children}
      </body>
    </html>
  );
}
