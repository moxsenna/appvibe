import { ArrowUpRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, getDefaultConsultationMessage } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";

export function MobileStickyCTA() {
  const { lang, dict } = useLang();
  const whatsappUrl = buildWhatsAppUrl(getDefaultConsultationMessage(lang));

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-4 pb-[env(safe-area-inset-bottom)] md:hidden"
      role="region"
      aria-label={dict.common.mobileSticky.label}
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="anim-rise ad-5 pointer-events-auto inline-flex min-h-[44px] max-w-[290px] items-center justify-center gap-2.5 rounded-full border border-mint-glow/30 bg-obsidian/95 px-5 py-2.5 text-xs font-semibold text-[#F1F9F7] shadow-[0_14px_30px_-10px_rgba(6,17,19,0.88),0_0_0_1px_rgba(186,246,232,0.12)] backdrop-blur-lg transition-all duration-200 hover:border-mint-glow/60 active:scale-[0.98]"
        onClick={() =>
          trackEvent("cta_whatsapp_click", { location: "mobile_sticky" })
        }
      >
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-mint-rim shadow-[0_0_8px_rgba(94,234,212,0.9)]"
        />
        <MessageCircle className="h-4 w-4 shrink-0 text-mint-glow" aria-hidden />
        <span>{dict.common.cta.chatNow}</span>
        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-mint-glow/85" aria-hidden />
      </a>
    </div>
  );
}
