const SOUND_STORAGE_KEY = "appvibe_ui_sfx_enabled";
const SOUND_CHANGE_EVENT = "appvibe:sfx-change";

const CLICK_COOLDOWN_MS = 28;
const HOVER_COOLDOWN_MS = 48;

let audioCtx: AudioContext | null = null;
let lastClickMs = 0;
let lastHoverMs = 0;

function getAudioContextConstructor(): typeof AudioContext | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    AudioContext?: typeof AudioContext;
    webkitAudioContext?: typeof AudioContext;
  };
  return win.AudioContext ?? win.webkitAudioContext ?? null;
}

function getOrCreateAudioContext(): AudioContext | null {
  try {
    const Ctor = getAudioContextConstructor();
    if (!Ctor) return null;
    if (!audioCtx || audioCtx.state === "closed") {
      audioCtx = new Ctor();
    }
    if (audioCtx.state === "suspended") {
      void audioCtx.resume().catch(() => {
        // Ignore browser autoplay gate until a user gesture arrives.
      });
    }
    return audioCtx;
  } catch {
    return null;
  }
}

/**
 * Returns whether optional WebAudio UI sound synthesis is active.
 * Muted by default unless the visitor toggles `[SFX]` ON in the navbar.
 */
export function isSoundEnabled(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(SOUND_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

/**
 * Updates WebAudio UI sound preference in `sessionStorage` and notifies subscribers.
 */
export function setSoundEnabled(enabled: boolean): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.sessionStorage.setItem(SOUND_STORAGE_KEY, enabled ? "true" : "false");
  } catch {
    // Ignore storage quota or sandbox restrictions.
  }

  if (enabled) {
    getOrCreateAudioContext();
  }

  try {
    window.dispatchEvent(
      new CustomEvent<{ enabled: boolean }>(SOUND_CHANGE_EVENT, {
        detail: { enabled },
      }),
    );
  } catch {
    // Ignore event dispatch issues in restricted environments.
  }

  return enabled;
}

/**
 * Toggles `[SFX]` sound state and plays a confirmation sub-click when turning ON.
 */
export function toggleSoundEnabled(): boolean {
  const next = !isSoundEnabled();
  setSoundEnabled(next);
  if (next) {
    playUiClick();
  }
  return next;
}

/**
 * Subscribes to `[SFX]` mute/unmute updates across components.
 */
export function subscribeSoundEnabled(
  listener: (enabled: boolean) => void,
): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleCustom = (event: Event) => {
    const detail = (event as CustomEvent<{ enabled?: boolean }>).detail;
    listener(
      typeof detail?.enabled === "boolean"
        ? detail.enabled
        : isSoundEnabled(),
    );
  };

  const handleStorage = (event: StorageEvent) => {
    if (event.key === SOUND_STORAGE_KEY) {
      listener(isSoundEnabled());
    }
  };

  window.addEventListener(SOUND_CHANGE_EVENT, handleCustom);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(SOUND_CHANGE_EVENT, handleCustom);
    window.removeEventListener("storage", handleStorage);
  };
}

/**
 * Pure WebAudio tactile soft sub-click (zero external audio files).
 * No-ops silently when muted or blocked by autoplay rules.
 */
export function playUiClick(): void {
  if (typeof window === "undefined" || !isSoundEnabled()) return;

  const nowMs = performance.now();
  if (nowMs - lastClickMs < CLICK_COOLDOWN_MS) return;
  lastClickMs = nowMs;

  try {
    const ctx = getOrCreateAudioContext();
    if (!ctx || ctx.state !== "running") return;

    const now = ctx.currentTime;

    // Soft tactile low body thump
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(165, now);
    subOsc.frequency.exponentialRampToValueAtTime(56, now + 0.048);

    subGain.gain.setValueAtTime(0.0001, now);
    subGain.gain.linearRampToValueAtTime(0.052, now + 0.004);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    subOsc.connect(subGain);
    subGain.connect(ctx.destination);
    subOsc.start(now);
    subOsc.stop(now + 0.06);
    subOsc.onended = () => {
      subOsc.disconnect();
      subGain.disconnect();
    };

    // Precision micro-switch transient
    const tickOsc = ctx.createOscillator();
    const tickGain = ctx.createGain();
    tickOsc.type = "triangle";
    tickOsc.frequency.setValueAtTime(1180, now);
    tickOsc.frequency.exponentialRampToValueAtTime(420, now + 0.018);

    tickGain.gain.setValueAtTime(0.0001, now);
    tickGain.gain.linearRampToValueAtTime(0.02, now + 0.002);
    tickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

    tickOsc.connect(tickGain);
    tickGain.connect(ctx.destination);
    tickOsc.start(now);
    tickOsc.stop(now + 0.025);
    tickOsc.onended = () => {
      tickOsc.disconnect();
      tickGain.disconnect();
    };
  } catch {
    // Never let audio playback errors disrupt interaction.
  }
}

/**
 * Pure WebAudio crystalline hover tick (zero external audio files).
 * Rate-limited so rapid cursor sweeps remain subtle and clean.
 */
export function playUiHover(): void {
  if (typeof window === "undefined" || !isSoundEnabled()) return;

  const nowMs = performance.now();
  if (nowMs - lastHoverMs < HOVER_COOLDOWN_MS) return;
  lastHoverMs = nowMs;

  try {
    const ctx = getOrCreateAudioContext();
    if (!ctx || ctx.state !== "running") return;

    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1620, now);
    osc.frequency.exponentialRampToValueAtTime(2240, now + 0.024);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.014, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.032);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };

    const shimmerOsc = ctx.createOscillator();
    const shimmerGain = ctx.createGain();
    shimmerOsc.type = "sine";
    shimmerOsc.frequency.setValueAtTime(3240, now);
    shimmerOsc.frequency.exponentialRampToValueAtTime(3680, now + 0.02);

    shimmerGain.gain.setValueAtTime(0.0001, now);
    shimmerGain.gain.linearRampToValueAtTime(0.005, now + 0.002);
    shimmerGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

    shimmerOsc.connect(shimmerGain);
    shimmerGain.connect(ctx.destination);
    shimmerOsc.start(now);
    shimmerOsc.stop(now + 0.024);
    shimmerOsc.onended = () => {
      shimmerOsc.disconnect();
      shimmerGain.disconnect();
    };
  } catch {
    // Never let audio playback errors disrupt interaction.
  }
}
