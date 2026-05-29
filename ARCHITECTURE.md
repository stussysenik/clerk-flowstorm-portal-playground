# Architecture Guide: 3D Flow-State Project

> **The Lisp Machine experience for modern GPU-accelerated web development**

## Overview

This document describes the architecture of the **3D Flow-State** project, which integrates:

- **ClojureScript** with **shadow-cljs** for modern functional programming
- **UIx** as a React wrapper for seamless React integration
- **React Three Fiber & Three.js** for GPU-accelerated 3D rendering
- **FlowStorm** for time-travel debugging
- **Portal** for live data inspection
- **Clerk** for moldable notebooks
- **WebGPU** for next-generation GPU compute
- **WASM** (ADA/Fortran) for high-performance numerical code
- **Electric Clojure** for full-stack reactive development

## Project Structure

```
clerk-flowstorm-portal-playground/
├── shadow-cljs.edn                 # Build configuration
├── deps.edn                       # Clojure dependencies
├── package.json                    # npm/JavaScript dependencies
├── README.md                       # Main documentation
├── ARCHITECTURE.md                 # This file
│
├── resources/
│   └── public/
│       └── index.html              # Entry HTML with styling
│
├── src/
│   ├── cljs/
│   │   └── clerk_flowstorm_portal_playground/
│   │       ├── core.cljs           # Main entry point
│   │       ├── dev.cljs            # Dev tools initialization
│   │       ├── scene.cljs          # 3D scene with R3F
│   │       ├── physics.cljs        # Pure Clojure physics
│   │       ├── wasm.cljs           # WASM (ADA/Fortran) integration
│   │       ├── webgpu.cljs          # WebGPU rendering & compute
│   │       └── electric.cljs       # Electric Clojure integration
│   │
│   └── notebook/
│       └── physics_notebook.clj    # Clerk notebook
│
└── wasm/
    └── examples/
        ├── ada_physics.adb          # ADA physics code
        ├── fortran_physics.f90       # Fortran physics code
        └── physics_compute.wgsl      # WebGPU compute shader
```

## Core Components

### 1. Physics System (`physics.cljs`)

The heart of the simulation is a **pure Clojure** physics engine:

```clojure
;; Immutable state
{:position {:x 0 :y 0 :z 0}
 :velocity {:x 0.01 :y 0.02 :z 0}
 :acceleration {:x 0 :y -0.001 :z 0}
 :rotation {:x 0 :y 0 :z 0}
 :angular-velocity {:x 0.005 :y 0.01 :z 0}
 :mass 1.0
 :restitution 0.8
 :uuid "..."
 :metalness 0.6
 :roughness 0.3}

;; Pure, traceable functions
defn update-physics [state dt]
  (-> state
      (calculate-gravity dt)
      (calculate-friction dt 0.1)
      (update-rotation dt)
      (update-position dt)
      (apply-constraints bounds))
```

**Why Pure Functions?**
- Fully traceable by FlowStorm
- Easy to test and reason about
- Works seamlessly with React's rendering loop

### 2. 3D Scene (`scene.cljs`)

Uses **React Three Fiber** (R3F) for declarative 3D rendering:

```clojure
;; Physics-Bound Cube component
defui PhysicsBoundCube [{:keys [state on-click]}]
  ($ {:on-click (fn [e]
                  (e.stopPropagation)
                  (portal/tap> @state))}
    <mesh ref={mesh-ref}>
      <boxGeometry args=[#js [1 1 1]] />
      <meshStandardMaterial metalness={0.6} />
    </mesh>)

;; Main scene with animation loop
defui Scene []
  (useFrame
    (fn [state delta]
      (swap! physics-state physics/update-physics delta)))
```

**Tap-to-Portal**: Clicking objects sends their state to Portal for inspection.

### 3. Development Tools (`dev.cljs`)

Initializes the **God Mode Workflow**:

