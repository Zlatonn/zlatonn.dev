import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // react-fast-marquee and react-lazyload are CJS-only with __esModule: without this their default import
  // is { default } and the page renders blank. Remove when both are gone or their imports are fixed.
  legacy: { inconsistentCjsInterop: true },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
