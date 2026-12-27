// Small signed-distance-field toolkit: primitives, blends and a surface-nets mesher.
export const V = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: (a) => Math.hypot(a[0], a[1], a[2]),
  norm: (a) => {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  },
  lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
};
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export const smin = (a, b, k) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
};
export const smax = (a, b, k) => -smin(-a, -b, k);

export const sphere = (p, c, r) => Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]) - r;
export const ellipsoid = (p, c, r) => {
  const x = p[0] - c[0], y = p[1] - c[1], z = p[2] - c[2];
  const k0 = Math.hypot(x / r[0], y / r[1], z / r[2]);
  const k1 = Math.hypot(x / (r[0] * r[0]), y / (r[1] * r[1]), z / (r[2] * r[2]));
  return k1 < 1e-9 ? -Math.min(r[0], r[1], r[2]) : (k0 * (k0 - 1)) / k1;
};
/** Capsule whose radius is linearly interpolated between both ends. */
export const cone = (p, a, b, ra, rb) => {
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2];
  const px = p[0] - a[0], py = p[1] - a[1], pz = p[2] - a[2];
  const t = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz || 1));
  return Math.hypot(px - bx * t, py - by * t, pz - bz * t) - (ra + (rb - ra) * t);
};
export const roundBox = (q, h, r) => {
  const x = Math.abs(q[0]) - h[0] + r, y = Math.abs(q[1]) - h[1] + r, z = Math.abs(q[2]) - h[2] + r;
  return Math.hypot(Math.max(x, 0), Math.max(y, 0), Math.max(z, 0)) + Math.min(Math.max(x, y, z), 0) - r;
};

export const gradient = (f, p, e = 0.0015) =>
  V.norm([
    f([p[0] + e, p[1], p[2]]) - f([p[0] - e, p[1], p[2]]),
    f([p[0], p[1] + e, p[2]]) - f([p[0], p[1] - e, p[2]]),
    f([p[0], p[1], p[2] + e]) - f([p[0], p[1], p[2] - e]),
  ]);

/** Marches from `o` along `d` until the surface is hit (from outside). */
export const march = (f, o, d, max = 3) => {
  let t = 0;
  for (let i = 0; i < 160 && t < max; i++) {
    const s = f(V.add(o, V.mul(d, t)));
    if (s < 0.0004) break;
    t += s * 0.7;
  }
  return V.add(o, V.mul(d, t));
};

