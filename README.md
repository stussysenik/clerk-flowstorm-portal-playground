# 3D Flow-State: Clerk + FlowStorm + Portal + React Three Fiber

> **The Lisp Machine experience brought to the modern GPU-accelerated web.**

This project demonstrates a revolutionary development workflow where your development environment *is* the application. You aren't just writing code; you are sculpting a live system.

## The Stack

| Tool | Purpose | Superpower |
|------|---------|------------|
| [shadow-cljs](https://shadow-cljs.org/) | Build tool | Fast ClojureScript compilation with hot reload |
| [UIx](https://github.com/ap pleural/uix) | React wrapper | Modern React integration for CLJS |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber) | 3D Engine | Declarative Three.js |
| [Three.js](https://threejs.org/) | WebGL Library | GPU-accelerated 3D |
| [FlowStorm](https://github.com/Bannerets/flow-storm-debugger) | Visual Debugger | Time-travel debugging |
| [Portal](https://github.com/djblue/portal) | Data Inspector | X-Ray vision for your data |
| [Clerk](https://github.com/nextjournal/clerk) | Notebooks | Moldable live documentation |

## Project Structure

```
clerk-flowstorm-portal-playground/
├── shadow-cljs.edn          # Build configuration
├── deps.edn                # Dependencies
├── src/
│   ├── cljs/               # ClojureScript source
│   │   └── clerk_flowstorm_portal_playground/
│   │       ├── core.cljs   # Main entry point
│   │       ├── dev.cljs    # Dev tools initialization
│   │       ├── scene.cljs  # 3D scene with R3F
│   │       └── physics.cljs # Pure physics calculations
│   └── notebook/           # Clerk notebooks
│       └── physics_notebook.clj
├── resources/
│   └── public/             # Static assets
├── package.json            # npm dependencies
└── README.md
```

## Quick Start

### 1. Install Dependencies

```bash
# Install npm packages (for React Three Fiber)
npm install

# Or with yarn
yarn install
```

### 2. Start the Development Server

```bash
# Start shadow-cljs watcher
npx shadow-cljs watch app

# In another terminal, start the dev HTTP server
npx shadow-cljs server
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

### 3. Open the Tools

- **FlowStorm**: Open [http://localhost:8080/flow-storm.html](http://localhost:8080/flow-storm.html)
- **Portal**: Automatically opens on startup
- **Clerk**: Run `clj -M -m nextjournal.clerk/serve` and open the notebook

## The God Mode Workflow

### A. Trace Physics Calculations in FlowStorm

```clojure
;; In FlowStorm UI:
1. Click "Start Tracing"
2. Filter by namespace: clerk-flowstorm-portal-playground.physics
3. Watch the update-physics function execute each frame
4. See every intermediate state as the cube moves
5. Rewind to see the exact moment a calculation changed
```

**Pro Tip**: The `update-physics` function in `physics.cljs` is the heart of the simulation. FlowStorm lets you:
- See every function call in the trace
- Inspect the exact arguments and return values
- Rewind to any point in time
- Understand the complete execution flow

### B. Inspect the Scene Graph in Portal

```clojure
;; Click on the 3D cube in the browser
;; This sends its state to Portal automatically

;; You can also manually send data:
(portal/tap> @physics-state)

;; Query the data in Portal:
;; - Filter objects by metalness > 0.5
;; - Sort by position coordinates
;; - Navigate the nested data structure
```

**Tap-to-Portal System**: Clicking any 3D object sends its `{:position :velocity :uuid :metalness :roughness}` to Portal for inspection.

### C. Live-Edit with Clerk

```bash
# Start Clerk server
clj -M -m nextjournal.clerk/serve
```

Open the `physics_notebook.clj` and:
1. Modify physics parameters (gravity, friction, initial velocity)
2. See the simulation update in real-time
3. The changes can be hot-swapped into the live 3D scene

## Development Style Transformation

### From "Blind Coding" to "Data Navigation"

**Before (Traditional JS):**
```javascript
// State trapped in black box
const state = useRef({ position: { x: 0, y: 0, z: 0 } });
// Can only see state via console.log snapshots
```

**After (Portal):**
```clojure
;; Entire state is inspectable
(portal/tap> @state)

;; Filter objects with metalness > 0.5
(filter #(> (:metalness %) 0.5) objects)

;; Sort by Y position
(sort-by :position :y objects)
```

### From "Debugging" to "Forensics"

**Before (Traditional Debugging):**
```javascript
// Set breakpoints, step through code
// Bug might have happened before you hit the breakpoint
debugger; // Too late!
```

**After (FlowStorm):**
```clojure
;; Turn on tracing, let the scene run
;; Then inspect the complete execution history

;; See every function call that led to NaN
;; Rewind to the exact frame where it happened
;; No breakpoints needed - the entire history is recorded
```

### From "Hardcoded Constants" to "Moldable Tools"

**Before (Stale Documentation):**
```markdown
# Physics Parameters
- gravity: -9.8 m/s²
- friction: 0.1
---
*Last updated: who knows when*
```

**After (Clerk Notebooks):**
```clojure
;; Live, executable documentation
(def ^:dynamic *gravity* -0.0098)
(def ^:dynamic *friction* 0.1)

;; Change values, see results immediately
;; The documentation IS the code
```

## Advanced: Adding WASM (ADA/Fortran) + WebGPU

The project is architected to support WebGPU and WASM integration.

### WebGPU Integration

```clojure
;; In scene.cljs - use WebGPU for rendering instead of WebGL
(ns my-scene
  (:require ["@webgpu/types" :as wgpu]))

;; WebGPU provides:
;; - Compute shaders for physics on GPU
;; - More efficient rendering
;; - Access to modern GPU features
```

### WASM (ADA/Fortran) Integration

```clojure
;; Compile ADA/Fortran to WASM and call from ClojureScript
;; 
;; 1. Compile your ADA code:
;;    main.adb -> main.wasm (using GNAT or Alire)
;;
;; 2. Load in ClojureScript:
(ns wasm-integration
  (:require ["@wasmer/wasi" :as wasi]))

;; 3. Instantiate and call:
(def wasm-module (js/WebAssembly.instantiateStreaming ...))
```

### Electric Clojure Integration

For full-stack reactive development:

```clojure
;; Electric Clojure provides:
;; - Full-stack reactive state
;; - Client-server communication
;; - Hot code reloading across the stack

;; Add to deps.edn:
{:deps {hyperfoke/electric-clojure-jvm-pipe {:mvn/version "1.0.0"}}}
```

## Architecture Decisions

### Why ClojureScript?

1. **Immutable Data**: Natural fit for functional 3D state
2. **FlowStorm Support**: First-class tracing of pure functions
3. **Portal Integration**: Seamless data inspection
4. **Clerk Support**: Live notebooks with code
5. **React Integration**: UIx provides modern React interop

### Why This Stack Together?

| Tool | Solves | Replaces |
|------|--------|----------|
| FlowStorm | Time-travel debugging | console.log + breakpoints |
| Portal | Live data inspection | Chrome DevTools |
| Clerk | Living documentation | Static README files |
| React Three Fiber | Declarative 3D | Imperative Three.js code |
| UIx | Modern React | Reagent, Rum, etc. |

## Performance Tips

1. **Use `:preloads` in shadow-cljs** for FlowStorm to minimize overhead
2. **Profile with Portal** to identify bottlenecks
3. **Use React.memo** for expensive 3D components
4. **Batch physics updates** to reduce React re-renders
5. **Use WebGLRenderer** for most cases, WebGPU for complex scenes

## Troubleshooting

### FlowStorm Not Tracing?

```clojure
;; Ensure you have the preload in shadow-cljs.edn
:preloads [flow-storm.debug.preload]

;; Check the namespace patterns
{:trace-ns-patterns ["my-app.*"]}
```

### Portal Not Opening?

```clojure
;; Make sure you call:
(runtime/start!)
(runtime/open {...})
```

### Clerk Notebook Not Updating?

```bash
# Restart Clerk server
clj -M -m nextjournal.clerk/serve
```

## License

MIT - Do what you want, just attribute where appropriate.

---

**The future of 3D development is here. Welcome to the Lisp Machine, 2026 edition.**
