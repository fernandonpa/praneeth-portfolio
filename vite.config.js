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
          if (!id.includes("node_modules")) return undefined;
          if (/node_modules\/(three|@react-three|maath|three-stdlib)\//.test(id)) {
            return "three";
          }
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return "react";
          if (/node_modules\/framer-motion\//.test(id)) return "motion";
          return undefined;
        },
      },
    },
  },
});
