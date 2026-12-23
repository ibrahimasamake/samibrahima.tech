import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/layout/json-ld";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { profile, siteConfig } from "@/data/profile";
import { t, type Locale } from "@/lib/i18n";
import { businessJsonLd, graph, personJsonLd, websiteJsonLd } from "@/lib/seo";
import "@/app/globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

const titles: Record<Locale, { title: string; description: string }> = {
  en: { title: siteConfig.title, description: siteConfig.description },
  fr: {
    title: "Ibrahima Samake — Développement web, mobile et logiciels sur mesure",
    description:
      "Développement logiciel mené par son fondateur : sites web, applications web et mobiles, logiciels de gestion sur mesure, e-commerce, cloud, DevOps et IA. De l’idée à la mise en production.",
  },
};

export function siteTitle(locale: Locale) {
  return titles[locale];
}

/** Site-wide metadata for a language; pages override title, description and URLs. */
export function rootMetadata(locale: Locale): Metadata {
  const { title, description } = titles[locale];
  const home = locale === "fr" ? "/fr/" : "/";
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: title, template: `%s · ${profile.brand}` },
    description,
    applicationName: profile.brand,
    authors: [{ name: profile.name, url: siteConfig.url }],
    creator: profile.name,
    alternates: { canonical: home, types: { "application/rss+xml": "/blog/rss.xml" } },
    openGraph: {
      type: "website",
      siteName: profile.brand,
      locale: t(locale).ogLocale,
      url: home,
      title,
      description,
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [siteConfig.ogImage] },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false },
  };
}

export const rootViewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08090b" },
    { media: "(prefers-color-scheme: light)", color: "#f7f7f8" },
  ],
  colorScheme: "dark light",
};

/** <html> and <body> for one language: header, footer, WhatsApp button and site-wide JSON-LD. */
export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const d = t(locale);
  return (
    <html lang={d.htmlLang} className={`${geistSans.variable} ${geistMono.variable} dark antialiased`} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {d.skip}
        </a>
        <ThemeProvider>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter locale={locale} />
          <WhatsAppButton locale={locale} />
        </ThemeProvider>
        <JsonLd data={graph(businessJsonLd(), personJsonLd(), websiteJsonLd())} />
      </body>
    </html>
  );
}
