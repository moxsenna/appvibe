import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { CLINIC_SERVICES, type ClinicService } from "@/data/demos/clinic";
import { featuredServices } from "@/data/demos/klinik/layananTerlaris";
import { klinikCopy } from "@/data/demos/klinik";
import {
  clinicCategoryLabels,
  clinicServicePricing,
} from "@/data/demos/klinik/extended";
import { SERIF_STYLE } from "@/components/demos/klinik/klinikTheme";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";
import type { Lang } from "@/i18n/types";

type KlinikServicesProps = {
  onSelect: (service: ClinicService) => void;
  onViewCatalog?: () => void;
};

const serviceImages: Record<string, string> = {
  "konsultasi-kulit": "/images/demo/klinik-service-facial.webp",
  facial: "/images/demo/natura-skin-clinic-product.webp",
  konseling: "/images/demo/klinik-service-wellness.webp",
  dental: "/images/demo/klinik-service-dental.webp",
};

export function KlinikServices({
  onSelect,
  onViewCatalog,
}: KlinikServicesProps) {
  const { lang } = useLang();
  const section = klinikCopy.services;

  return (
    <section id="layanan" className="bg-[#FBF8F3] py-16 sm:py-20">
      <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2
              style={SERIF_STYLE}
              className="text-balance text-[clamp(2rem,3.3vw,3rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#1F2421]"
            >
              {pick(section.title, lang)}
            </h2>
            <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-[#465049] sm:text-base">
              {pick(section.subtitle, lang)}
            </p>
          </div>
          {onViewCatalog && (
            <button
              type="button"
              onClick={onViewCatalog}
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#D5CCC0] bg-white px-4 py-2 text-xs font-semibold text-[#1F2421] transition-colors hover:border-[#9B2C3B] hover:text-[#9B2C3B] sm:self-auto"
            >
              {lang === "id" ? "Buka Katalog & Tarif" : "Open Full Fee Schedule"}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </button>
          )}
        </div>

        {featuredServices.length > 0 && (
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {featuredServices.map((s) => (
              <FeaturedServiceCard
                key={s.id}
                service={s}
                lang={lang}
                badgeLabel={pick(section.featuredBadge, lang)}
                onClick={() => onSelect(s)}
              />
            ))}
          </div>
        )}

        <div className="mt-12 rounded-2xl border border-[#E4DDD2] bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E4DDD2] pb-4">
            <h3
              style={SERIF_STYLE}
              className="text-2xl font-medium text-[#1F2421]"
            >
              {pick(section.allLabel, lang)}
            </h3>
            <span className="text-xs text-[#5B645E]">
              {lang === "id"
                ? "Klik layanan untuk membaca catatan konsultasi"
                : "Select any treatment for consultation notes"}
            </span>
          </div>

          <div className="divide-y divide-[#ECE6DC] md:grid md:grid-cols-2 md:gap-x-10 md:divide-y-0">
            {CLINIC_SERVICES.map((service) => {
              const meta = clinicServicePricing[service.id];
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onSelect(service)}
                  className="group flex w-full items-start justify-between gap-4 border-b border-[#ECE6DC] py-4 text-left transition-colors hover:bg-[#FBF8F3]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2C3B]"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[15px] font-semibold text-[#1F2421] group-hover:text-[#9B2C3B]">
                        {pick(service.name, lang)}
                      </span>
                      <span className="text-xs text-[#5B645E]">
                        · {pick(service.duration, lang)}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-1 text-xs leading-relaxed text-[#465049]">
                      {pick(service.description, lang)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 text-right">
                    {meta && (
                      <span className="text-xs font-semibold tabular-nums text-[#9B2C3B]">
                        {pick(meta.priceLabel, lang)}
                      </span>
                    )}
                    <ArrowUpRight
                      className="h-4 w-4 text-[#5B645E] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#9B2C3B]"
                      aria-hidden
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedServiceCard({
  service,
  lang,
  badgeLabel,
  onClick,
}: {
  service: ClinicService;
  lang: Lang;
  badgeLabel: string;
  onClick: () => void;
}) {
  const meta = clinicServicePricing[service.id];
  const img = serviceImages[service.id] ?? meta?.image;

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4DDD2] bg-white text-left transition-all hover:border-[#9B2C3B]/60 hover:shadow-[0_18px_40px_-20px_rgba(31,36,33,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2C3B]"
    >
      {img && (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E6EFE9]">
          <img
            src={img}
            alt={pick(service.name, lang)}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#E6EFE9] px-2.5 py-0.5 text-[11px] font-medium text-[#1F2421]">
            {meta ? pick(clinicCategoryLabels[meta.category], lang) : badgeLabel}
          </span>
          {meta && (
            <span className="text-xs font-semibold tabular-nums text-[#9B2C3B]">
              {pick(meta.priceLabel, lang)}
            </span>
          )}
        </div>
        <h3
          style={SERIF_STYLE}
          className="mt-3 text-xl font-semibold leading-snug text-[#1F2421] group-hover:text-[#9B2C3B]"
        >
          {pick(service.name, lang)}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#465049]">
          {pick(service.description, lang)}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-[#ECE6DC] pt-3 text-xs text-[#5B645E]">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#9B2C3B]" aria-hidden />
            {pick(service.duration, lang)}
          </span>
          <span className="font-semibold text-[#9B2C3B]">
            {pick(klinikCopy.services.detailLink, lang)} →
          </span>
        </div>
      </div>
    </button>
  );
}
