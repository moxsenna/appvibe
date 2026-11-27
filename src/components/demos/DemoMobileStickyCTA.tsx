import { ArrowRight, MessageCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";

type DemoMobileStickyCTAProps = {
  whatsappUrl: string;
  brandName: string;
  label?: string;
  onAction?: () => void;
  brandColor?: string;
};

export function DemoMobileStickyCTA({
  whatsappUrl,
  brandName,
  label,
  onAction,
  brandColor,
}: DemoMobileStickyCTAProps) {
  const { lang } = useLang();
  const buttonLabel =
    label ?? (lang === "id" ? "Hubungi Kami" : "Contact Us");

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-4 md:hidden"
      role="region"
      aria-label={`${buttonLabel} — ${brandName}`}
    >
      {onAction ? (
        <button
          type="button"
          onClick={() => {
            onAction();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          style={brandColor ? { backgroundColor: brandColor } : undefined}
          className="pointer-events-auto inline-flex min-h-[44px] max-w-[280px] items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          {buttonLabel}
          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
        </button>
      ) : (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={brandColor ? { backgroundColor: brandColor } : undefined}
          className="pointer-events-auto inline-flex min-h-[44px] max-w-[280px] items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
          onClick={() =>
            trackEvent("cta_whatsapp_click", {
              location: "demo_mobile_sticky",
              brand: brandName,
            })
          }
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
          {buttonLabel}
        </a>
      )}
    </div>
  );
}
