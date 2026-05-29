^:kindly/hide-code
(ns physics-notebook
  "Clerk notebook demonstrating the physics calculations used in the 3D scene"
  (:require [nextjournal.clerk :as clerk]
            [nextjournal.clerk.viewer :as v]))

;; =============================================================================
;; CLERK NOTEBOOK - The Moldable Lab Notebook
;; =============================================================================

;; This notebook explains and visualizes the physics function used in the 3D scene.
;; You can live-edit these values and see the results update in real-time.

;; ---
;; # 📘 Physics Simulation Notebook
;; 
;; *Exploring the math behind the Physics-Bound Cube*

;; ---
;; ## Setup

;; First, let's define the same physics functions from our 3D scene

(defn initial-state []
  {:position {:x 0 :y 0 :z 0}
   :velocity {:x 0.01 :y 0.02 :z 0}
   :acceleration {:x 0 :y -0.001 :z 0}
   :rotation {:x 0 :y 0 :z 0}
   :angular-velocity {:x 0.005 :y 0.01 :z 0}
   :mass 1.0
   :restitution 0.8})

(defn calculate-gravity [state dt]
  (let [gravity {:x 0 :y -0.0098 :z 0}]
    (update state :velocity #(merge-with + % gravity))))

(defn update-position [state dt]
  (update state :position #(merge-with + % (:velocity state))))

(defn apply-constraints [state bounds]
  (let [{:keys [min-x max-x min-y max-y min-z max-z]} bounds
        {:keys [position velocity]} state]
    (cond-> state
      (or (> (:x position) max-x) (< (:x position) min-x))
      (-> (update-in [:position :x] #(cond-> % (> % max-x) max-x (< % min-x) min-x))
          (update-in [:velocity :x] * -0.8))
      
      (or (> (:y position) max-y) (< (:y position) min-y))
      (-> (update-in [:position :y] #(cond-> % (> % max-y) max-y (< % min-y) min-y))
          (update-in [:velocity :y] * -0.8))
      
      (or (> (:z position) max-z) (< (:z position) min-z))
      (-> (update-in [:position :z] #(cond-> % (> % max-z) max-z (< % min-z) min-z))
          (update-in [:velocity :z] * -0.8)))))

(defn update-physics [state dt]
  (-> state
      (calculate-gravity dt)
      (update-position dt)
      (apply-constraints {:min-x -5 :max-x 5 :min-y -5 :max-y 5 :min-z -5 :max-z 5})))

;; ---
;; ## Physics State Over Time

;; Let's simulate 100 frames and see how the position evolves:

^{:nextjournal.clerk/width :full}
(clerk/with-viewer
  {:render-fn '(fn [state]
                  (v/html
                    [:div.style/position-relative
                     {:style {:height "400px" :border "1px solid #ccc"}}
                     [:svg {:width "100%" :height "100%" :viewBox "-5 -5 10 10"}
                      ;; X axis
                      [:line {:x1 -5 :y1 0 :x2 5 :y2 0 :stroke "#f00" :stroke-width 0.05}]
                      [:text {:x 5 :y -0.3 :font-size 0.3 :fill "#f00"} "X"]
                      ;; Y axis
                      [:line {:x1 0 :y1 -5 :x2 0 :y2 5 :stroke "#0f0" :stroke-width 0.05}]
                      [:text {:x 0.3 :y 5 :font-size 0.3 :fill "#0f0"} "Y"]
                      ;; Z axis (projected)
                      [:line {:x1 0 :y1 0 :x2 -3 :y2 -3 :stroke "#00f" :stroke-width 0.05}]
                      [:text {:x -3.3 :y -3.3 :font-size 0.3 :fill "#00f"} "Z"]
                      
                      ;; Plot the path
                      [:path
                       {:d (->> (range (count state))
                                (map (fn [i]
                                       (let [p (get-in state [i :position])]
                                         (str (when (zero? i) "M") 
                                              (:x p) "," (- (:y p)) 
                                              (when (not= i (dec (count state))) " L")))))
                                (apply str))
                         :fill "none"
                         :stroke "#40e0d0"
                         :stroke-width 0.1}]
                      
                      ;; Mark current position
                      (when (seq state)
                        (let [p (get-in state [(dec (count state)) :position])]
                          [:circle {:cx (:x p) :cy (- (:y p)) :r 0.2 :fill "#40e0d0"}]))]])])}
  (->> (iterate #(update-physics % 0.016) (initial-state))
       (take 100)
       vec))

;; ---
;; ## Interactive Parameters

;; Try changing these values and see how the physics behaves:

(def ^:dynamic *gravity* {:x 0 :y -0.0098 :z 0})
(def ^:dynamic *friction* 0.1)
(def ^:dynamic *initial-velocity* {:x 0.01 :y 0.02 :z 0})

;; Now let's see a simulation with customizable parameters:

(clerk/with-viewer
  (fn [{:keys [gravity-y initial-vy frames]}]
    (let [custom-gravity {:x 0 :y gravity-y :z 0}
          custom-initial {:position {:x 0 :y 0 :z 0}
                          :velocity {:x 0 :y initial-vy :z 0}
                          :acceleration {:x 0 :y -0.001 :z 0}
                          :rotation {:x 0 :y 0 :z 0}
                          :angular-velocity {:x 0 :y 0 :z 0}}
          simulation (->> (iterate (fn [s] (-> s
                                              (update :velocity #(merge-with + % custom-gravity))
                                              (update :position #(merge-with + % (:velocity %)))
                                              (apply-constraints {:min-x -5 :max-x 5 :min-y -5 :max-y 5 :min-z -5 :max-z 5})))
                                  custom-initial)
                          (take frames)
                          vec)]
      (clerk/with-viewer
        {:render-fn '(fn [data]
                        (v/html
                          [:div
                           [:svg {:width "100%" :height "300" :viewBox "-5 -5 10 10"}
                            [:path
                             {:d (->> (range (count data))
                                      (map (fn [i]
                                             (let [p (get-in data [i :position])]
                                               (str (when (zero? i) "M") 
                                                    (:x p) "," (- (:y p)) 
                                                    (when (not= i (dec (count data))) " L")))))
                                      (apply str))
                             :fill "none"
                             :stroke "#40e0d0"
                             :stroke-width 0.1}]
                            [:circle {:cx (get-in data [(dec (count data)) :position :x])
                                     :cy (- (get-in data [(dec (count data)) :position :y]))
                                     :r 0.2 :fill "#40e0d0"}]]]]))}
        simulation)))
  {:gravity-y -0.0098
   :initial-vy 0.05
   :frames 100})

;; ---
;; ## Physics Equations

;; The physics uses simple Euler integration:
;; 
;; **Position Update:**
;; ```
;; pₙ₊₁ = pₙ + vₙ * Δt
;; ```
;; 
;; **Velocity Update (with gravity):**
;; ```
;; vₙ₊₁ = vₙ + g * Δt
;; ```
;; 
;; Where:
;; - p = position
;; - v = velocity
;; - g = gravity vector
;; - Δt = delta time

(clerk/md
  """
  ### Mathematical Formulation
  
  The simulation uses **Euler integration** for simplicity and traceability.
  
  **State Vector:**
  ```clojure
  {:position {:x x :y y :z z}
   :velocity {:x vx :y vy :z vz}
   :acceleration {:x ax :y ay :z az}}
  ```
  
  **Update Rules:**
  1. `vₙ₊₁ = vₙ + aₙ * Δt`  (velocity from acceleration)
  2. `pₙ₊₁ = pₙ + vₙ₊₁ * Δt` (position from velocity)
  
  **Constraints:** When position exceeds bounds, we:
  1. Clamp position to boundary
  2. Invert velocity component with restitution coefficient
  """")

;; ---
;; ## Live Connection to 3D Scene

;; This notebook can be connected to the live 3D scene.
;; When you modify the physics functions here, they can be hot-swapped
;; into the running 3D application using Clerk's live coding capabilities.

(clerk/md
  """
  ### The God Mode Workflow
  
  1. **Trace in FlowStorm:** Open FlowStorm UI, start tracing, 
     and watch the `update-physics` function execute frame by frame.
  
  2. **Inspect in Portal:** Click on the 3D cube to send its state 
     to Portal. You can filter, query, and visualize the entire scene graph.
  
  3. **Live-Edit in Clerk:** Modify the physics parameters in this 
     notebook, then see the 3D scene update in real-time.
  
  This creates a **closed feedback loop** where you can:
  - See the execution trace (FlowStorm)
  - Inspect the data (Portal)
  - Modify the code (Clerk)
  - See the visual result (3D Scene)
  
  **All simultaneously, without restarting anything.**
  """")
