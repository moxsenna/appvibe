/**
 * Procedural GLSL shaders and lightweight DOM/motion helpers for
 * HeroWebGLCanvas ("The Modular Architectural Core") and AmbientHorizonCanvas.
 *
 * Palette strictly calibrated to AppVibe Studio brand identity:
 * - Obsidian Charcoal Slate: #0D1116 / #131A22
 * - Core Deep Slate:         #0F1820
 * - Mid Steel Teal:          #2B5B66 / #2D5D67
 * - AppVibe Brand Teal:      #4B7F88
 * - Luminous Ice-Teal:       #7FB3BC / #A7D3DB / #B5DCE3
 * - Studio Pearl & White:    #E3F3F6 / #FFFFFF
 */

export interface CssScrollState {
  velocity: number;
  progress: number;
}

/** Reads inline CSS scroll custom properties exposed by SmoothScrollProvider without layout thrash. */
export function readCssScrollState(): CssScrollState {
  if (typeof document === "undefined") {
    return { velocity: 0, progress: 0 };
  }
  const style = document.documentElement.style;
  const rawVelocity = parseFloat(style.getPropertyValue("--scroll-velocity"));
  const rawProgress = parseFloat(style.getPropertyValue("--scroll-progress"));

  return {
    velocity: Number.isFinite(rawVelocity) ? Math.max(-4, Math.min(4, rawVelocity)) : 0,
    progress: Number.isFinite(rawProgress) ? Math.max(0, Math.min(1, rawProgress)) : 0,
  };
}

/** Returns true on mobile viewports or coarse-pointer touch devices to trim GPU load. */
export function isCompactViewport(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.innerWidth < 768 ||
    window.matchMedia("(pointer: coarse)").matches
  );
}

/** Evaluates user reduced-motion preference safely. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export interface WebGLViewportGuardsOptions {
  container: HTMLElement;
  canvas: HTMLCanvasElement;
  interactive?: boolean;
  onTick: (dt: number) => boolean;
  onStaticFrame: () => void;
  onResize: (width: number, height: number, dpr: number) => void;
  onContextLost: () => void;
  onContextRestored: () => void;
  onReducedMotionChange?: (reduced: boolean) => void;
  onWindowPointerMove?: (nx: number, ny: number) => void;
  onWindowScroll?: () => void;
}

export interface WebGLViewportGuardsHandle {
  wake: () => void;
  isReducedMotion: () => boolean;
  dispose: () => void;
}

/**
 * Shared lifecycle guard for WebGL canvases:
 * - Absolute overlay positioning preventing ResizeObserver flex/grid feedback
 * - IntersectionObserver offscreen RAF pause
 * - document.hidden background-tab RAF pause
 * - prefers-reduced-motion single-frame freeze + live listener
 * - WebGL context loss/restore recovery
 */
export function attachWebGLViewportGuards(
  options: WebGLViewportGuardsOptions
): WebGLViewportGuardsHandle {
  const {
    container,
    canvas,
    interactive = false,
    onTick,
    onStaticFrame,
    onResize,
    onContextLost,
    onContextRestored,
    onReducedMotionChange,
    onWindowPointerMove,
    onWindowScroll,
  } = options;

  canvas.style.position = "absolute";
  canvas.style.inset = "0";
  canvas.style.display = "block";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.pointerEvents = interactive ? "auto" : "none";
  if (interactive) {
    canvas.style.touchAction = "pan-y";
  }
  container.appendChild(canvas);

  let disposed = false;
  let rafId = 0;
  let lastTick = 0;
  let lastW = 0;
  let lastH = 0;
  let lastDpr = 0;
  let isIntersecting = true;
  let isHidden = typeof document !== "undefined" ? document.hidden : false;
  let reducedMotion = prefersReducedMotion();
  let contextLost = false;

  const stopLoop = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastTick = 0;
  };

  const syncSize = () => {
    if (disposed) return;
    const rect = container.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    if (w === lastW && h === lastH && dpr === lastDpr) return;
    lastW = w;
    lastH = h;
    lastDpr = dpr;
    onResize(w, h, dpr);
  };

  const tick = (now: number) => {
    if (disposed || !isIntersecting || isHidden || reducedMotion || contextLost) {
      rafId = 0;
      lastTick = 0;
      return;
    }
    const dt = lastTick ? Math.min(0.05, Math.max(0.001, (now - lastTick) / 1000)) : 0.016;
    lastTick = now;
    if (onTick(dt)) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = 0;
      lastTick = 0;
    }
  };

  const wake = () => {
    if (disposed || contextLost) return;
    if (reducedMotion) {
      stopLoop();
      onStaticFrame();
      return;
    }
    if (isIntersecting && !isHidden && !rafId) {
      lastTick = 0;
      rafId = requestAnimationFrame(tick);
    }
  };

  const handleVisibility = () => {
    isHidden = document.hidden;
    if (isHidden) {
      stopLoop();
    } else {
      wake();
    }
  };

  const handleContextLost = (event: Event) => {
    event.preventDefault();
    contextLost = true;
    stopLoop();
    onContextLost();
  };

  const handleContextRestored = () => {
    contextLost = false;
    onContextRestored();
    syncSize();
    wake();
  };

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const handleMotionChange = () => {
    reducedMotion = motionQuery.matches;
    onReducedMotionChange?.(reducedMotion);
    wake();
  };

  const handlePointer = onWindowPointerMove
    ? (event: PointerEvent) => {
        if (reducedMotion || event.pointerType === "touch") return;
        const vw = window.innerWidth || 1;
        const vh = window.innerHeight || 1;
        const nx = Math.max(-1, Math.min(1, (event.clientX / vw) * 2 - 1));
        const ny = Math.max(-1, Math.min(1, -((event.clientY / vh) * 2 - 1)));
        onWindowPointerMove(nx, ny);
      }
    : null;

  const handleScroll = onWindowScroll
    ? () => {
        if (!reducedMotion && isIntersecting && !isHidden) {
          onWindowScroll();
        }
      }
    : null;

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      isIntersecting = entry.isIntersecting;
      if (!isIntersecting) {
        stopLoop();
      } else {
        wake();
      }
    },
    { threshold: 0.01 }
  );

  const resizeObserver = new ResizeObserver(() => {
    syncSize();
    if (reducedMotion) {
      onStaticFrame();
    }
  });

  syncSize();
  intersectionObserver.observe(container);
  resizeObserver.observe(container);
  document.addEventListener("visibilitychange", handleVisibility);
  canvas.addEventListener("webglcontextlost", handleContextLost);
  canvas.addEventListener("webglcontextrestored", handleContextRestored);
  motionQuery.addEventListener("change", handleMotionChange);
  if (handlePointer) window.addEventListener("pointermove", handlePointer, { passive: true });
  if (handleScroll) window.addEventListener("scroll", handleScroll, { passive: true });

  return {
    wake,
    isReducedMotion: () => reducedMotion,
    dispose: () => {
      disposed = true;
      stopLoop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
      motionQuery.removeEventListener("change", handleMotionChange);
      if (handlePointer) window.removeEventListener("pointermove", handlePointer);
      if (handleScroll) window.removeEventListener("scroll", handleScroll);
      canvas.remove();
    },
  };
}

