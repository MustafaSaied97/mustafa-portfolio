# Mustafa Saied — The Creative Engineer

A personal portfolio built with Next.js, React, TypeScript and Three.js. Scroll-driven storytelling introduces the work; project galleries present enterprise, commerce and learning platforms.

## Quick start

Requires Node.js 22.18 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Commands

```sh
npm run check        # TypeScript, domain tests and formatting
npm run build        # Production static export
npm run format       # Format source files
```

## Project structure

| Directory            | Responsibility                                             |
| -------------------- | ---------------------------------------------------------- |
| `app/`               | Routes, metadata and root layout                           |
| `components/`        | Navigation, narrative sections and UI controls             |
| `features/projects/` | Project content, filters, dialogs and galleries            |
| `features/motion/`   | Scroll controller, motion preferences and WebGL scene      |
| `styles/`            | Design foundations, sections and responsive presentation   |
| `public/assets/`     | Fonts, screenshots and résumé                              |
| `tests/`             | Project filtering, gallery navigation and asset validation |

See [architecture](docs/architecture.md) for boundaries, rendering and resource lifetime.

## Editing content

Project descriptions, contribution lists, technologies and screenshots live in `features/projects/data.ts`. Profile and career content live in `components/sections/`. Motion and gallery controls are keyboard accessible. Reduced-motion preferences are respected.

ERP screenshots contain fictional demonstration records and avatars. Cezma and YouLearnt images are supplied website captures. Portfolio content and branding belong to Mustafa Saied; third-party marks remain with their owners.

## Deployment

`npm run build` generates `out/`. Upload that directory to a static host, or import the repository into Vercel. This portfolio has no backend, database or required secrets.
