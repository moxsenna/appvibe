import { useLayoutEffect, useRef } from "react";
import { Container } from "@/components/ui/Container";
import { KineticText } from "@/components/motion/KineticText";
import { ParallaxFrame } from "@/components/motion/ParallaxFrame";
import { Reveal } from "@/components/ui/Reveal";
import { portfolioItems } from "@/data/portfolio";
import { useLang } from "@/i18n/use-lang";
import {
  ensureMotionPlugins,
  gsap,
  STUDIO_EASE,
  useMotionCapabilities,
} from "@/lib/motion";

const paragraphsByLang = {
  id: [
    "AppVibe Studio lahir dari pengamatan yang sama: banyak bisnis yang sebenarnya punya layanan bagus, tapi tidak punya 'wajah digital' yang rapi. Calon pelanggan sering menilai dari kesan pertama di website — kalau tidak ada, atau tidak meyakinkan, mereka pindah ke kompetitor.",
    "Kami melihat banyak bisnis masih mengandalkan Instagram, PDF proposal, dan broadcast WhatsApp untuk menjelaskan layanan mereka. Tim sales menjelaskan hal yang sama berulang-ulang. Portfolio tidak tertata. Tidak ada satu link resmi yang bisa dishare ke calon pelanggan atau partner.",
    "Pendekatan AppVibe bukan soal membuat website yang 'keren' — tapi membuat website yang menyelesaikan masalah bisnis nyata. Setiap project dimulai dari diskusi tentang masalah, target customer, dan tujuan yang ingin dicapai — baru bicara soal desain dan teknologi.",
    "Kami juga percaya pada pendekatan bertahap. Tidak semua bisnis butuh website lengkap di hari pertama. Landing page sederhana untuk campaign mungkin cukup di tahap awal. Website company profile menyusul. Dashboard dan automation di tahap berikutnya. Yang penting: fondasi yang rapi agar setiap tahap berikutnya lebih mudah.",
    "Kualitas bukan tentang teknologi terbaru, tapi tentang apakah hasilnya benar-benar dipakai. Kami lebih bangga pada website yang konsisten dipakai untuk menerima inquiry dan menutup deal, daripada website yang terlihat bagus tapi tidak menghasilkan apa-apa.",
  ],
  en: [
    "AppVibe Studio started from a recurring pattern: many businesses deliver genuinely strong work yet lack a structured digital presence. Prospects judge from the first link they open — if it looks messy or missing, they move on.",
    "Too many teams still rely solely on Instagram feeds, static PDF proposals, and manual WhatsApp chats to explain their services. Sales teams repeat the same explanations daily without one official hub to share.",
    "Our approach is never about building websites just to look flashy — it is about solving concrete operational and conversion problems. Every project starts with the business workflow, target customers, and clear goals before selecting tools.",
    "We believe in incremental delivery. Not every business needs a massive platform on day one. A focused campaign landing page can validate demand, a company profile follows, and dashboards or automation layer on cleanly when needed.",
    "Quality is measured by adoption and inquiries, not hype. We care far more about systems your team relies on every day to receive qualified leads and close deals.",
  ],
} as const;

type StatSpec = {
  target: number;
  prefix: string;
  suffix: { id: string; en: string };
  label: { id: string; en: string };
};

const STATS: StatSpec[] = [
  {
    target: 6,
    prefix: "",
    suffix: { id: "+ tahun", en: "+ yrs" },
    label: {
      id: "Pengalaman digital marketing & revenue growth",
      en: "Years in digital marketing & revenue growth",
    },
  },
  {
    target: portfolioItems.length,
    prefix: "",
    suffix: { id: " karya", en: " builds" },
    label: {
      id: "Demo interaktif, ERP, studi kasus & konsep",
      en: "Interactive demos, ERP, case studies & concepts",
    },
  },
  {
    target: 24,
    prefix: "≤ ",
    suffix: { id: " jam", en: " hrs" },
    label: {
      id: "Respons WhatsApp di hari kerja",
      en: "Weekday WhatsApp response SLA",
    },
  },
  {
    target: 100,
    prefix: "",
    suffix: { id: "%", en: "%" },
    label: {
      id: "Hak milik penuh source code untuk klien",
      en: "Full source code ownership for clients",
    },
  },
];

