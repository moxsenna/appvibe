import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { StudioToggles } from "@/components/layout/StudioToggles";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { buildWhatsAppUrl, getDefaultConsultationMessage } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";

const APP_NAME = import.meta.env.VITE_APP_NAME ?? "AppVibe Studio";

const PORTFOLIO_SLUGS = [
  "company-profile",
  "webinar-landing",
  "klinik",
  "properti",
  "digicubes-sr12",
] as const;

const SLUG_LABEL: Record<(typeof PORTFOLIO_SLUGS)[number], string> = {
  "company-profile": "Company Profile",
  "webinar-landing": "Webinar Landing",
  klinik: "Klinik",
  properti: "Properti",
  "digicubes-sr12": "Digicubes × SR12",
};

type FooterProps = {
  className?: string;
};

export function Footer({ className }: FooterProps) {
  const year = new Date().getFullYear();
  const { lang, dict } = useLang();
  const { common } = dict;

  const whatsappUrl = buildWhatsAppUrl(getDefaultConsultationMessage(lang));

  const navLinks = [
    { label: common.nav.home, to: routes.home(lang) },
    { label: common.nav.services, to: routes.services(lang) },
    { label: common.nav.portfolio, to: routes.portfolio(lang) },
    { label: common.nav.demo, to: routes.demo(lang) },
    { label: common.nav.industries, to: routes.industries(lang) },
    { label: common.nav.about, to: routes.about(lang) },
    { label: common.nav.blog, to: routes.blog(lang) },
    { label: common.nav.contact, to: routes.contact(lang) },
  ];

  const serviceLinks = [
    {
      label: common.footer.serviceLinks.companyProfile,
      to: `${routes.services(lang)}#layanan-company-profile`,
    },
    {
      label: common.footer.serviceLinks.landingPage,
      to: `${routes.services(lang)}#layanan-landing-page`,
    },
    {
      label: common.footer.serviceLinks.dashboard,
      to: `${routes.services(lang)}#layanan-dashboard`,
    },
    {
      label: common.footer.serviceLinks.automation,
      to: `${routes.services(lang)}#layanan-automation`,
    },
  ];

  const portfolioLinks = [
    { label: common.cta.seeAllPortfolio, to: routes.portfolio(lang) },
    ...PORTFOLIO_SLUGS.map((slug) => ({
      label: SLUG_LABEL[slug],
      to: routes.portfolioDetail(lang, slug),
    })),
  ];

  const demoLinks = [
    { label: common.cta.seeAllDemos, to: routes.demo(lang) },
    ...PORTFOLIO_SLUGS.map((slug) => ({
      label: SLUG_LABEL[slug],
      to: routes.demoDetail(lang, slug),
    })),
  ];

  const legalLinks = [
    { label: common.nav.uses, to: routes.uses(lang) },
    { label: common.footer.legal.privacy, to: routes.privacy(lang) },
    { label: common.footer.legal.terms, to: routes.terms(lang) },
    { label: common.footer.legal.sitemap, to: "/sitemap.xml", external: true },
  ];

  const columns = [
    { heading: common.footer.heading.nav, links: navLinks },
    { heading: common.footer.heading.services, links: serviceLinks },
    { heading: common.footer.heading.portfolio, links: portfolioLinks },
    { heading: common.footer.heading.demoInteractive, links: demoLinks },
  ];

  return (
    <footer
      data-surface="obsidian"
      className={cn(
        "relative overflow-hidden border-t border-mint-rim/20 bg-obsidian text-[#CBD5DC]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-arch-grid opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-[340px] w-[480px] rounded-full bg-mint-glow/[0.06] blur-[120px]"
      />

      <Container as="div" className="relative z-10 pb-8 pt-14 lg:pt-20">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-mint-rim/15 pb-5">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-mint-glow">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-mint-rim shadow-[0_0_8px_rgba(127,179,188,0.85)]"
            />
            APPVIBE STUDIO // SYSTEM ARCHITECTURE & WEB CRAFT
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#94A8B3]">
            {lang === "id"
              ? "Senin–Sabtu · 09.00–18.00 WIB · Indonesia"
              : "Mon–Sat · 09:00–18:00 WIB · Indonesia"}
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src="/logo-dark.webp"
                alt={APP_NAME}
                width={480}
                height={184}
                className="h-8 w-auto"
                loading="lazy"
              />
            </div>

            <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-[#CBD5DC]">
              {common.footer.description}
            </p>

            <div className="mt-6 flex flex-col gap-2.5 text-xs">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="cta"
                onClick={() =>
                  trackEvent("cta_whatsapp_click", { location: "footer_number" })
                }
                className="inline-flex min-h-[32px] w-fit items-center gap-2 font-mono text-[#F6F7F8] transition-colors hover:text-mint-glow"
              >
                <MessageCircle className="h-3.5 w-3.5 text-mint-rim" aria-hidden />
                <span>+62 851-7959-5302</span>
              </a>
              <a
                href="mailto:bima@appvibe.web.id"
                className="inline-flex min-h-[32px] w-fit items-center gap-2 font-mono text-[#CBD5DC] transition-colors hover:text-mint-glow"
              >
                <Mail className="h-3.5 w-3.5 text-mint-rim" aria-hidden />
                <span>bima@appvibe.web.id</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <MagneticButton strength={0.2}>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="cta"
                  onClick={() =>
                    trackEvent("cta_whatsapp_click", { location: "footer" })
                  }
                  className="inline-flex min-h-[44px] items-center gap-2 rounded border border-mint-rim/35 bg-mint-glow/15 px-4 py-2 text-sm font-semibold text-[#F6F7F8] transition-all duration-200 hover:border-mint-glow hover:bg-mint-glow hover:text-obsidian"
                >
                  {common.cta.consultShort}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </MagneticButton>
              <LanguageToggle variant="onDark" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:gap-6">
            {columns.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-mint-glow">
                  {col.heading}
                </p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.to + link.label}>
                      <Link
                        to={link.to}
                        className="inline-block text-sm text-[#CBD5DC] transition-colors duration-200 hover:text-[#F6F7F8]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-12 select-none overflow-hidden border-t border-mint-rim/15 pt-8"
        >
          <p className="font-onest text-[clamp(2.1rem,10.2vw,10rem)] font-bold uppercase leading-[0.88] tracking-[-0.045em] text-mint-glow/[0.06] whitespace-nowrap">
            APPVIBE STUDIO
          </p>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-mint-rim/15 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-[#94A8B3]">
            © {year} {APP_NAME}. {common.footer.copyright}
          </p>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <nav aria-label={common.aria.legalNav}>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#94A8B3]">
                {legalLinks.map((link) =>
                  link.external ? (
                    <li key={link.label}>
                      <a
                        href={link.to}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-[#F6F7F8]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ) : (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="transition-colors hover:text-[#F6F7F8]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </nav>
            <StudioToggles className="shrink-0" />
          </div>
        </div>
      </Container>
    </footer>
  );
}
