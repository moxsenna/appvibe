import { useEffect, useState } from "react";
import { ArrowRight, Menu, MessageCircle, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { WebinarLandingCountdown } from "@/components/demos/webinar-landing/WebinarLandingCountdown";
import { campaign } from "@/data/demos/webinar-landing/campaign";
import { useLang } from "@/i18n/use-lang";
import { cn } from "@/lib/cn";

export type WebinarNavItem = {
  id: "overview" | "curriculum" | "speakers" | "tickets" | "faq";
  label: string;
};

type StageHeaderProps = {
  navItems: WebinarNavItem[];
  activeView: WebinarNavItem["id"];
  onSelectView: (id: WebinarNavItem["id"]) => void;
  onReserveSeat: () => void;
};

export function WebinarStageHeader({
  navItems,
  activeView,
  onSelectView,
  onReserveSeat,
}: StageHeaderProps) {
  const { lang } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const handleSelect = (id: WebinarNavItem["id"]) => {
    onSelectView(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#27272A] bg-[#09090B]/95 backdrop-blur-md">
      <Container
        as="div"
        className="flex h-16 items-center justify-between gap-4"
      >
        <div className="flex min-w-0 items-center gap-4">
          <button
            type="button"
            onClick={() => handleSelect("overview")}
            className="flex shrink-0 items-center gap-2.5 text-left"
          >
            <span
              className="flex h-7 w-7 items-center justify-center border border-[#BEF264] bg-[#BEF264] text-[#09090B] sp-display text-xs font-bold tracking-tight"
              aria-hidden
            >
              SP
            </span>
            <span className="sp-display text-sm font-bold tracking-[-0.02em] text-[#FAFAFA] sm:text-base">
              SKILLPATH
            </span>
          </button>

          <div className="hidden border-l border-[#27272A] pl-4 xl:block">
            <WebinarLandingCountdown variant="compact" />
          </div>
        </div>

        <nav
          aria-label={lang === "id" ? "Navigasi masterclass" : "Masterclass navigation"}
          className="hidden items-center gap-1 lg:flex"
        >
          {navItems.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "text-[#BEF264]"
                    : "text-[#A1A1AA] hover:text-[#FAFAFA]",
                )}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute inset-x-3 -bottom-[17px] h-[2px] bg-[#BEF264]"
                    aria-hidden
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <LanguageToggle variant="onDark" className="hidden sm:inline-flex" />
          <button
            type="button"
            onClick={() => {
              onReserveSeat();
              setMenuOpen(false);
            }}
            className="inline-flex min-h-[38px] items-center gap-1.5 bg-[#BEF264] px-3.5 py-2 text-xs font-bold text-[#09090B] transition-colors hover:bg-[#D9F99D] sm:px-4 sm:text-sm"
          >
            {campaign.ctaPrimary[lang]}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={lang === "id" ? "Buka menu" : "Toggle menu"}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#27272A] bg-[#121216] text-[#FAFAFA] transition-colors hover:border-[#BEF264] lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </Container>

      {menuOpen && (
        <div className="border-t border-[#27272A] bg-[#121216] lg:hidden">
          <Container as="div" className="py-4 space-y-4">
            <div className="border border-[#27272A] bg-[#09090B] px-3 py-2">
              <WebinarLandingCountdown variant="compact" />
            </div>
            <div className="grid gap-1">
              {navItems.map((item) => {
                const active = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={cn(
                      "flex items-center justify-between border px-3.5 py-2.5 text-left text-sm font-medium transition-colors",
                      active
                        ? "border-[#BEF264] bg-[#09090B] text-[#BEF264]"
                        : "border-[#27272A] bg-[#09090B] text-[#FAFAFA] hover:border-[#3F3F46]",
                    )}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </button>
                );
              })}
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-xs text-[#A1A1AA]">
                {lang === "id" ? "Bahasa tampilan" : "Language"}
              </span>
              <LanguageToggle variant="onDark" />
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}

type StageFooterProps = {
  navItems: WebinarNavItem[];
  onSelectView: (id: WebinarNavItem["id"]) => void;
  whatsappUrl: string;
};

export function WebinarStageFooter({
  navItems,
  onSelectView,
  whatsappUrl,
}: StageFooterProps) {
  const { lang } = useLang();

  return (
    <footer className="border-t border-[#27272A] bg-[#09090B] pb-24 pt-12 text-[#FAFAFA] md:pb-16">
      <Container as="div">
        <div className="grid gap-10 border-b border-[#27272A] pb-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-7 w-7 items-center justify-center bg-[#BEF264] text-[#09090B] sp-display text-xs font-bold"
                aria-hidden
              >
                SP
              </span>
              <span className="sp-display text-base font-bold tracking-[-0.02em] text-[#FAFAFA]">
                SKILLPATH STUDIO
              </span>
            </div>
            <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-[#A1A1AA]">
              {campaign.valueProposition[lang]}
            </p>
            <p className="sp-mono mt-4 text-xs text-[#A1A1AA]">
              {campaign.date[lang]} · {campaign.time[lang]}
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-[#FAFAFA]">
              {lang === "id" ? "Navigasi Sesi" : "Stage Sections"}
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectView(item.id);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="text-sm text-[#A1A1AA] transition-colors hover:text-[#BEF264]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-sm font-semibold text-[#FAFAFA]">
              {lang === "id" ? "Sekretariat & Venue" : "Desk & Venue"}
            </p>
            <p className="mt-3 text-sm text-[#A1A1AA]">
              Jl. Kemang Raya No. 88, Jakarta Selatan
            </p>
            <p className="sp-mono mt-1 text-xs text-[#A1A1AA]">
              kelas@skillpath.id
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 border border-[#27272A] bg-[#121216] px-3.5 py-2 text-xs font-semibold text-[#FAFAFA] transition-colors hover:border-[#BEF264] hover:text-[#BEF264]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden />
              {campaign.ctaSecondary[lang]}
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 text-xs text-[#A1A1AA] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} SkillPath Studio ·{" "}
            {campaign.eventShortName[lang]}
          </p>
          <p className="sp-mono">
            {lang === "id"
              ? "Halaman demo interaktif oleh AppVibe Studio"
              : "Interactive demo built by AppVibe Studio"}
          </p>
        </div>
      </Container>
    </footer>
  );
}

export function WebinarMobileStickyBar({
  whatsappUrl,
  onReserveSeat,
}: {
  whatsappUrl: string;
  onReserveSeat: () => void;
}) {
  const { lang } = useLang();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#27272A] bg-[#09090B]/95 p-2.5 backdrop-blur-md md:hidden">
      <div className="flex items-center gap-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 border border-[#27272A] bg-[#121216] px-3 text-xs font-semibold text-[#FAFAFA]"
        >
          <MessageCircle className="h-3.5 w-3.5 text-[#BEF264]" aria-hidden />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={onReserveSeat}
          className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 bg-[#BEF264] px-4 text-xs font-bold text-[#09090B]"
        >
          {campaign.ctaPrimary[lang]}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
