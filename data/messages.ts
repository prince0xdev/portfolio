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
  hero: {
    projects: t("See my projects", "Voir mes projets"),
    resume: t("My resume", "Mon CV"),
    contact: t("Get in touch", "Me contacter"),
  },
  projects: {
    title: t("Projects", "Projets"),
    see: t("See the project", "Voir le projet"),
    all: t("See all {n} projects", "Voir les {n} projets"),
    metaTitle: t("Projects", "Projets"),
    metaDescription: t(
      "Online stores, web services, a mobile app and developer tools built by Prince Ekpinse.",
      "Boutiques en ligne, services web, application mobile et outils pour développeurs réalisés par Prince Ekpinse.",
    ),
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
    all: t("All articles (in French)", "Tous les articles"),
    metaDescription: t(
      "Articles by Prince Ekpinse on learning to code and building in public, in French.",
      "Les articles de Prince Ekpinse : apprendre à coder et construire en public.",
    ),
    search: t("Search an article by title or summary…", "Chercher un article par titre ou résumé…"),
    count: t("{n} articles, in French", "{n} articles"),
    countOne: t("1 article, in French", "1 article"),
    none: t("No article found.", "Aucun article trouvé."),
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
