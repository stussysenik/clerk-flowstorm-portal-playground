goog.provide('clerk_flowstorm_portal_playground.scene');
var module$node_modules$react$index=shadow.js.require("module$node_modules$react$index", {});
var module$node_modules$react_dom$client=shadow.js.require("module$node_modules$react_dom$client", {});
var module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs=shadow.js.require("module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs", {});
var module$node_modules$$react_three$drei$index_cjs=shadow.js.require("module$node_modules$$react_three$drei$index_cjs", {});
var module$node_modules$three$build$three_cjs=shadow.js.require("module$node_modules$three$build$three_cjs", {});
clerk_flowstorm_portal_playground.scene.physics_state = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(clerk_flowstorm_portal_playground.physics.initial_state());
cljs.core.PersistentVector.EMPTY;
var mesh_ref_6062 = module$node_modules$react$index.useRef(null);
var state_6063 = cljs.core.deref(clerk_flowstorm_portal_playground.scene.physics_state);
module$node_modules$react$index.useEffect((function (){
var temp__5804__auto___6064 = mesh_ref_6062.current();
if(cljs.core.truth_(temp__5804__auto___6064)){
var mesh_6065 = temp__5804__auto___6064;
var pos_6066 = new cljs.core.Keyword(null,"position","position",-2011731912).cljs$core$IFn$_invoke$arity$1(state_6063);
var rot_6067 = new cljs.core.Keyword(null,"rotation","rotation",-1728051644).cljs$core$IFn$_invoke$arity$1(state_6063);
(mesh_6065.position = (new module$node_modules$three$build$three_cjs.Vector3(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos_6066),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos_6066),new cljs.core.Keyword(null,"z","z",-789527183).cljs$core$IFn$_invoke$arity$1(pos_6066))));

(mesh_6065.rotation = (new module$node_modules$three$build$three_cjs.Euler(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(rot_6067),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(rot_6067),new cljs.core.Keyword(null,"z","z",-789527183).cljs$core$IFn$_invoke$arity$1(rot_6067))));
} else {
}

return [];
}),[]);

module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs.createElement(module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs.mesh,({"ref": mesh_ref_6062, "castShadow": true, "receiveShadow": true}),module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs.createElement(module$node_modules$three$build$three_cjs.BoxGeometry,({"args": [(1),(1),(1)]})),module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs.createElement(module$node_modules$three$build$three_cjs.MeshStandardMaterial,({"color": "#40e0d0"})));
cljs.core.PersistentVector.EMPTY;
module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs.useFrame((function (state,delta){
var dt = (delta / (1000));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(clerk_flowstorm_portal_playground.scene.physics_state,clerk_flowstorm_portal_playground.physics.update_physics,dt);
}));
module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs.createElement(module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs.group,module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs.createElement(module$node_modules$$react_three$drei$index_cjs.OrbitControls),module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs.createElement(module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs.ambientLight,({"intensity": 0.4})),module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs.createElement(module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs.directionalLight,({"position": [(10),(10),(5)]})),module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs.createElement(module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs.mesh,({"rotation": [-1.5708,(0),(0)], "position": [(0),(-5),(0)]}),module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs.createElement(module$node_modules$three$build$three_cjs.PlaneGeometry,({"args": [(50),(50)]})),module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs.createElement(module$node_modules$three$build$three_cjs.MeshStandardMaterial,({"color": "#111"}))),module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs.createElement(clerk_flowstorm_portal_playground.scene.PhysicsCube),cljs.core.defn,clerk_flowstorm_portal_playground.scene.init_scene_BANG_,cljs.core.PersistentVector.EMPTY,(function (){var temp__5804__auto__ = document.getElementById("app");
if(cljs.core.truth_(temp__5804__auto__)){
var root_el = temp__5804__auto__;
var root = module$node_modules$react_dom$client.createRoot(root_el);
return root.render(module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs.createElement(module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs.Canvas,({"shadows": true, "camera": ({"position": [(0),(5),(15)], "fov": (50)}), "style": ({"background": "linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 50%, #16213e 100%)"})}),module$node_modules$$react_three$fiber$dist$react_three_fiber_cjs.createElement(clerk_flowstorm_portal_playground.scene.MainScene)));
} else {
return null;
}
})(),cljs.core.defn,clerk_flowstorm_portal_playground.scene.main,cljs.core.PersistentVector.EMPTY,(clerk_flowstorm_portal_playground.scene.init_scene_BANG_.cljs$core$IFn$_invoke$arity$0 ? clerk_flowstorm_portal_playground.scene.init_scene_BANG_.cljs$core$IFn$_invoke$arity$0() : clerk_flowstorm_portal_playground.scene.init_scene_BANG_.call(null)));

//# sourceMappingURL=clerk_flowstorm_portal_playground.scene.js.map
