goog.provide('shadow.remote.runtime.tap_support');
shadow.remote.runtime.tap_support.tap_subscribe = (function shadow$remote$runtime$tap_support$tap_subscribe(p__17466,p__17467){
var map__17468 = p__17466;
var map__17468__$1 = cljs.core.__destructure_map(map__17468);
var svc = map__17468__$1;
var subs_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17468__$1,new cljs.core.Keyword(null,"subs-ref","subs-ref",-1355989911));
var obj_support = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17468__$1,new cljs.core.Keyword(null,"obj-support","obj-support",1522559229));
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17468__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var map__17469 = p__17467;
var map__17469__$1 = cljs.core.__destructure_map(map__17469);
var msg = map__17469__$1;
var from = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17469__$1,new cljs.core.Keyword(null,"from","from",1815293044));
var summary = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17469__$1,new cljs.core.Keyword(null,"summary","summary",380847952));
var history__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17469__$1,new cljs.core.Keyword(null,"history","history",-247395220));
var num = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__17469__$1,new cljs.core.Keyword(null,"num","num",1985240673),(10));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(subs_ref,cljs.core.assoc,from,msg);

if(cljs.core.truth_(history__$1)){
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"tap-subscribed","tap-subscribed",-1882247432),new cljs.core.Keyword(null,"history","history",-247395220),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (oid){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"oid","oid",-768692334),oid,new cljs.core.Keyword(null,"summary","summary",380847952),shadow.remote.runtime.obj_support.obj_describe_STAR_(obj_support,oid)], null);
}),shadow.remote.runtime.obj_support.get_tap_history(obj_support,num)))], null));
} else {
return null;
}
});
shadow.remote.runtime.tap_support.tap_unsubscribe = (function shadow$remote$runtime$tap_support$tap_unsubscribe(p__17485,p__17486){
var map__17487 = p__17485;
var map__17487__$1 = cljs.core.__destructure_map(map__17487);
var subs_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17487__$1,new cljs.core.Keyword(null,"subs-ref","subs-ref",-1355989911));
var map__17488 = p__17486;
var map__17488__$1 = cljs.core.__destructure_map(map__17488);
var from = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17488__$1,new cljs.core.Keyword(null,"from","from",1815293044));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(subs_ref,cljs.core.dissoc,from);
});
shadow.remote.runtime.tap_support.request_tap_history = (function shadow$remote$runtime$tap_support$request_tap_history(p__17489,p__17490){
var map__17491 = p__17489;
var map__17491__$1 = cljs.core.__destructure_map(map__17491);
var obj_support = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17491__$1,new cljs.core.Keyword(null,"obj-support","obj-support",1522559229));
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17491__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var map__17492 = p__17490;
var map__17492__$1 = cljs.core.__destructure_map(map__17492);
var msg = map__17492__$1;
var num = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__17492__$1,new cljs.core.Keyword(null,"num","num",1985240673),(10));
var tap_ids = shadow.remote.runtime.obj_support.get_tap_history(obj_support,num);
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"tap-history","tap-history",-282803347),new cljs.core.Keyword(null,"oids","oids",-1580877688),tap_ids], null));
});
shadow.remote.runtime.tap_support.tool_disconnect = (function shadow$remote$runtime$tap_support$tool_disconnect(p__17493,tid){
var map__17494 = p__17493;
var map__17494__$1 = cljs.core.__destructure_map(map__17494);
var svc = map__17494__$1;
var subs_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17494__$1,new cljs.core.Keyword(null,"subs-ref","subs-ref",-1355989911));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(subs_ref,cljs.core.dissoc,tid);
});
shadow.remote.runtime.tap_support.start = (function shadow$remote$runtime$tap_support$start(runtime,obj_support){
var subs_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var tap_fn = (function shadow$remote$runtime$tap_support$start_$_runtime_tap(obj){
if((!((obj == null)))){
var oid = shadow.remote.runtime.obj_support.register(obj_support,obj,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"from","from",1815293044),new cljs.core.Keyword(null,"tap","tap",-1086702463)], null));
var seq__17501 = cljs.core.seq(cljs.core.deref(subs_ref));
var chunk__17502 = null;
var count__17503 = (0);
var i__17504 = (0);
while(true){
if((i__17504 < count__17503)){
var vec__17517 = chunk__17502.cljs$core$IIndexed$_nth$arity$2(null,i__17504);
var tid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17517,(0),null);
var tap_config = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17517,(1),null);
shadow.remote.runtime.api.relay_msg(runtime,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"tap","tap",-1086702463),new cljs.core.Keyword(null,"to","to",192099007),tid,new cljs.core.Keyword(null,"oid","oid",-768692334),oid], null));


