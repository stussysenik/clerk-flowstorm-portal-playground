(ns clerk-flowstorm-portal-playground.core
  "Main entry point"
  (:require [clerk-flowstorm-portal-playground.scene :as scene]))

(defn ^:export main []
  "Entry point called by shadow-cljs"
  (scene/main))

;; For hot reloading
(defn ^:dev/after-load on-reload []
  (println "✓ Code reloaded!")
  (scene/main))
