import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { useLang } from "@/i18n/use-lang";
import { cn } from "@/lib/cn";

export type DemoNavItem = {
  id: string;
  label: string;
};

type DemoNavbarProps = {
  brand: {
    name: string;
    tagline: string;
    brandColor: string;
    accentColor: string;
    initials?: string;
  };
  navItems?: DemoNavItem[];
  activeView?: string;
  onSelectView?: (id: string) => void;
  cta?: {
    label: string;
    onClick: () => void;
  };
};

export function DemoNavbar({
  brand,
  navItems,
  activeView,
  onSelectView,
  cta,
}: DemoNavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { lang } = useLang();

  const closeMenu = () => setIsOpen(false);
  const initials =
    brand.initials ??
    brand.name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const handleNavSelect = (id: string) => {
    if (onSelectView) {
      onSelectView(id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    closeMenu();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <Container as="div" className="flex h-16 items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            if (navItems?.length && onSelectView) {
              handleNavSelect(navItems[0].id);
            } else {
              window.scrollTo({ top: 0, behavior: "smooth" });
              closeMenu();
            }
          }}
          className="flex min-w-0 items-center gap-2.5 text-left"
          aria-label={brand.name}
        >
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold text-white shadow-sm"
            style={{ backgroundColor: brand.brandColor }}
            aria-hidden
          >
            {initials}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[15px] font-semibold tracking-tight text-slate-900">
              {brand.name}
            </span>
            <span className="hidden truncate text-xs text-slate-500 sm:block">
              {brand.tagline}
            </span>
          </span>
        </button>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label={lang === "id" ? `Navigasi ${brand.name}` : `${brand.name} navigation`}
        >
          {navItems?.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavSelect(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "min-h-[40px] rounded-lg px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap",
                  isActive
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                )}
                style={
                  isActive
                    ? { backgroundColor: brand.brandColor, color: "#ffffff" }
                    : undefined
                }
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <LanguageToggle />
          {cta && (
            <button
              type="button"
              onClick={() => {
                cta.onClick();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90 whitespace-nowrap"
              style={{ backgroundColor: brand.brandColor }}
            >
              {cta.label}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageToggle />
          <button
            type="button"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-800 transition-colors hover:bg-slate-100"
            aria-expanded={isOpen}
            aria-controls="demo-mobile-nav"
            aria-label={
              isOpen
                ? lang === "id"
                  ? "Tutup menu"
                  : "Close menu"
                : lang === "id"
                  ? "Buka menu"
                  : "Open menu"
            }
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </Container>

      {isOpen && (
        <nav
          id="demo-mobile-nav"
          className="border-t border-slate-200 bg-white lg:hidden"
          aria-label={
            lang === "id" ? `Navigasi mobile ${brand.name}` : `${brand.name} mobile navigation`
          }
        >
          <Container as="div" className="py-4">
            <ul className="flex flex-col gap-1">
              {navItems?.map((item) => {
                const isActive = activeView === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleNavSelect(item.id)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex min-h-[44px] w-full items-center rounded-lg px-3 py-2 text-left text-[15px] font-medium transition-colors",
                        isActive
                          ? "text-white"
                          : "text-slate-700 hover:bg-slate-100",
                      )}
                      style={
                        isActive
                          ? { backgroundColor: brand.brandColor, color: "#ffffff" }
                          : undefined
                      }
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
              {cta && (
                <li className="pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      cta.onClick();
                      closeMenu();
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold text-white"
                    style={{ backgroundColor: brand.brandColor }}
                  >
                    {cta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </button>
                </li>
              )}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  );
}
