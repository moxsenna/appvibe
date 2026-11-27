import { useEffect } from "react";
import { CheckCircle2, Clock, MessageCircle, X } from "lucide-react";
import type { ClinicService } from "@/data/demos/clinic";
import { klinikCopy } from "@/data/demos/klinik";
import {
  clinicCategoryLabels,
  clinicServicePricing,
} from "@/data/demos/klinik/extended";
import { SERIF_STYLE } from "@/components/demos/klinik/klinikTheme";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";

type KlinikServiceDetailModalProps = {
  service: ClinicService | null;
  onClose: () => void;
  onBookService?: (serviceId: string) => void;
};

export function KlinikServiceDetailModal({
  service,
  onClose,
  onBookService,
}: KlinikServiceDetailModalProps) {
  const { lang } = useLang();
  const copy = klinikCopy.serviceModal;

  useEffect(() => {
    if (!service) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [service, onClose]);

  if (!service) return null;

  const serviceName = pick(service.name, lang);
  const meta = clinicServicePricing[service.id];
  const whatsappUrl = buildWhatsAppUrl(
    pick(copy.waTemplate, lang).replace("{service}", serviceName),
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
    >
      <div
        className="absolute inset-0 bg-[#1F2421]/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />
      <div className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-t-3xl border border-[#E4DDD2] bg-[#FBF8F3] shadow-2xl sm:rounded-3xl">
        {meta?.image && (
          <div className="relative h-44 w-full overflow-hidden bg-[#E6EFE9]">
            <img
              src={meta.image}
              alt={serviceName}
              className="h-full w-full object-cover"
            />
          </div>
        )}
        <button
          type="button"
          onClick={onClose}
          aria-label={pick(copy.closeAria, lang)}
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#E4DDD2] bg-white/95 text-[#1F2421] shadow-md transition-colors hover:bg-white"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>

        <div className="p-6 sm:p-8">
          {meta && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-[#E6EFE9] px-3 py-1 text-xs font-medium text-[#1F2421]">
                {pick(clinicCategoryLabels[meta.category], lang)}
              </span>
              <span className="text-sm font-semibold tabular-nums text-[#9B2C3B]">
                {pick(meta.priceLabel, lang)}
              </span>
            </div>
          )}

          <h3
            id="service-modal-title"
            style={SERIF_STYLE}
            className="mt-3 text-3xl font-medium leading-tight text-[#1F2421]"
          >
            {serviceName}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#465049] sm:text-base">
            {pick(service.description, lang)}
          </p>

          <div className="mt-5 rounded-xl border border-[#E4DDD2] bg-white p-4">
            <p className="text-xs font-medium text-[#5B645E]">
              {pick(copy.durationLabel, lang)}
            </p>
            <p className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-[#1F2421]">
              <Clock className="h-4 w-4 text-[#9B2C3B]" aria-hidden />
              {pick(service.duration, lang)}
            </p>
          </div>

          <div className="mt-5">
            <p className="text-xs font-medium text-[#5B645E]">
              {pick(copy.suitableLabel, lang)}
            </p>
            <p className="mt-1.5 flex items-start gap-2 text-sm leading-relaxed text-[#465049]">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#9B2C3B]"
                aria-hidden
              />
              {pick(service.suitableFor, lang)}
            </p>
          </div>

          <div className="mt-5 rounded-xl border border-[#E4DDD2] bg-[#E6EFE9]/75 p-4">
            <p className="text-xs font-semibold text-[#1F2421]">
              {pick(copy.noteLabel, lang)}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[#465049]">
              {pick(service.note, lang)}
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-end">
            {onBookService && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookService(service.id);
                }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#D5CCC0] bg-white px-5 py-2.5 text-sm font-semibold text-[#1F2421] transition-colors hover:border-[#9B2C3B] hover:text-[#9B2C3B]"
              >
                {lang === "id" ? "Pilih Slot Online" : "Reserve Online Slot"}
              </button>
            )}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("cta_whatsapp_click", {
                  location: "klinik_service_modal",
                  service: service.id,
                })
              }
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#9B2C3B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#822330]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              {pick(service.cta, lang)}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
