# Hearth & Haven

A polished, responsive real-estate discovery experience for exploring thoughtfully selected California homes. Built as a frontend-focused technical assignment with local property data and an original interactive architectural model.

## Features

- Responsive home, explore, property details, about, and contact pages
- Search listings by name or location; filter by property type and maximum price; sort by price
- Saved homes persisted in `localStorage`
- Original procedural 3D house model with orbit and zoom controls
- 3D model loaded on demand, with a fallback for unsupported WebGL devices
- Animated page transitions and accessible mobile navigation
- Contact form validation that prepares a message in the visitor’s email app (no backend or data collection)
- Route-specific page titles, meta descriptions, semantic landmarks, and reduced-motion support
- Vercel-ready Vite production build

## Screenshots

The site is designed to be captured at both desktop and mobile widths. Add deployment screenshots to `public/screenshots/` and link them here after capturing the final Vercel build.

## Tech stack

- React 19 and Vite
- JavaScript (ES modules)
- Tailwind CSS 4 and project-specific responsive CSS
- React Router DOM
- Three.js, React Three Fiber, and Drei
- Framer Motion
- Lucide React
- Local JavaScript property data

## Run locally

Requirements: Node.js 20.19+ or 22.12+, plus npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Quality checks

```bash
npm run lint
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Project structure

```text
src/
  components/       Shared navigation, footer, listing card, and lazy 3D scene
  data/             Local property listings
  assets/           Application assets
  App.jsx           Pages, routes, page metadata, and shared app state
  index.css         Tailwind import and responsive design system
  main.jsx          React and router entry point
public/             Static assets
```

## Deployment on Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected Vite settings: build command `npm run build`, output directory `dist`.
4. Deploy. No environment variables or backend services are required.
5. Add the resulting public deployment URL here and capture final desktop/mobile screenshots for `public/screenshots/`.

There is no live demo URL yet; deployment requires a connected GitHub repository and Vercel account.

## Content and model notes

Property listings are sample content in `src/data/properties.js`. Listing photography is loaded from Unsplash URLs. The 3D house is an original procedural architectural study; property detail pages identify it as illustrative rather than an exact model of a listed home.