export function AboutStory() {
  const { lang } = useLang();
  const statsRef = useRef<HTMLDivElement>(null);
  const { canAnimate } = useMotionCapabilities();

  useLayoutEffect(() => {
    const statsEl = statsRef.current;
    if (!statsEl || !canAnimate) return;

    ensureMotionPlugins();
    const counters = statsEl.querySelectorAll<HTMLElement>("[data-counter]");
    if (counters.length === 0) return;

    const ctx = gsap.context(() => {
      counters.forEach((el) => {
        const target = Number(el.dataset.target ?? 0);
        const prefix = el.dataset.prefix ?? "";
        const suffix = el.dataset.suffix ?? "";
        const state = { value: 0 };

        gsap.to(state, {
          value: target,
          duration: 1.15,
          ease: STUDIO_EASE,
          scrollTrigger: {
            trigger: statsEl,
            start: "top 86%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(state.value)}${suffix}`;
          },
          onComplete: () => {
            el.textContent = `${prefix}${target}${suffix}`;
          },
        });
      });
    }, statsRef);

    return () => {
      ctx.revert();
    };
  }, [canAnimate, lang]);

  return (
    <section
      id="story"
      className="scroll-mt-20 border-t border-av-border bg-av-surface"
    >
      <div
        data-surface="obsidian"
        className="border-b border-mint-rim/15 bg-petrol-deep py-10 text-[#F6F7F8]"
      >
        <Container>
          <div
            ref={statsRef}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {STATS.map((stat) => (
              <div
                key={stat.label.en}
                className="rounded-xl border border-mint-rim/20 bg-obsidian/80 p-5"
              >
                <p
                  data-counter=""
                  data-target={stat.target}
                  data-prefix={stat.prefix}
                  data-suffix={stat.suffix[lang]}
                  className="font-onest text-3xl font-bold tracking-tight text-mint-glow tabular-nums"
                >
                  {`${stat.prefix}${stat.target}${stat.suffix[lang]}`}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#CBD5DC]">
                  {stat.label[lang]}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </div>

      <Container className="py-14 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="av-eyebrow text-teal-ink">
            {lang === "id" ? "Pendekatan Kami" : "Our Story"}
          </p>
          <KineticText
            as="h2"
            className="mt-3 font-onest text-display-md font-bold tracking-tight text-av-ink"
          >
            {lang === "id" ? "Kenapa AppVibe Studio" : "Why AppVibe Studio"}
          </KineticText>

          <figure className="mt-8 overflow-hidden rounded-xl border border-av-border bg-av-canvas shadow-card">
            <ParallaxFrame
              intensity={6}
              scale={1.08}
              className="aspect-[16/9] w-full bg-obsidian"
            >
              <img
                src="/images/about/studio.webp"
                alt={
                  lang === "id"
                    ? "AppVibe Studio — perancangan antarmuka dan alur inquiry digital"
                    : "AppVibe Studio — interface design and digital inquiry workflows"
                }
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </ParallaxFrame>
            <figcaption className="border-t border-av-border-soft px-5 py-3.5 text-xs leading-relaxed text-av-secondary">
              {lang === "id"
                ? "AppVibe Studio — berfokus pada perancangan antarmuka, arsitektur web yang mengarah ke aksi, dan alur inquiry digital yang terpadu."
                : "AppVibe Studio — focused on interface craftsmanship, conversion-clear web architecture, and unified digital inquiry workflows."}
            </figcaption>
          </figure>

          <Reveal delay={80}>
            <div className="mt-10 grid gap-6 text-[15px] leading-relaxed text-av-text sm:text-base">
              {paragraphsByLang[lang].map((p, idx) => (
                <p key={idx} className="max-w-[66ch]">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
