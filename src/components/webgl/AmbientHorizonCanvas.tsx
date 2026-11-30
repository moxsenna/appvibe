import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { cn } from "@/lib/cn";
import {
  HORIZON_FRAGMENT,
  HORIZON_VERTEX,
  attachWebGLViewportGuards,
  isCompactViewport,
  parseHexRgb,
  prefersReducedMotion,
  readCssScrollState,
} from "./shaders/coreShaders";

export interface AmbientHorizonCanvasProps {
  /** Optional hex accent highlight color (defaults to Luminous Ice-Teal #7FB3BC). */
  accentColor?: string;
  /** Visual wave & gridline intensity multiplier (default 1.0). */
  intensity?: number;
  className?: string;
}

const DEFAULT_ACCENT_RGB: readonly [number, number, number] = [0.498, 0.702, 0.737]; // #7FB3BC

export function AmbientHorizonCanvas({
  accentColor,
  intensity = 1,
  className,
}: AmbientHorizonCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const propsRef = useRef({
    accentRgb: parseHexRgb(accentColor, DEFAULT_ACCENT_RGB),
    intensity,
  });
  const staticRepaintRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    propsRef.current = {
      accentRgb: parseHexRgb(accentColor, DEFAULT_ACCENT_RGB),
      intensity,
    };
    staticRepaintRef.current?.();
  }, [accentColor, intensity]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const compact = isCompactViewport();
    let contextLost = false;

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

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 45);
    camera.position.set(0, 1.82, 4.75);
    camera.lookAt(0, -0.32, -1.65);

    const initialAccent = propsRef.current.accentRgb;
    const geometry = new THREE.PlaneGeometry(
      18,
      12,
      compact ? 40 : 68,
      compact ? 30 : 52
    );
    const material = new THREE.ShaderMaterial({
      vertexShader: HORIZON_VERTEX,
      fragmentShader: HORIZON_FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uScroll: { value: 0 },
        uVelocity: { value: 0 },
        uIntensity: { value: propsRef.current.intensity },
        uAccent: {
          value: new THREE.Vector3(initialAccent[0], initialAccent[1], initialAccent[2]),
        },
      },
    });

    const horizonMesh = new THREE.Mesh(geometry, material);
    horizonMesh.rotation.x = -Math.PI * 0.435;
    horizonMesh.position.set(0, -0.56, -1.35);
    scene.add(horizonMesh);

    let elapsed = prefersReducedMotion() ? 1.8 : 0;
    const mouseTarget = { x: 0, y: 0 };
    const mouseCurrent = { x: 0, y: 0 };
    let scrollCurrent = 0;
    let velocityCurrent = 0;
    const accentCurrent = new THREE.Vector3(
      initialAccent[0],
      initialAccent[1],
      initialAccent[2]
    );

    const syncUniformsAndRender = (dt: number) => {
      if (contextLost) return;

      const cssScroll = readCssScrollState();
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const localProgress = Math.max(
        0,
        Math.min(1, (vh - rect.top) / Math.max(1, vh + rect.height))
      );
      const scrollTarget =
        cssScroll.progress > 0 ? cssScroll.progress * 0.5 + localProgress * 0.5 : localProgress;

      const smoothAlpha = dt > 0 ? 1 - Math.exp(-5.5 * dt) : 1;
      const fastAlpha = dt > 0 ? 1 - Math.exp(-8.5 * dt) : 1;

      mouseCurrent.x += (mouseTarget.x - mouseCurrent.x) * smoothAlpha;
      mouseCurrent.y += (mouseTarget.y - mouseCurrent.y) * smoothAlpha;
      scrollCurrent += (scrollTarget - scrollCurrent) * smoothAlpha;
      velocityCurrent += (cssScroll.velocity - velocityCurrent) * fastAlpha;

      const [ar, ag, ab] = propsRef.current.accentRgb;
      accentCurrent.lerp(new THREE.Vector3(ar, ag, ab), smoothAlpha);

      material.uniforms.uTime.value = elapsed;
      material.uniforms.uMouse.value.set(mouseCurrent.x, mouseCurrent.y);
      material.uniforms.uScroll.value = scrollCurrent;
      material.uniforms.uVelocity.value = velocityCurrent;
      material.uniforms.uIntensity.value = propsRef.current.intensity;
      material.uniforms.uAccent.value.copy(accentCurrent);

      const veloMag = Math.min(2, Math.abs(velocityCurrent));
      camera.position.x = mouseCurrent.x * 0.45;
      camera.position.y = 1.82 + mouseCurrent.y * 0.22 - veloMag * 0.08;
      camera.lookAt(mouseCurrent.x * 0.22, -0.32 + mouseCurrent.y * 0.08, -1.65);

      renderer.render(scene, camera);
    };

    const guards = attachWebGLViewportGuards({
      container,
      canvas: renderer.domElement,
      onResize: (width, height, dpr) => {
        renderer.setPixelRatio(dpr);
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      },
      onTick: (dt) => {
        elapsed += dt;
        syncUniformsAndRender(dt);
        return true;
      },
      onStaticFrame: () => {
        elapsed = 1.8;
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

    staticRepaintRef.current = () => {
      if (guards.isReducedMotion()) {
        syncUniformsAndRender(0);
      }
    };

    syncUniformsAndRender(0);
    guards.wake();

    return () => {
      staticRepaintRef.current = null;
      guards.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglFailed) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn("pointer-events-none relative h-full w-full select-none", className)}
    />
  );
}

export default AmbientHorizonCanvas;
