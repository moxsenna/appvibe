import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { KineticText } from "@/components/motion/KineticText";
import { ParallaxFrame } from "@/components/motion/ParallaxFrame";
import { TextScramble } from "@/components/motion/TextScramble";
import { Container } from "@/components/ui/Container";
import { homeTrust } from "@/data/home";
import { pick } from "@/i18n/localized";
import { useLang } from "@/i18n/use-lang";
import { routes } from "@/lib/routes";
import { playUiClick } from "@/lib/sound";

export function StudioTrust() {
  const { lang } = useLang();
  const isId = lang === "id";

  const credentials = isId
    ? [
        { value: "6+ Thn", label: "Pengalaman digital marketing & konversi" },
        { value: "Miliaran Rp", label: "Omzet klien yang telah dibantu tumbuh" },
        { value: "1-on-1", label: "Diskusi langsung bersama founder & developer" },
      ]
    : [
        { value: "6+ Yrs", label: "Digital marketing & conversion experience" },
        { value: "IDR Billions", label: "Client revenue supported across sectors" },
        { value: "1-on-1", label: "Direct collaboration with founder & builder" },
      ];

  const guarantees = isId
    ? [
        "Langsung dengan founder",
        "Source code 100% milik Anda",
        "Garansi bug 30 hari",
      ]
    : [
        "Direct founder collaboration",
        "100% source code ownership",
        "30-day bug warranty",
      ];

  return (
    <section
      className="border-t border-[#1F3F47]/14 bg-white text-[#12161B]"
      aria-labelledby="studio-trust-title"
    >
      <Container className="py-20 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div
              data-surface="obsidian"
              className="relative mx-auto max-w-[380px] rounded-[2px] border border-[#1F3F47]/22 bg-[#0D1116] p-2.5 shadow-[0_32px_72px_-34px_rgba(13,17,22,0.45)] lg:mx-0"
            >
              <span className="arch-bracket arch-bracket--tl text-mint-rim/70" aria-hidden="true" />
              <span className="arch-bracket arch-bracket--tr text-mint-rim/70" aria-hidden="true" />
              <span className="arch-bracket arch-bracket--bl text-mint-rim/70" aria-hidden="true" />
              <span className="arch-bracket arch-bracket--br text-mint-rim/70" aria-hidden="true" />

              <ParallaxFrame intensity={6} scale={1.07} className="aspect-[4/5] w-full rounded-[2px]">
                <img
                  src="/images/about/founder.webp"
                  alt="Bima Putra Sena"
                  width={800}
                  height={1000}
                  fetchPriority="low"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </ParallaxFrame>

              <div className="mt-2.5 flex items-center justify-between border-t border-mint-rim/18 px-1.5 pt-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#94A8B3]">
                <span className="text-mint-glow">BIMA PUTRA SENA</span>
                <span>FOUNDER // ENGINEER</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-teal-ink">
              <TextScramble text={pick(homeTrust.eyebrow, lang)} trigger="inview" />
            </p>
            <h2
              id="studio-trust-title"
              className="mt-2 max-w-[20ch] py-0.5 font-onest text-[clamp(2rem,4vw,3.45rem)] font-bold leading-[1.09] tracking-[-0.035em] text-[#12161B]"
            >
              <KineticText as="span" splitBy="words" triggerStart="top bottom" className="block">
                {pick(homeTrust.title, lang)}
              </KineticText>
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#3A3F45]">
              {pick(homeTrust.body, lang)}
            </p>

            <div className="mt-8 grid border-y border-[#1F3F47]/16 sm:grid-cols-3 sm:divide-x sm:divide-[#1F3F47]/14">
              {credentials.map((item, idx) => (
                <div
                  key={item.value}
                  className="border-t border-[#1F3F47]/12 py-5 first:border-t-0 sm:border-t-0 sm:px-5 sm:first:pl-0 sm:last:pr-0"
                >
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#2F5F68]">
                    0{idx + 1}
                  </span>
                  <p className="mt-1.5 font-onest text-[clamp(1.45rem,2.3vw,1.95rem)] font-bold tracking-tight text-[#12161B]">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#3A3F45]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-b border-[#1F3F47]/12 pb-6 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#12161B]">
              {guarantees.map((badge) => (
                <span key={badge} className="inline-flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#2F5F68]" aria-hidden="true" />
                  {badge}
                </span>
              ))}
            </div>

            <Link
              to={routes.about(lang)}
              data-cursor="view"
              onClick={() => playUiClick()}
              className="mt-7 inline-flex min-h-[44px] items-center gap-2 border-b border-[#12161B] pb-0.5 text-[15px] font-bold text-[#12161B] transition-colors hover:border-[#2F5F68] hover:text-[#2F5F68]"
            >
              {pick(homeTrust.link, lang)}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
