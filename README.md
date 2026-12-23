# Prince Ekpinse, portfolio: version 1

The first version of my portfolio, online from 2025 to December 2026. It is kept here as it was, to show where the project started. It no longer receives updates.

The site online today is version 2: [prince0xdev.vercel.app](https://prince0xdev.vercel.app), code on [`main`](https://github.com/prince0xdev/portfolio/tree/main).

![Version 1 of the home page, on a laptop](docs/home.png)

## Versions

| Branch | What it holds |
| --- | --- |
| [`main`](https://github.com/prince0xdev/portfolio/tree/main) | The site online today, currently version 2 |
| [`feat-v2`](https://github.com/prince0xdev/portfolio/tree/feat-v2) | Version 2, December 2026: 3D hero, project pages, English and French |
| `feat-v1` | Version 1, this branch |

## What was on the site

- A single page with my profile, work experience, projects and contact form.
- A light and a dark theme.
- A blog in French, written in MDX.
- Floating particles in the background, a dock at the bottom and a scroll progress bar.

## Stack

| Part | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styles | Tailwind CSS 4, Radix UI, Magic UI |
| Animation | Motion |
| Blog | MDX with next-mdx-remote |
| Contact form | Mailzeet |

## Run it locally

You need Node.js 20.9 or later.

```bash
git clone --branch feat-v1 https://github.com/prince0xdev/portfolio.git portfolio-v1
cd portfolio-v1
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000). The contact form needs a `MAILZEET_API_KEY` in `.env.local`; the rest works without it.
