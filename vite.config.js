import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { profile } from "./src/data/portfolio.js";
const escapeHTML = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const title = profile.name + " | " + profile.role;
export default defineConfig({
  plugins: [
    react(),
    tailwind(),
    {
      name: "portfolio-metadata",
      transformIndexHtml() {
        const tags = {
          "og:title": title,
          "og:description": profile.description,
          "og:type": "website",
          "og:url": profile.site,
          "og:image":
            profile.image && new URL(profile.image, profile.site).href,
          "twitter:card": "summary",
        };
        return [
          { tag: "title", children: escapeHTML(title) },
          {
            tag: "meta",
            attrs: {
              name: "description",
              content: escapeHTML(profile.description),
            },
          },
          ...Object.entries(tags)
            .filter(([, v]) => v)
            .map(([property, content]) => ({
              tag: "meta",
              attrs: { property, content: escapeHTML(content) },
            })),
        ];
      },
    },
  ],
});
