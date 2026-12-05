// @lovable.dev/vite-tanstack-config already includes the required plugins.
// Keep the wrapper to avoid duplicate TanStack, React, Tailwind, and Nitro plugins.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  // This repository is published as a GitHub Pages project site.
  vite: {
    base: "/inscri-o-f-cil/",
  },
  tanstackStart: {
    // Keep the existing server entry for the app's SSR error wrapper.
    server: { entry: "server" },
    // Generate static HTML so GitHub Pages can serve the site without a server runtime.
    prerender: {
      enabled: true,
      autoSubfolderIndex: true,
      autoStaticPathsDiscovery: true,
      crawlLinks: true,
      failOnError: true,
    },
  },
});
