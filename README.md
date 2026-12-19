# AIRVOLT website

Swiss Modernist one-page site for ARV / AIRVOLT.

## Countdown
The countdown targets **22 December 2026 at 10:53 Europe/Zurich**.
The code stores the equivalent UTC instant (`2026-12-22T09:53:00Z`) so it behaves consistently across visitor time zones and does not restart on refresh.

## Add only original AIRVOLT model photos
1. Put the original photo files in `assets/gallery/images/`.
2. Open `assets/gallery/manifest.json`.
3. Add one entry per photo, for example:

```json
{
  "images": [
    {
      "src": "images/airvolt-model-front.jpg",
      "alt": "Original AIRVOLT model – front view",
      "caption": "AIRVOLT · ORIGINAL MODELL"
    }
  ]
}
```

Supported extensions: `.jpg`, `.jpeg`, `.png`, `.webp`.

The gallery remains hidden until the countdown ends. After the deadline it opens automatically. If the original photos have not been added yet, the site explicitly says that the gallery is open but the photos are still missing; it does not substitute generated or stock imagery.

## Publish on GitHub Pages
Upload the contents of this folder to the root of a GitHub repository, then enable **Settings → Pages → Deploy from a branch → main / root**.
No build step or backend is required.

## Edit the release moment
In `script.js`, change `RELEASE_AT` only if the official reveal time changes. The currently configured moment is 22.12.2026, 10:53, Europe/Zurich.
