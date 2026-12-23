import { Clock, Lock, MessageSquare } from "lucide-react";
import { Suspense } from "react";
import { ProjectEnquiryForm } from "@/components/forms/project-enquiry-form";
import { PageHeader } from "@/components/layout/page-header";
import { WhatsAppIcon, whatsappHref } from "@/components/layout/whatsapp-button";
import { ChatArt } from "@/components/visuals/misc-art";
import { profile } from "@/data/profile";
import { localePath, t, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const copy = {
  en: {
    title: "Start a project",
    description:
      "Tell us about your website, mobile app or custom software project. Five short steps; you get a reply on scope, timeline and cost.",
    crumb: "Start a project",
    h1: "So, what are we building?",
    lead: "Share a few details and get back an honest plan: how we would approach it, a realistic timeline and a cost range. No obligation, no sales pitch.",
    notes: [
      { icon: Clock, title: "About 3 minutes", text: "Five short steps. Less time than a coffee." },
      { icon: MessageSquare, title: "A real reply", text: "Every enquiry is read by a human and answered with questions or a proposal. No bots, no autoresponder." },
      { icon: Lock, title: "Private", text: "Your answers go straight to our inbox. This website stores nothing." },
    ],
    loading: "Loading form",
    prefer: "Prefer email? Write to",
    both: ". English or French, both welcome.",
    preferWa: "Rather just chat?",
  },
  fr: {
    title: "Démarrer un projet",
    description:
      "Parlez-nous de votre projet de site web, d’application mobile ou de logiciel sur mesure. Cinq étapes courtes ; vous recevez une réponse sur le périmètre, le délai et le coût.",
    crumb: "Démarrer un projet",
    h1: "Alors, on construit quoi ?",
    lead: "Donnez-nous quelques détails et recevez un plan honnête : notre approche, un délai réaliste et une fourchette de prix. Sans engagement, sans baratin commercial.",
    notes: [
      { icon: Clock, title: "Environ 3 minutes", text: "Cinq étapes courtes. Moins de temps qu’un café." },
      { icon: MessageSquare, title: "Une vraie réponse", text: "Chaque demande est lue par un humain et reçoit des questions ou une proposition. Pas de robot, pas de réponse automatique." },
      { icon: Lock, title: "Confidentiel", text: "Vos réponses arrivent directement dans notre boîte mail. Ce site ne stocke rien." },
    ],
    loading: "Chargement du formulaire",
    prefer: "Vous préférez l’e-mail ? Écrivez à",
    both: ". En français ou en anglais, les deux sont bienvenus.",
    preferWa: "Plutôt envie de discuter ?",
  },
};

export function startProjectMetadata(locale: Locale) {
  return pageMetadata({ title: copy[locale].title, description: copy[locale].description, path: "/start-a-project", locale });
}

export function StartProjectPage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const wa = whatsappHref(locale);
  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ name: c.crumb, path: localePath(locale, "/start-a-project/") }]}
        eyebrow={c.crumb}
        title={c.h1}
        lead={c.lead}
        visual={<ChatArt />}
      />

      <div className="container-page grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_20rem] lg:gap-14">
        <Suspense fallback={<div className="h-[560px] animate-pulse rounded-3xl border border-border bg-surface" aria-label={c.loading} />}>
          <ProjectEnquiryForm locale={locale} />
        </Suspense>

        <aside className="grid content-start gap-6">
          {c.notes.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-surface text-accent">
                <Icon className="size-[18px]" aria-hidden />
              </span>
              <div>
                <p className="font-medium text-fg">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </div>
          ))}
          <div className="rounded-2xl border border-border bg-surface p-5 text-sm text-muted">
            {c.prefer}{" "}
            <a href={`mailto:${profile.email}`} className="break-all text-fg underline underline-offset-4">
              {profile.email}
            </a>
            {c.both}
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-2 text-fg hover:text-accent">
                <WhatsAppIcon className="size-4 text-[#25D366]" /> {c.preferWa} {t(locale).whatsapp.label}
              </a>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
