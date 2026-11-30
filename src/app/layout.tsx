import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Mono, Atkinson_Hyperlegible_Next } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

/**
 * Atkinson Hyperlegible, drawn by the Braille Institute so no two letters can
 * be confused. The mono sets names, labels and lists; Next sets long prose.
 */
const mono = Atkinson_Hyperlegible_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "600"] });
const prose = Atkinson_Hyperlegible_Next({
  variable: "--font-prose",
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: site.description,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e0e" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${mono.variable} ${prose.variable}`}>
      <body>
        <main className="page">{children}</main>
      </body>
    </html>
  );
}
