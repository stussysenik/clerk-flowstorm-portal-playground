(ns clerk-flowstorm-portal-playground.physics
  "Pure Clojure physics calculations"
  (:require [goog.object :as gobj]))

(defn random-uuid []
  (str (gobj/get (js/crypto.randomUUID) "toString")))

(defn initial-state []
  "Initial physics state for a cube"
  {:position {:x 0 :y 0 :z 0}
   :velocity {:x 0.01 :y 0.02 :z 0}
   :acceleration {:x 0 :y -0.001 :z 0}
   :rotation {:x 0 :y 0 :z 0}
   :angular-velocity {:x 0.005 :y 0.01 :z 0}
   :mass 1.0
   :restitution 0.8
   :uuid (random-uuid)
   :metalness 0.6
   :roughness 0.3})

(defn calculate-gravity [state dt]
  (let [gravity {:x 0 :y -0.0098 :z 0}]
    (update state :velocity #(merge-with + % gravity))))

(defn calculate-friction [state dt friction-coefficient]
  (update state :velocity #(merge-with * % (repeat 3 (- 1 (* friction-coefficient dt))))))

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

(defn update-rotation [state dt]
  (update state :rotation #(merge-with + % (:angular-velocity state))))

(defn update-position [state dt]
  (update state :position #(merge-with + % (:velocity state))))

(defn update-physics [state dt]
  (-> state
      (calculate-gravity dt)
      (calculate-friction dt 0.1)
      (update-rotation dt)
      (update-position dt)
      (apply-constraints {:min-x -5 :max-x 5 :min-y -5 :max-y 5 :min-z -5 :max-z 5})))

(defn vector-length [{:keys [x y z]}]
  (js/Math.sqrt (+ (* x x) (* y y) (* z z))))

(defn vector-normalize [v]
  (let [len (vector-length v)]
    (if (zero? len)
      v
      (update-vals v #(/ % len)))))

(defn vector-distance [p1 p2]
  (vector-length (merge-with - p1 p2)))
