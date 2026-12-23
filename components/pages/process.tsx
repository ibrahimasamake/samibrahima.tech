import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { ProcessSteps } from "@/components/sections/process-steps";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";
import { getPrinciples } from "@/data/content";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const copy = {
  en: {
    title: "Our development process",
    description:
      "How a project runs: discovery, planning, design, development, testing and deployment. Clear outputs at every stage and weekly progress you can try.",
    crumb: "Process",
    h1: "From first coffee to launch day.",
    lead: "Six stages, each ending with something concrete you can review. You always know what is being built, why, and what comes next.",
    start: "Start with discovery",
    eyebrow: "How we work",
    principles: "What you can count on",
  },
  fr: {
    title: "Notre méthode de développement",
    description:
      "Le déroulé d’un projet : découverte, cadrage, design, développement, tests et mise en ligne. Un livrable clair à chaque étape et une avancée à tester chaque semaine.",
    crumb: "Méthode",
    h1: "Du premier café au jour du lancement.",
    lead: "Six étapes, qui se terminent chacune par quelque chose de concret à valider. Vous savez toujours ce qui est construit, pourquoi, et ce qui vient ensuite.",
    start: "Commencer par la découverte",
    eyebrow: "Notre façon de travailler",
    principles: "Ce sur quoi vous pouvez compter",
  },
};

export function processMetadata(locale: Locale) {
  return pageMetadata({ title: copy[locale].title, description: copy[locale].description, path: "/process", locale });
}

export function ProcessPage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ name: c.crumb, path: localePath(locale, "/process/") }]}
        eyebrow={c.crumb}
        title={c.h1}
        lead={c.lead}
      >
        <ButtonLink href={localePath(locale, "/start-a-project/")} size="lg">
          {c.start} <ArrowRight aria-hidden />
        </ButtonLink>
      </PageHeader>

      <Section>
        <div className="container-page">
          <ProcessSteps detailed locale={locale} />
        </div>
      </Section>

      <Section className="border-t border-border bg-surface/30" aria-labelledby="principles-title">
        <div className="container-page">
          <SectionHeading eyebrow={c.eyebrow} title={<span id="principles-title">{c.principles}</span>} />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {getPrinciples(locale).map((p) => (
              <li key={p.title} className="rounded-2xl border border-border bg-surface p-7">
                <h3 className="font-semibold text-fg">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBand locale={locale} />
    </>
  );
}
