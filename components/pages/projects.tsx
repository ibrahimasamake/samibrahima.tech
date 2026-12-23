import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectCard } from "@/components/projects/project-card";
import { CtaBand } from "@/components/sections/cta-band";
import { Section } from "@/components/ui/section";
import { getMoreWork, getProjects } from "@/data/content";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const copy = {
  en: {
    title: "Projects & case studies",
    description:
      "Case studies: Sougba marketplace, Fere point of sale and inventory, Nafas Perfumes online shop, RasteScan civic AI, and cloud deployments on AWS.",
    crumb: "Work",
    h1: "Things we shipped (and still keep alive).",
    lead: "Marketplaces, business software, online shops, civic tech and cloud platforms. Each case study shows the business problem, the solution, the architecture and what changed.",
    more: "More on GitHub",
    moreLead: "Smaller projects and coursework, public on GitHub.",
    newTab: "(opens GitHub in a new tab)",
    cta: "Want a product like these?",
  },
  fr: {
    title: "Réalisations et études de cas",
    description:
      "Études de cas : la marketplace Sougba, la caisse et gestion de stock Fere, la boutique en ligne Nafas Perfumes, l’IA citoyenne RasteScan et des déploiements cloud sur AWS.",
    crumb: "Réalisations",
    h1: "Ce qu’on a livré (et qu’on fait toujours vivre).",
    lead: "Marketplaces, logiciels de gestion, boutiques en ligne, civic tech et plateformes cloud. Chaque étude de cas montre le problème, la solution, l’architecture et ce qui a changé.",
    more: "Plus sur GitHub",
    moreLead: "Des projets plus petits et des travaux d’études, publics sur GitHub.",
    newTab: "(ouvre GitHub dans un nouvel onglet)",
    cta: "Envie d’un produit comme ceux-là ?",
  },
};

export function projectsMetadata(locale: Locale) {
  return pageMetadata({ title: copy[locale].title, description: copy[locale].description, path: "/projects", locale });
}

export function ProjectsPage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const [first, ...rest] = getProjects(locale);
  const moreWork = getMoreWork(locale);
  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ name: c.crumb, path: localePath(locale, "/projects/") }]}
        eyebrow={c.crumb}
        title={c.h1}
        lead={c.lead}
      />
      <Section className="pt-14 sm:pt-16">
        <div className="container-page grid gap-6">
          <ProjectCard project={first} large priority headingLevel="h2" locale={locale} />
          <div className="grid gap-6 md:grid-cols-2">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 0.06}>
                <ProjectCard project={p} headingLevel="h2" locale={locale} />
              </Reveal>
            ))}
          </div>

          <div className="mt-14">
            <h2 className="text-2xl font-semibold text-fg">{c.more}</h2>
            <p className="mt-2 text-muted">{c.moreLead}</p>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {moreWork.map((w) => (
                <li key={w.href}>
                  <a
                    href={w.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-strong"
                  >
                    <span className="flex items-center justify-between gap-2 font-medium text-fg">
                      {w.name}
                      <ArrowUpRight className="size-4 text-subtle group-hover:text-fg" aria-hidden />
                    </span>
                    <span className="mt-2 text-sm leading-relaxed text-muted">{w.text}</span>
                    <span className="sr-only">{c.newTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <CtaBand locale={locale} title={c.cta} />
    </>
  );
}
