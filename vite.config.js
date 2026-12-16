import { resolve } from "node:path";
import { defineConfig } from "vite";

// A plain multi-page site: one HTML file per page.
export default defineConfig({
  // The deploy workflow sets BASE_PATH to "/innovatr.io/" on github.io and "/" on a custom domain.
  base: process.env.BASE_PATH || "/",
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, "index.html"),
        howItWorks: resolve(import.meta.dirname, "how-it-works/index.html"),
        forArtists: resolve(import.meta.dirname, "for-artists/index.html"),
        roadmap: resolve(import.meta.dirname, "roadmap/index.html"),
      },
    },
  },
});
