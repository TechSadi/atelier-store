import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Figtree } from "next/font/google";
import { SiteFooter } from "@/components/site/site-footer";
import { AnnouncementBar, SiteHeader } from "@/components/site/site-header";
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
  title: {
    default: "Atelier — Ready-to-wear, Leather Goods & Fine Jewellery",
    template: "%s | Atelier",
  },
  description:
    "Discover Atelier: tailoring, evening wear, handcrafted leather goods and fine jewellery, made by hand in Florence. Complimentary shipping and returns.",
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
        <a
          href="#main"
          className="btn btn-primary fixed top-2 left-2 z-50 -translate-y-24 focus-visible:translate-y-0"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
