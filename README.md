<p align="center">
  <img src="git.png" alt="lwk_loadingscreen" width="100%">
</p>

# lwk_loadingscreen

A monochrome FiveM loading screen.

## Features

- **Live progress bar** bound to the real FiveM `loadProgress` event, with a
  percentage and a one-line status feed (`onLogLine`, init functions, data
  files, map load) so the screen never looks frozen.
- **Music player** — playlist, play/pause, next/prev, mute and volume, with a
  track progress bar. Autoplay with automatic retry on first input.
- **Background slideshow** with optional Ken-Burns zoom and a vignette.
- **Rotating tips** ("Did you know") with a shuffled, fading rotation.
- **Social buttons** (Discord / Website / Store, or custom) top-right.
- **Info cards** down the right side for **Server Rules** and **Keybinds**
  (or anything else — list or key/value style).
- **Server branding** — name, tagline and optional logo, plus a version tag.

## Install

1. Drop the `lwk_loadingscreen` folder in your `resources/[scripts]/` directory
2. Add to your `server.cfg` **before** other resources start:

   ```cfg
   ensure lwk_loadingscreen
   ```

3. Edit **`html/js/config.js`** — that single file holds all the branding,
   music, tips, socials and cards. Nothing else needs editing for normal setup.

## Adding assets

| What | Where | Then point to it in `config.js` |
|------|-------|--------------------------------|
| Logo | `html/img/logo.png` | `server.logo` + `server.showLogo: true` |
| Backgrounds | `html/img/bg/*.jpg` | `background.images: [...]` |
| Music | `html/audio/*.mp3` | `music.tracks: [...]` |
