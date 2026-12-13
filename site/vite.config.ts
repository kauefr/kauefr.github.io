import { resolve } from "node:path";
import { defineConfig } from "vite";

const projectRoot = import.meta.dirname;
const docsDir = resolve(projectRoot, "../docs");

export default defineConfig({
  root: projectRoot,
  base: "/",
  build: {
    // O dispatcher é publicado na raiz de docs/, junto dos builds dos apps.
    outDir: docsDir,
    emptyOutDir: false,
    lib: {
      entry: resolve(projectRoot, "src/app-dispatcher.ts"),
      name: "AppDispatcher",
      formats: ["iife"],
      fileName: () => "app-dispatcher.iife.js",
    },
  },
});
