import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/animations/reveal";
import { JsonLd } from "@/components/layout/json-ld";
import { PageHeader } from "@/components/layout/page-header";
import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import { ScreenFrame } from "@/components/projects/screen-frame";
import { ServiceIcon } from "@/components/sections/service-icon";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { getProjectFor, getProjects, getServiceFor } from "@/data/content";
import { profile, siteConfig } from "@/data/profile";
import { projects } from "@/data/projects";
import { localePath, t, type Locale } from "@/lib/i18n";
import { graph, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export function projectParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

const copy = {
  en: {
    caseStudy: "case study",
    crumb: "Work",
    type: "Type",
    period: "Period",
    role: "Role",
    overview: "Overview",
    challenge: "The business challenge",
    solution: "The solution",
    features: "Main features",
    screens: "Screens",
    architecture: "Architecture",
    technologies: "Technologies",
    challenges: "Technical challenges",
    challengeN: "Challenge",
    solutionLabel: "Solution. ",
    contribution: "Role on the project",
    outcomes: "Outcomes",
    sideText: "Tell us about your business and get back a clear idea of how we would approach it.",
    discuss: "Discuss a similar project",
    related: "Related services",
    more: "More projects",
    all: "All projects",
    next: "Next case study",
  },
  fr: {
    caseStudy: "étude de cas",
    crumb: "Réalisations",
    type: "Type",
    period: "Période",
    role: "Rôle",
    overview: "En bref",
    challenge: "Le problème",
    solution: "La solution",
    features: "Fonctionnalités principales",
    screens: "Écrans",
    architecture: "Architecture",
    technologies: "Technologies",
    challenges: "Défis techniques",
    challengeN: "Défi",
    solutionLabel: "Solution. ",
    contribution: "Rôle sur le projet",
    outcomes: "Résultats",
    sideText: "Parlez-nous de votre entreprise et recevez une idée claire de la façon dont nous l’aborderions.",
    discuss: "Parler d’un projet similaire",
    related: "Services liés",
    more: "Autres réalisations",
    all: "Toutes les réalisations",
    next: "Étude de cas suivante",
  },
};

export async function projectMetadata(locale: Locale, slug: string): Promise<Metadata> {
  const p = getProjectFor(locale, slug);
  if (!p) return {};
  return pageMetadata({
    title: `${p.name} — ${copy[locale].caseStudy}`,
    description: `${p.tagline} ${p.summary}`.slice(0, 158),
    path: `/projects/${p.slug}`,
    type: "article",
    image: { url: p.cover.src, width: p.cover.width, height: p.cover.height, alt: p.cover.alt },
    locale,
  });
}

export function ProjectPage({ locale, slug }: { locale: Locale; slug: string }) {
  const p = getProjectFor(locale, slug);
  if (!p) notFound();
  const c = copy[locale];
  const d = t(locale);
  const lp = (path: string) => localePath(locale, path);
  const all = getProjects(locale);
  const index = all.findIndex((x) => x.slug === p.slug);
  const next = all[(index + 1) % all.length];
  return (
    <article>
      <PageHeader
        locale={locale}
        crumbs={[
          { name: c.crumb, path: lp("/projects/") },
          { name: p.name, path: lp(`/projects/${p.slug}/`) },
        ]}
        eyebrow={p.category}
        title={p.name}
        lead={p.tagline}
      >
        <dl className="grid gap-x-10 gap-y-4 text-sm sm:grid-cols-3">
          <Meta label={c.type} value={d.context[p.context] ?? p.context} />
          <Meta label={c.period} value={p.period} />
          <Meta label={c.role} value={p.role} />
        </dl>
        {p.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {p.links.map((l, i) => (
              <ButtonLink key={l.href} href={l.href} variant={i === 0 ? "primary" : "secondary"}>
                {l.label} <ArrowUpRight aria-hidden />
              </ButtonLink>
            ))}
          </div>
        )}
      </PageHeader>
      {/* Cover */}
      <div className="container-page -mt-px pt-12 sm:pt-16">
        <ScreenFrame image={p.cover} priority sizes="(min-width: 1216px) 1152px, 100vw" />
      </div>
      <div className="container-page grid gap-16 py-16 sm:py-24 lg:grid-cols-[1fr_17rem] lg:gap-20">
        <div className="min-w-0 space-y-20">
          <Block title={c.overview}>
            <p className="text-xl leading-relaxed text-fg/90">{p.summary}</p>
          </Block>
          <div className="grid gap-10 md:grid-cols-2">
            <Block title={c.challenge} small>
              <div className="prose-body">
                {p.challenge.map((c) => (
                  <p key={c}>{c}</p>
                ))}
              </div>
            </Block>
            <Block title={c.solution} small>
              <ul className="grid gap-3">
                {p.solution.map((s) => (
                  <li key={s} className="flex gap-3 leading-relaxed text-muted">
                    <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden />
                    {s}
                  </li>
                ))}
              </ul>
            </Block>
          </div>
          <Block title={c.features}>
            <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f.title} className="bg-surface p-5">
                  <h3 className="font-medium text-fg">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{f.text}</p>
                </li>
              ))}
            </ul>
          </Block>
          {p.gallery.length > 0 && (
            <Block title={c.screens}>
              <div className="grid items-start gap-8 sm:grid-cols-2">
                {p.gallery.map((g) => (
                  <Reveal key={g.src}>
                    <ScreenFrame image={g} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" />
                  </Reveal>
                ))}
              </div>
            </Block>
          )}
          {p.architecture && (
            <Block title={c.architecture}>
              <ArchitectureDiagram architecture={p.architecture} />
            </Block>
          )}
          <Block title={c.technologies}>
            <dl className="grid gap-5 sm:grid-cols-2">
              {p.tech.map((t) => (
                <div key={t.group}>
                  <dt className="font-mono text-xs uppercase tracking-wider text-subtle">{t.group}</dt>
                  <dd className="mt-2.5 flex flex-wrap gap-1.5">
                    {t.items.map((i) => (
                      <Badge key={i}>{i}</Badge>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </Block>
          <Block title={c.challenges}>
            <ol className="grid gap-4">
              {p.challenges.map((ch, i) => (
                <li key={ch.problem} className="rounded-2xl border border-border bg-surface p-6">
                  <p className="font-mono text-xs text-accent">{c.challengeN} {String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-2 font-medium text-fg">{ch.problem}</p>
                  <p className="mt-3 leading-relaxed text-muted">
                    <span className="font-medium text-fg">{c.solutionLabel}</span>
                    {ch.solution}
                  </p>
                </li>
              ))}
            </ol>
          </Block>
          <div className="grid gap-10 md:grid-cols-2">
            <Block title={c.contribution} small>
              <ul className="grid gap-3">
                {p.contribution.map((c) => (
                  <li key={c} className="flex gap-3 leading-relaxed text-muted">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            </Block>
            {p.outcomes.length > 0 && (
              <Block title={c.outcomes} small>
                <ul className="grid gap-3">
                  {p.outcomes.map((o) => (
                    <li key={o} className="flex gap-3 leading-relaxed text-muted">
                      <Check className="mt-1 size-4 shrink-0 text-success" aria-hidden />
                      {o}
                    </li>
                  ))}
                </ul>
              </Block>
            )}
          </div>
        </div>
        {/* Sidebar */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border border-border bg-surface p-6">
            <p className="font-semibold text-fg">{p.similar}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {c.sideText}
            </p>
            <ButtonLink href={lp("/start-a-project/")} className="mt-5 w-full">
              {c.discuss} <ArrowRight aria-hidden />
            </ButtonLink>
          </div>
          <div className="mt-6 px-1">
            <h2 className="font-mono text-xs uppercase tracking-wider text-subtle">{c.related}</h2>
            <ul className="mt-3 grid gap-1">
              {p.services.map((slug) => {
                const s = getServiceFor(locale, slug)!;
                return (
                  <li key={slug}>
                    <Link href={lp(`/services/${slug}/`)} className="flex items-center gap-2.5 rounded-lg py-1.5 text-sm text-muted hover:text-fg">
                      <ServiceIcon slug={slug} className="size-4" />
                      {s.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>
      {/* Next project */}
      <nav aria-label={c.more} className="container-page flex flex-col justify-between gap-4 border-t border-border py-10 sm:flex-row sm:items-center">
        <Link href={lp("/projects/")} className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
          <ArrowLeft className="size-4" aria-hidden /> {c.all}
        </Link>
        <Link href={lp(`/projects/${next.slug}/`)} className="group text-right">
          <span className="block font-mono text-xs uppercase tracking-wider text-subtle">{c.next}</span>
          <span className="mt-1 inline-flex items-center gap-2 text-xl font-semibold text-fg">
            {next.name}
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
          </span>
        </Link>
      </nav>
      <JsonLd
        data={graph({
          "@type": "CreativeWork",
          "@id": `${siteConfig.url}/projects/${p.slug}#work`,
          name: p.name,
          headline: `${p.name}: ${p.tagline}`,
          description: p.summary,
          url: `${siteConfig.url}${lp(`/projects/${p.slug}/`)}`,
          image: absoluteUrl(p.cover.src),
          creator: { "@type": "Person", name: profile.name, url: siteConfig.url },
          keywords: p.tech.flatMap((t) => t.items).join(", "),
          inLanguage: locale,
        })}
      />
    </article>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-xs uppercase tracking-wider text-subtle">{label}</dt>
      <dd className="mt-1 text-fg">{value}</dd>
    </div>
  );
}

function Block({ title, small, children }: { title: string; small?: boolean; children: React.ReactNode }) {
  return (
    <section>
      <h2 className={small ? "mb-5 text-xl font-semibold text-fg" : "mb-7 text-2xl font-semibold text-fg sm:text-3xl"}>{title}</h2>
      {children}
    </section>
  );
}
