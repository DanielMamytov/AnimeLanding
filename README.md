# AnimeVerse Daily — Vite React FSD Landing Page

A finished Vite + React + TypeScript landing website for an anime YouTube channel. The project is organized with Feature-Sliced Design and prepared for Vercel deployment.

## Stack

- Vite
- React
- TypeScript
- Feature-Sliced Design architecture
- CSS with responsive layout, accessibility states, reduced-motion support, and optimized below-the-fold sections
- Vercel config included

## Project structure

```txt
src/
  app/                 App entry, global providers, global styles
  pages/               Route-level pages
  widgets/             Large page sections: header, hero, playlists, etc.
  features/            User interactions: mobile menu button
  entities/            Channel data and domain types
  shared/              Reusable UI, helpers, and config
```

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this folder to GitHub.
2. Import the repository in Vercel.
3. Vercel will detect Vite automatically.
4. Build command: `npm run build`
5. Output directory: `dist`

The same settings are already included in `vercel.json`.

## Customize

Main content lives here:

```txt
src/entities/channel/model/channel.data.ts
```

Update the YouTube channel URL, subscribe URL, featured video embed, Discord link, email, playlists, schedule, stats, and FAQ text there.

Assets live here:

```txt
public/assets/
```

Replace the SVG files with your own logo, mascot, avatar, and Open Graph image when you are ready.
