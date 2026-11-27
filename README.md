# Clerk + FlowStorm + Portal Playground

A spinning cube whose physics you can trace, inspect, and rewrite while it moves.

**Reviewed 2026-11-27** · 2026-05-29 → 2026-05-29 · 1 commit

- **What it is** — A ClojureScript + React Three Fiber scene wired to three live-inspection tools.
- **Focus** — Make the debugger part of the app instead of a window you open when stuck.
- **Learning outcome** — Trace a frame's arithmetic, tap a mesh into a data inspector, and hot-swap gravity from a notebook.
- **Innovation** — Physics lives in a pure namespace, so FlowStorm can replay every intermediate value while the scene keeps running.
- **Build** — one-day build, 1 commit

## Screenshots / evidence

No captured visual surface — the scene needs a live shadow-cljs watcher and a browser; no frame was recorded.

## Run

```bash
npm install
npx shadow-cljs watch app
npx shadow-cljs server
clj -M -m nextjournal.clerk/serve
```

## Details

- `physics.cljs` owns gravity, friction, and bounds; no Three.js calls inside it.
- Clicking a 3D object taps `{:position :velocity :uuid :metalness :roughness}` into Portal.
