// Sculpts the chibi AppVibe owner and writes public/models/owner-chibi.glb
//   node scripts/character/build-owner.mjs
// Y up, character faces +Z. "L" is the character's left (+X).
import { mkdirSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";
import { V, clamp, smoothstep, smin, smax, sphere, ellipsoid, cone, roundBox, gradient, march, mesh, grid, orient, relaxNormals } from "./sdf.mjs";
import { writeGlb } from "./glb.mjs";

const { add, sub, mul, dot, cross, len, norm, lerp } = V;
const hex = (h) => [1, 3, 5].map((i) => {
  const c = parseInt(h.slice(i, i + 2), 16) / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
});
const mir = (p) => [-p[0], p[1], p[2]];
const abs = (p) => [Math.abs(p[0]), p[1], p[2]];
const gauss = (d, s) => Math.exp(-(d * d) / (s * s));
const noise = (p) => // cheap smooth pseudo noise, -1..1
  (Math.sin(p[0] * 9.1 + p[1] * 13.7 + 1.3) + Math.sin(p[1] * 17.3 - p[2] * 11.9 + 0.7) + Math.sin(p[2] * 15.1 + p[0] * 19.7 + 2.1)) / 3;

/* ------------------------------------------------------------------ layout */
// Face proportions are measured from the founder photo (hairline 0, chin 1):
// brows .31, eyes .42, nose base .64, mouth .78; nose 31% and mouth 38% of face width.
const EYE = [0.174, 1.785, 0], EYE_R = 0.098; // z is fitted to the skull below
const SHOULDER = [0.262, 1.1, -0.01], ELBOW = [0.43, 0.925, -0.015], WRIST = [0.578, 0.768, 0.02];
const HIP = [0.122, 0.57, 0], KNEE = [0.135, 0.345, 0.012], ANKLE = [0.142, 0.115, -0.015];
const MOUTH = [0, 1.492], MOUTH_W = 0.133;

/* -------------------------------------------------------------------- head */
const skull = (p) => {
  let d = ellipsoid(p, [0, 1.92, -0.035], [0.385, 0.425, 0.44]);
  d = smin(d, ellipsoid(p, [0, 1.66, 0.05], [0.318, 0.365, 0.365]), 0.15);
  const q = abs(p);
  d = smin(d, sphere(q, [0.205, 1.675, 0.18], 0.145), 0.1); // cheekbones
  d = smin(d, sphere(q, [0.135, 1.49, 0.12], 0.115), 0.13); // jaw corners
  d = smin(d, ellipsoid(p, [0, 1.378, 0.205], [0.12, 0.085, 0.12]), 0.12); // chin
  return d;
};
// Keep the hair fit and upper face anchored to the original skull.
const faceShape = (p) => {
  const [x, y, z] = p;
  if (y >= 1.82) return skull(p);
  const cheek = smoothstep(0.16, 0.32, Math.abs(x)) * gauss(y - 1.64, 0.125) * (1 - smoothstep(1.67, 1.82, y));
  const chin = 1 - smoothstep(1.25, 1.485, y);
  const jaw = skull([x * (1 + 0.028 * cheek + 0.035 * chin), y + 0.032 * chin, z]);
  const tip = ellipsoid(p, [0, 1.345, 0.186], [0.121, 0.082, 0.112]);
  return smin(jaw, tip, 0.098);
};
const lipY = (x) => {
  const t = x / MOUTH_W;
  return MOUTH[1] + 0.006 * t * t + 0.002 * t - 0.0025 * gauss(t, 0.16);
};
const surfZ = (f, x, y) => march(f, [x, y, 1], [0, 0, -1])[2];
EYE[2] = surfZ(skull, EYE[0], EYE[1]) - EYE_R + 0.014;
const NOSE_Z = surfZ(skull, 0, 1.625);
const mouthCorner = [MOUTH_W, lipY(MOUTH_W), surfZ(faceShape, MOUTH_W, lipY(MOUTH_W))];
// Continuous relief on the face surface. The lip rolls fade out before the
// corners, leaving the cheek and chin on the same uninterrupted surface.
const mouthRelief = ([x, y, z]) => {
  if (z < 0.15 || y > 1.59 || y < 1.32 || Math.abs(x) > 0.28) return 0;
  const t = Math.abs(x) / MOUTH_W, dy = y - lipY(x);
  const fade = smoothstep(0.15, 0.27, z) * (1 - smoothstep(1.55, 1.59, y))
    * smoothstep(1.32, 1.38, y) * (1 - smoothstep(0.22, 0.28, Math.abs(x)));
  const base = 0.011 * gauss(x, 0.144) * gauss(y - 1.48, 0.087);
  const bow = 0.019 - 0.003 * gauss(t, 0.16);
  const upper = 0.008 * gauss(dy - bow, 0.022) * gauss(t, 0.74);
  const lower = 0.011 * gauss(dy + 0.02, 0.025) * gauss(t, 0.59);
  const corner = 0.003 * gauss(t - 1, 0.13) * gauss(dy, 0.016);
  return fade * (base + upper + lower - corner);
};
const head = (p) => {
  const q = abs(p);
  let d = faceShape(p);
  if (d < 0.35) {
    // brow ridge, nose, lips
    d = smin(d, cone(q, [0.06, 1.9, 0.36], [0.235, 1.905, 0.27], 0.05, 0.04), 0.07);
    d = smax(d, -ellipsoid(q, [EYE[0], EYE[1] + 0.004, EYE[2] + 0.112], [0.109, 0.041, 0.083]), 0.03);
    d = smin(d, cone(p, [0, 1.835, NOSE_Z - 0.035], [0, 1.66, NOSE_Z + 0.033], 0.03, 0.043), 0.05);
    d = smin(d, ellipsoid(p, [0, 1.632, NOSE_Z + 0.048], [0.046, 0.044, 0.041]), 0.033);
    d = smin(d, ellipsoid(q, [0.068, 1.622, NOSE_Z + 0.01], [0.042, 0.036, 0.036]), 0.041);
    d = smax(d, -ellipsoid(q, [0.052, 1.6, NOSE_Z + 0.048], [0.018, 0.009, 0.016]), 0.009);
    d -= mouthRelief(p);
  }
  // ears
  const e = [q[0], q[1] - (q[2] + 0.03) * 0.25, q[2]];
  let ear = ellipsoid(e, [0.385, 1.655, -0.035], [0.052, 0.115, 0.08]);
  ear = smax(ear, -ellipsoid(e, [0.435, 1.667, -0.012], [0.038, 0.075, 0.047]), 0.02);
  ear = smin(ear, sphere(e, [0.38, 1.65, 0.022], 0.022), 0.02);
  d = smin(d, ear, 0.03);
  // neck
  return smin(d, cone(p, [0, 1.08, -0.04], [0, 1.45, -0.035], 0.142, 0.13), 0.05);
};

/* -------------------------------------------------------------------- hair */
const CR = [0, 1.9, -0.035];
const hp = (x, y, z, h) => {
  const d = norm([x, y, z]);
  return add(march(skull, add(CR, mul(d, 1.2)), mul(d, -1)), mul(d, h));
};
const locks = [];
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
/** Smooth tapered lock through directions [x,y,z,height,radius]. */
const lock = (ctrl) => {
  const pts = ctrl.map((c) => ({ p: hp(-c[0], c[1], c[2], c[3]), r: c[4] }));
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 0; s < 4; s++) {
      const t = s / 4, t2 = t * t, t3 = t2 * t;
      const cr = (A, Bb, C, D) => 0.5 * (2 * Bb + (C - A) * t + (2 * A - 5 * Bb + 4 * C - D) * t2 + (3 * Bb - A - 3 * C + D) * t3);
      out.push({ p: [0, 1, 2].map((k) => cr(a.p[k], b.p[k], c.p[k], d.p[k])), r: b.r + (c.r - b.r) * t });
    }
  }
  out.push(pts.at(-1));
  const mid = out.reduce((s, o) => add(s, mul(o.p, 1 / out.length)), [0, 0, 0]);
  locks.push({ pts: out, mid, rad: Math.max(...out.map((o) => len(sub(o.p, mid)) + o.r)) });
};
// Side part on the character's left (+X); front volume sweeps across to -X. (Mirrored in lock().)
for (let i = 0; i < 9; i++) {
  const u = i / 8, z = 0.74 - u * 1.3, j = () => rnd() * 0.03;
  const lift = 0.035 + 0.045 * (1 - u);
  lock([
    [-0.33 + j(), 0.84, z - 0.03, 0.0, 0.035],
    [-0.12 + j(), 1.0, z + j(), lift + 0.012, 0.062],
    [0.25, 0.96, z - 0.02 + j(), lift + 0.008, 0.062],
    [0.62, 0.72, z - 0.1 + j(), lift * 0.75, 0.055],
    [0.88, 0.38, z * 0.8 - 0.12 + j(), 0.05, 0.05],
    [0.97, 0.02 - u * 0.1, z * 0.62 - 0.14, 0.02, 0.018],
  ]);
}
for (let i = 0; i < 7; i++) {
  const z = 0.52 - (i / 6) * 1.1, j = () => rnd() * 0.03;
  lock([
    [-0.3, 0.86, z, 0.0, 0.035],
    [-0.52 + j(), 0.74, z - 0.02, 0.04, 0.056],
    [-0.76, 0.5 + j(), z * 0.85 - 0.05, 0.036, 0.052],
    [-0.93, 0.2, z * 0.7 - 0.08 + j(), 0.042, 0.048],
    [-0.98, -0.1, z * 0.6 - 0.1, 0.018, 0.018],
  ]);
}
for (let i = 0; i < 9; i++) { // back of the head
  const x = -0.8 + (i / 8) * 1.6;
  lock([
    [x * 0.3, 0.95, -0.35, 0.02, 0.05],
    [x * 0.65, 0.6, -0.8, 0.045, 0.06],
    [x * 0.9, 0.12, -0.95, 0.035, 0.056],
    [x * 0.9, -0.3, -0.92, 0.018, 0.045],
    [x * 0.85, -0.62 + rnd() * 0.04, -0.85, 0.0, 0.015],
  ]);
}
// a few loose accents falling over the hairline
lock([[-0.3, 0.88, 0.62, 0.03, 0.03], [0.02, 0.9, 0.78, 0.075, 0.042], [0.4, 0.72, 0.8, 0.055, 0.036], [0.68, 0.42, 0.7, 0.024, 0.008]]);

