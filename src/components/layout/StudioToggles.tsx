import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { useLang } from "@/i18n/use-lang";
import { cn } from "@/lib/cn";
import { useBlueprintMode } from "@/lib/motion";
import {
  isSoundEnabled,
  playUiClick,
  playUiHover,
  subscribeSoundEnabled,
  toggleSoundEnabled,
} from "@/lib/sound";

const pill = (active: boolean) =>
  cn(
    "inline-flex min-h-[44px] items-center gap-1.5 rounded-[3px] border px-3 font-mono text-[10px] font-medium uppercase tracking-[0.12em] transition-colors duration-200 sm:min-h-[36px] sm:px-2.5",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-rim focus-visible:ring-offset-1 focus-visible:ring-offset-obsidian",
    active
      ? "border-mint-rim/75 bg-mint-glow/15 text-[#B8DDE4]"
      : "border-mint-glow/25 bg-white/[0.04] text-[#B6C7D0] hover:border-mint-glow/50 hover:text-[#F6F7F8]",
  );

/** Optional extras for curious visitors: blueprint grid and UI sounds. Styled for the dark footer. */
export function StudioToggles({ className }: { className?: string }) {
  const isId = useLang().lang === "id";
  const [blueprintOn, toggleBlueprint] = useBlueprintMode();
  const [soundOn, setSoundOn] = useState(isSoundEnabled);

  useEffect(() => subscribeSoundEnabled(setSoundOn), []);

  const SoundIcon = soundOn ? Volume2 : VolumeX;

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <button
        type="button"
        aria-pressed={blueprintOn}
        aria-label={isId ? "Grid blueprint arsitektural" : "Architectural blueprint grid"}
        title={isId ? "Grid Blueprint & Telemetri Scroll" : "Architectural Blueprint Grid & Telemetry"}
        onClick={() => {
          toggleBlueprint();
          playUiClick();
        }}
        onMouseEnter={() => playUiHover()}
        className={pill(blueprintOn)}
      >
        <span
          aria-hidden="true"
          className={cn(
            "h-1.5 w-1.5 rounded-full transition-colors",
            blueprintOn ? "bg-mint-glow shadow-[0_0_6px_rgba(127,179,188,0.9)]" : "bg-[#B6C7D0]/65",
          )}
        />
        <span>[GRID]</span>
      </button>
      <button
        type="button"
        aria-pressed={soundOn}
        aria-label={isId ? "Efek suara interaksi UI" : "UI interaction sound effects"}
        title={isId ? "Efek Suara WebAudio (Mute default)" : "WebAudio Micro-SFX (Muted by default)"}
        onClick={() => setSoundOn(toggleSoundEnabled())}
        onMouseEnter={() => playUiHover()}
        className={pill(soundOn)}
      >
        <SoundIcon className={cn("h-3 w-3 shrink-0", soundOn && "text-mint-glow")} aria-hidden="true" />
        <span>[SFX]</span>
      </button>
    </div>
  );
}
