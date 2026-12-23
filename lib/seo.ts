import type { Metadata } from "next";
import { profile, siteConfig, socialLinks } from "@/data/profile";
import { localePath, t, type Locale } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/utils";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  image?: { url: string; width: number; height: number; alt: string };
  type?: "website" | "article";
  /** Page language. `path` is always the English path; French pages get "/fr" added. */
  locale?: Locale;
};

/** Consistent title, description, canonical, Open Graph and Twitter tags. */
export function pageMetadata({ title, description, path: rawPath, image, type = "website", locale = "en" }: PageMeta): Metadata {
  // Static hosting serves every page as /path/, so canonical URLs end with a slash.
  const enPath = rawPath.endsWith("/") ? rawPath : `${rawPath}/`;
  const path = localePath(locale, enPath);
  // Every page except the English-only blog exists in both languages.
  const bilingual = !enPath.startsWith("/blog");
  // Fall back to the generated site-wide preview so every page has a share image.
  const images = [image ?? { url: "/og.png", width: 1200, height: 630, alt: title }];
  return {
    title,
    description,
    alternates: {
      canonical: path,
      ...(bilingual ? { languages: { en: enPath, fr: localePath("fr", enPath), "x-default": enPath } } : {}),
    },
    openGraph: {
      type,
      url: path,
      title,
      description,
      siteName: profile.brand,
      locale: t(locale).ogLocale,
      ...(bilingual ? { alternateLocale: locale === "fr" ? "en_US" : "fr_FR" } : {}),
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.map((i) => i.url),
    },
  };
}

const ORG_ID = `${siteConfig.url}/#business`;
const PERSON_ID = `${siteConfig.url}/#ibrahima`;

export function personJsonLd() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    jobTitle: "Founder & software engineer",
    url: siteConfig.url,
    image: absoluteUrl(profile.portrait.src),
    email: `mailto:${profile.email}`,
    knowsLanguage: ["en", "fr", "bm"],
    alumniOf: ["CMR University", "SUP IGA – Institut Supérieur du Génie Appliqué"],
    knowsAbout: [
      "Web development",
      "Mobile app development",
      "Custom software development",
      "E-commerce",
      "Cloud computing",
      "DevOps",
      "Kubernetes",
      "Artificial intelligence",
    ],
    sameAs: socialLinks.map((s) => s.href),
    worksFor: { "@id": ORG_ID },
  };
}

/** The business offering. No street address: remote services only. */
export function businessJsonLd() {
  return {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: `${profile.brand} — Software development`,
    url: siteConfig.url,
    description: siteConfig.description,
    image: absoluteUrl("/og.png"),
    email: profile.email,
    founder: { "@id": PERSON_ID },
    areaServed: "Worldwide",
    availableLanguage: ["English", "French"],
    knowsAbout: ["Next.js", "Angular", "Flutter", "Spring Boot", "Kubernetes", "AWS"],
    sameAs: socialLinks.map((s) => s.href),
  };
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: profile.brand,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path.endsWith("/") ? it.path : `${it.path}/`),
    })),
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