/** Parses a 3- or 6-digit hex color string into normalized [r, g, b] in [0, 1]. */
export function parseHexRgb(
  hex: string | undefined,
  fallback: readonly [number, number, number]
): [number, number, number] {
  if (!hex) return [fallback[0], fallback[1], fallback[2]];
  const clean = hex.trim().replace(/^#/, "");
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    if (Number.isFinite(r) && Number.isFinite(g) && Number.isFinite(b)) {
      return [r / 255, g / 255, b / 255];
    }
  } else if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if (Number.isFinite(r) && Number.isFinite(g) && Number.isFinite(b)) {
      return [r / 255, g / 255, b / 255];
    }
  }
  return [fallback[0], fallback[1], fallback[2]];
}

const SIMPLEX_NOISE_3D_GLSL = /* glsl */ `
vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x) {
  return mod289(((x * 34.0) + 10.0) * x);
}

vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(
    permute(
      permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) +
      i.y + vec4(0.0, i1.y, i2.y, 1.0)
    ) +
    i.x + vec4(0.0, i1.x, i2.x, 1.0)
  );

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.5 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 105.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`;

/** Outer Liquid-Glass & Obsidian-Chrome Sculpted Core Vertex Shader */
export const CORE_SHELL_VERTEX = /* glsl */ `
uniform float uTime;
uniform vec2 uMouse;
uniform float uScroll;
uniform float uVelocity;
uniform float uIntensity;
uniform float uIsMobile;
uniform float uModeMatrix;
uniform float uModeNebula;
uniform float uShock;
uniform vec3 uShockOrigin;

varying vec3 vWorldPos;
varying vec3 vLocalPos;
varying vec3 vNormalWorld;
varying float vNoise;
varying float vMouseProximity;
varying float vShockRing;

${SIMPLEX_NOISE_3D_GLSL}

float evalDisplacement(
  vec3 p,
  vec3 dir,
  vec3 mouseVec,
  vec3 shockDir,
  float t,
  float amp,
  float veloAmp,
  float wPrism,
  float wMatrix,
  float wNebula,
  out float mouseHit,
  out float outShockRing
) {
  float primary = snoise(p * 1.15 + vec3(t * 0.24, t * 0.18, -t * 0.21));
  float ridge = 1.0 - abs(snoise(p * 2.25 - vec3(t * 0.15, -t * 0.28, t * 0.19)));
  float micro = uIsMobile > 0.5 ? 0.0 : snoise(p * 3.8 + vec3(0.0, t * 0.42, t * 0.24)) * 0.12;

  // Fluid Prism organic swells
  float prismField = primary * 0.72 + (ridge - 0.5) * 0.42 + micro;

  // Matrix Mode: quantized crystalline facets & architectural step terraces
  float rawFacet = snoise(floor(dir * 5.2 + 0.5) * 0.42 + vec3(0.0, t * 0.12, 0.0));
  float stepTerrace = (floor((dir.y * 5.0 + sin(t * 0.55) * 0.4)) / 5.0) * 0.34;
  float crystalFacet = (abs(dir.x) * abs(dir.y) + abs(dir.y) * abs(dir.z) + abs(dir.z) * abs(dir.x)) * 0.48 - 0.14;
  float matrixField = floor((rawFacet * 0.7 + stepTerrace + crystalFacet) * 6.5 + 0.5) / 6.5;

  // Nebula Mode: ethereal soft harmonic aura expansion
  float nebulaWave = sin(dir.y * 3.4 - t * 1.1) * cos(dir.x * 2.8 + t * 0.8) * 0.42;
  float nebulaField = primary * 0.38 + nebulaWave + 0.22;

  float modeField = prismField * wPrism + matrixField * wMatrix + nebulaField * wNebula;

  float scrollMorph = sin(p.y * 2.6 + uScroll * 4.2 + t * 0.6) * (0.045 * uScroll);
  float mDot = max(dot(dir, mouseVec), 0.0);
  mouseHit = pow(mDot, 3.0);
  float mousePulse = mouseHit * (0.085 + 0.03 * sin(t * 2.4 - mDot * 5.0));

  // Travelling click shockwave across spherical arc from uShockOrigin
  float shockActive = clamp(uShock, 0.0, 1.0);
  outShockRing = 0.0;
  float shockDisp = 0.0;
  if (shockActive > 0.001 && shockActive < 0.999) {
    float arcDist = acos(clamp(dot(dir, shockDir), -1.0, 1.0));
    float waveFront = shockActive * 3.14159265;
    float ringDist = abs(arcDist - waveFront);
    float env = sin(shockActive * 3.14159265);
    outShockRing = exp(-ringDist * ringDist * 42.0) * env;
    float ripple = sin((arcDist - waveFront) * 22.0) * exp(-ringDist * 6.5) * env;
    shockDisp = (outShockRing * 0.125 + ripple * 0.042);
  }

  float modeGain = mix(0.155, 0.185, wMatrix) * (1.0 - wNebula * 0.22);
  return (modeField * (modeGain + veloAmp * 0.048) + scrollMorph + mousePulse + shockDisp) * amp;
}

vec3 computeDisplacedPos(
  vec3 basePos,
  vec3 mouseVec,
  vec3 shockDir,
  float t,
  float amp,
  float veloAmp,
  float wPrism,
  float wMatrix,
  float wNebula,
  out float outField,
  out float outMouseHit,
  out float outShockRing
) {
  float r = length(basePos);
  vec3 dir = r > 1e-5 ? basePos / r : vec3(0.0, 1.0, 0.0);
  float disp = evalDisplacement(
    basePos,
    dir,
    mouseVec,
    shockDir,
    t,
    amp,
    veloAmp,
    wPrism,
    wMatrix,
    wNebula,
    outMouseHit,
    outShockRing
  );
  outField = disp;
  return dir * (r * (1.0 + wNebula * 0.05) + disp);
}

void main() {
  float t = uTime;
  float amp = clamp(uIntensity, 0.25, 1.6);
  float veloAmp = clamp(abs(uVelocity), 0.0, 1.25);
  vec3 mouseVec = normalize(vec3(uMouse.x * 1.15, uMouse.y * 0.95, 1.15));
  float shockLen = length(uShockOrigin);
  vec3 shockDir = shockLen > 1e-5 ? uShockOrigin / shockLen : vec3(0.0, 0.0, 1.0);

  float wMatrix = clamp(uModeMatrix, 0.0, 1.0);
  float wNebula = clamp(uModeNebula, 0.0, 1.0);
  float wSum = wMatrix + wNebula;
  if (wSum > 1.0) {
    wMatrix /= wSum;
    wNebula /= wSum;
  }
  float wPrism = max(0.0, 1.0 - wMatrix - wNebula);

  float field = 0.0;
  float mouseHit = 0.0;
  float shockRing = 0.0;
  vec3 displaced = computeDisplacedPos(
    position,
    mouseVec,
    shockDir,
    t,
    amp,
    veloAmp,
    wPrism,
    wMatrix,
    wNebula,
    field,
    mouseHit,
    shockRing
  );

  // Tangent-space finite differences projected onto base sphere for crisp perturbed normals.
  vec3 baseDir = normalize(position);
  vec3 upAxis = abs(baseDir.y) < 0.985 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 tangent = normalize(cross(upAxis, baseDir));
  vec3 bitangent = normalize(cross(baseDir, tangent));
  float eps = mix(0.032, 0.018, wMatrix);
  float radius = length(position);

  float unusedField = 0.0;
  float unusedHit = 0.0;
  float unusedShock = 0.0;
  vec3 pT = normalize(position + tangent * eps) * radius;
  vec3 pB = normalize(position + bitangent * eps) * radius;
  vec3 dispT = computeDisplacedPos(
    pT, mouseVec, shockDir, t, amp, veloAmp, wPrism, wMatrix, wNebula, unusedField, unusedHit, unusedShock
  );
  vec3 dispB = computeDisplacedPos(
    pB, mouseVec, shockDir, t, amp, veloAmp, wPrism, wMatrix, wNebula, unusedField, unusedHit, unusedShock
  );

  vec3 dT = dispT - displaced;
  vec3 dB = dispB - displaced;
  vec3 perturbedLocalNormal = cross(dT, dB);
  if (dot(perturbedLocalNormal, baseDir) < 0.0) {
    perturbedLocalNormal = -perturbedLocalNormal;
  }
  vec3 safeLocalNormal = length(perturbedLocalNormal) > 1e-5 ? normalize(perturbedLocalNormal) : normal;

  vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
  vWorldPos = worldPos.xyz;
  vLocalPos = displaced;
  vNormalWorld = normalize(mat3(modelMatrix) * safeLocalNormal);
  vNoise = field;
  vMouseProximity = mouseHit;
  vShockRing = shockRing;

  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

/** Outer Liquid-Glass & Obsidian-Chrome Sculpted Core Fragment Shader */
export const CORE_SHELL_FRAGMENT = /* glsl */ `
uniform float uTime;
uniform float uScroll;
uniform float uIntensity;
uniform vec3 uAccent;
uniform sampler2D uEnvMap;
uniform float uModeMatrix;
uniform float uModeNebula;