```clojure
;; FlowStorm: Time-travel debugger
(defn init-flowstorm! []
  (fs/->runtime
   {:enable? true
    :trace? true
    :trace-ns-patterns ["clerk-flowstorm-portal-playground.*"]}))

;; Portal: Data inspector
(defn init-portal! []
  (runtime/start!)
  (runtime/open {:app-name "3D Flow-State" :theme :dark}))
```

## Advanced Integrations

### WebGPU (`webgpu.cljs`)

Provides GPU-accelerated rendering and compute:

```clojure
;; Create a compute pipeline
defn create-physics-compute-pipeline [device]
  (let [compute-shader "..."]
    (.createComputePipeline device
      {:layout "auto"
       :compute {:shader shader-module :entryPoint "main"}}))

;; Dispatch compute
(gobj/call compute-pass "dispatchWorkgroups" 16 1 1)
```

**Benefits:**
- Run physics on thousands of particles in parallel
- Access modern GPU features
- More efficient than CPU-based physics

### WASM Integration (`wasm.cljs`)

Load and run ADA/Fortran code compiled to WASM:

```clojure
;; Load ADA or Fortran WASM module
defn load-ada-physics []
  (js/WebAssembly.instantiateStreaming
    (js/fetch "/wasm/ada_physics.wasm")
    import-object)

;; Create FFI wrapper
defn create-ada-physics-wrapper [module]
  {:init (fn [] (gobj/call exports "init_physics_state"))
   :update (fn [ptr dt] (gobj/call exports "update_physics" ptr dt))}
```

**Use Cases:**
- High-performance numerical code
- Legacy scientific code (ADA/Fortran)
- Reuse existing physics engines

### Electric Clojure (`electric.cljs`)

Full-stack reactive development:

```clojure
;; Create Electric client
defn create-electric-client []
  (let [socket (js/WebSocket. "ws://localhost:8080/electric")]
    {:socket socket
     :send (fn [type data] (.send socket (pr-str {:type type :data data})))})

;; Sync state across clients
defn sync-physics-state [client state-atom]
  (add-watch state-atom :sync-send
    (fn [k a o n] (client :send :physics-state n)))
```

**Features:**
- Real-time collaboration
- State synchronization
- Distributed GPU compute
- Server-side WASM execution

## Data Flow

### The God Mode Workflow

```
┌─────────────────────────────────────────────────────────────┐
│                        DEVELOPMENT LOOP                          │
├─────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐   │
│  │  FlowStorm  │    │   Portal    │    │    Clerk    │   │
│  │ (Time Travel)│    │ (X-Ray)     │    │ (Notebook)  │   │
│  └──────┬──────┘    └──────┬──────┘    └──────┬──────┘   │
│         │                 │                 │            │
│         │  Trace Execution │                 │            │
│         │  of Physics      │                 │            │
│         └─────────┬─────────┘                 │            │
│                   │                           │            │
│                   ▼                           ▼            │
│          ┌─────────────────┐        ┌─────────────────┐    │
│          │  Physics State   │◄───────│  Visualization    │    │
│          │  (Pure Functions)│        │  (SVG/Charts)    │    │
│          └─────────┬────────┘        └─────────────────┘    │
│                    │                                  │
│                    ▼                                  ▼
│          ┌─────────────────┐     ┌─────────────────┐    │
│          │   React Scene    │────►│   Browser Canvas │    │
│          │   (R3F/Three.js) │     │   (WebGL/WebGPU)│    │
│          └─────────────────┘     └─────────────────┘    │
│                    ▲                                  │
│                    │                                  │
│          ┌─────────┴─────────┐                     │
│          │  Click to Tap>    │                     │
│          │  Portal          │◄────────────────────┘
│          └──────────────────┘                          │
│                                                    │
│  ┌─────────────────────────────────────────────┐  │
│  │              LIVE UPDATES                     │  │
│  │  - Code changes hot-reload                   │  │
│  │  - Physics parameters tweak in Clerk        │  │
│  │  - FlowStorm traces update in real-time     │  │
│  │  - Portal shows live data                    │  │
│  └─────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Execution Flow

1. **Frame Render** → `useFrame` calls physics update
2. **Physics Update** → Pure Clojure functions execute
3. **FlowStorm Trace** → Every function call recorded
4. **State Update** → React re-renders scene
5. **Portal Tap** → Click sends data to Portal
6. **Clerk Update** → Notebook visualizes physics

## Performance Architecture

### CPU Path (Pure Clojure)
```
Frame (60fps)
  │
  ▼
