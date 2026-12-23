import type { NowItem } from "../now";
import type { SkillGroup } from "../skills";
import type { TimelineItem } from "../experience";

/** French versions of the smaller data files. Same order and facts as the English ones. */

export const processStepsFr = [
  {
    n: "01",
    name: "Découverte",
    summary: "Comprendre l’activité et le besoin.",
    detail:
      "Une discussion sur votre activité, vos clients et le problème. On demande comment les choses se passent aujourd’hui, ce que ça vous coûte et à quoi ressemble la réussite.",
    output: "Un court résumé écrit des objectifs, des utilisateurs et des contraintes.",
  },
  {
    n: "02",
    name: "Cadrage",
    summary: "Définir le périmètre, l’architecture et le calendrier.",
    detail:
      "On s’accorde sur ce que contient la première version et sur ce qui attendra. On choisit l’architecture la plus simple qui répond au besoin et on découpe le travail en étapes.",
    output: "Périmètre, étapes, calendrier et un devis ferme ou une estimation.",
  },
  {
    n: "03",
    name: "Design",
    summary: "Créer l’expérience et l’interface.",
    detail: "Des écrans et des parcours pensés pour vos vrais utilisateurs et leurs appareils, validés avec vous avant d’écrire du code.",
    output: "Des maquettes cliquables ou annotées des écrans clés.",
  },
  {
    n: "04",
    name: "Développement",
    summary: "Construire la solution web ou mobile.",
    detail:
      "Construit par courtes itérations sur un environnement de prévisualisation que vous ouvrez quand vous voulez. Vous voyez l’avancée chaque semaine, pas seulement à la fin.",
    output: "Un logiciel qui fonctionne sur un lien de prévisualisation, mis à jour tout au long du projet.",
  },
  {
    n: "05",
    name: "Tests",
    summary: "Vérifier la sécurité, la qualité et les performances.",
    detail:
      "Des tests automatisés là où ils comptent, des tests manuels sur de vrais téléphones et navigateurs, et des contrôles sur les droits d’accès, les saisies et la vitesse des pages.",
    output: "Une version candidate testée et la liste de ce qui a été vérifié.",
  },
  {
    n: "06",
    name: "Mise en ligne",
    summary: "Lancer et assurer le support convenu.",
    detail:
      "Mise en ligne sur votre domaine en HTTPS, avec sauvegardes et supervision, puis une passation et la période de support convenue.",
    output: "Le produit en ligne, la documentation, et l’accès à tout ce qui vous appartient.",
  },
] as const;

export const reasonsFr = [
  { title: "Pensé pour votre activité", text: "Chaque projet part de la façon dont votre entreprise fonctionne, pas d’un modèle tout fait ou d’une technologie à la mode." },
  { title: "Une technologie moderne et éprouvée", text: "Next.js, Angular, Flutter, Spring Boot et Kubernetes : les mêmes outils qui font tourner nos propres produits en production." },
  { title: "Une architecture qui peut grandir", text: "Une API et un modèle de données propres dès le départ : une application mobile, une nouvelle boutique ou un partenaire ne veulent pas dire tout refaire." },
  { title: "Le mobile d’abord", text: "Conçu et testé sur de vrais téléphones et de vrais réseaux, y compris des Android d’entrée de gamme et une data chère." },
  { title: "Une communication claire et directe", text: "Vous parlez aux personnes qui construisent votre produit, en français ou en anglais. Chaque semaine, une avancée que vous pouvez ouvrir et essayer." },
  { title: "Tourné vers les résultats", text: "L’objectif : plus de clients, moins d’erreurs ou des heures gagnées. Les fonctionnalités sont choisies pour ça, pas pour la facture." },
  { title: "Mise en ligne et support inclus", text: "Le travail ne s’arrête pas au code : hébergement, HTTPS, sauvegardes, supervision et le support convenu après le lancement." },
  { title: "Tout vous appartient", text: "Votre code, vos données, vos comptes et votre domaine. Aucun enfermement." },
] as const;

export const principlesFr = [
  { title: "Un périmètre fixe par étape", text: "Chaque étape a un périmètre et un prix convenus. Les changements se discutent avant d’être construits, jamais en découvrant la facture." },
  { title: "Une avancée concrète chaque semaine", text: "Un lien de prévisualisation que vous ouvrez sur votre téléphone, mis à jour au fil du travail. Vous testez du logiciel, pas des diapositives." },
  { title: "Un seul interlocuteur", text: "La personne à qui vous parlez est celle qui construit votre produit. Pas de téléphone arabe, pas de chargé de compte." },
  { title: "Tout vous appartient", text: "Dépôt de code, domaine, hébergement et comptes des stores sont à votre nom dès le départ." },
];

