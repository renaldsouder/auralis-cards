import { defineConfig } from "vite";

export default defineConfig({
  // Images de la page de démonstration (npm run dev), jamais copiées dans le bundle.
  publicDir: "demo-public",
  build: {
    copyPublicDir: false,
    lib: {
      entry: "auralis-cards.ts",
      formats: ["es"],
      fileName: () => "auralis-cards.js",
    },
    emptyOutDir: false,
    sourcemap: true,
    minify: "oxc",
  },
});
