import { FolderIcon, HomeIcon, NotebookIcon } from "lucide-react";
import { Icons } from "../components/icons";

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

const work: Job[] = [
  {
    company: "Djolio",
    href: "https://djolio.com/",
    logo: "/logos/djolio.svg",
    title: "Data and Product Operations",
    period: "Oct 2026 – Present",
    about: "Online marketplace in Benin that delivers in Cotonou and Abomey-Calavi, with payment on delivery or online.",
    highlights: [
      "Took part in the launch of Djolio and design products for the marketplace, which has already welcomed more than 10,000 visitors.",
      "Build the tools that run logistics, payments and deliveries, including the apps used by delivery riders.",
      "Build in-house BI tools to analyse the data, and automate recurring tasks.",
      "Join scoping meetings and bring ideas for the product.",
    ],
  },
  {
    company: "GoDjèli",
    logo: "/logos/godjeli.webp",
    title: "Frontend Developer, remote",
    period: "Sep 2025 – Jun 2026",
    about: "User interfaces with Next.js 16 and Tailwind CSS.",
    highlights: [
      "Connected the interface to APIs built with Node.js and Express.",
      "Improved the experience on desktop and mobile.",
    ],
  },
  {
    company: "FeexPay",
    href: "https://feexpay.me/",
    logo: "/logos/feexpay.webp",
    title: "Web Developer Intern, Cotonou",
    period: "Jun – Aug 2025",
    about: "Payment company licensed by the BCEAO.",
    highlights: [
      "Updated the FeexLink payment page, so fewer people gave up at checkout.",
      "Maintained the Flutter SDK from 1.0.10 to 1.0.12, used by more than 200 developers.",
    ],
  },
  {
    company: "PHITECH, makers of Xèdo",
    href: "https://xedoapp.com/",
    logo: "/logos/xedo.webp",
    title: "Frontend Developer, remote",
    period: "Aug 2024 – Sep 2026",
    about: "Xèdo turns a WhatsApp catalogue into an online store.",
    highlights: [
      "Built the Xèdo catalogue app with Next.js on a NestJS API.",
      "Rebuilt the merchant dashboard of Xèdo Business from new designs.",
      "Developed the back office of Parcours, a mobile app.",
    ],
  },
  {
    company: "RAB TECH",
    href: "https://rab-tech.com/",
    logo: "/logos/rab-tech.jpeg",
    title: "Flutter Developer Intern, Cotonou",
    period: "Jul – Aug 2024",
    about: "One-month internship on cross-platform mobile apps with Flutter.",
    highlights: [],
  },
];

export const DATA = {
  name: "Prince Ekpinse",
  age: 20,
  url: "https://prince0xdev.vercel.app",
  location: "Abomey-Calavi, Benin",
  title: "Junior Software Developer",
  tagline:
    "Junior software developer. I build web and mobile products that stay fast on a phone and light on data.",
  about: [
    "I'm 20 and I live in Abomey-Calavi. I work with React, React Native, Next.js and Laravel, from the interface to the API behind it.",
    "I also write about what I learn, on LinkedIn and on this blog. When I'm not coding, I'm watching FC Barcelona.",
  ],
  stack: [
    { label: "Interfaces", items: ["React", "Next.js", "React Native", "TypeScript", "Tailwind CSS"] },
    { label: "Server and data", items: ["Laravel", "AdonisJS", "MySQL"] },
    { label: "Tools", items: ["Docker", "GitHub", "Linux"] },
  ],
  languages: "French, English (B1), Fon (mother tongue)",
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/projects", icon: FolderIcon, label: "Projects" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "princeekpinse97@gmail.com",
    social: {
      GitHub: { url: "https://github.com/prince0xdev/", icon: Icons.github },
      LinkedIn: { url: "https://www.linkedin.com/in/prince-ekpinse/", icon: Icons.linkedin },
      X: { url: "https://x.com/prince0xdev/", icon: Icons.x },
    },
  },
  work,
  education: [
    { school: "HECM Calavi", degree: "Bachelor's degree in Computer Systems and Software", period: "2023 – 2026" },
    { school: "CEG Paouignan", degree: "Scientific baccalaureate, series D", period: "2016 – 2023" },
  ],
  certifications: [
    { name: "Postman API Fundamentals Student Expert", href: "https://badgr.com/public/assertions/CMAQhmGAQia_G2YNyMRdCg" },
    { name: "Figma To Code Challenge", href: "https://drive.google.com/file/d/1xDCd-rdGCJklA0X1olzCCUIRG4yuxOdC/view?usp=sharing" },
  ],
};
