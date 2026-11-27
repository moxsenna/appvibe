import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";
import { trackEvent } from "@/lib/analytics";

export type CompanyNavItem = {
  id: string;
  label: string;
};

type CompanyProfileHeaderProps = {
  navItems: CompanyNavItem[];
  activeView: string;
  onSelectView: (id: string) => void;
  ctaLabel: string;
  whatsappUrl: string;
};

/**
 * Architectural 1px-ruled editorial header for Pratama Karya Konsultan.
 */
export function CompanyProfileHeader({
  navItems,
  activeView,
  onSelectView,
  ctaLabel,
  whatsappUrl,
}: CompanyProfileHeaderProps) {
  const { lang } = useLang();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: string) => {
    onSelectView(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const primaryNav = navItems.filter((item) => item.id !== "consult");

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E0D8] bg-white/95 backdrop-blur-sm">
      <Container as="div" className="flex h-16 items-center justify-between gap-4 sm:h-[68px]">
        <button
          type="button"
          onClick={() => handleNav("home")}
          className="group flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#065F46] focus-visible:ring-offset-2"
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#111315] bg-[#111315] font-mono text-[11px] font-medium tracking-wider text-white transition-colors group-hover:border-[#065F46] group-hover:bg-[#065F46]"
            aria-hidden
          >
            PK
          </span>
          <span className="flex flex-col">
            <span className="font-sans text-[13px] font-semibold tracking-[0.12em] text-[#111315] sm:text-sm">
              PRATAMA KARYA
            </span>
            <span className="hidden font-mono text-[10px] tracking-[0.08em] text-[#575D66] sm:block">
              {lang === "id" ? "Konsultan Operasional" : "Advisory Practice"}
            </span>
          </span>
        </button>

        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label={lang === "id" ? "Navigasi utama" : "Primary navigation"}
        >
          {primaryNav.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-5 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#065F46]",
                  active
                    ? "font-semibold text-[#111315]"
                    : "font-medium text-[#575D66] hover:text-[#111315]",
                )}
              >
                {item.label}
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-[2px] transition-transform duration-200",
                    active ? "scale-x-100 bg-[#065F46]" : "scale-x-0 bg-[#111315]",
                  )}
                />
              </button>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageToggle className="rounded-[2px] border-[#D6D3C9] bg-[#FAF9F6]" />
          <button
            type="button"
            onClick={() => handleNav("consult")}
            className={cn(
              "inline-flex min-h-[40px] items-center justify-center rounded-[2px] px-4 text-[13px] font-semibold tracking-[0.01em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#065F46] focus-visible:ring-offset-2",
              activeView === "consult"
                ? "border border-[#111315] bg-[#111315] text-white"
                : "border border-[#065F46] bg-[#065F46] text-white hover:border-[#044E3A] hover:bg-[#044E3A]",
            )}
          >
            {ctaLabel}
          </button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageToggle className="rounded-[2px] border-[#D6D3C9] bg-[#FAF9F6]" />
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label={lang === "id" ? "Buka menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#D6D3C9] bg-white text-[#111315] hover:bg-[#F5F4F0]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden />
            ) : (
              <Menu className="h-5 w-5" aria-hidden />
            )}
          </button>
        </div>
      </Container>

      {mobileOpen && (
        <div className="border-t border-[#E2E0D8] bg-white lg:hidden">
          <Container as="div" className="py-4">
            <nav
              className="divide-y divide-[#E2E0D8] border-b border-[#E2E0D8]"
              aria-label={lang === "id" ? "Navigasi mobile" : "Mobile navigation"}
            >
              {navItems.map((item) => {
                const active = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex w-full items-center justify-between py-3.5 text-left text-sm transition-colors",
                      active
                        ? "font-semibold text-[#065F46]"
                        : "font-medium text-[#2F343A] hover:text-[#111315]",
                    )}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="h-1.5 w-1.5 bg-[#065F46]" aria-hidden />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => handleNav("consult")}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[2px] bg-[#065F46] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#044E3A]"
              >
                {ctaLabel}
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("cta_whatsapp_click", {
                    location: "company_profile_mobile_nav",
                    brand: "Pratama Karya Konsultan",
                  })
                }
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] border border-[#111315] bg-white px-4 py-2.5 text-sm font-semibold text-[#111315] hover:bg-[#F5F4F0]"
              >
                <MessageCircle className="h-4 w-4 text-[#065F46]" aria-hidden />
                WhatsApp
              </a>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
