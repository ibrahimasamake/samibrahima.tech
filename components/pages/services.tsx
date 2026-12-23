import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { ServiceIcon } from "@/components/sections/service-icon";
import { ServiceArt } from "@/components/visuals/service-art";
import { ButtonLink } from "@/components/ui/button";
import { getProjectFor, getServices } from "@/data/content";
import { localePath, t, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const copy = {
  en: {
    title: "Software development services",
    description:
      "Web development, mobile apps, custom business software, e-commerce, cloud & DevOps and AI automation. Founder-led, from idea to production.",
    crumb: "Services",
    h1: "Everything it takes to put your product in production.",
    lead: "Pick one or mix them. Most projects combine a web app, a mobile app and the infrastructure to run both, with one team and one conversation for all of it.",
    explore: (name: string) => `Explore ${name.toLowerCase()}`,
    proof: "Proof:",
    ctaTitle: "Not sure which service you need?",
    ctaText: "Describe the problem instead. You will get the simplest solution that solves it, and an honest “you don’t need custom software” when that is the truth.",
  },
  fr: {
    title: "Services de développement logiciel",
    description:
      "Développement web, applications mobiles, logiciels de gestion sur mesure, e-commerce, cloud, DevOps et automatisation par l’IA. Mené par son fondateur, de l’idée à la production.",
    crumb: "Services",
    h1: "Tout ce qu’il faut pour mettre votre produit en production.",
    lead: "Choisissez-en un ou combinez-les. La plupart des projets réunissent une application web, une application mobile et l’infrastructure pour les faire tourner, avec une seule équipe et une seule discussion pour tout.",
    explore: () => "Découvrir ce service",
    proof: "Preuves :",
    ctaTitle: "Vous ne savez pas quel service choisir ?",
    ctaText: "Décrivez plutôt le problème. Vous aurez la solution la plus simple qui le règle, et un « vous n’avez pas besoin d’un logiciel sur mesure » honnête quand c’est la vérité.",
  },
};

export function servicesMetadata(locale: Locale) {
  return pageMetadata({ title: copy[locale].title, description: copy[locale].description, path: "/services", locale });
}

export function ServicesPage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const services = getServices(locale);
  const lp = (path: string) => localePath(locale, path);
  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ name: c.crumb, path: lp("/services/") }]}
        eyebrow={c.crumb}
        title={c.h1}
        lead={c.lead}
      >
        <ButtonLink href={lp("/start-a-project/")} size="lg">
          {t(locale).startProject} <ArrowRight aria-hidden />
        </ButtonLink>
      </PageHeader>

      <div className="container-page grid gap-6 py-20 sm:py-24">
        {services.map((s, i) => (
          <Reveal key={s.slug} delay={0.04}>
            <article
              id={s.slug}
              className="grid gap-8 rounded-3xl border border-border bg-surface p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-xl border border-border bg-bg text-accent">
                    <ServiceIcon slug={s.slug} className="size-5" />
                  </span>
                  <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h2 className="mt-6 text-2xl font-semibold text-fg sm:text-3xl">{s.name}</h2>
                <p className="mt-3 leading-relaxed text-muted">{s.summary}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href={lp(`/services/${s.slug}/`)}>{c.explore(s.name)}</ButtonLink>
                </div>
                {s.proof.length > 0 && (
                  <p className="mt-6 text-sm text-subtle">
                    {c.proof}{" "}
                    {s.proof.map((slug, j) => {
                      const p = getProjectFor(locale, slug);
                      return p ? (
                        <span key={slug}>
                          {j > 0 && ", "}
                          <Link href={lp(`/projects/${slug}/`)} className="text-muted underline-offset-4 hover:text-fg hover:underline">
                            {p.name}
                          </Link>
                        </span>
                      ) : null;
                    })}
                  </p>
                )}
              </div>
              <div className="grid content-start gap-8">
              <ServiceArt slug={s.slug} className="rounded-2xl border border-border bg-bg/40" />
              <ul className="grid content-start gap-x-8 gap-y-5 sm:grid-cols-2">
                {s.offerings.map((o) => (
                  <li key={o.title} className="border-t border-border pt-4">
                    <h3 className="font-medium text-fg">{o.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{o.text}</p>
                  </li>
                ))}
              </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <CtaBand locale={locale} title={c.ctaTitle} text={c.ctaText} />
    </>
  );
}
