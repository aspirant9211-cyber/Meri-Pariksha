# Pariksha — Installable Web App (PWA)

This package is prepared as an installable Progressive Web App for Android and desktop browsers.

## Publish it online
Upload the contents of this folder to a static HTTPS host such as Netlify, Vercel, or GitHub Pages. Keep `index.html`, `manifest.webmanifest`, `sw.js`, and the `icons/` folder together at the site root.

## Install on Android
1. Open the deployed HTTPS website in Chrome.
2. Open the browser menu (⋮).
3. Tap **Install app** or **Add to Home screen**.
4. Confirm. Pariksha will open in a standalone app window.

## Install on desktop
Open the HTTPS site in Chrome or Edge and use the install icon in the address bar, or the browser menu's **Install Pariksha** option.

## Offline and data
- The service worker caches the app shell for offline reopening after the first successful visit.
- App data is stored locally in the browser on that device. Use the app's JSON backup/export feature before clearing browser data or changing devices.
- This package does not include a native Android APK. It installs as a PWA from the website.

## Important scope note
The supplied source describes Phase 8 as a foundation release. It includes the Phase 8 syllabus data engine, but the Syllabus Command Centre screens are explicitly not included in this source package.
