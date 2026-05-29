(ns clerk-flowstorm-portal-playground.webgpu
  "WebGPU Integration for GPU-accelerated rendering and compute"
  (:require [goog.object :as gobj]
            [portal.runtime :as portal]
            [clerk-flowstorm-portal-playground.physics :as physics]))

;; =============================================================================
;; WEBGPU INITIALIZATION
;; =============================================================================

defn get-webgpu-context [canvas]
  "Get WebGPU context from a canvas element"
  (let [context (.getContext canvas "webgpu")]
    (if (nil? context)
      (throw (js/Error. "WebGPU not supported in this browser"))
      context)))

(defn create-webgpu-device [context]
  "Create a WebGPU device from the context"
  (-> (.requestAdapter context)
      (.then (fn [adapter]
               (if (nil? adapter)
                 (js/Promise.reject "No WebGPU adapter found")
                 (.requestDevice adapter #js {:requiredFeatures ["timestamp-query"]}))))
      (.then (fn [device]
               (println "✓ WebGPU device created:" (.-label device))
               device)))))

;; =============================================================================
;; WEBGPU SWAP CHAIN
;; =============================================================================

defn create-swap-chain [device context format]
  "Create a swap chain for rendering to the canvas"
  (let [size #js {:width (.-width context) :height (.-height context)}]
    (.configure device
               (clj->js
                {:device device
                 :format format
                 :size size
                 :usage (bit-or js/GPUTextureUsage.RENDER_ATTACHMENT
                               js/GPUTextureUsage.PRESENT)}))))

;; =============================================================================
;; WEBGPU PIPELINE
;; =============================================================================

defn create-render-pipeline [device]
  "Create a basic render pipeline"
  (let [shader-module (-> (.createShaderModule device
                                            (clj->js
                                             {:code (str
                                                      "// Vertex shader
                                                       struct VertexInput {
                                                         @location(0) position: vec4<f32>,
                                                         @location(1) color: vec4<f32>,
                                                       };
                                                       
                                                       struct VertexOutput {
                                                         @builtin(position) clip_position: vec4<f32>,
                                                         @location(0) color: vec4<f32>,
                                                       };
                                                       
                                                       @vertex
                                                       fn vs_main(
                                                         model: VertexInput,
                                                       ) -> VertexOutput {
                                                         var out: VertexOutput;
                                                         out.clip_position = model.position;
                                                         out.color = model.color;
                                                         return out;
                                                       }
                                                       
                                                       // Fragment shader
                                                       @fragment
                                                       fn fs_main(in: VertexOutput) -> @location(0) vec4<f32> {
                                                         return in.color;
                                                       }")}}))
                          (.then #(println "✓ Shader module created"))
                          (.then (fn [shader-module]
                                    (let [pipeline (gobj/call device "createRenderPipeline" (clj->js
                                                                           {:layout "auto"
                                                                            :vertex {:shader shader-module
                                                                                     :entryPoint "vs_main"
                                                                                     :buffers [#js {:arrayStride 32
                                                                                                   :attributes [#js {:format "float32x4" :offset 0 :shaderLocation 0}
                                                                                                                 #js {:format "float32x4" :offset 16 :shaderLocation 1}]}]}
                                                                             :fragment {:shader shader-module
                                                                                       :entryPoint "fs_main"
                                                                                       :targets [#js {:format "bgra8unorm"}]})))]
                                      (println "✓ Render pipeline created")
                                      pipeline)))
                          (.catch (fn [err]
                                    (js/console.error "Error creating pipeline:" err)))))]
    shader-module))

;; =============================================================================
;; COMPUTE PIPELINE FOR PHYSICS
;; =============================================================================

defn create-physics-compute-pipeline [device]
  "Create a compute pipeline for GPU-accelerated physics calculations"
  (let [compute-shader (str
                        "// Physics compute shader
                         struct Particle {
                           position: vec4<f32>,
                           velocity: vec4<f32>,
                           acceleration: vec4<f32>,
                           padding: vec4<f32>,
                         };
                         
                         @group(0) @binding(0) var<storage, read_write> particles: array<Particle>;
                         
                         @compute @workgroup_size(64)
                         fn main(@builtin(global_invocation_id) id: vec3<u32>) {
                           let idx = id.x;
                           if (idx >= arrayLength(&particles)) {
                             return;
                           }
                           
                           // Physics update
                           var particle = particles[idx];
                           
                           // gravity
                           particle.velocity += vec4<f32>(0.0, -9.8 * 0.001, 0.0, 0.0);
                           
                           // position += velocity
                           particle.position += particle.velocity;
                           
                           // Write back
                           particles[idx] = particle;
                         }")]
    
    (-> (.createShaderModule device (clj->js {:code compute-shader}))
        (.then (fn [shader-module]
                  (let [pipeline (gobj/call device "createComputePipeline" (clj->js
                                                                                  {:layout "auto"
                                                                                   :compute {:shader shader-module
                                                                                            :entryPoint "main"}}))]
                    (println "✓ Compute pipeline created for physics")
                    pipeline))))))

;; =============================================================================
;; GPU BUFFERS
;; =============================================================================

defn create-particle-buffer [device particle-count]
  "Create a GPU buffer for particle data"
  (let [size (* particle-count 64) ; 64 bytes per particle (4 vec4s)
        usage (bit-or js/GPUBufferUsage.STORAGE
                     js/GPUBufferUsage.COPY_DST
                     js/GPUBufferUsage.COPY_SRC)
        buffer (gobj/call device "createBuffer" #js {:size size :usage usage :mappedAtCreation true})]
    (println "✓ Particle buffer created:" particle-count "particles")
    buffer))

(defn write-particle-data [buffer particles offset]
  "Write particle data to a GPU buffer"
  (let [array-buffer (.-arrayBuffer buffer)
        particle-array (js/Float32Array. array-buffer)]
    (doseq [[i particle] (map-indexed vector particles)]
      (let [base-offset (+ offset (* i 16))]
        ;; Write position (x, y, z, w=1)
        (aset particle-array (+ base-offset 0) (:x (:position particle)))
        (aset particle-array (+ base-offset 1) (:y (:position particle)))
        (aset particle-array (+ base-offset 2) (:z (:position particle)))
        (aset particle-array (+ base-offset 3) 1.0)
        
        ;; Write velocity
        (aset particle-array (+ base-offset 4) (:x (:velocity particle)))
        (aset particle-array (+ base-offset 5) (:y (:velocity particle)))
        (aset particle-array (+ base-offset 6) (:z (:velocity particle)))
        (aset particle-array (+ base-offset 7) 0.0)))
    buffer))

(defn read-particle-data [buffer particle-count]
  "Read particle data from a GPU buffer"
  (let [array-buffer (.-arrayBuffer buffer)
        particle-array (js/Float32Array. array-buffer)]
    (vec
     (for [i (range particle-count)]
       {:position {:x (aget particle-array (* i 8 0))
                   :y (aget particle-array (* i 8 1))
                   :z (aget particle-array (* i 8 2))}
        :velocity {:x (aget particle-array (* i 8 4))
                   :y (aget particle-array (* i 8 5))
                   :z (aget particle-array (* i 8 6))}}))))

;; =============================================================================
;; WEBGPU RENDERER
;; =============================================================================

defn create-webgpu-renderer [canvas]
  "Create a WebGPU renderer for the canvas"
  (let [context (get-webgpu-context canvas)
        device-promise (create-webgpu-device context)]
    
    {:canvas canvas
     :context context
     :device device-promise
     :swap-chain nil
     :render-pipeline nil
     :compute-pipeline nil
     :particle-buffer nil
     :particle-count 1000
     
     :init (fn [renderer]
             (-> (js/Promise.all [@(:device renderer)])
                 (.then (fn [[device]]
                          (let [swap-chain (create-swap-chain device context "bgra8unorm")
                                render-pipeline @(create-render-pipeline device)
                                compute-pipeline @(create-physics-compute-pipeline device)
                                particle-buffer (create-particle-buffer device (:particle-count renderer))]
                            (assoc renderer
                                   :device device
                                   :swap-chain swap-chain
                                   :render-pipeline render-pipeline
                                   :compute-pipeline compute-pipeline
                                   :particle-buffer particle-buffer))))))
     
     :render (fn [renderer particles]
               (let [device (:device renderer)
                     swap-chain (:swap-chain renderer)
                     particle-buffer (:particle-buffer renderer)]
                 
                 ;; Write particle data to GPU
                 (write-particle-data particle-buffer particles 0)
                 
                 ;; Get current texture view
                 (-> (.getCurrentTexture swap-chain)
                     (.then (fn [texture]
                              (let [view (.createView texture)]
                                
                                ;; Create render pass
                                (let [encoder (.createCommandEncoder device)
                                      render-pass (gobj/call encoder "beginRenderPass" #js {:colorAttachments [#js {:view view
                                                                                                                   :loadOp "load"
                                                                                                                   :storeOp "store"}]})]
                                  
                                  ;; Record commands
                                  (gobj/call render-pass "setPipeline" (:render-pipeline renderer))
                                  (gobj/call render-pass "setVertexBuffer" 0 (:particle-buffer renderer))
                                  (gobj/call render-pass "draw" 3) ; 3 vertices for a triangle
                                  
                                  ;; End render pass
                                  (gobj/call render-pass "end")
                                  
                                  ;; Submit commands
                                  (let [command-buffer (gobj/call encoder "finish")]
                                    (.submit device #js [command-buffer])
                                    
                                    ;; Present
                                    (gobj/call swap-chain "present")))))))))
     
     :dispatch-compute (fn [renderer]
                         (let [device (:device renderer)
                               pipeine (:compute-pipeline renderer)
                               buffer (:particle-buffer renderer)]
                           (let [encoder (.createCommandEncoder device)
                                 compute-pass (gobj/call encoder "beginComputePass")]
                             
                             (gobj/call compute-pass "setPipeline" pipeline)
                             (gobj/call compute-pass "setBinding" 0 #js {:buffer buffer})
                             (gobj/call compute-pass "dispatchWorkgroups" 16 1 1) ; 16 * 64 = 1024 particles
                             
                             (gobj/call compute-pass "end")
                             
                             (let [command-buffer (gobj/call encoder "finish")]
                               (.submit device #js [command-buffer]))))))}))

;; =============================================================================
;; WEBGPU PHYSICS INTEGRATION
;; =============================================================================

defn create-gpu-physics-engine [device max-particles]
  "Create a GPU-accelerated physics engine"
  
  (let [;; Create particle buffers
        particle-count (min max-particles 65536)
        particle-buffer-a (create-particle-buffer device particle-count)
        particle-buffer-b (create-particle-buffer device particle-count)
        
        ;; Create compute pipeline
        compute-pipeline-promise (create-physics-compute-pipeline device)
        
        ;; Bind group layout
        bind-group-layout (-> (.createBindGroupLayout device
                                                (clj->js
                                                 {:entries [#js {:binding 0 :visibility js/GPUShaderStage.COMPUTE :buffer {:type "read-only-storage"}}]}))
                               (.then #(println "✓ Bind group layout created"))
                               (.catch (fn [err] (js/console.error "Bind group error:" err)))))
        
        ;; Bind groups
        bind-group-a (-> (js/Promise.all [bind-group-layout @compute-pipeline-promise])
                         (.then (fn [[layout pipeline]]
                                  (.createBindGroup device
                                                    (clj->js
                                                     {:layout layout
                                                      :entries [#js {:binding 0 :buffer particle-buffer-a}]})))))
        
        bind-group-b (-> (js/Promise.all [bind-group-layout @compute-pipeline-promise])
                         (.then (fn [[layout pipeline]]
                                  (.createBindGroup device
                                                    (clj->js
                                                     {:layout layout
                                                      :entries [#js {:binding 0 :buffer particle-buffer-b}]})))))]
    
    {:particle-count particle-count
     :buffer-a particle-buffer-a
     :buffer-b particle-buffer-b
     :pipeline @compute-pipeline-promise
     :bind-group-a @bind-group-a
     :bind-group-b @bind-group-b
     
     :update (fn [engine dt]
               (let [device (:device engine)
                     encoder (.createCommandEncoder device)
                     compute-pass (gobj/call encoder "beginComputePass")]
                 
                 ;; Bind buffer A as input, buffer B as output
                 (gobj/call compute-pass "setPipeline" (:pipeline engine))
                 (gobj/call compute-pass "setBindGroup" 0 (:bind-group-a engine))
                 
                 ;; Dispatch compute
                 (let [workgroups (js/Math.ceil (/ (:particle-count engine) 64))]
                   (gobj/call compute-pass "dispatchWorkgroups" workgroups 1 1))
                 
                 (gobj/call compute-pass "end")
                 
                 ;; Submit
                 (let [cmd-buffer (gobj/call encoder "finish")]
                   (.submit device #js [cmd-buffer]))
                 
                 ;; Swap buffers
                 (assoc engine :buffer-a (:buffer-b engine) :buffer-b (:buffer-a engine)))))
     
     :read-particles (fn [engine]
                       (read-particle-data (:buffer-a engine) (:particle-count engine)))
     
     :write-particles (fn [engine particles]
                        (write-particle-data (:buffer-a engine) particles 0))}))

;; =============================================================================
;; WEBGPU + WASM INTEROP
;; =============================================================================

defn create-webgpu-wasm-bridge [device wasm-module]
  "Create a bridge between WebGPU and WASM for compute shaders written in ADA/Fortran"
  
  (let [;; Create a buffer for shared memory
        shared-size 1024 * 1024 ; 1MB shared memory
        shared-buffer (gobj/call device "createBuffer" #js {:size shared-size
                                                             :usage (bit-or js/GPUBufferUsage.STORAGE
                                                                           js/GPUBufferUsage.COPY_DST
                                                                           js/GPUBufferUsage.COPY_SRC)
                                                             :mappedAtCreation true})
        
        ;; Get access to WASM memory
        wasm-memory (.-exports.wasm-module.memory)]
    
    {:shared-buffer shared-buffer
     :wasm-memory wasm-memory
     
     :copy-to-wasm (fn [bridge offset size]
                     (let [gpu-buffer (.-arrayBuffer shared-buffer)
                           wasm-buffer (.-buffer wasm-memory)
                           gpu-view (js/Uint8Array. gpu-buffer)
                           wasm-view (js/Uint8Array. wasm-buffer)]
                       
                       ;; Copy from GPU buffer to WASM memory
                       (doseq [i (range size)]
                         (aset wasm-view (+ offset i) (aget gpu-view i)))))
     
     :copy-from-wasm (fn [bridge offset size]
                       (let [gpu-buffer (.-arrayBuffer shared-buffer)
                             wasm-buffer (.-buffer wasm-memory)
                             gpu-view (js/Uint8Array. gpu-buffer)
                             wasm-view (js/Uint8Array. wasm-buffer)]
                         
                         ;; Copy from WASM memory to GPU buffer
                         (doseq [i (range size)]
                           (aset gpu-view (+ offset i) (aget wasm-view i)))))
     
     :run-wasm-compute (fn [bridge func-name ...args]
                          (let [result (apply gobj/call (.-exports wasm-module) func-name args)]
                            (portal/tap> {:type :wasm-compute-result
                                          :function func-name
                                          :args args
                                          :result result
                                          :timestamp (js/Date.now)})
                            result))})))

;; =============================================================================
;; WEBGPU UTILITIES
;; =============================================================================

defn check-webgpu-support []
  "Check if WebGPU is supported in the current browser"
  (and (exists? js/navigator.gpu)
       (exists? js/GPU)
       (exists? js/WebGPU)))

defn get-gpu-info []
  "Get information about the GPU and WebGPU support"
  (let [info {:supported (check-webgpu-support)
              :adapter nil
              :device nil}]
    (when (check-webgpu-support)
      (-> (js/navigator.gpu.requestAdapter)
          (.then (fn [adapter]
                   (swap! info assoc :adapter {:name (.-name adapter)
                                               :vendor (.-vendor adapter)})
                   (-> (.requestDevice adapter)
                       (.then (fn [device]
                                (swap! info assoc :device {:name (.-name device)
                                                           :limits (js->clj (.-limits device))})
                                info)))))))
    info)))

(defn log-gpu-info []
  "Log GPU information to console and Portal"
  (-> (get-gpu-info)
      (.then (fn [info]
               (js/console.log "GPU Info:" info)
               (portal/tap> {:type :gpu-info
                             :info info
                             :timestamp (js/Date.now)})))))
