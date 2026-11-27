import { useEffect, useState } from "react";
import { ArrowRight, Calendar, ChevronRight, Clock, X } from "lucide-react";
import {
  executiveInsights,
  partnerProfiles,
  type ExecutiveInsight,
} from "@/data/demos/company-profile/teamAndInsights";
import { Container } from "@/components/ui/Container";
import { useLang } from "@/i18n/use-lang";

export function CompanyProfileTeamView({
  onBookPartner,
}: {
  onBookPartner: (partnerName: string) => void;
}) {
  const { lang } = useLang();
  const t =
    lang === "id"
      ? {
          title:
            "Pendampingan langsung oleh praktisi yang memahami realita operasional bisnis Indonesia",
          subtitle:
            "Setiap proyek dipimpin langsung oleh Partner — bukan dilepas ke analis junior setelah kontrak ditandatangani.",
          cta: "Konsultasi dengan Partner Ini",
        }
      : {
          title:
            "Hands-on guidance from practitioners who know Indonesian business operations",
          subtitle:
            "Every engagement is led directly by a Partner — never handed off to junior analysts after signing.",
          cta: "Book Session with Partner",
        };

  return (
    <section className="section-padding border-b border-[#E2E0D8] bg-white">
      <Container>
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-normal leading-tight tracking-[-0.02em] text-[#111315] sm:text-3xl lg:text-[2.125rem] [text-wrap:balance]">
            {t.title}
          </h2>
          <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-[#2F343A] sm:text-base">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {partnerProfiles.map((partner) => (
            <article
              key={partner.id}
              className="flex flex-col justify-between border border-[#E2E0D8] border-t-2 border-t-[#111315] bg-[#FAF9F6] p-6 sm:p-8"
            >
              <div>
                <div className="flex items-start gap-4">
                  <span
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[2px] font-mono text-base font-medium text-white"
                    style={{ backgroundColor: partner.color }}
                    aria-hidden
                  >
                    {partner.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-xl font-normal text-[#111315]">
                      {partner.name}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#065F46]">
                      {partner.role[lang]}
                    </p>
                    <p className="mt-1 font-mono text-xs text-[#575D66]">
                      {partner.experience[lang]}
                    </p>
                  </div>
                </div>

                <p className="mt-5 border-y border-[#E2E0D8] bg-white px-3.5 py-2.5 font-mono text-xs text-[#2F343A]">
                  {partner.credentials[lang]}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#2F343A]">
                  {partner.bio[lang]}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {partner.specialty[lang].map((item) => (
                    <li
                      key={item}
                      className="rounded-[2px] border border-[#D6D3C9] bg-white px-2.5 py-1 text-xs font-medium text-[#2F343A]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#E2E0D8] pt-5">
                <button
                  type="button"
                  onClick={() => onBookPartner(partner.name)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-[2px] border border-[#111315] bg-white px-4 py-2 text-sm font-semibold text-[#111315] transition-colors hover:bg-[#111315] hover:text-white"
                >
                  {t.cta}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </button>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function CompanyProfileInsightsView({
  onRequestConsult,
}: {
  onRequestConsult: () => void;
}) {
  const { lang } = useLang();
  const [activeArticle, setActiveArticle] = useState<ExecutiveInsight | null>(
    null,
  );

  useEffect(() => {
    if (!activeArticle) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveArticle(null);
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [activeArticle]);

  const t =
    lang === "id"
      ? {
          title: "Catatan lapangan tentang SOP, audit operasional & kontrol KPI",
          subtitle:
            "Ringkasan praktik berbasis pola masalah nyata yang sering kami temukan saat mendampingi perusahaan lokal.",
          readMore: "Baca Playbook Lengkap",
          takeaways: "Poin Kunci",
          close: "Tutup Artikel",
          discuss: "Diskusikan Topik Ini",
        }
      : {
          title: "Field notes on SOPs, operations audits & KPI control",
          subtitle:
            "Practical advisory notes distilled from recurring operational bottlenecks we solve for growing businesses.",
          readMore: "Read Full Playbook",
          takeaways: "Key Takeaways",
          close: "Close Article",
          discuss: "Discuss This Topic",
        };

  return (
    <section className="section-padding border-b border-[#E2E0D8] bg-[#F5F4F0]">
      <Container>
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-normal leading-tight tracking-[-0.02em] text-[#111315] sm:text-3xl lg:text-[2.125rem] [text-wrap:balance]">
            {t.title}
          </h2>
          <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-[#2F343A] sm:text-base">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {executiveInsights.map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between border border-[#D6D3C9] bg-white p-6 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E0D8] pb-3 text-xs">
                  <span className="font-semibold text-[#065F46]">
                    {article.category[lang]}
                  </span>
                  <span className="inline-flex items-center gap-3 font-mono tabular-nums text-[#575D66]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" aria-hidden />
                      {article.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden />
                      {article.readTime[lang]}
                    </span>
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-normal leading-snug text-[#111315] sm:text-2xl">
                  {article.title[lang]}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#2F343A]">
                  {article.excerpt[lang]}
                </p>
              </div>

              <div className="mt-6 border-t border-[#E2E0D8] pt-4">
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#065F46] transition-colors hover:text-[#111315]"
                >
                  {t.readMore}
                  <ChevronRight className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </article>
          ))}
        </div>

        {activeArticle && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111315]/70 p-4 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cp-article-title"
          >
            <div className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-[#111315] bg-white p-6 shadow-2xl sm:p-8">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label={t.close}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#D6D3C9] bg-white text-[#111315] hover:bg-[#F5F4F0]"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>

              <p className="text-xs font-semibold text-[#065F46]">
                {activeArticle.category[lang]}
              </p>
              <h3
                id="cp-article-title"
                className="mt-2 pr-12 font-display text-2xl font-normal leading-snug text-[#111315] sm:text-3xl"
              >
                {activeArticle.title[lang]}
              </h3>
              <p className="mt-2 font-mono text-xs tabular-nums text-[#575D66]">
                {activeArticle.date} · {activeArticle.readTime[lang]}
              </p>

              <div className="mt-6 border border-[#E2E0D8] bg-[#F5F4F0] p-5">
                <p className="text-xs font-semibold text-[#065F46]">
                  {t.takeaways}
                </p>
                <ul className="mt-2.5 space-y-2 text-sm text-[#111315]">
                  {activeArticle.takeaways[lang].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#065F46]"
                        aria-hidden
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#2F343A] sm:text-base">
                {activeArticle.body[lang].map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-[#E2E0D8] pt-5">
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-[2px] border border-[#111315] bg-white px-5 py-2 text-sm font-semibold text-[#111315] hover:bg-[#F5F4F0]"
                >
                  {t.close}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveArticle(null);
                    onRequestConsult();
                  }}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-[2px] bg-[#065F46] px-5 py-2 text-sm font-semibold text-white hover:bg-[#044E3A]"
                >
                  {t.discuss}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
