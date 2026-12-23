/**
 * English / French. English pages live at "/…", French pages at "/fr/…"
 * with the same slugs, so switching language only adds or removes "/fr".
 * The blog is English only.
 */
export type Locale = "en" | "fr";

export const locales: Locale[] = ["en", "fr"];

/** Prefixes a site path for the locale: ("fr", "/services/") -> "/fr/services/". */
export function localePath(locale: Locale, path: string) {
  if (locale === "en") return path;
  if (path.startsWith("http") || path.startsWith("mailto:") || path.startsWith("/blog") || path.startsWith("/cv/")) return path;
  if (path.endsWith(".html")) return path.startsWith("/fr/") ? path : `/fr${path}`;
  return path === "/" ? "/fr/" : `/fr${path}`;
}

/** The locale a pathname belongs to. */
export function localeOf(pathname: string): Locale {
  return pathname === "/fr" || pathname.startsWith("/fr/") ? "fr" : "en";
}

/** The same page in the other language. The English-only blog maps to the French home page. */
export function otherLanguagePath(pathname: string) {
  if (localeOf(pathname) === "fr") {
    const rest = pathname.replace(/^\/fr/, "");
    return rest === "" ? "/" : rest;
  }
  if (pathname.startsWith("/blog")) return "/fr/";
  return pathname === "/" ? "/fr/" : `/fr${pathname}`;
}

const en = {
  htmlLang: "en",
  ogLocale: "en_US",
  skip: "Skip to content",
  home: "Home",
  nav: {
    services: "Services",
    work: "Work",
    process: "Process",
    blog: "Blog",
    about: "About",
    contact: "Contact",
  },
  startProject: "Start your project",
  startAProject: "Start a project",
  menu: { open: "Open menu", close: "Close menu", label: "Menu", main: "Main", mobile: "Mobile" },
  language: { switchTo: "Français", switchLabel: "Lire ce site en français", short: "FR" },
  theme: { toLight: "Switch to light theme", toDark: "Switch to dark theme", light: "Light theme", dark: "Dark theme" },
  logoLabel: "Ibrahima Samake, home",
  breadcrumb: "Breadcrumb",
  footer: {
    blurb: (positioning: string, basedIn: string) =>
      `${positioning}. Websites, mobile apps and custom software, from idea to production. Working remotely from ${basedIn}.`,
    services: "Services",
    studio: "Studio",
    elsewhere: "Elsewhere",
    rights: "All rights reserved.",
    privacy: "Privacy policy",
    noCookies: "No tracking cookies",
    made: "Made in Bamako & Bengaluru",
  },
  cta: {
    title: "Got an idea that keeps you up at night?",
    text: "Tell us about it. You get a clear, friendly answer on scope, timeline and cost, usually within two working days. Worst case, you get free advice.",
    email: "Email",
  },
  cards: {
    learnMore: "Learn more",
    readCaseStudy: "Read case study",
    technologies: "Technologies",
    readPost: "Read the post",
    minRead: "min read",
    takeALook: "Take a look",
  },
  context: {
    "Own product": "Own product",
    "Client project": "Client project",
    "Team project": "Team project",
    "Training project": "Training project",
  } as Record<string, string>,
  tech: {
    live: "Used in live products",
    project: "Used in delivered team or training projects",
    liveSr: "(used in live products)",
    projectSr: "(used in projects)",
  },
  youGet: "You get: ",
  showcase: {
    sougba: "Sougba marketplace case study",
    sougbaAlt: "Sougba marketplace home page with product categories and the most viewed products in Bamako",
    nafas: "Nafas Perfumes case study",
    nafasAlt: "Nafas Perfumes online shop on a phone",
    bamako: "Live in Bamako",
    bengaluru: "Live in Bengaluru",
  },
  whatsapp: {
    label: "Chat on WhatsApp",
    message: "Hello! I found your website and I would like to talk about a project.",
  },
  form: {
    optional: "(optional)",
    sending: "Sending…",
    almostThere: "Almost there",
    honeypot: "Leave this field empty",
    privacyLink: "privacy policy",
  },
  mail: {
    bot: "Thank you. Your message has been received.",
    opened: (email: string) =>
      `Your email app should now open with your message ready. Just press send. Nothing opened? Write to ${email}.`,
    failed: (email: string) =>
      `The form service did not answer, so your email app should now open with your message ready. Just press send. Nothing opened? Write to ${email}.`,
  },
  errors: {} as Record<string, string>,
};

export type Dictionary = typeof en;

