import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { PageHeader } from "@/components/layout/page-header";
import { WhatsAppIcon, whatsappHref } from "@/components/layout/whatsapp-button";
import { ChatArt } from "@/components/visuals/misc-art";
import { ButtonLink } from "@/components/ui/button";
import { profile, socialLinks } from "@/data/profile";
import { localePath, t, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const copy = {
  en: {
    title: "Contact",
    description:
      "Contact Ibrahima Samake about a website, mobile app, custom software, cloud or AI project. Email, WhatsApp, LinkedIn, GitHub or the contact form.",
    crumb: "Contact",
    h1: "Say hello. We don't bite.",
    lead: "A question, a crazy idea, a partnership, or a project that does not fit in a form. Every message gets a real reply, in English or French.",
    planning: "Planning a project?",
    planningText: "The project form asks the right questions, so the reply can come with a scope and a cost range.",
    email: "Email",
    whatsapp: "WhatsApp",
    whatsappText: "Quicker for a first chat",
    profiles: "Profiles",
    basedIn: "Based in",
    where: `${profile.basedIn}. ${profile.workMode}.`,
  },
  fr: {
    title: "Contact",
    description:
      "Contactez Ibrahima Samake pour un site web, une application mobile, un logiciel sur mesure, un projet cloud ou d’IA. E-mail, WhatsApp, LinkedIn, GitHub ou formulaire.",
    crumb: "Contact",
    h1: "Dites bonjour. On ne mord pas.",
    lead: "Une question, une idée un peu folle, un partenariat, ou un projet qui ne rentre pas dans un formulaire. Chaque message reçoit une vraie réponse, en français ou en anglais.",
    planning: "Vous préparez un projet ?",
    planningText: "Le formulaire projet pose les bonnes questions, pour que la réponse arrive avec un périmètre et une fourchette de prix.",
    email: "E-mail",
    whatsapp: "WhatsApp",
    whatsappText: "Plus rapide pour un premier échange",
    profiles: "Profils",
    basedIn: "Où nous trouver",
    where: "Bengaluru (Inde) et Bamako (Mali). En télétravail, avec des clients dans tous les fuseaux horaires.",
  },
};

export function contactMetadata(locale: Locale) {
  return pageMetadata({ title: copy[locale].title, description: copy[locale].description, path: "/contact", locale });
}

export function ContactPage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const wa = whatsappHref(locale);
  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ name: c.crumb, path: localePath(locale, "/contact/") }]}
        eyebrow={c.crumb}
        title={c.h1}
        lead={c.lead}
        visual={<ChatArt />}
      />

      <div className="container-page grid gap-12 py-14 sm:py-20 lg:grid-cols-[22rem_1fr] lg:gap-16">
        <div className="grid content-start gap-8">
          <div className="rounded-3xl border border-accent/30 bg-accent-soft p-6">
            <p className="font-semibold text-fg">{c.planning}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{c.planningText}</p>
            <ButtonLink href={localePath(locale, "/start-a-project/")} className="mt-5 w-full">
              {t(locale).startProject} <ArrowRight aria-hidden />
            </ButtonLink>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-subtle">{c.email}</h2>
            <a href={`mailto:${profile.email}`} className="mt-2 inline-flex items-center gap-2 break-all text-lg text-fg hover:text-accent">
              <Mail className="size-5 shrink-0" aria-hidden /> {profile.email}
            </a>
          </div>

          {wa && (
            <div>
              <h2 className="font-mono text-xs uppercase tracking-wider text-subtle">{c.whatsapp}</h2>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 text-lg text-fg hover:text-accent">
                <WhatsAppIcon className="size-5 shrink-0 text-[#25D366]" /> {t(locale).whatsapp.label}
              </a>
              <p className="mt-1 text-sm text-subtle">{c.whatsappText}</p>
            </div>
          )}

          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-subtle">{c.profiles}</h2>
            <ul className="mt-3 grid gap-2">
              {socialLinks.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer me" className="inline-flex items-center gap-1.5 text-muted hover:text-fg">
                    {s.label} <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-subtle">{c.basedIn}</h2>
            <p className="mt-2 text-muted">{c.where}</p>
          </div>
        </div>

        <ContactForm locale={locale} />
      </div>
    </>
  );
}
