# Video portfolio

An ~84-second cinematic video portfolio, built with [Remotion](https://www.remotion.dev/) (React → MP4).
It lives in its own folder and has no effect on the static site in the repo root.

**Output:** 1920×1080 · 16:9 · 30 fps · H.264 MP4 · burned-in captions (or a clean cut + SRT/VTT).

## Commands

Run from this `video/` folder (Node 18+, ffmpeg not required — Remotion ships its own).

| Command | What it does |
| --- | --- |
| `npm install` | First time only |
| `npm run studio` | Live, scrubbable preview in the browser (Remotion Studio) |
| `npm run render` | `out/portfolio.mp4`, captions burned in |
| `npm run render:clean` | `out/portfolio-no-captions.mp4`, for use with a subtitle file |
| `npm run captions` | `out/portfolio.srt`, `out/portfolio.vtt`, `out/voiceover-script.txt` |
| `npm run still` | One frame to `out/still.png` (add `--frame=N` to choose) |

`preview.html` plays the clean render with a toggleable caption track and scales to any screen.
Serve the folder (e.g. `npx serve .`) and open `/preview.html` after `render:clean` and `captions`.

## Where to edit

| To change | Edit |
| --- | --- |
| Any on-screen text, projects, links | `src/content/profile.ts` |
| Scene lengths, transition length, music/voiceover files | `src/content/timeline.json` |
| Voiceover script = captions (timed per scene, in seconds) | `src/content/captions.json` |
| Colours and fonts | `src/theme.ts` |
| A scene's layout or motion | `src/scenes/<Scene>.tsx` |
| Scene order | `src/Video.tsx` |

Scenes: `intro` 8s · `journey` 15s · `tech` 12s · `build` 12s · `projects` 30s (5 × 6s) · `closing` 10s,
with 0.5s cross-fades. If you change a scene's length, check its caption times in `captions.json`.

## Screenshots

Put an image in `public/screenshots/` and set `screenshot: "file.png"` on the project in `profile.ts`.
It replaces that project's flow diagram with a browser-framed screenshot. Use 16:10 or 16:9 images,
at least 1400px wide. Blur or crop out any real user or customer data first.

## Music and voiceover

Nothing is bundled, so there is no licensing question until you add files. Put audio in `public/audio/`, then
in `timeline.json`:

- `music.src`: e.g. `"track.mp3"`. Fades in and out automatically, and is lowered under voiceover.
  Use a track whose licence allows use in a published video (for example the YouTube Audio Library, Pixabay
  Music, or a paid stock licence), and keep the licence with the file.
- `scenes[].voiceover`: one file per scene, e.g. `"intro.mp3"`. Each starts when its scene starts.
  `npm run captions` writes `out/voiceover-script.txt` to read from. Keep each recording within its scene's length.

## Content notes

All text comes from the portfolio (`index.html`, `cv.html`, `resume.html`). Vue.js, Razorpay and
TypeScript as a core skill are left out on purpose, because the portfolio doesn't list them that way.
The phone number is also left out of the closing card; add it in `profile.ts` (`closing.links`) if you want it.