/** Surface nets over an axis aligned box, vertices projected back on the field. */
export function mesh(f, min, max, h) {
  const n = [0, 1, 2].map((i) => Math.ceil((max[i] - min[i]) / h) + 1);
  const [nx, ny, nz] = n;
  const g = new Float32Array(nx * ny * nz).fill(1);
  const id = (x, y, z) => x + nx * (y + ny * z);
  const B = 6;
  const at = (x, y, z) => [min[0] + x * h, min[1] + y * h, min[2] + z * h];
  for (let z = 0; z < nz; z += B)
    for (let y = 0; y < ny; y += B)
      for (let x = 0; x < nx; x += B) {
        const c = f(at(x + B / 2, y + B / 2, z + B / 2));
        const far = Math.abs(c) > B * h * 1.75;
        for (let k = z; k < Math.min(z + B, nz); k++)
          for (let j = y; j < Math.min(y + B, ny); j++)
            for (let i = x; i < Math.min(x + B, nx); i++) g[id(i, j, k)] = far ? c : f(at(i, j, k));
      }
  const cell = new Int32Array(nx * ny * nz).fill(-1);
  const pos = [];
  const E = [[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for (let z = 0; z < nz - 1; z++)
    for (let y = 0; y < ny - 1; y++)
      for (let x = 0; x < nx - 1; x++) {
        const v = [];
        let m = 0;
        for (let i = 0; i < 8; i++) {
          v[i] = g[id(x + (i & 1), y + ((i >> 1) & 1), z + (i >> 2))];
          if (v[i] < 0) m |= 1 << i;
        }
        if (m === 0 || m === 255) continue;
        let sx = 0, sy = 0, sz = 0, c = 0;
        for (const [a, b] of E) {
          if (((m >> a) & 1) === ((m >> b) & 1)) continue;
          const t = v[a] / (v[a] - v[b]);
          sx += (a & 1) + ((b & 1) - (a & 1)) * t;
          sy += ((a >> 1) & 1) + (((b >> 1) & 1) - ((a >> 1) & 1)) * t;
          sz += (a >> 2) + ((b >> 2) - (a >> 2)) * t;
          c++;
        }
        cell[id(x, y, z)] = pos.length;
        pos.push(at(x + sx / c, y + sy / c, z + sz / c));
      }
  const tris = [];
  const quad = (a, b, c, d, flip) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    if (flip) tris.push([a, c, b], [a, d, c]);
    else tris.push([a, b, c], [a, c, d]);
  };
  for (let z = 1; z < nz - 1; z++)
    for (let y = 1; y < ny - 1; y++)
      for (let x = 1; x < nx - 1; x++) {
        const s = g[id(x, y, z)] < 0;
        if (s !== g[id(x + 1, y, z)] < 0)
          quad(cell[id(x, y - 1, z - 1)], cell[id(x, y, z - 1)], cell[id(x, y, z)], cell[id(x, y - 1, z)], !s);
        if (s !== g[id(x, y + 1, z)] < 0)
          quad(cell[id(x - 1, y, z - 1)], cell[id(x - 1, y, z)], cell[id(x, y, z)], cell[id(x, y, z - 1)], !s);
        if (s !== g[id(x, y, z + 1)] < 0)
          quad(cell[id(x - 1, y - 1, z)], cell[id(x, y - 1, z)], cell[id(x, y, z)], cell[id(x - 1, y, z)], !s);
      }
  const nor = [];
  for (let i = 0; i < pos.length; i++) {
    for (let k = 0; k < 3; k++) {
      const d = f(pos[i]);
      pos[i] = V.sub(pos[i], V.mul(gradient(f, pos[i]), clamp(d, -h, h) * 0.8));
    }
    nor[i] = gradient(f, pos[i], h * 0.35);
  }
  for (const t of tris) {
    const [a, b, c] = t;
    const n = V.cross(V.sub(pos[b], pos[a]), V.sub(pos[c], pos[a]));
    if (V.dot(n, V.add(V.add(nor[a], nor[b]), nor[c])) < 0) t.reverse();
  }
  return { pos, nor, tris };
}

/** Grid mesh from rows of points; normals are averaged from faces. */
export function grid(rows, closeU = false) {
  const R = rows.length, C = rows[0].length;
  const pos = rows.flat();
  const tris = [];
  for (let r = 0; r < R - 1; r++)
    for (let c = 0; c < (closeU ? C : C - 1); c++) {
      const a = r * C + c, b = r * C + ((c + 1) % C), d = a + C, e = b + C;
      tris.push([a, b, e], [a, e, d]);
    }
  return withNormals({ pos, tris });
}
export function withNormals(m) {
  const nor = m.pos.map(() => [0, 0, 0]);
  for (const t of m.tris) {
    const [a, b, c] = t.map((i) => m.pos[i]);
    const n = V.cross(V.sub(b, a), V.sub(c, a));
    for (const i of t) nor[i] = V.add(nor[i], n);
  }
  m.nor = nor.map(V.norm);
  return m;
}
/** Averages normals with their neighbours; calms highlights on glossy surfaces. */
export function relaxNormals(m, passes) {
  for (let k = 0; k < passes; k++) {
    const acc = m.nor.map((n) => [...n]);
    for (const t of m.tris) for (const i of t) for (const j of t) if (i !== j) for (let a = 0; a < 3; a++) acc[i][a] += m.nor[j][a] * 0.5;
    m.nor = acc.map(V.norm);
  }
  return m;
}
/** Flips winding + normals so the mesh faces away from `outside(p)`'s negative side. */
export function orient(m, dirAt) {
  let s = 0;
  m.pos.forEach((p, i) => (s += V.dot(m.nor[i], dirAt(p))));
  if (s < 0) {
    m.tris = m.tris.map(([a, b, c]) => [a, c, b]);
    m.nor = m.nor.map((n) => V.mul(n, -1));
  }
  return m;
}
