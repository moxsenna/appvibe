import * as THREE from "three";

/**
 * Procedural animation for `public/models/owner-chibi.glb`.
 *
 * Every bone is bound with an identity rotation, so rotations below are in plain
 * character axes: +X is the character's left, +Y up, +Z towards the viewer.
 */

type Side = "L" | "R";
const SIDES: readonly Side[] = ["L", "R"];
const FINGERS = ["thumb", "index", "middle", "ring", "pinky"] as const;
const { clamp, lerp, smoothstep } = THREE.MathUtils;

/** Damped spring; `freq` in Hz, `damping` 1 = no overshoot. */
class Spring {
  velocity = 0;
  value: number;
  private readonly freq: number;
  private readonly damping: number;
  constructor(value: number, freq: number, damping: number) {
    this.value = value;
    this.freq = freq;
    this.damping = damping;
  }
  step(target: number, dt: number) {
    const w = this.freq * Math.PI * 2;
    this.velocity += (w * w * (target - this.value) - 2 * this.damping * w * this.velocity) * dt;
    this.value += this.velocity * dt;
    return this.value;
  }
}

class Spring3 {
  readonly value = new THREE.Vector3();
  private axes: [Spring, Spring, Spring];
  constructor(v: THREE.Vector3, freq: number, damping: number) {
    this.axes = [new Spring(v.x, freq, damping), new Spring(v.y, freq, damping), new Spring(v.z, freq, damping)];
    this.value.copy(v);
  }
  step(t: THREE.Vector3, dt: number) {
    return this.value.set(this.axes[0].step(t.x, dt), this.axes[1].step(t.y, dt), this.axes[2].step(t.z, dt));
  }
}

interface Arm {
  hand: Spring3;
  reach: Spring;
  forward: THREE.Vector3;
  palm: THREE.Vector3;
  curlAxis: THREE.Vector3;
}

/** Scripted overrides, each 0..1 unless noted. */
export interface OwnerPose {
  /** Right hand up, fingers ready to snap. */
  raise?: number;
  /** Puzzled look at the mess. */
  worry?: number;
  /** Extra warmth on top of the resting smile. */
  smile?: number;
  /** Left hand holds a phone in front of the chest. */
  phone?: boolean;
  /** Right arm keeps pointing at this spot (model space). */
  point?: THREE.Vector3;
}

const Z = new THREE.Vector3(0, 0, 1);
const MAX_STEP = 1 / 120;
const GREET_SECONDS = 2.2;

export class OwnerRig {
  private bones = new Map<string, THREE.Object3D>();
  private rest = new Map<string, THREE.Vector3>();
  private arms: Record<Side, Arm>;
  private feet: Record<Side, THREE.Vector3>;

  private eyeYaw = new Spring(0, 5, 0.9);
  private eyePitch = new Spring(0, 5, 0.9);
  private headYaw = new Spring(0, 1.7, 0.72);
  private headPitch = new Spring(0, 1.7, 0.75);
  private headRoll = new Spring(0, 1.3, 0.6);
  private chestYaw = new Spring(0, 1.1, 0.7);
  private chestPitch = new Spring(0, 1.1, 0.75);
  private shift = new Spring(0, 0.95, 0.65);
  private crouch = new Spring(0, 2.2, 0.45);
  private smile = new Spring(0.25, 2, 0.8);
  private browLift = new Spring(0, 3, 0.7);
  private hairSway = new Spring(0, 2.6, 0.3);

  private poseSmile = new Spring(0, 2, 0.8);
  private worry = new Spring(0, 1.6, 0.8);
  private raise = new Spring(0, 2.4, 0.75);
  private phone = new Spring(0, 1.6, 0.8);
  private script: OwnerPose = {};
  private snapAt = -10;
  private readonly palmPoint = new THREE.Vector3();

  private time = 0;
  private nextBlink = 1.6;
  private blinkAt = -1;
  private greetAt = -10;

  private v1 = new THREE.Vector3();
  private v2 = new THREE.Vector3();
  private v3 = new THREE.Vector3();
  private wave = new THREE.Vector3();
  private q1 = new THREE.Quaternion();
  private q2 = new THREE.Quaternion();
  private q3 = new THREE.Quaternion();

  private readonly root: THREE.Object3D;

