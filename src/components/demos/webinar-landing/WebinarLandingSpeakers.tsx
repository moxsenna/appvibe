import { speakers } from "@/data/demos/webinar-landing/speakers";
import { webinarLandingCopy } from "@/data/demos/webinar-landing/copy";
import { Container } from "@/components/ui/Container";
import { useLang } from "@/i18n/use-lang";

export function WebinarLandingSpeakers() {
  const { lang } = useLang();
  const copy = webinarLandingCopy.speakers;

  return (
    <section className="sp-stage-enter border-b border-[#27272A] bg-[#09090B] py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="sp-display text-2xl font-bold leading-tight text-[#FAFAFA] sm:text-3xl lg:text-4xl text-balance">
              {copy.title[lang]}
            </h2>
          </div>
          <p className="max-w-[46ch] text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            {copy.subtitle[lang]}
          </p>
        </div>

        <div className="mt-10 grid gap-px border border-[#27272A] bg-[#27272A] lg:grid-cols-2">
          {speakers.map((speaker) => (
            <article
              key={speaker.name}
              className="grid bg-[#121216] sm:grid-cols-12"
            >
              <div className="relative aspect-[4/5] border-b border-[#27272A] bg-[#09090B] sm:col-span-5 sm:aspect-auto sm:border-b-0 sm:border-r">
                <img
                  src={speaker.image}
                  alt={speaker.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:col-span-7">
                <div>
                  <h3 className="sp-display text-xl font-bold text-[#FAFAFA]">
                    {speaker.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#BEF264]">
                    {speaker.role[lang]}
                  </p>
                  <p className="mt-1.5 text-xs text-[#A1A1AA]">
                    {speaker.credential[lang]}
                  </p>

                  <div className="mt-5 border-t border-[#27272A] pt-4">
                    <p className="sp-mono text-[11px] text-[#BEF264]">
                      {speaker.sessionSlot[lang]}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#FAFAFA]">
                      {speaker.sessionTitle[lang]}
                    </p>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {speaker.bio[lang]}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                  {speaker.expertise[lang].map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#27272A] bg-[#09090B] px-2.5 py-1 text-xs font-medium text-[#FAFAFA]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
