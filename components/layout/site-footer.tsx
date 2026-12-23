import Link from "next/link";
import { getServices } from "@/data/content";
import { profile, socialLinks } from "@/data/profile";
import { localePath, mainNavFor, otherLanguagePath, t, type Locale } from "@/lib/i18n";
import { Logo } from "./logo";

export function SiteFooter({ locale = "en" }: { locale?: Locale }) {
  const d = t(locale);
  const f = d.footer;
  // Static export: the year is set when the site is built.
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo locale={locale} />
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {f.blurb(profile.positioning, locale === "fr" ? "Bengaluru (Inde) et Bamako (Mali)" : profile.basedIn)}
          </p>
          <a href={`mailto:${profile.email}`} className="mt-4 inline-block text-sm text-fg underline-offset-4 hover:underline">
            {profile.email}
          </a>
        </div>
        <FooterCol
          title={f.services}
          links={getServices(locale).map((s) => ({ label: s.name, href: localePath(locale, `/services/${s.slug}/`) }))}
        />
        <FooterCol
          title={f.studio}
          links={[
            ...mainNavFor(locale).filter((n) => !n.href.endsWith("/services/")),
            { label: d.startAProject, href: localePath(locale, "/start-a-project/") },
          ]}
        />
        <FooterCol
          title={f.elsewhere}
          links={[
            ...socialLinks,
            locale === "fr"
              ? { label: "English version", href: otherLanguagePath("/fr/"), hrefLang: "en" }
              : { label: "Version française", href: "/fr/", hrefLang: "fr" },
          ]}
        />
      </div>
      <div className="border-t border-border">
        <div
          className={`container-page flex flex-col gap-2 py-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between ${
            profile.whatsapp ? "pb-24 sm:pb-6" : ""
          }`}
        >
          <p>
            © {year} Ibrahima Samake. {f.rights}
          </p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <Link href={localePath(locale, "/privacy/")} className="hover:text-fg">
              {f.privacy}
            </Link>
            <span>{f.noCookies}</span>
            <span>{f.made}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string; hrefLang?: string }[];
}) {
  return (
    <div>
      <h2 className="font-mono text-xs uppercase tracking-wider text-subtle">{title}</h2>
      <ul className="mt-4 grid gap-2.5">
        {links.map((l) => (
          <li key={l.href}>
            {l.href.startsWith("http") ? (
              <a href={l.href} className="text-sm text-muted hover:text-fg" target="_blank" rel="noopener noreferrer me">
                {l.label}
              </a>
            ) : l.hrefLang ? (
              <a href={l.href} hrefLang={l.hrefLang} lang={l.hrefLang} className="text-sm text-muted hover:text-fg">
                {l.label}
              </a>
            ) : (
              <Link href={l.href} className="text-sm text-muted hover:text-fg">
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
