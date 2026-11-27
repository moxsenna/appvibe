import {
  MapPin,
  MessageCircle,
  Phone,
  Mail,
  Clock,
  Car,
  Navigation,
  ExternalLink,
} from "lucide-react";
import { brand } from "@/data/demos/properti/brand";
import { Container } from "@/components/ui/Container";
import { buildWhatsAppUrl, getWhatsAppDisplayNumber } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { whatsappPrefill } from "@/data/demos/properti/whatsapp";
import { useLang } from "@/i18n/use-lang";
import type { Lang } from "@/i18n/types";
import { serifHeadingStyle } from "@/components/demos/properti/theme";

const sectionCopy: Record<
  Lang,
  {
    title: string;
    address: string;
    whatsapp: string;
    email: string;
    hours: string;
    hoursBody: string;
    chatWa: string;
    phone: string;
    galleryCardName: string;
    galleryPhotoAlt: string;
    galleryParking: string;
    galleryTransit: string;
    directionsCta: string;
  }
> = {
  id: {
    title: "Kunjungi Marketing Gallery atau hubungi tim GrahaNusa",
    address: "Alamat Marketing Gallery",
    whatsapp: "WhatsApp",
    email: "Email",
    hours: "Jam operasional",
    hoursBody: "Senin–Sabtu 09.00–17.00 · Minggu by appointment",
    chatWa: "Chat WhatsApp",
    phone: "Telepon",
    galleryCardName: "GrahaNusa Marketing Gallery Bandung",
    galleryPhotoAlt: "Eksterior Marketing Gallery GrahaNusa di koridor Bandung",
    galleryParking:
      "Tersedia area parkir tamu (6 mobil), ruang diskusi material bangunan, dan katalog unit fisik.",
    galleryTransit:
      "Akses mudah sekitar 12 menit dari exit tol Pasteur / area Dago Bawah.",
    directionsCta: "Buka di Google Maps",
  },
  en: {
    title: "Visit our Marketing Gallery or contact the GrahaNusa team",
    address: "Marketing Gallery address",
    whatsapp: "WhatsApp",
    email: "Email",
    hours: "Business hours",
    hoursBody: "Mon–Sat 09:00–17:00 · Sunday by appointment",
    chatWa: "Chat on WhatsApp",
    phone: "Call",
    galleryCardName: "GrahaNusa Marketing Gallery Bandung",
    galleryPhotoAlt: "Exterior of GrahaNusa Marketing Gallery in Bandung",
    galleryParking:
      "Guest parking (6 cars), material sample lounge, and physical unit brochures available on site.",
    galleryTransit:
      "Conveniently located ~12 minutes from Pasteur toll exit / Lower Dago area.",
    directionsCta: "Open in Google Maps",
  },
};

export function PropertiContactCTA() {
  const { lang } = useLang();
  const copy = sectionCopy[lang];
  const whatsappUrl = buildWhatsAppUrl(whatsappPrefill[lang]);
  const waDisplay = getWhatsAppDisplayNumber() || brand.phone[lang];
  const rawPhoneDigits = brand.phone[lang].replace(/[^0-9]/g, "");
  const telHref = `tel:${rawPhoneDigits.startsWith("0") ? `+62${rawPhoneDigits.slice(1)}` : `+${rawPhoneDigits}`}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${brand.name[lang]} ${brand.address[lang]}`,
  )}`;

  return (
    <section className="border-t border-[#E5E0D5] bg-[#F5F2EC] py-16 sm:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="border border-[#E5E0D5] bg-white p-6 sm:p-8 lg:col-span-6">
            <h2
              style={serifHeadingStyle}
              className="text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-[#1C1917] sm:text-4xl"
            >
              {copy.title}
            </h2>
            <div className="mt-7 divide-y divide-[#E5E0D5] border-y border-[#E5E0D5]">
              <ContactRow icon={MapPin} title={copy.address} body={brand.address[lang]} />
              <ContactRow
                icon={MessageCircle}
                title={copy.whatsapp}
                body={waDisplay}
                href={whatsappUrl}
              />
              <ContactRow icon={Mail} title={copy.email} body={brand.email[lang]} />
              <ContactRow icon={Clock} title={copy.hours} body={copy.hoursBody} />
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("cta_whatsapp_click", {
                    location: "properti_contact_primary",
                  })
                }
                className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#7C2D12] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1C1917]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                {copy.chatWa}
              </a>
              <a
                href={telHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#1C1917] bg-white px-6 py-3 text-sm font-semibold text-[#1C1917] transition-colors hover:bg-[#F5F2EC]"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {copy.phone} ({brand.phone[lang]})
              </a>
            </div>
          </div>

          <div className="flex flex-col border border-[#E5E0D5] bg-white lg:col-span-6">
            <div className="aspect-[16/9] overflow-hidden bg-[#1C1917]">
              <img
                src="/images/demo/properti-ruko-nusa-avenue.webp"
                alt={copy.galleryPhotoAlt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <h3
                  style={serifHeadingStyle}
                  className="text-2xl font-normal text-[#1C1917] sm:text-3xl"
                >
                  {copy.galleryCardName}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#57534E]">
                  {brand.address[lang]}
                </p>

                <div className="mt-5 space-y-3 border-t border-[#E5E0D5] pt-4 text-sm text-[#44403C]">
                  <p className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#854D0E]" aria-hidden />
                    <span>{copy.hoursBody}</span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Car className="mt-0.5 h-4 w-4 shrink-0 text-[#854D0E]" aria-hidden />
                    <span>{copy.galleryParking}</span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-[#854D0E]" aria-hidden />
                    <span>{copy.galleryTransit}</span>
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#1C1917] bg-white px-5 py-2.5 text-sm font-semibold text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-white"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden />
                  {copy.directionsCta}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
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
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#854D0E]" aria-hidden />
      <div>
        <p className="text-xs font-medium text-[#57534E]">{title}</p>
        <p className="mt-0.5 text-sm font-semibold text-[#1C1917]">{body}</p>
      </div>
    </>
  );
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-start gap-3 py-3.5 transition-colors hover:text-[#7C2D12]"
      >
        {content}
      </a>
    );
  }
  return <div className="flex items-start gap-3 py-3.5">{content}</div>;
}
