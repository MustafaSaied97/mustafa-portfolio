# Mustafa Saied — Software Engineer

Personal portfolio with a scroll-driven 3D brain, internal neural signals, selected projects, and professional experience.

**Live website:** [mustafa-portfolio-99.vercel.app](https://mustafa-portfolio-99.vercel.app/)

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

## Deployment

The live portfolio is hosted on **Vercel**:

[https://mustafa-portfolio-99.vercel.app/](https://mustafa-portfolio-99.vercel.app/)

The GitHub repository is the source for deployment. Connect `MustafaSaied97/mustafa-portfolio` in Vercel and use `main` as the production branch to automatically deploy updates.

- Framework preset: **Next.js**
- Build command: `npm run build`
- Leave `NEXT_PUBLIC_BASE_PATH` unset for the Vercel domain.
- Keep the export’s trailing slash so relative model and document URLs resolve correctly.

The GitHub Pages workflow remains available as an optional alternative; it is separate from Vercel deployment.

## Source layout

- `app/`: Next.js entry points and metadata.
- `components/portfolio/`: the current portfolio markup.
- `features/neural/`: anatomical brain rendering and contained signal paths.
- `public/portfolio.js`: story, motion, navigation, and project-dialog interactions.
- `public/portfolio.css`: current visual theme and responsive layout.

Earlier artistic-version components remain in the repository for reference and are not loaded by the current page.
