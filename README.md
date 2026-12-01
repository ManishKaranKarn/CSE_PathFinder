# CSE PathFinder

A client-side career discovery and 8-semester roadmap app for B.Tech Computer Science & Engineering students, including Year 1 students starting from zero.

It is an interest and starting-point self-assessment for exploration. It is **not** a psychometric test and makes **no** placement, admission or salary guarantees.

## Run locally

Open `index.html` in any modern browser. There is no build step, backend, login or paid API.

## Deploy

**GitHub Pages:** push these files to a repository, then Settings > Pages > deploy from the `main` branch, root folder.

**Vercel:** import the repository, set Framework Preset to *Other*, leave the build command empty and the output directory as the project root.

## What is inside

| File | Purpose |
|---|---|
| `index.html` | Page shell: sidebar and main pane |
| `styles.css` | Editorial look: paper `#F6F4EF`, hairline `#DEDAD0`, ink `#181817`, muted `#575652`, one pine accent `#1E4D3B` with tint `#EAF2EE` |
| `data.js` | All content: 6 fields, 18 sub-fields, three tests, roadmap tasks, after-B.Tech guidance |
| `app.js` | Rendering, test engine, scoring, roadmap, report, storage |

## Features

- **Discover:** three independent tests (interest and work style, starting point, career scenarios). Pause, resume, retake one without wiping the others, or run all three in sequence. Test 2 never lowers a field suggestion; it only sets the roadmap baseline. Test 3 asks sub-field follow-ups only when a field leads, and says plainly when more exploration is needed.
- **Fields and reality:** overview, daily work, 18 sub-fields, learning order with a starter project blueprint, a two-field comparator and B.Tech subject links.
- **Roadmap:** 8 semesters shaped by field, sub-field, current semester, baseline and pace (Light, Balanced, Intensive). Task IDs are stable (for example `s3.dsa2`, `s5.f.ai`), so changing filters never corrupts checked items.
- **After B.Tech:** placements, GATE/M.Tech/research/PSUs, MS abroad, startups and freelancing.
- **Report:** snapshot, 30-60-90 day plan, print or save as PDF, JSON export, reset with confirmation.

## Data and privacy

Everything is stored in your browser under the `localStorage` key `cse-pathfinder-v1`. Nothing is sent anywhere.

## Editing content

Change text, questions and tasks in `data.js`. Keep task keys unchanged once students have progress saved, because they form the stored task IDs.
