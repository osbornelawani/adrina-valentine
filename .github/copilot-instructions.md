<!-- Guidance for AI coding agents working on this repo -->

# Copilot / AI Agent Instructions

**Purpose:** Help an AI agent be productive quickly on this small, static Valentine single-page site.

**Big Picture:**
- **Type:** Static single-page website (no build step). Key files: `index.html`, `style.css`, `script.js`.
- **Runtime:** Open `index.html` in a browser or serve the folder with a static server. Interactive features are implemented in vanilla JS (no frameworks).
- **Primary intent:** Personal Valentine page with music, countdown, gallery auto-load, a 3-card reveal game, and a yes/no modal.

**Key files & responsibilities:**
- `index.html`: markup for header, poem, gallery, 3-card game, modal, and placeholders for images (`p1.jpg`..`p6.jpg`) and audio (`song.mp3`). Edit content here (poem, rewards, dialog text).
- `script.js`: all interactive behavior. Responsible features:
  - Music play/pause (`musicBtn`, `bgMusic`).
  - Countdown logic (`getNextValentines`, `updateCountdown`). Note: February is created with month index `1`.
  - Gallery auto-load: looks for `p1.jpg`..`p6.jpg` in repo root and inserts them into `.photo-slot` elements.
  - Choose & reveal: click handler on `.flip-card` elements; sets `.flipped` on chosen and `.locked` on others; only one card allowed (guarded by `alreadyChosen`). Rewards are stored in the `data-reward` attribute.
  - Final yes/no behavior: `yesBtn` shows modal and starts hearts rain; `noBtn` moves around via `moveNoButton()` which sets absolute positioning.
  - Falling hearts: `startHeartsRain()` creates `.heart` elements and removes them after their animation.
- `style.css`: visual design, Google Fonts import, responsive layout. Many UI hooks are class-based (e.g., `.flipped`, `.locked`, `.photo-slot`, `.heart`).

**Project-specific conventions & patterns**
- Image naming: gallery auto-load expects files named `p1.jpg`, `p2.jpg`, ... placed at project root. If absent, placeholder slots remain visible.
- Audio: background audio is `song.mp3` in the root and may be blocked by mobile autoplay policies (user interaction required).
- DOM-driven CSS state: flipping and locking are accomplished by toggling `flipped` and `locked` classes on `.flip-card` elements — change behavior by editing class names consistently in both `style.css` and `script.js`.
- Time handling: `getNextValentines()` creates a `Date(year, 1, 14)` (February). When modifying dates, remember `Date` month is 0-indexed.
- Single-file scripts: `script.js` uses global variables and top-level listeners — prefer minimal refactors that preserve global names unless doing an intentional rewrite.

**Dev / run / debug workflows**
- Quick local serve (recommended to avoid file:// media restrictions):
  - Node (if available): `npx http-server .` (serves on default port 8080)
  - Python: `python -m http.server 8000` and open `http://localhost:8000`
  - On Windows PowerShell you can run either command as-is; separate chained commands with `;` if needed.
- Debugging tips:
  - Open DevTools console to inspect runtime errors from `script.js` (common issues: missing `pX.jpg`, missing `song.mp3`, mobile autoplay blocked).
  - To test the gallery, add a few `p1.jpg`.. files to project root and hard-refresh.
  - To reproduce autoplay problems on desktop, toggle `isPlaying` flow or call `bgMusic.play()` from console after a click event.

**Editable examples (concrete):**
- Change the poem: edit the `<div class="poem">` block inside `index.html`.
- Change card rewards: edit the `data-reward` attribute on each `<div class="flip-card" data-reward="...">`.
- Change how many hearts spawn: edit the loop count in `startHeartsRain()` in `script.js` (currently `35`).
- Modify countdown target: adjust `getNextValentines()` or replace `targetDate` with a custom `Date(...)`.

**Safe edits guidance**
- Preserve public class names used by CSS and JS when renaming UI elements. If renaming, update `style.css` and `script.js` together.
- Keep behavior inline: since there is no build system, avoid introducing module syntax or bundlers without adding a README and minimal dev scripts.

**External dependencies & integrations**
- Google Fonts via `@import` in `style.css`.
- No npm packages or CI configuration detected in this workspace.

If anything in this document is unclear or you'd like more detail (for example: intended image sizes, preferred commit messages, or whether to add a small `README.md` and a static-server dev script), tell me which area to expand and I'll iterate.
