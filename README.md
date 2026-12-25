# مراجعة Grammatik — German grammar review

Review German grammar one lesson at a time. Each lesson has clear review tables, then exercises from easiest to hardest, with an instant correction and an explanation for every answer.

The interface and every explanation are available in **Arabic, French and English**. Use the buttons at the top of the page to switch.

## Lessons

| # | Lesson | Levels | Exercises |
|---|--------|--------|-----------|
| 1 | Adjektivendungen — adjective endings (Nominativ, Akkusativ, Dativ) | 7 | 92 |
| 2 | Präteritum — the simple past (regular, irregular, mixed, sein/haben, modal and separable verbs) | 7 | 88 |
| 3 | Komparativ und Superlativ — klein, kleiner, am kleinsten (umlaut, -esten, irregular forms, als / wie) | 7 | 89 |
| 4 | Relativsatz — relative pronouns der / die / das in Nominativ, Akkusativ, Dativ; preposition + relative pronoun (in dem, mit der, auf den); joining two sentences; verb at the end | 11 | 139 |
| 5 | Konnektoren — all key connectors sorted by verb position: Nebensatz (verb at the end), position 0 (ADUSO), position 1 (deshalb …); als / wenn / wann / ob / dass, um … zu / damit, two-part connectors, nämlich / das heißt / und zwar / bzw. | 13 | 160 |
| 6 | Possessivartikel — mein, dein, sein, ihr, unser, euer, Ihr in Nominativ, Akkusativ, Dativ | 8 | 89 |
| 7 | Worauf? Auf wen? — questions with prepositions (wo(r)- for things, preposition + wen/wem for people, darauf / auf ihn) | 7 | 81 |
| 8 | Verben mit Präpositionen — the four preposition groups, the case rule, and about 45 verbs in two packs, for memorizing | 9 | 122 |
| 9 | Passiv — werden + Partizip II: conjugating werden, wird or werden, Partizip II, active to passive, passive in a Nebensatz, werden that isn't passive | 9 | 103 |
| 10 | Verben mit Dativ und Akkusativ — schenken, geben, zeigen …: the verbs in 3 families, present tense, Partizip II, Wem? (dative) and Was? (accusative), pronouns, word order | 9 | 114 |
| 11 | Genitiv — der Tipp des Monats: des or der, the noun ending (-s/-es, n-nouns), ein/mein, von + dative → genitive, book titles, names | 7 | 88 |

More lessons will be added one by one, in the same format.

## Features

- A home page listing every lesson, with your progress on each
- Graded levels in each lesson: choose the answer, find the case, type the answer, spot the mistake
- Instant correction, with the explanation in the chosen language
- A list of your mistakes at the end of each level, and a button to redo only those questions
- A shuffle option for the questions
- Your best score on each level is saved in the browser
- Works on phones, with light and dark mode (follows the device, with a button at the top to switch)
- Installable as an app on phones, tablets and computers, and works offline. A window explains how to install it on the first visit, and a button in the footer opens it again
- Search across all lessons and exercise sentences
- Keyboard shortcuts: number keys choose an option, Enter moves to the next question

## Run it

No build step and no dependencies. Open `index.html` in any browser.

To put it online, turn on **GitHub Pages** in the repository's settings: Settings → Pages → Deploy from branch → `main` / root.

## Project structure

```
index.html                    page shell; one <script> line per lesson
manifest.webmanifest, sw.js   install as an app, offline support
icons/                        app icons
style.css                     shared design
app.js                        shared engine: home page, levels, correction, languages
lessons/adjektivendungen.js   lesson 1
```

## Adding a lesson

1. Create a file in `lessons/`, for example `lessons/praepositionen.js`, using `lessons/adjektivendungen.js` as the model:

```js
(window.LESSONS = window.LESSONS || []).push({
  id: "praepositionen",                 // used in the link: index.html#praepositionen
  de: "Präpositionen",                  // German name of the lesson
  title: { ar: "…", fr: "…", en: "…" },
  sub:   { ar: "…", fr: "…", en: "…" },
  reviewTitle: { ar: "…", fr: "…", en: "…" },
  review(lang, H) { return "…"; },      // HTML for the rule tables and tips
  levels: [
    {
      name: "Akkusativ",                // or { ar, fr, en }
      task: { ar: "…", fr: "…", en: "…" },
      o: ["e", "en", "er"],             // options (shown as -e, -en, -er)
      q: [
        // [sentence, answer, explanation ar, explanation fr, explanation en]
        ["Ich gehe durch ___ Park.", "den", "…", "…", "…"]
      ]
    }
  ]
});
```

Level types:

- **Endings:** `o: [...]`. Options are shown with a dash (`-en`).
- **Words:** `o: [...]` with `word: 1`. Options are shown as they are, for example case names.
- **Right or wrong:** `o: ["R", "W"]` with `word: 1, tf: 1`.
- **Writing:** `w: 1`. The student types the answer. Several correct answers can be given as `"deshalb|deswegen|darum"`. Add a hint as the 6th item of each question. Umlauts can be typed as ae / oe / ue.
- **Own choices per question:** `word: 1`, and give each question its options as the 7th item (the 6th item, the hint, can be the infinitive). The options are shuffled automatically.

In a sentence, `___` marks the gap and `{…}` highlights a phrase. In review tips, wrap German words in `[[…]]` so they display correctly inside Arabic text.

2. Add one line to `index.html`, before `app.js`:

```html
<script src="lessons/praepositionen.js"></script>
```

3. Add the file to the `SHELL` list in `sw.js` and raise the cache name (`grammatik-v2`, …) so the lesson also works offline.

## Copyright

© 2026 Wissem Debech. All rights reserved.
