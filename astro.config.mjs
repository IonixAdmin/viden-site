// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://videnconsulting.com.br",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
