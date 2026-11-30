import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { cn } from "@/lib/cn";
import { createHeroLogo, logoIntroSeconds } from "../home/heroLogo";
import {
  NODE_FRAGMENT,
  NODE_VERTEX,
  ORBIT_RING_FRAGMENT,
  ORBIT_RING_VERTEX,
  PARTICLE_FRAGMENT,
  PARTICLE_VERTEX,
  attachWebGLViewportGuards,
  isCompactViewport,
  parseHexRgb,
  prefersReducedMotion,
  readCssScrollState,
} from "./shaders/coreShaders";

export interface HeroWebGLCanvasProps {
  /** Normalized scroll progress [0..1] driving core dispersion and camera dolly. */
  scrollProgress?: number;
  /** Optional hex accent highlight color (defaults to Luminous Ice-Teal #7FB3BC). */
  activeAccent?: string;
  /** Visual displacement & luminance multiplier (default 1.0). */
  intensity?: number;
  /** Enables pointer drag-to-orbit, click shockwave, and particle repulsion (default true). */
  interactive?: boolean;
  className?: string;
}

interface OrbitRingSpec {
  radius: number;
  tube: number;
  speed: number;
  phase: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scrollSign: number;
}

const DEFAULT_ACCENT_RGB: readonly [number, number, number] = [0.498, 0.702, 0.737]; // #7FB3BC

const ORBIT_RING_SPECS: readonly OrbitRingSpec[] = [
  { radius: 1.76, tube: 0.0085, speed: 0.16, phase: 0.12, rotX: 1.18, rotY: 0.34, rotZ: 0.22, scrollSign: 1 },
  { radius: 2.06, tube: 0.007, speed: -0.12, phase: 0.58, rotX: -0.92, rotY: 0.58, rotZ: -0.35, scrollSign: -1 },
  { radius: 2.38, tube: 0.0055, speed: 0.09, phase: 0.35, rotX: 0.48, rotY: -0.84, rotZ: 0.64, scrollSign: 1 },
];