const hair = (p) => {
  const s = skull(p);
  if (s > 0.3) return s - 0.16;
  // tilted plane from the high hairline down to the nape
  const cut = 0.8 * (p[1] - 2.135) - 0.6 * (p[2] - 0.33);
  let d = smax(s - 0.036, -cut, 0.03);
  const q = abs(p);
  // the forehead runs high up to the parting; the other temple is covered by the sweep
  d = smax(d, -ellipsoid(p, [0.17, 2.1, 0.36], [0.135, 0.13, 0.16]), 0.04);
  d = smax(d, -ellipsoid(p, [-0.2, 2.05, 0.38], [0.1, 0.1, 0.13]), 0.04);
  d = smin(d, smax(s - 0.03, ellipsoid(q, [0.37, 1.83, 0.075], [0.11, 0.2, 0.085]), 0.025), 0.06);
  d = smin(d, ellipsoid(q, [0.375, 1.885, -0.03], [0.095, 0.17, 0.2]), 0.07); // sideburns
  let l = 9;
  for (const k of locks) {
    const b = len(sub(p, k.mid)) - k.rad;
    if (b > Math.min(l, d) + 0.05) continue;
    let m = 9;
    for (let i = 0; i < k.pts.length - 1; i++) m = Math.min(m, cone(p, k.pts[i].p, k.pts[i + 1].p, k.pts[i].r, k.pts[i + 1].r));
    l = smin(l, m, 0.018);
  }
  d = smin(d, l, 0.035);
  // keep ears clear
  return smax(d, -ellipsoid(q, [0.45, 1.64, -0.035], [0.08, 0.11, 0.08]), 0.025);
};

const browPts = [[0.072, 1.883, 0.006], [0.13, 1.897, 0.019], [0.202, 1.905, 0.022], [0.25, 1.893, 0.016], [0.299, 1.846, 0.002]].map(
  ([x, y, r]) => ({ p: [x, y, surfZ(head, x, y)], r }),
);
const browCurve = Array.from({ length: 21 }, (_, i) => {
  const u = (i / 20) * 4, k = Math.min(3, Math.floor(u)), t = u - k;
  const g = (n) => browPts[clamp(n, 0, 4)], h = (a, b, c, d) =>
    0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3);
  return { p: [0, 1, 2].map((n) => h(g(k - 1).p[n], g(k).p[n], g(k + 1).p[n], g(k + 2).p[n])), r: h(g(k - 1).r, g(k).r, g(k + 1).r, g(k + 2).r) };
});

