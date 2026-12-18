import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// TODO: trocar pelo domínio real da Thaís quando confirmado.
export default defineConfig({
  site: "https://www.thaisserafim.com.br",
  integrations: [sitemap()],
});
