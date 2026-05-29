(ns clerk-flowstorm-portal-playground.electric
  "Electric Clojure integration for full-stack reactive development"
  (:require [goog.object :as gobj]
            [portal.runtime :as portal]
            [clerk-flowstorm-portal-playground.physics :as physics]))

;; =============================================================================
;; ELECTRIC CLIENT - WebSocket-based client-server communication
;; =============================================================================

defn create-electric-client
  "Create an Electric Clojure client for client-server communication"
  ([url] (create-electric-client url nil))
  ([url options]
   (let [url (or url "ws://localhost:8080/electric")
         socket-ref (atom nil)
         message-handlers (atom {})
         connected? (atom false)
         connection-id (atom nil)
         
         default-options {:auto-reconnect true
                          :reconnect-interval 3000
                          :max-reconnect-attempts 10
                          :on-connect (fn [client] (println "✓ Electric connected"))
                          :on-disconnect (fn [client reason] (println "✗ Electric disconnected:" reason))
                          :on-error (fn [client error] (println "⚠ Electric error:" error))}]
         
         options (merge default-options options)
         
         parse-message (fn [msg]
                         (try
                           (let [data (js/JSON.parse msg)]
                             (js->clj data :keywordize-keys true))
                           (catch :default e
                             {:raw msg :error e})))
         
         handle-message (fn [msg]
                          (let [parsed (parse-message msg)
                                type (:type parsed)
                                handler (get @message-handlers type)]
                            (when handler
                              (handler parsed))
                            
                            ;; Log to Portal
                            (portal/tap> {:type :electric-message
                                         :data parsed
                                         :direction :in
                                         :timestamp (js/Date.now)})
                            
                            parsed))
         
         send! (fn [type data]
                 (when-let [socket @socket-ref]
                   (try
                     (let [message (clj->js {:type type :data data})]
                       (.send socket (js/JSON.stringify message))
                       (portal/tap> {:type :electric-message
                                    :data {:type type :data data}
                                    :direction :out
                                    :timestamp (js/Date.now)}))
                     (catch :default e
                       (println "Error sending message:" e)))))
         
         connect! (fn []
                    (when @socket-ref
                      (.close @socket-ref))
                    
                    (reset! connected? false)
                    (let [socket (js/WebSocket. url)]
                      (reset! socket-ref socket)
                      
                      (set! (.-onopen socket)
                            (fn [event]
                              (reset! connected? true)
                              (reset! connection-id (random-uuid))
                              (println "✓ Electric WebSocket connected")
                              (when-let [on-connect (:on-connect options)]
                                (on-connect {:socket socket
                                            :connected? connected?
                                            :connection-id @connection-id
                                            :send! send!
                                            :on on-message
                                            :subscribe! subscribe!}))))
                      
                      (set! (.-onclose socket)
                            (fn [event]
                              (reset! connected? false)
                              (reset! connection-id nil)
                              (println "✗ Electric WebSocket closed:" (.-code event) (.-reason event))
                              (when-let [on-disconnect (:on-disconnect options)]
                                (on-disconnect {:socket socket
                                               :connected? connected?
                                               :send! send!}))
                              
                              (when (:auto-reconnect options)
                                (js/setTimeout connect! (:reconnect-interval options)))))
                      
                      (set! (.-onerror socket)
                            (fn [error]
                              (println "⚠ Electric WebSocket error:" error)
                              (when-let [on-error (:on-error options)]
                                (on-error {:socket socket
                                          :connected? connected?
                                          :send! send!
                                          :error error}))))
                      
                      (set! (.-onmessage socket)
                            (fn [event]
                              (let [msg (.-data event)
                                    parsed (handle-message msg)]
                                            )))))))
         
         subscribe! (fn [type handler]
                      (swap! message-handlers assoc type handler)
                      (send! :subscribe {:type type}))
         
         publish! (fn [type data]
                    (send! :publish {:type type :data data}))
         
         close! (fn []
                  (when-let [socket @socket-ref]
                    (.close socket)
                    (reset! socket-ref nil)
                    (reset! connected? false)))
         
         get-client-info (fn []
                           {:connected? @connected?
                            :connection-id @connection-id
                            :url url})]
     
     {:socket socket-ref
      :connected? connected?
      :connection-id connection-id
      :send! send!
      :subscribe! subscribe!
      :publish! publish!
      :connect! connect!
      :close! close!
      :get-info get-client-info
      :on on-message}))))

;; =============================================================================
;; PHYSICS STATE SYNCHRONIZATION
;; =============================================================================

defn sync-physics-state
  "Setup bidirectional physics state synchronization"
  [electric-client physics-state-atom]
  (let [send-debounce (atom nil)]
    
    ;; Send local changes to server
    (add-watch physics-state-atom :electric-sync
      (fn [k a old new]
        (when (and (:connected? @(:connected? electric-client))
                   (not= old new))
          (when-let [timeout @send-debounce]
            (js/clearTimeout timeout))
          (reset! send-debounce
                  (js/setTimeout
                    (fn []
                      ((:send! electric-client) :sync-state
                       {:physics-state new
                        :source :client
                        :timestamp (js/Date.now)}))
                    50)))))
    
    ;; Receive remote changes from server
    ((:subscribe! electric-client) :sync-state
      (fn [msg]
        (when (:physics-state (:data msg))
          (let [remote-state (:physics-state (:data msg))]
            (reset! physics-state-atom remote-state)))))
    
    {:client electric-client
     :state-atom physics-state-atom}))

