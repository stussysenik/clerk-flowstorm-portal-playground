goog.provide('shadow.cljs.devtools.client.browser');
shadow.cljs.devtools.client.browser.devtools_msg = (function shadow$cljs$devtools$client$browser$devtools_msg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___18345 = arguments.length;
var i__5727__auto___18346 = (0);
while(true){
if((i__5727__auto___18346 < len__5726__auto___18345)){
args__5732__auto__.push((arguments[i__5727__auto___18346]));

var G__18347 = (i__5727__auto___18346 + (1));
i__5727__auto___18346 = G__18347;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic = (function (msg,args){
if(shadow.cljs.devtools.client.env.log){
if(cljs.core.seq(shadow.cljs.devtools.client.env.log_style)){
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [["%cshadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join(''),shadow.cljs.devtools.client.env.log_style], null),args)));
} else {
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [["shadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join('')], null),args)));
}
} else {
return null;
}
}));

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$applyTo = (function (seq17885){
var G__17886 = cljs.core.first(seq17885);
var seq17885__$1 = cljs.core.next(seq17885);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__17886,seq17885__$1);
}));

shadow.cljs.devtools.client.browser.script_eval = (function shadow$cljs$devtools$client$browser$script_eval(code){
return goog.globalEval(code);
});
shadow.cljs.devtools.client.browser.do_js_load = (function shadow$cljs$devtools$client$browser$do_js_load(sources){
var seq__17903 = cljs.core.seq(sources);
var chunk__17904 = null;
var count__17905 = (0);
var i__17906 = (0);
while(true){
if((i__17906 < count__17905)){
var map__17973 = chunk__17904.cljs$core$IIndexed$_nth$arity$2(null,i__17906);
var map__17973__$1 = cljs.core.__destructure_map(map__17973);
var src = map__17973__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17973__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17973__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17973__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17973__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e17979){var e_18348 = e17979;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_18348);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_18348.message)].join('')));
}

var G__18349 = seq__17903;
var G__18350 = chunk__17904;
var G__18351 = count__17905;
var G__18352 = (i__17906 + (1));
seq__17903 = G__18349;
chunk__17904 = G__18350;
count__17905 = G__18351;
i__17906 = G__18352;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__17903);
if(temp__5804__auto__){
var seq__17903__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__17903__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__17903__$1);
var G__18353 = cljs.core.chunk_rest(seq__17903__$1);
var G__18354 = c__5525__auto__;
var G__18355 = cljs.core.count(c__5525__auto__);
var G__18356 = (0);
seq__17903 = G__18353;
chunk__17904 = G__18354;
count__17905 = G__18355;
i__17906 = G__18356;
continue;
} else {
var map__17985 = cljs.core.first(seq__17903__$1);
var map__17985__$1 = cljs.core.__destructure_map(map__17985);
var src = map__17985__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17985__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17985__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17985__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17985__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e17992){var e_18357 = e17992;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_18357);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_18357.message)].join('')));
}

var G__18358 = cljs.core.next(seq__17903__$1);
var G__18359 = null;
var G__18360 = (0);
var G__18361 = (0);
seq__17903 = G__18358;
chunk__17904 = G__18359;
count__17905 = G__18360;
i__17906 = G__18361;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.do_js_reload = (function shadow$cljs$devtools$client$browser$do_js_reload(msg,sources,complete_fn,failure_fn){
return shadow.cljs.devtools.client.env.do_js_reload.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(msg,new cljs.core.Keyword(null,"log-missing-fn","log-missing-fn",732676765),(function (fn_sym){
return null;
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"log-call-async","log-call-async",183826192),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call async ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
}),new cljs.core.Keyword(null,"log-call","log-call",412404391),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
})], 0)),(function (next){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (next.cljs$core$IFn$_invoke$arity$0 ? next.cljs$core$IFn$_invoke$arity$0() : next.call(null));
}),complete_fn,failure_fn);
});
/**
 * when (require '["some-str" :as x]) is done at the REPL we need to manually call the shadow.js.require for it
 * since the file only adds the shadow$provide. only need to do this for shadow-js.
 */
