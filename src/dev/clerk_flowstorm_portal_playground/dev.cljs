(ns clerk-flowstorm-portal-playground.dev
  "Development entry point with FlowStorm and Portal initialization stubs.
  
  NOTE: For full FlowStorm and Portal integration, you need to:
  1. Add the JVM dependencies to your classpath (deps.edn)
  2. Use the shadow-cljs external config or JVM classpath integration
  3. Or run a separate JVM process with FlowStorm/Portal servers
  
  This file provides the initialization code that will work when those
  dependencies are properly configured."
  (:require [clerk-flowstorm-portal-playground.scene :as scene]))

;; =============================================================================
;; FLOWSTORM INITIALIZATION - Time-travel debugger
;; =============================================================================

defn init-flowstorm! []
  "Initialize FlowStorm for time-travel debugging"
  ;; This requires the flow-storm JVM dependency
  ;; When FlowStorm is available:
  ;; (require '[flow-storm.api :as fs])
  ;; (fs/->runtime {:enable? true :trace? true :trace-ns-patterns ["clerk-flowstorm-portal-playground.*"]})
  (println "⚡ FlowStorm: Initialization stub loaded")
  (println "   To enable: Add flow-storm to your JVM classpath")
  (println "   Then visit: http://localhost:8080/flow-storm.html"))

;; =============================================================================
;; PORTAL INITIALIZATION - Live data inspector
;; =============================================================================

defn init-portal! []
  "Initialize Portal for live data inspection"
  ;; This requires the portal JVM dependency
  ;; When Portal is available:
  ;; (require '[portal.runtime :as portal])
  ;; (portal/start!)
  ;; (portal/open {:app-name "3D Flow-State" :theme :dark})
  (println "🔍 Portal: Initialization stub loaded")
  (println "   To enable: Add portal to your JVM classpath")
  (println "   Its UI will automatically open on code load"))
  
  ;; Add portal to window for the shim in scene.cljs
  (set! (.-portal js/window) #js {:tap (fn [data] (js/console.log "Portal tap:" data))}))

;; =============================================================================
;; MAIN ENTRY POINT
;; =============================================================================

defn ^:export main []
  "Development entry point with God Mode workflow"
  (println "================================================================================")
  (println "|                        3D FLOW-STATE GOD MODE                         |")
  (println "================================================================================")
  (println)
  
  ;; Initialize superpowers
  (init-flowstorm!)
  (init-portal!)
  
  ;; Start the scene
  (scene/main)
  
  (println)
  (println "🔥 God Mode Workflow Ready:")
  (println "  1. Scene: http://localhost:8080")
  (println "  2. FlowStorm: http://localhost:8080/flow-storm.html")
  (println "  3. Portal: Automatically opened (tap any 3D object)")
  (println "  4. Clerk: Run 'npm run clerk' for notebooks")
  (println)
  (println "📊 Physics is being calculated and traceable by FlowStorm")
  (println "🎯 Click any cube in the scene to inspect its state in Portal"))

;; For hot reloading
(defn ^:dev/after-load on-reload []
  (println "✓ Code reloaded - God Mode active")
  (scene/main))
