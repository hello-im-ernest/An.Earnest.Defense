
// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://hello-im-ernest.github.io",
  base: "/An.Earnest.Defense",

  vite: {
    plugins: [tailwindcss()],
  },
});
