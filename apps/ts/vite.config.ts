import { resolve } from "node:path";
import { defineConfig } from "vite";

const docs = resolve(import.meta.dirname, "../../docs");

export default defineConfig({
  base: "/apps/ts/",
  input: {
    index: "index.html",
    teste1: "teste1/index.html",
  },
  build: {
    outDir: resolve(docs, "apps/ts"),
    emptyOutDir: true,
  },
});