shadow.cljs.devtools.client.browser.do_js_requires = (function shadow$cljs$devtools$client$browser$do_js_requires(js_requires){
var seq__18021 = cljs.core.seq(js_requires);
var chunk__18022 = null;
var count__18023 = (0);
var i__18024 = (0);
while(true){
if((i__18024 < count__18023)){
var js_ns = chunk__18022.cljs$core$IIndexed$_nth$arity$2(null,i__18024);
var require_str_18362 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_18362);


var G__18363 = seq__18021;
var G__18364 = chunk__18022;
var G__18365 = count__18023;
var G__18366 = (i__18024 + (1));
seq__18021 = G__18363;
chunk__18022 = G__18364;
count__18023 = G__18365;
i__18024 = G__18366;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__18021);
if(temp__5804__auto__){
var seq__18021__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__18021__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__18021__$1);
var G__18367 = cljs.core.chunk_rest(seq__18021__$1);
var G__18368 = c__5525__auto__;
var G__18369 = cljs.core.count(c__5525__auto__);
var G__18370 = (0);
seq__18021 = G__18367;
chunk__18022 = G__18368;
count__18023 = G__18369;
i__18024 = G__18370;
continue;
} else {
var js_ns = cljs.core.first(seq__18021__$1);
var require_str_18371 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_18371);


var G__18372 = cljs.core.next(seq__18021__$1);
var G__18373 = null;
var G__18374 = (0);
var G__18375 = (0);
seq__18021 = G__18372;
chunk__18022 = G__18373;
count__18023 = G__18374;
i__18024 = G__18375;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.handle_build_complete = (function shadow$cljs$devtools$client$browser$handle_build_complete(runtime,p__18060){
var map__18062 = p__18060;
var map__18062__$1 = cljs.core.__destructure_map(map__18062);
var msg = map__18062__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18062__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18062__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var warnings = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.distinct.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__18067(s__18068){
return (new cljs.core.LazySeq(null,(function (){
var s__18068__$1 = s__18068;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__18068__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var map__18074 = cljs.core.first(xs__6360__auto__);
var map__18074__$1 = cljs.core.__destructure_map(map__18074);
var src = map__18074__$1;
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18074__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var warnings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18074__$1,new cljs.core.Keyword(null,"warnings","warnings",-735437651));
if(cljs.core.not(new cljs.core.Keyword(null,"from-jar","from-jar",1050932827).cljs$core$IFn$_invoke$arity$1(src))){
var iterys__5476__auto__ = ((function (s__18068__$1,map__18074,map__18074__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__18062,map__18062__$1,msg,info,reload_info){
return (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__18067_$_iter__18069(s__18070){
return (new cljs.core.LazySeq(null,((function (s__18068__$1,map__18074,map__18074__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__18062,map__18062__$1,msg,info,reload_info){
return (function (){
var s__18070__$1 = s__18070;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__18070__$1);
if(temp__5804__auto____$1){
var s__18070__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__18070__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__18070__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__18072 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__18071 = (0);
while(true){
if((i__18071 < size__5479__auto__)){
var warning = cljs.core._nth(c__5478__auto__,i__18071);
cljs.core.chunk_append(b__18072,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name));

var G__18376 = (i__18071 + (1));
i__18071 = G__18376;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__18072),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__18067_$_iter__18069(cljs.core.chunk_rest(s__18070__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__18072),null);
}
} else {
var warning = cljs.core.first(s__18070__$2);
return cljs.core.cons(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__18067_$_iter__18069(cljs.core.rest(s__18070__$2)));
}
} else {
return null;
}
break;
}
});})(s__18068__$1,map__18074,map__18074__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__18062,map__18062__$1,msg,info,reload_info))
,null,null));
});})(s__18068__$1,map__18074,map__18074__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__18062,map__18062__$1,msg,info,reload_info))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(warnings));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__18067(cljs.core.rest(s__18068__$1)));
} else {
var G__18377 = cljs.core.rest(s__18068__$1);
s__18068__$1 = G__18377;
continue;
}
} else {
var G__18378 = cljs.core.rest(s__18068__$1);
s__18068__$1 = G__18378;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"sources","sources",-321166424).cljs$core$IFn$_invoke$arity$1(info));
})()));
if(shadow.cljs.devtools.client.env.log){
var seq__18075_18379 = cljs.core.seq(warnings);
var chunk__18076_18380 = null;
var count__18077_18381 = (0);
var i__18078_18382 = (0);
while(true){
if((i__18078_18382 < count__18077_18381)){
var map__18083_18383 = chunk__18076_18380.cljs$core$IIndexed$_nth$arity$2(null,i__18078_18382);
var map__18083_18384__$1 = cljs.core.__destructure_map(map__18083_18383);
var w_18385 = map__18083_18384__$1;
var msg_18386__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18083_18384__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_18387 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18083_18384__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_18388 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18083_18384__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_18389 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18083_18384__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_18389)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_18387),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_18388),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_18386__$1)].join(''));


var G__18390 = seq__18075_18379;
var G__18391 = chunk__18076_18380;
var G__18392 = count__18077_18381;
var G__18393 = (i__18078_18382 + (1));
seq__18075_18379 = G__18390;
chunk__18076_18380 = G__18391;
count__18077_18381 = G__18392;
i__18078_18382 = G__18393;
continue;
} else {
var temp__5804__auto___18394 = cljs.core.seq(seq__18075_18379);
if(temp__5804__auto___18394){
var seq__18075_18395__$1 = temp__5804__auto___18394;
if(cljs.core.chunked_seq_QMARK_(seq__18075_18395__$1)){
var c__5525__auto___18396 = cljs.core.chunk_first(seq__18075_18395__$1);
var G__18397 = cljs.core.chunk_rest(seq__18075_18395__$1);
var G__18398 = c__5525__auto___18396;
var G__18399 = cljs.core.count(c__5525__auto___18396);
var G__18400 = (0);
seq__18075_18379 = G__18397;
chunk__18076_18380 = G__18398;
count__18077_18381 = G__18399;
i__18078_18382 = G__18400;
continue;
} else {
var map__18092_18401 = cljs.core.first(seq__18075_18395__$1);
var map__18092_18402__$1 = cljs.core.__destructure_map(map__18092_18401);
var w_18403 = map__18092_18402__$1;
var msg_18404__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18092_18402__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_18405 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18092_18402__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_18406 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18092_18402__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_18407 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18092_18402__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_18407)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_18405),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_18406),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_18404__$1)].join(''));


var G__18408 = cljs.core.next(seq__18075_18395__$1);
var G__18409 = null;
var G__18410 = (0);
var G__18411 = (0);
seq__18075_18379 = G__18408;
chunk__18076_18380 = G__18409;
count__18077_18381 = G__18410;
i__18078_18382 = G__18411;
continue;
}
} else {
}
}
break;
}
} else {
}

if((!(shadow.cljs.devtools.client.env.autoload))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(((cljs.core.empty_QMARK_(warnings)) || (shadow.cljs.devtools.client.env.ignore_warnings))){
var sources_to_get = shadow.cljs.devtools.client.env.filter_reload_sources(info,reload_info);
if(cljs.core.not(cljs.core.seq(sources_to_get))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"after-load","after-load",-1278503285)], null)))){
} else {
shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("reloading code but no :after-load hooks are configured!",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["https://shadow-cljs.github.io/docs/UsersGuide.html#_lifecycle_hooks"], 0));
}

