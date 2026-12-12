import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Figtree } from "next/font/google";
import "./globals.css";

// UI sans: one family carries the whole interface (see globals.css).
const sans = Figtree({
  variable: "--font-atelier-sans",
  subsets: ["latin"],
  display: "swap",
});

// Display serif: wordmark and editorial headlines only.
const display = Cormorant_Garamond({
  variable: "--font-atelier-display",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atelier Store",
  description: "Atelier Store",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-canvas text-ink">
        {children}
      </body>
    </html>
  );
}
