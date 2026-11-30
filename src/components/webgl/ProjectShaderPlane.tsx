import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import * as THREE from "three";
import { cn } from "@/lib/cn";
import {
  attachWebGLViewportGuards,
  parseHexRgb,
  prefersReducedMotion,
  readCssScrollState,
} from "./shaders/coreShaders";
import { PLANE_FRAGMENT, PLANE_VERTEX } from "./shaders/planeShaders";

export interface ProjectShaderPlaneProps {
  /** Path or URL to project screenshot (.webp, .png, .jpg, or .svg). */
  imageSrc: string;
  /** Accessible alternative description for the underlying <img> fallback. */
  title?: string;
  /** External hover control from parent card or stage wrapper. */
  isHovered?: boolean;
  className?: string;
  /** Optional accent highlight color (defaults to Pearl Ice-Teal #B5DCE3). */
  accentColor?: string;
  /** Optional hover/wipe distortion strength multiplier (default 1.0; idle stays strictly 0.0). */
  distortionScale?: number;
}

interface CachedTextureEntry {
  texture: THREE.Texture;
  aspect: number;
}

const DEFAULT_ACCENT_RGB: readonly [number, number, number] = [0.710, 0.863, 0.890]; // #B5DCE3
const CAMERA_FOV_DEG = 32;
const CAMERA_Z = 3.2;
const MAX_TEXTURE_CACHE = 8;

