import { useEffect, useState } from "react";
import { getUpcomingSaturdayTarget } from "@/data/demos/webinar-landing/campaign";
import { webinarLandingCopy } from "@/data/demos/webinar-landing/copy";
import { useLang } from "@/i18n/use-lang";

type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
};

function resolveTarget(targetIso?: string): Date {
  if (targetIso) {
    const parsed = new Date(targetIso);
    if (!Number.isNaN(parsed.getTime()) && parsed.getTime() > Date.now()) {
      return parsed;
    }
  }
  return getUpcomingSaturdayTarget();
}

function getCountdown(target: Date): Countdown {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

type WebinarLandingCountdownProps = {
  targetIso?: string;
  variant?: "strip" | "compact";
};

export function WebinarLandingCountdown({
  targetIso,
  variant = "strip",
}: WebinarLandingCountdownProps) {
  const { lang } = useLang();
  const units = webinarLandingCopy.countdown.units;
  const pastMessage = webinarLandingCopy.countdown.pastMessage[lang];

  const [count, setCount] = useState<Countdown>(() =>
    getCountdown(resolveTarget(targetIso)),
  );

  useEffect(() => {
    const target = resolveTarget(targetIso);
    setCount(getCountdown(target));
    const id = window.setInterval(() => {
      setCount(getCountdown(target));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetIso]);

  if (count.isPast) {
    return (
      <span className="sp-mono text-xs font-medium text-[#BEF264]">
        {pastMessage}
      </span>
    );
  }

  const d = String(count.days).padStart(2, "0");
  const h = String(count.hours).padStart(2, "0");
  const m = String(count.minutes).padStart(2, "0");
  const s = String(count.seconds).padStart(2, "0");

  if (variant === "compact") {
    return (
      <span
        className="sp-mono inline-flex items-center gap-1.5 text-xs font-medium text-[#FAFAFA]"
        aria-live="off"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#BEF264]" aria-hidden />
        <span className="text-[#A1A1AA]">
          {lang === "id" ? "SABTU 19:00 WIB" : "SAT 19:00 WIB"}
        </span>
        <span className="text-[#3F3F46]" aria-hidden>
          /
        </span>
        <span className="text-[#BEF264]">
          {d}d:{h}h:{m}m:{s}s
        </span>
      </span>
    );
  }

  return (
    <div
      className="grid grid-cols-4 border border-[#27272A] bg-[#121216] divide-x divide-[#27272A]"
      aria-live="polite"
    >
      <Unit value={d} label={units.days[lang]} />
      <Unit value={h} label={units.hours[lang]} />
      <Unit value={m} label={units.minutes[lang]} />
      <Unit value={s} label={units.seconds[lang]} accent />
    </div>
  );
}

function Unit({
  value,
  label,
  accent = false,
}: {
  value: string;
  label: string;
  accent?: boolean;
}) {
  return (
    <div className="flex flex-col items-start px-3 py-2.5 sm:px-4 sm:py-3">
      <span
        className={`sp-mono text-lg font-medium leading-none sm:text-2xl ${
          accent ? "text-[#BEF264]" : "text-[#FAFAFA]"
        }`}
      >
        {value}
      </span>
      <span className="sp-mono mt-1.5 text-[10px] tracking-[0.12em] text-[#A1A1AA]">
        {label}
      </span>
    </div>
  );
}
