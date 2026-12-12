import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const projectRoot = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: {
        home: resolve(projectRoot, "index.html"),
        dashboard: resolve(projectRoot, "dash/index.html"),
        account: resolve(projectRoot, "account/index.html"),
      },
    },
  },
});