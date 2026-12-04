# AGENTS.md

## Package manager

Use **pnpm** for installing dependencies and running project scripts. Keep `pnpm-lock.yaml` in sync when dependencies change.

## Development commands

- Start the development server: `pnpm dev` (Astro runs in the foreground; leave it running and provide the local preview URL after changes).
- Build for production: `pnpm build`.
- Check code quality: `pnpm lint`.
- Check formatting: `pnpm format:check`.
- Apply formatting when needed: `pnpm format`.

After every code change, run `pnpm lint`, start or refresh the site with `pnpm dev`, and share the preview URL so the user can review it. If the dev server was already running, dont start a new one and keep using that one.

## Code style

- Write semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<figure>`, `<dl>`, etc.) and avoid `<div>` wrappers unless strictly necessary.
- Keep code clean and concise, minimizing the number of lines of code.
- Use simple, standard Tailwind utility classes (e.g., `text-7xl`, `grid-cols-12`, `col-span-5`, `leading-none`, `tracking-tight`). Avoid arbitrary values and complicated CSS calculations (e.g., no `md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]`, `text-[clamp(...)]`, or `pt-[max(...)]`).

## Project structure

- `src/pages/`: Astro routes and page entry points.
- `src/layouts/`: Shared page layouts.
- `src/sections/`: Page sections and larger UI components.
- `src/components/`: Reusable UI components (create when needed).
- `src/styles/`: Global styles and design tokens.
- `src/assets/images/`, `src/assets/portafolio-images/`, `src/assets/svg/`: Imported images and SVG assets.
- `public/`: Static files served as-is, including fonts and favicons.
- `astro.config.mjs`: Astro and Vite configuration.
- `eslint.config.js`, `.prettierrc.mjs`: Lint and formatting configuration.

## Astro documentation

Full documentation: https://docs.astro.build

Consult these guides before related work:

- [Routing](https://docs.astro.build/en/guides/routing/)
- [Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Framework components](https://docs.astro.build/en/guides/framework-components/)
- [Content collections](https://docs.astro.build/en/guides/content-collections/)
- [Styling](https://docs.astro.build/en/guides/styling/)
- [Internationalization](https://docs.astro.build/en/guides/internationalization/)
