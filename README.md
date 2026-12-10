# Harf Arabic

A test-first Arabic trainer (alphabet, vowels, words, Stage 1 grammar, gate tests). It is a Progressive Web App: one `index.html`, installable on phone and laptop, and it works offline once opened.

## Where progress lives
- On each device, in the browser's `localStorage` (key `harf-progress-v1`).
- Optional sync: a secret gist on the owner's GitHub account holding `harf-progress.json`. Turn it on in the app's **Sync** tab with a fine-grained token that has only **Gists: read and write**.
- Backup: **Sync → Download progress** saves a JSON file; **Load a progress file** merges one back in.

## Install
- iPhone: open the site in Safari, Share, **Add to Home Screen**.
- Android: Chrome, ⋮, **Install app**.
- Laptop: Chrome or Edge, install icon in the address bar.

## Credits
- Letter recordings: Ruaa Ghareeb, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Arabic_pronunciation); trimmed and re-encoded. The files in `audio/` are adaptations and remain under CC BY-SA 4.0.
- Word recordings: Shtooka Project (Nhaily Mustapha, Zannane Mohamed; Vion Nicolas, Heulin Frédéric), [CC BY 3.0 US](https://creativecommons.org/licenses/by/3.0/us/), via Wikimedia Commons; trimmed and re-encoded (`audio-words/`).
- Fonts: Plus Jakarta Sans and IBM Plex Sans Arabic, SIL Open Font License 1.1, self-hosted in `fonts/`.
- Other audio uses the device's own text-to-speech voice.
