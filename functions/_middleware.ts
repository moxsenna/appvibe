/**
 * Cloudflare Pages Edge Middleware — Country-aware language redirect.
 *
 * Automatically redirects first-time visitors from outside Indonesia (`country !== "ID"`)
 * to the equivalent English (`/en/...`) route while:
 *  - Respecting manual language selection via the `appvibe_lang` cookie
 *  - Preserving Indonesian routes for search crawlers & social preview bots (SEO)
 *  - Skipping static assets, API routes, and requests already under `/en`
 */

interface CfProperties {
  country?: string;
}

interface CfRequest extends Request {
  cf?: CfProperties;
}

interface PagesContext {
  request: CfRequest;
  next: () => Promise<Response>;
}

const LANG_COOKIE_NAME = "appvibe_lang";

/** Static Indonesian -> English route map (mirrors `src/lib/routes.ts`). */
const STATIC_ID_TO_EN: Record<string, string> = {
  "/": "/en",
  "/layanan": "/en/services",
  "/portfolio": "/en/portfolio",
  "/demo": "/en/demos",
  "/industri": "/en/industries",
  "/tentang": "/en/about",
  "/kontak": "/en/contact",
  "/uses": "/en/uses",
  "/blog": "/en/blog",
  "/privacy": "/en/privacy",
  "/terms": "/en/terms",
};

const STATIC_ASSET_PREFIXES = [
  "/assets/",
  "/images/",
  "/fonts/",
  "/og/",
  "/feed/",
  "/demo-pages/",
  "/api/",
];

/** Known search engine and social link-preview bots that must not be geo-redirected. */
const BOT_USER_AGENT_RE =
  /bot|crawl|spider|slurp|googlebot|bingbot|yandex|baiduspider|duckduckbot|facebookexternalhit|twitterbot|linkedinbot|whatsapp|slackbot|telegrambot|discordbot|applebot|ahrefsbot|semrushbot|gptbot|claudebot|perplexitybot/i;

function getCookieValue(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  const pairs = cookieHeader.split(";");
  for (const pair of pairs) {
    const idx = pair.indexOf("=");
    if (idx === -1) continue;
    const key = pair.slice(0, idx).trim();
    if (key === name) {
      return decodeURIComponent(pair.slice(idx + 1).trim());
    }
  }
  return null;
}

function isStaticAssetPath(pathname: string): boolean {
  if (STATIC_ASSET_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return true;
  }
  // Any path segment with a file extension (e.g. .js, .css, .png, .xml, .txt, .html)
  const lastSegment = pathname.split("/").pop() ?? "";
  return lastSegment.includes(".");
}

function mapIdPathToEn(pathname: string): string {
  const clean = pathname.replace(/\/+$/, "") || "/";

  if (STATIC_ID_TO_EN[clean]) {
    return STATIC_ID_TO_EN[clean];
  }

  if (clean.startsWith("/portfolio/")) {
    const slug = clean.slice("/portfolio/".length);
    if (slug && !slug.includes("/")) {
      return `/en/portfolio/${slug}`;
    }
  }

  if (clean.startsWith("/demo/")) {
    const slug = clean.slice("/demo/".length);
    if (slug && !slug.includes("/")) {
      return `/en/demos/${slug}`;
    }
  }

  if (clean.startsWith("/blog/")) {
    const slug = clean.slice("/blog/".length);
    if (slug && !slug.includes("/")) {
      return `/en/blog/${slug}`;
    }
  }

  return "/en";
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const { request, next } = context;

  if (request.method !== "GET" && request.method !== "HEAD") {
    return next();
  }

  const url = new URL(request.url);
  const { pathname, search } = url;

  // Already on an English route
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return next();
  }

  // Never redirect static files, verification files, or API endpoints
  if (isStaticAssetPath(pathname)) {
    return next();
  }

  // Only redirect page navigations (skip explicit non-HTML fetches)
  const accept = request.headers.get("Accept");
  if (accept && !accept.includes("text/html") && !accept.includes("*/*")) {
    return next();
  }

  // Do not redirect search engine crawlers or social preview bots
  const userAgent = request.headers.get("User-Agent") ?? "";
  if (BOT_USER_AGENT_RE.test(userAgent)) {
    return next();
  }

  // Respect explicit user preference set via the language toggle
  const preferredLang = getCookieValue(
    request.headers.get("Cookie"),
    LANG_COOKIE_NAME,
  );
  if (preferredLang === "id") {
    return next();
  }

  // Cloudflare provides ISO 3166-1 alpha-2 country code on `request.cf.country`
  const rawCountry =
    request.cf?.country ?? request.headers.get("CF-IPCountry") ?? "";
  const country = rawCountry.trim().toUpperCase();

  // Skip when country is unknown ("", "XX", "T1" Tor) or Indonesia ("ID")
  if (!country || country === "ID" || country === "XX" || country === "T1") {
    return next();
  }

  const targetPath = mapIdPathToEn(pathname);
  const destination = new URL(`${targetPath}${search}`, url.origin);

  return new Response(null, {
    status: 302,
    headers: {
      Location: destination.toString(),
      "Cache-Control": "no-store",
      Vary: "CF-IPCountry, Cookie",
    },
  });
}
