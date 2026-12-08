import path from "path"
import { readFileSync } from "node:fs"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'
import { veterinaryCases } from "./src/data/cases"

// The site address lives in site.config.json, so renaming the repo or moving to
// a custom domain means editing that one file instead of several.
const site = JSON.parse(readFileSync(new URL("./site.config.json", import.meta.url), "utf-8"))
const SITE_URL = String(site.siteUrl).replace(/\/+$/, "")
const BASE = String(site.base).endsWith("/") ? String(site.base) : String(site.base) + "/"

// Every fixed public route the router actually has. Add a line here when you add a page.
// Case pages are not listed by hand: they come from src/data/cases.ts below, so a new
// case shows up in the sitemap on the next build without touching this file.
const ROUTES = ["", "about", "cases", "categories", "articles", "contact"]
const caseRoutes = veterinaryCases.map((c) => `cases/${c.id}`)

// Builds robots.txt, sitemap.xml and the canonical / social tags in <head>,
// all from SITE_URL + BASE, so the /vet-medical-cases path is never missed.
function seoFiles(): Plugin {
  const abs = (p = "") => `${SITE_URL}${BASE}${p}`
  return {
    name: "vetmed-seo",
    transformIndexHtml(html) {
      const title = /<title>([^<]*)<\/title>/.exec(html)?.[1] ?? "VetMed"
      const desc = /<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? ""
      const image = abs("hero-vet.jpg")
      const tags = [
        `<link rel="canonical" href="${abs()}" />`,
        `<meta property="og:type" content="website" />`,
        `<meta property="og:site_name" content="VetMed" />`,
        `<meta property="og:url" content="${abs()}" />`,
        `<meta property="og:title" content="${title}" />`,
        `<meta property="og:description" content="${desc}" />`,
        `<meta property="og:image" content="${image}" />`,
        `<meta property="og:locale" content="ar_AR" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:title" content="${title}" />`,
        `<meta name="twitter:description" content="${desc}" />`,
        `<meta name="twitter:image" content="${image}" />`,
      ].join("\n    ")
      return { html: html.replace("</head>", `  ${tags}\n  </head>`), tags: [] }
    },
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n\nSitemap: ${abs("sitemap.xml")}\n`,
      })
      const urls = [...ROUTES, ...caseRoutes]
        .map((r) => `  <url><loc>${abs(r)}</loc></url>`)
        .join("\n")
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: BASE,
  plugins: [inspectAttr(), react(), seoFiles()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