  constructor(root: THREE.Object3D) {
    this.root = root;
    root.updateMatrixWorld(true);
    root.traverse((o) => {
      if (!(o as THREE.Bone).isBone) return;
      this.bones.set(o.name, o);
      this.rest.set(o.name, o.position.clone());
    });
    const arm = (s: Side): Arm => {
      const forward = this.rest.get(`hand${s}`)!.clone().normalize();
      const palm = new THREE.Vector3().crossVectors(Z, forward).normalize();
      if (palm.x > 0 === (s === "L")) palm.negate();
      return {
        hand: new Spring3(this.relaxedHand(s, new THREE.Vector3()), 1.7, 0.62),
        reach: new Spring(0, 1.5, 0.8),
        forward,
        palm,
        curlAxis: new THREE.Vector3().crossVectors(forward, palm),
      };
    };
    this.arms = { L: arm("L"), R: arm("R") };
    this.feet = { L: this.position("footL", new THREE.Vector3()), R: this.position("footR", new THREE.Vector3()) };
  }

  /** Wave, hop and grin. */
  greet() {
    if (this.time - this.greetAt > GREET_SECONDS) this.greetAt = this.time;
  }

  /** Scripted layer; anything left out falls back to following the pointer. */
  setPose(pose: OwnerPose) {
    this.script = pose;
  }

  /** Finger snap with a small knee dip; pair it with `raise: 1`. */
  snap() {
    this.snapAt = this.time;
    this.crouch.velocity += 0.55;
  }

  /** Absorb a landing. */
  land() {
    this.crouch.velocity += 1.5;
  }

  /** Centre of the left palm in model space, for held props. */
  get heldPoint() {
    const arm = this.arms.L;
    this.position("handL", this.palmPoint);
    const q = this.modelRotation(this.bone("handL"), this.q1);
    return this.palmPoint.addScaledVector(this.v1.copy(arm.forward).applyQuaternion(q), 0.1);
  }

  /** `target` is the point the character attends to, in the model's own space. */
  update(delta: number, target: THREE.Vector3) {
    let left = Math.min(delta, 0.1);
    while (left > 1e-5) {
      const dt = Math.min(left, MAX_STEP);
      this.simulate(dt, target);
      left -= dt;
    }
    this.pose();
  }

  private bone(name: string) {
    const b = this.bones.get(name);
    if (!b) throw new Error(`Owner rig is missing bone "${name}"`);
    return b;
  }

  /** Bone position in model space. */
  private position(name: string, out: THREE.Vector3) {
    return this.root.worldToLocal(this.bone(name).getWorldPosition(out));
  }

  private relaxedHand(s: Side, out: THREE.Vector3) {
    return out.set((s === "L" ? 1 : -1) * 0.43, 0.7, 0.11);
  }

  private greeting() {
    const t = this.time - this.greetAt;
    return smoothstep(t, 0, 0.25) * (1 - smoothstep(t, GREET_SECONDS - 0.45, GREET_SECONDS));
  }

  /** 0..1 pulse right after the fingers let go. */
  private snapping() {
    const t = this.time - this.snapAt;
    return smoothstep(t, 0, 0.05) * (1 - smoothstep(t, 0.12, 0.5));
  }

