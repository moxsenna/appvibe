import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen, Compass, X } from "lucide-react";
import { DemoNavbar, type DemoNavItem } from "@/components/demos/DemoNavbar";
import { DemoFooter } from "@/components/demos/DemoFooter";
import { DemoMobileStickyCTA } from "@/components/demos/DemoMobileStickyCTA";
import { routes } from "@/lib/routes";
import { useLang } from "@/i18n/use-lang";

type DemoShellProps = {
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
  whatsappUrl: string;
  mobileCtaLabel?: string;
  footerMeta?: {
    address?: string;
    hours?: string;
    phone?: string;
    email?: string;
  };
  /** Demo slug used to wire `view-transition-name` and case study pill link. */
  slug?: string;
  children: ReactNode;
};

export function PortfolioReturnPill({ slug }: { slug?: string }) {
  const { lang } = useLang();
  const [pillCollapsed, setPillCollapsed] = useState(false);

  const pillCopy =
    lang === "id"
      ? {
          portfolio: "Portfolio AppVibe",
          caseStudy: "Studi Kasus",
          collapse: "Tutup panel navigasi",
          expand: "Tampilkan navigasi AppVibe",
        }
      : {
          portfolio: "AppVibe Portfolio",
          caseStudy: "Case Study",
          collapse: "Hide navigation pill",
          expand: "Show AppVibe navigation",
        };

  return (
    <div
      data-appvibe-pill=""
      className="appvibe-return-pill fixed bottom-16 left-3 z-50 md:bottom-4 md:left-4"
    >
      {pillCollapsed ? (
        <button
          type="button"
          onClick={() => setPillCollapsed(false)}
          aria-label={pillCopy.expand}
          title={pillCopy.expand}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-av-dark-border bg-av-ink/90 text-white shadow-lg backdrop-blur-md transition-transform hover:scale-105"
        >
          <Compass className="h-4 w-4" aria-hidden />
        </button>
      ) : (
        <div
          role="navigation"
          aria-label={pillCopy.expand}
          className="inline-flex items-center gap-1 rounded-full border border-av-dark-border bg-av-ink/90 p-1 text-xs font-medium text-white shadow-lg backdrop-blur-md"
        >
          <Link
            to={routes.portfolio(lang)}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 py-1 text-av-dark-body transition-colors hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            {pillCopy.portfolio}
          </Link>
          {slug && (
            <>
              <span className="h-3.5 w-px bg-av-dark-border" aria-hidden />
              <Link
                to={routes.portfolioDetail(lang, slug)}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 py-1 text-av-dark-body transition-colors hover:bg-white/10 hover:text-white"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden />
                {pillCopy.caseStudy}
              </Link>
            </>
          )}
          <button
            type="button"
            onClick={() => setPillCollapsed(true)}
            aria-label={pillCopy.collapse}
            title={pillCopy.collapse}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-av-dark-muted transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}

export function DemoShell({
  brand,
  navItems,
  activeView,
  onSelectView,
  cta,
  whatsappUrl,
  mobileCtaLabel,
  footerMeta,
  slug,
  children,
}: DemoShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <DemoNavbar
        brand={brand}
        navItems={navItems}
        activeView={activeView}
        onSelectView={onSelectView}
        cta={cta}
      />
      <main
        className="flex-1 pb-20 md:pb-0"
        style={slug ? { viewTransitionName: `demo-cover-${slug}` } : undefined}
      >
        {children}
      </main>
      <DemoFooter
        brand={brand}
        navItems={navItems}
        onSelectView={onSelectView}
        footerMeta={footerMeta}
      />
      <DemoMobileStickyCTA
        whatsappUrl={whatsappUrl}
        brandName={brand.name}
        label={mobileCtaLabel ?? cta?.label}
        onAction={cta?.onClick}
        brandColor={brand.brandColor}
      />

      <PortfolioReturnPill slug={slug} />
    </div>
  );
}
