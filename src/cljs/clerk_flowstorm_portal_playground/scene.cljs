(ns clerk-flowstorm-portal-playground.scene
  (:require ["react" :as react]
            ["react-dom/client" :as react-dom]
            ["@react-three/fiber" :as r3f :refer [Canvas useFrame]]
            ["@react-three/drei" :as drei :refer [OrbitControls]]
            ["three" :as three]
            [clerk-flowstorm-portal-playground.physics :as physics]))

(def physics-state (atom (physics/initial-state)))

defn PhysicsCube []
  (let [mesh-ref (react/useRef nil)
        state @physics-state]
    (react/useEffect
      (fn []
        (when-let [mesh (.current ^js mesh-ref)]
          (let [pos (:position state)
                rot (:rotation state)]
            (set! (.-position mesh) (three/Vector3. (:x pos) (:y pos) (:z pos)))
            (set! (.-rotation mesh) (three/Euler. (:x rot) (:y rot) (:z rot)))))
        #js [])
      #js [])
    (r3f/createElement r3f/mesh
      #js {:ref mesh-ref :castShadow true :receiveShadow true}
      (r3f/createElement three/BoxGeometry #js {:args #js [1 1 1]})
      (r3f/createElement three/MeshStandardMaterial #js {:color "#40e0d0"})))

defn MainScene []
  (useFrame
    (fn [state delta]
      (let [dt (/ delta 1000)]
        (swap! physics-state physics/update-physics dt))))
  (r3f/createElement r3f/group
    (r3f/createElement OrbitControls)
    (r3f/createElement r3f/ambientLight #js {:intensity 0.4})
    (r3f/createElement r3f/directionalLight #js {:position #js [10 10 5]})
    (r3f/createElement r3f/mesh
      #js {:rotation #js [-1.5708 0 0] :position #js [0 -5 0]}
      (r3f/createElement three/PlaneGeometry #js {:args #js [50 50]})
      (r3f/createElement three/MeshStandardMaterial #js {:color "#111"}))
    (r3f/createElement PhysicsCube)

defn init-scene! []
  (when-let [root-el (js/document.getElementById "app")]
    (let [root (react-dom/createRoot root-el)]
      (.render root
        (r3f/createElement Canvas
          #js {:shadows true
               :camera #js {:position #js [0 5 15] :fov 50}
               :style #js {:background "linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 50%, #16213e 100%)"}}
          (r3f/createElement MainScene)))))

defn ^:export main []
  (init-scene!))