  private simulate(dt: number, target: THREE.Vector3) {
    this.time += dt;
    const t = this.time;
    const greet = this.greeting();

    // Gaze: eyes arrive first, then the head, then the torso.
    const dx = target.x - this.shift.value;
    const dy = target.y - 1.78;
    const dz = Math.max(0.35, target.z);
    // Meet the visitor's gaze during the wave, even when they tap below the feet.
    const yaw = Math.atan2(dx, dz) * (1 - greet);
    const pitch = -Math.atan2(dy, Math.hypot(dx, dz)) * (1 - greet);
    this.headYaw.step(clamp(yaw * 0.62, -0.78, 0.78), dt);
    this.headPitch.step(clamp(pitch * 0.55, -0.42, 0.36), dt);
    this.headRoll.step(clamp(-yaw * 0.1, -0.13, 0.13) + greet * 0.12 + this.worry.value * 0.13 * Math.sin(t * 1.5), dt);
    this.chestYaw.step(clamp(yaw * 0.3, -0.4, 0.4), dt);
    this.chestPitch.step(clamp(pitch * 0.16, -0.1, 0.15), dt);
    this.eyeYaw.step(clamp(yaw - this.headYaw.value - this.chestYaw.value, -0.42, 0.42), dt);
    this.eyePitch.step(clamp(pitch - this.headPitch.value, -0.26, 0.3), dt);
    this.shift.step(clamp(target.x * 0.075, -0.085, 0.085), dt);

    this.poseSmile.step(this.script.smile ?? 0, dt);
    this.worry.step(this.script.worry ?? 0, dt);
    this.raise.step(this.script.raise ?? 0, dt);
    this.phone.step(this.script.phone ? 1 : 0, dt);

    const hop = t - this.greetAt;
    const crouchTarget = (hop < 0.16 ? 0.06 : 0) + clamp((0.95 - target.y) * 0.06, 0, 0.055);
    this.crouch.step(crouchTarget, dt);
    this.hairSway.step(-this.headYaw.velocity * 0.05, dt);

    const near = 1 - smoothstep(Math.hypot(dx, dy), 0.25, 1.3);
    this.smile.step(0.22 + near * 0.3 + greet * 0.5 + this.poseSmile.value * 0.5 - this.worry.value * 0.5, dt);
    this.browLift.step(clamp(dy * 0.3, -0.25, 0.5) + greet * 0.6 + this.poseSmile.value * 0.3 - this.worry.value * 0.1, dt);

    // Blinks, sometimes doubled.
    if (t > this.nextBlink) {
      this.blinkAt = t;
      this.nextBlink = t + (Math.random() < 0.18 ? 0.28 : 2 + Math.random() * 3.2);
    }

    // The arm on the cursor's side points at it; the other one balances.
    for (const s of SIDES) {
      const k = s === "L" ? 1 : -1;
      const arm = this.arms[s];
      const out = k * target.x;
      let reach = smoothstep(out, 0.42, 0.85) * smoothstep(target.y, 0.35, 0.9) * (1 - smoothstep(target.z, 1, 1.6));
      const waving = s === "R" ? greet : 0;
      const raised = s === "R" ? clamp(this.raise.value, 0, 1) * (1 - greet) : 0;
      const holding = s === "L" ? clamp(this.phone.value, 0, 1) : 0;
      const point = s === "R" ? this.script.point : undefined;
      if (point) reach = 1;
      reach = Math.max(reach * (1 - greet) * (1 - holding), waving, raised, holding);
      arm.reach.step(reach, dt);

      const goal = this.relaxedHand(s, this.v1);
      goal.x += this.shift.value - this.chestYaw.velocity * 0.02;
      goal.y += Math.sin(t * 1.7 + k) * 0.005;
      goal.z += -k * this.chestYaw.value * 0.22 + Math.sin(t * 0.9 + k * 1.4) * 0.012;
      const shoulder = this.v2.set(k * 0.26 + this.shift.value, 1.1, 0);
      const aim = this.v3.copy(point ?? target).sub(shoulder);
      aim.z = clamp(aim.z, 0.1, 0.45);
      // stay clear of the (large) head: never steeper than ~35 degrees
      const outward = Math.max(0.3, Math.abs(aim.x));
      aim.x = k * outward;
      aim.y = clamp(aim.y, -outward, outward * 0.7);
      aim.z = Math.min(aim.z, outward * 0.6);
      // scripted pointing straightens the elbow so the finger itself lies on the line
      aim.normalize().multiplyScalar(point ? 0.52 : 0.44).add(shoulder);
      if (waving > 0) {
        const swing = Math.sin((t - this.greetAt) * 13);
        shoulder.add(this.wave.set(k * (0.3 + swing * 0.07), 0.29, 0.14));
        aim.lerp(shoulder, waving);
      } else if (raised > 0) {
        const flick = this.snapping();
        aim.lerp(shoulder.add(this.wave.set(k * (0.27 + flick * 0.03), 0.27 - flick * 0.05, 0.2)), raised);
      } else if (holding > 0) {
        aim.lerp(shoulder.add(this.wave.set(0.2, -0.02 + Math.sin(t * 1.7) * 0.006, 0.17)), holding);
      }
      arm.hand.step(goal.lerp(aim, reach), dt);
    }
  }