varying vec3 vWorldPos;
varying vec3 vLocalPos;
varying vec3 vNormalWorld;
varying float vNoise;
varying float vMouseProximity;
varying float vShockRing;

const float PI = 3.14159265359;

float safeAtan(float y, float x) {
  return (abs(x) < 1e-5 && abs(y) < 1e-5) ? 0.0 : atan(y, x);
}

vec2 sampleEquirectUv(vec3 dir) {
  float u = safeAtan(dir.z, dir.x) / (2.0 * PI) + 0.5;
  float v = asin(clamp(dir.y, -0.9999, 0.9999)) / PI + 0.5;
  return vec2(u, v);
}

void main() {
  vec3 viewVec = cameraPosition - vWorldPos;
  vec3 V = length(viewVec) > 1e-5 ? normalize(viewVec) : vec3(0.0, 0.0, 1.0);

  vec3 smoothN = length(vNormalWorld) > 1e-5 ? normalize(vNormalWorld) : vec3(0.0, 0.0, 1.0);
  // Crisp crystalline facet normals blended dynamically in Matrix mode.
  vec3 dpdx = dFdx(vWorldPos);
  vec3 dpdy = dFdy(vWorldPos);
  vec3 rawFlat = cross(dpdx, dpdy);
  vec3 flatN = length(rawFlat) > 1e-6 ? normalize(rawFlat) : smoothN;
  if (dot(flatN, smoothN) < 0.0) flatN = -flatN;

  float wMatrix = clamp(uModeMatrix, 0.0, 1.0);
  float wNebula = clamp(uModeNebula, 0.0, 1.0);
  vec3 N = normalize(mix(smoothN, flatN, wMatrix * 0.88));

  float NdotV = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = pow(max(1.0 - NdotV, 0.0001), 2.4);
  float sharpRim = pow(max(1.0 - NdotV, 0.0001), 4.6);

  // Calibrated AppVibe Charcoal Slate + Steel Teal + Luminous Ice-Teal / Pearl palette.
  vec3 obsidianChrome = vec3(0.059, 0.094, 0.125); // #0F1820 core slate
  vec3 midTeal = vec3(0.169, 0.357, 0.400);        // #2B5B66 mid steel teal
  vec3 brandTeal = vec3(0.294, 0.498, 0.533);      // #4B7F88 brand steel teal
  vec3 iceTeal = mix(vec3(0.498, 0.702, 0.737), uAccent, 0.45); // #7FB3BC luminous ice-teal
  vec3 pearlIce = vec3(0.710, 0.863, 0.890);       // #B5DCE3 pearl ice-teal
  vec3 brightIce = vec3(0.655, 0.827, 0.859);      // #A7D3DB cool arctic ice
  vec3 studioPearl = vec3(0.890, 0.953, 0.965);    // #E3F3F6 studio pearl

  // Brushed charcoal-chrome micro-anisotropy along sculpted contours.
  float brush = 0.5 + 0.5 * sin(vLocalPos.y * 44.0 + vLocalPos.x * 16.0 + vNoise * 28.0);
  vec3 baseBody = mix(obsidianChrome, vec3(0.105, 0.175, 0.215), 0.35 + 0.45 * NdotV + brush * 0.22);

  // Chromatic-dispersed equirectangular reflection sampling for liquid-glass optics.
  vec3 reflDir = reflect(-V, N);
  vec3 dispTangent = normalize(cross(N, vec3(0.0, 1.0, 0.05)));
  float dispSpread = 0.038 + fresnel * 0.052 + wNebula * 0.025;
  float envR = texture2D(uEnvMap, sampleEquirectUv(normalize(reflDir + dispTangent * dispSpread))).r;
  float envG = texture2D(uEnvMap, sampleEquirectUv(reflDir)).g;
  float envB = texture2D(uEnvMap, sampleEquirectUv(normalize(reflDir - dispTangent * dispSpread))).b;
  vec3 envSample = vec3(envR, envG, envB);

  // Cool architectural thin-film dispersion (#2B5B66 -> #4B7F88 -> #7FB3BC -> #B5DCE3).
  float thinFilmPhase = fresnel * 2.5 + vNoise * 6.2 + uScroll * 0.65 + uTime * 0.16;
  float bandA = 0.5 + 0.5 * sin(thinFilmPhase * PI);
  float bandB = 0.5 + 0.5 * cos(thinFilmPhase * 2.25 + 1.05);

  vec3 thinFilmTint = mix(midTeal, brandTeal, bandA);
  thinFilmTint = mix(thinFilmTint, iceTeal, 0.38 + bandB * (0.36 + fresnel * 0.26));
  thinFilmTint = mix(thinFilmTint, pearlIce, smoothstep(0.32, 0.92, fresnel) * 0.82);

  // Multi-source high-contrast studio key, rim, and overhead strip speculars.
  vec3 keyDir = normalize(vec3(0.62, 0.74, 0.68));
  vec3 kickerDir = normalize(vec3(-0.76, -0.34, 0.54));
  vec3 topDir = normalize(vec3(-0.12, 0.96, 0.25));

  float keyCore = pow(max(dot(reflDir, keyDir), 0.0), 82.0);
  float keyGloss = pow(max(dot(reflDir, keyDir), 0.0), 18.0);
  float kickerSpec = pow(max(dot(reflDir, kickerDir), 0.0), 22.0);
  float topStrip = pow(max(dot(reflDir, topDir), 0.0), 34.0);

  // Subsurface energy transmission from inner luminous nucleus + ridge crest bloom.
  float ridgeFactor = smoothstep(-0.04, 0.15, vNoise);
  float coreTransmission = pow(NdotV, 1.45) * (0.26 + wNebula * 0.34);

  // Charcoal-slate body layer (attenuated by bodyAlpha so inner crystal & lattice stay visible).
  vec3 bodyLayer = baseBody + midTeal * (ridgeFactor * 0.55 + coreTransmission * 0.82);
  float bodyAlpha = mix(0.46, 0.74, wMatrix);
  bodyAlpha = mix(bodyAlpha, 0.18, wNebula);

  // Unattenuated reflective & luminous surface layer (liquid-glass optics + studio chrome highlights).
  vec3 specLayer = vec3(0.0);
  specLayer += envSample * (0.76 + 1.28 * fresnel);
  specLayer += thinFilmTint * (0.20 + fresnel * 1.22);
  specLayer += studioPearl * sharpRim * 0.96;
  specLayer += vec3(1.0) * (keyCore * 1.72);
  specLayer += studioPearl * (keyGloss * 0.62 + topStrip * 0.66);
  specLayer += mix(iceTeal, brightIce, 0.55) * (kickerSpec * 0.84);
  specLayer += iceTeal * vMouseProximity * (0.30 + 0.40 * fresnel);

  // Matrix Mode: crisp architectural contour traces along crystal facets.
  if (wMatrix > 0.01) {
    float gridU = abs(fract(vLocalPos.x * 3.5 + vLocalPos.y * 3.5) - 0.5);
    float gridV = abs(fract(vLocalPos.y * 3.5 - vLocalPos.z * 3.5) - 0.5);
    float trace = (1.0 - smoothstep(0.0, 0.06, min(gridU, gridV)));
    specLayer += mix(iceTeal, pearlIce, 0.45) * trace * wMatrix * (0.52 + fresnel * 0.68);
  }

  // Click shockwave luminous traveling crest.
  if (vShockRing > 0.002) {
    vec3 shockColor = mix(iceTeal, vec3(1.0), clamp(vShockRing, 0.0, 1.0));
    specLayer += shockColor * vShockRing * 1.18;
  }

  float intensityGain = clamp(uIntensity, 0.45, 1.45);
  vec3 premultColor = (bodyLayer * bodyAlpha + specLayer) * intensityGain;
  // Gentle filmic tone-curve so specular gleams stay crisp white/ice without harsh banding.
  premultColor = premultColor / (1.0 + premultColor * 0.22);

  float specAlpha = clamp(
    fresnel * 0.58 + sharpRim * 0.32 + keyCore * 0.65 + keyGloss * 0.28 + kickerSpec * 0.3 + vShockRing * 0.52,
    0.0,
    0.92
  );
  float finalAlpha = clamp(bodyAlpha + specAlpha * (1.0 - bodyAlpha * 0.45), 0.24, 0.98);

  // Output premultiplied RGB + Alpha (matches premultipliedAlpha: true on ShaderMaterial).
  gl_FragColor = vec4(min(premultColor, vec3(finalAlpha + 0.35)), finalAlpha);
}
`;

/** Inner Luminous Faceted Crystal Nucleus Vertex & Fragment Shaders */
export const CORE_NUCLEUS_VERTEX = /* glsl */ `
uniform float uTime;
uniform float uModeMatrix;
uniform float uModeNebula;
uniform float uShock;