update-physics (dt)
  │
  ├── calculate-gravity
  │     ▼
  │     Update velocity y += gravity * dt
  │
  ├── calculate-friction
  │     ▼
  │     velocity *= (1 - friction * dt)
  │
  ├── update-rotation
  │     ▼
  │     rotation += angular-velocity
  │
  └── update-position
        ▼
        position += velocity
```

**Performance:** ~10,000 particles on modern CPU

### GPU Path (WebGPU)
```
Frame (60fps)
  │
  ▼
WebGPU Compute Dispatch
  │
  ▼
  @compute @workgroup_size(64)
  fn main(global_id: vec3<u32>) {
    particle = particles[global_id.x];
    particle.velocity += particle.acceleration * dt;
    particle.position += particle.velocity * dt;
    particles[global_id.x] = particle;
  }
```

**Performance:** ~1,000,000 particles on modern GPU

### WASM Path (ADA/Fortran)
```
Frame (60fps)
  │
  ▼
WASM Function Call
  │
  ▼
procedure Update_Physics (State_Ptr : Integer; Delta_Time : Float_64)
  State.Velocity_Y := State.Velocity_Y + State.Acceleration_Y * Delta_Time
  State.Position_Y := State.Position_Y + State.Velocity_Y * Delta_Time
end Update_Physics
```

**Performance:** ~100,000 particles (approaching native speed)

## Integration Patterns

### Pattern 1: Hybrid CPU/GPU Physics

```clojure
;; Use CPU for few objects, GPU for many
(defn update-scene [dt]
  (if (< (count particles) 1000)
    ;; CPU path for small number of particles
    (run! #(swap! % physics/update-physics dt) particle-atoms)
    
    ;; GPU path for large number of particles
    (do
      (write-particle-data gpu-buffer particles 0)
      (dispatch-compute gpu-pipeline workgroups)
      (read-particle-data gpu-buffer particles))))
```

### Pattern 2: WASM for Heavy Computation

```clojure
;; Use WASM for expensive calculations
(defn update-complex-physics [state dt]
  (let [wasm-result (wasm/run-physics-canons state dt)]
    (merge state wasm-result)))
```

### Pattern 3: Electric Clojure Collaboration

```clojure
;; Sync physics across multiple clients
(defn init-collaborative-physics []
  (let [local-state (atom initial-state)
        sync (electric/sync-physics-state client local-state)]
    
    ;; Local physics
    (add-watch local-state :physics
      (fn [k a o n] (swap! n physics/update-physics dt)))
    
    ;; Remote physics from other clients
    (electric/on client :remote-physics
      (fn [data] (reset! local-state (:state data))))))
```

### Pattern 4: Portal Data Navigation

```clojure
;; Tap any data to Portal for inspection
(portal/tap> {:type :physics-state
              :state @physics-state
              :frame frame-number
              :timestamp (js/Date.now)})

;; Filter in Portal UI:
;; (filter #(> (:metalness %) 0.5) objects)
;; (sort-by :position :y objects)
;; (group-by :type objects)
```

## File Reference

| File | Purpose | Key Functions |
|------|---------|----------------|
| `core.cljs` | Entry point | `main` |
| `dev.cljs` | Dev tools | `init-flowstorm!`, `init-portal!` |
| `scene.cljs` | 3D rendering | `Scene`, `PhysicsBoundCube` |
| `physics.cljs` | Physics engine | `update-physics`, `initial-state` |
| `wasm.cljs` | WASM integration | `load-ada-physics`, `create-ada-physics-wrapper` |
| `webgpu.cljs` | GPU acceleration | `create-gpu-physics-engine`, `create-webgpu-renderer` |
| `electric.cljs` | Full-stack | `create-electric-client`, `sync-physics-state` |
| `physics_notebook.clj` | Clerk notebook | Physics visualization |

## Technology Stack Comparison

| Feature | ClojureScript | WebGPU | WASM (ADA/Fortran) | Electric |
|---------|---------------|--------|-------------------|----------|
| Type Safety | Runtime | Compile-time | Compile-time | Runtime |
| Performance | Good | Excellent | Excellent | Good |
| Debugging | FlowStorm | Browser DevTools | Limited | FlowStorm |
| Parallelism | Single-thread | Massive | Single-thread | Multi-client |
| Interop | Easy | Moderate | Moderate | Easy |
| Hot Reload | Yes | No | No | Yes |

## Future Extensions

### 1. Distributed Physics
- Use Electric Clojure for multi-client physics sync
- Partition world across clients
- Use WebRTC for peer-to-peer communication

### 2. Advanced Rendering
- Add ray marching shaders
- Implement path tracing
- Use WebGPU for compute shaders

### 3. WASM Module Caching
- Cache compiled WASM modules
- Share between clients
- Lazy loading

### 4. AI Integration
- Use Clerk for AI-assisted development
- Auto-generate physics code
- Visualize AI training

### 5. Mobile Support
- Add touch controls
- Optimize for mobile GPUs
- Progressive enhancement

## Best Practices

### 1. Keep Physics Pure
```clojure
;; GOOD: Pure function
defn calculate-gravity [state dt]
  (update state :velocity #(merge-with + % {:y -0.0098})))

;; BAD: Mutating external state
defn calculate-gravity [dt]
  (swap! global-state update :velocity #(merge-with + % {:y -0.0098})))
```

### 2. Use Portal for Complex Data
```clojure
;; Instead of console.log
(println "State:" @state)

;; Use Portal
(portal/tap> @state)
```

### 3. Trace Hot Paths
```clojure
;; Mark functions for FlowStorm tracing
(fs/trace! 'physics/update-physics)
(fs/trace! 'scene/render-frame)
```

### 4. Optimize React Renders
```clojure
;; Use React.memo for expensive components
(defui ExpensiveComponent []
  ($ (react/memo (fn [props] ...))))
```

### 5. Batch Updates
```clojure
;; Instead of individual updates
doseq [particle particles]
  (swap! particle update-physics dt)

;; Batch updates
(swap! all-particles (fn [all] (mapv #(physics/update-physics % dt) all)))
```

## Troubleshooting

### WebGPU Not Supported
```clojure
(when (webgpu/check-webgpu-support)
  (create-webgpu-renderer canvas))
```

### WASM Loading Failed
```clojure
(.catch wasm-promise
  (fn [err] (js/console.error "WASM load failed:" err)))
```

### FlowStorm Not Tracing
```clojure
;; Ensure preload in shadow-cljs.edn
:preloads [flow-storm.debug.preload]

;; Check namespace patterns
:trace-ns-patterns ["my-app.*"]
```

### Portal Not Opening
```clojure
(runtime/start!)
(runtime/open {:app-name "My App"})
```

## Summary

This architecture provides:

1. **Lisp Machine Experience**: Live coding with instant feedback
2. **Modern 3D**: React Three Fiber + Three.js + WebGPU
3. **Superpowers**: FlowStorm + Portal + Clerk
4. **Extensibility**: WASM + Electric Clojure + WebGPU
5. **Performance**: From 10 to 1,000,000 particles

The result is a development environment that feels like **sculpting a live system** rather than debugging a black box.

---

**Welcome to the future of 3D development.**
