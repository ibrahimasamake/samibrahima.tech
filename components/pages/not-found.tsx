import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { ChaiArt } from "@/components/visuals/misc-art";
import { localePath, t, type Locale } from "@/lib/i18n";

const copy = {
  en: {
    h1: "This page went for chai and never came back.",
    lead: "It may have moved when the site was rebuilt. These places are very much here:",
    projects: "Projects",
    other: "Cette page n’existe pas. Version française :",
  },
  fr: {
    h1: "Cette page est partie prendre un thé et n’est jamais revenue.",
    lead: "Elle a peut-être bougé quand le site a été refait. Ces pages-là sont bien là :",
    projects: "Réalisations",
    other: "This page does not exist. English version:",
  },
};

export function NotFoundView({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const d = t(locale);
  const lp = (p: string) => localePath(locale, p);
  const otherLocale: Locale = locale === "fr" ? "en" : "fr";
  return (
    <section className="container-page grid min-h-[60vh] place-items-center py-24 text-center">
      <div className="max-w-lg">
        <ChaiArt />
        <p className="eyebrow mt-6">404</p>
        <h1 className="mt-4 text-4xl font-semibold text-fg sm:text-5xl">{c.h1}</h1>
        <p className="mt-4 text-lg text-muted">{c.lead}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={lp("/")}>{d.home}</ButtonLink>
          <ButtonLink href={lp("/projects/")} variant="secondary">
            {c.projects}
          </ButtonLink>
          <ButtonLink href={lp("/start-a-project/")} variant="secondary">
            {d.startAProject} <ArrowRight aria-hidden />
          </ButtonLink>
        </div>
        <p className="mt-8 text-sm text-subtle" lang={otherLocale}>
          {c.other}{" "}
          <a href={localePath(otherLocale, "/")} hrefLang={otherLocale} className="text-fg underline underline-offset-4">
            {t(otherLocale).home}
          </a>
        </p>
      </div>
    </section>
  );
}