/* -------------------------------------------------------------------- body */
const armT = (p) => { // distance along the arm (shoulder = 0) and away from its axis
  const a = norm(sub(WRIST, SHOULDER)), r = sub(p, SHOULDER), t = dot(r, a);
  return [t, len(sub(r, mul(a, t)))];
};
const ARM_L = len(sub(WRIST, SHOULDER)), ELB_T = armT(ELBOW)[0];
const shirt = (p0) => {
  const p = abs(p0);
  let d = ellipsoid(p, [0, 0.985, 0.005], [0.262, 0.235, 0.19]);
  d = smin(d, cone(p, [0, 1.105, -0.01], [0.2, 1.105, -0.01], 0.115, 0.1), 0.07);
  d = smin(d, ellipsoid(p, [0, 0.775, 0.012], [0.25, 0.16, 0.192]), 0.09);
  d = smin(d, cone(p, [0, 1.09, -0.03], [0, 1.13, -0.035], 0.165, 0.13), 0.06);
  let arm = cone(p, SHOULDER, ELBOW, 0.098, 0.083);
  arm = smin(arm, cone(p, ELBOW, WRIST, 0.083, 0.072), 0.03);
  const [t, r] = armT(p);
  if (r < 0.2 && t > 0) {
    const w = smoothstep(0.05, 0.13, t) * (1 - smoothstep(ARM_L - 0.09, ARM_L - 0.05, t));
    arm += w * 0.0048 * Math.sin(t * 74 + p[2] * 34 + Math.sin(p[0] * 27 + p[2] * 19) * 1.9) * (0.2 + 0.8 * gauss(t - ELB_T, 0.075));
    arm = smax(arm, t - ARM_L - 0.012, 0.018);
    arm -= 0.007 * smoothstep(ARM_L - 0.062, ARM_L - 0.052, t); // cuff
  }
  d = smin(d, arm, 0.045);
  // soft diagonal drag folds and blousing above the belt
  if (d < 0.1) {
    const side = smoothstep(0.05, 0.2, p[0]);
    d += 0.005 * side * Math.sin(p[1] * 62 - p[0] * 40 + p[2] * 14) * gauss(p[1] - 0.8, 0.12) * (r > 0.13 ? 1 : 0);
    d += 0.003 * noise(mul(p0, 1.4));
  }
  return smax(d, 0.69 - p[1], 0.03);
};
const pants = (p0) => {
  const p = abs(p0);
  let d = ellipsoid(p, [0, 0.62, 0.0], [0.242, 0.15, 0.188]);
  let leg = cone(p, HIP, KNEE, 0.126, 0.106);
  leg = smin(leg, cone(p, KNEE, ANKLE, 0.106, 0.101), 0.04);
  leg += 0.0028 * Math.sin(p[1] * 85 + p[2] * 22 + p[0] * 15) * (gauss(p[1] - 0.17, 0.07) + 0.6 * gauss(p[1] - 0.35, 0.05));
  leg = smax(leg, 0.095 - p[1], 0.018);
  leg -= 0.007 * (1 - smoothstep(0.138, 0.148, p[1])); // turn-up
  d = smin(d, leg, 0.05);
  return smax(d, p[1] - 0.7, 0.02);
};
const SHOE = [0.15, 0, 0.055];
const footOutline = (p, r) => {
  const q = [Math.abs(p[0]) - SHOE[0], 0, p[2] - SHOE[2]];
  return cone(q, [-0.004, 0, -0.095], [0.008, 0, 0.115], 0.084 + r, 0.102 + r);
};
const sole = (p) => {
  const o = footOutline(p, 0.006), y = Math.abs(p[1] - 0.027) - 0.027;
  return smax(o, y, 0.016) - 0.001;
};
const shoe = (p0) => {
  const p = abs(p0);
  let d = ellipsoid(p, [0.157, 0.05, 0.155], [0.1, 0.082, 0.118]);
  d = smin(d, ellipsoid(p, [0.147, 0.07, -0.02], [0.088, 0.1, 0.108]), 0.06);
  d = smin(d, cone(p, [0.148, 0.11, 0.035], [0.155, 0.075, 0.14], 0.066, 0.056), 0.04); // tongue ridge
  return smax(smax(d, footOutline(p0, -0.001), 0.02), 0.035 - p[1], 0.008);
};

/* ------------------------------------------------------------------- hands */
const F = norm(sub(WRIST, ELBOW)), N = norm(cross([0, 0, 1], F)); // forward, back-of-hand... flipped below
const PALM_N = N[0] < 0 ? N : mul(N, -1);
const hf = (f, n, z) => add(WRIST, add(add(mul(F, f), mul(PALM_N, n)), [0, 0, z]));
const FINGERS = [
  ["thumb", hf(0.05, 0.012, 0.052), hf(0.09, 0.022, 0.088), hf(0.14, 0.03, 0.1), 0.026, 0.021],
  ["index", hf(0.13, 0, 0.044), hf(0.183, 0.008, 0.05), hf(0.226, 0.026, 0.051), 0.0225, 0.0185],
  ["middle", hf(0.135, 0, 0.012), hf(0.193, 0.01, 0.014), hf(0.24, 0.03, 0.013), 0.0225, 0.0185],
  ["ring", hf(0.13, 0, -0.02), hf(0.185, 0.012, -0.022), hf(0.228, 0.034, -0.023), 0.0215, 0.018],
  ["pinky", hf(0.12, 0, -0.049), hf(0.163, 0.012, -0.056), hf(0.198, 0.032, -0.058), 0.0195, 0.0165],
];
const hand = (p0) => {
  const p = abs(p0);
  const r = sub(p, hf(0.083, 0, 0));
  let d = roundBox([dot(r, F), dot(r, PALM_N), r[2]], [0.062, 0.03, 0.066], 0.029);
  d = smin(d, cone(p, WRIST, hf(0.06, 0, 0), 0.05, 0.04), 0.03);
  d = smin(d, ellipsoid(p, hf(0.065, 0.016, 0.04), [0.035, 0.035, 0.03]), 0.02);
  let fs = 9;
  for (const [n, a, b, c, ra, rc] of FINGERS) {
    const f = Math.min(cone(p, a, b, ra, (ra + rc) / 2), cone(p, b, c, (ra + rc) / 2, rc));
    fs = smin(fs, f, n === "thumb" ? 0.001 : 0.006);
  }
  return smin(d, fs, 0.018);
};

/* --------------------------------------------------------------- skeleton */
const bones = [];
const bone = (name, parent, pos) => bones.push({ name, parent, pos });
bone("root", null, [0, 0, 0]);
bone("hips", "root", [0, 0.64, 0]);
bone("spine", "hips", [0, 0.76, 0]);
bone("chest", "spine", [0, 0.94, 0]);
bone("neck", "chest", [0, 1.18, -0.035]);
bone("head", "neck", [0, 1.36, -0.03]);
bone("jaw", "head", [0, 1.56, 0.08]);
for (const [s, k] of [["L", 1], ["R", -1]]) {
  const m = (p) => [p[0] * k, p[1], p[2]];
  bone("eye" + s, "head", m(EYE));
  bone("lidUpper" + s, "head", m(EYE));
  bone("lidLower" + s, "head", m(EYE));
  bone("brow" + s, "head", m(browPts[2].p));
  bone("browInner" + s, "brow" + s, m(browPts[0].p));
  bone("cheek" + s, "head", m([0.2, 1.61, 0.35]));
  bone("mouth" + s, "head", m(mouthCorner));
  bone("clavicle" + s, "chest", m([0.08, 1.1, -0.01]));
  bone("upperArm" + s, "clavicle" + s, m(SHOULDER));
  bone("forearm" + s, "upperArm" + s, m(ELBOW));
  bone("hand" + s, "forearm" + s, m(WRIST));
  for (const [n, a, b] of FINGERS) {
    bone(n + "1" + s, "hand" + s, m(a));
    bone(n + "2" + s, n + "1" + s, m(b));
  }
  bone("thigh" + s, "hips", m(HIP));
  bone("shin" + s, "thigh" + s, m(KNEE));
  bone("foot" + s, "shin" + s, m(ANKLE));
  bone("toe" + s, "foot" + s, m([0.155, 0.04, 0.14]));
}
bone("hairFront", "head", hp(-0.1, 0.95, 0.72, 0.03));

