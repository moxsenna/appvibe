/**
 * Custom GLSL shaders for ProjectShaderPlane.
 *
 * Guarantees:
 * - Zero UV distortion and zero vertex displacement when idle (hoverState == 0,
 *   transition == 0, velocity ~ 0) so UI screenshots remain 100% razor-sharp.
 * - Crisp cursor-tracked studio glass sheen on hover and liquid-wave wipe transitions.
 */

export const PLANE_VERTEX = /* glsl */ `
uniform float uTime;
uniform float uHoverState;
uniform vec2 uHoverUv;
uniform float uVelocity;
uniform float uTransition;
uniform float uDistortionScale;

varying vec2 vUv;
varying float vDisplacement;

const float PI = 3.14159265359;

void main() {
  vUv = uv;
  vec3 pos = position;

  float dScale = clamp(uDistortionScale, 0.0, 2.5);
  float hover = clamp(uHoverState, 0.0, 1.0);
  float transBell = sin(clamp(uTransition, 0.0, 1.0) * PI);
  float velo = abs(uVelocity) < 0.003 ? 0.0 : clamp(uVelocity, -1.5, 1.5);

  if (dScale > 0.0001 && (hover > 0.0001 || transBell > 0.0001 || velo != 0.0)) {
    float dist = length(uv - uHoverUv);
    // Keep outer card border flush while center surface lifts & ripples toward pointer.
    float borderTaper = smoothstep(0.0, 0.14, uv.x) * smoothstep(1.0, 0.86, uv.x)
                      * smoothstep(0.0, 0.14, uv.y) * smoothstep(1.0, 0.86, uv.y);

    float dome = exp(-dist * dist * 4.8) * 0.056 * hover;
    float rippleA = sin(dist * 21.0 - uTime * 5.2) * exp(-dist * 3.4) * 0.016 * hover;
    float rippleB = cos((uv.x - uv.y) * 12.0 + uTime * 3.4) * exp(-dist * 4.2) * 0.006 * hover;
    float scrollFlex = sin(uv.y * PI) * velo * 0.022;
    float wipeWave = sin((uv.x * 0.68 + (1.0 - uv.y) * 0.32 - uTransition) * 13.0) * 0.019 * transBell;

    float disp = (dome + rippleA + rippleB + scrollFlex + wipeWave) * borderTaper * dScale;
    pos.z += disp;
    vDisplacement = disp;
  } else {
    vDisplacement = 0.0;
  }

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

export const PLANE_FRAGMENT = /* glsl */ `
uniform sampler2D uTextureCurrent;
uniform sampler2D uTextureNext;
uniform float uHasNext;
uniform float uTextureAspectCurrent;
uniform float uTextureAspectNext;
uniform float uPlaneAspect;
uniform float uTime;
uniform vec2 uHoverUv;
uniform float uHoverState;
uniform float uTransition;
uniform float uVelocity;
uniform float uDistortionScale;
uniform vec3 uAccentColor;

varying vec2 vUv;
varying float vDisplacement;

const float PI = 3.14159265359;

/** Matches CSS object-fit: cover; object-position: center top. */
vec2 computeCoverUv(vec2 uv, float planeAspect, float texAspect) {
  float safePlane = max(planeAspect, 0.01);
  float safeTex = max(texAspect, 0.01);
  vec2 res = uv;
  if (safePlane > safeTex) {
    float scaleY = safeTex / safePlane;
    res.y = 1.0 - (1.0 - uv.y) * scaleY;
  } else {
    float scaleX = safePlane / safeTex;
    res.x = (uv.x - 0.5) * scaleX + 0.5;
  }
  return clamp(res, vec2(0.0005), vec2(0.9995));
}

vec3 sampleWithMicroChroma(sampler2D tex, vec2 baseUv, vec2 chromaDelta) {
  float r = texture2D(tex, clamp(baseUv + chromaDelta, vec2(0.0005), vec2(0.9995))).r;
  float g = texture2D(tex, baseUv).g;
  float b = texture2D(tex, clamp(baseUv - chromaDelta, vec2(0.0005), vec2(0.9995))).b;
  return vec3(r, g, b);
}