const fr: Dictionary = {
  htmlLang: "fr",
  ogLocale: "fr_FR",
  skip: "Aller au contenu",
  home: "Accueil",
  nav: {
    services: "Services",
    work: "Réalisations",
    process: "Méthode",
    blog: "Blog (EN)",
    about: "À propos",
    contact: "Contact",
  },
  startProject: "Démarrer votre projet",
  startAProject: "Démarrer un projet",
  menu: { open: "Ouvrir le menu", close: "Fermer le menu", label: "Menu", main: "Principal", mobile: "Mobile" },
  language: { switchTo: "English", switchLabel: "Read this site in English", short: "EN" },
  theme: { toLight: "Passer au thème clair", toDark: "Passer au thème sombre", light: "Thème clair", dark: "Thème sombre" },
  logoLabel: "Ibrahima Samake, accueil",
  breadcrumb: "Fil d’Ariane",
  footer: {
    blurb: (_positioning: string, basedIn: string) =>
      `Ingénierie logicielle et développement de produits numériques. Sites web, applications mobiles et logiciels sur mesure, de l’idée à la mise en production. En télétravail depuis ${basedIn}.`,
    services: "Services",
    studio: "Studio",
    elsewhere: "Ailleurs",
    rights: "Tous droits réservés.",
    privacy: "Confidentialité",
    noCookies: "Aucun cookie de suivi",
    made: "Fait à Bamako et Bengaluru",
  },
  cta: {
    title: "Une idée qui vous empêche de dormir ?",
    text: "Racontez-la-nous. Vous recevez une réponse claire et sympathique sur le périmètre, le délai et le coût, en général sous deux jours ouvrés. Au pire, vous repartez avec des conseils gratuits.",
    email: "Écrire à",
  },
  cards: {
    learnMore: "En savoir plus",
    readCaseStudy: "Lire l’étude de cas",
    technologies: "Technologies",
    readPost: "Lire l’article (EN)",
    minRead: "min de lecture",
    takeALook: "Jeter un œil",
  },
  context: {
    "Own product": "Produit maison",
    "Client project": "Projet client",
    "Team project": "Projet d’équipe",
    "Training project": "Projet de formation",
  },
  tech: {
    live: "Utilisé en production",
    project: "Utilisé dans des projets d’équipe ou de formation livrés",
    liveSr: "(utilisé en production)",
    projectSr: "(utilisé en projet)",
  },
  youGet: "Vous recevez : ",
  showcase: {
    sougba: "Étude de cas de la marketplace Sougba",
    sougbaAlt: "Page d’accueil de la marketplace Sougba avec les catégories et les produits les plus vus à Bamako",
    nafas: "Étude de cas Nafas Perfumes",
    nafasAlt: "La boutique en ligne Nafas Perfumes sur un téléphone",
    bamako: "En ligne à Bamako",
    bengaluru: "En ligne à Bengaluru",
  },
  whatsapp: {
    label: "Discuter sur WhatsApp",
    message: "Bonjour ! J’ai vu votre site et j’aimerais parler d’un projet.",
  },
  form: {
    optional: "(facultatif)",
    sending: "Envoi…",
    almostThere: "Presque fini",
    honeypot: "Laissez ce champ vide",
    privacyLink: "politique de confidentialité",
  },
  mail: {
    bot: "Merci. Votre message a bien été reçu.",
    opened: (email: string) =>
      `Votre application e-mail devrait s’ouvrir avec votre message prêt. Il ne reste qu’à appuyer sur envoyer. Rien ne s’est ouvert ? Écrivez à ${email}.`,
    failed: (email: string) =>
      `Le service de formulaire n’a pas répondu, votre application e-mail devrait donc s’ouvrir avec votre message prêt. Il ne reste qu’à appuyer sur envoyer. Rien ne s’est ouvert ? Écrivez à ${email}.`,
  },
  // Field errors, keyed by field name (the English messages live in lib/validation.ts).
  errors: {
    projectType: "Choisissez un type de projet.",
    description: "Dites-nous-en un peu plus (au moins 30 caractères, au plus 4 000).",
    budget: "Choisissez une fourchette de budget.",
    timeline: "Choisissez un délai.",
    fullName: "Indiquez votre nom.",
    email: "Indiquez une adresse e-mail valide.",
    whatsapp: "Indiquez un numéro valide, avec l’indicatif du pays.",
    country: "Indiquez votre pays.",
    consent: "Acceptez la note de confidentialité pour continuer.",
    subject: "Ajoutez un objet.",
    message: "Écrivez au moins 20 caractères.",
    businessName: "Ce nom est trop long.",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, fr };

export function t(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Replaces English validation messages with the locale's, field by field. */
export function localizeErrors(locale: Locale, errors: Record<string, string>) {
  if (locale === "en") return errors;
  const dict = dictionaries[locale].errors;
  return Object.fromEntries(Object.entries(errors).map(([k, v]) => [k, dict[k] ?? v]));
}

export function mainNavFor(locale: Locale) {
  const n = dictionaries[locale].nav;
  return [
    { label: n.services, href: localePath(locale, "/services/") },
    { label: n.work, href: localePath(locale, "/projects/") },
    { label: n.process, href: localePath(locale, "/process/") },
    { label: n.blog, href: "/blog/" },
    { label: n.about, href: localePath(locale, "/about/") },
    { label: n.contact, href: localePath(locale, "/contact/") },
  ];
}
