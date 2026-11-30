import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, Menu, Volume2, VolumeX, X } from "lucide-react";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ScrollProgressRail } from "@/components/motion/ScrollProgressRail";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { useBlueprintMode, useMotionCapabilities } from "@/lib/motion";
import {
  isSoundEnabled,
  playUiClick,
  playUiHover,
  subscribeSoundEnabled,
  toggleSoundEnabled,
} from "@/lib/sound";
import { buildWhatsAppUrl, getDefaultConsultationMessage } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";

const APP_NAME = import.meta.env.VITE_APP_NAME ?? "AppVibe Studio";

type NavbarProps = {
  theme?: "dark" | "light";
};

export function Navbar({ theme = "light" }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [blueprintOn, toggleBlueprint] = useBlueprintMode();
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());

  const { lang, dict } = useLang();
  const { common } = dict;
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollTo } = useSmoothScroll();
  const { reducedMotion } = useMotionCapabilities();
  const pendingProcessRafRef = useRef<number | null>(null);

  const isDark = theme === "dark";
  const isId = lang === "id";
  const whatsappUrl = buildWhatsAppUrl(getDefaultConsultationMessage(lang));

  const navItems = [
    { label: common.nav.services, to: routes.services(lang) },
    { label: common.nav.portfolio, to: routes.portfolio(lang) },
    { label: common.nav.demo, to: routes.demo(lang) },
    { label: common.nav.industries, to: routes.industries(lang) },
    { label: common.nav.about, to: routes.about(lang) },
    { label: common.nav.blog, to: routes.blog(lang) },
    { label: common.nav.contact, to: routes.contact(lang) },
  ];

  const processHref = `${routes.home(lang)}#proses`;

  const closeMenu = useCallback(() => setIsOpen(false), []);

  const scrollToProses = useCallback(() => {
    const targetEl = document.getElementById("proses");
    if (targetEl) {
      scrollTo(targetEl, { offset: -72, immediate: reducedMotion });
      return true;
    }
    return false;
  }, [scrollTo, reducedMotion]);

  const handleProcessClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    event.preventDefault();
    playUiClick();
    closeMenu();

    if (pendingProcessRafRef.current !== null) {
      window.cancelAnimationFrame(pendingProcessRafRef.current);
      pendingProcessRafRef.current = null;
    }

    if (location.pathname !== routes.home(lang)) {
      navigate(routes.home(lang));
      let attempts = 0;
      const pollForSection = () => {
        attempts += 1;
        if (scrollToProses() || attempts >= 24) {
          pendingProcessRafRef.current = null;
          return;
        }
        pendingProcessRafRef.current = window.requestAnimationFrame(pollForSection);
      };
      pendingProcessRafRef.current = window.requestAnimationFrame(pollForSection);
      return;
    }

    scrollToProses();
  };

  const handleWhatsAppClick = (placement: string) => {
    trackEvent("cta_whatsapp_click", { location: placement });
  };

  const handleToggleGrid = () => {
    toggleBlueprint();
    playUiClick();
  };

  const handleToggleSound = () => {
    const next = toggleSoundEnabled();
    setSoundOn(next);
  };

  useEffect(() => {
    return subscribeSoundEnabled(setSoundOn);
  }, []);

  useEffect(() => {
    closeMenu();
  }, [location.pathname, closeMenu]);

  useEffect(() => {
    return () => {
      if (pendingProcessRafRef.current !== null) {
        window.cancelAnimationFrame(pendingProcessRafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 18;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const getUtilityPillClasses = (active: boolean) =>
    cn(
      "inline-flex min-h-[36px] items-center gap-1.5 rounded-[3px] border px-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] transition-colors duration-200",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1",
      isDark
        ? "focus-visible:ring-mint-rim focus-visible:ring-offset-obsidian"
        : "focus-visible:ring-teal-ink focus-visible:ring-offset-white",
      isDark
        ? active
          ? "border-mint-rim/75 bg-mint-glow/15 text-[#B8DDE4] shadow-[0_0_16px_-6px_rgba(127,179,188,0.5)]"
          : "border-mint-glow/25 bg-white/[0.04] text-[#B6C7D0] hover:border-mint-glow/50 hover:text-[#F6F7F8]"
        : active
          ? "border-petrol bg-petrol text-[#F6F7F8] shadow-sm"
          : "border-av-border bg-av-surface text-av-secondary hover:border-petrol/50 hover:text-av-ink",
    );

  return (
    <header
      data-surface={isDark ? "obsidian" : "light"}
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow,color] duration-300",
        isDark
          ? scrolled
            ? "border-mint-glow/20 bg-obsidian/95 text-[#F6F7F8] shadow-[0_14px_34px_-18px_rgba(0,0,0,0.78)] backdrop-blur-xl"
            : "border-mint-glow/15 bg-obsidian/90 text-[#F6F7F8] backdrop-blur-md"
          : scrolled
            ? "border-av-border bg-av-canvas/95 text-av-ink shadow-[0_8px_24px_-18px_rgba(13,17,22,0.16)] backdrop-blur-md"
            : "border-av-border bg-av-canvas/92 text-av-ink backdrop-blur-sm",
      )}
    >
      <Container as="div" className="flex h-16 items-center justify-between gap-3">
        <Link
          to={routes.home(lang)}
          className={cn(
            "flex shrink-0 items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
            isDark
              ? "focus-visible:ring-mint-rim focus-visible:ring-offset-obsidian"
              : "focus-visible:ring-teal-ink focus-visible:ring-offset-av-canvas",
          )}
          onClick={() => {
            playUiClick();
            closeMenu();
          }}
          aria-label={APP_NAME}
        >
          <img
            src={isDark ? "/logo-dark.webp" : "/logo.webp"}
            alt={APP_NAME}
            width={480}
            height={isDark ? 184 : 156}
            className="h-8 w-auto lg:h-9"
            fetchPriority="high"
          />
        </Link>

        <nav
          className="hidden items-center gap-4 xl:flex 2xl:gap-5"
          aria-label={common.aria.mainNav}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === routes.home(lang)}
              onClick={() => playUiClick()}
              className={({ isActive }) =>
                cn(
                  "group relative inline-flex min-h-[40px] items-center whitespace-nowrap text-sm font-medium transition-colors duration-200",
                  isDark
                    ? isActive
                      ? "text-[#F6F7F8]"
                      : "text-[#B6C7D0] hover:text-[#F6F7F8]"
                    : isActive
                      ? "text-av-ink"
                      : "text-av-secondary hover:text-av-ink",
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-x-0 bottom-1 h-[2px] origin-left rounded-full transition-all duration-300 ease-out motion-reduce:transition-none",
                      isDark
                        ? "bg-mint-glow shadow-[0_0_8px_rgba(147,196,205,0.55)]"
                        : "bg-teal-ink",
                      isActive
                        ? "scale-x-100 opacity-100"
                        : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-65",
                    )}
                  />
                </>
              )}
            </NavLink>
          ))}
          <a
            href={processHref}
            onClick={handleProcessClick}
            className={cn(
              "group relative inline-flex min-h-[40px] items-center whitespace-nowrap text-sm font-medium transition-colors duration-200",
              isDark
                ? "text-[#B6C7D0] hover:text-[#F6F7F8]"
                : "text-av-secondary hover:text-av-ink",
            )}
          >
            <span>{common.nav.process}</span>
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-x-0 bottom-1 h-[2px] origin-left scale-x-0 rounded-full opacity-0 transition-all duration-300 ease-out group-hover:scale-x-100 group-hover:opacity-65 motion-reduce:transition-none",
                isDark ? "bg-mint-glow" : "bg-teal-ink",
              )}
            />
          </a>
        </nav>

        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <button
            type="button"
            aria-pressed={blueprintOn}
            aria-label={
              isId
                ? "Aktifkan grid blueprint arsitektural"
                : "Toggle architectural blueprint grid"
            }
            title={
              isId
                ? "Grid Blueprint & Telemetri Scroll"
                : "Architectural Blueprint Grid & Telemetry"
            }
            onClick={handleToggleGrid}
            onMouseEnter={() => playUiHover()}
            className={getUtilityPillClasses(blueprintOn)}
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-1.5 w-1.5 rounded-full transition-colors",
                blueprintOn
                  ? "bg-mint-glow shadow-[0_0_6px_rgba(127,179,188,0.9)]"
                  : isDark
                    ? "bg-[#B6C7D0]/65"
                    : "bg-av-secondary/60",
              )}
            />
            <span>[GRID]</span>
          </button>

          <button
            type="button"
            aria-pressed={soundOn}
            aria-label={
              isId
                ? "Aktifkan efek suara interaksi UI"
                : "Toggle UI interaction sound effects"
            }
            title={
              isId
                ? "Efek Suara WebAudio (Mute default)"
                : "WebAudio Micro-SFX (Muted by default)"
            }
            onClick={handleToggleSound}
            onMouseEnter={() => playUiHover()}
            className={getUtilityPillClasses(soundOn)}
          >
            {soundOn ? (
              <Volume2
                className={cn(
                  "h-3 w-3 shrink-0",
                  isDark ? "text-mint-glow" : "text-[#B8DDE4]",
                )}
                aria-hidden="true"
              />
            ) : (
              <VolumeX className="h-3 w-3 shrink-0" aria-hidden="true" />
            )}
            <span>[SFX]</span>
          </button>

          <LanguageToggle variant={isDark ? "onDark" : "onLight"} />

          <MagneticButton strength={0.22}>
            <Button
              href={whatsappUrl}
              size="sm"
              surface={isDark ? "dark" : "light"}
              data-cursor="cta"
              onClick={() => handleWhatsAppClick("navbar")}
            >
              {common.cta.consultShort}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Button>
          </MagneticButton>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <LanguageToggle variant={isDark ? "onDark" : "onLight"} />
          <button
            type="button"
            className={cn(
              "flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] transition-colors",
              isDark
                ? "text-[#F6F7F8] hover:bg-white/10"
                : "text-av-ink hover:bg-av-border-soft",
            )}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            aria-label={isOpen ? common.aria.closeMenu : common.aria.openMenu}
            onClick={() => {
              playUiClick();
              setIsOpen((prev) => !prev);
            }}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </Container>

      <ScrollProgressRail
        position="bottom"
        fixed={false}
        className="z-10"
        barClassName={
          isDark
            ? "opacity-90"
            : "from-teal-ink via-petrol to-teal-ink opacity-90 shadow-none"
        }
      />

      {isOpen && (
        <nav
          id="mobile-nav"
          className={cn(
            "mobile-nav-enter border-t xl:hidden",
            isDark
              ? "border-mint-glow/20 bg-obsidian/[0.98] text-[#F6F7F8] backdrop-blur-xl"
              : "border-av-border bg-av-canvas text-av-ink",
          )}
          aria-label={common.aria.mobileNav}
        >
          <Container as="div" className="py-4">
            <ul className="flex flex-col">
              {navItems.map((item, idx) => (
                <li
                  key={item.to}
                  style={
                    reducedMotion
                      ? undefined
                      : { animationDelay: `${idx * 28}ms` }
                  }
                  className={cn(
                    "border-b last:border-0",
                    !reducedMotion && "anim-rise",
                    isDark ? "border-mint-glow/15" : "border-av-border-soft",
                  )}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === routes.home(lang)}
                    className={({ isActive }) =>
                      cn(
                        "flex min-h-[44px] items-center justify-between py-2 text-[15px] font-medium transition-colors",
                        isDark
                          ? isActive
                            ? "text-mint-glow"
                            : "text-[#B6C7D0] hover:text-[#F6F7F8]"
                          : isActive
                            ? "text-av-ink"
                            : "text-av-secondary hover:text-av-ink",
                      )
                    }
                    onClick={() => {
                      playUiClick();
                      closeMenu();
                    }}
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              isDark ? "bg-mint-glow" : "bg-teal-ink",
                            )}
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
              <li
                style={
                  reducedMotion
                    ? undefined
                    : { animationDelay: `${navItems.length * 28}ms` }
                }
                className={cn(
                  "border-b",
                  !reducedMotion && "anim-rise",
                  isDark ? "border-mint-glow/15" : "border-av-border-soft",
                )}
              >
                <a
                  href={processHref}
                  onClick={handleProcessClick}
                  className={cn(
                    "flex min-h-[44px] items-center py-2 text-[15px] font-medium transition-colors",
                    isDark
                      ? "text-[#B6C7D0] hover:text-[#F6F7F8]"
                      : "text-av-secondary hover:text-av-ink",
                  )}
                >
                  {common.nav.process}
                </a>
              </li>

              {/* Mobile Blueprint & Audio Controls (44px accessible hit targets) */}
              <li
                style={
                  reducedMotion
                    ? undefined
                    : { animationDelay: `${(navItems.length + 1) * 28}ms` }
                }
                className={cn("grid grid-cols-2 gap-2.5 pt-4", !reducedMotion && "anim-rise")}
              >
                <button
                  type="button"
                  aria-pressed={blueprintOn}
                  aria-label={
                    isId
                      ? "Aktifkan grid blueprint arsitektural"
                      : "Toggle architectural blueprint grid"
                  }
                  onClick={handleToggleGrid}
                  className={cn(
                    getUtilityPillClasses(blueprintOn),
                    "min-h-[44px] justify-between px-3",
                  )}
                >
                  <span>[GRID]</span>
                  <span className="text-[10px] opacity-90">
                    {blueprintOn ? "ON" : "OFF"}
                  </span>
                </button>

                <button
                  type="button"
                  aria-pressed={soundOn}
                  aria-label={
                    isId
                      ? "Aktifkan efek suara interaksi UI"
                      : "Toggle UI interaction sound effects"
                  }
                  onClick={handleToggleSound}
                  className={cn(
                    getUtilityPillClasses(soundOn),
                    "min-h-[44px] justify-between px-3",
                  )}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {soundOn ? (
                      <Volume2
                        className={cn(
                          "h-3.5 w-3.5",
                          isDark ? "text-mint-glow" : "text-[#B8DDE4]",
                        )}
                        aria-hidden="true"
                      />
                    ) : (
                      <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>[SFX]</span>
                  </span>
                  <span className="text-[10px] opacity-90">
                    {soundOn ? "ON" : "OFF"}
                  </span>
                </button>
              </li>

              <li
                style={
                  reducedMotion
                    ? undefined
                    : { animationDelay: `${(navItems.length + 2) * 28}ms` }
                }
                className={cn("pt-3", !reducedMotion && "anim-rise")}
              >
                <Button
                  href={whatsappUrl}
                  size="lg"
                  surface={isDark ? "dark" : "light"}
                  data-cursor="cta"
                  className="w-full"
                  onClick={() => {
                    playUiClick();
                    handleWhatsAppClick("navbar-mobile");
                    closeMenu();
                  }}
                >
                  {common.cta.consultShort}
                  <ArrowUpRight className="h-5 w-5" aria-hidden />
                </Button>
              </li>
            </ul>
          </Container>
        </nav>
      )}
    </header>
  );
}
