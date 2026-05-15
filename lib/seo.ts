import type { Metadata } from "next";
import { site } from "./site";

interface PageSeoInput {
  title: string;
  description: string;
  path?: string;
  /** Image relative to /public — defaults to og default. */
  image?: string;
}

/**
 * Build a Next.js `Metadata` object with consistent defaults.
 * Per-page titles are wrapped as "<title> · SVANT India".
 */
export function pageMetadata({
  title,
  description,
  path = "/",
  image = "/og-default.png",
}: PageSeoInput): Metadata {
  const url = new URL(path, site.url).toString();
  const fullTitle =
    title === site.shortName ? title : `${title} · ${site.shortName}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: site.shortName,
      title: fullTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

/**
 * JSON-LD for the NGO entity. Used in the root layout so every page advertises it.
 */
export function ngoJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    foundingDate: "2010-08",
    description:
      "A non-profit established 2010, running UDDAN (Change Management For All), UTTHAN (Women Empowerment & Health), and PEHCHAN (Environment & Dairy). Registered under the Government of Jharkhand.",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Vill. Arara Garh, P.O. Dharhara, P.S. Hajipur Sadar",
      addressLocality: "Vaishali",
      addressRegion: "Bihar",
      postalCode: "844117",
      addressCountry: "IN",
    },
    contactPoint: site.contact.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone,
      contactType: "general",
    })),
    email: site.contact.emails,
    sameAs: [
      site.social.linkedinOrg,
      site.social.facebookPage,
      site.social.youtube,
      site.social.legacyBlog,
    ],
  };
}