/* ----------------------------------------------------------------- weights */
const side = (p) => (p[0] >= 0 ? "L" : "R");
const mix = (a, b, t) => {
  const o = {};
  for (const k in a) o[k] = (o[k] ?? 0) + a[k] * (1 - t);
  for (const k in b) o[k] = (o[k] ?? 0) + b[k] * t;
  return o;
};
const wHead = (p) => {
  const r = Math.hypot(p[0], p[2] + 0.035);
  if (p[1] < 1.4 && r < 0.2) {
    const h = smoothstep(1.22, 1.35, p[1]);
    const n = smoothstep(1.1, 1.2, p[1]);
    return mix(mix({ chest: 1 }, { neck: 1 }, n), { head: 1 }, Math.max(h, smoothstep(0.16, 0.2, r)));
  }
  const s = side(p), q = abs(p), o = {};
  if (p[2] > 0.1) {
    const c = bones.find((b) => b.name === "mouthL").pos, ck = bones.find((b) => b.name === "cheekL").pos;
    o["mouth" + s] = 0.85 * gauss(len(sub(q, c)), 0.075);
    o["cheek" + s] = 0.6 * gauss(len(sub(q, ck)), 0.1);
    o.jaw = 0.8 * (1 - smoothstep(lipY(p[0]) - 0.03, lipY(p[0]) + 0.006, p[1])) * gauss(p[0], 0.16) * (1 - o["mouth" + s]);
  }
  const sum = Object.values(o).reduce((a, b) => a + b, 0);
  o.head = Math.max(0, 1 - sum);
  return o;
};
const wTorso = (p) => {
  const a = mix({ hips: 1 }, { spine: 1 }, smoothstep(0.68, 0.82, p[1]));
  return mix(a, { chest: 1 }, smoothstep(0.82, 0.98, p[1]));
};
const wShirt = (p) => {
  const s = side(p), q = abs(p), [t, r] = armT(q);
  let m = smoothstep(-0.05, 0.075, t) * (1 - smoothstep(0.115, 0.17, r));
  let body = wTorso(p);
  body = mix(body, { ["clavicle" + s]: 1 }, 0.7 * smoothstep(0.1, 0.2, q[0]) * smoothstep(1.0, 1.12, p[1]));
  const arm = mix({ ["upperArm" + s]: 1 }, { ["forearm" + s]: 1 }, smoothstep(ELB_T - 0.055, ELB_T + 0.055, t));
  return mix(body, arm, m);
};
const wPants = (p) => {
  const s = side(p), q = abs(p);
  const leg = mix({ ["shin" + s]: 1 }, { ["thigh" + s]: 1 }, smoothstep(KNEE[1] - 0.055, KNEE[1] + 0.055, p[1]));
  const h = 1 - smoothstep(0.46, 0.64, p[1] + 0.25 * Math.max(0, 0.06 - q[0]));
  return mix({ hips: 1 }, leg, h);
};
const wShoe = (p) => mix({ ["foot" + side(p)]: 1 }, { ["toe" + side(p)]: 1 }, smoothstep(0.1, 0.18, p[2]));
const wHand = (p) => {
  const s = side(p), q = abs(p), f = dot(sub(q, WRIST), F);
  const o = {};
  let best = 9, sel;
  for (const [n, a, b, c] of FINGERS) {
    const d = Math.min(cone(q, a, b, 0, 0), cone(q, b, c, 0, 0));
    if (d < best) { best = d; sel = [n, a, b, c]; }
  }
  const [n, a, b, c] = sel;
  const ab = norm(sub(b, a)), bc = norm(sub(c, b));
  const base = smoothstep(-0.018, 0.014, dot(sub(q, a), ab)) * (1 - smoothstep(0.026, 0.036, best));
  const tip = smoothstep(-0.013, 0.013, dot(sub(q, b), norm(add(ab, bc))));
  o["hand" + s] = 1 - base;
  o[n + "1" + s] = base * (1 - tip);
  o[n + "2" + s] = base * tip;
  return mix({ ["forearm" + s]: 1 }, o, smoothstep(-0.03, 0.01, f));
};
const wHair = (p) => mix({ head: 1 }, { hairFront: 1 }, 0.6 * smoothstep(0.12, 0.4, p[2]) * smoothstep(2.12, 2.3, p[1]));
const wBrow = (p) => mix({ ["brow" + side(p)]: 1 }, { ["browInner" + side(p)]: 1 }, 1 - smoothstep(0.07, 0.14, Math.abs(p[0])));
const only = (b) => () => ({ [b]: 1 });
const sided = (b) => (p) => ({ [b + side(p)]: 1 });

/* --------------------------------------------------------------- ambient occlusion */
const world = (p) => {
  let d = Math.min(head(p), p[1]);
  if (p[1] > 1.25) d = Math.min(d, hair(p));
  if (p[1] < 1.45 && p[1] > 0.5) d = Math.min(d, shirt(p));
  if (p[1] < 0.9) d = Math.min(d, pants(p), hand(p));
  if (p[1] < 0.4) d = Math.min(d, shoe(p), sole(p));
  return d;
};
const ao = (p, n) => {
  let o = 0;
  for (const [h, w] of [[0.025, 0.9], [0.06, 0.7], [0.12, 0.45], [0.22, 0.22]])
    o += (w * Math.max(0, h - world(add(p, mul(n, h))))) / h;
  return clamp(1 - o * 0.62, 0.12, 1);
};

const parts = {};
// Every task is sculpted on its own worker; the main thread only assembles the file.
const tasks = [];
const task = (fn) => tasks.push(fn);
const put = (mat, m, wei, col, { occl = true, tint = [1, 1.12, 1.18] } = {}) => {
  m.col = m.pos.map((p, i) => {
    const c = typeof col === "function" ? col(p, m.nor[i], i) : col;
    const a = occl ? ao(p, m.nor[i]) : 1;
    return c.map((x, k) => x * a ** tint[k]);
  });
  m.wei = m.pos.map(wei);
  (parts[mat] ??= []).push(m);
};
const mirror = (m) => ({
  pos: m.pos.map(mir),
  nor: m.nor.map(mir),
  tris: m.tris.map(([a, b, c]) => [a, c, b]),
});
const both = (mat, m, wei, col, o) => {
  const r = mirror(m);
  put(mat, m, wei, col, o);
  put(mat, r, wei, col, o);
};
const W1 = [1, 1, 1];

