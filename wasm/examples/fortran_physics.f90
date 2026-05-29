! fortran_physics.f90
! Fortran physics simulation compiled to WASM for the 3D Flow-State project
!
! This demonstrates how to write physics in Fortran and call it from ClojureScript
!
! Compilation:
! lfortran fortran_physics.f90 --target wasm
! Or with Flang (experimental WASM support)

module fortran_physics
  use, intrinsic :: iso_c_binding
  implicit none
  
  ! Constants
  real(8), parameter :: GRAVITY = -9.8d0
  real(8), parameter :: FRICTION = 0.1d0
  real(8), parameter :: RESTITUTION = 0.8d0
  real(8), parameter :: BOUNDARY = 5.0d0
  
  ! Physics state type
  type, bind(c) :: physics_state
     real(8) :: position(3)
     real(8) :: velocity(3)
     real(8) :: acceleration(3)
     real(8) :: mass
     real(8) :: restitution
  end type physics_state

contains

  ! Initialize a physics state
  function init_physics_state() result(state_ptr) bind(c, name='init_physics_state')
    type(physics_state), target :: state
    type(c_ptr) :: state_ptr
    
    allocate(state)
    
    ! Initialize state
    state%position = [0.0d0, 0.0d0, 0.0d0]
    state%velocity = [0.01d0, 0.02d0, 0.0d0]
    state%acceleration = [0.0d0, -0.001d0, 0.0d0]
    state%mass = 1.0d0
    state%restitution = 0.8d0
    
    state_ptr = c_loc(state)
  end function init_physics_state

  ! Update physics state
  subroutine update_physics(state_ptr, dt) bind(c, name='update_physics')
    type(c_ptr), intent(in) :: state_ptr
    real(8), intent(in) :: dt
    type(physics_state), pointer :: state
    real(8) :: friction_factor
    
    call c_f_pointer(state_ptr, state)
    
    ! Apply gravity
    state%acceleration(2) = state%acceleration(2) + GRAVITY * 0.001d0
    
    ! Update velocity
    state%velocity(1) = state%velocity(1) + state%acceleration(1) * dt
    state%velocity(2) = state%velocity(2) + state%acceleration(2) * dt
    state%velocity(3) = state%velocity(3) + state%acceleration(3) * dt
    
    ! Apply friction
    friction_factor = 1.0d0 - (FRICTION * dt)
    state%velocity = state%velocity * friction_factor
    
    ! Update position (Euler integration)
    state%position(1) = state%position(1) + state%velocity(1) * dt
    state%position(2) = state%position(2) + state%velocity(2) * dt
    state%position(3) = state%position(3) + state%velocity(3) * dt
    
    ! Apply boundary constraints
    if (state%position(1) > BOUNDARY) then
       state%position(1) = BOUNDARY
       state%velocity(1) = state%velocity(1) * (-RESTITUTION)
    else if (state%position(1) < -BOUNDARY) then
       state%position(1) = -BOUNDARY
       state%velocity(1) = state%velocity(1) * (-RESTITUTION)
    end if
    
    if (state%position(2) > BOUNDARY) then
       state%position(2) = BOUNDARY
       state%velocity(2) = state%velocity(2) * (-RESTITUTION)
    else if (state%position(2) < -BOUNDARY) then
       state%position(2) = -BOUNDARY
       state%velocity(2) = state%velocity(2) * (-RESTITUTION)
    end if
    
    if (state%position(3) > BOUNDARY) then
       state%position(3) = BOUNDARY
       state%velocity(3) = state%velocity(3) * (-RESTITUTION)
    else if (state%position(3) < -BOUNDARY) then
       state%position(3) = -BOUNDARY
       state%velocity(3) = state%velocity(3) * (-RESTITUTION)
    end if
  end subroutine update_physics

  ! Get position as array
  function get_position(state_ptr) result(pos_ptr) bind(c, name='get_position')
    type(c_ptr), intent(in) :: state_ptr
    type(c_ptr) :: pos_ptr
    type(physics_state), pointer :: state
    
    call c_f_pointer(state_ptr, state)
    pos_ptr = c_loc(state%position)
  end function get_position

  ! Get velocity as array
  function get_velocity(state_ptr) result(vel_ptr) bind(c, name='get_velocity')
    type(c_ptr), intent(in) :: state_ptr
    type(c_ptr) :: vel_ptr
    type(physics_state), pointer :: state
    
    call c_f_pointer(state_ptr, state)
    vel_ptr = c_loc(state%velocity)
  end function get_velocity

  ! Free physics state
  subroutine free_physics_state(state_ptr) bind(c, name='free_physics_state')
    type(c_ptr), intent(in) :: state_ptr
    type(physics_state), pointer :: state
    
    call c_f_pointer(state_ptr, state)
    if (associated(state)) then
       deallocate(state)
    end if
  end subroutine free_physics_state

  ! Batch update multiple physics states
  subroutine update_physics_batch(states_ptr, count, dt) bind(c, name='update_physics_batch')
    type(c_ptr), intent(in) :: states_ptr
    integer(c_int), intent(in) :: count
    real(8), intent(in) :: dt
    type(physics_state), pointer :: states(:)
    integer :: i
    real(8) :: friction_factor
    
    call c_f_pointer(states_ptr, states, [count])
    friction_factor = 1.0d0 - (FRICTION * dt)
    
    do i = 1, count
       ! Apply gravity
       states(i)%acceleration(2) = states(i)%acceleration(2) + GRAVITY * 0.001d0
       
       ! Update velocity
       states(i)%velocity = states(i)%velocity + states(i)%acceleration * dt
       
       ! Apply friction
       states(i)%velocity = states(i)%velocity * friction_factor
       
       ! Update position
       states(i)%position = states(i)%position + states(i)%velocity * dt
       
       ! Apply boundary constraints
       where (states(i)%position > BOUNDARY)
          states(i)%position = BOUNDARY
          states(i)%velocity = states(i)%velocity * (-RESTITUTION)
       elsewhere (states(i)%position < -BOUNDARY)
          states(i)%position = -BOUNDARY
          states(i)%velocity = states(i)%velocity * (-RESTITUTION)
       end where
    end do
  end subroutine update_physics_batch

end module fortran_physics
