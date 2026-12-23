/**
 * Locale-aware access to the site's data. Pages and components read from
 * here; the English source files stay the reference for facts, images and
 * links, and data/fr/* holds the French text.
 */
import type { Locale } from "@/lib/i18n";
import { budgetRanges, projectTypes, timelines } from "./enquiry";
import { certificates, timeline } from "./experience";
import { certificatesFr, budgetRangesFr, nowItemsFr, principlesFr, processStepsFr, projectTypesFr, reasonsFr, timelineFr, timelinesFr, translateSkills } from "./fr/content";
import { moreWorkFr, projectsFr } from "./fr/projects";
import { servicesFr } from "./fr/services";
import { nowItems } from "./now";
import { processSteps, reasons } from "./process";
import { moreWork, projects, type Project } from "./projects";
import { services } from "./services";
import { skillGroups } from "./skills";

export function getServices(locale: Locale) {
  return locale === "fr" ? servicesFr : services;
}

export function getServiceFor(locale: Locale, slug: string) {
  return getServices(locale).find((s) => s.slug === slug);
}

function localizeProject(p: Project): Project {
  const fr = projectsFr[p.slug];
  if (!fr) return p;
  return {
    ...p,
    tagline: fr.tagline,
    category: fr.category,
    period: fr.period,
    role: fr.role,
    summary: fr.summary,
    challenge: fr.challenge,
    solution: fr.solution,
    features: fr.features,
    tech: fr.tech ?? p.tech,
    architecture: fr.architecture ?? p.architecture,
    contribution: fr.contribution,
    challenges: fr.challenges,
    outcomes: fr.outcomes,
    similar: fr.similar,
    cover: { ...p.cover, ...fr.cover },
    gallery: p.gallery.map((g, i) => ({ ...g, ...(fr.gallery?.[i] ?? {}) })),
    links: p.links.map((l, i) => ({ label: fr.links[i]?.label ?? l.label, href: fr.links[i]?.href ?? l.href })),
  };
}

export function getProjects(locale: Locale) {
  return locale === "fr" ? projects.map(localizeProject) : projects;
}

export function getProjectFor(locale: Locale, slug: string) {
  return getProjects(locale).find((p) => p.slug === slug);
}

export function getFeaturedProjects(locale: Locale) {
  return getProjects(locale).filter((p) => p.featured);
}

export function getMoreWork(locale: Locale) {
  return locale === "fr" ? moreWork.map((w) => ({ ...w, ...(moreWorkFr[w.href] ?? {}) })) : moreWork;
}

export function getProcessSteps(locale: Locale) {
  return locale === "fr" ? processStepsFr : processSteps;
}

export function getReasons(locale: Locale) {
  return locale === "fr" ? reasonsFr : reasons;
}

export const principlesEn = [
  { title: "Fixed scope per milestone", text: "Each milestone has an agreed scope and price. Changes are discussed before they are built, never discovered on the invoice." },
  { title: "Weekly, working progress", text: "A preview link you can open on your phone, updated as the work moves. You review software, not slides." },
  { title: "One point of contact", text: "The person you talk to is the person building your product. No telephone game, no account managers." },
  { title: "You own everything", text: "Code repository, domain, hosting and app-store accounts are in your name from the start." },
];

export function getPrinciples(locale: Locale) {
  return locale === "fr" ? principlesFr : principlesEn;
}

export function getNowItems(locale: Locale) {
  return locale === "fr" ? nowItemsFr : nowItems;
}

export function getSkillGroups(locale: Locale) {
  return locale === "fr" ? translateSkills(skillGroups) : skillGroups;
}

export function getTimeline(locale: Locale) {
  return locale === "fr" ? timelineFr : timeline;
}

export function getCertificates(locale: Locale) {
  return locale === "fr" ? certificatesFr : certificates;
}

function relabel<T extends { value: string; label: string }>(list: readonly T[], labels: Record<string, string>) {
  return list.map((o) => ({ ...o, label: labels[o.value] ?? o.label }));
}

export function getEnquiryOptions(locale: Locale) {
  if (locale === "en") return { projectTypes, budgetRanges, timelines };
  return {
    projectTypes: relabel(projectTypes, projectTypesFr),
    budgetRanges: relabel(budgetRanges, budgetRangesFr),
    timelines: relabel(timelines, timelinesFr),
  };
}
