# Clef

Static music player prototype.

## Run locally

```powershell
npm run dev
```

Open `http://localhost:8000`.

Use **Add music** to select audio files. The app stores those files in this browser's IndexedDB; they are not uploaded to the site. After the app has loaded once while online, the service worker caches the app shell for offline use. The songs you add remain available offline in that same browser.

Songs bundled with the site can be listed in `songs.json` with their title, artist, and `/audio/...` path. The service worker caches listed songs for offline playback. Only bundle songs you own or have permission to distribute.

## Deploy to Vercel

This is a static site and needs no build step. Import the Git repository in Vercel and use the `Other` framework preset with the root directory set to the repository root. Leave the build command empty and set the output directory to `.`.
