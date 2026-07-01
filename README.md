# TaskFlow

A tiny task manager built with **React 18** and **Vite** — used as the test bed for
a 1-hour debugging & technical assessment.

The app lets you search, add, complete, delete, and inline-edit tasks
(double-click a task title to edit it). A simulated backend (`src/api.js`)
mimics real-world network latency.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser.

### Available scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build locally |

## Project structure

```
index.html              # App entry HTML
vite.config.js          # Vite + React plugin config
src/
  main.jsx              # React root
  App.jsx               # Top-level state and composition
  api.js                # Simulated backend (randomized latency, in-memory data)
  styles.css            # App styles
  components/
    SearchBar.jsx       # Search input
    AddTaskForm.jsx     # Add-task form
    StatsBar.jsx        # Total / completed counts
    TaskList.jsx        # Renders the task list
    TaskItem.jsx        # Single task row (toggle, delete, inline edit)
    Toast.jsx           # Transient notification
```

## Tech stack

- [React 18](https://react.dev/)
- [Vite 5](https://vitejs.dev/)

## The assessment

This repository is a debugging exercise: the app contains **5 real, reproducible
bugs** to find and fix, followed by **1 short feature** to implement. Full
instructions, pacing, and hints are in [`INSTRUCTIONS.md`](./INSTRUCTIONS.md).

> Note: the simulated latency in `src/api.js` is intentional — it's part of the
> exercise, not a bug to "fix."
