import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    target: "esnext",
    minify: "esbuild",
    rollupOptions: {
      external: ["@rolldown/binding-linux-x64-musl"],
    },
  },
  optimizeDeps: {
    exclude: ["@rolldown/binding-linux-x64-musl"],
  },
});
