import { useCallback, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, ArrowRight } from "lucide-react";
import { OwnerSpot, type OwnerSpotProps } from "@/components/character/OwnerSpot";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";
import { applyPageMeta } from "@/lib/seo";
import { routes } from "@/lib/routes";
import { buildWhatsAppUrl, getDefaultConsultationMessage } from "@/lib/whatsapp";
import { dictionaries } from "@/i18n/dictionaries";
import { LangProvider } from "@/i18n/LangProvider";
import type { Lang } from "@/i18n/types";

/** Seconds Bima spends looking for the missing page before he shows the way back. */
const SEARCH = 4.2;
/** Where he looks meanwhile: his right, his left, then the floor. */
const SEARCH_GAZE = [[-2.4, 1.9], [2.4, 1.9], [0.5, 0.3]] as const;

/**
 * NotFoundPage is the only route mounted outside <LangProvider> (it catches
 * "*" at the router root). To make it bilingual without breaking that pattern
 * we detect the language from the URL ourselves and wrap children in a
 * dedicated provider so PageShell (Navbar/Footer/etc.) still has context.
 */
function detectLangFromPath(pathname: string): Lang {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "id";
}

export function NotFoundPage() {
  const location = useLocation();
  const lang = detectLangFromPath(location.pathname);

  return (
    <LangProvider lang={lang}>
      <NotFoundContent lang={lang} />
    </LangProvider>
  );
}

function NotFoundContent({ lang }: { lang: Lang }) {
  const dict = dictionaries[lang];
  const { common } = dict;
  const homeRef = useRef<HTMLDivElement>(null);

  const direct = useCallback<OwnerSpotProps["direct"]>(({ since, look, aimAt }) => {
    const button = homeRef.current?.getBoundingClientRect();
    if (since < SEARCH || !button) {
      const [x, y] = SEARCH_GAZE[Math.min(2, Math.max(0, Math.floor((since / SEARCH) * 3)))]!;
      look.set(x, y, 1.7);
      return { worry: 1 };
    }
    const point = aimAt(button.right, button.top + button.height / 2);
    // finds the button first, then invites the visitor, glancing back now and then
    if ((since - SEARCH) % 7 < 1.4) look.copy(point);
    return { smile: 0.8, point };
  }, []);

  useEffect(() => {
    applyPageMeta(
      {
        id: {
          title: dictionaries.id.common.notFound.title,
          description: dictionaries.id.common.notFound.description,
        },
        en: {
          title: dictionaries.en.common.notFound.title,
          description: dictionaries.en.common.notFound.description,
        },
        paths: { id: "/404", en: "/en/404" },
      },
      lang,
    );
  }, [lang]);

  const suggestedLinks = [
    {
      label: common.notFound.suggestions.home.label,
      href: routes.home(lang),
      desc: common.notFound.suggestions.home.desc,
    },
    {
      label: common.notFound.suggestions.services.label,
      href: routes.services(lang),
      desc: common.notFound.suggestions.services.desc,
    },
    {
      label: common.notFound.suggestions.portfolio.label,
      href: routes.portfolio(lang),
      desc: common.notFound.suggestions.portfolio.desc,
    },
    {
      label: common.notFound.suggestions.demo.label,
      href: routes.demo(lang),
      desc: common.notFound.suggestions.demo.desc,
    },
    {
      label: common.notFound.suggestions.contact.label,
      href: routes.contact(lang),
      desc: common.notFound.suggestions.contact.desc,
    },
  ];

  return (
    <PageShell>
      <section className="border-b border-av-border">
        <Container className="grid items-center gap-6 py-10 text-center lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:py-14 lg:text-left">
          <OwnerSpot
            className="relative mx-auto h-56 w-44 lg:order-last lg:h-[27rem] lg:w-full"
            still="/images/about/owner-worry.webp"
            direct={direct}
          />
          <div>
            <p className="av-eyebrow">
              {common.notFound.eyebrow}
            </p>
            <h1 className="mx-auto mt-4 max-w-2xl lg:mx-0 font-display text-display-lg font-normal tracking-tight text-av-ink">
              {common.notFound.title}
            </h1>
            <p className="mx-auto mt-4 max-w-md lg:mx-0 text-base leading-relaxed text-av-secondary">
              {common.notFound.description}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6 lg:flex-col lg:items-start lg:gap-4">
              <div ref={homeRef}>
                <Button href={routes.home(lang)} size="lg">
                  <Home className="h-5 w-5" aria-hidden />
                  {common.cta.backToHome}
                </Button>
              </div>
              <Button
                href={buildWhatsAppUrl(getDefaultConsultationMessage(lang))}
                variant="secondary"
                size="lg"
                onClick={() => trackEvent("cta_whatsapp_click", { location: "not_found" })}
              >
                {common.cta.consult}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-av-surface">
        <Container className="py-14 lg:py-20">
          <div className="mx-auto max-w-3xl">
            <p className="av-eyebrow text-av-signal">
              {common.notFound.suggestionEyebrow}
            </p>
            <h2 className="mt-3 text-xl font-semibold tracking-tight text-av-ink sm:text-2xl">
              {common.notFound.suggestionHeading}
            </h2>
          </div>
          <div className="mx-auto mt-8 grid max-w-4xl gap-x-10 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {suggestedLinks.map((link) => {
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className="group flex items-center justify-between gap-3 border-t border-av-border-soft py-4"
                >
                  <div className="flex-1">
                    <p className="text-sm font-medium text-av-ink transition-colors group-hover:text-av-signal">
                      {link.label}
                    </p>
                    <p className="text-xs text-av-muted">{link.desc}</p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-av-muted transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </Link>
              );
            })}
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
