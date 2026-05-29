(ns clerk-flowstorm-portal-playground.wasm
  "WASM Integration for ADA and Fortran compiled code"
  (:require [goog.object :as gobj]
            [goog.promise :as promise]
            [portal.runtime :as portal]))

;; =============================================================================
;; WASM LOADER - Load and instantiate WASM modules
;; =============================================================================

defn load-wasm
  "Load a WASM module from a URL or path"
  [url import-object]
  (-> (js/fetch url)
      (.then #(.arrayBuffer %))
      (.then #(js/WebAssembly.instantiate % import-object))
      (.then #(do (println "✓ WASM module loaded:" url) %))))

(defn load-wasm-text
  "Load a WASM module from Wat (WebAssembly text format)"
  [wat-text import-object]
  (-> (js/WebAssembly.instantiate
        (clj->js (js/Wat2Wasm.wat2wasm wat-text))
        import-object)
      (.then #(do (println "✓ WASM module loaded from Wat") %))))

;; =============================================================================
;; ADA WASM INTEGRATION
;; =============================================================================

;; Example: Loading a physics simulation compiled from ADA to WASM
;;
;; To create this, you would:
;; 1. Write your ADA code (physics.adb)
;; 2. Compile with: gnatmake -P physics.gpr -XGNAT_TARGET=wasm
;; 3. Or use Alire: alr build -- -target wasm

defn load-ada-physics []
  "Load ADA-compiled physics module"
  (let [import-obj (clj->js
                    {:env {:memory (js/WebAssembly/Memory. #js {:initial 10 :maximum 100})
                           :abort (fn [msg line col]
                                    (js/console.error "ADA runtime error:" msg line col))}})]
    (load-wasm "/wasm/ada_physics.wasm" import-obj)))

;; Define the FFI for ADA functions
;; Assuming the ADA module exports:
;; - init_physics_state : () -> i32 (returns pointer to state)
;; - update_physics : (i32, f64) -> void (state pointer, delta time)
;; - get_position : (i32) -> i32 (returns pointer to position array)

defn create-ada-physics-wrapper [wasm-module]
  "Create a wrapper for ADA physics functions"
  (let [memory (.-exports.wasm-module.memory)
        
        ;; Helper to read f64 from WASM memory
        read-f64 (fn [ptr]
                   (let [view (js/Float64Array. (.-buffer memory) ptr 8)]
                     (aget view 0)))
        
        ;; Helper to read i32 from WASM memory
        read-i32 (fn [ptr]
                   (let [view (js/Int32Array. (.-buffer memory) ptr 4)]
                     (aget view 0)))
        
        ;; Helper to write f64 to WASM memory
        write-f64 (fn [ptr value]
                    (let [view (js/Float64Array. (.-buffer memory) ptr 8)]
                      (aset view 0 value)))
        
        exports (.-exports wasm-module)]
    
    {:init (fn []
             (let [state-ptr (gobj/get exports "init_physics_state")]
               (gobj/call exports "init_physics_state")))
     
     :update (fn [state-ptr dt]
               (gobj/call exports "update_physics" state-ptr dt))
     
     :get-position (fn [state-ptr]
                     (let [pos-ptr (gobj/call exports "get_position" state-ptr)
                           x (read-f64 (+ pos-ptr 0))
                           y (read-f64 (+ pos-ptr 8))
                           z (read-f64 (+ pos-ptr 16))]
                       {:x x :y y :z z}))
     
     :get-velocity (fn [state-ptr]
                     (let [vel-ptr (gobj/call exports "get_velocity" state-ptr)
                           x (read-f64 (+ vel-ptr 0))
                           y (read-f64 (+ vel-ptr 8))
                           z (read-f64 (+ vel-ptr 16))]
                       {:x x :y y :z z}))
     
     :free (fn [state-ptr]
             (gobj/call exports "free_physics_state" state-ptr))}))

;; =============================================================================
;; FORTRAN WASM INTEGRATION
;; =============================================================================

;; Fortran compilers like LFortran or Flang can compile to WASM
;;
;; Example Fortran code (for reference):
;;   ! physics.f90
;;   subroutine update_physics(x, y, z, vx, vy, vz, dt) bind(c)
;;     real(8), intent(inout) :: x, y, z, vx, vy, vz
;;     real(8), intent(in) :: dt
;;     ! Physics calculations here
;;   end subroutine

defn load-fortran-physics []
  "Load Fortran-compiled physics module"
  (let [import-obj (clj->js
                    {:env {:memory (js/WebAssembly/Memory. #js {:initial 10 :maximum 100})}})]
    (load-wasm "/wasm/fortran_physics.wasm" import-obj)))

(defn create-fortran-physics-wrapper [wasm-module]
  "Create a wrapper for Fortran physics functions"
  (let [memory (.-exports.wasm-module.memory)
        exports (.-exports wasm-module)
        
        ;; Fortran typically passes arrays by reference
        ;; We'll create typed arrays that point into WASM memory
        
        make-state-buffer (fn []
                            (let [ptr (gobj/call exports "allocate_state")
                                  buffer (.-buffer memory)]
                              {:ptr ptr
                               :position (js/Float64Array. buffer ptr 3)
                               :velocity (js/Float64Array. buffer (+ ptr (* 8 3)) 3)
                               :buffer buffer}))]
    
    {:create-state (fn []
                     (let [state (make-state-buffer)]
                       (gobj/call exports "init_state" (.-ptr state))
                       state))
     
     :update (fn [state dt]
               (gobj/call exports "update_physics" 
                          (.-ptr state) dt))
     
     :get-state (fn [state]
                  {:position {:x (aget (.-position state) 0)
                              :y (aget (.-position state) 1)
                              :z (aget (.-position state) 2)}
                   :velocity {:x (aget (.-velocity state) 0)
                              :y (aget (.-velocity state) 1)
                              :z (aget (.-velocity state) 2)}})
     
     :set-state (fn [state pos vel]
                  (aset (.-position state) 0 (:x pos))
                  (aset (.-position state) 1 (:y pos))
                  (aset (.-position state) 2 (:z pos))
                  (aset (.-velocity state) 0 (:x vel))
                  (aset (.-velocity state) 1 (:y vel))
                  (aset (.-velocity state) 2 (:z vel)))
     
     :free (fn [state]
             (gobj/call exports "free_state" (.-ptr state)))})))

;; =============================================================================
;; WASM MODULE REGISTRY
;; =============================================================================

def wasm-registry (atom {}))

(defn register-wasm-module [name loader wrapper-fn]
  "Register a WASM module for lazy loading"
  (swap! wasm-registry assoc name {:loader loader :wrapper wrapper-fn :instance nil}))

(defn get-wasm-module [name]
  "Get a loaded WASM module instance, loading it if necessary"
  (let [entry (@wasm-registry name)]
    (if (nil? entry)
      (throw (js/Error. (str "WASM module not registered: " name)))
      (let [instance (:instance entry)]
        (if instance
          instance
          (let [promise ((:loader entry))
                wrapped (-> promise
                            (.then (:wrapper entry))
                            (.then #(do (swap! wasm-registry assoc-in [name :instance] %)
                                       %)))]
            wrapped))))))

;; Register default modules
(register-wasm-module
  :ada-physics
  load-ada-physics
  create-ada-physics-wrapper)

(register-wasm-module
  :fortran-physics
  load-fortran-physics
  create-fortran-physics-wrapper)

;; =============================================================================
;; WASM INTROSPECTION
;; =============================================================================

defn inspect-wasm-module
  "Inspect a WASM module's exports and send to Portal"
  [wasm-module label]
  (let [exports (js->clj (.-exports wasm-module) :value-fn identity)
        export-names (js-keys exports)]
    (portal/tap>
     {:type :wasm-module-inspection
      :label label
      :exports export-names
      :memory (.-memory exports)
      :timestamp (js/Date.now)})))

(defn list-wasm-exports [wasm-module]
  "Get a list of all exported functions from a WASM module"
  (js->clj (js/Object.keys (.-exports wasm-module))))

;; =============================================================================
;; WAT (WebAssembly Text Format) EXAMPLES
;; =============================================================================

;; You can also compile Wat directly in the browser using wat2wasm
;; This is useful for small, experimental WASM code

def example-physics-wat
  "Example physics function in Wat format"
  (str
   "(module
      (type $t0 (func (param i32 i32) (result f64)))
      
      ;; Simple physics: velocity += gravity * dt, position += velocity
      (func $update_physics (type $t0) (param $state_ptr i32) (param $dt i32)
        (local $vx f64)
        (local $vy f64)
        (local $position_x f64)
        
        ;; Load position and velocity from memory
        (f64.load (local.get $state_ptr))
        (local.set $position_x)
        
        ;; Load dt as f64
        (f64.load (local.get $dt))
        
        ;; vx = vx + 0.01 * dt
        (f64.const 0.01)
        (f64.mul)
        (f64.add (local.get $vx))
        (local.set $vx)
        
        ;; position_x = position_x + vx * dt
        (local.get $vx)
        (f64.mul)
        (f64.add (local.get $position_x))
        
        ;; Store result
        (f64.store (local.get $state_ptr))
      )
      
      (memory 1)
      (export \"memory\" (memory 0))
      (export \"update_physics\" (func $update_physics))
    )"))

(defn compile-and-load-wat [wat]
  "Compile Wat to WASM and load it"
  (load-wasm-text wat (clj->js {})))
