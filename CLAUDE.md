# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install       # install dependencies
npm run dev       # start dev server (http://localhost:5173/traininsgplan/)
npm run build     # production build → dist/
npm run preview   # preview production build
```

There are no tests or linter configured.

## Architecture

A **React + Vite app without routing or external state management**, in four
screens: `src/App.jsx` (the plan, styled inline with the `C` tokens) and the three
self-contained apps `src/RepsTab.jsx`, `src/MobilityTab.jsx` and `src/SkillsTab.jsx`
(styled with Tailwind). `src/index.css` holds only the Tailwind directives, the
document background and the app-shell rules for those three.

### Data model

Independent stores, all in `localStorage`. The first six are mirrored into one
Supabase row (table `trainingsplan`, columns `weeks`, `exercise_db`, `routines`,
`reps`, `mobility`, `skills`) keyed by `training_sync_key`; the last three stay on
the device. The `skills` column has to exist in Supabase (`jsonb`); Skills only
ever pushes its own column, so without it only that push fails.

`src/supabase.js` falls back to the real project URL and anon key, so every
local build — dev, preview, Playwright — talks to the live table. Block
`supabase.co` in browser tests, or each fresh browser creates a new row.

| Key | Purpose | Root shape |
|---|---|---|
| `training_v5` | Weekly plan (weeks array) | `Week[]` |
| `training_db_v1` | Exercise database | `{ mobiliteit: Part[], gym: Part[] }` |
| `training_routines_v1` | Saved routines and videos | `Routine[]` |
| `dailyreps:v1` | Reps tab state (its own 8-week program) | see `RepsTab.jsx` |
| `dailymobility:v1` | Mobility tab state (its own 8-week program) | see `MobilityTab.jsx` |
| `dailyskills:v1` | Skills tab state (10-week skill calisthenics schema) | see `SkillsTab.jsx` |
| `training_sync_key` | This device's Supabase row id | `string` (uuid) |
| `training_rest_v1` | Rest-timer defaults for `WorkoutMode` | `{ ... }` |
| `training_v5_backup` | Raw `training_v5` from before a sync or a repair | `{ at, reason, raw }` |

A `Week` contains a `days` map keyed by `DAYS` (`ma`…`zo`). Each day holds one
morning choice (`reps` | `mobility` | `ssmobility`), one evening choice
(`kracht` | `conditioning` | `rope` | `hardlopen` | `zwemmen` | `skills`), a done flag for
each and a note. Weeks are created lazily, one at a time and without an upper
bound, via `closeWeek`. Days saved by older versions still carry exercise lists,
routine links and a mood; those fields are kept in storage but never read.

When the sync pulls a newer `dailyreps:v1` / `dailymobility:v1` / `dailyskills:v1` while that app
is open, `writeAppState` in `App.jsx` fires the `APP_STATE_EVENT` window event
(exported from `RepsTab.jsx`); the open app re-reads its storage so its next
save does not write the old state back.

Reps and Mobility run 56 days (day 1 baseline, day 56 retest). After the retest
`currentDay` stays at 56 and `isFinished` shows an end screen instead of the
test form.

Skills runs 10 weeks of three sessions a week (`SESSIONS`: heavy, light, heavy),
done in that order on days you pick; each session opens with 10 minutes of
balance. Ticks are stored per session id (`s1`…`s3`); `migrate()` maps older
per-weekday ticks (ma/wo/vr) onto them. You move to the next week yourself; weeks 4, 6 and 8
show the sources' criteria first, weeks 6 and 10 need their test saved, and
"week herhalen" clears that week's ticks. `lastCompletedDate` is the latest day
anything was ticked.

A morning (`reps`, `mobility`) or evening (`skills`) choice that links to one of
those apps ticks itself off when that app reports `lastCompletedDate === today` —
only for today's weekday and only in the week that is still open.

### Design tokens

`src/tokens.js` is the single design system for all four screens: the warm
`NEUTRAL` scale (950 = background … 50 = headings), one `ACCENT` (+ `ACCENT_SOFT`,
`ON_ACCENT`), `DANGER`, the muted categorical colours `CAT` (body regions, day
focus, session kind), `RADIUS` and the font (Archivo, self-hosted via
`@fontsource-variable/archivo`, imported in `main.jsx`). `App.jsx` uses them as
`C`; `tailwind.config.js` imports the same file, so in the Tailwind apps
`neutral-*`, `accent`, `rounded-xl/2xl` and `font-sans` *are* these tokens. Never
add ad-hoc hex values: extend `tokens.js`.

Rules of the system: one accent, used for the primary action, the active tab and
"done"; everything else is neutral. No emoji as icons, no uppercase letter-spaced
labels (labels are small, sentence case, `font-semibold`, neutral-500), flat
cards (no shadows), radii 6/8/10.

### Key component hierarchy

The header with the tab bar (Plan · Reps · Mobiliteit · Skills · Meer) is the same
on every screen; the `Meer` sheet opens Routines, Geschiedenis and Database. The
three apps sit below it (their roots are `position: fixed` from `--app-header`, the
header height measured in `App`) and have no back button of their own.

```
ErrorBoundary         – in App.jsx, wrapped around <App/> in main.jsx
App                   – loads data, owns weeks[] and db state
├── DayCard           – collapsible day row; one morning and one evening choice
│   └── OptionPicker  – the row of choice buttons
├── WeekEval          – week note + tally of ticked-off items, triggers week close
├── RoutinesTab       – routines and videos
│   └── RoutineCard   – ExRow list, DbModal picker, ▶ Start
│       └── WorkoutMode – guided run-through: speech, rest timers, left/right
├── DatabaseTab       – editable exercise DB with drag-and-drop reordering
├── RepsTab / MobilityTab / SkillsTab
└── Sheet             – the shared bottom sheet (Meer, DbModal, SyncModal, …)
```

`RepsTab`, `MobilityTab` and `SkillsTab` are self-contained apps in their own files. Each fills
the screen below the shared header (`#reps-root` / `#mob-root` / `#skills-root` in `index.css`), is styled with
Tailwind instead of the inline `C` tokens, and persists through its own storage key
plus an `onPersist` callback that writes to Supabase.

### Deployment

`vite.config.js` sets `base: '/traininsgplan/'`, so all asset paths are prefixed
accordingly. The app is Dutch-language (`lang="nl"`). A push to `main` builds and
publishes to GitHub Pages (`.github/workflows/deploy.yml`), with the Supabase URL
and anon key coming from repository secrets at build time.

### Styling

The whole app is dark and uses only the tokens above. Buttons on the accent use
`ON_ACCENT` (dark) text. `src/index.css` carries the document background, font and
placeholder colour (via `theme()`), plus the app-shell rules for the three app roots.
Tailwind's preflight is off
(`tailwind.config.js`) because a global reset would silently restyle the inline
App; the resets those apps need are scoped to their own root with `:where()`.
That includes `border-style: solid` on every element — without it a `border`
class draws nothing — so never reset buttons with the `border` shorthand.
