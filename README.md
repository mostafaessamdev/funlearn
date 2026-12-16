# FunLearn — Learn Through Play

An Arabic-first (with English toggle) educational game for children aged 6–12, built with plain
HTML, CSS and JavaScript. No backend, no build step, no paid services.

Live: https://mostafaessamdev.github.io/funlearn/

## What is inside

- **6 worlds**: Maths, Science, Arabic, English, General knowledge, Logic.
- **10 levels per world** (60 levels), graded Beginner → Expert, **10 questions per level**.
- **600 questions** in `questions.js`, spread over ten question types: multiple choice, true/false,
  fill in the blank, matching, picture quiz, word puzzle, number ordering, memory game, drag-and-drop
  ordering and odd-one-out. Every question carries a short explanation that is shown after answering.
- **Game systems**: hearts (5, a wrong answer costs one, one heart comes back every 10 minutes),
  coins, stars (3 stars at 90%, 2 at 70%, 1 at 50%), XP, 9 achievements, a daily reward with a
  streak, a daily challenge, and unlockable characters bought with coins.
- **Hints**: remove two wrong answers, show a helpful fact, or reveal the first letter. Paid for with coins.
- **Progress is saved** in `localStorage` (name, avatar, character, unlocked levels, stars, coins,
  hearts, achievements, results, daily state, PIN, sound settings). Closing the browser resumes
  exactly where the child stopped.
- **Parent dashboard** behind a 4-digit PIN (default `1234`, changeable in Settings): levels
  completed, success rate, performance per subject, strengths, skills to improve, play count and
  overall progress.
- **Sound** is generated at runtime with the Web Audio API (no audio files) and is **off by default**.

## Files

```
index.html      markup and screen shells
style.css       all styling (responsive, RTL + LTR)
script.js       game engine: routing, questions, hearts, rewards, parent dashboard, sound
questions.js    the whole question bank (one JS object, easy to edit)
assets/         mascots and favicon (SVG)
```

## Editing or adding questions

Everything the game asks lives in `questions.js`, in one object:

```js
window.FUNLEARN_QUESTIONS = {
  math: [ /* 10 levels */ [ /* 10 questions */ { ... }, ... ], ... ],
  science: [...], arabic: [...], english: [...], gk: [...], logic: [...]
};
```

Each question has these fields:

| field | meaning |
| --- | --- |
| `t` | type: `mcq`, `tf`, `fill`, `match`, `picture`, `word`, `number`, `memory`, `drag` or `odd` |
| `ar` / `en` | the question in Arabic and English |
| `o` / `ai` | options list and the index of the correct one (choice types) |
| `answers` | accepted answers (fill in the blank) |
| `pairs` | `[[left, right], ...]` (matching) |
| `letters` / `word` | shuffled letters and the answer (word puzzle) |
| `nums` / `dir` | numbers to order and `asc`/`desc` (number puzzle) |
| `items` | items in the correct order (drag and drop) |
| `em` | the emoji set for the memory game |
| `ea` / `ee` | the explanation shown after answering, Arabic and English |

Add a question by copying a line of the same type and changing the text, options and answer.
Add a level by adding a tenth-item array to the level list; keep 10 questions per level so the
progress and stars maths stays exact.

## Run locally

Open `index.html` directly, or serve the folder:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000 .

## Deploying to GitHub Pages

The site is plain static files: push the folder to a repository and enable Pages for the `main`
branch root. No build step is needed on the server.
