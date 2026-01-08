import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/",          // ВАЖНО за waxcpurent.com
  build: {
    outDir: "docs",   // GitHub Pages чита од /docs
    emptyOutDir: true
  },
});
