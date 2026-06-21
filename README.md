# 3D Showcase - Muhammad Wasif (2026)

A premium, interactive 3D WebGL experience built to showcase advanced frontend capabilities. 
Developed and customized by **Muhammad Wasif**, AI Engineer and Full-Stack Developer.

## Overview
This project is an immersive scrollytelling WebGL experience featuring:
- Interactive 3D WebGL scenes using custom particle systems and physics
- Dynamic audio, ambient sound effects, and scrolling-driven animations
- High-performance graphics rendering with custom post-processing (Bloom, Neon Glow)

## Quick Start

To run this project locally on your machine, simply execute the following commands in your terminal:

```bash
$ npm install
$ npx bower install
$ npx gulp build
$ npx gulp bundle
$ npx serve . -p 8000
```

Once the server starts, navigate to `http://localhost:8000` in your web browser.

## Detailed Instructions

### 1. Install Dependencies

```bash
$ npm install
$ npx bower install
```

### 2. Development Mode

To enable live-reloading during development, set `debug` and `watch` to **true** inside `package.json`.

Then, start the build watcher:
```bash
$ npx gulp build
```
The project will now auto-rebuild whenever you save a file in `app/src`.

### 3. Production Build

To build the optimized, minified version for deployment, set `debug` and `watch` to **false** in `package.json`.

Then run:
```bash
$ npx gulp build
$ npx gulp bundle
```

You can then grab the `index.html` at the root, and everything in the `app` folder (except the `src` folder) and upload it to Vercel, GitHub Pages, or any static hosting service!

---

**© 2026 Muhammad Wasif.** All Rights Reserved.
