# How this site gets published

This is a React + Vite app. It has to be **built** before it can be served,
so GitHub Pages builds it for us with `.github/workflows/deploy.yml`.

- `npm run build` puts the finished site in `dist/`
- the workflow uploads `dist/` to GitHub Pages on every push to `main`
- live URL: https://amrkh491-spec.github.io/vet-medical-cases/

Local development:

    npm install
    npm run dev

The `base` in `vite.config.ts` and the `basename` on `<Router>` in `src/App.tsx`
both say `/vet-medical-cases/` because the site lives in a subfolder of
github.io. If the repository is ever renamed, change both to the new name.