function isSvgSource(src: string): boolean {
  return /\.svg(?:[?#].*)?$/i.test(src) || src.startsWith("data:image/svg+xml");
}

function configureTexture(tex: THREE.Texture, maxAnisotropy: number): void {
  tex.colorSpace = THREE.NoColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = Math.min(maxAnisotropy, 8);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
}

function loadProjectTexture(src: string, maxAnisotropy: number): Promise<CachedTextureEntry> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";

    if (/^https?:\/\//i.test(src) && typeof window !== "undefined") {
      try {
        const targetOrigin = new URL(src, window.location.href).origin;
        if (targetOrigin !== window.location.origin) {
          img.crossOrigin = "anonymous";
        }
      } catch {
        // Ignore malformed URL; same-origin fallback proceeds naturally.
      }
    }

    const finalize = () => {
      const natW = img.naturalWidth || 1600;
      const natH = img.naturalHeight || 1000;
      const aspect = natW / Math.max(1, natH);

      if (isSvgSource(src)) {
        const targetW = Math.min(1920, Math.max(1280, natW));
        const targetH = Math.max(1, Math.round(targetW / aspect));
        const canvas = document.createElement("canvas");
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas 2D context unavailable for SVG rasterization"));
          return;
        }
        ctx.clearRect(0, 0, targetW, targetH);
        ctx.drawImage(img, 0, 0, targetW, targetH);

        const tex = new THREE.CanvasTexture(canvas);
        configureTexture(tex, maxAnisotropy);
        resolve({ texture: tex, aspect });
        return;
      }

      const tex = new THREE.Texture(img);
      configureTexture(tex, maxAnisotropy);
      resolve({ texture: tex, aspect });
    };

    img.onload = () => {
      if (typeof img.decode === "function") {
        img.decode().then(finalize).catch(finalize);
      } else {
        finalize();
      }
    };
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

export function ProjectShaderPlane({
  imageSrc,
  title,
  isHovered = false,
  className,
  accentColor,
  distortionScale = 1,
}: ProjectShaderPlaneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglReady, setWebglReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => prefersReducedMotion());

  const imageSrcRef = useRef(imageSrc);
  const localHoverRef = useRef(false);
  const externalHoverRef = useRef(isHovered);
  const distortionScaleRef = useRef(distortionScale);
  const accentRgbRef = useRef<[number, number, number]>(
    parseHexRgb(accentColor, DEFAULT_ACCENT_RGB)
  );
  const hoverUvTargetRef = useRef({ x: 0.5, y: 0.5 });

  const wakeLoopRef = useRef<(() => void) | null>(null);
  const loadSrcRef = useRef<((nextSrc: string) => void) | null>(null);

  const showWebgl = webglReady && !webglFailed && !reducedMotion;

  useEffect(() => {
    externalHoverRef.current = isHovered;
    wakeLoopRef.current?.();
  }, [isHovered]);

  useEffect(() => {
    distortionScaleRef.current = distortionScale;
    wakeLoopRef.current?.();
  }, [distortionScale]);

  useEffect(() => {
    accentRgbRef.current = parseHexRgb(accentColor, DEFAULT_ACCENT_RGB);
    wakeLoopRef.current?.();
  }, [accentColor]);

  useEffect(() => {
    imageSrcRef.current = imageSrc;
    loadSrcRef.current?.(imageSrc);
  }, [imageSrc]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.style.opacity = showWebgl ? "1" : "0";
    }
  }, [showWebgl]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isDisposed = false;
    let contextLost = false;
    let isReduced = prefersReducedMotion();
    setReducedMotion(isReduced);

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
    canvas.style.zIndex = "1";
    canvas.style.opacity = "0";
    canvas.style.transition = "opacity 200ms ease";
    canvasRef.current = canvas;

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(CAMERA_FOV_DEG, 1, 0.1, 20);
    camera.position.set(0, 0, CAMERA_Z);

    const placeholderCanvas = document.createElement("canvas");
    placeholderCanvas.width = 2;
    placeholderCanvas.height = 2;
    const placeholderCtx = placeholderCanvas.getContext("2d");
    if (placeholderCtx) {
      placeholderCtx.fillStyle = "#131A22";
      placeholderCtx.fillRect(0, 0, 2, 2);
    }
    const placeholderTex = new THREE.CanvasTexture(placeholderCanvas);
    placeholderTex.colorSpace = THREE.NoColorSpace;

    const geometry = new THREE.PlaneGeometry(1, 1, 32, 32);
    const initialAccent = accentRgbRef.current;
    const material = new THREE.ShaderMaterial({
      vertexShader: PLANE_VERTEX,
      fragmentShader: PLANE_FRAGMENT,
      transparent: false,
      uniforms: {
        uTextureCurrent: { value: placeholderTex },
        uTextureNext: { value: placeholderTex },
        uHasNext: { value: 0 },
        uTextureAspectCurrent: { value: 1.6 },
        uTextureAspectNext: { value: 1.6 },
        uPlaneAspect: { value: 1.6 },
        uTime: { value: 0 },
        uHoverUv: { value: new THREE.Vector2(0.5, 0.5) },
        uHoverState: { value: 0 },
        uTransition: { value: 0 },
        uVelocity: { value: 0 },
        uDistortionScale: { value: distortionScaleRef.current },
        uAccentColor: {
          value: new THREE.Vector3(initialAccent[0], initialAccent[1], initialAccent[2]),
        },
      },
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const textureCache = new Map<string, CachedTextureEntry>();
    let activeSrc = "";
    let currentEntry: CachedTextureEntry | null = null;
    let nextEntry: CachedTextureEntry | null = null;
    let loadSeq = 0;

    let planeWidth = 1;
    let planeHeight = 1;
    let elapsed = 0;
    let hoverState = 0;
    let velocityCurrent = 0;
    let distortionCurrent = distortionScaleRef.current;
    let transitionActive = false;
    let transitionProgress = 0;
    const hoverUvCurrent = new THREE.Vector2(0.5, 0.5);
    const accentCurrent = new THREE.Vector3(
      initialAccent[0],
      initialAccent[1],
      initialAccent[2]
    );

    const evictOldTexturesIfNeeded = () => {
      if (textureCache.size <= MAX_TEXTURE_CACHE) return;
      for (const [key, entry] of textureCache) {
        if (textureCache.size <= MAX_TEXTURE_CACHE) break;
        if (entry === currentEntry || entry === nextEntry) continue;
        entry.texture.dispose();
        textureCache.delete(key);
      }
    };

    const getCachedOrLoad = (src: string): Promise<CachedTextureEntry> => {
      const hit = textureCache.get(src);
      if (hit) {
        textureCache.delete(src);
        textureCache.set(src, hit);
        return Promise.resolve(hit);
      }
      return loadProjectTexture(src, maxAnisotropy).then((entry) => {
        if (isDisposed) {
          entry.texture.dispose();
          return entry;
        }
        textureCache.set(src, entry);
        evictOldTexturesIfNeeded();
        return entry;
      });
    };

    const renderFrame = (dt: number): boolean => {
      if (isDisposed || contextLost || !currentEntry) return false;

      const hoverTarget =
        !isReduced && (externalHoverRef.current || localHoverRef.current) ? 1 : 0;
      const cssScroll = readCssScrollState();
      const targetVelocity = isReduced ? 0 : cssScroll.velocity;

      const hoverLerp = dt > 0 ? 1 - Math.exp(-9.0 * dt) : 1;
      const uvLerp = dt > 0 ? 1 - Math.exp(-12.0 * dt) : 1;
      const veloLerp = dt > 0 ? 1 - Math.exp(-10.0 * dt) : 1;

      hoverState += (hoverTarget - hoverState) * hoverLerp;
      if (!hoverTarget && hoverState < 0.001) hoverState = 0;

      velocityCurrent += (targetVelocity - velocityCurrent) * veloLerp;
      if (Math.abs(targetVelocity) < 0.003 && Math.abs(velocityCurrent) < 0.003) {
        velocityCurrent = 0;
      }

      distortionCurrent += (distortionScaleRef.current - distortionCurrent) * hoverLerp;

      hoverUvCurrent.x += (hoverUvTargetRef.current.x - hoverUvCurrent.x) * uvLerp;
      hoverUvCurrent.y += (hoverUvTargetRef.current.y - hoverUvCurrent.y) * uvLerp;

      const [ar, ag, ab] = accentRgbRef.current;
      accentCurrent.lerp(new THREE.Vector3(ar, ag, ab), hoverLerp);

      if (transitionActive && nextEntry) {
        transitionProgress = Math.min(1, transitionProgress + (dt > 0 ? dt / 0.52 : 1));
        if (transitionProgress >= 1) {
          currentEntry = nextEntry;
          nextEntry = null;
          transitionActive = false;
          transitionProgress = 0;
          material.uniforms.uTextureCurrent.value = currentEntry.texture;
          material.uniforms.uTextureAspectCurrent.value = currentEntry.aspect;
          material.uniforms.uTextureNext.value = currentEntry.texture;
          material.uniforms.uHasNext.value = 0;
        }
      }

      const tiltXTarget = hoverTarget ? -(hoverUvTargetRef.current.y - 0.5) * 0.042 : 0;
      const tiltYTarget = hoverTarget ? (hoverUvTargetRef.current.x - 0.5) * 0.058 : 0;
      mesh.rotation.x += (tiltXTarget - mesh.rotation.x) * hoverLerp;
      mesh.rotation.y += (tiltYTarget - mesh.rotation.y) * hoverLerp;
      if (!hoverTarget && Math.abs(mesh.rotation.x) < 0.0004 && Math.abs(mesh.rotation.y) < 0.0004) {
        mesh.rotation.set(0, 0, 0);
      }

      const scaleBoost = 1 + hoverState * 0.025;
      mesh.scale.set(planeWidth * scaleBoost, planeHeight * scaleBoost, 1);

      material.uniforms.uTime.value = elapsed;
      material.uniforms.uHoverUv.value.copy(hoverUvCurrent);
      material.uniforms.uHoverState.value = hoverState;
      material.uniforms.uTransition.value = transitionActive ? transitionProgress : 0;
      material.uniforms.uVelocity.value = velocityCurrent;
      material.uniforms.uDistortionScale.value = distortionCurrent;
      material.uniforms.uAccentColor.value.copy(accentCurrent);

      renderer.render(scene, camera);

      return (
        hoverTarget > 0 ||
        hoverState > 0 ||
        transitionActive ||
        Math.abs(velocityCurrent) > 0 ||
        Math.abs(mesh.rotation.x) > 0 ||
        Math.abs(mesh.rotation.y) > 0
      );
    };

    const guards = attachWebGLViewportGuards({
      container,
      canvas,
      onResize: (width, height, dpr) => {
        const aspect = width / height;
        renderer.setPixelRatio(dpr);
        renderer.setSize(width, height, false);
        camera.aspect = aspect;
        camera.updateProjectionMatrix();

        const halfH = Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV_DEG) / 2) * CAMERA_Z;
        planeHeight = halfH * 2;
        planeWidth = planeHeight * aspect;
        material.uniforms.uPlaneAspect.value = aspect;
        if (currentEntry) {
          renderFrame(0);
        }
      },
      onTick: (dt) => {
        elapsed += dt;
        return renderFrame(dt);
      },
      onStaticFrame: () => {
        hoverState = 0;
        velocityCurrent = 0;
        transitionActive = false;
        mesh.rotation.set(0, 0, 0);
        renderFrame(0);
      },
      onContextLost: () => {
        contextLost = true;
        setWebglFailed(true);
      },
      onContextRestored: () => {
        contextLost = false;
        setWebglFailed(false);
        renderFrame(0);
      },
      onReducedMotionChange: (reduced) => {
        isReduced = reduced;
        setReducedMotion(reduced);
      },
      onWindowScroll: () => {
        guards.wake();
      },
    });

    wakeLoopRef.current = guards.wake;

    const loadSrc = (nextSrc: string) => {
      if (!nextSrc || nextSrc === activeSrc) return;
      activeSrc = nextSrc;
      const token = ++loadSeq;

      getCachedOrLoad(nextSrc)
        .then((entry) => {
          if (isDisposed || token !== loadSeq) return;

          if (!currentEntry || isReduced) {
            currentEntry = entry;
            nextEntry = null;
            transitionActive = false;
            transitionProgress = 0;
            material.uniforms.uTextureCurrent.value = entry.texture;
            material.uniforms.uTextureAspectCurrent.value = entry.aspect;
            material.uniforms.uTextureNext.value = entry.texture;
            material.uniforms.uHasNext.value = 0;
            renderFrame(0);
            setWebglReady(true);
            return;
          }

          if (transitionActive && nextEntry) {
            currentEntry = nextEntry;
            material.uniforms.uTextureCurrent.value = currentEntry.texture;
            material.uniforms.uTextureAspectCurrent.value = currentEntry.aspect;
          }

          nextEntry = entry;
          transitionActive = true;
          transitionProgress = 0;
          material.uniforms.uTextureNext.value = entry.texture;
          material.uniforms.uTextureAspectNext.value = entry.aspect;
          material.uniforms.uHasNext.value = 1;
          guards.wake();
        })
        .catch(() => {
          if (!isDisposed && token === loadSeq && !currentEntry) {
            setWebglFailed(true);
          }
        });
    };
    loadSrcRef.current = loadSrc;
    loadSrc(imageSrcRef.current);

    return () => {
      isDisposed = true;
      canvasRef.current = null;
      wakeLoopRef.current = null;
      loadSrcRef.current = null;
      guards.dispose();

      for (const entry of textureCache.values()) {
        entry.texture.dispose();
      }
      textureCache.clear();
      placeholderTex.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  const updatePointerUv = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    hoverUvTargetRef.current = {
      x: Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, 1 - (event.clientY - rect.top) / rect.height)),
    };
  };

  const handlePointerEnter = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    localHoverRef.current = true;
    updatePointerUv(event);
    wakeLoopRef.current?.();
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    localHoverRef.current = true;
    updatePointerUv(event);
    wakeLoopRef.current?.();
  };

  const handlePointerLeave = () => {
    localHoverRef.current = false;
    wakeLoopRef.current?.();
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn("relative overflow-hidden bg-[#131A22]", className)}
    >
      <img
        src={imageSrc}
        alt={title ?? ""}
        loading="eager"
        decoding="async"
        className={cn(
          "pointer-events-none relative z-0 block h-full w-full select-none object-cover object-top transition-opacity duration-200",
          showWebgl ? "opacity-0" : "opacity-100"
        )}
      />
    </div>
  );
}

export default ProjectShaderPlane;