return shadow.cljs.devtools.client.shared.load_sources(runtime,sources_to_get,(function (p1__18053_SHARP_){
return shadow.cljs.devtools.client.browser.do_js_reload(msg,p1__18053_SHARP_,shadow.cljs.devtools.client.hud.load_end_success,shadow.cljs.devtools.client.hud.load_failure);
}));
}
} else {
return null;
}
}
});
shadow.cljs.devtools.client.browser.page_load_uri = (cljs.core.truth_(goog.global.document)?goog.Uri.parse(document.location.href):null);
shadow.cljs.devtools.client.browser.match_paths = (function shadow$cljs$devtools$client$browser$match_paths(old,new$){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("file",shadow.cljs.devtools.client.browser.page_load_uri.getScheme())){
var rel_new = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(new$,(1));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(old,rel_new)) || (clojure.string.starts_with_QMARK_(old,[rel_new,"?"].join(''))))){
return rel_new;
} else {
return null;
}
} else {
var node_uri = goog.Uri.parse(old);
var node_uri_resolved = shadow.cljs.devtools.client.browser.page_load_uri.resolve(node_uri);
var node_abs = node_uri_resolved.getPath();
var and__5000__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$1(shadow.cljs.devtools.client.browser.page_load_uri.hasSameDomainAs(node_uri))) || (cljs.core.not(node_uri.hasDomain())));
if(and__5000__auto__){
var and__5000__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(node_abs,new$);
if(and__5000__auto____$1){
return cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__18098 = node_uri;
G__18098.setQuery(null);

G__18098.setPath(new$);

return G__18098;
})());
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
}
});
shadow.cljs.devtools.client.browser.handle_asset_update = (function shadow$cljs$devtools$client$browser$handle_asset_update(p__18099){
var map__18100 = p__18099;
var map__18100__$1 = cljs.core.__destructure_map(map__18100);
var msg = map__18100__$1;
var updates = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18100__$1,new cljs.core.Keyword(null,"updates","updates",2013983452));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18100__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var seq__18101 = cljs.core.seq(updates);
var chunk__18103 = null;
var count__18104 = (0);
var i__18105 = (0);
while(true){
if((i__18105 < count__18104)){
var path = chunk__18103.cljs$core$IIndexed$_nth$arity$2(null,i__18105);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__18215_18412 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__18219_18413 = null;
var count__18220_18414 = (0);
var i__18221_18415 = (0);
while(true){
if((i__18221_18415 < count__18220_18414)){
var node_18416 = chunk__18219_18413.cljs$core$IIndexed$_nth$arity$2(null,i__18221_18415);
if(cljs.core.not(node_18416.shadow$old)){
var path_match_18417 = shadow.cljs.devtools.client.browser.match_paths(node_18416.getAttribute("href"),path);
if(cljs.core.truth_(path_match_18417)){
var new_link_18418 = (function (){var G__18247 = node_18416.cloneNode(true);
G__18247.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_18417),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__18247;
})();
(node_18416.shadow$old = true);

(new_link_18418.onload = ((function (seq__18215_18412,chunk__18219_18413,count__18220_18414,i__18221_18415,seq__18101,chunk__18103,count__18104,i__18105,new_link_18418,path_match_18417,node_18416,path,map__18100,map__18100__$1,msg,updates,reload_info){
return (function (e){
var seq__18248_18419 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__18250_18420 = null;
var count__18251_18421 = (0);
var i__18252_18422 = (0);
while(true){
if((i__18252_18422 < count__18251_18421)){
var map__18256_18423 = chunk__18250_18420.cljs$core$IIndexed$_nth$arity$2(null,i__18252_18422);
var map__18256_18424__$1 = cljs.core.__destructure_map(map__18256_18423);
var task_18425 = map__18256_18424__$1;
var fn_str_18426 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18256_18424__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18427 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18256_18424__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18428 = goog.getObjectByName(fn_str_18426,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18427)].join(''));

(fn_obj_18428.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18428.cljs$core$IFn$_invoke$arity$2(path,new_link_18418) : fn_obj_18428.call(null,path,new_link_18418));


var G__18429 = seq__18248_18419;
var G__18430 = chunk__18250_18420;
var G__18431 = count__18251_18421;
var G__18432 = (i__18252_18422 + (1));
seq__18248_18419 = G__18429;
chunk__18250_18420 = G__18430;
count__18251_18421 = G__18431;
i__18252_18422 = G__18432;
continue;
} else {
var temp__5804__auto___18433 = cljs.core.seq(seq__18248_18419);
if(temp__5804__auto___18433){
var seq__18248_18434__$1 = temp__5804__auto___18433;
if(cljs.core.chunked_seq_QMARK_(seq__18248_18434__$1)){
var c__5525__auto___18435 = cljs.core.chunk_first(seq__18248_18434__$1);
var G__18436 = cljs.core.chunk_rest(seq__18248_18434__$1);
var G__18437 = c__5525__auto___18435;
var G__18438 = cljs.core.count(c__5525__auto___18435);
var G__18439 = (0);
seq__18248_18419 = G__18436;
chunk__18250_18420 = G__18437;
count__18251_18421 = G__18438;
i__18252_18422 = G__18439;
continue;
} else {
var map__18257_18440 = cljs.core.first(seq__18248_18434__$1);
var map__18257_18441__$1 = cljs.core.__destructure_map(map__18257_18440);
var task_18442 = map__18257_18441__$1;
var fn_str_18443 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18257_18441__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18444 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18257_18441__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18445 = goog.getObjectByName(fn_str_18443,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18444)].join(''));

(fn_obj_18445.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18445.cljs$core$IFn$_invoke$arity$2(path,new_link_18418) : fn_obj_18445.call(null,path,new_link_18418));


var G__18446 = cljs.core.next(seq__18248_18434__$1);
var G__18447 = null;
var G__18448 = (0);
var G__18449 = (0);
seq__18248_18419 = G__18446;
chunk__18250_18420 = G__18447;
count__18251_18421 = G__18448;
i__18252_18422 = G__18449;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_18416);
});})(seq__18215_18412,chunk__18219_18413,count__18220_18414,i__18221_18415,seq__18101,chunk__18103,count__18104,i__18105,new_link_18418,path_match_18417,node_18416,path,map__18100,map__18100__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_18417], 0));

goog.dom.insertSiblingAfter(new_link_18418,node_18416);


var G__18450 = seq__18215_18412;
var G__18451 = chunk__18219_18413;
var G__18452 = count__18220_18414;
var G__18453 = (i__18221_18415 + (1));
seq__18215_18412 = G__18450;
chunk__18219_18413 = G__18451;
count__18220_18414 = G__18452;
i__18221_18415 = G__18453;
continue;
} else {
var G__18454 = seq__18215_18412;
var G__18455 = chunk__18219_18413;
var G__18456 = count__18220_18414;
var G__18457 = (i__18221_18415 + (1));
seq__18215_18412 = G__18454;
chunk__18219_18413 = G__18455;
count__18220_18414 = G__18456;
i__18221_18415 = G__18457;
continue;
}
} else {
var G__18458 = seq__18215_18412;
var G__18459 = chunk__18219_18413;
var G__18460 = count__18220_18414;
var G__18461 = (i__18221_18415 + (1));
seq__18215_18412 = G__18458;
chunk__18219_18413 = G__18459;
count__18220_18414 = G__18460;
i__18221_18415 = G__18461;
continue;
}
} else {
var temp__5804__auto___18462 = cljs.core.seq(seq__18215_18412);
if(temp__5804__auto___18462){
var seq__18215_18463__$1 = temp__5804__auto___18462;
if(cljs.core.chunked_seq_QMARK_(seq__18215_18463__$1)){
var c__5525__auto___18464 = cljs.core.chunk_first(seq__18215_18463__$1);
var G__18465 = cljs.core.chunk_rest(seq__18215_18463__$1);
var G__18466 = c__5525__auto___18464;
var G__18467 = cljs.core.count(c__5525__auto___18464);
var G__18468 = (0);
seq__18215_18412 = G__18465;
chunk__18219_18413 = G__18466;
count__18220_18414 = G__18467;
i__18221_18415 = G__18468;
continue;
} else {
var node_18469 = cljs.core.first(seq__18215_18463__$1);
if(cljs.core.not(node_18469.shadow$old)){
var path_match_18470 = shadow.cljs.devtools.client.browser.match_paths(node_18469.getAttribute("href"),path);
if(cljs.core.truth_(path_match_18470)){
var new_link_18471 = (function (){var G__18258 = node_18469.cloneNode(true);
G__18258.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_18470),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__18258;
})();
(node_18469.shadow$old = true);

(new_link_18471.onload = ((function (seq__18215_18412,chunk__18219_18413,count__18220_18414,i__18221_18415,seq__18101,chunk__18103,count__18104,i__18105,new_link_18471,path_match_18470,node_18469,seq__18215_18463__$1,temp__5804__auto___18462,path,map__18100,map__18100__$1,msg,updates,reload_info){
return (function (e){
var seq__18259_18472 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__18261_18473 = null;
var count__18262_18474 = (0);
var i__18263_18475 = (0);
while(true){
if((i__18263_18475 < count__18262_18474)){
var map__18267_18476 = chunk__18261_18473.cljs$core$IIndexed$_nth$arity$2(null,i__18263_18475);
var map__18267_18477__$1 = cljs.core.__destructure_map(map__18267_18476);
var task_18478 = map__18267_18477__$1;
var fn_str_18479 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18267_18477__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18480 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18267_18477__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18481 = goog.getObjectByName(fn_str_18479,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18480)].join(''));

(fn_obj_18481.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18481.cljs$core$IFn$_invoke$arity$2(path,new_link_18471) : fn_obj_18481.call(null,path,new_link_18471));


var G__18482 = seq__18259_18472;
var G__18483 = chunk__18261_18473;
var G__18484 = count__18262_18474;
var G__18485 = (i__18263_18475 + (1));
seq__18259_18472 = G__18482;
chunk__18261_18473 = G__18483;
count__18262_18474 = G__18484;
i__18263_18475 = G__18485;
continue;
} else {
var temp__5804__auto___18486__$1 = cljs.core.seq(seq__18259_18472);
if(temp__5804__auto___18486__$1){
var seq__18259_18487__$1 = temp__5804__auto___18486__$1;
if(cljs.core.chunked_seq_QMARK_(seq__18259_18487__$1)){
var c__5525__auto___18488 = cljs.core.chunk_first(seq__18259_18487__$1);
var G__18489 = cljs.core.chunk_rest(seq__18259_18487__$1);
var G__18490 = c__5525__auto___18488;
var G__18491 = cljs.core.count(c__5525__auto___18488);
var G__18492 = (0);
seq__18259_18472 = G__18489;
chunk__18261_18473 = G__18490;
count__18262_18474 = G__18491;
i__18263_18475 = G__18492;
continue;
} else {
var map__18268_18493 = cljs.core.first(seq__18259_18487__$1);
var map__18268_18494__$1 = cljs.core.__destructure_map(map__18268_18493);
var task_18495 = map__18268_18494__$1;
var fn_str_18496 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18268_18494__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18497 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18268_18494__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18498 = goog.getObjectByName(fn_str_18496,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18497)].join(''));

(fn_obj_18498.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18498.cljs$core$IFn$_invoke$arity$2(path,new_link_18471) : fn_obj_18498.call(null,path,new_link_18471));


var G__18499 = cljs.core.next(seq__18259_18487__$1);
var G__18500 = null;
var G__18501 = (0);
var G__18502 = (0);
seq__18259_18472 = G__18499;
chunk__18261_18473 = G__18500;
count__18262_18474 = G__18501;
i__18263_18475 = G__18502;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_18469);
});})(seq__18215_18412,chunk__18219_18413,count__18220_18414,i__18221_18415,seq__18101,chunk__18103,count__18104,i__18105,new_link_18471,path_match_18470,node_18469,seq__18215_18463__$1,temp__5804__auto___18462,path,map__18100,map__18100__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_18470], 0));

goog.dom.insertSiblingAfter(new_link_18471,node_18469);


var G__18503 = cljs.core.next(seq__18215_18463__$1);
var G__18504 = null;
var G__18505 = (0);
var G__18506 = (0);
seq__18215_18412 = G__18503;
chunk__18219_18413 = G__18504;
count__18220_18414 = G__18505;
i__18221_18415 = G__18506;
continue;
} else {
var G__18507 = cljs.core.next(seq__18215_18463__$1);
var G__18508 = null;
var G__18509 = (0);
var G__18510 = (0);
seq__18215_18412 = G__18507;
chunk__18219_18413 = G__18508;
count__18220_18414 = G__18509;
i__18221_18415 = G__18510;
continue;
}
} else {
var G__18511 = cljs.core.next(seq__18215_18463__$1);
var G__18512 = null;
var G__18513 = (0);
var G__18514 = (0);
seq__18215_18412 = G__18511;
chunk__18219_18413 = G__18512;
count__18220_18414 = G__18513;
i__18221_18415 = G__18514;
continue;
}
}
} else {
}
}
break;
}


