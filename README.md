# Clef

Static music player prototype.

## Run locally

```powershell
npm run dev
```

Open `http://localhost:8000`.

Use **Add music** to select audio files. The app stores those files in this browser's IndexedDB; they are not uploaded to the site.

## Deploy to Vercel

This is a static site and needs no build step. Import the Git repository in Vercel and use the `Other` framework preset with the root directory set to the repository root. Leave the build command empty and set the output directory to `.`.