  private pose() {
    const t = this.time;
    const greet = this.greeting();
    const breath = Math.sin(t * 1.9);

    // Hips carry the weight shift, crouch and hop; feet stay planted by IK.
    const hop = this.time - this.greetAt - 0.16;
    const air = hop > 0 && hop < 0.36 ? Math.sin((hop / 0.36) * Math.PI) * 0.1 : 0;
    const hips = this.bone("hips");
    hips.position.copy(this.rest.get("hips")!);
    hips.position.x += this.shift.value;
    hips.position.y += -0.014 - this.crouch.value + breath * 0.002 + air - Math.abs(this.shift.value) * 0.12;
    hips.rotation.set(this.crouch.value * 1.2, this.chestYaw.value * 0.35, this.shift.value * 0.55);

    const roll = -this.shift.value * 0.75;
    this.bone("spine").rotation.set(this.chestPitch.value * 0.5, this.chestYaw.value * 0.3, roll);
    const chest = this.bone("chest");
    chest.rotation.set(this.chestPitch.value * 0.5 - breath * 0.012, this.chestYaw.value * 0.35, roll * 0.6);
    chest.scale.setScalar(1 + breath * 0.006);
    this.bone("neck").rotation.set(this.headPitch.value * 0.25, this.headYaw.value * 0.25, this.headRoll.value * 0.35);
    const head = this.bone("head");
    head.rotation.set(this.headPitch.value * 0.75 + breath * 0.008, this.headYaw.value * 0.75, this.headRoll.value * 0.65);
    head.scale.setScalar(1 / chest.scale.x);
    this.bone("hairFront").rotation.set(-this.headPitch.velocity * 0.012, 0, this.hairSway.value);

    this.face(t, greet);

    for (const s of SIDES) {
      const k = s === "L" ? 1 : -1;
      this.bone(`clavicle${s}`).rotation.set(0, 0, k * (this.arms[s].reach.value * 0.2 + breath * 0.012));
    }
    this.root.updateMatrixWorld(true);
    for (const s of SIDES) {
      this.leg(s, air);
      this.arm(s, greet);
    }
  }

  private face(t: number, greet: number) {
    const since = t - this.blinkAt;
    const blink = since < 0.17 ? Math.sin((since / 0.17) * Math.PI) : 0;
    const smile = this.smile.value;
    for (const s of SIDES) {
      const k = s === "L" ? 1 : -1;
      this.bone(`eye${s}`).rotation.set(this.eyePitch.value, this.eyeYaw.value, 0, "YXZ");
      const follow = this.eyePitch.value * 0.55 - this.browLift.value * 0.12;
      // Translate the weighted margins so blinking leaves the skin normals stationary.
      this.offset(`lidUpper${s}`, 0, lerp(-follow * 0.095, -0.052, blink), 0.024 * blink + Math.max(0, follow) * 0.038 * (1 - blink));
      this.offset(`lidLower${s}`, 0, lerp(smile * 0.009 - this.eyePitch.value * 0.024, 0.022, blink), 0.009 * blink + 0.007);

      this.offset(`brow${s}`, 0, this.browLift.value * 0.018 - blink * 0.006, 0);
      this.offset(`browInner${s}`, 0, Math.max(0, this.browLift.value) * 0.008, 0);
      this.bone(`brow${s}`).rotation.z = -k * (this.browLift.value * 0.065);
      this.offset(`mouth${s}`, k * smile * 0.022, smile * 0.026, -smile * 0.012);
      this.offset(`cheek${s}`, k * smile * 0.006, smile * 0.018, smile * 0.012);
    }
    this.offset("jaw", 0, -greet * 0.008, 0);
  }

  private offset(name: string, x: number, y: number, z: number) {
    this.bone(name).position.copy(this.rest.get(name)!).add(this.q3v.set(x, y, z));
  }
  private q3v = new THREE.Vector3();

  private leg(s: Side, air: number) {
    const k = s === "L" ? 1 : -1;
    const ankle = this.v1.copy(this.feet[s]);
    ankle.y += air * 0.9;
    this.limb(`thigh${s}`, `shin${s}`, `foot${s}`, ankle, this.v2.set(k * 0.12, 0, 1));
    const foot = this.bone(`foot${s}`);
    this.setModelRotation(foot, this.q1.setFromAxisAngle(this.v1.set(1, 0, 0), air * 4));
    this.bone(`toe${s}`).rotation.x = -air * 2;
  }

