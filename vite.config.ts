import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@components": resolve(
        dirname(fileURLToPath(import.meta.url)),
        "src/components",
      ),
      "@constants": resolve(
        dirname(fileURLToPath(import.meta.url)),
        "src/constants",
      ),
      "@store": resolve(dirname(fileURLToPath(import.meta.url)), "src/store"),
      "@hooks": resolve(dirname(fileURLToPath(import.meta.url)), "src/hooks"),
      "@windows": resolve(
        dirname(fileURLToPath(import.meta.url)),
        "src/windows",
      ),
      "@appScreens": resolve(dirname(fileURLToPath(import.meta.url)), "src/appScreens"),
      "@lib": resolve(dirname(fileURLToPath(import.meta.url)), "src/lib"),
    },
  },
});