var G__18515 = seq__18101;
var G__18516 = chunk__18103;
var G__18517 = count__18104;
var G__18518 = (i__18105 + (1));
seq__18101 = G__18515;
chunk__18103 = G__18516;
count__18104 = G__18517;
i__18105 = G__18518;
continue;
} else {
var G__18519 = seq__18101;
var G__18520 = chunk__18103;
var G__18521 = count__18104;
var G__18522 = (i__18105 + (1));
seq__18101 = G__18519;
chunk__18103 = G__18520;
count__18104 = G__18521;
i__18105 = G__18522;
continue;
}
} else {
var temp__5804__auto__ = cljs.core.seq(seq__18101);
if(temp__5804__auto__){
var seq__18101__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__18101__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__18101__$1);
var G__18523 = cljs.core.chunk_rest(seq__18101__$1);
var G__18524 = c__5525__auto__;
var G__18525 = cljs.core.count(c__5525__auto__);
var G__18526 = (0);
seq__18101 = G__18523;
chunk__18103 = G__18524;
count__18104 = G__18525;
i__18105 = G__18526;
continue;
} else {
var path = cljs.core.first(seq__18101__$1);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__18269_18527 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__18273_18528 = null;
var count__18274_18529 = (0);
var i__18275_18530 = (0);
while(true){
if((i__18275_18530 < count__18274_18529)){
var node_18531 = chunk__18273_18528.cljs$core$IIndexed$_nth$arity$2(null,i__18275_18530);
if(cljs.core.not(node_18531.shadow$old)){
var path_match_18532 = shadow.cljs.devtools.client.browser.match_paths(node_18531.getAttribute("href"),path);
if(cljs.core.truth_(path_match_18532)){
var new_link_18533 = (function (){var G__18301 = node_18531.cloneNode(true);
G__18301.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_18532),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__18301;
})();
(node_18531.shadow$old = true);

(new_link_18533.onload = ((function (seq__18269_18527,chunk__18273_18528,count__18274_18529,i__18275_18530,seq__18101,chunk__18103,count__18104,i__18105,new_link_18533,path_match_18532,node_18531,path,seq__18101__$1,temp__5804__auto__,map__18100,map__18100__$1,msg,updates,reload_info){
return (function (e){
var seq__18302_18534 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__18304_18535 = null;
var count__18305_18536 = (0);
var i__18306_18537 = (0);
while(true){
if((i__18306_18537 < count__18305_18536)){
var map__18310_18538 = chunk__18304_18535.cljs$core$IIndexed$_nth$arity$2(null,i__18306_18537);
var map__18310_18539__$1 = cljs.core.__destructure_map(map__18310_18538);
var task_18540 = map__18310_18539__$1;
var fn_str_18541 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18310_18539__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18542 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18310_18539__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18543 = goog.getObjectByName(fn_str_18541,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18542)].join(''));

(fn_obj_18543.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18543.cljs$core$IFn$_invoke$arity$2(path,new_link_18533) : fn_obj_18543.call(null,path,new_link_18533));


var G__18544 = seq__18302_18534;
var G__18545 = chunk__18304_18535;
var G__18546 = count__18305_18536;
var G__18547 = (i__18306_18537 + (1));
seq__18302_18534 = G__18544;
chunk__18304_18535 = G__18545;
count__18305_18536 = G__18546;
i__18306_18537 = G__18547;
continue;
} else {
var temp__5804__auto___18548__$1 = cljs.core.seq(seq__18302_18534);
if(temp__5804__auto___18548__$1){
var seq__18302_18549__$1 = temp__5804__auto___18548__$1;
if(cljs.core.chunked_seq_QMARK_(seq__18302_18549__$1)){
var c__5525__auto___18550 = cljs.core.chunk_first(seq__18302_18549__$1);
var G__18551 = cljs.core.chunk_rest(seq__18302_18549__$1);
var G__18552 = c__5525__auto___18550;
var G__18553 = cljs.core.count(c__5525__auto___18550);
var G__18554 = (0);
seq__18302_18534 = G__18551;
chunk__18304_18535 = G__18552;
count__18305_18536 = G__18553;
i__18306_18537 = G__18554;
continue;
} else {
var map__18311_18555 = cljs.core.first(seq__18302_18549__$1);
var map__18311_18556__$1 = cljs.core.__destructure_map(map__18311_18555);
var task_18557 = map__18311_18556__$1;
var fn_str_18558 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18311_18556__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18559 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18311_18556__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18560 = goog.getObjectByName(fn_str_18558,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18559)].join(''));

(fn_obj_18560.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18560.cljs$core$IFn$_invoke$arity$2(path,new_link_18533) : fn_obj_18560.call(null,path,new_link_18533));


var G__18561 = cljs.core.next(seq__18302_18549__$1);
var G__18562 = null;
var G__18563 = (0);
var G__18564 = (0);
seq__18302_18534 = G__18561;
chunk__18304_18535 = G__18562;
count__18305_18536 = G__18563;
i__18306_18537 = G__18564;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_18531);
});})(seq__18269_18527,chunk__18273_18528,count__18274_18529,i__18275_18530,seq__18101,chunk__18103,count__18104,i__18105,new_link_18533,path_match_18532,node_18531,path,seq__18101__$1,temp__5804__auto__,map__18100,map__18100__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_18532], 0));

goog.dom.insertSiblingAfter(new_link_18533,node_18531);


var G__18565 = seq__18269_18527;
var G__18566 = chunk__18273_18528;
var G__18567 = count__18274_18529;
var G__18568 = (i__18275_18530 + (1));
seq__18269_18527 = G__18565;
chunk__18273_18528 = G__18566;
count__18274_18529 = G__18567;
i__18275_18530 = G__18568;
continue;
} else {
var G__18569 = seq__18269_18527;
var G__18570 = chunk__18273_18528;
var G__18571 = count__18274_18529;
var G__18572 = (i__18275_18530 + (1));
seq__18269_18527 = G__18569;
chunk__18273_18528 = G__18570;
count__18274_18529 = G__18571;
i__18275_18530 = G__18572;
continue;
}
} else {
var G__18573 = seq__18269_18527;
var G__18574 = chunk__18273_18528;
var G__18575 = count__18274_18529;
var G__18576 = (i__18275_18530 + (1));
seq__18269_18527 = G__18573;
chunk__18273_18528 = G__18574;
count__18274_18529 = G__18575;
i__18275_18530 = G__18576;
continue;
}
} else {
var temp__5804__auto___18577__$1 = cljs.core.seq(seq__18269_18527);
if(temp__5804__auto___18577__$1){
var seq__18269_18578__$1 = temp__5804__auto___18577__$1;
if(cljs.core.chunked_seq_QMARK_(seq__18269_18578__$1)){
var c__5525__auto___18579 = cljs.core.chunk_first(seq__18269_18578__$1);
var G__18580 = cljs.core.chunk_rest(seq__18269_18578__$1);
var G__18581 = c__5525__auto___18579;
var G__18582 = cljs.core.count(c__5525__auto___18579);
var G__18583 = (0);
seq__18269_18527 = G__18580;
chunk__18273_18528 = G__18581;
count__18274_18529 = G__18582;
i__18275_18530 = G__18583;
continue;
} else {
var node_18584 = cljs.core.first(seq__18269_18578__$1);
if(cljs.core.not(node_18584.shadow$old)){
var path_match_18585 = shadow.cljs.devtools.client.browser.match_paths(node_18584.getAttribute("href"),path);
if(cljs.core.truth_(path_match_18585)){
var new_link_18586 = (function (){var G__18312 = node_18584.cloneNode(true);
G__18312.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_18585),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__18312;
})();
(node_18584.shadow$old = true);

(new_link_18586.onload = ((function (seq__18269_18527,chunk__18273_18528,count__18274_18529,i__18275_18530,seq__18101,chunk__18103,count__18104,i__18105,new_link_18586,path_match_18585,node_18584,seq__18269_18578__$1,temp__5804__auto___18577__$1,path,seq__18101__$1,temp__5804__auto__,map__18100,map__18100__$1,msg,updates,reload_info){
return (function (e){
var seq__18313_18587 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__18315_18588 = null;
var count__18316_18589 = (0);
var i__18317_18590 = (0);
while(true){
if((i__18317_18590 < count__18316_18589)){
var map__18321_18591 = chunk__18315_18588.cljs$core$IIndexed$_nth$arity$2(null,i__18317_18590);
var map__18321_18592__$1 = cljs.core.__destructure_map(map__18321_18591);
var task_18593 = map__18321_18592__$1;
var fn_str_18594 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18321_18592__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18595 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18321_18592__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18596 = goog.getObjectByName(fn_str_18594,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18595)].join(''));

(fn_obj_18596.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18596.cljs$core$IFn$_invoke$arity$2(path,new_link_18586) : fn_obj_18596.call(null,path,new_link_18586));


var G__18597 = seq__18313_18587;
var G__18598 = chunk__18315_18588;
var G__18599 = count__18316_18589;
var G__18600 = (i__18317_18590 + (1));
seq__18313_18587 = G__18597;
chunk__18315_18588 = G__18598;
count__18316_18589 = G__18599;
i__18317_18590 = G__18600;
continue;
} else {
var temp__5804__auto___18601__$2 = cljs.core.seq(seq__18313_18587);
if(temp__5804__auto___18601__$2){
var seq__18313_18602__$1 = temp__5804__auto___18601__$2;
if(cljs.core.chunked_seq_QMARK_(seq__18313_18602__$1)){
var c__5525__auto___18603 = cljs.core.chunk_first(seq__18313_18602__$1);
var G__18604 = cljs.core.chunk_rest(seq__18313_18602__$1);
var G__18605 = c__5525__auto___18603;
var G__18606 = cljs.core.count(c__5525__auto___18603);
var G__18607 = (0);
seq__18313_18587 = G__18604;
chunk__18315_18588 = G__18605;
count__18316_18589 = G__18606;
i__18317_18590 = G__18607;
continue;
} else {
var map__18322_18608 = cljs.core.first(seq__18313_18602__$1);
var map__18322_18609__$1 = cljs.core.__destructure_map(map__18322_18608);
var task_18610 = map__18322_18609__$1;
var fn_str_18611 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18322_18609__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_18612 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18322_18609__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_18613 = goog.getObjectByName(fn_str_18611,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_18612)].join(''));

(fn_obj_18613.cljs$core$IFn$_invoke$arity$2 ? fn_obj_18613.cljs$core$IFn$_invoke$arity$2(path,new_link_18586) : fn_obj_18613.call(null,path,new_link_18586));


var G__18614 = cljs.core.next(seq__18313_18602__$1);
var G__18615 = null;
var G__18616 = (0);
var G__18617 = (0);
seq__18313_18587 = G__18614;
chunk__18315_18588 = G__18615;
count__18316_18589 = G__18616;
i__18317_18590 = G__18617;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_18584);
});})(seq__18269_18527,chunk__18273_18528,count__18274_18529,i__18275_18530,seq__18101,chunk__18103,count__18104,i__18105,new_link_18586,path_match_18585,node_18584,seq__18269_18578__$1,temp__5804__auto___18577__$1,path,seq__18101__$1,temp__5804__auto__,map__18100,map__18100__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_18585], 0));

goog.dom.insertSiblingAfter(new_link_18586,node_18584);


var G__18618 = cljs.core.next(seq__18269_18578__$1);
var G__18619 = null;
var G__18620 = (0);
var G__18621 = (0);
seq__18269_18527 = G__18618;
chunk__18273_18528 = G__18619;
count__18274_18529 = G__18620;
i__18275_18530 = G__18621;
continue;
} else {
var G__18622 = cljs.core.next(seq__18269_18578__$1);
var G__18623 = null;
var G__18624 = (0);
var G__18625 = (0);
seq__18269_18527 = G__18622;
chunk__18273_18528 = G__18623;
count__18274_18529 = G__18624;
i__18275_18530 = G__18625;
continue;
}
} else {
var G__18626 = cljs.core.next(seq__18269_18578__$1);
var G__18627 = null;
var G__18628 = (0);
var G__18629 = (0);
seq__18269_18527 = G__18626;
chunk__18273_18528 = G__18627;
count__18274_18529 = G__18628;
i__18275_18530 = G__18629;
continue;
}
}
} else {
}
}
break;
}


