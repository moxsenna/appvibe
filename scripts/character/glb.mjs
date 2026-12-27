// Minimal GLB writer for one skinned, vertex-coloured, quantised character.
export function writeGlb({ bones, parts, materials, name }) {
  const chunks = [];
  let offset = 0;
  const bufferViews = [], accessors = [];
  const push = (typed, target, meta) => {
    const buf = Buffer.from(typed.buffer, typed.byteOffset, typed.byteLength);
    bufferViews.push({ buffer: 0, byteOffset: offset, byteLength: buf.length, ...(target && { target }), ...(meta.stride && { byteStride: meta.stride }) });
    chunks.push(buf);
    offset += buf.length;
    const pad = (4 - (offset % 4)) % 4;
    if (pad) { chunks.push(Buffer.alloc(pad)); offset += pad; }
    const { stride, ...rest } = meta;
    accessors.push({ bufferView: bufferViews.length - 1, ...rest });
    return accessors.length - 1;
  };
  const S = 1.6, O = [0, 1.25, 0]; // quantisation: world = q * S + O
  const boneIndex = Object.fromEntries(bones.map((b, i) => [b.name, i]));
  const primitives = [];
  let vertexCount = 0, triCount = 0;
  for (const [mat, list] of Object.entries(parts)) {
    const N = list.reduce((a, m) => a + m.pos.length, 0);
    const T = list.reduce((a, m) => a + m.tris.length, 0);
    vertexCount += N; triCount += T;
    const P = new Int16Array(N * 4), Nn = new Int8Array(N * 4), C = new Uint16Array(N * 4);
    const J = new Uint8Array(N * 4), W = new Uint8Array(N * 4);
    const I = N < 65535 ? new Uint16Array(T * 3) : new Uint32Array(T * 3);
    const lo = [9, 9, 9], hi = [-9, -9, -9];
    let v = 0, t = 0;
    for (const m of list) {
      for (const tri of m.tris) for (const i of tri) I[t++] = i + v;
      m.pos.forEach((p, i) => {
        for (let k = 0; k < 3; k++) {
          const q = Math.round(((p[k] - O[k]) / S) * 32767);
          P[v * 4 + k] = q;
          lo[k] = Math.min(lo[k], q); hi[k] = Math.max(hi[k], q);
          Nn[v * 4 + k] = Math.round(m.nor[i][k] * 127);
          C[v * 4 + k] = Math.round(Math.min(1, Math.max(0, m.col[i][k])) * 65535);
        }
        C[v * 4 + 3] = 65535;
        const w = Object.entries(m.wei[i]).filter((e) => e[1] > 0.004).sort((a, b) => b[1] - a[1]).slice(0, 4);
        const sum = w.reduce((a, e) => a + e[1], 0);
        let left = 255;
        for (let k = w.length - 1; k >= 0; k--) {
          const q = k === 0 ? left : Math.round((w[k][1] / sum) * 255);
          left -= q;
          if (!(w[k][0] in boneIndex)) throw new Error("unknown bone " + w[k][0]);
          J[v * 4 + k] = boneIndex[w[k][0]];
          W[v * 4 + k] = q;
        }
        v++;
      });
    }
    primitives.push({
      material: materials.findIndex((m) => m.name === mat),
      indices: push(I, 34963, { componentType: N < 65535 ? 5123 : 5125, count: T * 3, type: "SCALAR" }),
      attributes: {
        POSITION: push(P, 34962, { componentType: 5122, normalized: true, count: N, type: "VEC3", stride: 8, min: lo, max: hi }),
        NORMAL: push(Nn, 34962, { componentType: 5120, normalized: true, count: N, type: "VEC3", stride: 4 }),
        COLOR_0: push(C, 34962, { componentType: 5123, normalized: true, count: N, type: "VEC4" }),
        JOINTS_0: push(J, 34962, { componentType: 5121, count: N, type: "VEC4" }),
        WEIGHTS_0: push(W, 34962, { componentType: 5121, normalized: true, count: N, type: "VEC4" }),
      },
    });
  }
  const ibm = new Float32Array(bones.length * 16);
  bones.forEach((b, i) => {
    ibm.set([S, 0, 0, 0, 0, S, 0, 0, 0, 0, S, 0, O[0] - b.pos[0], O[1] - b.pos[1], O[2] - b.pos[2], 1], i * 16);
  });
  const ibmAcc = push(ibm, undefined, { componentType: 5126, count: bones.length, type: "MAT4" });
  const nodes = bones.map((b) => {
    const parent = b.parent ? bones[boneIndex[b.parent]].pos : [0, 0, 0];
    const children = bones.map((c, i) => (c.parent === b.name ? i : -1)).filter((i) => i >= 0);
    return { name: b.name, translation: b.pos.map((x, k) => +(x - parent[k]).toFixed(5)), ...(children.length && { children }) };
  });
  const meshNode = nodes.push({ name: name + "_mesh", mesh: 0, skin: 0 }) - 1;
  const rootNode = nodes.push({ name, children: [0, meshNode] }) - 1;
  const ext = new Set(["KHR_mesh_quantization"]);
  materials.forEach((m) => Object.keys(m.extensions ?? {}).forEach((e) => ext.add(e)));
  const json = {
    asset: { version: "2.0", generator: "AppVibe character builder" },
    extensionsUsed: [...ext],
    extensionsRequired: ["KHR_mesh_quantization"],
    scene: 0,
    scenes: [{ nodes: [rootNode] }],
    nodes,
    meshes: [{ name, primitives }],
    skins: [{ joints: bones.map((_, i) => i), inverseBindMatrices: ibmAcc, skeleton: 0 }],
    materials,
    accessors,
    bufferViews,
    buffers: [{ byteLength: offset }],
  };
  let j = Buffer.from(JSON.stringify(json));
  j = Buffer.concat([j, Buffer.alloc((4 - (j.length % 4)) % 4, 0x20)]);
  const bin = Buffer.concat(chunks);
  const head = Buffer.alloc(20);
  head.write("glTF", 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(28 + j.length + bin.length, 8);
  head.writeUInt32LE(j.length, 12); head.writeUInt32LE(0x4e4f534a, 16);
  const bh = Buffer.alloc(8);
  bh.writeUInt32LE(bin.length, 0); bh.writeUInt32LE(0x004e4942, 4);
  return { glb: Buffer.concat([head, j, bh, bin]), vertexCount, triCount };
}
