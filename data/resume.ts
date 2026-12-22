import { localize, t, type Lang } from "@/lib/i18n";

export interface Job {
  company: string;
  href?: string;
  /** Left out when the company has no usable logo online: its initial is shown. */
  logo?: string;
  title: string;
  period: string;
  about: string;
  highlights: string[];
}

export interface Profile {
  name: string;
  location: string;
  title: string;
  tagline: string;
  about: string[];
  stack: { label: string; items: string[] }[];
  languages: string;
  work: Job[];
  education: { school: string; degree: string; period: string }[];
  certifications: { name: string; href: string }[];
}

const PROFILE = {
  name: "Prince Ekpinse",
  location: t("Abomey-Calavi, Benin", "Abomey-Calavi, Bénin"),
  title: t("Junior Software Developer", "Développeur logiciel junior"),
  tagline: t(
    "Junior software developer. I build web and mobile products that stay fast on a phone and light on data.",
    "Développeur logiciel junior. Je crée des produits web et mobiles rapides sur téléphone et légers en data.",
  ),
  about: [
    t(
      "I'm 20 and I live in Abomey-Calavi. I work with React, React Native, Next.js and Laravel, from the interface to the API behind it.",
      "J'ai 20 ans et je vis à Abomey-Calavi. Je travaille avec React, React Native, Next.js et Laravel, de l'interface jusqu'à l'API qui la fait tourner.",
    ),
    t(
      "I also write about what I learn, on LinkedIn and on this blog. When I'm not coding, I'm watching FC Barcelona.",
      "J'écris aussi sur ce que j'apprends, sur LinkedIn et sur ce blog. Quand je ne code pas, je regarde le FC Barcelone.",
    ),
  ],
  stack: [
    { label: t("Interfaces", "Interfaces"), items: ["React", "Next.js", "React Native", "TypeScript", "Tailwind CSS"] },
    { label: t("Server and data", "Serveur et données"), items: ["Laravel", "AdonisJS", "MySQL"] },
    { label: t("Tools", "Outils"), items: ["Docker", "GitHub", "Linux"] },
  ],
  languages: t("French, English (B1), Fon (mother tongue)", "Français, anglais (B1), fon (langue maternelle)"),
  work: [
    {
      company: "Djolio",
      href: "https://djolio.com/",
      logo: "/logos/djolio.svg",
      title: t("Data and Product Operations", "Data et opérations produit"),
      period: t("Oct 2026 – Present", "Oct. 2026 – Aujourd'hui"),
      about: t(
        "Online marketplace in Benin that delivers in Cotonou and Abomey-Calavi, with payment on delivery or online.",
        "Marketplace en ligne au Bénin, qui livre à Cotonou et Abomey-Calavi, avec paiement à la livraison ou en ligne.",
      ),
      highlights: [
        t(
          "Took part in the launch of Djolio and design products for the marketplace, which has already welcomed more than 10,000 visitors.",
          "Participation au lancement de Djolio et conception de produits pour la marketplace, qui a déjà accueilli plus de 10 000 visiteurs.",
        ),
        t(
          "Build the tools that run logistics, payments and deliveries, including the apps used by delivery riders.",
          "Création des outils qui gèrent la logistique, les paiements et les livraisons, y compris les applications des livreurs.",
        ),
        t(
          "Build in-house BI tools to analyse the data, and automate recurring tasks.",
          "Création d'outils BI maison pour analyser les données, et automatisation des tâches répétitives.",
        ),
        t(
          "Join scoping meetings and bring ideas for the product.",
          "Participation aux réunions de cadrage et propositions d'idées pour le produit.",
        ),
      ],
    },
    {
      company: "GoDjèli",
      logo: "/logos/godjeli.webp",
      title: t("Frontend Developer, remote", "Développeur frontend, à distance"),
      period: t("Sep 2025 – Jun 2026", "Sept. 2025 – Juin 2026"),
      about: t("User interfaces with Next.js 16 and Tailwind CSS.", "Interfaces utilisateur avec Next.js 16 et Tailwind CSS."),
      highlights: [
        t(
          "Connected the interface to APIs built with Node.js and Express.",
          "Connexion de l'interface aux API développées avec Node.js et Express.",
        ),
        t("Improved the experience on desktop and mobile.", "Amélioration de l'expérience sur ordinateur et mobile."),
      ],
    },
    {
      company: "FeexPay",
      href: "https://feexpay.me/",
      logo: "/logos/feexpay.webp",
      title: t("Web Developer Intern, Cotonou", "Stagiaire développeur web, Cotonou"),
      period: t("Jun – Aug 2025", "Juin – Août 2025"),
      about: t("Payment company licensed by the BCEAO.", "Entreprise de paiement agréée par la BCEAO."),
      highlights: [
        t(
          "Updated the FeexLink payment page, so fewer people gave up at checkout.",
          "Mise à jour de la page de paiement FeexLink, pour réduire les abandons au moment de payer.",
        ),
        t(
          "Maintained the Flutter SDK from 1.0.10 to 1.0.12, used by more than 200 developers.",
          "Maintenance du SDK Flutter, de la version 1.0.10 à la 1.0.12, utilisé par plus de 200 développeurs.",
        ),
      ],
    },
    {
      company: t("PHITECH, makers of Xèdo", "PHITECH, créateur de Xèdo"),
      href: "https://xedoapp.com/",
      logo: "/logos/xedo.webp",
      title: t("Frontend Developer, remote", "Développeur frontend, à distance"),
      period: t("Aug 2024 – Sep 2026", "Août 2024 – Sept. 2026"),
      about: t(
        "Xèdo turns a WhatsApp catalogue into an online store.",
        "Xèdo transforme un catalogue WhatsApp en boutique en ligne.",
      ),
      highlights: [
        t(
          "Built the Xèdo catalogue app with Next.js on a NestJS API.",
          "Création de l'application catalogue de Xèdo avec Next.js, sur une API NestJS.",
        ),
        t(
          "Rebuilt the merchant dashboard of Xèdo Business from new designs.",
          "Refonte du tableau de bord des marchands de Xèdo Business à partir de nouvelles maquettes.",
        ),
        t(
          "Developed the back office of Parcours, a mobile app.",
          "Développement du back-office de Parcours, une application mobile.",
        ),
      ],
    },
    {
      company: "RAB TECH",
      href: "https://rab-tech.com/",
      logo: "/logos/rab-tech.jpeg",
      title: t("Flutter Developer Intern, Cotonou", "Stagiaire développeur Flutter, Cotonou"),
      period: t("Jul – Aug 2024", "Juil. – Août 2024"),
      about: t(
        "One-month internship on cross-platform mobile apps with Flutter.",
        "Stage d'un mois sur des applications mobiles multiplateformes avec Flutter.",
      ),
      highlights: [],
    },
  ],
  education: [
    {
      school: "HECM Calavi",
      degree: t("Bachelor's degree in Computer Systems and Software", "Licence en systèmes informatiques et logiciels"),
      period: "2023 – 2026",
    },
    {
      school: "CEG Paouignan",
      degree: t("Scientific baccalaureate, series D", "Baccalauréat, série D"),
      period: "2016 – 2023",
    },
  ],
  certifications: [
    { name: "Postman API Fundamentals Student Expert", href: "https://badgr.com/public/assertions/CMAQhmGAQia_G2YNyMRdCg" },
    { name: "Figma To Code Challenge", href: "https://drive.google.com/file/d/1xDCd-rdGCJklA0X1olzCCUIRG4yuxOdC/view?usp=sharing" },
  ],
};

const BY_LANG: Record<Lang, Profile> = { en: localize(PROFILE, "en"), fr: localize(PROFILE, "fr") };
export const getProfile = (lang: Lang) => BY_LANG[lang];
