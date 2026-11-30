// @ts-check
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://abjportfolio.netlify.app",
  integrations: [react(), sitemap()],
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "base-uri 'self'",
        "object-src 'none'",
        "form-action 'none'",
        "img-src 'self' data:",
        "font-src 'self' data:",
        "connect-src 'self'",
        "worker-src 'self' blob:",
        "frame-src 'none'",
        "manifest-src 'self'"
      ],
      styleDirective: {
        resources: ["'self'", "'unsafe-inline'"]
      }
    }
  },
  vite: {
    plugins: [tailwindcss()]
  }
});
