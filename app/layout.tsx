import type { Metadata, Viewport } from "next";
import { Fraunces, Newsreader, JetBrains_Mono } from "next/font/google";
import { cn } from "@/lib/cn";
import { ngoJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { SiteFooter } from "@/components/sections/SiteFooter";
import "./globals.css";

// Editorial display serif — variable font with optical-size and SOFT axes.
const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-display",
});

// Long-form body slab-serif optimised for reading.
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-body",
});

// Monospace — numbers, eyebrows, metadata.
const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.shortName}`,
  },
  description:
    "SVANT India is a non-profit established 2010, running UDDAN (Change Management For All), UTTHAN (Women Empowerment & Health), and PEHCHAN (Environment & Dairy). 22,000+ trained across schools, colleges, PSUs, and government.",
  keywords: [
    "SVANT India",
    "UDDAN",
    "Change Management",
    "Indian NGO",
    "education NGO",
    "career counselling",
    "psychometric test",
    "women empowerment",
  ],
  authors: [{ name: "Rashmi Ranjan" }, { name: "Shalini Ranjan" }],
  category: "Non-profit",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#faf6ee",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        fraunces.variable,
        newsreader.variable,
        jetBrainsMono.variable,
      )}
    >
      <body className="paper-texture">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ngoJsonLd()) }}
        />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
