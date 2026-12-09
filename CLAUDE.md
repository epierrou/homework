# CLAUDE.md

Glosträning – a static vocabulary practice site (index.html, app.js, style.css).
Two children use it: Olivia (English) and Astrid (Spanish). The start page lets you pick a child.
`data/words.js` holds `KIDS` and the weekly word lists (`WEEKS`, newest first).
Each week has `kid` (olivia/astrid) and `lang` ("en" or "es"); the foreign word is stored
under that language code (`en:` or `es:`).

## Git
- Commit as the repo owner, not as Claude:
  `git config user.name "Erik Pierrou"`
  `git config user.email "126284944+epierrou@users.noreply.github.com"`
- `main` is the main branch and is what GitHub Pages publishes.

## Adding a week
When given a screenshot of the week's words ("glosor"), add a new block at the top
of `WEEKS` in `data/words.js`: id `<kid>-YYYY-vNN` (Olivia's older weeks use `YYYY-vNN`), `kid`, `lang`, title, due date of the test, the
teacher's note, and every word with `sv`, `en` and two short, simple example
sentences (kid level, in the week's language) with the exact word/phrase in [brackets].
If it is unclear which child the words are for, ask.
Check that all exercises load without errors before committing.
