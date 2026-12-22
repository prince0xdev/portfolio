import type { Metadata } from "next";
import {Outfit} from "next/font/google";
import "../globals.css";
import { SITE_URL } from "@/data/links";
import { getMessages } from "@/data/messages";
import { getArticlePaths } from "@/app/blog/utils";
import { getProjects } from "@/data/projects";
import { getProfile } from "@/data/resume";
import { asLang, href, LANGS } from "@/lib/i18n";
import { TooltipProvider } from "@/components/ui/tooltip"
import { SmoothScroll } from "@/components/SmoothScroll";
import Footer from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/magicui/scroll-progress";
import { Analytics } from '@vercel/analytics/next';

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang);
  const { name, title: role, tagline } = getProfile(lang);
  const title = `${name} | ${role}`;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description: tagline,
    authors: [{ name, url: "https://www.linkedin.com/in/prince-ekpinse/" }],
    openGraph: {
      title,
      description: tagline,
      url: href(lang, "/"),
      siteName: name,
      images: [{ url: "/opengraph.png", width: 1200, height: 630, alt: title }],
      locale: lang === "fr" ? "fr_FR" : "en_US",
      alternateLocale: lang === "fr" ? "en_US" : "fr_FR",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description: tagline, images: ["/opengraph.png"], creator: "@prince0xdev" },
  };
}

export default async function RootLayout({ children, params }: Props) {
  const lang = asLang((await params).lang);
  const text = getMessages(lang);
  return (
    <html lang={lang}>
      <body className={`${outfit.className} relative overflow-x-clip bg-gray-100 antialiased`}>
        <SmoothScroll />
        <ScrollProgress className="h-1" />
        <TooltipProvider>
          {children}
          <Footer
            lang={lang}
            labels={text.nav}
            sections={[
              { id: "projects", name: text.projects.title },
              { id: "experience", name: text.experience.title },
              { id: "about", name: text.about.title },
              { id: "blog", name: text.blog.title },
              { id: "contact", name: text.nav.contact },
            ]}
            articles={getArticlePaths()}
            projects={getProjects(lang).map(({ slug, name }) => ({ slug, name }))}
          />
        </TooltipProvider>
        <Analytics />
        <script defer src="https://cloud.umami.is/script.js" data-website-id="e777f946-1d10-41ab-90ba-f3cf0c120971"></script>
      </body>
    </html>
  );
}
