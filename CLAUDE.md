# Notes for Claude working on Harf

- The whole app is `index.html` (inline CSS and JS, wrapped in one block scope). No build step. Hosted on GitHub Pages from `main`, root folder.
- **Every change: bump `VERSION` in `sw.js`** (harf-v1 → harf-v2 …). Otherwise installed copies keep serving the old files from cache. If you add audio or other assets, add them to `CORE` in `sw.js`.
- Do not use Claude artifact APIs (`window.claude`, artifact db, Claude TTS). Audio = recordings in `audio/` (letter names, map `REC`) and `audio-words/` (map `WAUD`), else the browser's `speechSynthesis` (`voice()`, `browserSay()`).
- Progress object `P` (see `blank()`): `items` keyed `L:` letters, `V:` syllables, `W:` words, `X:` headline extras, `S:` letter spotting, `R:` roots, `K:` Kalima words, `C:` custom words, `F:` gap sentences, `G:` grammar. Each item `{b: box 0-5, d: due ms, n: seen, w: wrong, t: last ms}`. Never rename keys or the `localStorage` key `harf-progress-v1`; add fields instead, and extend `merge()` for any new top-level field.
- Sync: secret gist with file `harf-progress.json`, found by filename, written by the app with the owner's own token. Claude sessions here are bound to this repo and cannot read the owner's gists, so to see progress ask the owner for a Sync → Download progress file. Never write to the gist.
- iPhone safe areas: the app runs full-screen with `viewport-fit=cover` and a translucent status bar. Keep `body` padding with `env(safe-area-inset-top/bottom)` and the sticky `.appbar` so nothing sits under the notch.
- Design: dark-only midnight glass theme (Dec 2026 redesign). Palette and component overrides live in the "Redesign" block at the end of the <style>. Fonts are self-hosted in `fonts/` (listed in `CORE`); do not add Google Fonts links.
- Keep the audio credits in the footer (`footHTML()` and the Letters footer) and in README.
- Test locally: `python3 -m http.server` in the repo root, then open http://localhost:8000.
- Work on a branch and open a PR; the owner merges, and Pages redeploys in about a minute.
- Content arrays are append-only because progress is keyed by index: `KW` (Stage 1 words, then Stage 2 from `KW1N`), `GAP` (Stage 2 sentences from `GAP1N`), `RL`, `W`. Never insert or reorder. Stage 2 content shows only when `s2open()` (stage 2+ or `P.open2`). Noun plurals live in the entry's 7th field or in `PL1`; verbs carry `{pr, prt, r, sv, c}`.
