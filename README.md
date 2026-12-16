# Mustafa Saied — Software Engineer

Personal portfolio with a scroll-driven 3D brain, internal neural signals, selected projects, and professional experience.

## Development

Requires Node.js 22.18 or newer.

```sh
npm ci
npm run dev
```

## Validation and production build

```sh
npm run check
npm run build
```

Next.js exports the site into `out/`. The build also bundles the Three.js scene from `features/neural/brain.js`; the model and license notice are in `public/assets/models/`.

## GitHub Pages

`.github/workflows/pages.yml` validates pull requests and builds and deploys pushes to `main`. In repository Settings → Pages, set Source to **GitHub Actions**. Deployment uses the built-in GitHub token, with Pages and OIDC permissions confined to the deployment job.

The workflow sets `NEXT_PUBLIC_BASE_PATH=/mustafa-portfolio` for the project URL:

https://MustafaSaied97.github.io/mustafa-portfolio/

For a domain hosted at its root, leave `NEXT_PUBLIC_BASE_PATH` empty. Keep the export’s trailing slash so relative model and document URLs resolve correctly.

## Source layout

- `app/`: Next.js entry points and metadata.
- `components/portfolio/`: the current portfolio markup.
- `features/neural/`: anatomical brain rendering and contained signal paths.
- `public/portfolio.js`: story, motion, navigation, and project-dialog interactions.
- `public/portfolio.css`: current visual theme and responsive layout.

Earlier artistic-version components remain in the repository for reference and are not loaded by the current page.
