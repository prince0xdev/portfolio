import { localize, t, type Lang, type Text } from "@/lib/i18n";

export interface Shot {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  name: string;
  kind: string;
  /** One sentence for the home page panel. */
  summary: string;
  intro: string;
  /** How the project came about, when it is worth telling. */
  story?: string[];
  built: string[];
  stack: string[];
  link?: { href: string; label: string };
  /** Its repository, when it is public. */
  code?: { href: string; label: string };
  /** Panel colours, taken from the product itself. */
  theme: { background: string; text: string; dark: boolean };
  /** The first one stands in the 3D scene, unless `phones` puts three phones there. */
  desktop: Shot[];
  phones?: boolean;
  /** Name of its picture in public/wall, when it is not the slug. */
  picture?: string;
  mobile: Shot[];
}

/** Pictures in public/devices: the device and its screen are one single image, so a frame never shows up empty. */
/** Link to a public repository of mine. A project without one keeps its code private. */
const code = (repo: string, label: Text = t("See the code", "Voir le code")) => ({ href: `https://github.com/prince0xdev/${repo}`, label });

const shot = (file: string, alt: Text, caption: Text) => ({ src: `/devices/${file}.webp`, alt, caption });

const visit = (href: string, label: Text = t("Visit the site", "Visiter le site")) => ({ href, label });