var G__18630 = cljs.core.next(seq__18101__$1);
var G__18631 = null;
var G__18632 = (0);
var G__18633 = (0);
seq__18101 = G__18630;
chunk__18103 = G__18631;
count__18104 = G__18632;
i__18105 = G__18633;
continue;
} else {
var G__18634 = cljs.core.next(seq__18101__$1);
var G__18635 = null;
var G__18636 = (0);
var G__18637 = (0);
seq__18101 = G__18634;
chunk__18103 = G__18635;
count__18104 = G__18636;
i__18105 = G__18637;
continue;
}
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.global_eval = (function shadow$cljs$devtools$client$browser$global_eval(js){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2("undefined",typeof(module))){
return eval(js);
} else {
return (0,eval)(js);;
}
});
shadow.cljs.devtools.client.browser.runtime_info = (((typeof SHADOW_CONFIG !== 'undefined'))?shadow.json.to_clj.cljs$core$IFn$_invoke$arity$1(SHADOW_CONFIG):null);
shadow.cljs.devtools.client.browser.client_info = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([shadow.cljs.devtools.client.browser.runtime_info,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"host","host",-1558485167),(cljs.core.truth_(goog.global.document)?new cljs.core.Keyword(null,"browser","browser",828191719):new cljs.core.Keyword(null,"browser-worker","browser-worker",1638998282)),new cljs.core.Keyword(null,"user-agent","user-agent",1220426212),[(cljs.core.truth_(goog.userAgent.OPERA)?"Opera":(cljs.core.truth_(goog.userAgent.product.CHROME)?"Chrome":(cljs.core.truth_(goog.userAgent.IE)?"MSIE":(cljs.core.truth_(goog.userAgent.EDGE)?"Edge":(cljs.core.truth_(goog.userAgent.GECKO)?"Firefox":(cljs.core.truth_(goog.userAgent.SAFARI)?"Safari":(cljs.core.truth_(goog.userAgent.WEBKIT)?"Webkit":null)))))))," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.VERSION)," [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.PLATFORM),"]"].join(''),new cljs.core.Keyword(null,"dom","dom",-1236537922),(!((goog.global.document == null)))], null)], 0));
if((typeof shadow !== 'undefined') && (typeof shadow.cljs !== 'undefined') && (typeof shadow.cljs.devtools !== 'undefined') && (typeof shadow.cljs.devtools.client !== 'undefined') && (typeof shadow.cljs.devtools.client.browser !== 'undefined') && (typeof shadow.cljs.devtools.client.browser.ws_was_welcome_ref !== 'undefined')){
} else {
shadow.cljs.devtools.client.browser.ws_was_welcome_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
}
if(((shadow.cljs.devtools.client.env.enabled) && ((shadow.cljs.devtools.client.env.worker_client_id > (0))))){
(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$_js_eval$arity$4 = (function (this$,code,success,fail){
var this$__$1 = this;
try{var G__18324 = shadow.cljs.devtools.client.browser.global_eval(code);
return (success.cljs$core$IFn$_invoke$arity$1 ? success.cljs$core$IFn$_invoke$arity$1(G__18324) : success.call(null,G__18324));
}catch (e18323){var e = e18323;
return (fail.cljs$core$IFn$_invoke$arity$1 ? fail.cljs$core$IFn$_invoke$arity$1(e) : fail.call(null,e));
}}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_invoke$arity$5 = (function (this$,ns,p__18325,success,fail){
var map__18326 = p__18325;
var map__18326__$1 = cljs.core.__destructure_map(map__18326);
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18326__$1,new cljs.core.Keyword(null,"js","js",1768080579));
var this$__$1 = this;
try{var G__18328 = shadow.cljs.devtools.client.browser.global_eval(js);
return (success.cljs$core$IFn$_invoke$arity$1 ? success.cljs$core$IFn$_invoke$arity$1(G__18328) : success.call(null,G__18328));
}catch (e18327){var e = e18327;
return (fail.cljs$core$IFn$_invoke$arity$1 ? fail.cljs$core$IFn$_invoke$arity$1(e) : fail.call(null,e));
}}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_init$arity$4 = (function (runtime,p__18329,done,error){
var map__18330 = p__18329;
var map__18330__$1 = cljs.core.__destructure_map(map__18330);
var repl_sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18330__$1,new cljs.core.Keyword(null,"repl-sources","repl-sources",723867535));
var runtime__$1 = this;
return shadow.cljs.devtools.client.shared.load_sources(runtime__$1,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(shadow.cljs.devtools.client.env.src_is_loaded_QMARK_,repl_sources)),(function (sources){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
}));
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_require$arity$4 = (function (runtime,p__18331,done,error){
var map__18332 = p__18331;
var map__18332__$1 = cljs.core.__destructure_map(map__18332);
var msg = map__18332__$1;
var sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18332__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
var reload_namespaces = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18332__$1,new cljs.core.Keyword(null,"reload-namespaces","reload-namespaces",250210134));
var js_requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18332__$1,new cljs.core.Keyword(null,"js-requires","js-requires",-1311472051));
var runtime__$1 = this;
var sources_to_load = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p__18333){
var map__18334 = p__18333;
var map__18334__$1 = cljs.core.__destructure_map(map__18334);
var src = map__18334__$1;
var provides = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18334__$1,new cljs.core.Keyword(null,"provides","provides",-1634397992));
var and__5000__auto__ = shadow.cljs.devtools.client.env.src_is_loaded_QMARK_(src);
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(cljs.core.some(reload_namespaces,provides));
} else {
return and__5000__auto__;
}
}),sources));
if(cljs.core.not(cljs.core.seq(sources_to_load))){
var G__18335 = cljs.core.PersistentVector.EMPTY;
return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(G__18335) : done.call(null,G__18335));
} else {
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3(runtime__$1,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"cljs-load-sources","cljs-load-sources",-1458295962),new cljs.core.Keyword(null,"to","to",192099007),shadow.cljs.devtools.client.env.worker_client_id,new cljs.core.Keyword(null,"sources","sources",-321166424),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582)),sources_to_load)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"cljs-sources","cljs-sources",31121610),(function (p__18336){
var map__18337 = p__18336;
var map__18337__$1 = cljs.core.__destructure_map(map__18337);
var msg__$1 = map__18337__$1;
var sources__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18337__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
try{shadow.cljs.devtools.client.browser.do_js_load(sources__$1);

if(cljs.core.seq(js_requires)){
shadow.cljs.devtools.client.browser.do_js_requires(js_requires);
} else {
}

return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(sources_to_load) : done.call(null,sources_to_load));
}catch (e18338){var ex = e18338;
return (error.cljs$core$IFn$_invoke$arity$1 ? error.cljs$core$IFn$_invoke$arity$1(ex) : error.call(null,ex));
}})], null));
}
}));

