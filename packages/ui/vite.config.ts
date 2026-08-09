import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { fileURLToPath } from "url";

const _dirname = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: resolve(_dirname, "src/index.ts"),
      name: "ShelfUI",
      formats: ["es", "cjs"],
      fileName: (format) => `shelf-ui.${format}.js`,
    },
    rollupOptions: {
      // Don't bundle react — consumer provides it
      external: ["react", "react-dom"],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
      },
    },
  },
});
