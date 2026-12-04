# HarutoKage Website Intro (Remotion)

A 5-second, 30fps, 1920x1080 intro composition.

## Run locally
1. Install Node.js 18+.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run start` to preview in Remotion Studio.
5. Run `npm run render` to render `out/harutokage-intro.mp4`.

The composition uses `public/harutokage-logo.jpg` as its visual asset and layers animated camera push-in, orbit rings, ember particles, a red light sweep, and fade transitions over it.

To use it as a website intro, export the MP4 and play it once as a full-screen overlay, then fade into the homepage.
