import { ArrowRight, ArrowUpRight, Award, Check, Hammer, PenLine, Rocket } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { PostCard } from "@/components/blog/post-card";
import { ProjectCard } from "@/components/projects/project-card";
import { CtaBand } from "@/components/sections/cta-band";
import { ProcessSteps } from "@/components/sections/process-steps";
import { ProductShowcase } from "@/components/sections/product-showcase";
import { StoryArt } from "@/components/visuals/story-art";
import { ServicesGrid } from "@/components/sections/services-grid";
import { TechExpertise } from "@/components/sections/tech-expertise";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";
import { siteTitle } from "@/components/layout/root-shell";
import { getFeaturedProjects, getNowItems, getReasons } from "@/data/content";
import { profile } from "@/data/profile";
import { getAllPosts } from "@/lib/blog";
import { localePath, t, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { ReasonIcon } from "@/components/visuals/icons";

export function homeMetadata(locale: Locale) {
  return pageMetadata({ ...siteTitle(locale), path: "/", locale });
}

const copy = {
  en: {
    proof: [
      { name: "Sougba", text: "Marketplace for Mali, web + Android", href: "/projects/sougba/" },
      { name: "Fere", text: "Till and stock for shops", href: "/projects/fere/" },
      { name: "Nafas Perfumes", text: "Online shop, Bengaluru", href: "/projects/nafas-perfumes/" },
      { name: "RasteScan", text: "National expo award, 2026", href: "/projects/rastescan/", award: true },
    ],
    status: { live: "Live", building: "Building", writing: "Writing" },
    h1a: "We build digital products that",
    h1b: "move businesses forward.",
    lead: "Need a website, a mobile app or software made for the way you work? We turn good ideas into products people actually enjoy using, then keep them running long after launch day.",
    explore: "Explore our work",
    checks: [
      `Building for businesses since ${profile.since}`,
      "Web, Android and iOS, one conversation",
      "Launch, backups and support included",
      "English or French, your choice",
    ],
    proofLabel: "Products built",
    award: "Award winner",
    storyEyebrow: "Why we do this",
    storyTitle: "Great businesses shouldn’t be invisible online.",
    story: [
      "Most small shops in Bamako and Bengaluru still run on WhatsApp, a notebook and memory. They are good businesses. They are just invisible online, and they rarely know exactly what is left in stock.",
      "That is the problem we love working on. A perfume counter that now sells to customers who never walked past it. Shops that see today’s sales on their phone instead of counting at night. A city road reported with a photo and followed all the way to the repair.",
      "What we bring is the whole picture: understanding what the business needs, building it, shipping it, and keeping it alive when real customers use it. Small businesses don’t need complicated software. They need something that works on day one and keeps working.",
    ],
    servicesEyebrow: "What we build",
    servicesTitle: "Whatever stage you are at, we have got you.",
    servicesLead: "From a first website to a platform with web, mobile and cloud infrastructure: one team, from the first chat to production.",
    allServices: "All services",
    workEyebrow: "Selected work",
    workTitle: "Real products. Real users. Still running.",
    workLead: "Each one started with a business problem. Here is what was built, how, and what changed for the people using it.",
    allProjects: "All projects",
    nowEyebrow: "On the workbench",
    nowTitle: "What we are working on right now.",
    nowLead: "Some of it is live, some of it is still covered in sawdust.",
    whyEyebrow: "Why work with us",
    whyTitle: "Built for your business, long after launch.",
    processEyebrow: "How we work",
    processTitle: "No mystery. No surprise invoices.",
    processLead: "Six clear stages, each ending with something you can see, click and comment on.",
    processLink: "The process in detail",
    blogEyebrow: "From the blog",
    blogTitle: "Fresh from the workshop.",
    blogLead: "Architecture, tools, cloud, AI and the occasional thing that broke at 2 a.m.",
    readBlog: "Read the blog",
    techEyebrow: "Technology",
    techTitle: "Tools that have earned their place.",
    techLead: "Picked because they hold up in production, not because they trended this week. Each one is marked with where it has been used.",
  },
  fr: {
    proof: [
      { name: "Sougba", text: "Marketplace pour le Mali, web + Android", href: "/projects/sougba/" },
      { name: "Fere", text: "Caisse et stock pour les boutiques", href: "/projects/fere/" },
      { name: "Nafas Perfumes", text: "Boutique en ligne, Bengaluru", href: "/projects/nafas-perfumes/" },
      { name: "RasteScan", text: "Primé à un salon national, 2026", href: "/projects/rastescan/", award: true },
    ],
    status: { live: "En ligne", building: "En chantier", writing: "En écriture" },
    h1a: "Nous créons des produits numériques qui",
    h1b: "font avancer les entreprises.",
    lead: "Besoin d’un site web, d’une application mobile ou d’un logiciel adapté à votre façon de travailler ? Nous transformons les bonnes idées en produits que les gens aiment vraiment utiliser, puis nous les faisons tourner bien après le jour du lancement.",
    explore: "Voir nos réalisations",
    checks: [
      `Au service des entreprises depuis ${profile.since}`,
      "Web, Android et iOS, une seule discussion",
      "Mise en ligne, sauvegardes et support inclus",
      "En français ou en anglais, au choix",
    ],
    proofLabel: "Produits réalisés",
    award: "Projet primé",
    storyEyebrow: "Pourquoi on fait ça",
    storyTitle: "Une bonne entreprise ne devrait pas être invisible en ligne.",
    story: [
      "À Bamako comme à Bengaluru, la plupart des petites boutiques tournent encore avec WhatsApp, un cahier et la mémoire du gérant. Ce sont de bonnes affaires. Elles sont juste invisibles en ligne, et savent rarement ce qu’il reste exactement en stock.",
      "C’est le problème sur lequel on adore travailler. Un comptoir de parfums qui vend maintenant à des clients qui ne sont jamais passés devant. Des boutiques qui voient les ventes du jour sur leur téléphone au lieu de compter le soir. Une route abîmée signalée avec une photo et suivie jusqu’à sa réparation.",
      "Ce qu’on apporte, c’est le tableau complet : comprendre ce dont l’entreprise a besoin, le construire, le mettre en ligne, et le faire vivre quand de vrais clients l’utilisent. Les petites entreprises n’ont pas besoin de logiciels compliqués. Elles ont besoin de quelque chose qui marche dès le premier jour, et qui continue de marcher.",
    ],
    servicesEyebrow: "Ce que nous construisons",
    servicesTitle: "Où que vous en soyez, on s’en occupe.",
    servicesLead: "Du premier site web à une plateforme avec web, mobile et infrastructure cloud : une seule équipe, de la première discussion à la mise en production.",
    allServices: "Tous les services",
    workEyebrow: "Réalisations",
    workTitle: "De vrais produits. De vrais utilisateurs. Toujours en ligne.",
    workLead: "Chacun est parti d’un problème concret. Voici ce qui a été construit, comment, et ce qui a changé pour celles et ceux qui l’utilisent.",
    allProjects: "Toutes les réalisations",
    nowEyebrow: "Sur l’établi",
    nowTitle: "Ce sur quoi on travaille en ce moment.",
    nowLead: "Une partie est en ligne, une autre est encore pleine de sciure.",
    whyEyebrow: "Pourquoi nous",
    whyTitle: "Pensé pour votre entreprise, bien après le lancement.",
    processEyebrow: "Notre méthode",
    processTitle: "Pas de mystère. Pas de facture surprise.",
    processLead: "Six étapes claires, qui se terminent chacune par quelque chose que vous pouvez voir, cliquer et commenter.",
    processLink: "La méthode en détail",
    blogEyebrow: "Sur le blog",
    blogTitle: "Tout frais sorti de l’atelier.",
    blogLead: "Architecture, outils, cloud, IA, et de temps en temps ce qui a cassé à 2 h du matin. Les articles sont en anglais.",
    readBlog: "Lire le blog",
    techEyebrow: "Technologies",
    techTitle: "Des outils qui ont fait leurs preuves.",
    techLead: "Choisis parce qu’ils tiennent en production, pas parce qu’ils sont à la mode cette semaine. Chacun indique où il a été utilisé.",
  },
};

const statusStyle = {
  live: { dot: "bg-success", text: "text-success", icon: Rocket },
  building: { dot: "bg-accent", text: "text-accent", icon: Hammer },
  writing: { dot: "bg-amber-400", text: "text-amber-500 dark:text-amber-300", icon: PenLine },
} as const;

export function HomePage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const d = t(locale);
  const lp = (path: string) => localePath(locale, path);
  const [lead, ...rest] = getFeaturedProjects(locale);
  const posts = getAllPosts().slice(0, 3);
  const nowItems = getNowItems(locale);
  const reasons = getReasons(locale);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent)]" />
        <div aria-hidden className="animate-drift absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-accent/20 blur-[120px]" />
        <div className="container-page relative grid items-center gap-14 pt-12 pb-20 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:pt-24 lg:pb-28">
          <div>
            {profile.availability.show && (
              <p className="animate-rise inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/70 py-1.5 pr-4 pl-3 text-sm text-muted backdrop-blur">
                <span className="animate-pulse-dot size-2 rounded-full bg-success" aria-hidden />
                {locale === "fr" ? profile.availability.labelFr : profile.availability.label}
              </p>
            )}
            <h1
              className="animate-settle mt-7 text-[2.6rem] leading-[1.04] font-semibold tracking-[-0.035em] text-fg sm:text-6xl lg:text-[4.2rem]"
              style={{ ["--delay" as string]: "80ms" }}
            >
              {c.h1a} <span className="text-accent">{c.h1b}</span>
            </h1>
            <p className="animate-settle mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl" style={{ ["--delay" as string]: "160ms" }}>
              {c.lead}
            </p>
            <div className="animate-rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ ["--delay" as string]: "240ms" }}>
              <ButtonLink href={lp("/start-a-project/")} size="lg">
                {d.startProject} <ArrowRight aria-hidden />
              </ButtonLink>
              <ButtonLink href={lp("/projects/")} variant="secondary" size="lg">
                {c.explore}
              </ButtonLink>
            </div>
            <ul className="animate-rise mt-10 grid gap-2.5 text-sm text-muted sm:grid-cols-2" style={{ ["--delay" as string]: "320ms" }}>
              {c.checks.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="animate-rise" style={{ ["--delay" as string]: "200ms" }}>
            <ProductShowcase locale={locale} />
          </div>
        </div>
      </section>

      {/* ---------- Proof strip ---------- */}
      <section aria-label={c.proofLabel} className="border-y border-border bg-surface/50">
        <div className="container-page grid grid-cols-2 gap-px lg:grid-cols-4">
          {c.proof.map((p) => (
            <Link key={p.name} href={lp(p.href)} className="group flex flex-col gap-1 px-1 py-6 sm:px-4 sm:py-7">
              <span className="flex items-center gap-2 font-semibold text-fg">
                {p.name}
                {p.award && <Award className="size-4 text-accent" aria-label={c.award} />}
              </span>
              <span className="text-sm text-muted group-hover:text-fg">{p.text}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- Story ---------- */}
      <Section aria-labelledby="story-title">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">{c.storyEyebrow}</p>
            <h2 id="story-title" className="mt-4 text-3xl leading-tight font-semibold text-fg sm:text-4xl">
              {c.storyTitle}
            </h2>
            <div className="mt-10 overflow-hidden rounded-3xl border border-border">
              <StoryArt />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="prose-body text-lg">
            {c.story.map((para, i) => (
              <p key={i} className={i === 0 ? "text-xl text-fg/90" : undefined}>
                {para}
              </p>
            ))}
          </Reveal>
        </div>
      </Section>

      {/* ---------- Services ---------- */}
      <Section id="services" aria-labelledby="services-title" className="border-t border-border bg-surface/30">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow={c.servicesEyebrow}
              title={<span id="services-title">{c.servicesTitle}</span>}
              lead={c.servicesLead}
            />
            <ButtonLink href={lp("/services/")} variant="secondary" className="self-start md:self-end">
              {c.allServices}
            </ButtonLink>
          </div>
          <div className="mt-12">
            <ServicesGrid locale={locale} />
          </div>
        </div>
      </Section>

      {/* ---------- Work ---------- */}
      <Section id="work" aria-labelledby="work-title">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow={c.workEyebrow}
              title={<span id="work-title">{c.workTitle}</span>}
              lead={c.workLead}
            />
            <ButtonLink href={lp("/projects/")} variant="secondary" className="self-start md:self-end">
              {c.allProjects}
            </ButtonLink>
          </div>
          <div className="mt-12 grid gap-6">
            <Reveal>
              <ProjectCard project={lead} large locale={locale} />
            </Reveal>
            <div className="grid gap-6 md:grid-cols-2">
              {rest.slice(0, 4).map((p, i) => (
                <Reveal key={p.slug} delay={(i % 2) * 0.08}>
                  <ProjectCard project={p} locale={locale} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ---------- Now ---------- */}
      <Section aria-labelledby="now-title" className="border-t border-border bg-surface/30">
        <div className="container-page">
          <SectionHeading
            eyebrow={c.nowEyebrow}
            title={<span id="now-title">{c.nowTitle}</span>}
            lead={c.nowLead}
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {nowItems.map((n, i) => {
              const st = statusStyle[n.status];
              const body = (
                <>
                  <div className="flex items-center justify-between">
                    <p className={cn("inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider", st.text)}>
                      <span className={cn("size-1.5 rounded-full", st.dot, n.status !== "live" && "animate-pulse")} aria-hidden />
                      {c.status[n.status]}
                    </p>
                    <span className={cn("grid size-9 place-items-center rounded-xl border border-border bg-bg", st.text)}>
                      <st.icon className="size-4" aria-hidden />
                    </span>
                  </div>
                  <h3 className="mt-3 font-semibold text-fg">{n.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{n.text}</p>
                  {n.href && (
                    <span className="mt-4 inline-flex items-center gap-1 text-sm text-fg">
                      {d.cards.takeALook} <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  )}
                </>
              );
              return (
                <Reveal as="li" key={n.title} delay={(i % 3) * 0.05}>
                  {n.href ? (
                    <Link href={lp(n.href)} className="block h-full rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-strong">
                      {body}
                    </Link>
                  ) : (
                    <div className="h-full rounded-2xl border border-dashed border-border-strong bg-surface p-6">{body}</div>
                  )}
                </Reveal>
              );
            })}
          </ul>
        </div>
      </Section>

      {/* ---------- Why us ---------- */}
      <Section aria-labelledby="why-title">
        <div className="container-page">
          <SectionHeading
            eyebrow={c.whyEyebrow}
            title={<span id="why-title">{c.whyTitle}</span>}
          />
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r.title} delay={(i % 4) * 0.05}>
                <ReasonIcon index={i} />
                <h3 className="mt-5 font-semibold text-fg">{r.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{r.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* ---------- Process ---------- */}
      <Section aria-labelledby="process-title" className="border-t border-border bg-surface/30">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow={c.processEyebrow}
              title={<span id="process-title">{c.processTitle}</span>}
              lead={c.processLead}
            />
            <ButtonLink href={lp("/process/")} variant="secondary" className="self-start md:self-end">
              {c.processLink}
            </ButtonLink>
          </div>
          <div className="mt-12">
            <ProcessSteps locale={locale} />
          </div>
        </div>
      </Section>

      {/* ---------- Blog ---------- */}
      {posts.length > 0 && (
        <Section aria-labelledby="blog-title">
          <div className="container-page">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow={c.blogEyebrow}
                title={<span id="blog-title">{c.blogTitle}</span>}
                lead={c.blogLead}
              />
              <ButtonLink href="/blog/" variant="secondary" className="self-start md:self-end">
                {c.readBlog}
              </ButtonLink>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {posts.map((p) => (
                <PostCard key={p.slug} post={p} locale={locale} />
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* ---------- Tech ---------- */}
      <Section aria-labelledby="tech-title" className="border-t border-border bg-surface/30">
        <div className="container-page">
          <SectionHeading
            eyebrow={c.techEyebrow}
            title={<span id="tech-title">{c.techTitle}</span>}
            lead={c.techLead}
          />
          <div className="mt-12">
            <TechExpertise locale={locale} />
          </div>
        </div>
      </Section>

      <CtaBand locale={locale} />
    </>
  );
}
