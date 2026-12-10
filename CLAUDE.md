# Notes for Claude working on Harf

- The whole app is `index.html` (inline CSS and JS, wrapped in one block scope). No build step. Hosted on GitHub Pages from `main`, root folder.
- **Every change: bump `VERSION` in `sw.js`** (harf-v1 → harf-v2 …). Otherwise installed copies keep serving the old files from cache. If you add audio or other assets, add them to `CORE` in `sw.js`.
- Do not use Claude artifact APIs (`window.claude`, artifact db, Claude TTS). Audio = recordings in `audio/` (letter names, map `REC`) and `audio-words/` (map `WAUD`), else the browser's `speechSynthesis` (`voice()`, `browserSay()`).
- Progress object `P` (see `blank()`): `items` keyed `L:` letters, `V:` syllables, `W:` words, `X:` headline extras, `S:` letter spotting, `R:` roots, `K:` Kalima words, `C:` custom words, `F:` gap sentences, `G:` grammar. Each item `{b: box 0-5, d: due ms, n: seen, w: wrong, t: last ms}`. Never rename keys or the `localStorage` key `harf-progress-v1`; add fields instead, and extend `merge()` for any new top-level field.
- Sync: secret gist with file `harf-progress.json`, found by filename. To read the owner's progress from Claude: `gh api gists --jq '.[] | select(.files["harf-progress.json"]) | .id'` then `gh api gists/<id> --jq '.files["harf-progress.json"].content'`. Do not write to the gist while the app may be open on a device unless the owner asks.
- Keep the audio credits in the footer (`footHTML()` and the Letters footer) and in README.
- Test locally: `python3 -m http.server` in the repo root, then open http://localhost:8000.
- Work on a branch and open a PR; the owner merges, and Pages redeploys in about a minute.
