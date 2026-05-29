-- ada_physics.adb
-- ADA physics simulation compiled to WASM for the 3D Flow-State project
--
-- This demonstrates how to write physics in ADA and call it from ClojureScript
--
-- Compilation:
-- gnatmake -P ada_physics.gpr -XGNAT_TARGET=wasm
-- Or with Alire: alr build -- -target wasm

with Ada.Numerics; use Ada.Numerics;

package body Ada_Physics is

   -- Type definitions
   type Physics_State is record
      Position_X : Float_64;
      Position_Y : Float_64;
      Position_Z : Float_64;
      
      Velocity_X : Float_64;
      Velocity_Y : Float_64;
      Velocity_Z : Float_64;
      
      Acceleration_X : Float_64;
      Acceleration_Y : Float_64;
      Acceleration_Z : Float_64;
      
      Mass : Float_64;
      Restitution : Float_64;
   end record;

   -- Constants
   Gravity : constant Float_64 := -9.8;

   -- Function to initialize a physics state
   function Init_Physics_State return Integer is
      State_Ptr : Integer;
      State : Physics_State;
   begin
      -- Initialize state
      State := (
         Position_X => 0.0,
         Position_Y => 0.0,
         Position_Z => 0.0,
         
         Velocity_X => 0.01,
         Velocity_Y => 0.02,
         Velocity_Z => 0.0,
         
         Acceleration_X => 0.0,
         Acceleration_Y => -0.001,
         Acceleration_Z => 0.0,
         
         Mass => 1.0,
         Restitution => 0.8
      );
      
      -- Allocate memory and return pointer
      -- (In actual WASM, this would use WASM memory allocation)
      State_Ptr := To_Integer(State'Address);
      return State_Ptr;
   end Init_Physics_State;

   -- Function to update physics state
   procedure Update_Physics (State_Ptr : Integer; Delta_Time : Float_64) is
      State : Physics_State with Address => To_Address(State_Ptr);
   begin
      -- Apply gravity
      State.Acceleration_Y := State.Acceleration_Y + Gravity * 0.001;
      
      -- Update velocity
      State.Velocity_X := State.Velocity_X + State.Acceleration_X * Delta_Time;
      State.Velocity_Y := State.Velocity_Y + State.Acceleration_Y * Delta_Time;
      State.Velocity_Z := State.Velocity_Z + State.Acceleration_Z * Delta_Time;
      
      -- Apply friction
      declare
         Friction : constant Float_64 := 0.1;
         Friction_Factor : Float_64;
      begin
         Friction_Factor := 1.0 - (Friction * Delta_Time);
         State.Velocity_X := State.Velocity_X * Friction_Factor;
         State.Velocity_Y := State.Velocity_Y * Friction_Factor;
         State.Velocity_Z := State.Velocity_Z * Friction_Factor;
      end;
      
      -- Update position (Euler integration)
      State.Position_X := State.Position_X + State.Velocity_X * Delta_Time;
      State.Position_Y := State.Position_Y + State.Velocity_Y * Delta_Time;
      State.Position_Z := State.Position_Z + State.Velocity_Z * Delta_Time;
      
      -- Apply boundary constraints
      if State.Position_X > 5.0 then
         State.Position_X := 5.0;
         State.Velocity_X := State.Velocity_X * -0.8;
      elsif State.Position_X < -5.0 then
         State.Position_X := -5.0;
         State.Velocity_X := State.Velocity_X * -0.8;
      end if;
      
      if State.Position_Y > 5.0 then
         State.Position_Y := 5.0;
         State.Velocity_Y := State.Velocity_Y * -0.8;
      elsif State.Position_Y < -5.0 then
         State.Position_Y := -5.0;
         State.Velocity_Y := State.Velocity_Y * -0.8;
      end if;
      
      if State.Position_Z > 5.0 then
         State.Position_Z := 5.0;
         State.Velocity_Z := State.Velocity_Z * -0.8;
      elsif State.Position_Z < -5.0 then
         State.Position_Z := -5.0;
         State.Velocity_Z := State.Velocity_Z * -0.8;
      end if;
      
   end Update_Physics;

   -- Function to get position as array
   function Get_Position (State_Ptr : Integer) return Integer is
      State : Physics_State with Address => To_Address(State_Ptr);
      Position_Array : array(0..2) of Float_64;
      Position_Ptr : Integer;
   begin
      Position_Array := (State.Position_X, State.Position_Y, State.Position_Z);
      Position_Ptr := To_Integer(Position_Array'Address);
      return Position_Ptr;
   end Get_Position;

   -- Function to get velocity as array
   function Get_Velocity (State_Ptr : Integer) return Integer is
      State : Physics_State with Address => To_Address(State_Ptr);
      Velocity_Array : array(0..2) of Float_64;
      Velocity_Ptr : Integer;
   begin
      Velocity_Array := (State.Velocity_X, State.Velocity_Y, State.Velocity_Z);
      Velocity_Ptr := To_Integer(Velocity_Array'Address);
      return Velocity_Ptr;
   end Get_Velocity;

   -- Function to free physics state
   procedure Free_Physics_State (State_Ptr : Integer) is
   begin
      -- In actual WASM, this would call the free function
      null;
   end Free_Physics_State;

end Ada_Physics;
