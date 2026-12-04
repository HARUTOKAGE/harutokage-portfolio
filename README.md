# HARUTOKAGE Portfolio

A responsive React portfolio for Zeyad Mohamed Saleh, built with Vite, Framer Motion, and Lucide React. The original Remotion intro source is included in `remotion-intro/`, and its rendered video is served from `public/videos/`.

## Run locally

1. Install Node.js 18 or newer.
2. Run `npm install`.
3. Run `npm run dev` and open the local URL Vite prints.
4. Run `npm run build` to create the production site in `dist/`.

## Render the intro again

From `remotion-intro/`, install dependencies with `npm install`, then run:

```sh
npm run render
```

The original five-second 1920 × 1080 composition is at `remotion-intro/src/HarutoKageIntro.tsx`. The website plays `public/videos/harutokage-intro.mp4` once per browser session, offers a Skip intro button, and bypasses it for reduced-motion preferences.

## Personalize

- Replace `public/images/zeyad-saleh.jpg` with a new portrait if desired.
- Update social placeholders in `src/App.jsx`.
- Add actual project/demo links and revise project descriptions in the `projects` array in `src/App.jsx`.
- The Vite base path is set for the `harutokage-portfolio` GitHub repository. If you rename the repository, update it in `vite.config.js`. The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys the `main` branch. In the repository settings, set Pages to use GitHub Actions.

The portfolio intentionally uses link placeholders rather than invented contact details or project URLs.
