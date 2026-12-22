import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // react-fast-marquee is CJS-only with __esModule: without this its default import
  // is { default } and the page renders blank. Remove when it is gone or its import is fixed.
  legacy: { inconsistentCjsInterop: true },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
