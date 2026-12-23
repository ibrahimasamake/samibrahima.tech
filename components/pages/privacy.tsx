import { PageHeader } from "@/components/layout/page-header";
import { profile } from "@/data/profile";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const copy = {
  en: {
    title: "Privacy policy",
    description: "How this website handles the information you send through the project enquiry and contact forms.",
    updated: "Last updated: 23 December 2026.",
  },
  fr: {
    title: "Politique de confidentialité",
    description: "Comment ce site traite les informations que vous envoyez par le formulaire projet et le formulaire de contact.",
    updated: "Dernière mise à jour : 23 décembre 2026.",
  },
};

export function privacyMetadata(locale: Locale) {
  return pageMetadata({ title: copy[locale].title, description: copy[locale].description, path: "/privacy", locale });
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-3 text-xl font-semibold text-fg">{children}</h2>;
}

const mail = <a href={`mailto:${profile.email}`}>{profile.email}</a>;

function PolicyEn() {
  return (
    <>
      <section>
        <H2>Who is responsible</H2>
        <p>This website is run by {profile.name}. For any question about your data, email {mail}.</p>
      </section>
      <section>
        <H2>What is collected, and why</H2>
        <p>
          When you send the project enquiry or the contact form, the information you type (name, business name, email, optional WhatsApp number,
          country and your message or project details) is used for one purpose: to reply to you about your request.
        </p>
        <p>
          This website has no database. When you press send, your message is passed to Web3Forms, a form-to-email service, which delivers it to
          our inbox. If that service is not available, your own email app opens with the message ready, and nothing is sent until you press send
          there.
        </p>
        <p>
          If you use the WhatsApp button, the conversation happens in WhatsApp, under WhatsApp&apos;s own privacy policy. This website only opens
          the chat; it sees and keeps nothing.
        </p>
      </section>
      <section>
        <H2>How long it is kept</H2>
        <p>
          Enquiry emails are kept in our mailbox for as long as needed to discuss and, if we work together, deliver your project, and deleted on
          request. Your details are never sold, rented or added to a mailing list.
        </p>
      </section>
      <section>
        <H2>Cookies and analytics</H2>
        <p>
          This website does not use advertising or tracking cookies. A small item in your browser&apos;s local storage remembers your light or
          dark theme choice. The hosting provider (GitHub Pages) and the form service may keep standard technical logs, such as IP address and
          request time, for security and to block abuse.
        </p>
      </section>
      <section>
        <H2>Your rights</H2>
        <p>
          You can ask to see, correct or delete the information you sent at any time by emailing {mail}. Depending on where you live (for
          example under the GDPR or India&apos;s Digital Personal Data Protection Act), you may also have the right to complain to a data
          protection authority.
        </p>
      </section>
      <section>
        <H2>Changes</H2>
        <p>If this policy changes, the date at the top of this page will change too.</p>
      </section>
    </>
  );
}

function PolicyFr() {
  return (
    <>
      <section>
        <H2>Qui est responsable</H2>
        <p>Ce site est géré par {profile.name}. Pour toute question sur vos données, écrivez à {mail}.</p>
      </section>
      <section>
        <H2>Ce qui est collecté, et pourquoi</H2>
        <p>
          Quand vous envoyez le formulaire projet ou le formulaire de contact, les informations que vous saisissez (nom, nom de l’entreprise,
          e-mail, numéro WhatsApp facultatif, pays et votre message ou les détails du projet) servent à une seule chose : vous répondre au sujet
          de votre demande.
        </p>
        <p>
          Ce site n’a pas de base de données. Quand vous appuyez sur envoyer, votre message est transmis à Web3Forms, un service qui transforme
          les formulaires en e-mails et les livre dans notre boîte. Si ce service n’est pas disponible, votre propre application e-mail s’ouvre
          avec le message prêt, et rien n’est envoyé tant que vous n’y appuyez pas sur envoyer.
        </p>
        <p>
          Si vous utilisez le bouton WhatsApp, la conversation a lieu dans WhatsApp, selon la politique de confidentialité de WhatsApp. Ce site
          ne fait qu’ouvrir la discussion ; il ne voit et ne garde rien.
        </p>
      </section>
      <section>
        <H2>Combien de temps c’est conservé</H2>
        <p>
          Les e-mails de demande sont gardés dans notre boîte le temps nécessaire pour discuter et, si nous travaillons ensemble, réaliser votre
          projet, et supprimés sur demande. Vos informations ne sont jamais vendues, louées ou ajoutées à une liste de diffusion.
        </p>
      </section>
      <section>
        <H2>Cookies et statistiques</H2>
        <p>
          Ce site n’utilise ni cookies publicitaires ni cookies de suivi. Une petite donnée dans le stockage local de votre navigateur retient
          votre choix de thème clair ou sombre. L’hébergeur (GitHub Pages) et le service de formulaire peuvent garder des journaux techniques
          habituels, comme l’adresse IP et l’heure de la requête, pour la sécurité et pour bloquer les abus.
        </p>
      </section>
      <section>
        <H2>Vos droits</H2>
        <p>
          Vous pouvez demander à tout moment à consulter, corriger ou supprimer les informations envoyées en écrivant à {mail}. Selon l’endroit
          où vous vivez (par exemple avec le RGPD ou la loi indienne sur la protection des données personnelles), vous pouvez aussi saisir une
          autorité de protection des données.
        </p>
      </section>
      <section>
        <H2>Modifications</H2>
        <p>Si cette politique change, la date en haut de cette page changera aussi.</p>
      </section>
    </>
  );
}

export function PrivacyPage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return (
    <>
      <PageHeader locale={locale} crumbs={[{ name: c.title, path: localePath(locale, "/privacy/") }]} title={c.title} lead={c.updated} />
      <div className="container-page py-14 sm:py-20">
        <div className="prose-body max-w-3xl space-y-10 text-[17px]">{locale === "fr" ? <PolicyFr /> : <PolicyEn />}</div>
      </div>
    </>
  );
}
