// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import pagefind from "astro-pagefind";
import cxjs from "./src/integrations/cxjs";
import llmsTxt from "./src/integrations/llms-txt";

// https://astro.build/config
export default defineConfig({
  site: "https://cxjs.io",
  redirects: {
    "/docs": "/docs/intro/what-is-cxjs",
  },
  integrations: [
    cxjs(),
    react(),
    mdx(),
    pagefind(),
    llmsTxt({
      title: "CxJS",
      description:
        "CxJS is a feature-rich JavaScript (TypeScript) framework for building complex web front-ends, such as portals, dashboards and admin applications.",
      site: "https://cxjs.io",
    }),
  ],
  trailingSlash: "never",
  build: {
    format: "file",
  },
  prefetch: {
    defaultStrategy: "hover",
  },
  experimental: {
    clientPrerender: true,
  },
  // the default, "jsx", removes the spaces between inline elements on separate lines
  compressHTML: true,
  markdown: {
    shikiConfig: {
      theme: "github-dark-dimmed",
    },
  },
  vite: {
    plugins: [tailwindcss()],
    oxc: {
      jsx: {
        runtime: "automatic",
        importSource: "cx",
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          silenceDeprecations: [
            "import",
            "global-builtin",
            "slash-div",
          ],
        },
      },
    },
  },
});
