# Rubik's Cube Guides Website Clone

A React and Tailwind CSS clone of [Andy Klise's Rubik's Cube Guides](https://www.kungfoomanchu.com/). The project recreates the original single-page guide catalog with local assets, hash-based tab navigation, downloadable guide PDFs, and the interactive guide-thumbnail header.

## Features

- Single-page React app built with Vite
- Tailwind CSS utility styling, with no component library
- Local copies of visible images, guide screenshots, PDFs, and bonus downloads
- Hash-based navigation for guide categories such as `#333`, `#222`, `#pro`, `#bigcubes`, `#mega`, and `#bonusstuff`
- Interactive hero thumbnails that expand on hover or keyboard focus
- Responsive adaptation of the original fixed-width desktop layout
- Download links point to local `/guides`, `/images`, and `/z-creations` folders instead of the original website

## Tech Stack

- React
- Vite
- Tailwind CSS

## Project Structure

```text
.
├── public/
│   ├── guides/              # Local PDF guide downloads
│   ├── images/              # Header, icon, and screenshot assets
│   ├── z-creations/         # Bonus downloadable files
│   └── favicon.ico
├── scripts/
│   └── download-assets.mjs  # Repeatable asset downloader
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── GuideTabs.jsx
│   │   ├── GuidesSection.jsx
│   │   ├── Header.jsx
│   │   └── Hero.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown by Vite, usually:

```text
http://localhost:5173/
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Local Assets

The app is designed to work without sending users to the original website for the cloned assets. Downloadable guide files live under:

- `public/guides/`
- `public/images/`
- `public/z-creations/`

To refresh assets from the original source, run:

```bash
node scripts/download-assets.mjs
```

Some original references were already unavailable on the source server and are intentionally not required by the running app:

- `images/shadow_content.png`
- `images/screens/333petrus!.png`
- `guides/andy-klise-3x3x3-oll-new.pdf`
- `z-creations/heise-cheater.exe`

The unavailable OLL PDF link is mapped to the available local OLL guide instead.

## Notes

This is a frontend clone made for practice and preservation of the visible website experience. Original guide content, PDFs, images, and design belong to their respective owners.
