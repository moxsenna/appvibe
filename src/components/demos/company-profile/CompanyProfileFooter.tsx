import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { brand } from "@/data/demos/company-profile/brand";
import { useLang } from "@/i18n/use-lang";
import type { CompanyNavItem } from "@/components/demos/company-profile/CompanyProfileHeader";

type CompanyProfileFooterProps = {
  navItems: CompanyNavItem[];
  onSelectView: (id: string) => void;
  whatsappUrl: string;
};

/**
 * Authoritative dark-slate editorial footer for Pratama Karya Konsultan.
 */
export function CompanyProfileFooter({
  navItems,
  onSelectView,
  whatsappUrl,
}: CompanyProfileFooterProps) {
  const { lang } = useLang();
  const year = new Date().getFullYear();

  const handleNav = (id: string) => {
    onSelectView(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-800 bg-[#0F172A] text-slate-300">
      <Container as="div" className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center border border-slate-600 bg-slate-900 font-mono text-[11px] font-medium tracking-wider text-white"
                aria-hidden
              >
                PK
              </span>
              <span className="font-sans text-sm font-semibold tracking-[0.12em] text-white">
                PRATAMA KARYA KONSULTAN
              </span>
            </div>

            <p className="mt-4 max-w-md font-display text-lg leading-snug text-slate-100">
              {brand.tagline[lang]}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
              {brand.oneLiner[lang]}
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 border-b border-emerald-400/50 pb-0.5 text-sm font-medium text-emerald-300 transition-colors hover:border-emerald-300 hover:text-white"
            >
              {lang === "id"
                ? "Hubungi Meja Partner via WhatsApp"
                : "Contact Partner Desk via WhatsApp"}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>

          <div className="md:col-span-3">
            <p className="border-b border-slate-800 pb-2 text-xs font-semibold text-white">
              {lang === "id" ? "Struktur Halaman" : "Practice Index"}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className="text-left text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="border-b border-slate-800 pb-2 text-xs font-semibold text-white">
              {lang === "id" ? "Kantor & Korespondensi" : "Offices & Correspondence"}
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs text-slate-400">
                  {lang === "id" ? "Kantor Jakarta" : "Jakarta Office"}
                </dt>
                <dd className="mt-0.5 text-slate-200">{brand.officeAddress[lang]}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">
                  {lang === "id" ? "Operasional" : "Hours"}
                </dt>
                <dd className="mt-0.5 font-mono text-xs text-slate-300">
                  {brand.officeHours[lang]}
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-1">
                <div>
                  <dt className="text-xs text-slate-400">
                    {lang === "id" ? "Telepon" : "Telephone"}
                  </dt>
                  <dd className="mt-0.5 font-mono text-xs text-slate-200">
                    {brand.phone[lang]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-400">Email</dt>
                  <dd className="mt-0.5 font-mono text-xs text-slate-200">
                    {brand.email[lang]}
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {brand.name[lang]}.{" "}
            {lang === "id"
              ? "Seluruh hak cipta dilindungi."
              : "All rights reserved."}
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            Jakarta · Bandung · Advisory Practice
          </p>
        </div>
      </Container>
    </footer>
  );
}