var G__17526 = seq__17501;
var G__17527 = chunk__17502;
var G__17528 = count__17503;
var G__17529 = (i__17504 + (1));
seq__17501 = G__17526;
chunk__17502 = G__17527;
count__17503 = G__17528;
i__17504 = G__17529;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__17501);
if(temp__5804__auto__){
var seq__17501__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__17501__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__17501__$1);
var G__17530 = cljs.core.chunk_rest(seq__17501__$1);
var G__17531 = c__5525__auto__;
var G__17532 = cljs.core.count(c__5525__auto__);
var G__17533 = (0);
seq__17501 = G__17530;
chunk__17502 = G__17531;
count__17503 = G__17532;
i__17504 = G__17533;
continue;
} else {
var vec__17521 = cljs.core.first(seq__17501__$1);
var tid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17521,(0),null);
var tap_config = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__17521,(1),null);
shadow.remote.runtime.api.relay_msg(runtime,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"tap","tap",-1086702463),new cljs.core.Keyword(null,"to","to",192099007),tid,new cljs.core.Keyword(null,"oid","oid",-768692334),oid], null));


var G__17534 = cljs.core.next(seq__17501__$1);
var G__17535 = null;
var G__17536 = (0);
var G__17537 = (0);
seq__17501 = G__17534;
chunk__17502 = G__17535;
count__17503 = G__17536;
i__17504 = G__17537;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}
});
var svc = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime,new cljs.core.Keyword(null,"obj-support","obj-support",1522559229),obj_support,new cljs.core.Keyword(null,"tap-fn","tap-fn",1573556461),tap_fn,new cljs.core.Keyword(null,"subs-ref","subs-ref",-1355989911),subs_ref], null);
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.remote.runtime.tap-support","ext","shadow.remote.runtime.tap-support/ext",1019069674),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"tap-subscribe","tap-subscribe",411179050),(function (p1__17495_SHARP_){
return shadow.remote.runtime.tap_support.tap_subscribe(svc,p1__17495_SHARP_);
}),new cljs.core.Keyword(null,"tap-unsubscribe","tap-unsubscribe",1183890755),(function (p1__17496_SHARP_){
return shadow.remote.runtime.tap_support.tap_unsubscribe(svc,p1__17496_SHARP_);
}),new cljs.core.Keyword(null,"request-tap-history","request-tap-history",-670837812),(function (p1__17497_SHARP_){
return shadow.remote.runtime.tap_support.request_tap_history(svc,p1__17497_SHARP_);
})], null),new cljs.core.Keyword(null,"on-tool-disconnect","on-tool-disconnect",693464366),(function (p1__17498_SHARP_){
return shadow.remote.runtime.tap_support.tool_disconnect(svc,p1__17498_SHARP_);
})], null));

cljs.core.add_tap(tap_fn);

return svc;
});
shadow.remote.runtime.tap_support.stop = (function shadow$remote$runtime$tap_support$stop(p__17524){
var map__17525 = p__17524;
var map__17525__$1 = cljs.core.__destructure_map(map__17525);
var svc = map__17525__$1;
var tap_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17525__$1,new cljs.core.Keyword(null,"tap-fn","tap-fn",1573556461));
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17525__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
cljs.core.remove_tap(tap_fn);

return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.remote.runtime.tap-support","ext","shadow.remote.runtime.tap-support/ext",1019069674));
});

//# sourceMappingURL=shadow.remote.runtime.tap_support.js.map