/* ------------------------------------------------------------------- skin */
const SKIN = hex("#c17c50"), BLUSH = hex("#cf6148"), LIP = hex("#ac6059"), WARM = hex("#c66f49"), STUBBLE = hex("#a9704f");
// Sample both sides of the lid/cheek seam in the same lighting field.
const socketBlend = (p) => {
  const d = sub(abs(p), EYE);
  return smoothstep(-0.04, 0.012, d[2]) * smoothstep(0.012, 0.076, Math.abs(p[0]))
    * (1 - smoothstep(0.11, 0.139, Math.hypot(d[0], d[1])));
};
// Split shared edges only where a nostril or the lip border needs finer sampling.
// Cache the midpoint on both adjacent triangles to keep the skin watertight.
const refineFeatures = (face) => {
  const { pos, nor } = face, midpoints = new Map();
  const midpoint = (i, j) => {
    const key = Math.min(i, j) * 65536 + Math.max(i, j);
    if (midpoints.has(key)) return midpoints.get(key);
    let p = lerp(pos[i], pos[j], 0.5);
    const [x, y, z] = p;
    if (z < 0.28 || !(Math.hypot((Math.abs(x) - 0.056) / 0.051, (y - 1.604) / 0.034) < 1 ||
      Math.hypot(x / MOUTH_W, (y - MOUTH[1]) / 0.054) < 1)) return -1;
    for (let k = 0; k < 2; k++) p = sub(p, mul(gradient(head, p), head(p)));
    const index = pos.push(p) - 1;
    nor.push(gradient(head, p, 0.003));
    midpoints.set(key, index);
    return index;
  };
  face.tris = face.tris.flatMap(([a, b, c]) => {
    const ab = midpoint(a, b), bc = midpoint(b, c), ca = midpoint(c, a);
    if (ab >= 0 && bc >= 0 && ca >= 0) return [[a, ab, ca], [ab, b, bc], [bc, c, ca], [ab, bc, ca]];
    if (ab < 0 && bc < 0 && ca < 0) return [[a, b, c]];
    // Rotate to put the first split after an unsplit edge.
    const split = (i, j, k, ij, jk) => jk < 0
      ? [[i, ij, k], [ij, j, k]]
      : [[i, ij, k], [ij, j, jk], [ij, jk, k]];
    if (ab >= 0 && ca < 0) return split(a, b, c, ab, bc);
    if (bc >= 0 && ab < 0) return split(b, c, a, bc, ca);
    return split(c, a, b, ca, ab);
  });
};
const socketNormal = ([x, y]) => gradient(skull, [x, y, surfZ(skull, x, y)]);
const skinCol = (p) => {
  const q = abs(p);
  let c = SKIN;
  c = lerp(c, mul(SKIN, 1.12), smoothstep(1.95, 2.15, p[1]) * 0.6);
  c = lerp(c, STUBBLE, 0.3 * gauss(len(sub(p, [0, 1.42, 0.33])), 0.15));
  c = lerp(c, BLUSH, 0.26 * gauss(len(sub(q, [0.235, 1.615, 0.33])), 0.1));
  c = lerp(c, WARM, 0.55 * gauss(len(sub(p, [0, 1.625, NOSE_Z + 0.08])), 0.07));
  c = lerp(c, BLUSH, 0.45 * smoothstep(0.37, 0.43, q[0]) * (p[1] > 1.5 ? 1 : 0));
  // Shared orbital tint across the seam between the lids and surrounding skin.
  if (p[2] > 0.2) {
    const x = (q[0] - EYE[0]) / 0.112, y = (p[1] - EYE[1]) / 0.066;
    const shade = 0.55 * Math.exp(-x * x - y * y) + 0.2 * gauss(x + 0.76, 0.37) * gauss(y, 0.73);
    c = lerp(c, hex("#713e2c"), shade);
    const nostril = gauss((p[1] - 1.601) + 0.1 * (q[0] - 0.052), 0.008) * gauss(q[0] - 0.052, 0.021);
    c = lerp(c, hex("#331917"), 0.91 * nostril);
    c = lerp(c, hex("#592c23"), 0.94 * gauss(q[0] - MOUTH_W, 0.02) * gauss(p[1] - lipY(p[0]), 0.011));
  }
  if (p[2] > 0.25 && q[0] < MOUTH_W + 0.01) {
    const t = q[0] / MOUTH_W, dy = p[1] - lipY(p[0]);
    const fullness = Math.max(0, 1 - t ** 1.45);
    const height = dy > 0 ? 0.042 * fullness - 0.006 * gauss(t, 0.17) : 0.048 * (1 - t * t);
    const mask = (1 - smoothstep(height - 0.009, height + 0.008, Math.abs(dy))) * (1 - smoothstep(0.73, 1, t));
    c = lerp(c, dy > 0 ? mul(LIP, 0.51) : mul(LIP, 0.85), mask * 0.84);
  }
  return c;
};
task(() => {
  const face = mesh(head, [-0.56, 1.09, -0.53], [0.56, 2.4, 0.58], 0.0155);
  refineFeatures(face);
  face.nor = face.pos.map((p, i) => {
    const blend = socketBlend(p);
    return blend ? norm(lerp(face.nor[i], socketNormal(p), blend)) : face.nor[i];
  });
  put("skin", face, wHead, (p, n) => {
    const underNose = gauss(len(sub(abs(p), [0.049, 1.588, NOSE_Z + 0.038])), 0.051);
    const shade = 1 - (1 - ao(p, n)) * (1 - socketBlend(p)) * (1 - 0.68 * underNose);
    return skinCol(p).map((x, k) => x * shade ** [0.75, 1.15, 1.35][k]);
  }, { occl: false });
});
task(() => {
both("skin", mesh(hand, [0.5, 0.48, -0.13], [0.86, 0.84, 0.19], 0.0105), wHand, (p) => {
  const f = dot(sub(abs(p), WRIST), F);
  return lerp(SKIN, BLUSH, 0.28 * smoothstep(0.17, 0.24, f));
}, { tint: [0.75, 1.15, 1.35] });
});
task(() => {
// lip crease
{
  const rows = [];
  for (let i = 0; i <= 32; i++) {
    const t = (i / 32) * 2 - 1, x = t * (MOUTH_W + 0.004), y = lipY(x) + 0.0007 * Math.cos(t * 9);
    const z = surfZ(head, x, y) + 0.002, r = (0.0032 + 0.0025 * gauss(Math.abs(t) - 0.88, 0.11)) * Math.sqrt(Math.max(0.02, 1 - t ** 10));
    rows.push(Array.from({ length: 6 }, (_, k) => {
      const a = (k / 6) * Math.PI * 2;
      return [x, y + Math.sin(a) * r, z + Math.cos(a) * r * 0.55];
    }));
  }
  put("skin", orient(grid(rows, true), (p) => [0, p[1] - lipY(p[0]), p[2] - surfZ(head, p[0], lipY(p[0])) + 0.001]), wHead, hex("#5a221f"), { occl: false });
}
});
/* ------------------------------------------------------------------- eyes */
task(() => {
{
  const deg = Math.PI / 180, rings = [];
  const IRIS = hex("#100e10"), IRIS_IN = hex("#221a19"), PUPIL = hex("#060303"), LIMB = hex("#0d0604"), WHITE = hex("#dfcfc0");
  for (const [a, c] of [[0, PUPIL], [9, PUPIL], [10, IRIS_IN], [15, IRIS], [19, LIMB], [21, LIMB], [22.6, WHITE], [40, WHITE], [58, WHITE], [75, WHITE], [95, WHITE], [130, WHITE]])
    rings.push({ a: a * deg, c });
  const rows = rings.map(({ a }) => Array.from({ length: 36 }, (_, k) => {
    const t = (k / 36) * Math.PI * 2;
    return add(EYE, [Math.sin(a) * Math.cos(t) * EYE_R, Math.sin(a) * Math.sin(t) * EYE_R, Math.cos(a) * EYE_R]);
  }));
  const m = orient(grid(rows, true), (p) => sub(p, EYE));
  m.nor = m.pos.map((p) => norm(sub(p, EYE)));
  const col = (p) => {
    const d = norm(sub(abs(p), EYE)), a = Math.acos(clamp(d[2], -1, 1));
    let i = rings.findIndex((r) => Math.abs(r.a - a) < 0.004);
    let c = rings[Math.max(0, i)].c;
    if (a > 9 * deg && a < 19 * deg) c = mul(c, 1.15 - d[1] * 2.1); // lit lower iris
    if (a > 22 * deg) c = mul(c, 1 - 0.62 * smoothstep(-0.12, 0.32, d[1]) - 0.34 * smoothstep(0.32, 0.81, Math.abs(d[0])));
    return c;
  };
  both("eye", m, sided("eye"), col, { occl: false });
  const CATCHLIGHT = [0.38, 0.36, 0.35];
  // painted catch lights keep the gaze alive from any lighting angle
  for (const k of [1, -1]) for (const [x, y, r] of [[-0.014, 0.013, 0.005], [0.014, -0.011, 0.002]]) {
    const c = [EYE[0] * k, EYE[1], EYE[2]];
    const pt = (dx, dy) => add(c, mul(norm([x + dx, y + dy, Math.sqrt(EYE_R ** 2 - x * x - y * y)]), EYE_R * 1.012));
    const g = [0.01, 0.6, 1].map((s) => Array.from({ length: 16 }, (_, i) => pt(Math.cos((i / 8) * Math.PI) * r * s, Math.sin((i / 8) * Math.PI) * r * s)));
    put("glint", orient(grid(g, true), () => [0, 0, 1]), only(k > 0 ? "eyeL" : "eyeR"), CATCHLIGHT, { occl: false });
  }
  // Eyelids: shells with mobile margins and fixed outer edges. The edge elevation varies along the
  // eye so both lids meet in pointed corners (almond shape); a fold runs above the lash line.
  const lid = (upper) => {
    const lash = hex("#341914"), fold = hex("#925136");
    // Angular distance from margin, pigment. Constant radius avoids stacked ridges.
    const profile = upper
      ? [[0, lash], [2.1, lash], [4, hex("#b46d47")], [7, SKIN], [9, fold], [11, SKIN], [20, SKIN], [32, SKIN], [46, SKIN], [63, SKIN], [83, SKIN], [105, SKIN]]
      : [[0, fold], [1.6, hex("#ac6447")], [4, SKIN], [8, SKIN], [17, SKIN], [29, SKIN], [43, SKIN], [60, SKIN], [80, SKIN], [100, SKIN]];
    const cols = [], normals = [], weights = [];
    const rows = profile.map(([e, color]) => Array.from({ length: 49 }, (_, i) => {
      const t = -89 + 178 * i / 48;
      const u = clamp((t + 51) / 114);
      const open = Math.sin(Math.PI * u) ** 0.85;
      const corner = -7 - 3.5 * u;
      const edge = corner + (upper ? 25 - 4 * u : -14) * open;
      const el = (edge + (upper ? e : -e)) * deg;
      const n = [Math.sin(t * deg), Math.sin(el) * Math.cos(t * deg), Math.cos(el) * Math.cos(t * deg)];
      const p = add(EYE, mul(n, EYE_R * (upper ? 1.068 : 1.041)));
      const fade = smoothstep(0, 0.11, u) * (1 - smoothstep(0.89, 1, u));
      const skin = skinCol(p);
      cols.push(color === SKIN ? skin : lerp(skin, color, fade));
      normals.push(norm(lerp(socketNormal(p), n, (upper ? 0.11 : 0.08) * fade * (1 - smoothstep(0, 19, e)))));
      // Pin the corners so the lash line closes in an arc.
      weights.push(open * Math.cos(t * deg) * (1 - smoothstep(5, 27, e)));
      return p;
    }));
    const m = orient(grid(rows), (p) => sub(p, EYE));
    m.nor = normals;
    const margin = sided(upper ? "lidUpper" : "lidLower");
    both("skin", m, (p, i) => mix({ head: 1 }, margin(p), weights[i]), (p, n, i) => cols[i], { occl: false });
  };
  lid(true);
  lid(false);
}
});
/* ------------------------------------------------------------- hair & brows */
const HAIR = hex("#17130f");
task(() => {
put("hair", relaxNormals(mesh(hair, [-0.62, 1.32, -0.66], [0.62, 2.56, 0.62], 0.0165), 3), wHair, (p, n) => lerp(HAIR, hex("#3b2d23"), 0.35 * clamp(n[1])));
});
task(() => {
  for (const sign of [-1, 1]) {
    // Skin-following ribbon. Feather pigment across the width and at both ends.
    const pigment = [];
    const rows = browCurve.map(({ p, r }, i) => {
      const u = i / (browCurve.length - 1);
      const dir = sub(browCurve[Math.min(i + 1, 20)].p, browCurve[Math.max(i - 1, 0)].p);
      const up = norm([-dir[1], dir[0], 0]);
      return [-1, -0.76, -0.45, 0, 0.46, 0.74, 1].map((v) => {
        const [x, y] = add(p, mul(up, r * v));
        const depth = smoothstep(0, 0.27, u) * (1 - smoothstep(0.65, 1, u));
        const density = depth * (1 - smoothstep(0.4, 1, Math.abs(v)));
        const base = mul(SKIN, 1 - 0.32 * smoothstep(0.65, 1, u));
        pigment.push(lerp(base, HAIR, 1 - (1 - density) ** 1.65));
        const h = y + sign * (0.002 + 0.002 * Math.sin(u * Math.PI));
        return [sign * x, h, surfZ(head, x, h) + 0.0025];
      });
    });
    const ribbon = orient(grid(rows), () => [0, 0, 1]);
    ribbon.nor = ribbon.pos.map((p) => gradient(head, p));
    put("skin", ribbon, wBrow, (p, n, i) => pigment[i], { occl: false });

    // Fine tapered strands rise at the root and comb outwards along the arch.
    for (let j = 0; j < 89; j++) {
      const u = (j + 0.5) / 89, f = u * 20, k = Math.floor(f);
      const a = browCurve[k], b = browCurve[k + 1];
      const c = lerp(a.p, b.p, f - k), radius = a.r + (b.r - a.r) * (f - k);
      const dir = norm([b.p[0] - a.p[0], b.p[1] - a.p[1], 0]);
      const up = [-dir[1], dir[0], 0], v = ((j * 0.618 + sign * 0.12 + 1) % 1) * 2 - 1;
      const length = 0.015 + 0.005 * Math.sin(j * 24 + sign);
      const strand = [0, 0.48, 1].map((t) => [-1, 1].map((side) => {
        const rise = (1 - smoothstep(0, 0.37, u)) * 0.5 - v * 0.23 + 0.12 * Math.cos(j * 13.7);
        const offset = v * radius * 0.75 + length * rise * (t - 0.5) + 0.002 * Math.sin(t * Math.PI);
        const [x, y] = add(add(c, mul(dir, length * (t - 0.42))), mul(up, offset + side * (0.00116 - 0.00106 * t)));
        const h = y + sign * (0.002 + 0.002 * Math.sin(u * Math.PI));
        return [sign * x, h, surfZ(head, x, h) + 0.0035];
      }));
      const hair = orient(grid(strand), () => [0, 0, 1]);
      hair.nor = hair.pos.map((p) => gradient(head, p));
      const strength = 0.28 + 0.71 * Math.sin(u * Math.PI) ** 0.36 - 0.16 * Math.abs(v) ** 4;
      put("skin", hair, wBrow, lerp(SKIN, HAIR, strength), { occl: false });
    }
  }
});
/* ------------------------------------------------------------------ shirt */
const SHIRT = hex("#171a21"), SHIRT_HI = hex("#20242d");
task(() => {
put("shirt", mesh(shirt, [-0.73, 0.65, -0.26], [0.73, 1.39, 0.27], 0.0165), wShirt, SHIRT);
});
const shirtZ = (x, y) => surfZ(shirt, x, y);
/** Ribbon laid over a surface along a polyline of [x,y] with a rounded section. */
const ribbon = (f, line, w, h) => {
  const rows = line.map(([x, y], i) => {
    const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)];
    const t = norm([b[0] - a[0], b[1] - a[1], 0]), s = [t[1], -t[0]];
    return [[-1, -0.004], [-0.97, h * 0.7], [-0.86, h], [0, h], [0.86, h], [0.97, h * 0.7], [1, -0.004]].map(([u, o]) => {
      const X = x + s[0] * u * w, Y = y + s[1] * u * w, p = [X, Y, surfZ(f, X, Y)];
      return add(p, mul(gradient(f, p), o));
    });
  });
  return orient(grid(rows), (p) => gradient(f, p));
};
const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i / (n - 1)));
task(() => {
put("shirt", ribbon(shirt, seq(26, (t) => [0, 1.055 - t * 0.35]), 0.025, 0.007), wTorso, SHIRT_HI);
// open neck: skin visible between the collar points
{
  const rows = seq(9, (t) => seq(9, (u) => {
    const y = 1.215 - t * 0.15, w = 0.004 + (y - 1.065) * 0.72, x = (u * 2 - 1) * w, z = surfZ(shirt, x, y);
    return [x, y, z + 0.0045];
  }));
  put("skin", orient(grid(rows), () => [0, 0, 1]), wTorso, mul(SKIN, 0.92), { tint: [0.75, 1.15, 1.35] });
}
// collar: stand, fold and pointed flaps
{
  const A0 = 0.3, cols = 57;
  const at = (a, r, y, zs = 1) => [Math.sin(a) * r, y, -0.035 + Math.cos(a) * r * zs];
  const rows = [];
  const sect = [[0, 0], [0.5, 0], [1, 0], [1.08, 0.4], [1, 1], [0.75, 1], [0.5, 1], [0.25, 1], [0, 1], [-0.03, 0.6], [0, 0.3], [0.4, 0.3]];
  for (const [h, o] of sect) {
    rows.push(seq(cols, (u) => {
      const a = A0 + u * (Math.PI * 2 - 2 * A0), front = Math.max(0, Math.cos(a));
      const da = Math.min(a, Math.PI * 2 - a) - A0, nearTip = gauss(da - 0.1, 0.42);
      const tip = Math.max(0, 1 - Math.abs(da - 0.12) / (da < 0.12 ? 0.5 : 0.75)) ** 1.25;
      const top = 1.292 - 0.05 * front ** 2, low = 1.185 - 0.11 * tip - 0.012 * front;
      if (o < 0.01) return at(a, 0.158, 1.16 + (top - 1.16) * h);
      const y = low + (top - low) * h;
      const spread = 0.168 + (1 - h) * (0.03 + 0.03 * nearTip);
      let p = at(a + (a < Math.PI ? 1 : -1) * 0.18 * nearTip * (1 - h), spread + (o === 1 ? 0.012 : 0), y);
      for (let i = 0; i < 6; i++) { // never sink in the shirt
        const d = shirt(p), min = o === 1 ? 0.02 : 0.007;
        if (d >= min) break;
        p = add(p, mul(gradient(shirt, p), (min - d) * 0.9));
      }
      return p;
    }));
  }
  const m = grid(rows);
  const c = [0, 1.2, -0.035];
  // outward test only on the outer flap
  let s = 0;
  for (let i = 4 * cols; i < 9 * cols; i++) s += dot(m.nor[i], sub(m.pos[i], c));
  if (s < 0) { m.tris = m.tris.map(([a, b, d]) => [a, d, b]); m.nor = m.nor.map((n) => mul(n, -1)); }
  put("shirt", m, (p) => mix({ chest: 1 }, { neck: 1 }, 0.35 * smoothstep(1.17, 1.28, p[1])), SHIRT_HI);
}
});
/** Little lathed disc sitting on a surface. */
const disc = (c, n, r, h) => {
  const t = norm(cross(Math.abs(n[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], n)), b = cross(n, t);
  const rows = [[1, -0.3], [1, 0.6], [0.86, 1], [0.7, 0.8], [0.01, 0.75]].map(([q, y]) =>
    seq(15, (u) => u).slice(0, 14).map((u) => {
      const a = u * Math.PI * 2;
      return add(add(c, mul(n, y * h)), add(mul(t, Math.cos(a) * r * q), mul(b, Math.sin(a) * r * q)));
    }));
  return orient(grid(rows, true), (p) => add(mul(n, 0.6), sub(p, c)));
};
task(() => {
for (const y of [1.03, 0.955, 0.88, 0.805, 0.735]) {
  const p = [0, y, shirtZ(0, y)], n = gradient(shirt, p);
  put("trim", disc(add(p, mul(n, 0.008)), n, 0.0135, 0.007), wTorso, hex("#6d7688"), { occl: false });
}
{
  const t = ARM_L - 0.022, c = add(SHOULDER, mul(norm(sub(WRIST, SHOULDER)), t));
  const n = norm([0.25, 0.25, 0.9]), p = march(shirt, add(c, mul(n, 0.3)), mul(n, -1));
  both("trim", disc(add(p, mul(n, 0.002)), n, 0.012, 0.007), sided("forearm"), hex("#6d7688"), { occl: false });
}
});
/* ----------------------------------------------------------- pants & belt */
const PANTS = hex("#cdb595");
task(() => {
put("pants", mesh(pants, [-0.32, 0.07, -0.27], [0.32, 0.73, 0.27], 0.0165), wPants, PANTS, { tint: [0.95, 1.1, 1.3] });
});
const waist = (p) => Math.min(shirt(p), pants(p));
const beltP = (a, y, o) => {
  const d = [Math.sin(a), 0, Math.cos(a)];
  return add(march(waist, add([0, y, 0], mul(d, 0.6)), mul(d, -1)), mul(d, o));
};
task(() => {
const waistR = seq(65, (u) => {
  const a = u * Math.PI * 2;
  return Math.max(...[0.655, 0.675, 0.695].map((y) => Math.hypot(beltP(a, y, 0)[0], beltP(a, y, 0)[2])));
});
const belt = (y0, y1, o, mat, col, a0 = 0, a1 = 64) => {
  const rows = [[0, -0.02], [0, 0.6], [0.1, 1], [0.9, 1], [1, 0.6], [1, -0.02]].map(([h, k]) =>
    waistR.slice(a0, a1).map((r, i) => {
      const a = ((i + a0) / 64) * Math.PI * 2, R = r + o * k;
      return [Math.sin(a) * R, y0 + (y1 - y0) * h, Math.cos(a) * R];
    }));
  const m = orient(grid(rows, a1 - a0 === 64), (p) => [p[0], 0, p[2]]);
  put(mat, m, only("hips"), col);
};
belt(0.648, 0.704, 0.013, "leather", hex("#5a2c20"));
for (const i of [7, 20, 32, 44, 57]) belt(0.636, 0.716, 0.021, "pants", mul(PANTS, 0.92), i - 1, i + 2);
{
  const z = waistR[0] + 0.018, c = [0, 0.676, z];
  const rb = (p, w, h, r) => roundBox(sub(p, c), [w, h, 0.0095], r);
  const buckle = (p) => {
    const frame = smax(rb(p, 0.05, 0.041, 0.009), -(Math.max(Math.abs(p[0]) - 0.034, Math.abs(p[1] - c[1]) - 0.026)), 0.006);
    return Math.min(frame, cone(p, [-0.004, c[1], z + 0.006], [0.044, c[1], z + 0.009], 0.0055, 0.0045));
  };
  put("metal", mesh(buckle, [-0.06, 0.62, z - 0.02], [0.06, 0.73, z + 0.025], 0.006), only("hips"), W1, { occl: false });
}
// fly + slanted pockets
put("pants", ribbon(pants, seq(10, (t) => [0.012 - 0.01 * t, 0.635 - t * 0.12]), 0.016, 0.004), only("hips"), mul(PANTS, 0.93));
both("pants", ribbon(pants, seq(8, (t) => [0.135 + t * 0.055, 0.635 - t * 0.085]), 0.006, 0.004), wPants, mul(PANTS, 0.72));
});
/* ------------------------------------------------------------------ shoes */
const WHITE = hex("#eef1ee"), MINT = hex("#6fd9c4");
task(() => {
put("shoe", mesh(shoe, [-0.29, 0.0, -0.17], [0.29, 0.2, 0.31], 0.0145), wShoe, (p) => {
  const q = abs(p);
  let c = lerp(WHITE, MINT, smoothstep(-0.062, -0.072, p[2]));
  const stripe = Math.abs(p[2] - 0.035 + (p[1] - 0.08) * 0.8);
  if (q[0] > 0.2 || q[0] < 0.1) c = lerp(c, MINT, 1 - smoothstep(0.009, 0.014, stripe));
  return c;
});
});
task(() => {
put("shoe", mesh(sole, [-0.29, -0.02, -0.17], [0.29, 0.08, 0.31], 0.0145), wShoe, (p) => (p[1] < 0.018 ? MINT : mul(WHITE, 0.96)));
for (const z of [0.085, 0.113, 0.141]) {
  const rows = seq(9, (u) => {
    const x = 0.155 + (u - 0.5) * 0.085;
    const y = march(shoe, [x, 0.4, z + (u - 0.5) * 0.012], [0, -1, 0])[1];
    return seq(8, (k) => k).map((_, k) => {
      const a = (k / 8) * Math.PI * 2;
      return [x, y + 0.004 + Math.sin(a) * 0.008, z + (u - 0.5) * 0.012 + Math.cos(a) * 0.0095];
    });
  });
  const c = rows.map((r) => mul(r.reduce(add), 1 / 8));
  both("shoe", orient(grid(rows, true), (p) => sub(p, c.reduce((a, b) => (Math.abs(b[0] - p[0]) < Math.abs(a[0] - p[0]) ? b : a)))), wShoe, WHITE, { occl: false });
}
});
/* ----------------------------------------------------------------- export */
const mat = (name, rough, extensions, extra = {}) => ({
  name,
  pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 1], metallicFactor: 0, roughnessFactor: rough, ...extra },
  ...(extensions && { extensions }),
});
const sheen = (c, r) => ({ KHR_materials_sheen: { sheenColorFactor: c, sheenRoughnessFactor: r } });
const materials = [
  mat("skin", 0.52, sheen([0.05, 0.02, 0.012], 0.5)),
  mat("eye", 0.48, { KHR_materials_specular: { specularFactor: 0.18 } }),
  { ...mat("glint", 1), emissiveFactor: [0.16, 0.16, 0.16] },
  mat("hair", 0.5, { KHR_materials_clearcoat: { clearcoatFactor: 0.1, clearcoatRoughnessFactor: 0.35 } }),
  mat("shirt", 0.82, sheen([0.035, 0.045, 0.06], 0.45)),
  mat("trim", 0.3),
  mat("pants", 0.88, sheen([0.2, 0.17, 0.13], 0.6)),
  mat("leather", 0.38),
  mat("metal", 0.22, null, { baseColorFactor: [0.86, 0.87, 0.88, 1], metallicFactor: 1 }),
  mat("shoe", 0.5),
];

