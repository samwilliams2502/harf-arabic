# Harf Arabic

A test-first Arabic trainer (alphabet, vowels, words, Stage 1 grammar, gate tests). It is a Progressive Web App: `index.html` (the app) plus `data.js` (the word lists and drill content), installable on phone and laptop, and it works offline once opened.

## Where progress lives
- On each device, in the browser's `localStorage` (key `harf-progress-v1`).
- Optional sync: a secret gist on the owner's GitHub account holding `harf-progress.json`. Turn it on in the app's **Sync** tab with a fine-grained token that has only **Gists: read and write**.
- Backup: **Sync → Download progress** saves a JSON file; **Load a progress file** merges one back in.

## Install
- iPhone: open the site in Safari, Share, **Add to Home Screen**.
- Android: Chrome, ⋮, **Install app**.
- Laptop: Chrome or Edge, install icon in the address bar.

## Word order (frequency)
Words are taught in frequency order (`KORD` in `data.js`). Each word's score is the geometric mean of its count per million in two free MSA sources, summing its common forms (al-, wa-, bi-, li-, fa-, attached pronouns, plural, verb person forms):
- [CAMeL Arabic Frequency Lists](https://github.com/CAMeL-Lab/Camel_Arabic_Frequency_Lists), MSA list (12.6B words; Khalifa et al. 2021).
- [SANAD](https://huggingface.co/datasets/arbml/SANAD) news corpus (AlKhaleej, AlArabiya, Akhbarona; about 35M words), counted for this app.
Homographs (e.g. qabla/qabila, ʿām/ʿāmm, dhahab/dhahaba) were split by hand. Stage 1 (276) = the 114 commonest function words and the commonest content words, alternating one for one (Dec 2026), with everyday conversation words (greetings, family, food, daily verbs) spread through the content side because a news-weighted count ranks them low. Function words are only tested inside short sentences (`FS` in `data.js`); Stage 2 = the next 263; Stage 3 = the rest.

## Credits
- Letter recordings: Ruaa Ghareeb, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Arabic_pronunciation); trimmed and re-encoded. The files in `audio/` are adaptations and remain under CC BY-SA 4.0.
- Word recordings: Shtooka Project (Nhaily Mustapha, Zannane Mohamed; Vion Nicolas, Heulin Frédéric), [CC BY 3.0 US](https://creativecommons.org/licenses/by/3.0/us/), via Wikimedia Commons; trimmed and re-encoded (`audio-words/`).
- More word recordings, from Lingua Libre via Wikimedia Commons, re-encoded: Al-jahbaḏ (`kitab.mp3`, CC BY 4.0), AdrianAbdulBaha (`walad.mp3`, `fil.mp3`, CC BY-SA 4.0), AlNatiq (`bint.mp3`, `islam.mp3`, CC0), Khalil.rantissi (`nur.mp3`, CC BY-SA 4.0), Fjmustak (`dayf.mp3`, `al-umam-al-muttahida.mp3`, CC BY-SA 4.0), Zinou2go (`khubz.mp3`, CC BY-SA 3.0). The CC BY-SA adaptations stay under the same licences.
- Fonts: Plus Jakarta Sans and IBM Plex Sans Arabic, SIL Open Font License 1.1, self-hosted in `fonts/`.
- Other audio uses the device's own text-to-speech voice.

## Daily reminder

Harf can send one push notification a day at a chosen hour, skipped on days you have already studied. There's no server: a GitHub Actions job (`.github/workflows/reminder.yml`) runs hourly. It reads `harf-push.json` (saved by the app when you turn reminders on in the Sync tab) and `harf-progress.json` from the sync gist, and sends with Web Push.

One-time setup: add two repository secrets (Settings → Secrets and variables → Actions): `HARF_GIST_ID` (shown in the Sync tab) and `VAPID_PRIVATE_KEY` (the private half of the key pair whose public half is `VAPID_PUB` in `index.html`). On iPhone, reminders only work from the Home Screen app (iOS 16.4+).
