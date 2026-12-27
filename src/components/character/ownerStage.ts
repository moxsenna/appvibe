import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OwnerRig, type OwnerPose } from "./ownerRig";

/**
 * There is exactly one Bima on a page. Every place he can appear registers a slot, and
 * the single canvas hops to whichever slot is most visible. That keeps the cost at one
 * WebGL context and one model however many sections he visits.
 */
export interface OwnerSlot {
  el: HTMLElement;
  /** Called every frame while he stands here. */
  direct?: (scene: OwnerDirection) => OwnerPose;
  onArrive?: () => void;
  onReady?: () => void;
  onUnavailable?: () => void;
}

export interface OwnerDirection {
  /** Seconds since he landed in this slot. */
  since: number;
  /** Point he attends to; write to it to take over from the pointer. */
  look: THREE.Vector3;
  /** Finger snap with a burst of light. */
  snap: () => void;
  /** Viewport coordinates to a point for `OwnerPose.point`; valid for this frame only. */
  aimAt: (clientX: number, clientY: number) => THREE.Vector3;
}

const MODEL_URL = "/models/owner-chibi.glb";
/** Seconds without pointer movement before the character looks around by itself. */
const IDLE_AFTER = 4;
const RIM = "#7FE3D2";
const LEAVE = 0.16;
const FALL = 0.34;
/** Released after this long without any slot, so route changes can reuse it. */
const LINGER_MS = 4000;

function contactShadow() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const r = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  r.addColorStop(0, "rgba(0,0,0,.75)");
  r.addColorStop(0.45, "rgba(0,0,0,.34)");
  r.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(1.25, 0.95),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }),
  );
  m.rotation.x = -Math.PI / 2;
  m.position.set(0, 0.002, 0.04);
  return m;
}

/** Phone showing a chat, screen towards +Z. */
function createPhone() {
  const c = document.createElement("canvas");
  c.width = 180;
  c.height = 360;
  const g = c.getContext("2d")!;
  g.fillStyle = "#0d1f22";
  g.fillRect(0, 0, 180, 360);
  g.fillStyle = "#1f6f62";
  g.fillRect(0, 0, 180, 52);
  g.fillStyle = "#dffaf3";
  g.beginPath();
  g.arc(28, 28, 13, 0, 7);
  g.fill();
  g.fillRect(50, 24, 74, 9);
  for (const [x, y, w, h, color] of [
    [12, 76, 112, 44, "#e8f3f1"],
    [54, 134, 114, 60, "#8fe6cf"],
    [12, 208, 96, 40, "#e8f3f1"],
    [76, 262, 92, 40, "#8fe6cf"],
  ] as const) {
    g.fillStyle = color;
    g.beginPath();
    g.roundRect(x, y, w, h, 12);
    g.fill();
    g.fillStyle = "rgba(13,31,34,.45)";
    for (let i = 0; i < Math.floor(h / 20); i++) g.fillRect(x + 12, y + 13 + i * 15, (w - 24) * (i % 2 ? 0.6 : 1), 6);
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  const phone = new THREE.Group();
  const body = new THREE.Mesh(
    new RoundedBoxGeometry(0.2, 0.36, 0.026, 4, 0.022),
    new THREE.MeshStandardMaterial({ color: "#10151b", roughness: 0.3, metalness: 0.5 }),
  );
  body.castShadow = true;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.176, 0.334), new THREE.MeshBasicMaterial({ map, toneMapped: false }));
  screen.position.z = 0.0138;
  phone.add(body, screen);
  phone.visible = false;
  return phone;
}

/** Ring of sparks released by the finger snap. */
function createSpark() {
  const N = 14;
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 6), 3));
  const m = new THREE.LineBasicMaterial({ color: "#c9fff2", transparent: true, depthWrite: false, toneMapped: false });
  const lines = new THREE.LineSegments(g, m);
  lines.frustumCulled = false;
  lines.visible = false;
  return {
    lines,
    /** `t` runs 0..1 over the burst. */
    set(t: number) {
      lines.visible = t < 1;
      if (t >= 1) return;
      const p = g.attributes.position as THREE.BufferAttribute;
      const ease = 1 - (1 - t) ** 3;
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2;
        const far = 0.09 + ease * (i % 2 ? 0.2 : 0.28);
        const near = 0.05 + ease * ease * (i % 2 ? 0.19 : 0.26);
        p.setXYZ(i * 2, Math.cos(a) * near, Math.sin(a) * near, 0);
        p.setXYZ(i * 2 + 1, Math.cos(a) * far, Math.sin(a) * far, 0);
      }
      p.needsUpdate = true;
      m.opacity = 1 - t * t;
    },
  };
}

