# How this site gets published

This is a React + Vite app. It has to be **built** before it can be served,
so GitHub Pages builds it for us with `.github/workflows/deploy.yml`.

- `npm run build` puts the finished site in `dist/`
- the workflow uploads `dist/` to GitHub Pages on every push to `main`
- live URL: https://amrkh491-spec.github.io/vet-medical-cases/

Local development:

    npm install
    npm run dev

The address of the site lives in one file, `site.config.json`:

    {
      "siteUrl": "https://amrvetmed.github.io",
      "base": "/vet-medical-cases/"
    }

`base` is the repository name with a slash on each side, because the site lives
in a subfolder of github.io. If the repository is renamed, change `base`. If the
site moves to its own domain, change `siteUrl` (and usually `base` to `"/"`).
Nothing else needs editing: the router, `vite.config.ts` and the files below all
read that one file.

## robots.txt, sitemap.xml and search

`npm run build` writes these from `site.config.json`, so their addresses always
match the real site:

- `dist/robots.txt` - lets search engines crawl the site and points at the sitemap
- `dist/sitemap.xml` - one entry per public page
- the canonical and social-preview tags in the page head

When you add a page, add its path to `ROUTES` in `vite.config.ts` so it appears
in the sitemap.

The files only make the site ready to be indexed. To actually get into Google,
submit `https://amrvetmed.github.io/vet-medical-cases/sitemap.xml` once at
https://search.google.com/search-console (free, needs a Google account). Google
also needs the site to have real content before it will show it in results.
