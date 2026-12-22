import type { Metadata } from "next";
import {Outfit} from "next/font/google";
import "../globals.css";
import { SITE_URL } from "@/data/links";
import { getMessages } from "@/data/messages";
import { getArticlePaths } from "@/app/blog/utils";
import { getProjects } from "@/data/projects";
import { asLang, LANGS } from "@/lib/i18n";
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
  const { metaTitle: title, metaDescription: description } = getMessages(lang).home;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: "Prince Ekpinse",
    authors: [{ name: "Prince Ekpinse", url: SITE_URL }],
    creator: "Prince Ekpinse",
    // Proves to Google Search Console that the site is ours. Keep it, or access is lost.
    verification: { google: "cpt3OhpniTPYJn7RBvx0-pvFFfrIhk6tiSE5J4zW4eA" },
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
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
