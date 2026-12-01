import { lazy, Suspense } from "react";
import { cn } from "@/lib/cn";

const LazyProjectShaderPlane = lazy(() =>
  import("@/components/webgl/ProjectShaderPlane").then((m) => ({
    default: m.ProjectShaderPlane,
  })),
);

const LazyAmbientHorizonCanvas = lazy(() =>
  import("@/components/webgl/AmbientHorizonCanvas").then((m) => ({
    default: m.AmbientHorizonCanvas,
  })),
);

export type ShaderSpotlightMediaProps = {
  src: string;
  alt: string;
  isHovered?: boolean;
  accentColor?: string;
  className?: string;
};

/**
 * Lazy-loaded single-stage WebGL showcase frame with immediate `<img>` fallback.
 * Use strictly for 1–2 spotlight frames per page so WebGL contexts remain well under browser limits.
 */
export function ShaderSpotlightMedia({
  src,
  alt,
  isHovered = false,
  accentColor = "#93C4CD",
  className,
}: ShaderSpotlightMediaProps) {
  const fallback = (
    <img
      src={src}
      alt={alt}
      loading="eager"
      decoding="async"
      className="h-full w-full object-cover object-top"
    />
  );

  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden bg-petrol-deep",
        className,
      )}
    >
      <Suspense fallback={fallback}>
        <LazyProjectShaderPlane
          imageSrc={src}
          title={alt}
          isHovered={isHovered}
          accentColor={accentColor}
          className="h-full w-full"
        />
      </Suspense>
    </div>
  );
}

/**
 * Lazy-loaded procedural contour horizon layer for dark Obsidian Petrol bands.
 */
export function AmbientHorizonLayer({
  accentColor = "#7FB3BC",
  intensity = 0.72,
  className,
}: {
  accentColor?: string;
  intensity?: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <Suspense fallback={null}>
        <LazyAmbientHorizonCanvas
          accentColor={accentColor}
          intensity={intensity}
          className="h-full w-full opacity-55"
        />
      </Suspense>
    </div>
  );
}