const PROJECTS = [
  {
    slug: "bxller",
    name: "BXLLER",
    kind: t("Online store", "Boutique en ligne"),
    summary: t("A Christian streetwear store where every shirt can be turned around in 3D, even on a small data plan.", "Une boutique de streetwear chrétien où chaque T-shirt se tourne en 3D, même avec un petit forfait data."),
    intro:
      t("BXLLER sells streetwear with a message. The store had to feel as bold as the clothes and still open quickly on a phone in Cotonou, so the 3D is computed in the browser instead of downloaded.", "BXLLER vend du streetwear qui porte un message. La boutique devait avoir autant de caractère que les vêtements et s'ouvrir vite sur un téléphone à Cotonou : la 3D est donc calculée dans le navigateur au lieu d'être téléchargée."),
    built: [
      t("A 3D T-shirt viewer generated from two photos, front and back. There is no 3D file to download: 45 KB of images on mobile.", "Une vue 3D du T-shirt générée à partir de deux photos, face et dos. Aucun fichier 3D à télécharger : 45 Ko d'images sur mobile."),
      t("A still image instead of 3D when data saver is on, on slow networks or without WebGL.", "Une image fixe à la place de la 3D si l'économiseur de données est activé, si le réseau est lent ou sans WebGL."),
      t("The full shop in English and French: collections, filters, wishlist, cart, orders and order tracking.", "La boutique complète en anglais et en français : collections, filtres, favoris, panier, commandes et suivi de commande."),
      t("A studio for the brand to manage orders, products, stock, lookbook, messages and newsletter.", "Un studio pour la marque, qui y gère commandes, produits, stock, lookbook, messages et newsletter."),
      t("A versioned API that recalculates prices, stock and fees on the server.", "Une API versionnée qui recalcule les prix, le stock et les frais côté serveur."),
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "React Three Fiber", "GSAP", "Supabase", "Prisma"],
    link: { href: t("https://www.bxller.store/en", "https://www.bxller.store/fr"), label: t("Visit bxller.store", "Visiter bxller.store") },
    theme: { background: "#120506", text: "#ffffff", dark: true },
    desktop: [
      shot("bxller-product", t("BXLLER product page with a T-shirt rotating in 3D", "Page produit BXLLER avec un T-shirt qui tourne en 3D"), t("Product page: drag the T-shirt to turn it, then switch between front and back.", "Page produit : on fait glisser le T-shirt pour le tourner, puis on passe de la face au dos.")),
      shot("bxller-home", t("BXLLER home page with a bible verse in large condensed letters", "Page d'accueil BXLLER avec un verset biblique en grandes lettres étroites"), t("The home page opens on the verse behind the brand.", "La page d'accueil s'ouvre sur le verset qui a inspiré la marque.")),
      shot("bxller-collection", t("Sacred Bloodline collection with three white T-shirts", "Collection Sacred Bloodline avec trois T-shirts blancs"), t("Sacred Bloodline, one of the collections, with several views of each piece.", "Sacred Bloodline, l'une des collections, avec plusieurs vues de chaque pièce.")),
      shot("bxller-about", t("BXLLER story page", "Page de l'histoire de BXLLER"), t("The story page, with the lookbook managed from the studio.", "La page de l'histoire de la marque, avec le lookbook géré depuis le studio.")),
    ],
    mobile: [
      shot("bxller-m-product", t("BXLLER product page on a phone", "Page produit BXLLER sur téléphone"), t("Product page", "Page produit")),
      shot("bxller-m-home", t("BXLLER home page on a phone", "Page d'accueil BXLLER sur téléphone"), t("Home", "Accueil")),
      shot("bxller-m-shop", t("BXLLER shop filters on a phone", "Filtres de la boutique BXLLER sur téléphone"), t("Shop and filters", "Boutique et filtres")),
    ],
  },
  {
    slug: "testify",
    name: "Testify",
    kind: t("Web service", "Service web"),
    summary: t("Gives Android developers the real testers Google asks for before an app can be published.", "Fournit aux développeurs Android les vrais testeurs que Google exige avant de publier une application."),
    intro:
      t("Google asks new personal developer accounts to run a closed test with at least 12 testers for 14 days. Testify provides 25 testers, follows them for 16 days and takes payment by Mobile Money.", "Google demande aux nouveaux comptes développeur personnels un test fermé avec au moins 12 testeurs pendant 14 jours. Testify fournit 25 testeurs, les suit pendant 16 jours et accepte le paiement par Mobile Money."),
    built: [
      t("A site in English, French and Spanish, from landing page to legal pages.", "Un site en anglais, français et espagnol, de la page d'accueil aux pages légales."),
      t("A three-step order form for the test packs.", "Un formulaire de commande en trois étapes pour les packs de test."),
      t("A client dashboard that shows the test day by day: active testers, app opens, bug report.", "Un tableau de bord client qui montre le test jour par jour : testeurs actifs, ouvertures de l'application, rapport de bugs."),
      t("Separate spaces for testers, affiliates and the admin team.", "Des espaces séparés pour les testeurs, les affiliés et l'équipe d'administration."),
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "HeroUI"],
    link: { href: t("https://tastify-six.vercel.app/en", "https://tastify-six.vercel.app/fr"), label: t("Visit Testify", "Visiter Testify") },
    theme: { background: "#dcdafa", text: "#14113d", dark: false },
    desktop: [
      shot("testify-dash", t("Testify dashboard showing day 9 of 16 and 25 active testers", "Tableau de bord Testify au jour 9 sur 16, avec 25 testeurs actifs"), t("The client dashboard: where the test stands today and what comes next.", "Le tableau de bord client : où en est le test aujourd'hui et ce qui vient ensuite.")),
      shot("testify-home", t("Testify home page", "Page d'accueil de Testify"), t("The home page states the problem and the answer in one sentence.", "La page d'accueil dit le problème et la réponse en une phrase.")),
      shot("testify-how", t("Testify how it works page", "Page « Comment ça marche » de Testify"), t("How it works, from enrolment to production access.", "Comment ça marche, de l'inscription à l'accès en production.")),
      shot("testify-affiliate", t("Testify affiliate program page", "Page du programme d'affiliation de Testify"), t("The affiliate program, paid by Mobile Money.", "Le programme d'affiliation, payé par Mobile Money.")),
    ],
    mobile: [
      shot("testify-m-pricing", t("Testify payment receipt on a phone", "Reçu de paiement Testify sur téléphone"), t("Payment receipt", "Reçu de paiement")),
      shot("testify-m-home", t("Testify home page on a phone", "Page d'accueil de Testify sur téléphone"), t("Home", "Accueil")),
    ],
  },
  {
    slug: "elsie-kouloni",
    name: "Elsie Kouloni",
    kind: t("Portfolio", "Portfolio"),
    summary: t("A soft, handwritten portfolio for a graphic designer in Cotonou.", "Un portfolio doux et manuscrit pour une graphiste de Cotonou."),
    intro:
      t("Elsie designs logos, posters and packaging. Her site had to look like her work: soft colours, a handwritten accent and small 3D objects that move as you scroll.", "Elsie crée des logos, des affiches et des packagings. Son site devait ressembler à son travail : des couleurs douces, une touche manuscrite et de petits objets 3D qui bougent au défilement."),
    built: [
      t("Project pages laid out as case studies, with filters and search.", "Des pages projet présentées comme des études de cas, avec filtres et recherche."),
      t("A services page with clear prices and 3D panels to browse them.", "Une page de services avec des prix clairs et des panneaux 3D pour les parcourir."),
      t("A private dashboard for projects, services, testimonials and messages.", "Un tableau de bord privé pour les projets, les services, les témoignages et les messages."),
      t("Structured data and social previews on every page, so the work is easy to find and share.", "Des données structurées et des aperçus pour les réseaux sociaux sur chaque page, pour que son travail soit facile à trouver et à partager."),
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "React Three Fiber", "Motion", "Lenis"],
    link: { href: "https://elsie-kouloni.vercel.app/", label: t("Visit Elsie's site", "Visiter le site d'Elsie") },
    theme: { background: "#f8d5de", text: "#43101f", dark: false },
    desktop: [
      shot("elsie-services", t("Services page of Elsie Kouloni with posters in 3D", "Page des services d'Elsie Kouloni avec des affiches en 3D"), t("Services, with her work standing next to the text in 3D.", "Les services, avec ses créations en 3D à côté du texte.")),
      shot("elsie-home", t("Home page of Elsie Kouloni", "Page d'accueil d'Elsie Kouloni"), t("The home page mixes a serif with her handwriting.", "La page d'accueil mêle une police à empattements et son écriture manuscrite.")),
      shot("elsie-projects", t("Projects page with filters", "Page des projets avec filtres"), t("All projects, filtered by type of work.", "Tous les projets, filtrés par type de travail.")),
      shot("elsie-about", t("About page of Elsie Kouloni", "Page « À propos » d'Elsie Kouloni"), t("The about page.", "La page « À propos ».")),
    ],
    mobile: [
      shot("elsie-m-services", t("Services page on a phone", "Page des services sur téléphone"), t("Services", "Services")),
      shot("elsie-m-home", t("Home page on a phone", "Page d'accueil sur téléphone"), t("Home", "Accueil")),
    ],
  },
  {
    slug: "izytrust",
    name: "Izytrust",
    kind: t("Web and mobile app, client project", "Application web et mobile, projet client"),
    summary: t("Holds the money between a buyer and a seller until both have kept their word.", "Garde l'argent entre un acheteur et un vendeur jusqu'à ce que chacun ait tenu parole."),
    intro:
      t("When you buy from a stranger online, one of you has to trust the other first. Izytrust stands in the middle: the buyer pays, the money is held, and the seller is paid once the deal is done.", "Quand on achète en ligne à un inconnu, l'un des deux doit faire confiance en premier. Izytrust se place au milieu : l'acheteur paie, l'argent est gardé, et le vendeur est payé une fois l'accord respecté."),
    story: [
      t("The client had bought a ready-made template: a Laravel site and a Flutter app. The site could be used. The app was too old to build on.", "Le client avait acheté un template tout prêt : un site en Laravel et une application en Flutter. Le site était utilisable. L'application, elle, était trop vieille pour repartir dessus."),
      t("So I rebuilt the mobile app in React Native, screen by screen, and connected it to the Laravel side. It is finished enough to show here, but not released yet.", "J'ai donc refait l'application mobile en React Native, écran par écran, et je l'ai reliée à la partie Laravel. Elle est assez avancée pour être montrée ici, mais pas encore déployée."),
    ],
    built: [
      t("The whole mobile app in React Native, in English and French, with a light and a dark theme.", "Toute l'application mobile en React Native, en français et en anglais, avec un thème clair et un thème sombre."),
      t("Creating an escrow, with a summary before confirming: the fee, who pays it, and what the seller will receive.", "La création d'un séquestre, avec un récapitulatif avant de confirmer : les frais, qui les paie et ce que le vendeur recevra."),
      t("Wallets in several currencies, from the CFA franc to Bitcoin, and payment through Moneroo.", "Des portefeuilles en plusieurs devises, du franc CFA au Bitcoin, et le paiement avec Moneroo."),
      t("Sign-in by fingerprint, code or email, with two-factor security.", "La connexion par empreinte, code ou email, avec la double authentification."),
    ],
    stack: ["React Native", "Laravel", "Moneroo"],
    theme: { background: "#cdec5f", text: "#0d3533", dark: false },
    phones: true,
    desktop: [
      shot("izytrust-web", t("Web version of Izytrust with a form to create an escrow", "Version web d'Izytrust avec un formulaire pour créer un séquestre"), t("The web version, in Laravel: an escrow can be started from the first screen.", "La version web, en Laravel : on peut lancer un séquestre dès le premier écran.")),
    ],
    mobile: [
      shot("izytrust-m-home", t("Izytrust home screen with escrows, balance and transactions", "Écran d'accueil d'Izytrust avec les séquestres, le solde et les transactions"), t("Home", "Accueil")),
      shot("izytrust-m-escrow", t("Summary of an escrow before confirming it", "Récapitulatif d'un séquestre avant confirmation"), t("Before confirming", "Avant de confirmer")),
      shot("izytrust-m-wallet", t("Wallets in several currencies", "Portefeuilles en plusieurs devises"), t("Wallets", "Portefeuilles")),
      shot("izytrust-m-welcome", t("Welcome screen with fingerprint and code sign-in", "Écran de bienvenue avec connexion par empreinte et par code"), t("Quick sign-in", "Connexion rapide")),
      shot("izytrust-m-signup", t("Sign-up form for a buyer or a seller", "Formulaire d'inscription pour un acheteur ou un vendeur"), t("Buyer or seller", "Acheteur ou vendeur")),
      shot("izytrust-m-settings", t("Language and theme settings", "Réglages de la langue et du thème"), t("Language and theme", "Langue et thème")),
    ],
  },
  {
    slug: "tokena",
    name: "Tokena",
    kind: t("Finance dashboard, personal project", "Tableau de bord financier, projet personnel"),
    summary: t("Live crypto prices, payments, invoices and a 3D bank card you can spin by hand.", "Les prix des cryptos en direct, des paiements, des factures et une carte bancaire en 3D à faire tourner à la main."),
    intro:
      t("Tokena shows your money in one place: the balance, the crypto market, the cards, the invoices. You can visit it with an example account, or create your own and find it again on any device.", "Tokena montre votre argent au même endroit : le solde, le marché des cryptos, les cartes, les factures. On peut le visiter avec un compte d'exemple, ou créer le sien et le retrouver sur n'importe quel appareil."),
    story: [
      t("It started as a single screen, made from a Figma design for a weekly coding challenge.", "Tout a commencé par un seul écran, fait à partir d'une maquette Figma pour un défi de code hebdomadaire."),
      t("I did not want to stop at a pretty picture. So I made every button work, one page after another, until it had real accounts, a database and payments. The payments run in test mode: no real money moves.", "Je ne voulais pas m'arrêter à une jolie image. J'ai donc fait marcher chaque bouton, page après page, jusqu'à avoir de vrais comptes, une base de données et des paiements. Les paiements sont en mode test : aucun argent réel ne circule."),
    ],
    built: [
      t("Live prices of 100 cryptos, with search, categories, favorites and a detailed page for each one.", "Les prix de 100 cryptos en direct, avec la recherche, les catégories, les favoris et une page détaillée pour chacune."),
      t("A 3D bank card that turns under your finger, with four designs, a spending limit and a freeze button.", "Une carte bancaire en 3D qui tourne sous le doigt, avec quatre designs, un plafond de dépenses et un bouton pour la bloquer."),
      t("Deposits and subscriptions paid by Mobile Money with FedaPay, each one checked on the server before it counts.", "Des dépôts et des abonnements payés par Mobile Money avec FedaPay, chacun vérifié par le serveur avant d'être compté."),
      t("Sign-in with Google, an email code or a crypto wallet, without any password.", "La connexion avec Google, un code par email ou un wallet crypto, sans aucun mot de passe."),
      t("Reports, invoices, notifications and news, in English and French, in four currencies, with a light and a dark theme.", "Des rapports, des factures, des notifications et des actualités, en français et en anglais, dans quatre devises, avec un thème clair et un thème sombre."),
    ],
    stack: ["Next.js", "TypeScript", "HeroUI", "Tailwind CSS", "PostgreSQL", "Reown", "FedaPay"],
    link: visit("https://tokena-alpha.vercel.app/"),
    code: code("tokena-dashboard"),
    theme: { background: "#cfe2ff", text: "#0a1f4d", dark: false },
    picture: "tokena-card",
    desktop: [
      shot("tokena-dashboard", t("Tokena dashboard with the balance, trending cryptos and the market", "Tableau de bord de Tokena avec le solde, les cryptos en tendance et le marché"), t("The dashboard.", "Le tableau de bord.")),
      shot("tokena-card", t("Tokena card page with a blue bank card in 3D", "Page de la carte Tokena avec une carte bancaire bleue en 3D"), t("The card: drag it to see its back, change its design or its limit.", "La carte : on la fait tourner pour voir le dos, on change son design ou son plafond.")),
      shot("tokena-plan", t("Tokena window to pay a plan with the balance or with mobile money", "Fenêtre de Tokena pour payer une formule avec le solde ou par mobile money"), t("Paying a subscription: with the balance, or with Mobile Money.", "Le paiement d'un abonnement : avec le solde, ou par Mobile Money.")),
      shot("tokena-sign-in", t("Tokena sign-in page with Google, wallet and email", "Page de connexion de Tokena avec Google, un wallet et l'email"), t("Signing in, without a password.", "La connexion, sans mot de passe.")),
    ],
    mobile: [
      shot("tokena-m-dashboard", t("Tokena dashboard on a phone", "Tableau de bord de Tokena sur téléphone"), t("Dashboard", "Tableau de bord")),
      shot("tokena-m-card", t("Tokena bank card on a phone", "Carte bancaire de Tokena sur téléphone"), t("Card", "Carte")),
      shot("tokena-m-plan", t("Paying a Tokena plan on a phone", "Paiement d'une formule Tokena sur téléphone"), t("Subscription", "Abonnement")),
    ],
  },
  {
    slug: "animation-foot",
    name: "Animation Foot",
    kind: t("Mobile app", "Application mobile"),
    summary: t("Football clubs publish their tournaments, teams find one nearby. Live on Google Play.", "Les clubs de football publient leurs tournois, les équipes en trouvent un près de chez elles. Disponible sur Google Play."),
    intro:
      t("Animation Foot already had a WordPress site listing football tournaments in France. The app brings the same tournaments to the phone, and clubs can submit theirs from it.", "Animation Foot avait déjà un site WordPress qui recense les tournois de football en France. L'application apporte les mêmes tournois sur le téléphone, et les clubs peuvent y proposer les leurs."),
    built: [
      t("The mobile app in React Native, styled with NativeWind.", "L'application mobile en React Native, stylée avec NativeWind."),
      t("Search by region, department, category and date.", "La recherche par région, département, catégorie et date."),
      t("A small WordPress plugin that exposes the events through an API and keeps the app and the site in sync.", "Un petit plugin WordPress qui expose les événements via une API et garde l'application et le site synchronisés."),
      t("Builds and store releases with Expo Application Services.", "Les builds et les publications sur les stores avec Expo Application Services."),
    ],
    stack: ["React Native", "Expo", "NativeWind", "WordPress", "PHP"],
    link: {
      href: "https://play.google.com/store/apps/details?id=com.footanimation.app",
      label: t("See it on Google Play", "Voir sur Google Play"),
    },
    code: code("events-wp-api", t("Code of the WordPress plugin", "Code du plugin WordPress")),
    theme: { background: "#1c2a5e", text: "#ffffff", dark: true },
    phones: true,
    picture: "animation-foot-app",
    desktop: [],
    mobile: [
      shot("animation-foot-m-list", t("Tournament search with filters", "Recherche de tournois avec filtres"), t("Search and filters", "Recherche et filtres")),
      shot("animation-foot-m-home", t("Animation Foot home screen", "Écran d'accueil d'Animation Foot"), t("Latest tournaments", "Derniers tournois")),
      shot("animation-foot-m-date", t("Date picker in Animation Foot", "Sélecteur de date dans Animation Foot"), t("Choosing a date", "Choix d'une date")),
    ],
  },
  {
    slug: "portfolio",
    name: t("This portfolio", "Ce portfolio"),
    kind: t("Personal site", "Site personnel"),
    summary: t("The site you are on: my initials carved in clay, inspired by the bas-reliefs of Abomey.", "Le site où vous êtes : mes initiales sculptées dans l'argile, inspirées des bas-reliefs d'Abomey."),
    intro:
      t("Yes, you are already on it. I wanted a site that looks like where I come from, so it opens on a clay relief like those on the palaces of Abomey, with my initials on it.", "Oui, vous êtes déjà dessus. Je voulais un site qui ressemble à l'endroit d'où je viens : il s'ouvre donc sur un relief en argile, comme ceux des palais d'Abomey, avec mes initiales dessus."),
    built: [
      t("A 3D relief drawn entirely in code. The light follows the pointer, and the 36 tiles turn over when you scroll or click.", "Un relief 3D dessiné entièrement en code. La lumière suit le pointeur, et les 36 carreaux se retournent au défilement ou au clic."),
      t("A still picture instead of 3D when data saver is on, on slow networks or on phones with little memory.", "Une image fixe à la place de la 3D si l'économiseur de données est activé, si le réseau est lent ou si le téléphone a peu de mémoire."),
      t("A pile of projects to leaf through: each scroll throws the top picture away.", "Une pile de projets à feuilleter : chaque défilement fait partir l'image du dessus."),
      t("The whole site in English and French, with a full-screen menu to go anywhere in two taps.", "Tout le site en français et en anglais, avec un menu plein écran pour aller partout en deux gestes."),
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "OGL", "GLSL", "Lenis"],
    code: code("portfolio"),
    theme: { background: "#ffb02e", text: "#0a0a0a", dark: false },
    desktop: [
      shot("portfolio-menu", t("Full-screen amber menu with the sections and pages", "Menu ambre en plein écran avec les sections et les pages"), t("The menu grows out of its button and leads everywhere.", "Le menu grandit depuis son bouton et mène partout.")),
      shot("portfolio-home", t("Home page of this portfolio with the initials PE carved in clay", "Page d'accueil de ce portfolio avec les initiales PE sculptées dans l'argile"), t("The home page.", "La page d'accueil.")),
      shot("portfolio-deck", t("Projects page with a pile of pictures", "Page des projets avec une pile d'images"), t("All my projects in one pile. Scrolling turns them over.", "Tous mes projets dans une seule pile. On les feuillette en faisant défiler.")),
    ],
    mobile: [
      shot("portfolio-m-home", t("Home page of this portfolio on a phone", "Page d'accueil de ce portfolio sur téléphone"), t("Home", "Accueil")),
      shot("portfolio-m-menu", t("Menu of this portfolio on a phone", "Menu de ce portfolio sur téléphone"), t("Menu", "Menu")),
      shot("portfolio-m-deck", t("Pile of projects on a phone", "Pile de projets sur téléphone"), t("Projects", "Projets")),
    ],
  },
];

