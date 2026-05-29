goog.provide('clerk_flowstorm_portal_playground.physics');
goog.scope(function(){
  clerk_flowstorm_portal_playground.physics.goog$module$goog$object = goog.module.get('goog.object');
});
clerk_flowstorm_portal_playground.physics.random_uuid = (function clerk_flowstorm_portal_playground$physics$random_uuid(){
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(clerk_flowstorm_portal_playground.physics.goog$module$goog$object.get(crypto.randomUUID(),"toString"));
});
clerk_flowstorm_portal_playground.physics.initial_state = (function clerk_flowstorm_portal_playground$physics$initial_state(){

return cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"mass","mass",-2138950046),new cljs.core.Keyword(null,"rotation","rotation",-1728051644),new cljs.core.Keyword(null,"roughness","roughness",1590413194),new cljs.core.Keyword(null,"restitution","restitution",364735539),new cljs.core.Keyword(null,"position","position",-2011731912),new cljs.core.Keyword(null,"metalness","metalness",-1165902152),new cljs.core.Keyword(null,"uuid","uuid",-2145095719),new cljs.core.Keyword(null,"acceleration","acceleration",-1213888421),new cljs.core.Keyword(null,"angular-velocity","angular-velocity",1112255195),new cljs.core.Keyword(null,"velocity","velocity",-581524355)],[1.0,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),(0),new cljs.core.Keyword(null,"y","y",-1757859776),(0),new cljs.core.Keyword(null,"z","z",-789527183),(0)], null),0.3,0.8,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),(0),new cljs.core.Keyword(null,"y","y",-1757859776),(0),new cljs.core.Keyword(null,"z","z",-789527183),(0)], null),0.6,clerk_flowstorm_portal_playground.physics.random_uuid(),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),(0),new cljs.core.Keyword(null,"y","y",-1757859776),-0.001,new cljs.core.Keyword(null,"z","z",-789527183),(0)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),0.005,new cljs.core.Keyword(null,"y","y",-1757859776),0.01,new cljs.core.Keyword(null,"z","z",-789527183),(0)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),0.01,new cljs.core.Keyword(null,"y","y",-1757859776),0.02,new cljs.core.Keyword(null,"z","z",-789527183),(0)], null)]);
});
clerk_flowstorm_portal_playground.physics.calculate_gravity = (function clerk_flowstorm_portal_playground$physics$calculate_gravity(state,dt){
var gravity = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"x","x",2099068185),(0),new cljs.core.Keyword(null,"y","y",-1757859776),-0.0098,new cljs.core.Keyword(null,"z","z",-789527183),(0)], null);
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(state,new cljs.core.Keyword(null,"velocity","velocity",-581524355),(function (p1__6046_SHARP_){
return cljs.core.merge_with.cljs$core$IFn$_invoke$arity$variadic(cljs.core._PLUS_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([p1__6046_SHARP_,gravity], 0));
}));
});
clerk_flowstorm_portal_playground.physics.calculate_friction = (function clerk_flowstorm_portal_playground$physics$calculate_friction(state,dt,friction_coefficient){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(state,new cljs.core.Keyword(null,"velocity","velocity",-581524355),(function (p1__6047_SHARP_){
return cljs.core.merge_with.cljs$core$IFn$_invoke$arity$variadic(cljs.core._STAR_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([p1__6047_SHARP_,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2((3),((1) - (friction_coefficient * dt)))], 0));
}));
});
clerk_flowstorm_portal_playground.physics.apply_constraints = (function clerk_flowstorm_portal_playground$physics$apply_constraints(state,bounds){
var map__6051 = bounds;
var map__6051__$1 = cljs.core.__destructure_map(map__6051);
var min_x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6051__$1,new cljs.core.Keyword(null,"min-x","min-x",-1544012261));
var max_x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6051__$1,new cljs.core.Keyword(null,"max-x","max-x",1609536425));
var min_y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6051__$1,new cljs.core.Keyword(null,"min-y","min-y",-1969872948));
var max_y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6051__$1,new cljs.core.Keyword(null,"max-y","max-y",1525628082));
var min_z = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6051__$1,new cljs.core.Keyword(null,"min-z","min-z",-1645757819));
var max_z = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6051__$1,new cljs.core.Keyword(null,"max-z","max-z",1512577948));
var map__6052 = state;
var map__6052__$1 = cljs.core.__destructure_map(map__6052);
var position = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6052__$1,new cljs.core.Keyword(null,"position","position",-2011731912));
var velocity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6052__$1,new cljs.core.Keyword(null,"velocity","velocity",-581524355));
var G__6053 = state;
var G__6053__$1 = (((((new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(position) > max_x)) || ((new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(position) < min_x))))?cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(G__6053,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"position","position",-2011731912),new cljs.core.Keyword(null,"x","x",2099068185)], null),(function (p1__6048_SHARP_){
var G__6054 = p1__6048_SHARP_;
var G__6054__$1 = (((p1__6048_SHARP_ > max_x))?(max_x.cljs$core$IFn$_invoke$arity$1 ? max_x.cljs$core$IFn$_invoke$arity$1(G__6054) : max_x.call(null,G__6054)):G__6054);
if((p1__6048_SHARP_ < min_x)){
return (min_x.cljs$core$IFn$_invoke$arity$1 ? min_x.cljs$core$IFn$_invoke$arity$1(G__6054__$1) : min_x.call(null,G__6054__$1));
} else {
return G__6054__$1;
}
})),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"velocity","velocity",-581524355),new cljs.core.Keyword(null,"x","x",2099068185)], null),cljs.core._STAR_,-0.8):G__6053);
var G__6053__$2 = (((((new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(position) > max_y)) || ((new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(position) < min_y))))?cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(G__6053__$1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"position","position",-2011731912),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(function (p1__6049_SHARP_){
var G__6055 = p1__6049_SHARP_;
var G__6055__$1 = (((p1__6049_SHARP_ > max_y))?(max_y.cljs$core$IFn$_invoke$arity$1 ? max_y.cljs$core$IFn$_invoke$arity$1(G__6055) : max_y.call(null,G__6055)):G__6055);
if((p1__6049_SHARP_ < min_y)){
return (min_y.cljs$core$IFn$_invoke$arity$1 ? min_y.cljs$core$IFn$_invoke$arity$1(G__6055__$1) : min_y.call(null,G__6055__$1));
} else {
return G__6055__$1;
}
})),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"velocity","velocity",-581524355),new cljs.core.Keyword(null,"y","y",-1757859776)], null),cljs.core._STAR_,-0.8):G__6053__$1);
if((((new cljs.core.Keyword(null,"z","z",-789527183).cljs$core$IFn$_invoke$arity$1(position) > max_z)) || ((new cljs.core.Keyword(null,"z","z",-789527183).cljs$core$IFn$_invoke$arity$1(position) < min_z)))){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(G__6053__$2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"position","position",-2011731912),new cljs.core.Keyword(null,"z","z",-789527183)], null),(function (p1__6050_SHARP_){
var G__6056 = p1__6050_SHARP_;
var G__6056__$1 = (((p1__6050_SHARP_ > max_z))?(max_z.cljs$core$IFn$_invoke$arity$1 ? max_z.cljs$core$IFn$_invoke$arity$1(G__6056) : max_z.call(null,G__6056)):G__6056);
if((p1__6050_SHARP_ < min_z)){
return (min_z.cljs$core$IFn$_invoke$arity$1 ? min_z.cljs$core$IFn$_invoke$arity$1(G__6056__$1) : min_z.call(null,G__6056__$1));
} else {
return G__6056__$1;
}
})),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"velocity","velocity",-581524355),new cljs.core.Keyword(null,"z","z",-789527183)], null),cljs.core._STAR_,-0.8);
} else {
return G__6053__$2;
}
});
clerk_flowstorm_portal_playground.physics.update_rotation = (function clerk_flowstorm_portal_playground$physics$update_rotation(state,dt){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(state,new cljs.core.Keyword(null,"rotation","rotation",-1728051644),(function (p1__6057_SHARP_){
return cljs.core.merge_with.cljs$core$IFn$_invoke$arity$variadic(cljs.core._PLUS_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([p1__6057_SHARP_,new cljs.core.Keyword(null,"angular-velocity","angular-velocity",1112255195).cljs$core$IFn$_invoke$arity$1(state)], 0));
}));
});
clerk_flowstorm_portal_playground.physics.update_position = (function clerk_flowstorm_portal_playground$physics$update_position(state,dt){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(state,new cljs.core.Keyword(null,"position","position",-2011731912),(function (p1__6058_SHARP_){
return cljs.core.merge_with.cljs$core$IFn$_invoke$arity$variadic(cljs.core._PLUS_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([p1__6058_SHARP_,new cljs.core.Keyword(null,"velocity","velocity",-581524355).cljs$core$IFn$_invoke$arity$1(state)], 0));
}));
});
clerk_flowstorm_portal_playground.physics.update_physics = (function clerk_flowstorm_portal_playground$physics$update_physics(state,dt){
return clerk_flowstorm_portal_playground.physics.apply_constraints(clerk_flowstorm_portal_playground.physics.update_position(clerk_flowstorm_portal_playground.physics.update_rotation(clerk_flowstorm_portal_playground.physics.calculate_friction(clerk_flowstorm_portal_playground.physics.calculate_gravity(state,dt),dt,0.1),dt),dt),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"min-x","min-x",-1544012261),(-5),new cljs.core.Keyword(null,"max-x","max-x",1609536425),(5),new cljs.core.Keyword(null,"min-y","min-y",-1969872948),(-5),new cljs.core.Keyword(null,"max-y","max-y",1525628082),(5),new cljs.core.Keyword(null,"min-z","min-z",-1645757819),(-5),new cljs.core.Keyword(null,"max-z","max-z",1512577948),(5)], null));
});
clerk_flowstorm_portal_playground.physics.vector_length = (function clerk_flowstorm_portal_playground$physics$vector_length(p__6059){
var map__6060 = p__6059;
var map__6060__$1 = cljs.core.__destructure_map(map__6060);
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6060__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6060__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var z = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__6060__$1,new cljs.core.Keyword(null,"z","z",-789527183));
return Math.sqrt((((x * x) + (y * y)) + (z * z)));
});
clerk_flowstorm_portal_playground.physics.vector_normalize = (function clerk_flowstorm_portal_playground$physics$vector_normalize(v){
var len = clerk_flowstorm_portal_playground.physics.vector_length(v);
if((len === (0))){
return v;
} else {
return cljs.core.update_vals(v,(function (p1__6061_SHARP_){
return (p1__6061_SHARP_ / len);
}));
}
});
clerk_flowstorm_portal_playground.physics.vector_distance = (function clerk_flowstorm_portal_playground$physics$vector_distance(p1,p2){
return clerk_flowstorm_portal_playground.physics.vector_length(cljs.core.merge_with.cljs$core$IFn$_invoke$arity$variadic(cljs.core._,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([p1,p2], 0)));
});

//# sourceMappingURL=clerk_flowstorm_portal_playground.physics.js.map
