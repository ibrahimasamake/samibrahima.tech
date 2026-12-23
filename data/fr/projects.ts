import type { Project } from "../projects";

type ImageText = { alt: string; caption?: string };

/** French text for each case study. Images, links and tech names come from data/projects.ts. */
export type ProjectTextFr = Pick<
  Project,
  "tagline" | "category" | "period" | "role" | "summary" | "challenge" | "solution" | "features" | "contribution" | "challenges" | "outcomes" | "similar"
> & {
  tech?: Project["tech"];
  architecture?: Project["architecture"];
  cover: ImageText;
  gallery?: ImageText[];
  links: { label: string; href?: string }[];
  moreWorkText?: string;
};

export const projectsFr: Record<string, ProjectTextFr> = {
  sougba: {
    tagline: "Une marketplace et une plateforme de gestion pour les boutiques au Mali.",
    category: "Marketplace · Web et mobile",
    period: "Oct. 2024 – aujourd’hui",
    role: "Fondateur et responsable produit",
    summary:
      "Sougba relie acheteurs, boutiques et prestataires de services au Mali. Les boutiques sont en ligne par quartier, les acheteurs les contactent directement sur WhatsApp, et les gérants pilotent leur boutique avec Fere, l’espace intégré pour le stock et les ventes.",
    challenge: [
      "À Bamako, la plupart des petites boutiques vendent sur WhatsApp et tiennent leurs comptes dans un cahier. Il leur faut deux choses : être trouvées en ligne, et un moyen simple de suivre le stock et les ventes.",
      "Les outils existants sont pensés pour d’autres marchés : chers, en anglais et gourmands en data mobile.",
    ],
    solution: [
      "Un seul produit sur le web, sur Android et dans un back-office pour l’équipe, pour que marchands et acheteurs retrouvent la même expérience partout.",
      "En français d’abord, pensé pour des téléphones Android modestes et une data chère : pages rapides, images légères, mise en page pensée pour le téléphone.",
      "Chaque fonctionnalité sort en même temps sur le web et le mobile.",
    ],
    features: [
      { title: "Marketplace publique", text: "Produits, services, boutiques et demandes d’acheteurs, avec une recherche rapide et des pages faciles à trouver sur Google." },
      { title: "Près de chez vous", text: "Boutiques et produits par quartier, pour trouver ce qui est proche." },
      { title: "Contact direct", text: "L’acheteur écrit au vendeur sur WhatsApp, sans intermédiaire." },
      { title: "Espace Fere", text: "Chaque boutique a une caisse, un livre de stock et un fichier clients sur son téléphone." },
      { title: "Back-office", text: "Des outils pour que l’équipe accueille les nouvelles boutiques et garde la marketplace propre." },
      { title: "Notifications", text: "Boutiques et acheteurs sont prévenus de ce qui compte pour eux, sur web et mobile." },
    ],
    tech: [{ group: "Plateformes", items: ["Application web", "Application Android (Google Play)", "Back-office de l’équipe"] }],
    contribution: [
      "A fondé le produit et l’a façonné avec des gérants de boutique et des acheteurs",
      "A conçu et construit l’application web, l’application mobile et le back-office",
      "Le fait tourner chaque jour pour les boutiques et les acheteurs",
    ],
    challenges: [
      {
        problem: "Les acheteurs utilisent des téléphones modestes avec une data chère.",
        solution: "Des pages rapides, des images légères et des textes simples, en français d’abord, ont guidé chaque écran.",
      },
      {
        problem: "Les boutiques vendent déjà sur WhatsApp et ne changeront pas leurs habitudes du jour au lendemain.",
        solution: "Sougba se branche sur WhatsApp au lieu de le remplacer : l’acheteur trouve la boutique en ligne, puis parle au vendeur là où il le fait déjà.",
      },
    ],
    outcomes: ["En ligne sur sougba.com, avec l’application Android sur Google Play"],
    cover: { alt: "Page d’accueil de la marketplace Sougba avec les catégories et les produits les plus vus à Bamako" },
    gallery: [
      { alt: "Sougba sur un téléphone : recherche, choix du quartier et catégories mises en avant", caption: "Pensé pour le téléphone : choix du quartier et catégories mises en avant." },
      { alt: "Image d’aperçu de la marketplace Sougba", caption: "La page d’accueil de la marketplace." },
    ],
    links: [{ label: "Visiter sougba.com" }],
    similar: "Un projet de marketplace ou de plateforme avec web et mobile ?",
  },
  fere: {
    tagline: "Caisse, stock et commandes pour les boutiques, sur n’importe quel téléphone.",
    category: "Logiciel de gestion · Caisse et stock",
    period: "2024 – aujourd’hui",
    role: "Conception produit et développement",
    summary:
      "Fere est l’espace marchand de Sougba : un back-office privé où la boutique gère son catalogue, son stock, ses ventes rapides, ses clients, son équipe et ses boutiques, et publie ses produits sur la marketplace.",
    challenge: [
      "Les gérants connaissent leur affaire, mais pas leur stock exact. Les ventes sont notées dans un cahier, quand elles le sont, et personne ne sait ce qui manque avant qu’un client le demande.",
      "Les logiciels de gestion du marché sont pensés, écrits et tarifés pour d’autres pays.",
    ],
    solution: [
      "Un espace qui part de ce que fait un gérant chaque jour : ajouter un produit avec une photo, le vendre, voir ce qu’il reste.",
      "Chaque vente met à jour le stock toute seule, et chaque changement est enregistré.",
      "Le même espace publie les produits sur la marketplace Sougba : passer en ligne est une étape, pas un second système.",
    ],
    features: [
      { title: "Catalogue", text: "Produits avec photos, catégorie, marque, référence, code-barres, prix d’achat et de vente." },
      { title: "Stock et mouvements", text: "Quantités par boutique, alertes de stock bas et historique de chaque mouvement." },
      { title: "Vente rapide", text: "Un écran de caisse rapide, plus l’encaissement par QR code." },
      { title: "Historique des ventes", text: "Chaque vente, consultable, avec ce qui a été vendu et à quel prix." },
      { title: "Clients et fournisseurs", text: "Fichier clients et contacts fournisseurs au même endroit." },
      { title: "Équipe et boutiques", text: "Des rôles comme gérant, et plusieurs boutiques sous une même entreprise." },
      { title: "Publications", text: "Envoyer des produits du catalogue privé vers la marketplace publique." },
      { title: "Rapports", text: "Un tableau de bord avec les chiffres qu’un gérant regarde en premier." },
    ],
    tech: [{ group: "Plateformes", items: ["Espace web", "Dans l’application mobile Sougba"] }],
    contribution: [
      "A conçu l’espace autour de la journée type d’un gérant de boutique",
      "A construit l’espace sur le web et sa place dans l’application mobile",
      "L’a relié à la marketplace pour publier les produits en une étape",
    ],
    challenges: [
      {
        problem: "Le stock et les ventes divergent quand ils sont notés à deux endroits.",
        solution: "Vendre et mettre à jour le stock, c’est une seule action : une vente met immédiatement à jour le stock, et les chiffres sont toujours d’accord.",
      },
      {
        problem: "Une entreprise, plusieurs boutiques, des employés différents.",
        solution: "Les boutiques et les rôles sont intégrés : chacun voit et modifie seulement ce qu’il doit.",
      },
    ],
    outcomes: ["En ligne dans Sougba, comme espace gratuit pour les boutiques"],
    cover: {
      alt: "L’espace Fere en mode sombre : ajout d’un produit avec photos, prix, quantité en stock et seuil d’alerte",
      caption: "Ajout d’un produit dans un espace de test. Le menu montre le stock, les mouvements, la vente rapide, l’historique, l’encaissement QR, les clients et l’équipe.",
    },
    links: [{ label: "L’essayer sur sougba.com" }],
    similar: "Besoin d’une caisse, d’une gestion de stock ou de commandes pour votre entreprise ?",
  },
  "nafas-perfumes": {
    tagline: "Une boutique en ligne pour une parfumerie de Bengaluru.",
    category: "E-commerce · Projet client",
    period: "Nov. 2026",
    role: "Développeur full-stack, de la première discussion au lancement",
    summary:
      "Nafas est un comptoir de parfums à Bengaluru, avec de très bons parfums et des clients fidèles. Si l’on ne passait pas devant le comptoir, Nafas n’existait pas en ligne. Aujourd’hui, les clients parcourent la collection et commandent depuis leur téléphone.",
    challenge: [
      "Une boutique où il fallait se déplacer : aucun moyen de voir la collection ou de commander sans venir.",
      "La gérante devait pouvoir tout gérer seule, sans développeur pour chaque nouveau parfum ou changement de prix.",
    ],
    solution: [
      "Une boutique en ligne pensée pour le mobile : parcourir toute la collection, choisir une taille et payer en ligne.",
      "Un back-office pour le catalogue, les commandes, le stock et les ventes du jour.",
      "Un contact WhatsApp pour les clients qui veulent un conseil personnalisé.",
    ],
    features: [
      { title: "Catalogue par taille", text: "Chaque parfum en 30, 60 et 100 ml, avec marques et huiles." },
      { title: "Paiement en ligne", text: "Paiement sécurisé avec Razorpay, UPI compris." },
      { title: "Back-office de la gérante", text: "Nouveau parfum, nouveau prix, nouvelle photo, sans développeur." },
      { title: "Commandes et stock", text: "Les commandes arrivent immédiatement ; le stock et les ventes du jour sont suivis." },
      { title: "Recherche", text: "Trouver un parfum par nom ou par marque depuis n’importe quelle page." },
      { title: "Service personnalisé", text: "Un lien WhatsApp pour les questions et les conseils." },
    ],
    tech: [
      { group: "Application", items: ["Next.js", "TypeScript", "PostgreSQL"] },
      { group: "Paiements", items: ["Razorpay", "UPI"] },
      { group: "Déploiement", items: ["Docker"] },
    ],
    contribution: [
      "A compris le fonctionnement de la boutique et ce que la gérante devait faire seule",
      "A conçu et construit la vitrine et le back-office",
      "A intégré les paiements et mis la boutique en ligne sur son propre domaine",
    ],
    challenges: [
      {
        problem: "La gérante n’est pas technique et n’a pas de développeur sous la main.",
        solution: "Chaque tâche courante (produits, prix, photos, commandes) se fait dans un back-office simple, pensé pour une seule personne.",
      },
    ],
    outcomes: ["En ligne sur nafasperfume.com", "La gérante gère produits, prix et commandes sans développeur"],
    cover: { alt: "Page d’accueil de Nafas Perfumes avec les prix pour 30, 60 et 100 ml" },
    gallery: [
      { alt: "La boutique en ligne Nafas Perfumes sur un téléphone", caption: "La plupart des clients commandent depuis leur téléphone." },
      { alt: "Le comptoir Nafas Perfumes à Bengaluru, avec deux clients vus de dos", caption: "La boutique que le site met désormais en ligne." },
    ],
    links: [{ label: "Visiter nafasperfume.com" }],
    similar: "Envie de vendre en ligne tout en gérant votre boutique vous-même ?",
  },
  rastescan: {
    tagline: "Un suivi public des réparations de routes, de la photo d’un citoyen à la preuve de réparation.",
    category: "Civic tech · IA · Web et mobile",
    period: "Nov. 2026",
    role: "Membre de l’équipe (quatre étudiants en MCA, CMR University)",
    summary:
      "Les citoyens photographient les routes abîmées, les signalements les plus dangereux remontent en tête de la file de la ville, et chacun peut suivre chaque signalement jusqu’à la preuve de réparation. Prix du projet le plus utile socialement au TechKubik National Level Project Expo 2026.",
    challenge: [
      "Les routes abîmées arrivent à la ville par une photo WhatsApp, un post sur les réseaux sociaux ou un appel. Une bouche d’égout ouverte et une petite fissure attendent dans la même pile.",
      "Les résultats sont publiés en totaux, ce qui ne dit pas à un citoyen si sa route a été réparée, ni en combien de temps.",
    ],
    solution: [
      "Un portail public en anglais, kannada et hindi : une photo et un lieu, sans compte, avec une file d’attente hors ligne.",
      "Les visages et les plaques sont floutés avant que la photo ne soit stockée ou envoyée à une IA.",
      "Un modèle de vision évalue les dégâts ; un code serveur simple décide de l’urgence et des délais.",
      "Les équipes envoient une photo depuis le chantier, et la page publique montre l’avant et l’après.",
    ],
    features: [
      { title: "Signaler en quelques secondes", text: "Photo et lieu, sans compte, hors ligne et en trois langues." },
      { title: "La vie privée d’abord", text: "Visages et plaques floutés avant stockage ou passage à l’IA." },
      { title: "Inspection IA contrôlée", text: "L’analyse des pixels guide le modèle et rejette les cadres posés sur des voitures, des bâtiments ou le ciel." },
      { title: "File priorisée pour les agents", text: "Triée par urgence, délai, gravité et nombre de signalements." },
      { title: "Preuve de réparation", text: "Photos avant et après, vérifiées à nouveau avant qu’un signalement soit clos." },
      { title: "Coût indicatif", text: "Le modèle mesure, le serveur fait les calculs." },
    ],
    tech: [
      { group: "Backend", items: ["Python", "FastAPI", "Pydantic", "SQLite", "OpenCV", "Pillow"] },
      { group: "Web et mobile", items: ["React 19", "Vite", "TypeScript", "Leaflet", "Flutter", "Capacitor"] },
      { group: "IA", items: ["Amazon Bedrock (Nova)", "Groq", "Azure", "Mode test hors ligne"] },
      { group: "Plateforme", items: ["AWS EC2, S3, CloudFront", "Terraform", "Ansible", "GitHub Actions"] },
    ],
    architecture: {
      layers: [
        { label: "Clients", nodes: [{ name: "Portail web", detail: "React 19 · Vite · TypeScript" }, { name: "Android", detail: "Flutter · build Capacitor" }] },
        { label: "Edge", nodes: [{ name: "CloudFront", detail: "HTTPS" }] },
        { label: "API", nodes: [{ name: "FastAPI sur EC2", detail: "API publique, citoyens et agents · règles d’urgence · journal d’audit · tâche de reprise" }] },
        {
          label: "Stockage et IA",
          nodes: [
            { name: "SQLite", detail: "signalements, historique, agents, quartiers" },
            { name: "S3", detail: "photos floutées uniquement" },
            { name: "Fournisseur d’IA", detail: "Bedrock, Groq ou Azure, remplaçable" },
          ],
        },
      ],
      note: "L’IA est une seule boîte remplaçable. Tout autour, c’est du code simple et testable.",
    },
    contribution: [
      "Un des quatre membres de l’équipe : Aditi Varsha, Chaitanya, Ibrahima et Vishnu",
      "A écrit le récit public du projet et les leçons apprises, en lien ci-dessous",
    ],
    challenges: [
      {
        problem: "En deux jours, un fournisseur d’IA a été bloqué, un autre modèle a été arrêté et un troisième demandait un traitement spécial.",
        solution: "Le modèle est derrière une seule interface. Les règles d’urgence n’ont jamais vécu chez un fournisseur, elles n’ont donc pas bougé.",
      },
      {
        problem: "Une IA ne doit jamais sous-estimer un danger.",
        solution: "Une bouche d’égout ouverte est toujours critique dans le code, quoi qu’en dise le modèle. Sous 60 % de confiance, une personne vérifie avant toute publication.",
      },
      {
        problem: "Une IA occupée ou en panne pourrait faire perdre des signalements.",
        solution: "Les signalements sont enregistrés en attente et une tâche de fond les termine plus tard. Chaque réponse doit respecter un schéma strict.",
      },
    ],
    outcomes: [
      "Prix du projet le plus utile socialement et prix en espèces, TechKubik National Level Project Expo 2026",
      "108 tests backend au vert, avec des jobs de CI pour le backend, le web et l’infrastructure",
      "Pas encore prouvé : la précision de l’IA sur des photos locales, et l’usage réel par une ville. La démo utilise des photos de jeux de données publics.",
    ],
    cover: { alt: "La file des agents RasteScan avec des signalements de démo triés par urgence", caption: "File des agents, avec des données de démo." },
    gallery: [
      { alt: "Format de résultat d’un signalement RasteScan sur une photo de route de démo", caption: "Format du résultat, sur une photo annotée d’un jeu de données." },
      { alt: "Carte publique des signalements RasteScan", caption: "Carte publique des signalements." },
      { alt: "Tableau public des résultats RasteScan", caption: "Tableau public." },
      { alt: "L’équipe RasteScan reçoit le prix du projet le plus utile socialement", caption: "Remise des prix, HKBK College of Engineering, Bengaluru." },
    ],
    links: [{ label: "Lire l’histoire complète", href: "/fr/rastescan.html" }, { label: "Code source sur GitHub" }],
    similar: "Vous pensez à une fonctionnalité d’IA en laquelle vous pouvez avoir confiance ?",
  },
  "travel-memory-aws": {
    tagline: "Une application MERN rendue hautement disponible sur deux zones de disponibilité.",
    category: "Cloud · AWS · Terraform",
    period: "2026 · Programme Hero Vired",
    role: "Ingénieur cloud (projet noté)",
    summary:
      "Un déploiement de l’application open source Travel Memory (MERN) sur AWS qui survit à la panne d’un serveur sans que l’utilisateur le remarque : deux zones de disponibilité, des load balancers public et interne, de l’auto scaling et du HTTPS, le tout reconstruit depuis Terraform.",
    challenge: [
      "Prendre une application qui tourne sur une seule machine et la faire survivre à une panne de serveur en plein pic de trafic.",
      "Garder l’API hors d’internet.",
    ],
    solution: [
      "Le DNS Cloudflare pointe vers un Application Load Balancer public qui termine le HTTPS avec un certificat ACM.",
      "Nginx sur chaque instance frontend sert React et transmet les appels d’API à un load balancer interne.",
      "Les instances backend sont dans des sous-réseaux privés sans IP publique ; le trafic sortant passe par une passerelle NAT.",
      "Des groupes d’auto scaling frontend et backend (min. 2, max. 4) s’ajustent sur le CPU à 50 %.",
    ],
    features: [
      { title: "Deux zones de disponibilité", text: "Sous-réseaux publics et privés dans ap-south-1a et ap-south-1c." },
      { title: "API privée", text: "Le backend n’est joignable que par le load balancer interne." },
      { title: "HTTPS", text: "Redirection de HTTP vers HTTPS, politique TLS 1.3/1.2." },
      { title: "Auto scaling", text: "Suivi de cible CPU pour le frontend et le backend." },
      { title: "Infrastructure en code", text: "VPC, sous-réseaux, NAT, groupes de sécurité, ALB et ASG en Terraform." },
    ],
    tech: [
      { group: "AWS", items: ["EC2", "VPC", "ALB (public + interne)", "Auto Scaling", "NAT Gateway", "ACM"] },
      { group: "IaC et edge", items: ["Terraform", "Cloudflare DNS", "Nginx", "pm2"] },
      { group: "Application", items: ["MongoDB Atlas", "Express", "React", "Node.js"] },
    ],
    architecture: {
      layers: [
        { label: "Edge", nodes: [{ name: "Cloudflare DNS", detail: "CNAME → ALB public" }] },
        { label: "Sous-réseaux publics (2 AZ)", nodes: [{ name: "ALB public", detail: "HTTPS · ACM" }, { name: "ASG frontend", detail: "Nginx + React · min 2 / max 4" }, { name: "NAT Gateway" }] },
        { label: "Sous-réseaux privés (2 AZ)", nodes: [{ name: "ALB interne", detail: ":3001" }, { name: "ASG backend", detail: "Express · sans IP publique" }] },
        { label: "Données", nodes: [{ name: "MongoDB Atlas" }] },
      ],
    },
    contribution: ["A conçu et déployé toute l’infrastructure, écrit le Terraform et la documentation"],
    challenges: [
      {
        problem: "Le frontend doit joindre un backend qui n’a pas d’adresse publique.",
        solution: "Nginx transmet les chemins d’API à un load balancer interne : le navigateur ne parle qu’à l’ALB public.",
      },
    ],
    outcomes: ["En ligne sur un domaine personnalisé pendant la notation, puis arrêté pour stopper les frais AWS ; redéployable avec terraform apply"],
    cover: {
      alt: "Architecture du déploiement Travel Memory sur AWS : DNS Cloudflare, load balancers public et interne, groupes d’auto scaling frontend et backend sur deux zones, MongoDB Atlas",
      caption: "Architecture du déploiement, tirée de la documentation du projet.",
    },
    links: [{ label: "Dépôt, rapport et schéma" }],
    similar: "Votre application doit survivre à la panne d’un serveur ?",
  },
  "voting-application": {
    tagline: "Une petite API Flask et MongoDB Atlas, protégée contre les doublons, avec un contrôle de santé.",
    category: "Backend · Python",
    period: "Août 2026 · Programme Hero Vired",
    role: "Développeur backend (évaluation)",
    summary:
      "Une API REST qui enregistre des votes pour des candidats, refuse les doublons, liste les résultats, remet les données à zéro et indique son propre état de santé. Petite par choix : l’objectif était une API propre, une base de données cloud et une installation documentée.",
    challenge: ["Enregistrer des votes de façon fiable dans une base cloud sans compter deux fois le même candidat."],
    solution: [
      "Des routes Flask pour voter, voir les résultats, remettre à zéro et vérifier la santé.",
      "MongoDB Atlas comme stockage, avec une vérification avant chaque insertion pour éviter les doublons.",
      "Une route de santé pour qu’un load balancer ou un outil de supervision confirme que l’application tourne.",
    ],
    features: [
      { title: "GET /vote/<name>", text: "Enregistre un vote, ou répond qu’il existe déjà." },
      { title: "GET /results", text: "Renvoie tous les votes enregistrés en JSON." },
      { title: "GET /reset", text: "Vide la collection des votes." },
      { title: "GET /health", text: "Confirme que l’application tourne." },
    ],
    architecture: {
      layers: [
        { label: "Client", nodes: [{ name: "Navigateur ou curl" }] },
        { label: "API", nodes: [{ name: "Flask", detail: "/vote · /results · /reset · /health" }] },
        { label: "Données", nodes: [{ name: "MongoDB Atlas", detail: "voteDb.vote" }] },
      ],
    },
    contribution: ["A écrit l’API, branché MongoDB Atlas et documenté l’installation et les routes"],
    challenges: [
      {
        problem: "Empêcher les votes en double pour un même candidat.",
        solution: "Chercher le candidat avant l’insertion et renvoyer un message clair s’il existe déjà.",
      },
    ],
    outcomes: [],
    cover: { alt: "Réponse JSON de la route /results listant quatre candidats", caption: "La route /results en local." },
    links: [{ label: "Code source sur GitHub" }],
    similar: "Besoin d’une API propre et documentée pour votre produit ?",
  },
};

export const moreWorkFr: Record<string, { name: string; text: string }> = {
  "https://github.com/ibrahimasamake/inventory-app-using-java-web-MVC-architecture": {
    name: "Application web de stock et de ventes",
    text: "Stock et ventes avec Java 17, Jakarta Servlet, JSP/JSTL, JDBC et MySQL (MVC). Travail de MCA.",
  },
  "https://github.com/ibrahimasamake/student-management-system": {
    name: "Gestion des étudiants",
    text: "Gestion des étudiants et des départements avec Java 17, Jakarta Servlet, JSP/JSTL, JDBC et MySQL. Travail de MCA.",
  },
  "https://github.com/ibrahimasamake/Hero_Vired_DevOps_MultiCloud_Courses": {
    name: "Labs multi-cloud et DevOps",
    text: "Notes et travaux pratiques du programme Hero Vired en architecture multi-cloud et DevOps.",
  },
};
