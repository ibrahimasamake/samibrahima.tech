import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/layout/json-ld";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectCard } from "@/components/projects/project-card";
import { CtaBand } from "@/components/sections/cta-band";
import { ServiceIcon } from "@/components/sections/service-icon";
import { ServiceArt } from "@/components/visuals/service-art";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";
import { getProjectFor, getServiceFor, getServices } from "@/data/content";
import { siteConfig } from "@/data/profile";
import type { Project } from "@/data/projects";
import { services } from "@/data/services";
import { localePath, t, type Locale } from "@/lib/i18n";
import { graph, pageMetadata } from "@/lib/seo";

export function serviceParams() {
  return services.map((s) => ({ slug: s.slug }));
}

const copy = {
  en: {
    crumb: "Services",
    see: (name: string) => `See ${name}`,
    whatWeBuild: "What we build",
    covers: "What this covers",
    fitLabel: "Deliverables and fit",
    youGet: "What you get",
    stack: "Typical stack",
    goodFit: "A good fit if…",
    proofEyebrow: "Proof",
    proofTitle: "Where we have done this before",
    proofLead: "Real projects, with the business problem, the solution and the architecture.",
    questions: "Questions",
    faq: "Common questions",
    others: "Other services",
    cta: (name: string) => `Let's talk about your ${name.toLowerCase()} project.`,
  },
  fr: {
    crumb: "Services",
    see: (name: string) => `Voir ${name}`,
    whatWeBuild: "Ce que nous construisons",
    covers: "Ce que ça comprend",
    fitLabel: "Livrables et cas d’usage",
    youGet: "Ce que vous recevez",
    stack: "Technologies habituelles",
    goodFit: "C’est pour vous si…",
    proofEyebrow: "Preuves",
    proofTitle: "Là où nous l’avons déjà fait",
    proofLead: "De vrais projets, avec le problème, la solution et l’architecture.",
    questions: "Questions",
    faq: "Questions fréquentes",
    others: "Autres services",
    cta: () => "Parlons de votre projet.",
  },
};

export async function serviceMetadata(locale: Locale, slug: string): Promise<Metadata> {
  const s = getServiceFor(locale, slug);
  if (!s) return {};
  return pageMetadata({ title: s.seoTitle, description: s.seoDescription, path: `/services/${s.slug}`, locale });
}

export function ServicePage({ locale, slug }: { locale: Locale; slug: string }) {
  const s = getServiceFor(locale, slug);
  if (!s) notFound();
  const c = copy[locale];
  const lp = (path: string) => localePath(locale, path);
  const proof = s.proof.map((p) => getProjectFor(locale, p)).filter(Boolean) as Project[];
  const others = getServices(locale).filter((o) => o.slug !== s.slug);

  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[
          { name: c.crumb, path: lp("/services/") },
          { name: s.name, path: lp(`/services/${s.slug}/`) },
        ]}
        eyebrow={s.name}
        title={s.headline}
        lead={s.summary}
        visual={<ServiceArt slug={s.slug} className="rounded-3xl border border-border bg-surface/60" />}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={`${lp("/start-a-project/")}?type=${encodeURIComponent(typeFor(s.slug))}`} size="lg">
            {t(locale).startProject} <ArrowRight aria-hidden />
          </ButtonLink>
          {proof[0] && (
            <ButtonLink href={lp(`/projects/${proof[0].slug}/`)} variant="secondary" size="lg">
              {c.see(proof[0].name)}
            </ButtonLink>
          )}
        </div>
      </PageHeader>

      <Section aria-labelledby="offer-title">
        <div className="container-page">
          <SectionHeading eyebrow={c.whatWeBuild} title={<span id="offer-title">{c.covers}</span>} />
          <ul className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {s.offerings.map((o) => (
              <li key={o.title} className="bg-surface p-7">
                <h3 className="font-semibold text-fg">{o.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className="border-t border-border bg-surface/30" aria-label={c.fitLabel}>
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-fg sm:text-3xl">{c.youGet}</h2>
            <ul className="mt-6 grid gap-3">
              {s.deliverables.map((d) => (
                <li key={d} className="flex gap-3 text-muted">
                  <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
            <h3 className="mt-10 font-mono text-xs uppercase tracking-wider text-subtle">{c.stack}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {s.stack.map((t) => (
                <li key={t}>
                  <Badge>{t}</Badge>
                </li>
              ))}
            </ul>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border bg-surface">
            <ServiceArt slug={s.slug} className="border-b border-border bg-bg/40 lg:hidden" />
            <div className="p-7 sm:p-9">
            <ServiceIcon slug={s.slug} className="size-6 text-accent" />
            <h2 className="mt-5 text-2xl font-semibold text-fg">{c.goodFit}</h2>
            <ul className="mt-5 grid gap-4">
              {s.goodFit.map((g) => (
                <li key={g} className="border-t border-border pt-4 text-muted">
                  {g}
                </li>
              ))}
            </ul>
            </div>
          </div>
        </div>
      </Section>

      {proof.length > 0 && (
        <Section aria-labelledby="proof-title">
          <div className="container-page">
            <SectionHeading
              eyebrow={c.proofEyebrow}
              title={<span id="proof-title">{c.proofTitle}</span>}
              lead={c.proofLead}
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {proof.map((p) => (
                <ProjectCard key={p.slug} project={p} locale={locale} />
              ))}
            </div>
          </div>
        </Section>
      )}

      <Section className="border-t border-border bg-surface/30" aria-labelledby="faq-title">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <SectionHeading eyebrow={c.questions} title={<span id="faq-title">{c.faq}</span>} />
          <div className="divide-y divide-border rounded-3xl border border-border bg-surface">
            {s.faqs.map((f) => (
              <details key={f.q} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-fg">
                  {f.q}
                  <span aria-hidden className="text-xl leading-none text-subtle transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <section className="container-page pt-4" aria-label={c.others}>
        <h2 className="font-mono text-xs uppercase tracking-wider text-subtle">{c.others}</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {others.map((o) => (
            <li key={o.slug}>
              <Link
                href={lp(`/services/${o.slug}/`)}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm text-muted hover:border-border-strong hover:text-fg"
              >
                <ServiceIcon slug={o.slug} className="size-4" />
                {o.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand locale={locale} title={c.cta(s.name)} />

      <JsonLd
        data={graph({
          "@type": "Service",
          name: s.name,
          serviceType: s.name,
          description: s.seoDescription,
          url: `${siteConfig.url}${lp(`/services/${s.slug}/`)}`,
          inLanguage: locale,
          provider: { "@id": `${siteConfig.url}/#business` },
          areaServed: "Worldwide",
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: s.name,
            itemListElement: s.offerings.map((o) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: o.title } })),
          },
        }, {
          "@type": "FAQPage",
          mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        })}
      />
    </>
  );
}

/** Maps a service to the matching option in the enquiry form. */
function typeFor(slug: string) {
  return (
    {
      "web-development": "web-app",
      "mobile-apps": "mobile-app",
      "custom-software": "custom-software",
      ecommerce: "ecommerce",
      "cloud-devops": "cloud-devops",
      "ai-automation": "ai-automation",
    } as Record<string, string>
  )[slug];
}
