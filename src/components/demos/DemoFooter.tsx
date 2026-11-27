import { Container } from "@/components/ui/Container";
import type { DemoNavItem } from "@/components/demos/DemoNavbar";
import { useLang } from "@/i18n/use-lang";

type DemoFooterProps = {
  brand: {
    name: string;
    tagline: string;
    brandColor: string;
    accentColor: string;
    initials?: string;
  };
  navItems?: DemoNavItem[];
  onSelectView?: (id: string) => void;
  footerMeta?: {
    address?: string;
    hours?: string;
    phone?: string;
    email?: string;
  };
};

export function DemoFooter({
  brand,
  navItems,
  onSelectView,
  footerMeta,
}: DemoFooterProps) {
  const year = new Date().getFullYear();
  const initial =
    brand.initials ??
    brand.name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase();
  const { lang } = useLang();

  return (
    <footer className="bg-slate-950 text-slate-300">
      <Container as="div" className="py-12">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-lg font-mono text-xs font-semibold text-white"
                style={{ backgroundColor: brand.brandColor }}
                aria-hidden
              >
                {initial}
              </span>
              <p className="text-base font-semibold tracking-tight text-white">
                {brand.name}
              </p>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
              {brand.tagline}
            </p>
          </div>

          {navItems && navItems.length > 0 && (
            <div className="md:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                {lang === "id" ? "Navigasi" : "Navigation"}
              </p>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectView?.(item.id);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="text-left text-slate-300 transition-colors hover:text-white"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {footerMeta && (
            <div className="md:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                {lang === "id" ? "Kontak & Jam Layanan" : "Contact & Hours"}
              </p>
              <div className="mt-3 space-y-1.5 text-sm text-slate-300">
                {footerMeta.address && <p>{footerMeta.address}</p>}
                {footerMeta.hours && (
                  <p className="text-slate-400">{footerMeta.hours}</p>
                )}
                {footerMeta.phone && <p>{footerMeta.phone}</p>}
                {footerMeta.email && (
                  <p className="text-slate-400">{footerMeta.email}</p>
                )}
              </div>
            </div>
          )}
        </div>

        <p className="mt-10 border-t border-slate-800 pt-6 text-xs text-slate-400">
          © {year} {brand.name}.{" "}
          {lang === "id"
            ? "Seluruh hak cipta dilindungi."
            : "All rights reserved."}
        </p>
      </Container>
    </footer>
  );
}