varying vec3 vNormalWorld;
varying vec3 vWorldPos;
varying vec3 vLocalPos;

void main() {
  float wNebula = clamp(uModeNebula, 0.0, 1.0);
  float wMatrix = clamp(uModeMatrix, 0.0, 1.0);
  float pulse = 1.0 + sin(uTime * 1.9) * 0.045 + wNebula * 0.24 + uShock * 0.14 - wMatrix * 0.06;
  vec3 pos = position * pulse;
  vec4 worldPos = modelMatrix * vec4(pos, 1.0);
  vWorldPos = worldPos.xyz;
  vLocalPos = pos;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

export const CORE_NUCLEUS_FRAGMENT = /* glsl */ `
uniform float uTime;
uniform float uIntensity;
uniform vec3 uAccent;
uniform float uModeNebula;
uniform float uShock;

varying vec3 vNormalWorld;
varying vec3 vWorldPos;
varying vec3 vLocalPos;

void main() {
  vec3 smoothN = length(vNormalWorld) > 1e-5 ? normalize(vNormalWorld) : vec3(0.0, 0.0, 1.0);
  vec3 dpdx = dFdx(vWorldPos);
  vec3 dpdy = dFdy(vWorldPos);
  vec3 rawFlat = cross(dpdx, dpdy);
  vec3 N = length(rawFlat) > 1e-6 ? normalize(rawFlat) : smoothN;
  if (dot(N, smoothN) < 0.0) N = -N;

  vec3 viewVec = cameraPosition - vWorldPos;
  vec3 V = length(viewVec) > 1e-5 ? normalize(viewVec) : vec3(0.0, 0.0, 1.0);
  float ndotv = clamp(dot(N, V), 0.0, 1.0);
  float edgeFacet = pow(max(1.0 - ndotv, 0.0001), 1.85);

  vec3 brandTeal = vec3(0.294, 0.498, 0.533);
  vec3 iceTeal = mix(vec3(0.498, 0.702, 0.737), uAccent, 0.5);
  vec3 pearlIce = vec3(0.710, 0.863, 0.890);

  vec3 keyDir = normalize(vec3(0.55, 0.72, 0.62));
  float facetSpec = pow(max(dot(reflect(-V, N), keyDir), 0.0), 14.0);
  float energyWave = 0.5 + 0.5 * sin(vLocalPos.y * 10.0 - uTime * 3.2 + vLocalPos.x * 6.0);

  vec3 color = mix(brandTeal * 0.82, iceTeal, 0.48 + energyWave * 0.4);
  color = mix(color, pearlIce, edgeFacet * 0.8 + facetSpec * 0.72 + uShock * 0.45);
  color += vec3(0.94, 0.98, 1.0) * (facetSpec * 0.82 + uShock * 0.55);
  color *= clamp(uIntensity, 0.5, 1.45) * (0.94 + uModeNebula * 0.35);

  float alpha = clamp(0.44 + edgeFacet * 0.48 + facetSpec * 0.36 + uModeNebula * 0.14, 0.34, 0.96);
  gl_FragColor = vec4(color, alpha);
}
`;

/** Inner & Matrix Precision Engineering Lattice (Wireframe Geodesic Core) */
export const LATTICE_VERTEX = /* glsl */ `
uniform float uTime;
uniform float uScroll;
uniform float uVelocity;
uniform float uModeMatrix;
uniform float uModeNebula;
uniform float uShock;
uniform float uLayerScale;

varying vec3 vLocalPos;
varying vec3 vWorldPos;

void main() {
  float wMatrix = clamp(uModeMatrix, 0.0, 1.0);
  float wNebula = clamp(uModeNebula, 0.0, 1.0);
  float breath =
    1.0 +
    sin(uTime * 1.15) * 0.014 +
    clamp(abs(uVelocity), 0.0, 1.0) * 0.02 +
    uScroll * 0.04 +
    wNebula * 0.14 +
    uShock * 0.05;

  // Outer cage (uLayerScale > 1.0) locks snugly around facets in Matrix mode.
  float scaleMod = uLayerScale > 1.0 ? mix(0.96, 1.04, wMatrix) : 1.0;
  vec3 pos = position * breath * scaleMod;
  vec4 worldPos = modelMatrix * vec4(pos, 1.0);
  vLocalPos = pos;
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

export const LATTICE_FRAGMENT = /* glsl */ `
uniform float uTime;
uniform vec2 uMouse;
uniform float uIntensity;
uniform vec3 uAccent;
uniform float uModeMatrix;
uniform float uModeNebula;
uniform float uShock;
uniform float uLayerScale;

varying vec3 vLocalPos;
varying vec3 vWorldPos;

void main() {
  vec3 midTeal = vec3(0.169, 0.357, 0.400);
  vec3 brandTeal = vec3(0.294, 0.498, 0.533);
  vec3 iceTeal = mix(vec3(0.498, 0.702, 0.737), uAccent, 0.5);
  vec3 pearlIce = vec3(0.710, 0.863, 0.890);

  float wMatrix = clamp(uModeMatrix, 0.0, 1.0);
  float wNebula = clamp(uModeNebula, 0.0, 1.0);

  float scanWave = 0.5 + 0.5 * sin(vLocalPos.y * 5.6 - uTime * 2.4 + vLocalPos.x * 2.8);
  float pulse = pow(scanWave, 2.4);

  vec3 mouseDir = normalize(vec3(uMouse.x, uMouse.y, 0.95));
  float vLen = length(vLocalPos);
  vec3 localDir = vLen > 1e-5 ? vLocalPos / vLen : vec3(0.0, 1.0, 0.0);
  float mouseAlign = pow(max(dot(localDir, mouseDir), 0.0), 2.4);

  float depthAtten = smoothstep(-1.25, 0.95, vWorldPos.z);

  vec3 color = mix(midTeal, iceTeal, 0.48 + pulse * 0.42 + wMatrix * 0.3);
  color = mix(color, brandTeal, wMatrix * 0.24 * (1.0 - pulse));
  color = mix(color, pearlIce, pulse * 0.55 + mouseAlign * 0.48 + uShock * 0.45);
  color *= clamp(uIntensity, 0.45, 1.45);

  float isOuterCage = uLayerScale > 1.0 ? 1.0 : 0.0;
  float baseVis = isOuterCage > 0.5
    ? mix(0.08, 0.72, wMatrix) + wNebula * 0.09
    : mix(0.42, 0.76, wMatrix) + wNebula * 0.16;

  float alpha = clamp(
    (baseVis + pulse * 0.36 + mouseAlign * 0.24 + uShock * 0.28) * (0.45 + 0.55 * depthAtten),
    0.05,
    0.96
  );
  gl_FragColor = vec4(color, alpha);
}
`;

/** Architectural Telemetry Node Constellation (Vertices on Geodesic Cage) */
export const NODE_VERTEX = /* glsl */ `
uniform float uTime;
uniform float uPixelRatio;
uniform float uModeMatrix;
uniform float uModeNebula;
uniform float uShock;

varying float vPulse;

void main() {
  float wMatrix = clamp(uModeMatrix, 0.0, 1.0);
  float wNebula = clamp(uModeNebula, 0.0, 1.0);
  float seed = fract(sin(dot(position, vec3(12.9898, 78.233, 37.719))) * 43758.5453);

  float expand = 1.0 + wMatrix * 0.03 + wNebula * 0.26 + uShock * 0.08;
  vec3 pos = position * expand;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  float dist = max(-mvPosition.z, 0.8);

  vPulse = 0.5 + 0.5 * sin(uTime * 2.8 + seed * 14.0);
  float baseSize = mix(4.2, 9.8, wMatrix) + wNebula * 2.2 + uShock * 3.5;
  gl_PointSize = clamp(baseSize * uPixelRatio * (5.2 / dist), 1.5, 22.0);
  gl_Position = projectionMatrix * mvPosition;
}
`;

export const NODE_FRAGMENT = /* glsl */ `
uniform float uIntensity;
uniform vec3 uAccent;
uniform float uModeMatrix;
uniform float uModeNebula;

varying float vPulse;

void main() {
  vec2 centered = gl_PointCoord - vec2(0.5);
  float dist = length(centered);
  // Crisp diamond reticle in Matrix mode, soft orb in Prism/Nebula.
  float manhattan = abs(centered.x) + abs(centered.y);
  float shapeDist = mix(dist, manhattan * 0.72, clamp(uModeMatrix, 0.0, 1.0));
  if (shapeDist > 0.5) discard;

  float halo = pow(max(1.0 - shapeDist * 2.0, 0.0), 1.8);
  float core = smoothstep(0.18, 0.0, shapeDist);

  vec3 brandTeal = vec3(0.294, 0.498, 0.533);
  vec3 iceTeal = mix(vec3(0.498, 0.702, 0.737), uAccent, 0.45);
  vec3 coolPearl = vec3(0.890, 0.953, 0.965);

  vec3 color = mix(brandTeal, iceTeal, 0.58 + vPulse * 0.35);
  color = mix(color, coolPearl, core * 0.88);
  color *= clamp(uIntensity, 0.5, 1.45);

  float modeVis = mix(0.32, 0.98, clamp(uModeMatrix, 0.0, 1.0)) + clamp(uModeNebula, 0.0, 1.0) * 0.32;
  float alpha = clamp((halo * 0.55 + core * 0.75) * (0.65 + 0.35 * vPulse) * modeVis, 0.06, 0.98);
  gl_FragColor = vec4(color, alpha);
}
`;

/** Architectural Hairline Orbital Tracks */
export const ORBIT_RING_VERTEX = /* glsl */ `
uniform float uModeNebula;
uniform float uShock;

varying vec3 vLocalPos;
varying vec3 vWorldPos;

void main() {
  float scale = 1.0 + clamp(uModeNebula, 0.0, 1.0) * 0.16 + uShock * 0.035;
  vec3 pos = position * scale;
  vLocalPos = pos;
  vec4 worldPos = modelMatrix * vec4(pos, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

export const ORBIT_RING_FRAGMENT = /* glsl */ `
uniform float uTime;
uniform float uSpeed;
uniform float uPhase;
uniform float uIntensity;
uniform vec3 uAccent;
uniform float uModeMatrix;
uniform float uModeNebula;
uniform float uShock;

varying vec3 vLocalPos;
varying vec3 vWorldPos;

const float PI = 3.14159265359;

float safeAtan(float y, float x) {
  return (abs(x) < 1e-5 && abs(y) < 1e-5) ? 0.0 : atan(y, x);
}

void main() {
  float theta = safeAtan(vLocalPos.y, vLocalPos.x);
  float normAngle = (theta + PI) / (2.0 * PI);

  // Fine architectural tick segmentation + dual opposing data packets.
  float ticks = smoothstep(-0.15, 0.65, sin(theta * 42.0));
  float headA = fract(uTime * uSpeed + uPhase);
  float headB = fract(headA + 0.5);

  float distA = abs(normAngle - headA);
  distA = min(distA, 1.0 - distA);
  float distB = abs(normAngle - headB);
  distB = min(distB, 1.0 - distB);

  float packet = max(exp(-distA * 18.0), exp(-distB * 24.0) * 0.72);

  vec3 midTeal = vec3(0.169, 0.357, 0.400);
  vec3 brandTeal = vec3(0.294, 0.498, 0.533);
  vec3 iceTeal = mix(vec3(0.498, 0.702, 0.737), uAccent, 0.45);
  vec3 coolPearl = vec3(0.890, 0.953, 0.965);

  float depthFade = smoothstep(-2.8, 2.2, vWorldPos.z);
  vec3 color = mix(midTeal, mix(iceTeal, brandTeal, uModeMatrix * 0.25), 0.56 + ticks * 0.34);
  color = mix(color, coolPearl, clamp(packet * 0.95 + uShock * 0.35, 0.0, 1.0));
  color *= clamp(uIntensity, 0.5, 1.45) * (1.0 + uModeNebula * 0.22);

  float baseRing = 0.30 + ticks * 0.26 + uModeMatrix * 0.12 + uModeNebula * 0.16;
  float alpha = clamp((baseRing + packet * 0.78 + uShock * 0.22) * (0.46 + 0.54 * depthFade), 0.18, 0.98);
  gl_FragColor = vec4(color, alpha);
}
`;

/** Interactive GPU Orbital Particle Constellation & Cyclone */
export const PARTICLE_VERTEX = /* glsl */ `
attribute vec3 aRandom;
attribute float aSize;
attribute float aTone;

uniform float uTime;
uniform vec2 uMouse;
uniform vec2 uHoverNdc;
uniform float uHoverActive;
uniform float uAspect;
uniform float uScroll;
uniform float uVelocity;
uniform float uPixelRatio;
uniform float uModeMatrix;
uniform float uModeNebula;
uniform float uShock;

varying float vTone;
varying float vAlpha;
varying float vRepulse;

void main() {
  float wMatrix = clamp(uModeMatrix, 0.0, 1.0);
  float wNebula = clamp(uModeNebula, 0.0, 1.0);

  float speedBoost = 1.0 + wNebula * 1.45;
  float swirlAngle = uTime * (0.11 + aRandom.x * 0.16) * speedBoost + aRandom.y * 6.2831853;
  float cosA = cos(swirlAngle);
  float sinA = sin(swirlAngle);

  vec3 p = position;
  p.xz = mat2(cosA, -sinA, sinA, cosA) * p.xz;
  p.y += sin(uTime * 0.7 + aRandom.z * 6.2831) * (0.09 + wNebula * 0.14);

  // Matrix Mode: snap into crisp tiered orbital strata.
  if (wMatrix > 0.01) {
    vec3 stepped = vec3(p.x, floor(p.y * 4.5 + 0.5) / 4.5, p.z);
    p = mix(p, stepped * 0.96, wMatrix);
  }

  // Nebula Mode: expanded dual-spiral cyclone.
  if (wNebula > 0.01) {
    float cylAngle = atan(p.z, p.x) + length(p.xz) * 0.55 - uTime * 0.35;
    vec3 cyclonePos = vec3(
      cos(cylAngle) * length(p.xz) * (1.28 + aRandom.z * 0.26),
      p.y * 0.72 + sin(cylAngle * 2.0 + uTime) * 0.24,
      sin(cylAngle) * length(p.xz) * (1.28 + aRandom.z * 0.26)
    );
    p = mix(p, cyclonePos, wNebula);
  }

  // Scroll-linked architectural dispersion + shockwave radial burst.
  float scrollEase = smoothstep(0.0, 1.0, clamp(uScroll, 0.0, 1.0));
  float radialSpread = mix(1.0, 2.25 + aRandom.z * 0.65, scrollEase) + uShock * 0.24;
  p *= radialSpread;
  p.y += scrollEase * (aRandom.x - 0.5) * 1.45;

  float velo = clamp(uVelocity, -1.5, 1.5);
  p.y -= velo * 0.16 * (0.4 + aRandom.z);
  p.x += uMouse.x * 0.18 * (0.35 + aRandom.y);
  p.y += uMouse.y * 0.15 * (0.35 + aRandom.x);

  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);

  // Screen-space cursor particle repulsion for direct interactive feel.
  float repulse = 0.0;
  if (uHoverActive > 0.005) {
    vec4 clipPos = projectionMatrix * mvPosition;
    vec2 ndc = clipPos.xy / max(clipPos.w, 0.001);
    vec2 toParticle = ndc - uHoverNdc;
    vec2 aspectDelta = vec2(toParticle.x * max(uAspect, 0.5), toParticle.y);
    float cDist = length(aspectDelta);
    repulse = smoothstep(0.42, 0.0, cDist) * clamp(uHoverActive, 0.0, 1.0);
    if (repulse > 0.001) {
      vec2 pushDir = cDist > 1e-4 ? aspectDelta / cDist : vec2(0.0, 1.0);
      mvPosition.xy += pushDir * repulse * 0.48;
      mvPosition.z += repulse * 0.24;
    }
  }

  float dist = max(-mvPosition.z, 0.8);
  float shimmer = 0.65 + 0.35 * sin(uTime * (1.4 + aRandom.x) + aRandom.y * 12.0);
  vTone = aTone;
  vRepulse = repulse;
  vAlpha = clamp(
    (0.52 + 0.56 * shimmer + wNebula * 0.34 + repulse * 0.38) * (1.0 - scrollEase * 0.2),
    0.24,
    1.0
  );

  float modeSize = 1.05 + wNebula * 0.68 + repulse * 0.52 + uShock * 0.25;
  float computedSize = aSize * modeSize * uPixelRatio * (7.2 / dist);
  gl_PointSize = clamp(computedSize, 2.0, 28.0);
  gl_Position = projectionMatrix * mvPosition;
}
`;

export const PARTICLE_FRAGMENT = /* glsl */ `
uniform float uIntensity;
uniform vec3 uAccent;

varying float vTone;
varying float vAlpha;
varying float vRepulse;

void main() {
  vec2 centered = gl_PointCoord - vec2(0.5);
  float dist = length(centered);
  if (dist > 0.5) discard;

  float halo = pow(max(1.0 - dist * 2.0, 0.0), 1.95);
  float core = smoothstep(0.22, 0.0, dist);

  vec3 midTeal = vec3(0.169, 0.357, 0.400);
  vec3 brandTeal = vec3(0.294, 0.498, 0.533);
  vec3 iceTeal = mix(vec3(0.498, 0.702, 0.737), uAccent, 0.48);
  vec3 pearlIce = vec3(0.710, 0.863, 0.890);

  vec3 color = mix(midTeal, mix(iceTeal, brandTeal, 0.24), smoothstep(0.0, 0.62, vTone));
  color = mix(color, pearlIce, smoothstep(0.52, 1.0, vTone) * 0.8 + core * 0.65);
  color = mix(color, vec3(0.93, 0.98, 1.0), clamp(vRepulse * 0.85, 0.0, 1.0));
  color *= clamp(uIntensity, 0.5, 1.45);

  float alpha = (halo * 0.72 + core * 0.68) * vAlpha;
  gl_FragColor = vec4(color, alpha);
}
`;

/** AmbientHorizonCanvas Perspective Architectural Grid / Contour Wave */
export const HORIZON_VERTEX = /* glsl */ `
uniform float uTime;
uniform vec2 uMouse;
uniform float uScroll;
uniform float uVelocity;
uniform float uIntensity;

varying vec2 vUv;
varying float vElevation;
varying vec2 vGridCoord;
varying float vViewDepth;

void main() {
  vUv = uv;
  vec3 pos = position;

  float veloAbs = clamp(abs(uVelocity), 0.0, 2.0);
  float t = uTime * (0.62 + veloAbs * 0.14);
  float scrollPhase = uScroll * 3.6;

  // Dual harmonic architectural contour wave + oblique ridge modulation.
  float waveA = sin(pos.x * 0.5 + t + scrollPhase * 0.55) * cos(pos.y * 0.46 - t * 0.76);
  float waveB = sin((pos.x * 0.36 - pos.y * 0.44) * 1.45 - t * 0.9) * 0.56;
  float waveC = cos(pos.x * 0.92 + pos.y * 0.74 + t * 0.42) * 0.18;
  float veloBoost = 1.0 + veloAbs * 0.38;

  // Pointer gravity mound + concentric ripple across the horizon plane.
  vec2 mouseWorld = vec2(uMouse.x * 6.0, uMouse.y * 3.6);
  float mouseDist = length(pos.xy - mouseWorld);
  float mouseLift = exp(-mouseDist * 0.38) * 0.65 + sin(mouseDist * 2.8 - uTime * 3.2) * exp(-mouseDist * 0.55) * 0.12;

  float elevation = ((waveA * 0.46 + waveB * 0.32 + waveC) * veloBoost + mouseLift) * clamp(uIntensity, 0.4, 1.5);
  pos.z += elevation;

  vElevation = elevation;
  vGridCoord = pos.xy * 1.42;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  vViewDepth = max(-mvPosition.z, 0.1);

  gl_Position = projectionMatrix * mvPosition;
}
`;

export const HORIZON_FRAGMENT = /* glsl */ `
uniform float uTime;
uniform vec2 uMouse;
uniform float uVelocity;
uniform float uIntensity;
uniform vec3 uAccent;

varying vec2 vUv;
varying float vElevation;
varying vec2 vGridCoord;
varying float vViewDepth;

void main() {
  // Primary + secondary anti-aliased architectural grid.
  vec2 fw = max(fwidth(vGridCoord), vec2(0.0006));
  vec2 gridFrac = abs(fract(vGridCoord - 0.5) - 0.5) / fw;
  float gridLine = 1.0 - min(min(gridFrac.x, gridFrac.y), 1.0);
  gridLine = smoothstep(0.0, 0.92, gridLine);

  vec2 subCoord = vGridCoord * 2.0;
  vec2 subFw = max(fwidth(subCoord), vec2(0.001));
  vec2 subFrac = abs(fract(subCoord - 0.5) - 0.5) / subFw;
  float subGrid = (1.0 - min(min(subFrac.x, subFrac.y), 1.0)) * smoothstep(11.0, 3.2, vViewDepth);

  // Intersecting luminous data pulse packets racing along orthogonal grid lanes.
  float veloSpeed = 1.0 + clamp(abs(uVelocity), 0.0, 2.0) * 0.85;
  float lanePhaseX = fract(vGridCoord.x * 0.18 - uTime * 0.28 * veloSpeed + floor(vGridCoord.y) * 0.37);
  float lanePhaseY = fract(vGridCoord.y * 0.18 + uTime * 0.24 * veloSpeed + floor(vGridCoord.x) * 0.53);
  float pulseX = exp(-min(lanePhaseX, 1.0 - lanePhaseX) * 26.0) * (1.0 - min(gridFrac.y, 1.0));
  float pulseY = exp(-min(lanePhaseY, 1.0 - lanePhaseY) * 26.0) * (1.0 - min(gridFrac.x, 1.0));
  float dataBeam = clamp(pulseX + pulseY, 0.0, 1.25);
  float beamCross = pulseX * pulseY * 2.4;

  // Glowing grid intersection nodes boosted along elevated crests.
  vec2 nodeFrac = abs(fract(vGridCoord + 0.5) - 0.5);
  float nodeDist = length(nodeFrac);
  float nodeGlow = smoothstep(0.14, 0.015, nodeDist) * smoothstep(-0.18, 0.65, vElevation);

  // Vivid topographic contour lines.
  float contour = 1.0 - smoothstep(0.0, 0.09, abs(fract(vElevation * 2.6) - 0.5));

  vec3 midTeal = vec3(0.169, 0.357, 0.400);
  vec3 brandTeal = vec3(0.294, 0.498, 0.533);
  vec3 iceTeal = mix(vec3(0.498, 0.702, 0.737), uAccent, 0.52);
  vec3 pearlIce = vec3(0.710, 0.863, 0.890);

  vec2 mouseUv = uMouse * 0.5 + 0.5;
  float mouseSpot = exp(-length(vUv - mouseUv) * 3.0);

  vec3 color = mix(midTeal, mix(iceTeal, brandTeal, 0.22), 0.52 + smoothstep(-0.22, 0.68, vElevation) * 0.42 + mouseSpot * 0.35);
  color = mix(color, pearlIce, clamp(nodeGlow * 0.82 + contour * 0.42 + dataBeam * 0.75 + mouseSpot * 0.32, 0.0, 1.0));
  color += vec3(0.93, 0.98, 1.0) * clamp(beamCross + dataBeam * 0.34, 0.0, 1.0);
  color *= clamp(uIntensity, 0.45, 1.5);

  // Smooth exponential depth fog + radial horizon fade into #0D1116.
  float depthFog = exp(-max(vViewDepth - 2.6, 0.0) * 0.14);
  float horizonFade = smoothstep(1.0, 0.56, vUv.y) * smoothstep(0.0, 0.18, vUv.y);
  float edgeFadeX = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x);
  float vignette = horizonFade * edgeFadeX * depthFog;

  float alpha = (
    gridLine * 0.66 +
    subGrid * 0.22 +
    nodeGlow * 0.88 +
    contour * 0.32 +
    dataBeam * 1.05
  ) * vignette;
  alpha *= (0.82 + 0.32 * mouseSpot);

  if (alpha < 0.004) discard;
  gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.96));
}
`;
