import { Compass, FileText, MessageSquare, Share2 } from "lucide-react";
import { whyUs } from "@/data/demos/properti/whyUs";
import { Container } from "@/components/ui/Container";
import { useLang } from "@/i18n/use-lang";
import type { Lang } from "@/i18n/types";
import { serifHeadingStyle } from "@/components/demos/properti/theme";

const sectionCopy: Record<
  Lang,
  { title: string; subtitle: string; caption: string }
> = {
  id: {
    title: "Listing yang informatif, bukan sekadar katalog",
    subtitle:
      "Setiap properti dan proyek karya disajikan seperti monograf ringkas: data ruang, status legalitas, dan kesiapan survei tersaji konsisten sebelum Anda melangkah ke lokasi.",
    caption: "Interior Apartemen Senopati — referensi standar dokumentasi ruang GrahaNusa.",
  },
  en: {
    title: "Informative listings, not just a catalog",
    subtitle:
      "Every property and construction work is presented like an architectural monograph: spatial specs, legal readiness, and viewing terms structured before you step on site.",
    caption: "Senopati Apartment Interior — standard spatial documentation by GrahaNusa.",
  },
};

const icons = [Compass, FileText, MessageSquare, Share2] as const;

export function PropertiWhyUs() {
  const { lang } = useLang();
  const copy = sectionCopy[lang];

  return (
    <section className="border-t border-[#E5E0D5] bg-white py-16 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2
              style={serifHeadingStyle}
              className="text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-[#1C1917] sm:text-4xl"
            >
              {copy.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
              {copy.subtitle}
            </p>
            <figure className="mt-7 border border-[#E5E0D5] bg-[#F5F2EC]">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/images/demo/properti-interior-senopati.webp"
                  alt={copy.caption}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-[#E5E0D5] px-4 py-2.5 text-xs text-[#57534E]">
                {copy.caption}
              </figcaption>
            </figure>
          </div>

          <div className="divide-y divide-[#E5E0D5] border-y border-[#E5E0D5] lg:col-span-7">
            {whyUs.map((item, idx) => {
              const Icon = icons[idx % icons.length];
              return (
                <div key={item.title.id} className="flex gap-4 py-6 first:pt-5 last:pb-5 sm:gap-5">
                  <Icon
                    className="mt-1 h-5 w-5 shrink-0 text-[#854D0E]"
                    strokeWidth={1.6}
                    aria-hidden
                  />
                  <div>
                    <h3
                      style={serifHeadingStyle}
                      className="text-2xl font-normal leading-snug text-[#1C1917]"
                    >
                      {item.title[lang]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
                      {item.description[lang]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
