import {
  Car,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { klinik, klinikCopy } from "@/data/demos/klinik";
import { SERIF_STYLE } from "@/components/demos/klinik/klinikTheme";
import { buildWhatsAppUrl, getWhatsAppDisplayNumber } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";

export function KlinikContact() {
  const { lang } = useLang();
  const section = klinikCopy.contact;
  const whatsappUrl = buildWhatsAppUrl(pick(klinik.whatsappPrefill, lang));
  const waDisplay = getWhatsAppDisplayNumber() || pick(klinik.phone, lang);
  const rawPhoneDigits = pick(klinik.phone, lang).replace(/[^0-9]/g, "");
  const telHref = `tel:${
    rawPhoneDigits.startsWith("0")
      ? `+62${rawPhoneDigits.slice(1)}`
      : `+${rawPhoneDigits}`
  }`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${pick(klinik.name, lang)} ${pick(klinik.address, lang)}`,
  )}`;

  return (
    <section className="border-t border-[#E4DDD2] bg-[#FBF8F3] py-14 sm:py-20">
      <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E4DDD2] bg-white p-6 sm:p-8">
            <h2
              style={SERIF_STYLE}
              className="text-balance text-[clamp(1.8rem,2.8vw,2.5rem)] font-medium leading-[1.1] text-[#1F2421]"
            >
              {pick(section.title, lang)}
            </h2>

            <div className="mt-6 space-y-4">
              <ContactRow
                icon={MapPin}
                title={pick(section.addressTitle, lang)}
                body={pick(klinik.address, lang)}
              />
              <ContactRow
                icon={MessageCircle}
                title={pick(section.whatsappTitle, lang)}
                body={waDisplay}
                href={whatsappUrl}
              />
              <ContactRow
                icon={Mail}
                title={pick(section.emailTitle, lang)}
                body={pick(klinik.email, lang)}
              />
              <ContactRow
                icon={Clock}
                title={pick(section.hoursTitle, lang)}
                body={pick(klinik.adminHours, lang)}
              />
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("cta_whatsapp_click", {
                    location: "klinik_contact_primary",
                  })
                }
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#9B2C3B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#822330]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                {pick(section.chatCta, lang)}
              </a>
              <a
                href={telHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#D5CCC0] bg-white px-5 py-2.5 text-sm font-semibold text-[#1F2421] transition-colors hover:border-[#9B2C3B] hover:text-[#9B2C3B]"
              >
                <Phone className="h-4 w-4 text-[#9B2C3B]" aria-hidden />
                {pick(section.phoneCta, lang)} ({pick(klinik.phone, lang)})
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#E4DDD2] bg-white p-6 sm:p-8">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3
                    style={SERIF_STYLE}
                    className="text-2xl font-semibold text-[#1F2421]"
                  >
                    {pick(section.locationCardTitle, lang)}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#9B2C3B]">
                    {pick(klinik.name, lang)}
                  </p>
                  <p className="mt-1 text-sm text-[#465049]">
                    {pick(klinik.address, lang)}
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E6EFE9] text-[#9B2C3B]">
                  <MapPin className="h-5 w-5" aria-hidden />
                </span>
              </div>

              <div className="mt-6 space-y-3 border-t border-[#ECE6DC] pt-5 text-sm text-[#465049]">
                <p className="flex items-start gap-2.5">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9B2C3B]"
                    aria-hidden
                  />
                  <span>{pick(section.locationCardHours, lang)}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Car
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9B2C3B]"
                    aria-hidden
                  />
                  <span>{pick(section.locationParking, lang)}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Navigation
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9B2C3B]"
                    aria-hidden
                  />
                  <span>{pick(section.locationTransit, lang)}</span>
                </p>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#D5CCC0] bg-[#FBF8F3] px-5 py-2 text-sm font-semibold text-[#1F2421] transition-colors hover:border-[#9B2C3B] hover:text-[#9B2C3B]"
              >
                <ExternalLink className="h-4 w-4 text-[#9B2C3B]" aria-hidden />
                {pick(section.directionsCta, lang)}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  title,
  body,
  href,
}: {
  icon: typeof MapPin;
  title: string;
  body: string;
  href?: string;
}) {
  const content = (
    <>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E6EFE9] text-[#9B2C3B]">
        <Icon className="h-4 w-4" aria-hidden />
      </span>
      <div>
        <p className="text-xs font-medium text-[#5B645E]">{title}</p>
        <p className="mt-0.5 text-sm font-semibold text-[#1F2421]">{body}</p>
      </div>
    </>
  );
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-start gap-3 transition-colors hover:opacity-80"
      >
        {content}
      </a>
    );
  }
  return <div className="flex items-start gap-3">{content}</div>;
}
