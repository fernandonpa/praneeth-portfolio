import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // three.js alone is ~600 kB minified; it is isolated in its own, long-cached chunk.
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Vite's dynamic-import helper is used by the entry; keep it out of "three".
          if (id.includes("vite/preload-helper")) return "react";
          if (!id.includes("node_modules")) return undefined;
          if (/node_modules\/(three|@react-three|maath|three-stdlib)\//.test(id)) {
            return "three";
          }
          // Small shared helpers (e.g. babel's _extends) stay in the eager chunk.
          if (/node_modules\/(react|react-dom|scheduler|@babel\/runtime)\//.test(id)) {
            return "react";
          }
          if (/node_modules\/framer-motion\//.test(id)) return "motion";
          return undefined;
        },
      },
    },
  },
});
