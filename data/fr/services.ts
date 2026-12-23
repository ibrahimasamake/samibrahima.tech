import type { Service } from "../services";

/** French version of data/services.ts. Same slugs, same order, same facts. */
export const servicesFr: Service[] = [
  {
    slug: "web-development",
    name: "Développement web",
    short: "Sites, applications web, tableaux de bord et portails rapides et faciles à gérer.",
    seoTitle: "Création de sites et d’applications web",
    seoDescription:
      "Sites vitrines, landing pages, plateformes SaaS, tableaux de bord, systèmes de réservation et portails sur mesure, avec Next.js, Angular et un backend solide.",
    headline: "Des sites et des applications web sur lesquels votre activité peut compter.",
    summary:
      "Du site d’entreprise rapide à la plateforme SaaS complète : des pages bien référencées, des interfaces qui marchent sur des téléphones d’entrée de gamme, et un backend qui protège vos données.",
    offerings: [
      { title: "Sites d’entreprise", text: "Un site clair et rapide qui explique ce que vous faites et transforme les visiteurs en demandes." },
      { title: "Landing pages", text: "Une page, un objectif : lancer un produit, mener une campagne, collecter des inscriptions." },
      { title: "Plateformes SaaS", text: "Comptes, rôles, modèle de données prêt pour les abonnements et back-office d’administration." },
      { title: "Applications web", text: "Des outils sur mesure que votre équipe ou vos clients utilisent chaque jour, dans le navigateur." },
      { title: "Tableaux de bord", text: "Ventes, stock et activité sur un seul écran, avec les chiffres que vous utilisez vraiment." },
      { title: "Systèmes de réservation", text: "Rendez-vous, réservations et disponibilités, avec confirmation par e-mail ou WhatsApp." },
      { title: "Portails sur mesure", text: "Portails clients, fournisseurs ou employés, avec connexion sécurisée et les bons accès pour chaque rôle." },
    ],
    deliverables: [
      "Un site ou une application responsive, testé sur téléphone, tablette et ordinateur",
      "Les bases du référencement : titres, descriptions, sitemap, données structurées",
      "Des écrans d’administration pour modifier le contenu sans développeur",
      "Mise en ligne sur votre nom de domaine, en HTTPS",
      "Le code source dans un dépôt qui vous appartient",
    ],
    stack: ["Next.js", "React", "Angular (SSR)", "TypeScript", "Tailwind CSS", "Spring Boot", "Node.js", "PostgreSQL"],
    proof: ["sougba", "nafas-perfumes", "rastescan"],
    goodFit: [
      "Vous voulez un site qui amène des clients, pas une simple plaquette",
      "Votre équipe tourne sur des tableurs et WhatsApp et a besoin d’un vrai outil",
      "Vous avez une idée de produit web et voulez une première version en production",
    ],
    faqs: [
      { q: "Pourrai-je modifier le contenu moi-même ?", a: "Oui. Là où le contenu change souvent, vous avez des écrans d’administration simples. La gérante de Nafas Perfumes ajoute des parfums et change les prix seule." },
      { q: "Est-ce que ça marchera sur des téléphones modestes ?", a: "C’est la règle. Sougba a été conçu pour des téléphones Android d’entrée de gamme et une data mobile chère, et ça se voit sur chaque écran." },
    ],
  },
  {
    slug: "mobile-apps",
    name: "Applications mobiles",
    short: "Applications Android et iOS à partir d’un seul code Flutter, reliées à votre backend.",
    seoTitle: "Développement d’applications mobiles Android, iOS et multiplateforme",
    seoDescription:
      "Applications mobiles multiplateformes en Flutter pour Android et iOS : applications métier, applications clients et intégrations d’API.",
    headline: "Des applications mobiles que vos clients et vos équipes continuent d’utiliser.",
    summary:
      "Un seul code Flutter pour Android et iOS, branché sur la même API que votre site : chaque fonctionnalité sort en même temps sur le web et le mobile.",
    offerings: [
      { title: "Applications Android", text: "Construites, signées et préparées pour Google Play, comme l’application Sougba." },
      { title: "Applications iOS", text: "Le même code Flutter compilé pour iPhone et préparé pour la validation de l’App Store." },
      { title: "Applications multiplateformes", text: "Un seul code, deux stores, une seule équipe à qui parler." },
      { title: "Applications métier", text: "Caisse, inventaire, rapports de terrain : des outils pour vos équipes, sur leur téléphone." },
      { title: "Applications clients", text: "Catalogues, commandes, réservations et notifications pour vos clients." },
      { title: "Intégrations d’API", text: "Paiements, cartes, messagerie et vos systèmes existants, reliés par une API propre." },
    ],
    deliverables: [
      "Une application Android et/ou iOS à partir d’un seul code Flutter",
      "La préparation des fiches store (captures, descriptions, données de confidentialité)",
      "Une API backend partagée avec votre site",
      "Notifications push et fonctionnement hors ligne là où c’est utile",
      "Le code source dans un dépôt qui vous appartient",
    ],
    stack: ["Flutter", "Dart", "REST APIs", "Push notifications", "Spring Boot", "FastAPI"],
    proof: ["sougba", "rastescan"],
    goodFit: [
      "Vos clients vivent sur leur téléphone et votre site ne suffit plus",
      "Vos équipes ont besoin d’un outil utilisable en boutique ou sur le terrain",
      "Vous voulez un seul produit sur web, Android et iOS sans trois équipes séparées",
    ],
    faqs: [
      { q: "Flutter ou natif ?", a: "Flutter pour presque toutes les applications métier : un seul code, des performances proches du natif, un coût plus bas. Le natif seulement quand une fonctionnalité l’exige vraiment." },
      { q: "Vous publiez sur les stores ?", a: "Oui. Les versions sont préparées et soumises sous vos propres comptes développeur, pour que les applications restent à vous." },
    ],
  },
  {
    slug: "custom-software",
    name: "Logiciels sur mesure et backend",
    short: "Gestion de stock, caisse, CRM, outils de type ERP et les API qui les font tourner.",
    seoTitle: "Logiciels sur mesure : caisse, gestion de stock, CRM et plateformes métier",
    seoDescription:
      "Logiciels de gestion sur mesure : stock, point de vente, CRM, gestion des commandes et plateformes de type ERP, avec un backend et des API solides.",
    headline: "Un logiciel taillé pour la façon dont votre entreprise fonctionne vraiment.",
    summary:
      "Les outils du marché sont faits pour l’entreprise de quelqu’un d’autre. Nous construisons le système qu’il vous faut : stock, ventes, commandes, clients et rapports, avec le backend et les API pour grandir.",
    offerings: [
      { title: "Gestion de stock", text: "Produits, niveaux de stock, mouvements et alertes de stock bas, sur plusieurs boutiques." },
      { title: "Point de vente", text: "Encaissement rapide, reçus et historique des ventes qui suivent automatiquement le stock." },
      { title: "CRM", text: "Clients, fournisseurs, historique et relances au même endroit." },
      { title: "Plateformes de type ERP", text: "Boutiques, rôles, achats, ventes et rapports qui s’emboîtent." },
      { title: "Gestion des commandes", text: "De la commande à la livraison, avec des statuts que votre équipe et vos clients peuvent suivre." },
      { title: "Backend et API", text: "API REST et gRPC sécurisées, authentification, services orientés événements et intégrations." },
    ],
    deliverables: [
      "Un système qui fonctionne, avec des rôles et des droits pour votre équipe",
      "Une API documentée, prête pour une application mobile ou des partenaires",
      "Un modèle de données pensé pour vos rapports, pas seulement pour les écrans d’aujourd’hui",
      "Des sauvegardes automatiques et un déploiement que l’on peut reconstruire",
      "Une passation : documentation et visite guidée pour votre équipe",
    ],
    stack: ["Java 21", "Spring Boot 3", "Kafka", "gRPC", "Python", "FastAPI", "Node.js", "PostgreSQL", "MongoDB", "Redis"],
    proof: ["fere", "sougba", "voting-application"],
    goodFit: [
      "Vous suivez le stock ou les ventes dans un cahier ou un tableur",
      "Votre outil actuel fait 60 % de ce qu’il faut et vous complique le reste",
      "Il vous faut une API pour qu’un site, une application et des partenaires partagent les mêmes données",
    ],
    faqs: [
      { q: "Est-ce que ça marche avec plusieurs boutiques ?", a: "Oui. Fere, l’espace marchand construit pour Sougba, gère les boutiques, les rôles de l’équipe, le stock et les ventes par boutique." },
      { q: "À qui appartient le code ?", a: "À vous. Le dépôt, les données et le déploiement sont à vous dès le premier jour." },
    ],
  },
  {
    slug: "ecommerce",
    name: "E-commerce et marketplaces",
    short: "Boutiques en ligne et marketplaces multi-vendeurs, avec paiements et stock toujours à jour.",
    seoTitle: "Création de boutiques en ligne et de marketplaces",
    seoDescription:
      "Boutiques en ligne et marketplaces multi-vendeurs : catalogue, commandes, paiement en ligne ou à la livraison, gestion du stock et outils vendeurs.",
    headline: "Vendre en ligne sans perdre le fil de votre boutique.",
    summary:
      "Une boutique en ligne que vos clients aiment et que vous gérez seul, ou une vraie marketplace qui relie acheteurs et vendeurs, avec un stock et des commandes qui ne se contredisent jamais.",
    offerings: [
      { title: "Boutiques en ligne", text: "Catalogue, panier, paiement en ligne ou à la livraison." },
      { title: "Marketplaces multi-vendeurs", text: "Boutiques, produits, services et demandes d’acheteurs, avec une recherche rapide et des pages bien référencées." },
      { title: "Paiements", text: "Passerelles de paiement comme Razorpay, et paiement à la livraison là où les cartes sont rares." },
      { title: "Outils vendeurs", text: "Produits, stock, commandes et clients depuis un téléphone." },
      { title: "Contact via WhatsApp", text: "Les acheteurs joignent le vendeur directement, là où ils discutent déjà." },
    ],
    deliverables: [
      "Une vitrine testée d’abord sur mobile",
      "Un back-office pour les produits, les prix, le stock et les commandes",
      "L’intégration du paiement et les notifications de commande",
      "Des fiches produits pensées pour être trouvées sur Google",
      "Mise en ligne, sauvegardes et visite guidée de passation",
    ],
    stack: ["Next.js", "Angular (SSR)", "PostgreSQL", "Razorpay", "Spring Boot", "Docker"],
    proof: ["nafas-perfumes", "sougba", "fere"],
    goodFit: [
      "Les clients ne vous trouvent que s’ils passent devant votre boutique",
      "Vous vendez sur WhatsApp et voulez les commandes et le stock au même endroit",
      "Vous voulez lancer une marketplace pour une ville, un secteur ou une communauté",
    ],
    faqs: [
      { q: "Pourrai-je gérer la boutique sans développeur ?", a: "C’est le but. La gérante de Nafas Perfumes ajoute des produits, change les prix et traite les commandes seule." },
      { q: "Le paiement à la livraison est-il possible ?", a: "Oui, en plus du paiement en ligne." },
    ],
  },
  {
    slug: "cloud-devops",
    name: "Cloud et DevOps",
    short: "AWS, Docker, Kubernetes et CI/CD pour des mises en production banales et des données à l’abri.",
    seoTitle: "Cloud et DevOps : AWS, Docker, Kubernetes, CI/CD",
    seoDescription:
      "Déploiement cloud, infrastructure AWS, Docker et Kubernetes, pipelines CI/CD, GitOps, administration Linux, sauvegardes et supervision.",
    headline: "Une infrastructure qui rend les mises en production ennuyeuses, et garde vos données à l’abri.",
    summary:
      "Nous faisons tourner notre propre plateforme en production tous les jours. Les mêmes pratiques sont disponibles pour votre produit : déploiements automatiques, retour arrière en une étape, sauvegardes vraiment restaurées, et une supervision qui vous prévient avant les clients.",
    offerings: [
      { title: "Infrastructure AWS", text: "VPC, load balancers, auto scaling, certificats HTTPS, décrits en Terraform." },
      { title: "Déploiement cloud", text: "Passer d’un ordinateur portable ou d’un hébergement mutualisé à une installation fiable et reproductible." },
      { title: "Docker et Kubernetes", text: "Des services conteneurisés sur Kubernetes, gérés de façon déclarative." },
      { title: "CI/CD et GitOps", text: "Jenkins ou GitHub Actions pour construire et tester, Argo CD pour déployer. Chaque déploiement est un commit." },
      { title: "Administration Linux", text: "Serveurs, Nginx, réseau, Cloudflare et accès privé sécurisé." },
      { title: "Automatisation", text: "Des playbooks Ansible et des modules Terraform au lieu d’étapes manuelles." },
      { title: "Supervision et sauvegardes", text: "Rapports de santé planifiés, sauvegardes de base de données avec rétention, et exercices de restauration." },
    ],
    deliverables: [
      "Une infrastructure en code, reconstructible en quelques minutes",
      "Un pipeline du commit à la production, avec retour arrière en une étape",
      "Des sauvegardes planifiées, avec une restauration testée",
      "Des contrôles de santé et des alertes",
      "Un guide d’exploitation écrit pour votre équipe",
    ],
    stack: ["AWS", "Terraform", "Docker", "Kubernetes", "Argo CD", "Jenkins", "GitHub Actions", "Ansible", "Nginx", "Cloudflare", "Linux"],
    proof: ["travel-memory-aws", "rastescan"],
    goodFit: [
      "Les déploiements sont manuels, stressants, et une seule personne sait les faire",
      "Vous n’avez jamais restauré une sauvegarde, donc vous ne savez pas si vous en avez une",
      "Votre application tourne sur un seul serveur et doit survivre à une panne",
    ],
    faqs: [
      { q: "Ai-je besoin de Kubernetes ?", a: "Souvent non. Un petit produit est parfois mieux sur un seul serveur bien géré ou une plateforme managée. Nous recommandons l’installation la plus simple qui répond à vos besoins." },
      { q: "Pouvez-vous reprendre un déploiement existant ?", a: "Oui. On commence par un audit : ce qui tourne où, comment c’est déployé et sauvegardé, et ce qu’il faut corriger en premier." },
    ],
  },
  {
    slug: "ai-automation",
    name: "IA et automatisation",
    short: "Fonctionnalités à base de LLM, assistants et automatisation de tâches, avec des garde-fous.",
    seoTitle: "Intégration de l’IA et automatisation pour les entreprises",
    seoDescription:
      "Intégrations d’IA, applications à base de LLM, assistants, traitement intelligent de données et automatisation de processus, avec des règles et des garde-fous clairs.",
    headline: "Des fonctionnalités d’IA qui aident votre équipe, avec des règles qu’elle ne peut pas enfreindre.",
    summary:
      "Les modèles de langage et de vision sont utiles quand ils vivent à l’intérieur d’un logiciel simple et testable. Le modèle propose, vos règles décident. C’est ainsi que RasteScan a été construit, et c’est ainsi que nous construisons l’IA pour les entreprises.",
    offerings: [
      { title: "Intégrations d’IA", text: "Ajouter des fonctionnalités à base de modèles à une application web ou mobile existante." },
      { title: "Applications à base de LLM", text: "Chercher, résumer, classer et extraire dans vos documents et vos données." },
      { title: "Assistants IA", text: "Des assistants qui répondent à partir de votre propre contenu, avec des limites claires." },
      { title: "Automatisation des tâches", text: "Supprimer le copier-coller entre e-mails, tableurs et vos systèmes." },
      { title: "Traitement intelligent des données", text: "Transformer photos, formulaires et documents en données structurées et vérifiées." },
    ],
    deliverables: [
      "Un fournisseur de modèle remplaçable, pour ne pas être enfermé",
      "Une validation stricte des réponses, avec nouvelles tentatives",
      "Une relecture humaine pour les résultats peu sûrs",
      "Des protections avant que les données n’atteignent un modèle (par exemple flouter les visages)",
      "Un mode test qui fonctionne sans fournisseur d’IA",
    ],
    stack: ["Python", "FastAPI", "Pydantic", "Amazon Bedrock", "Groq", "Azure AI", "OpenCV", "LLM APIs"],
    proof: ["rastescan"],
    goodFit: [
      "Votre équipe passe des heures à trier, lire ou retaper des informations",
      "Vous voulez une fonctionnalité d’IA mais devez pouvoir lui faire confiance",
      "Vous voulez essayer l’IA sans miser tout votre produit sur un seul fournisseur",
    ],
    faqs: [
      { q: "L’IA prendra-t-elle des décisions seule ?", a: "Seulement là où vous l’autorisez. Dans RasteScan, le modèle évalue les dégâts, mais c’est du code simple qui fixe l’urgence, et tout ce qui est sous 60 % de confiance attend une personne." },
      { q: "Quel fournisseur d’IA utilisez-vous ?", a: "Celui qui convient à vos données, votre budget et votre région. Le fournisseur est derrière une seule interface, il peut donc être changé." },
    ],
  },
];
