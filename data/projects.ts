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
  built: string[];
  stack: string[];
  link?: { href: string; label: string };
  /** Panel colours, taken from the product itself. */
  theme: { background: string; text: string; dark: boolean };
  desktop: Shot[];
  mobile: Shot[];
}

const shot = (file: string, alt: string, caption: string): Shot => ({
  src: `/projects/${file}.webp`,
  alt,
  caption,
});

export const PROJECTS: Project[] = [
  {
    slug: "bxller",
    name: "BXLLER",
    kind: "Online store",
    summary: "A Christian streetwear store where every T-shirt can be turned around in 3D, even on a small data plan.",
    intro:
      "BXLLER sells streetwear with a message. The store had to feel as bold as the clothes and still open quickly on a phone in Cotonou, so the 3D is computed in the browser instead of downloaded.",
    built: [
      "A 3D T-shirt viewer generated from two photos, front and back. There is no 3D file to download: 45 KB of images on mobile.",
      "A still image instead of 3D when data saver is on, on slow networks or without WebGL.",
      "The full shop in English and French: collections, filters, wishlist, cart, orders and order tracking.",
      "A studio for the brand to manage orders, products, stock, lookbook, messages and newsletter.",
      "A versioned API that recalculates prices, stock and fees on the server.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "React Three Fiber", "GSAP", "Supabase", "Prisma"],
    link: { href: "https://www.bxller.store/en", label: "Visit bxller.store" },
    theme: { background: "#120506", text: "#ffffff", dark: true },
    desktop: [
      shot("bxller-product", "BXLLER product page with a T-shirt rotating in 3D", "Product page: drag the T-shirt to turn it, then switch between front and back."),
      shot("bxller-home", "BXLLER home page with a bible verse in large condensed letters", "The home page opens on the verse behind the brand."),
      shot("bxller-collection", "Sacred Bloodline collection with three white T-shirts", "Sacred Bloodline, one of the collections, with several views of each piece."),
      shot("bxller-about", "BXLLER story page", "The story page, with the lookbook managed from the studio."),
    ],
    mobile: [
      shot("bxller-m-product", "BXLLER product page on a phone", "Product page"),
      shot("bxller-m-home", "BXLLER home page on a phone", "Home"),
      shot("bxller-m-shop", "BXLLER shop filters on a phone", "Shop and filters"),
    ],
  },
  {
    slug: "testify",
    name: "Testify",
    kind: "Web service",
    summary: "Gives Android developers the real testers Google asks for before an app can be published.",
    intro:
      "Google asks new personal developer accounts to run a closed test with at least 12 testers for 14 days. Testify provides 25 testers, follows them for 16 days and takes payment by Mobile Money.",
    built: [
      "A site in English, French and Spanish, from landing page to legal pages.",
      "A three-step order form for the test packs.",
      "A client dashboard that shows the test day by day: active testers, app opens, bug report.",
      "Separate spaces for testers, affiliates and the admin team.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "HeroUI"],
    link: { href: "https://tastify-six.vercel.app/en", label: "Visit Testify" },
    theme: { background: "#dcdafa", text: "#14113d", dark: false },
    desktop: [
      shot("testify-dash", "Testify dashboard showing day 9 of 16 and 25 active testers", "The client dashboard: where the test stands today and what comes next."),
      shot("testify-home", "Testify home page", "The home page states the problem and the answer in one sentence."),
      shot("testify-how", "Testify how it works page", "How it works, from enrolment to production access."),
      shot("testify-affiliate", "Testify affiliate program page", "The affiliate program, paid by Mobile Money."),
    ],
    mobile: [
      shot("testify-m-pricing", "Testify payment receipt on a phone", "Payment receipt"),
      shot("testify-m-home", "Testify home page on a phone", "Home"),
    ],
  },
  {
    slug: "elsie-kouloni",
    name: "Elsie Kouloni",
    kind: "Portfolio",
    summary: "A soft, handwritten portfolio for a graphic designer in Cotonou.",
    intro:
      "Elsie designs logos, posters and packaging. Her site had to look like her work: soft colours, a handwritten accent and small 3D objects that move as you scroll.",
    built: [
      "Project pages laid out as case studies, with filters and search.",
      "A services page with clear prices and 3D panels to browse them.",
      "A private dashboard for projects, services, testimonials and messages.",
      "Structured data and social previews on every page, so the work is easy to find and share.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "React Three Fiber", "Motion", "Lenis"],
    link: { href: "https://elsie-kouloni.vercel.app/", label: "Visit Elsie's site" },
    theme: { background: "#f8d5de", text: "#43101f", dark: false },
    desktop: [
      shot("elsie-services", "Services page of Elsie Kouloni with posters in 3D", "Services, with her work standing next to the text in 3D."),
      shot("elsie-home", "Home page of Elsie Kouloni", "The home page mixes a serif with her handwriting."),
      shot("elsie-projects", "Projects page with filters", "All projects, filtered by type of work."),
      shot("elsie-about", "About page of Elsie Kouloni", "The about page."),
    ],
    mobile: [
      shot("elsie-m-services", "Services page on a phone", "Services"),
      shot("elsie-m-home", "Home page on a phone", "Home"),
    ],
  },
  {
    slug: "animation-foot",
    name: "Animation Foot",
    kind: "Mobile app",
    summary: "Football clubs publish their tournaments, teams find one nearby. Live on Google Play.",
    intro:
      "Animation Foot already had a WordPress site listing football tournaments in France. The app brings the same tournaments to the phone, and clubs can submit theirs from it.",
    built: [
      "The mobile app in React Native, styled with NativeWind.",
      "Search by region, department, category and date.",
      "A small WordPress plugin that exposes the events through an API and keeps the app and the site in sync.",
      "Builds and store releases with Expo Application Services.",
    ],
    stack: ["React Native", "Expo", "NativeWind", "WordPress", "PHP"],
    link: {
      href: "https://play.google.com/store/apps/details?id=com.footanimation.app",
      label: "See it on Google Play",
    },
    theme: { background: "#1c2a5e", text: "#ffffff", dark: true },
    desktop: [],
    mobile: [
      shot("animation-foot-m-list", "Tournament search with filters", "Search and filters"),
      shot("animation-foot-m-home", "Animation Foot home screen", "Latest tournaments"),
      shot("animation-foot-m-date", "Date picker in Animation Foot", "Choosing a date"),
    ],
  },
];

export const MORE_PROJECTS: { name: string; text: string; stack: string; href?: string }[] = [
  { name: "IzySell", text: "Client marketplace for digital products, with mobile payments through Moneroo.", stack: "Laravel, Next.js" },
  { name: "H-Calendar", text: "Timetables for the students of HECM University.", stack: "React, Appwrite", href: "https://hecm-calendar.netlify.app/" },
  { name: "Code Sweep", text: "VS Code extension that removes comments and debug logs in one click.", stack: "TypeScript", href: "https://marketplace.visualstudio.com/items?itemName=prince0xdev.codesweep" },
  { name: "YouTube Thumbnail Generator", text: "Turns a video link into a card you can style and download.", stack: "Next.js", href: "https://yt-thumbnail-generator.netlify.app/" },
  { name: "Tokena", text: "Finance dashboard built for the Figma To Code challenge.", stack: "Next.js", href: "https://figma2code-week3-ed2.vercel.app/" },
  { name: "Ballamas", text: "Clothing shop built for the Figma To Code challenge.", stack: "Next.js", href: "https://figma2-code-week2-ed2.vercel.app/" },
];
