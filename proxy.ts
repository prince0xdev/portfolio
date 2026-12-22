import { NextResponse, type NextRequest } from "next/server";
import { href, withoutLang, type Lang } from "@/lib/i18n";

/** The visitor's choice if they made one, else the first language of theirs that the site speaks. */
function preferredLang(req: NextRequest): Lang {
  const chosen = req.cookies.get("lang")?.value;
  if (chosen === "en" || chosen === "fr") return chosen;
  const wanted = (req.headers.get("accept-language") ?? "")
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().toLowerCase().split(";q=");
      return { lang: tag.split("-")[0], q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q)
    .find(({ lang }) => lang === "en" || lang === "fr");
  return wanted?.lang === "fr" ? "fr" : "en";
}

export function proxy(req: NextRequest) {
  const url = req.nextUrl.clone();
  const { pathname } = url;

  if (/^\/fr(\/|$)/.test(pathname)) return NextResponse.next();
  if (/^\/en(\/|$)/.test(pathname)) {
    url.pathname = withoutLang(pathname);
    return NextResponse.redirect(url, 308);
  }

  // Only someone arriving on the home page is sent to their language. A link
  // followed inside the site, or a shared link to a page, is left as it is.
  const arriving = req.headers.get("sec-fetch-site") !== "same-origin" && !req.headers.has("rsc");
  if (pathname === "/" && arriving && preferredLang(req) === "fr") {
    url.pathname = href("fr", "/");
    return NextResponse.redirect(url, 307);
  }

  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = { matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"] };
