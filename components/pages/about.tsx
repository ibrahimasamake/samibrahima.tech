import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { TechExpertise } from "@/components/sections/tech-expertise";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";
import { getCertificates, getTimeline } from "@/data/content";
import { timelineKindFr } from "@/data/fr/content";
import { profile } from "@/data/profile";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const copy = {
  en: {
    title: "About the founder",
    description:
      "Ibrahima Samake: founder of Sougba and SAM Informatique Mali, full-stack and DevOps engineer building web, mobile and cloud software for businesses since 2018.",
    alt: profile.aboutPortrait.alt,
    crumb: "About",
    h1: "The story behind the work.",
    basedInLabel: "Based in",
    basedIn: profile.basedIn,
    languagesLabel: "Languages",
    languages: profile.languages.join(", "),
    howTitle: "The way we like to work",
    build: "Let's build something",
    journeyEyebrow: "Experience & learning",
    journeyTitle: "The journey so far",
    journeyLead: "Work, products, studies and a prize along the way.",
    certificates: "Certificates",
    expertiseEyebrow: "Technical expertise",
    expertiseTitle: "The toolbox",
    expertiseLead: "Production experience is separated from project and training work, so you know exactly what to expect.",
  },
  fr: {
    title: "À propos du fondateur",
    description:
      "Ibrahima Samake : fondateur de Sougba et de SAM Informatique Mali, ingénieur full-stack et DevOps qui construit des logiciels web, mobiles et cloud pour les entreprises depuis 2018.",
    alt: "Ibrahima Samake en chemise noire, le menton posé sur la main",
    crumb: "À propos",
    h1: "L’histoire derrière le travail.",
    basedInLabel: "Basé à",
    basedIn: "Bengaluru (Inde) et Bamako (Mali)",
    languagesLabel: "Langues",
    languages: "Anglais, français, bambara",
    howTitle: "Notre façon de travailler",
    build: "Construisons quelque chose",
    journeyEyebrow: "Parcours et formation",
    journeyTitle: "Le chemin jusqu’ici",
    journeyLead: "Du travail, des produits, des études et un prix en route.",
    certificates: "Certificats",
    expertiseEyebrow: "Expertise technique",
    expertiseTitle: "La boîte à outils",
    expertiseLead: "L’expérience en production est séparée des projets et des formations, pour que vous sachiez exactement à quoi vous attendre.",
  },
};

export function aboutMetadata(locale: Locale) {
  const c = copy[locale];
  return pageMetadata({
    title: c.title,
    description: c.description,
    path: "/about",
    locale,
    image: { url: profile.aboutPortrait.src, width: profile.aboutPortrait.width, height: profile.aboutPortrait.height, alt: c.alt },
  });
}

function StoryEn() {
  return (
    <>
      <p className="text-xl text-fg/90">
        Most small shops in Bamako and Bengaluru still run on WhatsApp, a notebook and memory. They are good businesses. They are just
        invisible online, and they rarely know exactly what is left in stock. That is the problem this work keeps coming back to.
      </p>
      <p>
        It started in {profile.since} with <strong className="font-medium text-fg">SAM Informatique Mali</strong>: software and IT support for
        local businesses, from the first conversation to long-term support, and today two junior developers learning the craft along the way.
      </p>
      <p>
        In 2024 came <Link href="/projects/sougba/">Sougba</Link>, a marketplace for Mali. Shops go online by neighbourhood, customers reach them
        directly, and owners see sales and stock from their phone with <Link href="/projects/fere/">Fere</Link>. Designed, built and kept running
        every day.
      </p>
      <p>
        Then the online store of <Link href="/projects/nafas-perfumes/">Nafas Perfumes</Link> in Bengaluru, and{" "}
        <Link href="/projects/rastescan/">RasteScan</Link>, a public record of road repairs built by four classmates, which won Best Socially
        Relevant Project at the TechKubik National Level Project Expo 2026.
      </p>
      <h2 className="!mt-12 text-2xl font-semibold text-fg">{copy.en.howTitle}</h2>
      <p>
        The whole picture, not just the code: understand the business, design the product, build it, ship it, and keep it alive when real
        customers use it. Simple systems that are easy to run beat clever ones that need a team to babysit them.
      </p>
      <p>
        And never stop learning: a Master of Computer Applications at CMR University, a postgraduate programme in multi-cloud architecture and
        DevOps with Hero Vired, and plenty of experiments with AI, always inside rules it cannot break. The <Link href="/blog/">blog</Link> is
        where those lessons get written down.
      </p>
    </>
  );
}

