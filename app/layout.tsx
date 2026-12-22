import type { Metadata } from "next";
import {Outfit} from "next/font/google";
import "./globals.css";
import { DATA } from "@/data/resume";
import { ThemeProvider } from 'next-themes'
import { TooltipProvider } from "@/components/ui/tooltip"
import Footer from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/magicui/scroll-progress";
import { Analytics } from '@vercel/analytics/next';

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const title = `${DATA.name} | ${DATA.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title,
  description: DATA.tagline,
  authors: [{ name: DATA.name, url: "https://www.linkedin.com/in/prince-ekpinse/" }],
  openGraph: {
    title,
    description: DATA.tagline,
    url: "/",
    siteName: DATA.name,
    images: [{ url: "/opengraph.png", width: 1200, height: 630, alt: title }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: DATA.tagline,
    images: ["/opengraph.png"],
    creator: "@prince0xdev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en"  suppressHydrationWarning>
      <body
        className={`${outfit.className} relative overflow-x-clip bg-gray-100 antialiased dark:bg-neutral-900`}
      >
        <ScrollProgress className="h-1" />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <TooltipProvider>
            {children}
            <Footer/>
          </TooltipProvider>
        </ThemeProvider>
        <Analytics />
        <script defer src="https://cloud.umami.is/script.js" data-website-id="e777f946-1d10-41ab-90ba-f3cf0c120971"></script>
      </body>
    </html>
  );
}
