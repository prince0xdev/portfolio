# Prince Ekpinse, portfolio

The personal site of Prince Ekpinse, junior software developer in Abomey-Calavi, Benin.

Live at [prince0xdev.vercel.app](https://prince0xdev.vercel.app).

![Home page: the name Prince Ekpinse next to a clay relief with the initials PE](docs/home.webp)

| Projects | Project page |
| --- | --- |
| ![Projects page with the pile of prints](docs/projects.webp) | ![BXLLER project page](docs/project-page.webp) |

## Versions

| Branch | What it holds |
| --- | --- |
| [`main`](https://github.com/prince0xdev/portfolio/tree/main) | The site online today, currently version 2 |
| [`feat-v2`](https://github.com/prince0xdev/portfolio/tree/feat-v2) | Version 2, December 2026: 3D hero, project pages, English and French. New work goes here first |
| [`feat-v1`](https://github.com/prince0xdev/portfolio/tree/feat-v1) | Version 1, 2025 to April 2026: the first portfolio, kept as it was |

## What is on the site

- **A 3D hero.** The initials PE as a clay relief, inspired by the bas-reliefs of Abomey. The light follows the pointer, and the 36 tiles flip to `</>` on scroll or on click.
- **A projects page.** Every project as a print in a pile: scrolling throws the top one away and shows the next.
- **Scrolling with inertia.** [Lenis](https://github.com/darkroomengineering/lenis) smooths the wheel, and the giant titles slide sideways as you scroll.
- **Project pages.** Each featured project has its own page, with screenshots, what was built and the stack.
- **Experience, profile and contact form.**
- **A blog** written in MDX, in English and French, with covers drawn from the shapes of the site.
- **A full-screen menu** in the bottom bar, to jump to any section or page.
- **Readable by search engines and AI assistants.** A preview picture per page, structured data, `robots.txt`, `sitemap.xml`, `llms.txt` and `llms-full.txt`, all built from the same data as the pages.
- **English and French.** English has no prefix, French lives under `/fr`. Someone arriving on the home page is sent to the language of their browser.

## 3D on a small data plan

The home page weighs about 760 KB on a phone, scrolled to the end, 3D included.

- The relief is drawn in code and rendered with [OGL](https://github.com/oframe/ogl). There is no 3D model to download.
- The 3D code loads after the page itself, and rendering stops when the relief is off screen.
- The device screens and company logos are plain CSS 3D.
- A still image replaces the relief when data saver is on, on 2G, on devices with 2 GB of memory or less, without WebGL 2, or when the visitor prefers reduced motion. It also takes over if the animation runs too slowly.

To compare both versions, add `?3d=on` or `?3d=off` to the address of the home page.

## Stack

| Part | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styles | Tailwind CSS 4, Radix UI |
| 3D | OGL, custom GLSL shaders, CSS 3D transforms |
| Blog | MDX with next-mdx-remote |
| Contact form | Mailzeet |
| Hosting and analytics | Vercel, Vercel Analytics, Umami |

## Run it locally

You need Node.js 20.9 or later.

```bash
git clone https://github.com/prince0xdev/portfolio.git
cd portfolio
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

The contact form needs a Mailzeet key in `.env.local`. The rest of the site works without it.

```bash
MAILZEET_API_KEY=your_key
```

Before pushing, check the types, the code style and the production build:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Edit the content

| To change | Edit |
| --- | --- |
| Name, title, experience, education, links | `data/resume.ts` |
| Buttons, titles and form texts | `data/messages.ts` |
| Projects and their pages | `data/projects.ts` |
| Pictures of the projects pile (1200 x 800) | `public/wall/` |
| Project screenshots, device included in the picture | `public/devices/` |
| Company logos | `public/logos/` |
| Resume | The Google Doc linked in `next.config.ts`, served at `/resume` |
| Articles | `app/blog/posts/en/*.mdx` and `app/blog/posts/fr/*.mdx` |

After adding or changing a picture in `public/wall/` or `public/devices/`, run `npm run images`: it prepares every size ahead of time, so no visitor waits for a resize. Give a changed picture a new name, because browsers keep the old one.

The home page lays out seven featured projects. To feature a different number, also update `components/ProjectsSection.tsx`.

A project with a public repository gets a link to its code: add `code: code("repository-name")` to it in `data/projects.ts`.

Every text is written in both languages side by side, as `t("English", "Français")`. TypeScript refuses a text with only one of them.

An article starts with this header:

```yaml
---
title: "Article title"
publishedAt: "2026-12-22"
summary: "One or two sentences shown in the list."
id: "name-of-the-article"
---
```

The `id` is the same in both languages. It links the two versions and picks the cover in `components/ArticleCover.tsx`; `public/covers/<id>.png` (1200 x 630) is the same cover as a picture, used in the preview shown when the article is shared. An optional `description` of about 150 characters replaces the summary in search results.

## Code layout

```
app/                  Pages, blog and contact API
app/share/            Preview pictures, drawn at build time
assets/               Font used in the preview pictures
components/hero/      3D relief: height map, shaders, scene and fallback
components/three-d/   CSS 3D screens, logos and pile of prints
components/           Page sections
data/                 Site content, in English and French
lib/                  Languages, page descriptions, structured data and llms.txt
scripts/              Picture sizes
proxy.ts              Language routing
```

## Contact

[princeekpinse97@gmail.com](mailto:princeekpinse97@gmail.com), [LinkedIn](https://www.linkedin.com/in/prince-ekpinse/), [X](https://x.com/prince0xdev)