function StoryFr() {
  return (
    <>
      <p className="text-xl text-fg/90">
        À Bamako comme à Bengaluru, la plupart des petites boutiques tournent encore avec WhatsApp, un cahier et la mémoire du gérant. Ce sont de
        bonnes affaires. Elles sont juste invisibles en ligne, et savent rarement ce qu’il reste exactement en stock. C’est le problème auquel ce
        travail revient sans cesse.
      </p>
      <p>
        Tout a commencé en {profile.since} avec <strong className="font-medium text-fg">SAM Informatique Mali</strong> : des logiciels et du
        support informatique pour les entreprises locales, de la première discussion au suivi dans la durée, et aujourd’hui deux développeurs
        juniors qui apprennent le métier en chemin.
      </p>
      <p>
        En 2024 est arrivé <Link href="/fr/projects/sougba/">Sougba</Link>, une marketplace pour le Mali. Les boutiques sont en ligne par quartier,
        les clients les joignent directement, et les gérants voient ventes et stock depuis leur téléphone avec{" "}
        <Link href="/fr/projects/fere/">Fere</Link>. Conçu, construit et maintenu en vie chaque jour.
      </p>
      <p>
        Puis la boutique en ligne de <Link href="/fr/projects/nafas-perfumes/">Nafas Perfumes</Link> à Bengaluru, et{" "}
        <Link href="/fr/projects/rastescan/">RasteScan</Link>, un suivi public des réparations de routes construit par quatre camarades de
        promo, qui a reçu le prix du projet le plus utile socialement au TechKubik National Level Project Expo 2026.
      </p>
      <h2 className="!mt-12 text-2xl font-semibold text-fg">{copy.fr.howTitle}</h2>
      <p>
        Le tableau complet, pas seulement le code : comprendre l’activité, concevoir le produit, le construire, le mettre en ligne, et le faire
        vivre quand de vrais clients l’utilisent. Un système simple et facile à faire tourner vaut mieux qu’un système malin qui demande une
        équipe pour le surveiller.
      </p>
      <p>
        Et ne jamais arrêter d’apprendre : un Master of Computer Applications à CMR University, un programme de troisième cycle en architecture
        multi-cloud et DevOps avec Hero Vired, et beaucoup d’expériences avec l’IA, toujours dans des règles qu’elle ne peut pas enfreindre. Le{" "}
        <Link href="/blog/">blog</Link> (en anglais) est l’endroit où ces leçons sont écrites.
      </p>
    </>
  );
}

export function AboutPage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const timeline = getTimeline(locale);
  const certificates = getCertificates(locale);
  return (
    <>
      <PageHeader locale={locale} crumbs={[{ name: c.crumb, path: localePath(locale, "/about/") }]} eyebrow={c.crumb} title={c.h1} />

      <Section className="pt-14 sm:pt-20">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="overflow-hidden rounded-[2rem] border border-border bg-surface">
              <Image
                src={profile.aboutPortrait.src}
                alt={c.alt}
                width={profile.aboutPortrait.width}
                height={profile.aboutPortrait.height}
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-[3/4] w-full object-cover object-top"
              />
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-subtle">{c.basedInLabel}</dt>
                <dd className="mt-1 text-fg">{c.basedIn}</dd>
              </div>
              <div>
                <dt className="text-subtle">{c.languagesLabel}</dt>
                <dd className="mt-1 text-fg">{c.languages}</dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={profile.cv.en} variant="secondary" size="sm" download hrefLang="en">
                <Download aria-hidden /> CV (English)
              </ButtonLink>
              <ButtonLink href={profile.cv.fr} variant="secondary" size="sm" download hrefLang="fr">
                <Download aria-hidden /> CV (français)
              </ButtonLink>
            </div>
          </div>

          <div className="prose-body text-lg">
            {locale === "fr" ? <StoryFr /> : <StoryEn />}
            <div className="!mt-10">
              <ButtonLink href={localePath(locale, "/start-a-project/")} size="lg">
                {c.build} <ArrowRight aria-hidden />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      <Section className="border-t border-border bg-surface/30" aria-labelledby="journey-title">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow={c.journeyEyebrow} title={<span id="journey-title">{c.journeyTitle}</span>} lead={c.journeyLead} />
          <ol className="relative grid gap-4 border-l border-border pl-6 sm:pl-8">
            {timeline.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 0.04} className="relative">
                <span aria-hidden className="absolute top-7 -left-[29px] size-2.5 rounded-full border-2 border-bg bg-accent sm:-left-[37px]" />
                <div className="rounded-2xl border border-border bg-surface p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>{locale === "fr" ? timelineKindFr[item.kind] : item.kind}</Badge>
                    <span className="font-mono text-xs text-subtle">{item.period}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-fg">{item.title}</h3>
                  <p className="text-muted">{item.org}</p>
                  {item.points.length > 0 && (
                    <ul className="mt-3 grid gap-1.5 text-[15px] leading-relaxed text-muted">
                      {item.points.map((p) => (
                        <li key={p} className="flex gap-2.5">
                          <span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-subtle" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
            <li className="rounded-2xl border border-border bg-surface p-6">
              <Badge>{c.certificates}</Badge>
              <ul className="mt-3 grid gap-2 text-[15px] text-muted">
                {certificates.map((cert) => (
                  <li key={cert.name}>
                    <span className="text-fg">{cert.name}</span> · {cert.date}
                  </li>
                ))}
              </ul>
            </li>
          </ol>
        </div>
      </Section>

      <Section aria-labelledby="expertise-title">
        <div className="container-page">
          <SectionHeading eyebrow={c.expertiseEyebrow} title={<span id="expertise-title">{c.expertiseTitle}</span>} lead={c.expertiseLead} />
          <div className="mt-12">
            <TechExpertise locale={locale} />
          </div>
        </div>
      </Section>

      <CtaBand locale={locale} />
    </>
  );
}
