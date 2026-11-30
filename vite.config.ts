import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    target: "es2020",
    cssCodeSplit: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          const normalizedId = id.replace(/\\/g, "/");
          if (!normalizedId.includes("/node_modules/")) return undefined;
          if (
            normalizedId.includes("/node_modules/three/") ||
            normalizedId.includes("/node_modules/.pnpm/three@")
          ) {
            return "three-vendor";
          }
          if (
            normalizedId.includes("/node_modules/gsap/") ||
            normalizedId.includes("/node_modules/.pnpm/gsap@") ||
            normalizedId.includes("/node_modules/lenis/") ||
            normalizedId.includes("/node_modules/.pnpm/lenis@")
          ) {
            return "motion-vendor";
          }
          if (normalizedId.includes("@supabase")) return "supabase-vendor";
          if (normalizedId.includes("react-router")) return "router-vendor";
          if (
            normalizedId.includes("react-dom") ||
            normalizedId.includes("react/") ||
            normalizedId.includes("scheduler")
          ) {
            return "react-vendor";
          }
          return "vendor";
        },
      },
    },
  },
});