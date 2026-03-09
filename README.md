# Carol Rang — Portfolio

Personal portfolio website built with [Astro 5](https://astro.build/), [Tailwind CSS 4](https://tailwindcss.com/), and TypeScript.

## Quick Start

```bash
npm install
npm run dev        # http://localhost:4321
```

## Adding a New Project

Create a new markdown file in `src/content/projects/`:

```md
---
title: "PROJECT NAME"
year: 2025
description: "Short description for SEO."
tools: ["Figma", "Adobe Photoshop"]
order: 6
thumbnail: "work-thumbnails/project-thumb"
sections:
  - type: "text"
    content: "Introductory paragraph."
  - type: "gallery"
    layout: "full"          # full | side-by-side | grid-2 | grid-4
    images:
      - src: "project/image-1"
        alt: "Description of image"
---
```

Drop images into `src/assets/<project>/` and they'll be optimized at build time.

## Build & Deploy

```bash
npm run build      # outputs to dist/
npm run preview    # preview the build locally
```

Deployed automatically to GitHub Pages via the workflow in `.github/workflows/deploy.yml` on every push to `main`.

## Tech Stack

- **Astro 5** — static site generator
- **Tailwind CSS 4** — utility-first styling
- **Sharp** — build-time image optimization (WebP, responsive srcset)
- **TypeScript** — type-safe content collections
