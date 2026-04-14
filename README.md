# Liam's Training App

Liam's Optimized Program — a fully-designed, functional workout app built from the original Excel program.

## Running the app

From the project root:

```bash
cd liam-workout
npm install        # only needed once
npm run dev        # http://localhost:5173
```

To build for production:

```bash
npm run build      # outputs to liam-workout/dist
npm run preview    # serves the built app
```

## Features

**Today screen** — Live dashboard for the current day's workout, weekly split at a glance, streak and volume stats, recent sessions.

**Workout screen** — Live set tracking with weight + reps, per-set completion checkboxes, auto-start rest timer with countdown beeps and haptic feedback, previous performance hints, PR badges, workout-in-progress resume support.

**Rest timer** — Floating bottom overlay with circular progress, ±15s adjustment, audible countdown at 3-2-1, vibration on complete.

**Program screen** — Full weekly split, equipment list, looksmaxxing priority muscles, 7-step progressive overload protocol, deload schedule, cardio progression by week, and nutrition cheat sheet.

**Progress screen** — Overview stats, weekly consistency bar chart, training volume line chart, bodyweight tracker with trend, per-exercise progression charts, and full workout history.

**Finish celebration** — Confetti particles, workout stats recap, "how did it feel" rating, total volume.

**Settings** — Weight unit toggle (lbs/kg), rest timer preferences (auto-start, countdown beeps, vibration), JSON export/import backup, and clear-all-data.

## Tech stack

- Vite + React 19 + TypeScript
- Tailwind CSS (dark-first design system)
- Framer Motion (animations + layout transitions)
- Recharts (volume + bodyweight + consistency charts)
- Lucide React (icons)
- localStorage persistence

## Data model

All data is stored locally on your device in `localStorage` under the `liam-workout:*` keys. Use **Settings → Export backup** to download a JSON snapshot. Nothing is ever sent to a server.

## Layout

```
liam-workout/
├── src/
│   ├── App.tsx                  # Root + tab navigation
│   ├── main.tsx
│   ├── index.css                # Tailwind + design tokens
│   ├── data/
│   │   └── program.ts           # All 7 days, exercises, progression rules, nutrition
│   ├── lib/
│   │   ├── storage.ts           # localStorage layer
│   │   ├── sound.ts             # Web Audio rest-timer tones
│   │   └── utils.ts             # Formatting, haptics, rep parsing
│   ├── components/
│   │   ├── ExerciseCard.tsx     # Per-exercise set tracker
│   │   ├── RestTimer.tsx        # Floating rest timer
│   │   └── FinishCelebration.tsx
│   └── screens/
│       ├── Today.tsx            # Dashboard
│       ├── Workout.tsx          # Live session
│       ├── Program.tsx          # The full program reference
│       ├── Progress.tsx         # Charts + history
│       └── Settings.tsx
└── public/
    ├── favicon.svg
    └── manifest.webmanifest     # PWA — installable on mobile
```