export type Group = "Products" | "Tools" | "Practice";

/** One row of the /projects page. Its picture is public/wall/<id>.webp (1200 x 800). */
export interface CatalogueItem {
  id: string;
  name: string;
  kind: string;
  group: Group;
  text: string;
  stack: string;
  /** Page on this site, for featured projects. */
  page?: string;
  link?: { href: string; label: string };
  /** Its repository, when it is public. */
  code?: { href: string; label: string };
}

const CATALOGUE = [
  ...PROJECTS.map((p) => ({
    id: ("picture" in p && p.picture) || p.slug,
    name: p.name,
    kind: p.kind,
    group: "Products",
    text: p.summary,
    stack: p.stack.join(", "),
    page: `/projects/${p.slug}`,
    link: "link" in p ? p.link : undefined,
    code: "code" in p ? p.code : undefined,
  })),
  {
    id: "izysell",
    name: "IzySell",
    kind: t("Marketplace, client project", "Marketplace, projet client"),
    group: "Products",
    text: t("A marketplace for digital products, with mobile payments through Moneroo and automatic emails for each order.", "Une marketplace de produits numériques, avec paiement mobile via Moneroo et emails automatiques à chaque commande."),
    stack: "Laravel, Next.js, Moneroo",
  },
  {
    id: "h-calendar",
    name: "H-Calendar",
    kind: t("Web app", "Application web"),
    group: "Products",
    text: t("Timetables for the students of HECM University, in one shared calendar.", "Les emplois du temps des étudiants de l'université HECM, dans un seul calendrier partagé."),
    stack: "React, Tailwind CSS, Appwrite",
    link: visit("https://hecm-calendar.netlify.app/"),
    code: code("hecm-calendar"),
  },
  {
    id: "code-sweep",
    name: "Code Sweep",
    kind: t("VS Code extension", "Extension VS Code"),
    group: "Tools",
    text: t("Removes comments and debug logs from your code in one click.", "Supprime en un clic les commentaires et les logs de débogage de votre code."),
    stack: "TypeScript, VS Code API",
    link: visit("https://marketplace.visualstudio.com/items?itemName=prince0xdev.codesweep", t("Install it", "L'installer")),
    code: code("code-sweep"),
  },
  {
    id: "youtube-generator",
    name: "YouTube Thumbnail Generator",
    kind: t("Web tool", "Outil web"),
    group: "Tools",
    text: t("Paste a video link, style the card, then export it in the format of each social network, in HD or 4K.", "Collez le lien d'une vidéo, personnalisez la carte, puis exportez-la au format de chaque réseau social, en HD ou en 4K."),
    stack: "React, TypeScript, HeroUI, Canvas, YouTube API",
    link: visit("https://yt-thumbnail-generator.netlify.app/", t("Try it", "L'essayer")),
    code: code("youtube-thumbnail-generator"),
  },
  {
    id: "ballamas",
    name: "Ballamas",
    kind: t("Online store", "Boutique en ligne"),
    group: "Practice",
    text: t("A clothing shop with its checkout, coded for the Figma To Code challenge.", "Une boutique de vêtements avec sa page de paiement, codée pour le défi Figma To Code."),
    stack: "Next.js, Tailwind CSS",
    link: visit("https://figma2-code-week2-ed2.vercel.app/"),
    code: code("ballamas"),
  },
  {
    id: "nft",
    name: t("NFT website", "Site NFT"),
    kind: t("Landing page", "Page d'accueil produit"),
    group: "Practice",
    text: t("My first week of the Figma To Code challenge: a landing page for an NFT collection.", "Ma première semaine du défi Figma To Code : une page d'accueil pour une collection NFT."),
    stack: "Next.js, Tailwind CSS",
    link: visit("https://figma-to-code-challeenge-week1-by-prince-ekpinse.vercel.app/"),
    code: code("nft-website"),
  },
  {
    id: "virtual-r",
    name: "VirtualR",
    kind: t("Landing page", "Page d'accueil produit"),
    group: "Practice",
    text: t("A landing page for a virtual reality product.", "Une page d'accueil pour un produit de réalité virtuelle."),
    stack: "Next.js, Tailwind CSS",
    link: visit("https://virtual-r-by-prince-ekpinse.vercel.app/"),
    code: code("VirtualR"),
  },
];

const PROJECTS_BY_LANG: Record<Lang, Project[]> = { en: localize(PROJECTS, "en"), fr: localize(PROJECTS, "fr") };
const CATALOGUE_BY_LANG: Record<Lang, CatalogueItem[]> = { en: localize(CATALOGUE, "en"), fr: localize(CATALOGUE, "fr") };

export const getProjects = (lang: Lang) => PROJECTS_BY_LANG[lang];
export const getCatalogue = (lang: Lang) => CATALOGUE_BY_LANG[lang];
