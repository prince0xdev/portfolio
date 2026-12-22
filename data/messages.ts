import { localize, t, type Lang, type Text } from "@/lib/i18n";

/** Interface texts. Content lives in resume.ts and projects.ts. */
const MESSAGES = {
  nav: {
    home: t("Home", "Accueil"),
    projects: t("Projects", "Projets"),
    blog: t("Blog", "Blog"),
    resume: t("My resume (in French)", "Mon CV"),
    allProjects: t("All projects", "Tous les projets"),
    contact: t("Contact", "Contact"),
    open: t("Open the menu", "Ouvrir le menu"),
    close: t("Close the menu", "Fermer le menu"),
    sections: t("On the home page", "Sur l'accueil"),
    pages: t("Pages", "Pages"),
  },
  header: {
    available: t("Available for projects", "Disponible pour des projets"),
    contact: t("Get in touch", "Me contacter"),
  },
  home: {
    metaTitle: t("Prince Ekpinse | Junior Software Developer in Benin", "Prince Ekpinse | Développeur logiciel junior au Bénin"),
    metaDescription: t(
      "Prince Ekpinse, junior software developer in Abomey-Calavi, Benin. Web and mobile products in React, Next.js and Laravel, fast on a phone and light on data.",
      "Prince Ekpinse, développeur logiciel junior à Abomey-Calavi, au Bénin. Produits web et mobiles en React, Next.js et Laravel, rapides et légers en data.",
    ),
  },
  hero: {
    projects: t("See my projects", "Voir mes projets"),
    resume: t("My resume", "Mon CV"),
    contact: t("Get in touch", "Me contacter"),
  },
  projects: {
    title: t("Projects", "Projets"),
    see: t("See the project", "Voir le projet"),
    all: t("See all {n} projects", "Voir les {n} projets"),
    metaTitle: t("Web and Mobile Projects | Prince Ekpinse", "Projets web et mobiles | Prince Ekpinse"),
    metaDescription: t(
      "Online stores, web services, mobile apps and developer tools built by Prince Ekpinse in Benin with React, React Native, Next.js and Laravel.",
      "Boutiques en ligne, services web, applications mobiles et outils pour développeurs créés au Bénin par Prince Ekpinse avec React, Next.js et Laravel.",
    ),
    shareText: t("Online stores, web services, mobile apps and tools for developers.", "Boutiques en ligne, services web, applications mobiles et outils pour développeurs."),
    intro: t(
      "{n} things I have built: products people use, small tools, and designs I coded to get better.",
      "{n} réalisations : des produits utilisés par de vraies personnes, de petits outils, et des maquettes que j'ai codées pour progresser.",
    ),
    filter: t("Filter projects", "Filtrer les projets"),
    of: t("{i} of {n}", "{i} sur {n}"),
    groups: {
      All: t("All", "Tous"),
      Products: t("Products", "Produits"),
      Tools: t("Tools", "Outils"),
      Practice: t("Practice", "Exercices"),
    },
  },
  project: {
    back: t("All projects", "Tous les projets"),
    built: t("What I built", "Mon travail"),
    stack: t("Built with {stack}.", "Réalisé avec {stack}."),
    screenshots: t("Screenshots", "Captures d'écran"),
    next: t("Next project", "Projet suivant"),
  },
  experience: { title: t("Experience", "Expériences") },
  about: {
    title: t("About me", "À propos"),
    resume: t("Read my resume (in French)", "Lire mon CV"),
    languages: t("Languages", "Langues"),
    education: t("Education", "Formation"),
    certifications: t("Certifications", "Certifications"),
  },
  blog: {
    title: t("My blog", "Mon blog"),
    all: t("All articles", "Tous les articles"),
    metaTitle: t("Blog on Coding and Client Work | Prince Ekpinse", "Blog : code et projets clients | Prince Ekpinse"),
    metaDescription: t(
      "Articles by Prince Ekpinse, junior developer in Benin: learning to code, real client projects, free hosting and building in public.",
      "Les articles de Prince Ekpinse, développeur junior au Bénin : apprendre à coder, projets clients, hébergement gratuit et construire en public.",
    ),
    shareText: t("Learning to code, client projects and building in public.", "Apprendre à coder, projets clients et construire en public."),
    minutes: t("{n} min read", "{n} min de lecture"),
    next: t("Next article", "Article suivant"),
  },
  contact: {
    title: t("Have a project in mind?", "Vous avez un projet en tête ?"),
    intro: t("Write to me here, or by email:", "Écrivez-moi ici, ou par email :"),
    name: t("Your name", "Votre nom"),
    email: t("Your email", "Votre email"),
    message: t("Your message", "Votre message"),
    send: t("Send message", "Envoyer le message"),
    sending: t("Sending…", "Envoi en cours…"),
    success: t("Message sent. I'll reply by email.", "Message envoyé. Je vous répondrai par email."),
    error: t(
      "The message was not sent. Try again, or write to me by email.",
      "Le message n'est pas parti. Réessayez, ou écrivez-moi par email.",
    ),
  },
};

type Localized<T> = T extends Text ? string : { [K in keyof T]: Localized<T[K]> };
export type Messages = Localized<typeof MESSAGES>;

const BY_LANG: Record<Lang, Messages> = { en: localize(MESSAGES, "en"), fr: localize(MESSAGES, "fr") };
export const getMessages = (lang: Lang) => BY_LANG[lang];

/** Fills the {placeholders} of a message. */
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, key) => String(values[key]));