void main() {
  float hover = clamp(uHoverState, 0.0, 1.0);
  float trans = clamp(uTransition, 0.0, 1.0);
  float transBell = sin(trans * PI);
  float velo = abs(uVelocity) < 0.003 ? 0.0 : clamp(uVelocity, -1.5, 1.5);
  float veloMag = abs(velo);
  float dScale = clamp(uDistortionScale, 0.0, 2.5);

  float activeEffect = clamp(hover + transBell, 0.0, 1.0);

  // Strict crisp-when-idle guarantee: untouched 1:1 screenshot sampling (even during scroll).
  if (activeEffect < 0.0005) {
    vec2 exactUv = computeCoverUv(vUv, uPlaneAspect, uTextureAspectCurrent);
    gl_FragColor = vec4(texture2D(uTextureCurrent, exactUv).rgb, 1.0);
    return;
  }

  vec2 delta = vUv - uHoverUv;
  float dist = length(delta);
  vec2 dir = dist > 1e-4 ? delta / dist : vec2(0.0);
  vec2 tangent = vec2(-dir.y, dir.x);

  // Richer liquid-wave refractive displacement on hover & transition wipe.
  float ripple = sin(dist * 26.0 - uTime * 5.8) * exp(-dist * 4.4);
  float swirl = cos(dist * 16.0 + uTime * 3.6) * exp(-dist * 5.6);
  vec2 distortOffset = (dir * ripple * 0.0076 + tangent * swirl * 0.0020) * hover;
  distortOffset.y += velo * 0.0014 * (vUv.y - 0.5) * hover;

  // Fluid diagonal wave-wipe envelope when imageSrc changes.
  float wipeWave = sin(vUv.y * 10.5 + uTime * 3.2) * 0.038 * transBell;
  float wipeAxis = vUv.x * 0.68 + (1.0 - vUv.y) * 0.32 + wipeWave;
  float wipeFront = trans * 1.24 - 0.12;
  float wipeBlend = uHasNext > 0.5 ? (1.0 - smoothstep(wipeFront - 0.11, wipeFront + 0.11, wipeAxis)) : 0.0;
  float wipeEdge = uHasNext > 0.5 ? exp(-abs(wipeAxis - wipeFront) * 24.0) * transBell : 0.0;

  distortOffset += vec2(0.0068, -0.0038) * wipeEdge;
  distortOffset *= dScale;

  vec2 uvDistorted = clamp(vUv + distortOffset, vec2(0.0), vec2(1.0));
  vec2 currentUv = computeCoverUv(uvDistorted, uPlaneAspect, uTextureAspectCurrent);

  // Micro-chromatic dispersion strictly bounded to outer edges & wipe wavefront.
  float edgeWeight = smoothstep(0.24, 0.85, length(vUv - 0.5) * 1.414);
  float chromaAmount = min(
    0.0024,
    (hover * edgeWeight * 0.0018 + wipeEdge * 0.0024) * min(dScale, 1.35)
  );
  vec2 chromaDir = length(dir) > 1e-4 ? normalize(dir * 0.75 + vec2(0.25, 0.0)) : vec2(1.0, 0.0);
  vec2 chromaDelta = chromaDir * chromaAmount;

  vec3 colorCurrent = sampleWithMicroChroma(uTextureCurrent, currentUv, chromaDelta);
  vec3 finalColor = colorCurrent;

  if (uHasNext > 0.5 && wipeBlend > 0.0005) {
    vec2 nextUv = computeCoverUv(uvDistorted, uPlaneAspect, uTextureAspectNext);
    vec3 colorNext = sampleWithMicroChroma(uTextureNext, nextUv, chromaDelta);
    finalColor = mix(colorCurrent, colorNext, wipeBlend);
  }

  // Crisp cursor-tracked studio glass sheen + holographic cyan rim visible on both dark & light UIs.
  float diag = dot(delta, normalize(vec2(0.76, -0.65)));
  float glassStreak = exp(-diag * diag * 54.0) * exp(-dist * 1.85) * hover;
  float specularCore = exp(-dist * dist * 9.5) * hover;
  float softBloom = exp(-dist * 3.4) * hover;
  float ridgeSheen = max(vDisplacement, 0.0) * 0.95 * hover;
  float edgeBox = max(abs(vUv.x - 0.5), abs(vUv.y - 0.5));
  float borderRim = smoothstep(0.46, 0.5, edgeBox) * hover;

  vec3 holoRim = mix(uAccentColor, vec3(0.710, 0.863, 0.890), 0.42);
  // Subtle cool-slate contrast balance ensures crisp specular streak shows even over bright white UI cards.
  finalColor = mix(finalColor, finalColor * vec3(0.94, 0.97, 0.985), softBloom * 0.16);
  finalColor += mix(uAccentColor, vec3(0.95, 0.985, 1.0), 0.62) * (glassStreak * 0.22 + specularCore * 0.14);
  finalColor += holoRim * (ridgeSheen * 0.55 + borderRim * 0.28);
  finalColor += mix(uAccentColor, vec3(0.95, 0.985, 1.0), 0.45) * (wipeEdge * 0.26);

  gl_FragColor = vec4(clamp(finalColor, 0.0, 1.0), 1.0);
}
`;