shadow.cljs.devtools.client.shared.add_plugin_BANG_(new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),cljs.core.PersistentHashSet.EMPTY,(function (p__18339){
var map__18340 = p__18339;
var map__18340__$1 = cljs.core.__destructure_map(map__18340);
var env = map__18340__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18340__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var svc = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null);
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125),(function (){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,true);

shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.env.patch_goog_BANG_();

return shadow.cljs.devtools.client.browser.devtools_msg(["#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"state-ref","state-ref",2127874952).cljs$core$IFn$_invoke$arity$1(runtime))))," ready!"].join(''));
}),new cljs.core.Keyword(null,"on-disconnect","on-disconnect",-809021814),(function (e){
if(cljs.core.truth_(cljs.core.deref(shadow.cljs.devtools.client.browser.ws_was_welcome_ref))){
shadow.cljs.devtools.client.hud.connection_error("The Websocket connection was closed!");

return cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-reconnect","on-reconnect",1239988702),(function (e){
return shadow.cljs.devtools.client.hud.connection_error("Reconnecting ...");
}),new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"access-denied","access-denied",959449406),(function (msg){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);

return shadow.cljs.devtools.client.hud.connection_error(["Stale Output! Your loaded JS was not produced by the running shadow-cljs instance."," Is the watch for this build running?"].join(''));
}),new cljs.core.Keyword(null,"cljs-asset-update","cljs-asset-update",1224093028),(function (msg){
return shadow.cljs.devtools.client.browser.handle_asset_update(msg);
}),new cljs.core.Keyword(null,"cljs-build-configure","cljs-build-configure",-2089891268),(function (msg){
return null;
}),new cljs.core.Keyword(null,"cljs-build-start","cljs-build-start",-725781241),(function (msg){
shadow.cljs.devtools.client.hud.hud_hide();

shadow.cljs.devtools.client.hud.load_start();

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-start","build-start",-959649480)));
}),new cljs.core.Keyword(null,"cljs-build-complete","cljs-build-complete",273626153),(function (msg){
var msg__$1 = shadow.cljs.devtools.client.env.add_warnings_to_info(msg);
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.hud.hud_warnings(msg__$1);

shadow.cljs.devtools.client.browser.handle_build_complete(runtime,msg__$1);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg__$1,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-complete","build-complete",-501868472)));
}),new cljs.core.Keyword(null,"cljs-build-failure","cljs-build-failure",1718154990),(function (msg){
shadow.cljs.devtools.client.hud.load_end();

shadow.cljs.devtools.client.hud.hud_error(msg);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-failure","build-failure",-2107487466)));
}),new cljs.core.Keyword("shadow.cljs.devtools.client.env","worker-notify","shadow.cljs.devtools.client.env/worker-notify",-1456820670),(function (p__18341){
var map__18342 = p__18341;
var map__18342__$1 = cljs.core.__destructure_map(map__18342);
var event_op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18342__$1,new cljs.core.Keyword(null,"event-op","event-op",200358057));
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18342__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-disconnect","client-disconnect",640227957),event_op)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(client_id,shadow.cljs.devtools.client.env.worker_client_id)))){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was stopped!");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-connect","client-connect",-1113973888),event_op)){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was restarted. Reload required!");
} else {
return null;
}
}
})], null)], null));

return svc;
}),(function (p__18343){
var map__18344 = p__18343;
var map__18344__$1 = cljs.core.__destructure_map(map__18344);
var svc = map__18344__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18344__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282));
}));

shadow.cljs.devtools.client.shared.init_runtime_BANG_(shadow.cljs.devtools.client.browser.client_info,shadow.cljs.devtools.client.websocket.start,shadow.cljs.devtools.client.websocket.send,shadow.cljs.devtools.client.websocket.stop);
} else {
}

//# sourceMappingURL=shadow.cljs.devtools.client.browser.js.map