if (!isMainThread) {
  // pull tasks until the shared counter runs out
  const next = new Int32Array(workerData);
  for (let i; (i = Atomics.add(next, 0, 1)) < tasks.length; ) tasks[i]();
  parentPort.postMessage(parts);
} else {
  const started = performance.now();
  const counter = new SharedArrayBuffer(4);
  const threads = Math.max(1, Math.min(6, Math.floor(availableParallelism() / 2)));
  const results = await Promise.all(Array.from({ length: threads }, () => new Promise((ok, fail) => {
    const w = new Worker(new URL(import.meta.url), { workerData: counter });
    w.once("message", ok);
    w.once("error", fail);
  })));
  const all = {};
  for (const { name } of materials) all[name] = results.flatMap((r) => r[name] ?? []);
  const { glb, vertexCount, triCount } = writeGlb({ bones, parts: all, materials, name: "OwnerChibi" });
  const out = new URL("../../public/models/", import.meta.url);
  mkdirSync(out, { recursive: true });
  writeFileSync(new URL("owner-chibi.glb", out), glb);
  for (const [k, l] of Object.entries(all)) console.log(k.padEnd(8), l.reduce((a, m) => a + m.pos.length, 0));
  console.log(`${bones.length} bones, ${vertexCount} vertices, ${triCount} triangles, ${(glb.length / 1024).toFixed(0)} KB, ${((performance.now() - started) / 1000).toFixed(1)}s on ${threads} threads`);
}
