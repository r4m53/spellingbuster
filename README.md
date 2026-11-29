# Spelling Buster

A standalone spelling practice app for English learners. It has 20 progressive lessons of 15 words each (300 words total) and saves progress in the current browser.

## Run locally

From the repository root, run:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000/SpellingBuster/`.

## How it works

- Each lesson teaches fifteen words with a sentence and browser text-to-speech pronunciation.
- Each lesson challenge presents all 15 lesson words once, using a mix of listen-and-type and multiple-choice questions. Personal Training remains a 20-question challenge.
- A score of 13/15 passes a lesson and unlocks the next one.
- Personal Training builds a 20-question challenge from missed, lower-accuracy, and new words in unlocked lessons.
- Each lesson pass earns a printable certificate; a 1,000-point weekly mission earns another.
- The player profile includes a customizable avatar, and each lesson has a character companion. Printable lesson certificates pair that hero with a mathematician and a short explanation of their contribution. The Trophy Room groups lessons by universe.
- Lesson scores, word accuracy, weekly points, certificates, and avatar settings are stored locally in the browser under `spelling-buster-progress-v2`, separate from Verb Buster.

The lesson content is in `data/words.js`; the app and styles are in `js/app.js` and `css/app.css`.
