# Portfolio architecture

The portfolio is a static Next.js App Router application. React renders its content at build time; client components handle navigation, project filtering, dialogs, galleries, clipboard interaction and motion. No database or backend service is required.

## Boundaries

- `app/` owns routing, metadata, the root layout and stylesheet entry point.
- `components/layout/` owns site navigation. `components/sections/` contains server-rendered narrative and profile content.
- `components/ui/` contains small interactive controls shared with presentation sections.
- `features/projects/` owns the typed project catalogue, filtering rules, project artwork, accessible dialog and screenshot gallery. Content changes belong in `data.ts`; gallery and filtering logic do not depend on the page layout.
- `features/motion/` owns scroll storytelling and the WebGL scene. A local `MotionState` connects those two controllers; it is never attached to `window`. React’s effect lifecycle starts and disposes them.
- `styles/` separates foundation, narrative, project, dialog, screenshot and responsive rules. Import order is explicit in `app/globals.css`.
- `public/assets/` contains local fonts, portfolio captures and the downloadable résumé. ERP captures use fictional demonstration records.

## Interaction and rendering

`ProjectsSection` owns the selected filter and project. `ProjectDialog` uses the native dialog element for focus containment, Escape handling and modal semantics. Closing restores focus to the trigger. `ScreenshotGallery` owns only its selected image and wraps navigation through the catalogue. Plain links expose full-size captures and external projects without a service dependency.

Narrative sections remain server components. `MotionRuntime` dynamically imports Three.js only in the browser. The story controller updates animation-related DOM attributes and styles; it does not own project or navigation state. The WebGL scene reads the same motion state without causing React renders on every animation frame.

## Resource lifetime and accessibility

Each animation controller returns a disposer. Disposal cancels animation frames, aborts event listeners, disconnects observers and releases geometries, materials, textures and the renderer. Development Strict Mode remounts therefore do not accumulate render loops. Offscreen and hidden-document work is throttled. Reduced-motion preferences and the motion toggle expose the narrative without continuous animation; the visual fallback remains available when WebGL fails.

## Verification and deployment

`npm run check` validates TypeScript, tests filtering and gallery navigation, checks catalogue assets and verifies formatting. `npm run build` produces the static export in `out/`. CI runs both checks for pushes and pull requests on Node.js 22. The production output can be hosted on Vercel or any static host; the repository contains no credentials, runtime environment files or generated build output.
