import { Clock, MessageCircleQuestion } from "lucide-react";
import { agenda } from "@/data/demos/webinar-landing/agenda";
import { webinarLandingCopy } from "@/data/demos/webinar-landing/copy";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";

export function WebinarLandingAgenda() {
  const { lang } = useLang();
  const copy = webinarLandingCopy.agenda;

  return (
    <section className="sp-stage-enter border-b border-[#27272A] bg-[#09090B] py-16 sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <h2 className="sp-display text-2xl font-bold leading-tight text-[#FAFAFA] sm:text-3xl lg:text-4xl text-balance">
            {copy.title[lang]}
          </h2>
          <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            {copy.subtitle[lang]}
          </p>
        </div>

        <ol className="mt-10 divide-y divide-[#27272A] border border-[#27272A] bg-[#121216]">
          {agenda.map((item) => {
            const isQna = item.type === "qna";
            return (
              <li
                key={item.number}
                className="grid gap-4 p-5 transition-colors hover:bg-[#18181E] sm:grid-cols-12 sm:items-start sm:p-6"
              >
                <div className="flex items-center gap-3 sm:col-span-3">
                  <span
                    className={cn(
                      "sp-mono flex h-9 w-9 shrink-0 items-center justify-center text-xs font-bold",
                      isQna
                        ? "bg-[#BEF264] text-[#09090B]"
                        : "border border-[#27272A] bg-[#09090B] text-[#FAFAFA]",
                    )}
                  >
                    {isQna ? (
                      <MessageCircleQuestion className="h-4 w-4" aria-hidden />
                    ) : (
                      item.number
                    )}
                  </span>
                  <div>
                    <p className="sp-mono text-xs font-medium text-[#BEF264]">
                      {item.timestamp}
                    </p>
                    <p className="sp-mono inline-flex items-center gap-1 text-[11px] text-[#A1A1AA]">
                      <Clock className="h-3 w-3" aria-hidden />
                      {item.duration[lang]}
                    </p>
                  </div>
                </div>

                <div className="sm:col-span-9">
                  <h3 className="sp-display text-base font-bold text-[#FAFAFA] sm:text-lg">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#A1A1AA]">
                    {item.description[lang]}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
