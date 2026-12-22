import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { getArticles } from "@/app/blog/utils";
import { coverColour } from "@/components/ArticleCover";
import { getMessages } from "@/data/messages";
import { getProjects } from "@/data/projects";
import { getProfile } from "@/data/resume";
import { asLang, LANGS, type Lang } from "@/lib/i18n";

/** Previews shown when a page is shared, one per page and language, all drawn at build time. */

export const dynamic = "force-static";
export const dynamicParams = false;

const INK = "#0a0a0a";
const PAPER = "#f3f4f6";
const file = (...parts: string[]) => readFile(path.join(/* turbopackIgnore: true */ process.cwd(), ...parts));

interface Card {
  background: string;
  color: string;
  title: string;
  text: string;
  art: () => Promise<React.ReactNode>;
}

/** A picture of public/ in a format the renderer reads. */
async function picture(source: string, width: number, crop?: sharp.Region) {
  let image = sharp(await file("public", source));
  if (crop) image = sharp(await image.extract(crop).png().toBuffer());
  const { data, info } = await image.resize(width).png().toBuffer({ resolveWithObject: true });
  return { src: `data:image/png;base64,${data.toString("base64")}`, width: info.width, height: info.height };
}

interface Place {
  left: number;
  top: number;
  turn?: number;
  radius?: number;
}
const Put = ({ image, left, top, turn = 0, radius = 0 }: Place & { image: Awaited<ReturnType<typeof picture>> }) => (
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- drawn into a picture, not a page
  <img {...image} style={{ position: "absolute", left, top, borderRadius: radius, transform: `rotate(${turn}deg)` }} />
);

function cards(lang: Lang): Record<string, Card> {
  const { name, title, tagline } = getProfile(lang);
  const { projects, blog } = getMessages(lang);
  const all: Record<string, Card> = {
    home: {
      background: PAPER,
      color: INK,
      title: name,
      text: tagline,
      art: async () => <Put image={await picture("hero-relief.webp", 500)} left={640} top={62} />,
    },
    projects: {
      background: "#ffd98f",
      color: INK,
      title: projects.title,
      text: projects.shareText,
      art: async () => (
        <>
          <Put image={await picture("wall/animation-foot-app.webp", 520)} left={660} top={60} turn={7} radius={18} />
          <Put image={await picture("wall/portfolio.webp", 520)} left={640} top={150} turn={-5} radius={18} />
          <Put image={await picture("wall/izytrust.webp", 520)} left={690} top={225} turn={3} radius={18} />
        </>
      ),
    },
    blog: {
      background: PAPER,
      color: INK,
      title: blog.title,
      text: blog.shareText,
      art: async () => (
        <>
          {await Promise.all(
            getArticles(lang)
              .slice(0, 4)
              .map(async ({ id }, i) => (
                <Put key={id} image={await picture(`covers/${id}.png`, 262, { left: 157, top: 20, width: 886, height: 590 })} left={620 + (i % 2) * 276} top={134 + Math.floor(i / 2) * 188} radius={20} />
              )),
          )}
        </>
      ),
    },
  };
  for (const project of getProjects(lang)) {
    all[`project-${project.slug}`] = {
      background: project.theme.background,
      color: project.theme.text,
      title: project.name,
      text: project.summary,
      art: async () => {
        const [first, second, third] = project.mobile;
        if (project.phones)
          return (
            <>
              <Put image={await picture(second.src, 226)} left={606} top={128} turn={-6} />
              <Put image={await picture(third.src, 226)} left={934} top={128} turn={6} />
              <Put image={await picture(first.src, 252)} left={757} top={56} />
            </>
          );
        return (
          <>
            <Put image={await picture(project.desktop[0].src, 700)} left={590} top={92} turn={-3} />
            <Put image={await picture(first.src, 218)} left={940} top={148} turn={4} />
          </>
        );
      },
    };
  }
  for (const article of getArticles(lang)) {
    all[`article-${article.id}`] = {
      background: coverColour(article.id),
      color: INK,
      title: article.title,
      text: "",
      art: async () => <Put image={await picture(`covers/${article.id}.png`, 540, { left: 157, top: 20, width: 886, height: 590 })} left={640} top={135} />,
    };
  }
  return all;
}

export const generateStaticParams = () => LANGS.flatMap((lang) => Object.keys(cards(lang)).map((name) => ({ lang, name: `${name}.jpg` })));

export async function GET(_: Request, { params }: { params: Promise<{ lang: string; name: string }> }) {
  const { lang, name } = await params;
  const card = cards(asLang(lang))[name.replace(".jpg", "")];
  if (!card) return new Response(null, { status: 404 });
  const profile = getProfile(asLang(lang));
  const [regular, bold, avatar, art] = await Promise.all([file("assets/Outfit-Regular.woff"), file("assets/Outfit-SemiBold.woff"), picture("avatar.webp", 128), card.art()]);
  const long = card.title.length;
  const size = long > 60 ? 50 : long > 40 ? 56 : long > 14 ? 72 : long > 10 ? 84 : 104;

  const drawn = new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: card.background, color: card.color, fontFamily: "Outfit" }}>
        {art}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 590, height: "100%", padding: "56px 0 56px 60px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src={avatar.src} width={64} height={64} style={{ borderRadius: 32 }} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 25, fontWeight: 600 }}>{profile.name}</span>
              <span style={{ fontSize: 21, opacity: 0.75 }}>{profile.title}</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", width: 510 }}>
            <span style={{ fontSize: size, fontWeight: 600, lineHeight: 1.04, letterSpacing: "-0.04em" }}>{card.title}</span>
            {card.text && <span style={{ marginTop: 22, fontSize: 27, lineHeight: 1.35, opacity: 0.85 }}>{card.text}</span>}
          </div>
          <span style={{ fontSize: 21, opacity: 0.75 }}>prince0xdev.vercel.app</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Outfit", data: regular, weight: 400 },
        { name: "Outfit", data: bold, weight: 600 },
      ],
    },
  );
  // JPEG, because WhatsApp drops previews that are too heavy.
  const jpeg = await sharp(Buffer.from(await drawn.arrayBuffer())).jpeg({ quality: 86, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": "image/jpeg" } });
}
