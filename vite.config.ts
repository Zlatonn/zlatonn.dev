import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // react-fast-marquee is CJS-only with __esModule: without this its default import
  // is { default } and the page renders blank. Remove when it is gone or its import is fixed.
  legacy: { inconsistentCjsInterop: true },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