/** Builds a smooth multi-stop additive volumetric glow texture with zero hard square edges. */
function createRadialHaloTexture(
  innerRgba: string,
  midRgba: string,
  outerRgba: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createRadialGradient(256, 256, 8, 256, 256, 254);
    grad.addColorStop(0.0, innerRgba);
    grad.addColorStop(0.32, midRgba);
    grad.addColorStop(0.68, outerRgba);
    grad.addColorStop(1.0, "rgba(13, 17, 22, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

function seededUnit(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function createOrbitalParticleGeometry(count: number): THREE.BufferGeometry {
  const positions = new Float32Array(count * 3);
  const randoms = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const tones = new Float32Array(count);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const ySphere = 1 - 2 * t;
    const radialSlice = Math.sqrt(Math.max(0, 1 - ySphere * ySphere));
    const phi = goldenAngle * i + seededUnit(i + 1) * 0.45;

    const bandSelect = seededUnit(i * 3 + 7);
    const radius =
      bandSelect < 0.42
        ? 1.64 + seededUnit(i * 5 + 2) * 0.36
        : bandSelect < 0.80
          ? 2.06 + seededUnit(i * 7 + 3) * 0.52
          : 2.60 + seededUnit(i * 11 + 5) * 0.62;

    positions[i * 3] = Math.cos(phi) * radialSlice * radius;
    positions[i * 3 + 1] = ySphere * radius * 0.74;
    positions[i * 3 + 2] = Math.sin(phi) * radialSlice * radius;

    randoms[i * 3] = seededUnit(i * 13 + 1);
    randoms[i * 3 + 1] = seededUnit(i * 17 + 4);
    randoms[i * 3 + 2] = seededUnit(i * 19 + 9);

    sizes[i] = 1.85 + seededUnit(i * 23 + 11) * 3.4;
    tones[i] = seededUnit(i * 29 + 13);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 3));
  geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute("aTone", new THREE.BufferAttribute(tones, 1));
  return geometry;
}

/** Deduplicates icosahedron vertices into crisp unique geodesic telemetry node positions. */
function createTelemetryNodeGeometry(radius: number, detail: number): THREE.BufferGeometry {
  const base = new THREE.IcosahedronGeometry(radius, detail);
  const posAttr = base.getAttribute("position");
  const seen = new Set<string>();
  const unique: number[] = [];

  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const z = posAttr.getZ(i);
    const key = `${Math.round(x * 1000)}:${Math.round(y * 1000)}:${Math.round(z * 1000)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(x, y, z);
  }

  base.dispose();
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(unique, 3));
  return geometry;
}

export function HeroWebGLCanvas({
  scrollProgress,
  activeAccent,
  intensity = 1,
  interactive = true,
  className,
}: HeroWebGLCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const propsRef = useRef({
    scrollProgress,
    accentRgb: parseHexRgb(activeAccent, DEFAULT_ACCENT_RGB),
    intensity,
    interactive,
  });
  const staticRepaintRef = useRef<(() => void) | null>(null);
  const wakeRef = useRef<(() => void) | null>(null);
  const interactiveSyncRef = useRef<((enabled: boolean) => void) | null>(null);

  useEffect(() => {
    propsRef.current = {
      scrollProgress,
      accentRgb: parseHexRgb(activeAccent, DEFAULT_ACCENT_RGB),
      intensity,
      interactive,
    };
    interactiveSyncRef.current?.(interactive);
    wakeRef.current?.();
    staticRepaintRef.current?.();
  }, [scrollProgress, activeAccent, intensity, interactive]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const compact = isCompactViewport();
    const disposables: Array<{ dispose: () => void }> = [];

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 40);
    let baseCameraZ = 5.55;
    camera.position.set(0, 0, baseCameraZ);

    const outerHaloTex = createRadialHaloTexture(
      "rgba(127, 179, 188, 0.56)",
      "rgba(75, 127, 136, 0.28)",
      "rgba(43, 91, 102, 0.10)"
    );
    const coronaHaloTex = createRadialHaloTexture(
      "rgba(227, 243, 246, 0.82)",
      "rgba(127, 179, 188, 0.46)",
      "rgba(43, 91, 102, 0.10)"
    );
    disposables.push(outerHaloTex, coronaHaloTex);

    const initialAccent = new THREE.Vector3(
      propsRef.current.accentRgb[0],
      propsRef.current.accentRgb[1],
      propsRef.current.accentRgb[2]
    );

    // 0. Additive Volumetric Halo Glow Layers behind sculpture so it pops off #0D1116
    const outerHaloMat = new THREE.SpriteMaterial({
      map: outerHaloTex,
      color: new THREE.Color(initialAccent.x, initialAccent.y, initialAccent.z),
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
    });
    const outerHaloSprite = new THREE.Sprite(outerHaloMat);
    outerHaloSprite.position.set(0, 0, -0.75);
    outerHaloSprite.scale.set(6.9, 6.9, 1);
    outerHaloSprite.renderOrder = -2;
    scene.add(outerHaloSprite);

    const coronaHaloMat = new THREE.SpriteMaterial({
      map: coronaHaloTex,
      color: new THREE.Color(0.84, 0.93, 0.96),
      transparent: true,
      opacity: 0.54,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
    });
    const coronaHaloSprite = new THREE.Sprite(coronaHaloMat);
    coronaHaloSprite.position.set(0, 0, -0.35);
    coronaHaloSprite.scale.set(3.85, 3.85, 1);
    coronaHaloSprite.renderOrder = -1;
    scene.add(coronaHaloSprite);
    disposables.push(outerHaloMat, coronaHaloMat);

    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const logo = createHeroLogo();
    logo.group.scale.setScalar(compact ? 2.35 : 2.62);
    coreGroup.add(logo.group);
    disposables.push(logo);

    const fillLight = new THREE.HemisphereLight(0xcfeff4, 0x35545c, 1.65);
    const keyLight = new THREE.DirectionalLight(0xcdecf5, 2.65);
    keyLight.position.set(-2, 4, 5);
    const rippleLight = new THREE.PointLight(0x99e6f0, 0, 4);
    scene.add(fillLight, keyLight, rippleLight);

    // 3. Digital Telemetry Geodesic Node Constellation
    const nodeGeometry = createTelemetryNodeGeometry(1.46, 2);
    const nodeMaterial = new THREE.ShaderMaterial({
      vertexShader: NODE_VERTEX,
      fragmentShader: NODE_FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.75) },
        uIntensity: { value: propsRef.current.intensity },
        uAccent: { value: initialAccent.clone() },
        uModeMatrix: { value: 0 },
        uModeNebula: { value: 1 },
        uShock: { value: 0 },
      },
    });
    const telemetryNodes = new THREE.Points(nodeGeometry, nodeMaterial);
    telemetryNodes.renderOrder = 5;
    coreGroup.add(telemetryNodes);
    disposables.push(nodeGeometry, nodeMaterial);

    // 5. Architectural Orbital Gyroscope Tracks
    const ringSegs = compact ? 80 : 140;
    const orbitalRings = ORBIT_RING_SPECS.map((spec) => {
      const geo = new THREE.TorusGeometry(spec.radius, spec.tube, 8, ringSegs);
      const mat = new THREE.ShaderMaterial({
        vertexShader: ORBIT_RING_VERTEX,
        fragmentShader: ORBIT_RING_FRAGMENT,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uSpeed: { value: spec.speed },
          uPhase: { value: spec.phase },
          uIntensity: { value: propsRef.current.intensity },
          uAccent: { value: initialAccent.clone() },
          uModeMatrix: { value: 0 },
          uModeNebula: { value: 1 },
          uShock: { value: 0 },
        },
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.set(spec.rotX, spec.rotY, spec.rotZ);
      mesh.renderOrder = 3;
      coreGroup.add(mesh);
      disposables.push(geo, mat);
      return { mesh, material: mat, spec };
    });

    // 6. Interactive GPU Orbital Particle Constellation & Cyclone
    const particleGeometry = createOrbitalParticleGeometry(compact ? 520 : 1400);
    const particleMaterial = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX,
      fragmentShader: PARTICLE_FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uHoverNdc: { value: new THREE.Vector2(0, 0) },
        uHoverActive: { value: 0 },
        uAspect: { value: 1.5 },
        uScroll: { value: 0 },
        uVelocity: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.75) },
        uIntensity: { value: propsRef.current.intensity },
        uAccent: { value: initialAccent.clone() },
        uModeMatrix: { value: 0 },
        uModeNebula: { value: 1 },
        uShock: { value: 0 },
      },
    });
    const particlePoints = new THREE.Points(particleGeometry, particleMaterial);
    particlePoints.renderOrder = 6;
    scene.add(particlePoints);
    disposables.push(particleGeometry, particleMaterial);

    let elapsed = prefersReducedMotion() ? 2.4 : 0;
    let contextLost = false;
    const mouseTarget = { x: 0, y: 0 };
    const mouseCurrent = { x: 0, y: 0 };
    const hoverNdcTarget = { x: 0, y: 0 };
    const hoverNdcCurrent = { x: 0, y: 0 };
    let hoverActiveTarget = 0;
    let hoverActiveCurrent = 0;
    let scrollCurrent = 0;
    let velocityCurrent = 0;

    // Interactive Drag-to-Orbit + Spring Momentum + Click Shockwave state
    let logoIntroElapsed = prefersReducedMotion() ? logoIntroSeconds : 0;
    let userYaw = 0;
    let userPitch = 0;
    let velYaw = 0;
    let velPitch = 0;
    let pointerDown = false;
    let isDragging = false;
    let activePointerId: number | null = null;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY = 0;
    let lastMoveTs = 0;
    let totalDragDist = 0;

    let shockActive = false;
    let shockProgress = 0;
    const raycaster = new THREE.Raycaster();
    const coreHitSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 1.42);
    const tmpHitWorld = new THREE.Vector3();
    const tmpClosest = new THREE.Vector3();

    const accentCurrent = new THREE.Vector3(
      initialAccent.x,
      initialAccent.y,
      initialAccent.z
    );

    const syncUniformsAndRender = (dt: number) => {
      if (contextLost) return;

      const cssScroll = readCssScrollState();
      const scrollTarget =
        typeof propsRef.current.scrollProgress === "number"
          ? Math.max(0, Math.min(1, propsRef.current.scrollProgress))
          : cssScroll.progress;

      const smoothAlpha = dt > 0 ? 1 - Math.exp(-6.5 * dt) : 1;
      const fastAlpha = dt > 0 ? 1 - Math.exp(-9.0 * dt) : 1;

      mouseCurrent.x += (mouseTarget.x - mouseCurrent.x) * smoothAlpha;
      mouseCurrent.y += (mouseTarget.y - mouseCurrent.y) * smoothAlpha;
      hoverNdcCurrent.x += (hoverNdcTarget.x - hoverNdcCurrent.x) * fastAlpha;
      hoverNdcCurrent.y += (hoverNdcTarget.y - hoverNdcCurrent.y) * fastAlpha;
      hoverActiveCurrent += (hoverActiveTarget - hoverActiveCurrent) * smoothAlpha;
      scrollCurrent += (scrollTarget - scrollCurrent) * smoothAlpha;
      velocityCurrent += (cssScroll.velocity - velocityCurrent) * fastAlpha;

      // Advance click shockwave cleanly
      if (shockActive && dt > 0) {
        shockProgress += dt / 0.88;
        if (shockProgress >= 1) {
          shockProgress = 0;
          shockActive = false;
        }
      } else if (dt === 0 && !shockActive) {
        shockProgress = 0;
      }

      // Spin physics: direct drag + inertial angular velocity + gentle auto orbit
      if (dt > 0) {
        if (!isDragging) {
          userYaw += velYaw * dt;
          userPitch = Math.max(-1.35, Math.min(1.35, userPitch + velPitch * dt));
          const damping = Math.exp(-3.4 * dt);
          userYaw *= damping;
          userPitch *= damping;
          velYaw *= damping;
          velPitch *= damping;
          if (Math.abs(velYaw) < 0.002) velYaw = 0;
          if (Math.abs(velPitch) < 0.002) velPitch = 0;
        }
        logoIntroElapsed = Math.min(logoIntroSeconds, logoIntroElapsed + dt);
      }

      const [ar, ag, ab] = propsRef.current.accentRgb;
      accentCurrent.lerp(new THREE.Vector3(ar, ag, ab), smoothAlpha);
      const nextIntensity = propsRef.current.intensity;

      // Halo glow reactivity
      const haloBreath = 1 + Math.sin(elapsed * 1.45) * 0.035 + 0.2 + shockProgress * 0.12;
      outerHaloSprite.scale.set(6.9 * haloBreath, 6.9 * haloBreath, 1);
      outerHaloMat.color.setRGB(accentCurrent.x, accentCurrent.y, accentCurrent.z);
      outerHaloMat.opacity = (0.44 + 0.16 + Math.sin(shockProgress * Math.PI) * 0.18) * Math.min(1.3, nextIntensity);

      const coronaScale = 3.85 * (1 + Math.sin(elapsed * 2.1) * 0.025 + 0.12 + Math.sin(shockProgress * Math.PI) * 0.15);
      coronaHaloSprite.scale.set(coronaScale, coronaScale, 1);
      coronaHaloMat.opacity = (0.52 + Math.sin(shockProgress * Math.PI) * 0.24) * Math.min(1.3, nextIntensity);

      nodeMaterial.uniforms.uTime.value = elapsed;
      nodeMaterial.uniforms.uIntensity.value = nextIntensity;
      nodeMaterial.uniforms.uAccent.value.copy(accentCurrent);
      nodeMaterial.uniforms.uShock.value = shockProgress;

      particleMaterial.uniforms.uTime.value = elapsed;
      particleMaterial.uniforms.uMouse.value.set(mouseCurrent.x, mouseCurrent.y);
      particleMaterial.uniforms.uHoverNdc.value.set(hoverNdcCurrent.x, hoverNdcCurrent.y);
      particleMaterial.uniforms.uHoverActive.value = propsRef.current.interactive ? hoverActiveCurrent : 0;
      particleMaterial.uniforms.uScroll.value = scrollCurrent;
      particleMaterial.uniforms.uVelocity.value = velocityCurrent;
      particleMaterial.uniforms.uIntensity.value = nextIntensity;
      particleMaterial.uniforms.uAccent.value.copy(accentCurrent);
      particleMaterial.uniforms.uShock.value = shockProgress;

      for (let i = 0; i < orbitalRings.length; i++) {
        const ring = orbitalRings[i];
        ring.material.uniforms.uTime.value = elapsed;
        ring.material.uniforms.uIntensity.value = nextIntensity;
        ring.material.uniforms.uAccent.value.copy(accentCurrent);
        ring.material.uniforms.uShock.value = shockProgress;

        // Wider gyroscope tilt modulation for Orbital Core
        const gyroTilt = i === 2 ? 0.55 : i === 1 ? -0.35 : 0.22;
        ring.mesh.rotation.x = ring.spec.rotX + gyroTilt;
        ring.mesh.rotation.y = ring.spec.rotY + elapsed * 0.04 * ring.spec.scrollSign;
        ring.mesh.rotation.z =
          ring.spec.rotZ + ring.spec.scrollSign * (elapsed * 0.085 + scrollCurrent * 0.42);
      }

      const parallaxWeight = isDragging ? 0.25 : 1.0;
      const intro = logo.updateIntro(logoIntroElapsed);
      const idlePhase = Math.max(0, elapsed - logoIntroSeconds) * 2 * Math.PI / 10.5;
      const reducedMotion = prefersReducedMotion();
      coreGroup.rotation.y = reducedMotion ? 0 : THREE.MathUtils.clamp(
        -0.64 * intro + 0.38 * Math.sin(idlePhase) + userYaw + mouseCurrent.x * 0.28 * parallaxWeight + scrollCurrent * 0.55,
        -0.95, 0.95
      );
      coreGroup.rotation.x = reducedMotion ? 0 :
        -0.28 * intro + userPitch + Math.sin(idlePhase * 2) * 0.105 - mouseCurrent.y * 0.22 * parallaxWeight + scrollCurrent * 0.42;
      rippleLight.intensity = 4 * Math.sin(shockProgress * Math.PI);
      telemetryNodes.rotation.y = elapsed * 0.12;

      particlePoints.rotation.y = elapsed * 0.05 + userYaw * 0.42 + mouseCurrent.x * 0.12;
      particlePoints.rotation.x = userPitch * 0.25 - mouseCurrent.y * 0.08;

      camera.position.z = baseCameraZ + scrollCurrent * 1.25 + 0.22;
      camera.position.y = -scrollCurrent * 0.32;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    const guards = attachWebGLViewportGuards({
      container,
      canvas,
      interactive: propsRef.current.interactive,
      onResize: (width, height, dpr) => {
        renderer.setPixelRatio(dpr);
        renderer.setSize(width, height, false);
        const aspect = width / height;
        camera.aspect = aspect;
        baseCameraZ = aspect < 0.85 ? 6.8 : aspect < 1.15 ? 6.05 : 5.55;
        camera.updateProjectionMatrix();
        particleMaterial.uniforms.uPixelRatio.value = dpr;
        particleMaterial.uniforms.uAspect.value = aspect;
        nodeMaterial.uniforms.uPixelRatio.value = dpr;
      },
      onTick: (dt) => {
        elapsed += dt;
        syncUniformsAndRender(dt);
        return true;
      },
      onStaticFrame: () => {
        elapsed = 2.4;
        logoIntroElapsed = logoIntroSeconds;
        syncUniformsAndRender(0);
      },
      onContextLost: () => {
        contextLost = true;
        setWebglFailed(true);
      },
      onContextRestored: () => {
        contextLost = false;
        setWebglFailed(false);
      },
      onWindowPointerMove: (nx, ny) => {
        mouseTarget.x = nx;
        mouseTarget.y = ny;
      },
    });

    wakeRef.current = guards.wake;

    const syncInteractiveStyles = (enabled: boolean) => {
      canvas.style.pointerEvents = enabled ? "auto" : "none";
      canvas.style.touchAction = enabled ? "pan-y" : "none";
      canvas.style.cursor = enabled ? (isDragging ? "grabbing" : "grab") : "default";
      if (!enabled) {
        pointerDown = false;
        isDragging = false;
        activePointerId = null;
        hoverActiveTarget = 0;
      }
    };
    interactiveSyncRef.current = syncInteractiveStyles;
    syncInteractiveStyles(propsRef.current.interactive);

    const updateCanvasNdc = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ndcY = -(((clientY - rect.top) / rect.height) * 2 - 1);
      hoverNdcTarget.x = ndcX;
      hoverNdcTarget.y = ndcY;
      return { ndcX, ndcY, rect };
    };

    const triggerShockwaveAtNdc = (ndcX: number, ndcY: number) => {
      raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), camera);
      const hit = raycaster.ray.intersectSphere(coreHitSphere, tmpHitWorld);
      if (!hit) {
        // Click fell on outer rings or halo: project nearest ray point onto sphere surface
        raycaster.ray.closestPointToPoint(coreHitSphere.center, tmpClosest);
        if (tmpClosest.lengthSq() > 1e-6) {
          tmpHitWorld.copy(tmpClosest).normalize().multiplyScalar(coreHitSphere.radius);
        } else {
          tmpHitWorld.set(ndcX, ndcY, 1).normalize().multiplyScalar(coreHitSphere.radius);
        }
      }

      rippleLight.position.copy(tmpHitWorld).multiplyScalar(1.2);

      shockProgress = 0.001;
      shockActive = true;
      velYaw += -ndcX * 0.72;
      velPitch += ndcY * 0.42;
      guards.wake();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!propsRef.current.interactive || guards.isReducedMotion()) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;

      pointerDown = true;
      isDragging = false;
      activePointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      lastX = event.clientX;
      lastY = event.clientY;
      lastMoveTs = performance.now();
      totalDragDist = 0;

      updateCanvasNdc(event.clientX, event.clientY);
      if (event.pointerType !== "touch") {
        hoverActiveTarget = 1;
        canvas.style.cursor = "grabbing";
        try {
          canvas.setPointerCapture(event.pointerId);
        } catch {
          // Ignore pointer capture rejection
        }
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!propsRef.current.interactive) return;

      const info = updateCanvasNdc(event.clientX, event.clientY);
      if (event.pointerType !== "touch") {
        hoverActiveTarget = 1;
      }

      if (!pointerDown || event.pointerId !== activePointerId || guards.isReducedMotion()) {
        return;
      }

      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      totalDragDist += Math.hypot(dx, dy);

      if (!isDragging) {
        if (event.pointerType === "touch") {
          const absStartX = Math.abs(event.clientX - startX);
          const absStartY = Math.abs(event.clientY - startY);
          if (totalDragDist > 7 && absStartX >= absStartY * 0.85) {
            isDragging = true;
          } else {
            lastX = event.clientX;
            lastY = event.clientY;
            lastMoveTs = performance.now();
            return;
          }
        } else if (totalDragDist > 3) {
          isDragging = true;
        }
      }

      const now = performance.now();
      const moveDt = Math.max(0.008, (now - lastMoveTs) / 1000);
      const minDim = info ? Math.max(280, Math.min(info.rect.width, info.rect.height)) : 520;
      const sensitivity = 3.3 / minDim;

      const dYaw = dx * sensitivity;
      const dPitch = dy * sensitivity;
      userYaw = THREE.MathUtils.clamp(userYaw + dYaw, -0.8, 0.8);
      userPitch = THREE.MathUtils.clamp(userPitch + dPitch, -0.55, 0.55);

      const instVelYaw = THREE.MathUtils.clamp(dYaw / moveDt, -11, 11);
      const instVelPitch = THREE.MathUtils.clamp(dPitch / moveDt, -9, 9);
      velYaw = velYaw * 0.45 + instVelYaw * 0.55;
      velPitch = velPitch * 0.45 + instVelPitch * 0.55;

      lastX = event.clientX;
      lastY = event.clientY;
      lastMoveTs = now;
      guards.wake();
    };

    const finishPointer = (event: PointerEvent, cancelled: boolean) => {
      if (!pointerDown || event.pointerId !== activePointerId) return;
      const wasClick = !cancelled && !isDragging && totalDragDist < 10;

      if (wasClick && propsRef.current.interactive && !guards.isReducedMotion()) {
        const info = updateCanvasNdc(event.clientX, event.clientY);
        if (info) {
          triggerShockwaveAtNdc(info.ndcX, info.ndcY);
        }
      }

      pointerDown = false;
      isDragging = false;
      activePointerId = null;
      canvas.style.cursor = propsRef.current.interactive ? "grab" : "default";
      if (event.pointerType !== "touch") {
        try {
          if (canvas.hasPointerCapture(event.pointerId)) {
            canvas.releasePointerCapture(event.pointerId);
          }
        } catch {
          // Ignore release failure
        }
      }
    };

    const onPointerUp = (event: PointerEvent) => finishPointer(event, false);
    const onPointerCancel = (event: PointerEvent) => finishPointer(event, true);
    const onPointerLeave = () => {
      if (!pointerDown) {
        hoverActiveTarget = 0;
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerCancel);
    canvas.addEventListener("pointerleave", onPointerLeave);

    staticRepaintRef.current = () => {
      if (guards.isReducedMotion()) {
        syncUniformsAndRender(0);
      }
    };

    syncUniformsAndRender(0);
    guards.wake();

    return () => {
      staticRepaintRef.current = null;
      wakeRef.current = null;
      interactiveSyncRef.current = null;
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerCancel);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      guards.dispose();
      for (const item of disposables) {
        item.dispose();
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-cursor={interactive ? "drag-3d" : undefined}
      className={cn(
        interactive ? "pointer-events-auto touch-pan-y" : "pointer-events-none",
        "relative h-full w-full select-none",
        className
      )}
    >
      {webglFailed && (
        <img src="/appvibe-mark.svg" alt="" className="pointer-events-none absolute inset-0 m-auto w-[48%] max-w-[28rem] opacity-70" />
      )}
    </div>
  );
}

export default HeroWebGLCanvas;