;; =============================================================================
;; COLLABORATIVE PHYSICS
;; =============================================================================

defn create-collaborative-physics
  "Create a collaborative physics system with multiple clients"
  [electric-client & [initial-columns]]
  (let [clients (atom {})
        shared-particles (atom [])
        client-id (random-uuid)]
    
    ;; Handle client join/leave
    ((:subscribe! electric-client) :client-join
      (fn [{:keys [data]}]
        (let [{:keys [client-id client-info]} data]
          (swap! clients assoc client-id client-info)
          (println "Client joined:" client-id client-info))))
    
    ((:subscribe! electric-client) :client-leave
      (fn [{:keys [data]}]
        (let [{:keys [client-id]} data]
          (swap! clients dissoc client-id)
          (println "Client left:" client-id))))
    
    ;; Handle particle updates from other clients
    ((:subscribe! electric-client) :particle-update
      (fn [{:keys [data]}]
        (let [{:keys [client-id particles]} data]
          (swap! shared-particles into particles)
          (portal/tap> {:type :collaborative-particles
                       :client client-id
                       :particles particles
                       :total-particles (count @shared-particles)})
          )))
    
    ;; Broadcast local particle changes
    (add-watch shared-particles :broadcast
      (fn [k a old new]
        (when (and (:connected? @(:connected? electric-client))
                   (not= old new))
          ((:send! electric-client) :particle-update
           {:client-id client-id
            :particles (vec (take-last 10 (drop (count old) new)))}) ; Only send diff
          )))
    
    {:client electric-client
     :clients clients
     :particles shared-particles
     :client-id client-id
     :add-particles (fn [new-particles]
                      (swap! shared-particles into new-particles))
     :clear (fn [] (reset! shared-particles []))}))

;; =============================================================================
;; DISTRIBUTED GPU COMPUTE
;; =============================================================================

defn create-distributed-gpu-pool
  "Create a pool for distributed GPU compute across clients"
  [electric-client]
  (let [gpu-clients (atom {})
        compute-queue (atom [])
        results (atom {})]
    
    ;; Advertise GPU capabilities
    (when (js/navigator.gpu)
      (js/navigator.gpu.requestAdapter)
        (.then (fn [adapter]
                 (let [info {:has-gpu true
                             :adapter-name (.-name adapter)
                             :adapter-vendor (.-vendor adapter)
                             :capabilities {:webgpu true}}]
                   ((:send! electric-client) :gpu-register info)
                   (swap! gpu-clients assoc (:connection-id @(:connection-id electric-client)) info)))
                 (catch :default e
                   (println "WEBGPU error:" e)))))
    
    ;; Queue compute tasks
    ((:subscribe! electric-client) :gpu-task
      (fn [{:keys [data]}]
        (let [{:keys [task-id computation client-id]} data]
          (swap! compute-queue conj {:task-id task-id
                                     :computation computation
                                     :client-id client-id
                                     :timestamp (js/Date.now)})
          (portal/tap> {:type :gpu-queue
                       :queue @compute-queue
                       :timestamp (js/Date.now)})
          )))
    
    {:client electric-client
     :gpu-clients gpu-clients
     :queue compute-queue
     :results results
     :submit-task (fn [task]
                    (let [task-id (random-uuid)]
                      ((:send! electric-client) :gpu-task
                       {:task-id task-id
                        :computation task})
                      task-id))
     :get-result (fn [task-id]
                   (@results task-id))}))

;; =============================================================================
;; SERVER PROXY (for running Electric server in same process)
;; =============================================================================

defn create-electric-server
  "Create a simple in-memory Electric server for development"
  []
  (let [clients (atom {})
        state (atom {})
        handlers (atom {})
        
        broadcast (fn [type data exclude-connection]
                    (doseq [[connection-id client] @clients
                            :when (not= connection-id exclude-connection)]
                      (when-let [send-fn (:send client)]
                        (send-fn type data))))
        
        handle-message (fn [connection message]
                          (let [{:keys [type data]} message]
                            (case type
                              :subscribe (swap! handlers assoc data connection)
                              :sync-state (swap! state assoc :physics-state data)
                              :publish (broadcast :publish data connection)
                              
                              (when-let [handler (get @handlers type)]
                                (handler message)))))
        
        add-client (fn [client]
                     (let [connection-id (random-uuid)]
                       (swap! clients assoc connection-id client)
                       (println "Server: Client connected:" connection-id)
                       
                       ;; Send current state to new client
                       ((:send client) :sync-state @state)
                       connection-id))
        
        remove-client (fn [connection-id]
                        (swap! clients dissoc connection-id)
                        (swap! handlers #(apply dissoc % (filter (fn [[k v]] (= v connection-id)) @handlers)))
                        (println "Server: Client disconnected:" connection-id))]
    
    {:clients clients
     :state state
     :handlers handlers
     :on-message handle-message
     :add-client add-client
     :remove-client remove-client
     :broadcast broadcast}))

;; =============================================================================
;; UTILITY FUNCTIONS
;; =============================================================================

defn random-uuid []
  (str (gobj/get (js/crypto.randomUUID) "toString")))

defn check-electric-support []
  (and (exists? js/WebSocket)
       (exists? js/JSON)))

defn get-electric-info [client]
  "Get comprehensive info about the Electric client connection"
  (when client
    (merge (:get-info client)
           {:handlers (count @(:handlers client))
            :embedded? false})))
