# >_ typecraft

A typing trainer built specifically for developers. Practice real code snippets, track your weak keys, and improve through targeted repetition — not random words.

**Live demo:** [your-url-here]

---

## Why typecraft exists

Generic typing trainers like Monkeytype give you prose and random words. Developers type code — brackets, semicolons, arrow functions, template literals. Typecraft trains you on the actual characters and patterns you struggle with in real work.

---

## Features

### Core engine
- Character-by-character comparison with real-time highlighting (correct / incorrect / current)
- Linear typing enforcement — no cursor jumping or repositioning
- Paste and drag-drop blocked — no cheating
- Completion triggers on length, not perfection — matches how real typing tests work
- Input clamped to snippet length — can't type past the end

### Metrics
- **WPM** calculated on correct characters only — mashing wrong keys doesn't inflate your score
- **Accuracy** — final correctness percentage
- **Errors** — current mismatches at end position
- **Mistakes** — cumulative wrong keystrokes, never reduced by backspace

### Training system
- **Weak key tracking** — tracks error rate per character across your session
- **Practice Weak Areas** — generates a targeted snippet using your weakest characters
- **Replay Mistakes** — generates a snippet from every character you got wrong this session
- Both modes use deterministic template matching, no AI, no randomness

### Retention
- **Daily Challenge** — same snippet for the entire day, changes at midnight, updates without page reload
- **Streak system** — tracks consecutive days of practice, persisted in localStorage
- **Session history** — saves last 20 sessions (WPM, accuracy, mistakes)
- **WPM trend graph** — SVG line chart of your last 10 sessions, gold dot marks your best

### Snippet library
- 20 real JavaScript and React snippets
- 3 difficulty levels: easy, medium, hard
- 6 categories: functions, arrays, async, react, basics, strings
- Filter by difficulty and category independently

---

## Tech stack

- React 18
- Vite 5
- Tailwind CSS
- Vitest + Testing Library

No backend. No auth. No database. All state lives in localStorage — intentional choice for a client-side tool where data is personal and device-specific.

---

## Architecture decisions worth knowing

**Why `useRef` for `mistakeLogRef` instead of `useState`?**
Mistake logging happens on every keystroke. Using `useState` would trigger a re-render on every keypress. A ref gives us a mutable log with zero render cost.

**Why completion triggers on `typed.length === code.length` not full correctness?**
Real typing tests (Monkeytype, Typeracer) complete on length, not perfection. The user can have errors at the end — that's captured in accuracy and mistake count. Requiring correctness would make completion feel arbitrary when you've clearly finished the snippet.

**Why WPM uses correct characters only?**
Standard WPM formula is `(chars / 5) / minutes`. Using total chars (correct + wrong) rewards mashing keys. Using correct chars only means your WPM is an honest measure of useful output.

**Why localStorage instead of a backend?**
Streak, sessions, and progress data are personal to the user and device. A backend would add auth, a database, and deployment complexity for zero user benefit at this stage. If the product grows to support cross-device sync or leaderboards, a backend becomes justified.

**Why deterministic daily challenge with a hash function?**
The daily snippet needs to be the same for every user on the same day without a server. A djb2-style hash of `new Date().toDateString()` gives a stable, reproducible index into the snippet array. Same input always produces the same output.

---

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Auto-fix ESLint issues |
| `npm run test` | Run Vitest test suite |

---

## Project structure

```
src/
├── App.jsx                          # Root component, mode management
├── components/
│   ├── CodeDisplay.jsx              # Character highlighting, cursor tracking
│   ├── CompletionBanner.jsx         # Results on completion + streak
│   ├── ProgressPanel.jsx            # WPM trend graph + session history
│   ├── SnippetSelector.jsx          # Difficulty/category filters + daily button
│   ├── StatCard.jsx                 # Single metric with pop animation
│   ├── StatsRow.jsx                 # WPM / accuracy / errors / mistakes / time
│   ├── TypingInput.jsx              # Hidden textarea, linear typing enforced
│   └── WeakKeys.jsx                 # Character error rate bars
├── data/
│   └── snippets.js                  # 20 snippets with difficulty + category
├── hooks/
│   ├── useStreak.js                 # Daily streak, localStorage persistence
│   ├── useTypingSession.js          # Core engine: timer, tracking, completion
│   └── useWeakKeys.js               # Per-character error rate tracking
└── utils/
    ├── generateDailySnippet.js      # Deterministic date-seeded snippet picker
    ├── generateWeakPracticeSnippet.js # Template matcher for weak/mistake chars
    ├── sessions.js                  # localStorage session save/load with validation
    └── stats.js                     # Pure functions: WPM, accuracy, char comparison
```