class OwnerStage {
  private readonly slots = new Map<OwnerSlot, number>();
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(24, 1, 0.1, 30);
  private readonly env: THREE.WebGLRenderTarget;
  private readonly lights: THREE.DirectionalLight[] = [];
  private readonly shadow = contactShadow();
  private readonly phone = createPhone();
  private readonly spark = createSpark();
  private readonly still = window.matchMedia("(prefers-reduced-motion: reduce)");
  private readonly resize: ResizeObserver;
  private readonly seen: IntersectionObserver;

  private rig?: OwnerRig;
  private model?: THREE.Object3D;
  private failed = false;
  private disposed = false;
  private active?: OwnerSlot;
  private next?: OwnerSlot;
  private leaving = 0;
  private since = 0;
  private landed = false;
  private sparkAt = 1;
  private frame = 0;
  private last = 0;
  private lastMove = -Infinity;
  private pointerX = 0;
  private pointerY = 0;

  private readonly look = new THREE.Vector3(0, 1.62, 2.4);
  private readonly aimPoint = new THREE.Vector3();
  private readonly front = new THREE.Vector3(0, 1.62, 2.4);
  private readonly ray = new THREE.Raycaster();
  private readonly ndc = new THREE.Vector2();
  private readonly plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -0.75);

  constructor() {
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    this.renderer = renderer;
    // reading shader logs blocks the page until the driver has finished compiling
    renderer.debug.checkShaderErrors = import.meta.env.DEV;
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";

    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    this.env = pmrem.fromScene(room, 0.04);
    this.scene.environment = this.env.texture;
    this.scene.environmentIntensity = 0.42;
    room.dispose();
    pmrem.dispose();

    const light = (color: string, power: number, at: [number, number, number], shadowSize: number) => {
      const l = new THREE.DirectionalLight(color, power);
      l.position.set(...at);
      l.target.position.set(0, 1.2, 0);
      if (shadowSize) {
        l.castShadow = true;
        l.shadow.mapSize.set(shadowSize, shadowSize);
        l.shadow.radius = 5;
        l.shadow.normalBias = shadowSize > 600 ? 0.02 : 0.03;
        Object.assign(l.shadow.camera, { left: -1.4, right: 1.4, top: 1.6, bottom: -1.6, near: 1, far: 9 });
      }
      this.lights.push(l);
      this.scene.add(l, l.target);
    };
    light("#fff0df", 2.5, [-1.9, 3.7, 3.4], 1024);
    light("#bcd8ff", 0.7, [3, 1.6, 3], 0);
    // the rims need shadows too, otherwise they leak through the head onto the nose
    light(RIM, 1.7, [-2.2, 2.6, -3.8], 512);
    light(RIM, 2, [2.4, 2.4, -3.6], 512);
    this.scene.add(this.shadow, this.phone, this.spark.lines);

    this.resize = new ResizeObserver(() => {
      this.layout();
      if (this.rig && !this.frame) this.render();
    });
    this.seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          for (const slot of this.slots.keys())
            if (slot.el === e.target) this.slots.set(slot, e.isIntersecting ? e.intersectionRatio : 0);
        this.choose();
      },
      { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] },
    );
    window.addEventListener("pointermove", this.move, { passive: true });
    window.addEventListener("pointerdown", this.move, { passive: true });
    document.addEventListener("visibilitychange", this.sync);
    this.still.addEventListener("change", this.sync);
    this.load();
  }

  add(slot: OwnerSlot) {
    if (this.failed) {
      slot.onUnavailable?.();
      return;
    }
    this.slots.set(slot, 0);
    this.seen.observe(slot.el);
    if (this.rig) slot.onReady?.();
  }

  remove(slot: OwnerSlot) {
    this.slots.delete(slot);
    this.seen.unobserve(slot.el);
    if (this.next === slot) this.next = undefined;
    if (this.active === slot) {
      this.resize.unobserve(slot.el);
      this.renderer.domElement.remove();
      this.active = undefined;
    }
    this.choose();
  }

  get empty() {
    return this.slots.size === 0;
  }

  greet(slot: OwnerSlot) {
    if (!this.still.matches && this.active === slot) this.rig?.greet();
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    this.resize.disconnect();
    this.seen.disconnect();
    window.removeEventListener("pointermove", this.move);
    window.removeEventListener("pointerdown", this.move);
    document.removeEventListener("visibilitychange", this.sync);
    this.still.removeEventListener("change", this.sync);
    this.scene.traverse((o) => {
      const mesh = o as THREE.SkinnedMesh;
      if (!mesh.geometry) return;
      mesh.geometry.dispose();
      const material = mesh.material as THREE.MeshBasicMaterial;
      material.map?.dispose();
      material.dispose();
      mesh.skeleton?.dispose();
    });
    for (const l of this.lights) l.shadow?.map?.dispose();
    this.env.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }

  private load() {
    new GLTFLoader().load(
      MODEL_URL,
      async ({ scene: model }) => {
        if (this.disposed) return;
        model.traverse((o) => {
          const mesh = o as THREE.SkinnedMesh;
          if (!mesh.isMesh) return;
          mesh.frustumCulled = false;
          const name = (mesh.material as THREE.Material).name;
          mesh.castShadow = name !== "glint" && name !== "eye";
          mesh.receiveShadow = name !== "glint";
        });
        this.model = model;
        this.scene.add(model);
        const rig = new OwnerRig(model);
        for (let i = 0; i < 40; i++) rig.update(0.1, this.front); // settle before first paint
        // the still stays up and the page stays responsive while the shaders compile
        await this.renderer.compileAsync(this.scene, this.camera);
        if (this.disposed) return;
        this.rig = rig;
        this.choose();
        for (const slot of this.slots.keys()) slot.onReady?.();
      },
      undefined,
      () => {
        if (this.disposed) return;
        this.failed = true;
        for (const slot of this.slots.keys()) slot.onUnavailable?.();
      },
    );
  }

  /** Picks the most visible slot, with some stickiness so he does not flip-flop. */
  private choose() {
    if (!this.rig) return;
    let best = this.active;
    let score = this.active ? (this.slots.get(this.active) ?? 0) + 0.15 : 0.12;
    for (const [slot, ratio] of this.slots)
      if (ratio > score) {
        best = slot;
        score = ratio;
      }
    if (best === this.active) {
      this.next = undefined;
      this.leaving = 0;
    } else if (!this.active || !(this.slots.get(this.active) ?? 0) || this.still.matches) {
      this.arrive(best!);
    } else {
      this.next = best;
    }
    this.sync();
  }

  private arrive(slot: OwnerSlot) {
    const first = !this.active;
    if (this.active) this.resize.unobserve(this.active.el);
    this.active = slot;
    this.next = undefined;
    this.leaving = 0;
    // the very first appearance replaces a still in the same pose, so it does not drop in
    this.since = first ? FALL : 0;
    this.landed = first;
    this.sparkAt = 1;
    slot.el.appendChild(this.renderer.domElement);
    this.resize.observe(slot.el);
    this.layout();
    slot.onArrive?.();
    if (first && !this.still.matches && !slot.direct) this.rig!.greet();
  }

  private layout() {
    const el = this.active?.el;
    if (!el?.clientWidth || !el.clientHeight) return;
    const { clientWidth: w, clientHeight: h } = el;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, w < 480 && h < 480 ? 1.25 : 1.75));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // keep 2.75 units of height and 2.1 of width (raised arms) in frame
    const fit = Math.max(2.75, 2.1 / this.camera.aspect);
    this.camera.position.set(0, 1.42, fit / 2 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)));
    this.camera.lookAt(0, 1.2, 0);
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld();
  }

  private readonly locate = (x: number, y: number, out: THREE.Vector3) => {
    const r = this.renderer.domElement.getBoundingClientRect();
    if (!r.width || !r.height) return out;
    this.ndc.set(((x - r.left) / r.width) * 2 - 1, 1 - ((y - r.top) / r.height) * 2);
    this.ray.setFromCamera(this.ndc, this.camera);
    this.ray.ray.intersectPlane(this.plane, out);
    out.x = THREE.MathUtils.clamp(out.x, -4, 4);
    out.y = THREE.MathUtils.clamp(out.y, -1.5, 4);
    return out;
  };

  private readonly aimAt = (x: number, y: number) => this.locate(x, y, this.aimPoint);

  private readonly snap = () => {
    this.rig?.snap();
    this.sparkAt = 0;
  };

  private readonly tick = (now: number) => {
    this.frame = requestAnimationFrame(this.tick);
    const dt = Math.min((now - this.last) / 1000, 0.1);
    this.last = now;
    this.advance(dt, now / 1000);
    this.render();
  };

  private advance(dt: number, t: number) {
    const { rig, model } = this;
    if (!rig || !model || !this.active) return;

    if (this.next) {
      this.leaving += dt / LEAVE;
      if (this.leaving >= 1) this.arrive(this.next);
    }
    this.since += dt;

    // drop in from above, squash on landing; spring up and out when leaving
    const fall = Math.min(1, this.since / FALL);
    const height = (1 - fall * fall) * 1.1 + this.leaving ** 2 * 0.8;
    if (fall === 1 && !this.landed) {
      this.landed = true;
      rig.land();
    }
    model.position.y = height;
    this.renderer.domElement.style.opacity = String(Math.min(1, fall * 2.5) * (1 - this.leaving));
    this.shadow.material.opacity = Math.max(0, 1 - height);

    if (t - this.lastMove < IDLE_AFTER) this.locate(this.pointerX, this.pointerY, this.look);
    else
      this.look.set(
        this.front.x + Math.sin(t * 0.55) * 0.9 + Math.sin(t * 1.27) * 0.3,
        this.front.y + Math.sin(t * 0.43 + 1) * 0.25,
        this.front.z,
      );
    const pose =
      this.active.direct?.({ since: this.since - FALL, look: this.look, snap: this.snap, aimAt: this.aimAt }) ?? {};
    rig.setPose(pose);
    rig.update(dt, this.look);

    this.phone.visible = !!pose.phone;
    if (pose.phone) {
      this.phone.position.copy(rig.heldPoint);
      this.phone.position.y += height + 0.05;
      this.phone.position.z += 0.07;
      this.phone.rotation.set(-0.12, -0.14, -0.06);
    }
    this.sparkAt = Math.min(1, this.sparkAt + dt / 0.55);
    this.spark.lines.position.set(-0.56, 1.5 + height, 0.42);
    this.spark.set(this.sparkAt);
  }

  private render() {
    this.renderer.render(this.scene, this.camera);
  }

  private readonly sync = () => {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    if (this.disposed || !this.rig || !this.active) return;
    if (this.still.matches) {
      this.model!.position.y = 0;
      this.renderer.domElement.style.opacity = "1";
      this.rig.setPose({});
      this.rig.update(1 / 60, this.front);
      this.render();
    } else if (!document.hidden && (this.slots.get(this.active) ?? 0) > 0) {
      this.last = performance.now();
      this.frame = requestAnimationFrame(this.tick);
    }
  };

  private readonly move = (e: PointerEvent) => {
    this.pointerX = e.clientX;
    this.pointerY = e.clientY;
    this.lastMove = performance.now() / 1000;
  };
}

let stage: OwnerStage | undefined;
let linger = 0;

/** Lets the character appear in `slot.el`. Reports `onUnavailable` when WebGL is missing. */
export function joinOwnerStage(slot: OwnerSlot) {
  window.clearTimeout(linger);
  try {
    stage ??= new OwnerStage();
  } catch {
    slot.onUnavailable?.();
    return { greet: () => {}, leave: () => {} };
  }
  const joined = stage;
  joined.add(slot);
  return {
    greet: () => joined.greet(slot),
    leave: () => {
      joined.remove(slot);
      if (!joined.empty) return;
      window.clearTimeout(linger);
      linger = window.setTimeout(() => {
        if (!joined.empty) return;
        joined.dispose();
        if (stage === joined) stage = undefined;
      }, LINGER_MS);
    },
  };
}
