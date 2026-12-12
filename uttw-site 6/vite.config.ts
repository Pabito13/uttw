import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  base: "/uttw/",
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        szczebrzeszyn: resolve(__dirname, "rozklady-szczebrzeszyn.html"),
        ulchowek: resolve(__dirname, "rozklady-ulchuwek.html"),
        wiezbie: resolve(__dirname, "rozklady-wiezbie.html"),
        labunki: resolve(__dirname, "rozklady-labunki.html")
      }
    }
  }
});