export const nowItemsFr: NowItem[] = [
  {
    status: "live",
    title: "La marketplace Sougba",
    text: "Les boutiques de Bamako en ligne par quartier, joignables sur WhatsApp. Les nouveautés sortent en même temps sur le web et Android.",
    href: "/projects/sougba/",
  },
  {
    status: "building",
    title: "L’espace Fere",
    text: "Le travail continue sur la caisse, le stock et les commandes que les gérants pilotent depuis leur téléphone.",
    href: "/projects/fere/",
  },
  {
    status: "building",
    title: "Une marketplace B2B + B2C pour l’Inde",
    text: "Une marketplace multi-vendeurs en développement. On en dira plus quand elle sera en ligne.",
  },
  {
    status: "live",
    title: "La boutique en ligne Nafas Perfumes",
    text: "Une parfumerie de Bengaluru qui vend désormais en ligne, gérée de bout en bout par sa gérante.",
    href: "/projects/nafas-perfumes/",
  },
  {
    status: "writing",
    title: "Notes de terrain",
    text: "Architecture, outils, cloud et IA, racontés sur le blog (en anglais) au fil de ce qu’on apprend.",
    href: "/blog/",
  },
];

const skillNamesFr: Record<string, string> = {
  Frontend: "Frontend",
  Mobile: "Mobile",
  Backend: "Backend",
  Data: "Données",
  "Cloud & DevOps": "Cloud et DevOps",
  AI: "IA",
  "HTML & CSS": "HTML et CSS",
  "REST APIs": "API REST",
  "MySQL, SQLite": "MySQL, SQLite",
  "Linux & Nginx": "Linux et Nginx",
  "LLM & vision APIs (Bedrock, Groq, Azure)": "API de LLM et de vision (Bedrock, Groq, Azure)",
  "Output validation (Pydantic)": "Validation des réponses (Pydantic)",
  "AI-assisted development": "Développement assisté par IA",
};

export function translateSkills(groups: SkillGroup[]): SkillGroup[] {
  return groups.map((g) => ({
    name: skillNamesFr[g.name] ?? g.name,
    items: g.items.map((i) => ({ ...i, name: skillNamesFr[i.name] ?? i.name })),
  }));
}

export const timelineFr: TimelineItem[] = [
  {
    period: "Oct. 2024 – aujourd’hui",
    title: "Fondateur et ingénieur logiciel full-stack",
    org: "Sougba",
    kind: "Product",
    points: [
      "A fondé et construit une marketplace et une plateforme de gestion pour les boutiques au Mali.",
      "Application web, application Android et back-office, comme une seule expérience pour les boutiques et les acheteurs.",
      "La fait tourner chaque jour, pour que les boutiques ne perdent jamais une vente.",
    ],
  },
  {
    period: "Sept. 2018 – aujourd’hui",
    title: "Fondateur et développeur logiciel full-stack",
    org: "SAM Informatique Mali, Bamako",
    kind: "Work",
    points: [
      "Des logiciels pour les entreprises locales, de la compréhension du besoin à la livraison et au suivi.",
      "Encadre deux développeurs juniors : revues de code et planification des tâches.",
      "Maintenance et support informatique : matériel, installation des systèmes, réseau et dépannage.",
    ],
  },
  {
    period: "Nov. 2026",
    title: "Prix du projet le plus utile socialement",
    org: "TechKubik National Level Project Expo 2026, avec l’équipe RasteScan",
    kind: "Award",
    points: ["Prix et récompense en espèces pour RasteScan, un portail public de réparation des routes avec inspection par IA."],
  },
  {
    period: "Juil. 2026 – aujourd’hui",
    title: "Programme de troisième cycle en architecture multi-cloud et DevOps",
    org: "Hero Vired",
    kind: "Education",
    points: ["AWS, Terraform, CI/CD et conteneurs, avec des projets de déploiement notés comme Travel Memory."],
  },
  {
    period: "Oct. 2025 – août 2027 (prévu)",
    title: "Master of Computer Applications (MCA)",
    org: "CMR University, Bengaluru",
    kind: "Education",
    points: [],
  },
  {
    period: "2019 – 2023",
    title: "Licence en génie logiciel",
    org: "SUP IGA – Institut Supérieur du Génie Appliqué, Bamako",
    kind: "Education",
    points: [],
  },
];

export const timelineKindFr: Record<TimelineItem["kind"], string> = {
  Work: "Travail",
  Product: "Produit",
  Education: "Formation",
  Award: "Prix",
  Certificate: "Certificat",
};

export const certificatesFr = [
  { name: "Cisco ThingQbator (Nasscom Foundation, RVCE) — Flutter et Dart", date: "Août 2026" },
  { name: "Certification en ligne NPTEL — Python", date: "Mars 2026" },
];

export const projectTypesFr: Record<string, string> = {
  website: "Site web",
  "web-app": "Application web",
  "mobile-app": "Application mobile",
  ecommerce: "E-commerce",
  "custom-software": "Logiciel sur mesure",
  "cloud-devops": "Cloud et DevOps",
  "ai-automation": "IA et automatisation",
  other: "Autre",
};

export const budgetRangesFr: Record<string, string> = {
  "under-500": "Moins de 500 $",
  "500-1500": "500 $ – 1 500 $",
  "1500-5000": "1 500 $ – 5 000 $",
  "5000-10000": "5 000 $ – 10 000 $",
  "over-10000": "Plus de 10 000 $",
  "not-sure": "Je ne sais pas encore",
};

export const timelinesFr: Record<string, string> = {
  asap: "Dès que possible",
  "1-month": "D’ici un mois",
  "3-months": "D’ici trois mois",
  flexible: "Flexible",
};
