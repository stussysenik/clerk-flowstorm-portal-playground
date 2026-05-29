// physics_compute.wgsl
// WebGPU Shading Language (WGSL) compute shader for physics simulation
//
// This shader runs on the GPU and updates particle physics in parallel
//
// Usage:
// 1. Create a compute pipeline with this shader
// 2. Dispatch with appropriate workgroup sizes
// 3. Bind particle buffers to binding(0)

// Struct for a single particle
struct Particle {
    position: vec4<f32>,
    velocity: vec4<f32>,
    acceleration: vec4<f32>,
    mass: f32,
    restitution: f32,
    padding: vec2<f32>,
};

// Constants
const GRAVITY: f32 = -9.8;
const FRICTION: f32 = 0.1;
const RESTITUTION: f32 = 0.8;
const BOUNDARY: f32 = 5.0;
const DT: f32 = 0.016; // Fixed delta time

// Binding for particle storage buffer
@group(0) @binding(0)
var<storage, read_write> particles: array<Particle>;

// Optional: Uniform for delta time
@group(0) @binding(1)
var<uniform> params: struct {
    dt: f32,
    gravity_scale: f32,
    boundaries: vec4<f32>, // x_min, x_max, y_min, y_max, z_min, z_max
};

// Main compute shader entry point
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) global_id: vec3<u32>) {
    let idx = global_id.x;
    
    // Check if we're within bounds
    if (idx >= arrayLength(&particles)) {
        return;
    }
    
    // Load particle
    var particle = particles[idx];
    
    // Use uniform dt if available, otherwise use fixed DT
    let dt = params.dt;
    
    // ============================================================
    // PHYSICS CALCULATIONS
    // ============================================================
    
    // Apply gravity (scaled by gravity_scale)
    particle.acceleration.y += GRAVITY * params.gravity_scale * 0.001;
    
    // Update velocity
    particle.velocity += particle.acceleration * dt;
    
    // Apply friction
    let friction_factor = 1.0 - (FRICTION * dt);
    particle.velocity *= friction_factor;
    
    // Update position (Euler integration)
    particle.position.xyz += particle.velocity.xyz * dt;
    
    // Apply boundary constraints
    let min_x = params.boundaries.x;
    let max_x = params.boundaries.y;
    let min_y = params.boundaries.z;
    let max_y = params.boundaries.w;
    
    // X-axis constraints
    if (particle.position.x > max_x) {
        particle.position.x = max_x;
        particle.velocity.x *= -RESTITUTION;
    } else if (particle.position.x < min_x) {
        particle.position.x = min_x;
        particle.velocity.x *= -RESTITUTION;
    }
    
    // Y-axis constraints
    if (particle.position.y > max_y) {
        particle.position.y = max_y;
        particle.velocity.y *= -RESTITUTION;
    } else if (particle.position.y < min_y) {
        particle.position.y = min_y;
        particle.velocity.y *= -RESTITUTION;
    }
    
    // Z-axis constraints (using fixed boundaries)
    if (particle.position.z > BOUNDARY) {
        particle.position.z = BOUNDARY;
        particle.velocity.z *= -RESTITUTION;
    } else if (particle.position.z < -BOUNDARY) {
        particle.position.z = -BOUNDARY;
        particle.velocity.z *= -RESTITUTION;
    }
    
    // Reset acceleration after applying it
    particle.acceleration = vec4<f32>(0.0);
    
    // Store particle back
    particles[idx] = particle;
}

// ============================================================
// ALTERNATIVE VERSION: With particle-to-particle collisions
// ============================================================
//
// This version checks for collisions between nearby particles
// Note: This is more expensive and requires careful workgroup sizing
//
// @compute @workgroup_size(8, 8, 1)
// fn main_collisions(@builtin(global_invocation_id) global_id: vec3<u32>) {
//     let idx = global_id.x + global_id.y * 64;
//     
//     if (idx >= arrayLength(&particles)) {
//         return;
//     }
//     
//     var particle = particles[idx];
//     let particle_pos = particle.position.xyz;
//     
//     // Check for collisions with nearby particles
//     for (var i: u32 = 0; i < 64; i = i + 1u) {
//         for (var j: u32 = 0; j < 64; j = j + 1u) {
//             let other_idx = i + j * 64;
//             if (other_idx >= arrayLength(&particles) || other_idx == idx) {
//                 continue;
//             }
//             
//             let other_particle = particles[other_idx];
//             let other_pos = other_particle.position.xyz;
//             
//             let distance = vec3<f32>(other_pos - particle_pos);
//             let dist_sq = dot(distance, distance);
//             
//             // If particles are too close (radius = 0.5 each, so collision at 1.0 distance)
//             if (dist_sq < 1.0) {
//                 let normal = normalize(distance);
//                 let relative_velocity = other_particle.velocity.xyz - particle.velocity.xyz;
//                 let impulse = dot(relative_velocity, normal) * (1.0 + RESTITUTION);
//                 
//                 particle.velocity.xyz += impulse * normal / particle.mass;
//             }
//         }
//     }
//     
//     particles[idx] = particle;
// }
