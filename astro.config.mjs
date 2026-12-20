// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://sohierlotfy.com",
  trailingSlash: "never",
  build: { format: "file" }, // /projects/payit.html → served as /projects/payit (no trailing slash, like Framer)
  integrations: [react(), mdx(), sitemap({ filter: (page) => !page.includes("/styleguide") })],
  // Keep quotes exactly as typed in Framer (no automatic curly quotes)
  markdown: { smartypants: false },
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
});
