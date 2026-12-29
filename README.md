# PolicyEngine Strategy

Use Node.js 24.15 or later in the 24.x series, as in the Pages workflow.

- `npm start` starts Vite. Open the URL it prints, normally `http://localhost:5173/strategy/`.
- `npm test` runs the Vitest suite once in jsdom.
- `npm run build` writes the production site to `build/`.

Vite uses `/strategy/` for GitHub Pages and `/` when the `VERCEL` environment variable is set. The routes `#/roadmap` and `#/tech-stack` work under either base.