  private arm(s: Side, greet: number) {
    const k = s === "L" ? 1 : -1;
    const arm = this.arms[s];
    const reach = clamp(arm.reach.value, 0, 1);
    this.limb(
      `upperArm${s}`,
      `forearm${s}`,
      `hand${s}`,
      this.v1.copy(arm.hand.value),
      this.v2.set(k * 0.55, -0.7, lerp(-0.75, -0.15, reach)),
    );

    // Turn the palm towards the viewer while the arm is up.
    const forearm = this.bone(`forearm${s}`);
    const waving = s === "R" ? greet : 0;
    const world = this.modelRotation(forearm, this.q1);
    const axis = this.v1.copy(arm.forward).applyQuaternion(world);
    const palm = this.v2.copy(arm.palm).applyQuaternion(world);
    const raised = s === "R" ? clamp(this.raise.value, 0, 1) * (1 - greet) : 0;
    const holding = s === "L" ? clamp(this.phone.value, 0, 1) : 0;
    const facing = Math.max(waving, raised * 0.9, holding);
    const want = this.v3.set(-k * 0.25 * (1 - holding), -0.35 * (1 - holding), lerp(0.35, 1, facing)).projectOnPlane(axis).normalize();
    const angle = Math.atan2(this.q3v.crossVectors(palm, want).dot(axis), palm.dot(want));
    const twist = angle * reach * lerp(0.55, 0.95, facing);
    this.q2.setFromAxisAngle(arm.forward, twist * 0.4);
    forearm.quaternion.multiply(this.q2);

    const hand = this.bone(`hand${s}`);
    const lag = clamp(arm.reach.velocity * 0.06, -0.3, 0.3);
    hand.quaternion
      .setFromAxisAngle(arm.forward, twist * 0.6)
      .multiply(this.q2.setFromAxisAngle(arm.curlAxis, 0.1 * (1 - reach) + lag - holding * 0.7))
      .multiply(this.q3.setFromAxisAngle(arm.palm, waving * Math.sin((this.time - this.greetAt) * 13 - 0.9) * 0.28 * k));

    const pointing = reach * (1 - waving);
    FINGERS.forEach((f, i) => {
      const idle = 0.24 + i * 0.05 + Math.sin(this.time * 1.3 + i * 0.7 + k) * 0.05;
      const folded = f === "index" ? (s === "R" && this.script.point ? 0.02 : -0.12) : f === "thumb" ? 0.45 : 1.15;
      let curl = lerp(lerp(idle, folded, pointing), -0.14, waving);
      // thumb and middle finger press together, then slide apart on the snap
      const flick = this.snapping();
      const press = f === "thumb" ? 0.75 - flick * 0.35 : f === "middle" ? 0.72 + flick * 0.75 : f === "index" ? 0.1 : 1.05;
      curl = lerp(curl, press, raised);
      // flat behind the phone, only the thumb comes round the edge
      curl = lerp(curl, f === "thumb" ? 0.1 : -0.16, holding);
      const spread = f === "thumb" ? 0 : (i - 2.5) * 0.09 * waving * k;
      this.bone(`${f}1${s}`).quaternion
        .setFromAxisAngle(arm.palm, spread)
        .multiply(this.q2.setFromAxisAngle(arm.curlAxis, curl));
      this.bone(`${f}2${s}`).quaternion.setFromAxisAngle(arm.curlAxis, curl * 1.15);
    });
  }

  /** Two-bone IK in model space. `pole` is the direction the middle joint bends to. */
  private limb(upper: string, lower: string, end: string, goal: THREE.Vector3, pole: THREE.Vector3) {
    const u = this.bone(upper);
    const l = this.bone(lower);
    const a = this.position(upper, new THREE.Vector3());
    const restU = this.rest.get(lower)!;
    const restL = this.rest.get(end)!;
    const l1 = restU.length();
    const l2 = restL.length();
    const dir = goal.clone().sub(a);
    const d = clamp(dir.length(), Math.abs(l1 - l2) + 0.02, (l1 + l2) * 0.998);
    dir.normalize();
    const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
    const bend = pole.clone().projectOnPlane(dir).normalize();
    const mid = a.clone().addScaledVector(dir, along).addScaledVector(bend, Math.sqrt(Math.max(0, l1 * l1 - along * along)));
    const tip = a.clone().addScaledVector(dir, d);

    const q = new THREE.Quaternion();
    q.setFromUnitVectors(restU.clone().normalize(), mid.clone().sub(a).normalize());
    this.setModelRotation(u, q);
    q.setFromUnitVectors(restL.clone().normalize(), tip.sub(mid).normalize());
    this.setModelRotation(l, q);
  }

  private modelRotation(o: THREE.Object3D, out: THREE.Quaternion) {
    o.getWorldQuaternion(out);
    return out.premultiply(this.root.getWorldQuaternion(new THREE.Quaternion()).invert());
  }

  private setModelRotation(o: THREE.Object3D, q: THREE.Quaternion) {
    const parent = this.modelRotation(o.parent!, new THREE.Quaternion());
    o.quaternion.copy(parent.invert().multiply(q));
    o.updateMatrixWorld(true);
  }
}
