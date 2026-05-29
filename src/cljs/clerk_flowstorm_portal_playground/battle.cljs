(ns clerk-flowstorm-portal-playground.battle
  "ADA vs Fortran WASM Physics Battle Royale")

(defn initial-battle-state []
  "Initial state for the ADA vs Fortran battle"
  {:ada {:wins 0 :color "#00ffff"
         :position {:x -3 :y 0 :z 0}
         :size 1.0
         :material :metal
         :velocity {:x 0.02 :y 0.03 :z 0}
         :rotation {:x 0 :y 0 :z 0}}
   :fortran {:wins 0 :color "#ff8800"
             :position {:x 3 :y 0 :z 0}
             :size 1.0
             :material :plastic
             :velocity {:x -0.02 :y 0.03 :z 0}
             :rotation {:x 0 :y 0 :z 0}}
   :current-engine :clojure
   :ada-module nil
   :fortran-module nil
   :winner nil
   :round 0
   :battle-active? false})

(defn use-engine [state engine-key]
  (case engine-key
    :ada (:ada state)
    :fortran (:fortran state)
    :clojure (merge (:ada state) (:fortran state))))

(defn check-collision [ada-state fortran-state]
  (let [ada-pos (:position ada-state)
        fortran-pos (:position fortran-state)
        dx (- (:x ada-pos) (:x fortran-pos))
        dy (- (:y ada-pos) (:y fortran-pos))
        dz (- (:z ada-pos) (:z fortran-pos))
        distance (js/Math.sqrt (+ (* dx dx) (* dy dy) (* dz dz)))
        min-distance (+ (:size ada-state) (:size fortran-state))]
    (< distance min-distance)))

(defn resolve-collision [ada-state fortran-state]
  (let [ada-vel (:velocity ada-state)
        fortran-vel (:velocity fortran-state)
        ada-mag (js/Math.sqrt (+ (* (:x ada-vel) (:x ada-vel))
                               (* (:y ada-vel) (:y ada-vel))
                               (* (:z ada-vel) (:z ada-vel))))
        fortran-mag (js/Math.sqrt (+ (* (:x fortran-vel) (:x fortran-vel))
                                  (* (:y fortran-vel) (:y fortran-vel))
                                  (* (:z fortran-vel) (:z fortran-vel))))]
    (cond
      (> ada-mag fortran-mag) :ada
      (< ada-mag fortran-mag) :fortran
      :else (if (zero? (rand-int 2)) :ada :fortran))))

(defn update-battle [state dt]
  (let [new-ada (update (:ada state) :position #(merge-with + % (:velocity (:ada state))))
        new-ada (update new-ada :rotation #(merge-with + % (:rotation new-ada)))
        new-fortran (update (:fortran state) :position #(merge-with + % (:velocity (:fortran state))))
        new-fortran (update new-fortran :rotation #(merge-with + % (:rotation new-fortran)))
        collision? (check-collision new-ada new-fortran)
        [final-ada final-fortran new-winner] 
        (if collision?
          (let [winner (resolve-collision new-ada new-fortran)
                round-ada (update new-ada :wins (fn [w] (if (= winner :ada) (inc w) w)))
                round-fortran (update new-fortran :wins (fn [w] (if (= winner :fortran) (inc w) w)))]
            [(update round-ada :velocity #(merge-with * % -0.5))
             (update round-fortran :velocity #(merge-with * % -0.5))
             winner])
          [new-ada new-fortran nil])
        final-ada (apply-boundaries final-ada)
        final-fortran (apply-boundaries final-fortran)]
    (-> state
        (assoc :ada final-ada :fortran final-fortran :winner new-winner)
        (update :round (fn [r] (if new-winner (inc r) r))))))

(defn apply-boundaries [fighter]
  (let [pos (:position fighter)
        vel (:velocity fighter)]
    (cond-> fighter
      (or (> (:x pos) 5) (< (:x pos) -5))
      (-> (update-in [:position :x] #(cond-> % (> % 5) 5 (< % -5) -5))
          (update-in [:velocity :x] * -0.8))
      (or (> (:y pos) 5) (< (:y pos) -5))
      (-> (update-in [:position :y] #(cond-> % (> % 5) 5 (< % -5) -5))
          (update-in [:velocity :y] * -0.8))
      (or (> (:z pos) 5) (< (:z pos) -5))
      (-> (update-in [:position :z] #(cond-> % (> % 5) 5 (< % -5) -5))
          (update-in [:velocity :z] * -0.8)))))

(defn load-battle-modules! []
  (println "Loading WASM modules (ADA & Fortran)...")
  (let [ada-mod {:loaded? false :name :ada}
        fortran-mod {:loaded? false :name :fortran}]
    (swap! battle-state assoc
           :ada-module ada-mod
           :fortran-module fortran-mod
           :battle-active? true)
    (println "Battle ready!")
    (println "Check wasm/examples/ for ADA and Fortran source code")))

(def battle-state (atom (initial-battle-state)))

(defn toggle-engine! []
  (swap! battle-state update :current-engine {
    :clojure :ada
    :ada :fortran
    :fortran :clojure
  })
  (let [engine (:current-engine @battle-state)]
    (println "Switched to" (name engine) "physics engine")))

(defn get-state [] @battle-state)

(defn update! [dt] (swap! battle-state update-battle dt))
