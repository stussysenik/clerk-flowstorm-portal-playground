goog.provide('shadow.dom');
shadow.dom.transition_supported_QMARK_ = true;

/**
 * @interface
 */
shadow.dom.IElement = function(){};

var shadow$dom$IElement$_to_dom$dyn_11870 = (function (this$){
var x__5350__auto__ = (((this$ == null))?null:this$);
var m__5351__auto__ = (shadow.dom._to_dom[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5351__auto__.call(null,this$));
} else {
var m__5349__auto__ = (shadow.dom._to_dom["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5349__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("IElement.-to-dom",this$);
}
}
});
shadow.dom._to_dom = (function shadow$dom$_to_dom(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$IElement$_to_dom$arity$1 == null)))))){
return this$.shadow$dom$IElement$_to_dom$arity$1(this$);
} else {
return shadow$dom$IElement$_to_dom$dyn_11870(this$);
}
});


/**
 * @interface
 */
shadow.dom.SVGElement = function(){};

var shadow$dom$SVGElement$_to_svg$dyn_11879 = (function (this$){
var x__5350__auto__ = (((this$ == null))?null:this$);
var m__5351__auto__ = (shadow.dom._to_svg[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5351__auto__.call(null,this$));
} else {
var m__5349__auto__ = (shadow.dom._to_svg["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5349__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("SVGElement.-to-svg",this$);
}
}
});
shadow.dom._to_svg = (function shadow$dom$_to_svg(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$SVGElement$_to_svg$arity$1 == null)))))){
return this$.shadow$dom$SVGElement$_to_svg$arity$1(this$);
} else {
return shadow$dom$SVGElement$_to_svg$dyn_11879(this$);
}
});

shadow.dom.lazy_native_coll_seq = (function shadow$dom$lazy_native_coll_seq(coll,idx){
if((idx < coll.length)){
return (new cljs.core.LazySeq(null,(function (){
return cljs.core.cons((coll[idx]),(function (){var G__10138 = coll;
var G__10139 = (idx + (1));
return (shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2 ? shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2(G__10138,G__10139) : shadow.dom.lazy_native_coll_seq.call(null,G__10138,G__10139));
})());
}),null,null));
} else {
return null;
}
});

/**
* @constructor
 * @implements {cljs.core.IIndexed}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IDeref}
 * @implements {shadow.dom.IElement}
*/
shadow.dom.NativeColl = (function (coll){
this.coll = coll;
this.cljs$lang$protocol_mask$partition0$ = 8421394;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.dom.NativeColl.prototype.cljs$core$IDeref$_deref$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$2 = (function (this$,n){
var self__ = this;
var this$__$1 = this;
return (self__.coll[n]);
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$3 = (function (this$,n,not_found){
var self__ = this;
var this$__$1 = this;
var or__5002__auto__ = (self__.coll[n]);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return not_found;
}
}));

(shadow.dom.NativeColl.prototype.cljs$core$ICounted$_count$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll.length;
}));

(shadow.dom.NativeColl.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return shadow.dom.lazy_native_coll_seq(self__.coll,(0));
}));

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"coll","coll",-1006698606,null)], null);
}));

(shadow.dom.NativeColl.cljs$lang$type = true);

(shadow.dom.NativeColl.cljs$lang$ctorStr = "shadow.dom/NativeColl");

(shadow.dom.NativeColl.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"shadow.dom/NativeColl");
}));

/**
 * Positional factory function for shadow.dom/NativeColl.
 */
shadow.dom.__GT_NativeColl = (function shadow$dom$__GT_NativeColl(coll){
return (new shadow.dom.NativeColl(coll));
});

shadow.dom.native_coll = (function shadow$dom$native_coll(coll){
return (new shadow.dom.NativeColl(coll));
});
shadow.dom.dom_node = (function shadow$dom$dom_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$IElement$))))?true:false):false)){
return el.shadow$dom$IElement$_to_dom$arity$1(null);
} else {
if(typeof el === 'string'){
return document.createTextNode(el);
} else {
if(typeof el === 'number'){
return document.createTextNode(cljs.core.str.cljs$core$IFn$_invoke$arity$1(el));
} else {
return el;

}
}
}
}
});
shadow.dom.query_one = (function shadow$dom$query_one(var_args){
var G__10155 = arguments.length;
switch (G__10155) {
case 1:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return document.querySelector(sel);
}));

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return shadow.dom.dom_node(root).querySelector(sel);
}));

(shadow.dom.query_one.cljs$lang$maxFixedArity = 2);

shadow.dom.query = (function shadow$dom$query(var_args){
var G__10158 = arguments.length;
switch (G__10158) {
case 1:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return (new shadow.dom.NativeColl(document.querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(root).querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$lang$maxFixedArity = 2);

shadow.dom.by_id = (function shadow$dom$by_id(var_args){
var G__10164 = arguments.length;
switch (G__10164) {
case 2:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2 = (function (id,el){
return shadow.dom.dom_node(el).getElementById(id);
}));

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1 = (function (id){
return document.getElementById(id);
}));

(shadow.dom.by_id.cljs$lang$maxFixedArity = 2);

shadow.dom.build = shadow.dom.dom_node;
shadow.dom.ev_stop = (function shadow$dom$ev_stop(var_args){
var G__10166 = arguments.length;
switch (G__10166) {
case 1:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1 = (function (e){
if(cljs.core.truth_(e.stopPropagation)){
e.stopPropagation();

e.preventDefault();
} else {
(e.cancelBubble = true);

(e.returnValue = false);
}

return e;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2 = (function (e,el){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4 = (function (e,el,scope,owner){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$lang$maxFixedArity = 4);

/**
 * check wether a parent node (or the document) contains the child
 */
shadow.dom.contains_QMARK_ = (function shadow$dom$contains_QMARK_(var_args){
var G__10179 = arguments.length;
switch (G__10179) {
case 1:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1 = (function (el){
return goog.dom.contains(document,shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2 = (function (parent,el){
return goog.dom.contains(shadow.dom.dom_node(parent),shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$lang$maxFixedArity = 2);

shadow.dom.add_class = (function shadow$dom$add_class(el,cls){
return goog.dom.classlist.add(shadow.dom.dom_node(el),cls);
});
shadow.dom.remove_class = (function shadow$dom$remove_class(el,cls){
return goog.dom.classlist.remove(shadow.dom.dom_node(el),cls);
});
shadow.dom.toggle_class = (function shadow$dom$toggle_class(var_args){
var G__10191 = arguments.length;
switch (G__10191) {
case 2:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2 = (function (el,cls){
return goog.dom.classlist.toggle(shadow.dom.dom_node(el),cls);
}));

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3 = (function (el,cls,v){
if(cljs.core.truth_(v)){
return shadow.dom.add_class(el,cls);
} else {
return shadow.dom.remove_class(el,cls);
}
}));

(shadow.dom.toggle_class.cljs$lang$maxFixedArity = 3);

shadow.dom.dom_listen = (cljs.core.truth_((function (){var or__5002__auto__ = (!((typeof document !== 'undefined')));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return document.addEventListener;
}
})())?(function shadow$dom$dom_listen_good(el,ev,handler){
return el.addEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_ie(el,ev,handler){
try{return el.attachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),(function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
}));
}catch (e10206){if((e10206 instanceof Object)){
var e = e10206;
return console.log("didnt support attachEvent",el,e);
} else {
throw e10206;

}
}}));
shadow.dom.dom_listen_remove = (cljs.core.truth_((function (){var or__5002__auto__ = (!((typeof document !== 'undefined')));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return document.removeEventListener;
}
})())?(function shadow$dom$dom_listen_remove_good(el,ev,handler){
return el.removeEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_remove_ie(el,ev,handler){
return el.detachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),handler);
}));
shadow.dom.on_query = (function shadow$dom$on_query(root_el,ev,selector,handler){
var seq__10218 = cljs.core.seq(shadow.dom.query.cljs$core$IFn$_invoke$arity$2(selector,root_el));
var chunk__10220 = null;
var count__10221 = (0);
var i__10222 = (0);
while(true){
if((i__10222 < count__10221)){
var el = chunk__10220.cljs$core$IIndexed$_nth$arity$2(null,i__10222);
var handler_11925__$1 = ((function (seq__10218,chunk__10220,count__10221,i__10222,el){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__10218,chunk__10220,count__10221,i__10222,el))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_11925__$1);


var G__11927 = seq__10218;
var G__11928 = chunk__10220;
var G__11929 = count__10221;
var G__11930 = (i__10222 + (1));
seq__10218 = G__11927;
chunk__10220 = G__11928;
count__10221 = G__11929;
i__10222 = G__11930;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__10218);
if(temp__5804__auto__){
var seq__10218__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__10218__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__10218__$1);
var G__11932 = cljs.core.chunk_rest(seq__10218__$1);
var G__11933 = c__5525__auto__;
var G__11934 = cljs.core.count(c__5525__auto__);
var G__11935 = (0);
seq__10218 = G__11932;
chunk__10220 = G__11933;
count__10221 = G__11934;
i__10222 = G__11935;
continue;
} else {
var el = cljs.core.first(seq__10218__$1);
var handler_11937__$1 = ((function (seq__10218,chunk__10220,count__10221,i__10222,el,seq__10218__$1,temp__5804__auto__){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__10218,chunk__10220,count__10221,i__10222,el,seq__10218__$1,temp__5804__auto__))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_11937__$1);


var G__11939 = cljs.core.next(seq__10218__$1);
var G__11940 = null;
var G__11941 = (0);
var G__11942 = (0);
seq__10218 = G__11939;
chunk__10220 = G__11940;
count__10221 = G__11941;
i__10222 = G__11942;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.on = (function shadow$dom$on(var_args){
var G__10269 = arguments.length;
switch (G__10269) {
case 3:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.on.cljs$core$IFn$_invoke$arity$3 = (function (el,ev,handler){
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4(el,ev,handler,false);
}));

(shadow.dom.on.cljs$core$IFn$_invoke$arity$4 = (function (el,ev,handler,capture){
if(cljs.core.vector_QMARK_(ev)){
return shadow.dom.on_query(el,cljs.core.first(ev),cljs.core.second(ev),handler);
} else {
var handler__$1 = (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});
return shadow.dom.dom_listen(shadow.dom.dom_node(el),cljs.core.name(ev),handler__$1);
}
}));

(shadow.dom.on.cljs$lang$maxFixedArity = 4);

shadow.dom.remove_event_handler = (function shadow$dom$remove_event_handler(el,ev,handler){
return shadow.dom.dom_listen_remove(shadow.dom.dom_node(el),cljs.core.name(ev),handler);
});
shadow.dom.add_event_listeners = (function shadow$dom$add_event_listeners(el,events){
var seq__10306 = cljs.core.seq(events);
var chunk__10307 = null;
var count__10308 = (0);
var i__10309 = (0);
while(true){
if((i__10309 < count__10308)){
var vec__10343 = chunk__10307.cljs$core$IIndexed$_nth$arity$2(null,i__10309);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10343,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10343,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__11945 = seq__10306;
var G__11946 = chunk__10307;
var G__11947 = count__10308;
var G__11948 = (i__10309 + (1));
seq__10306 = G__11945;
chunk__10307 = G__11946;
count__10308 = G__11947;
i__10309 = G__11948;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__10306);
if(temp__5804__auto__){
var seq__10306__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__10306__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__10306__$1);
var G__11949 = cljs.core.chunk_rest(seq__10306__$1);
var G__11950 = c__5525__auto__;
var G__11951 = cljs.core.count(c__5525__auto__);
var G__11952 = (0);
seq__10306 = G__11949;
chunk__10307 = G__11950;
count__10308 = G__11951;
i__10309 = G__11952;
continue;
} else {
var vec__10365 = cljs.core.first(seq__10306__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10365,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10365,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__11954 = cljs.core.next(seq__10306__$1);
var G__11955 = null;
var G__11956 = (0);
var G__11957 = (0);
seq__10306 = G__11954;
chunk__10307 = G__11955;
count__10308 = G__11956;
i__10309 = G__11957;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_style = (function shadow$dom$set_style(el,styles){
var dom = shadow.dom.dom_node(el);
var seq__10378 = cljs.core.seq(styles);
var chunk__10379 = null;
var count__10380 = (0);
var i__10381 = (0);
while(true){
if((i__10381 < count__10380)){
var vec__10419 = chunk__10379.cljs$core$IIndexed$_nth$arity$2(null,i__10381);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10419,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10419,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__11958 = seq__10378;
var G__11959 = chunk__10379;
var G__11960 = count__10380;
var G__11961 = (i__10381 + (1));
seq__10378 = G__11958;
chunk__10379 = G__11959;
count__10380 = G__11960;
i__10381 = G__11961;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__10378);
if(temp__5804__auto__){
var seq__10378__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__10378__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__10378__$1);
var G__11962 = cljs.core.chunk_rest(seq__10378__$1);
var G__11963 = c__5525__auto__;
var G__11964 = cljs.core.count(c__5525__auto__);
var G__11965 = (0);
seq__10378 = G__11962;
chunk__10379 = G__11963;
count__10380 = G__11964;
i__10381 = G__11965;
continue;
} else {
var vec__10424 = cljs.core.first(seq__10378__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10424,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10424,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__11966 = cljs.core.next(seq__10378__$1);
var G__11967 = null;
var G__11968 = (0);
var G__11969 = (0);
seq__10378 = G__11966;
chunk__10379 = G__11967;
count__10380 = G__11968;
i__10381 = G__11969;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_attr_STAR_ = (function shadow$dom$set_attr_STAR_(el,key,value){
var G__10436_11970 = key;
var G__10436_11971__$1 = (((G__10436_11970 instanceof cljs.core.Keyword))?G__10436_11970.fqn:null);
switch (G__10436_11971__$1) {
case "id":
(el.id = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "class":
(el.className = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "for":
(el.htmlFor = value);

break;
case "cellpadding":
el.setAttribute("cellPadding",value);

break;
case "cellspacing":
el.setAttribute("cellSpacing",value);

break;
case "colspan":
el.setAttribute("colSpan",value);

break;
case "frameborder":
el.setAttribute("frameBorder",value);

break;
case "height":
el.setAttribute("height",value);

break;
case "maxlength":
el.setAttribute("maxLength",value);

break;
case "role":
el.setAttribute("role",value);

break;
case "rowspan":
el.setAttribute("rowSpan",value);

break;
case "type":
el.setAttribute("type",value);

break;
case "usemap":
el.setAttribute("useMap",value);

break;
case "valign":
el.setAttribute("vAlign",value);

break;
case "width":
el.setAttribute("width",value);

break;
case "on":
shadow.dom.add_event_listeners(el,value);

break;
case "style":
if((value == null)){
} else {
if(typeof value === 'string'){
el.setAttribute("style",value);
} else {
if(cljs.core.map_QMARK_(value)){
shadow.dom.set_style(el,value);
} else {
goog.style.setStyle(el,value);

}
}
}

break;
default:
var ks_11980 = cljs.core.name(key);
if(cljs.core.truth_((function (){var or__5002__auto__ = goog.string.startsWith(ks_11980,"data-");
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return goog.string.startsWith(ks_11980,"aria-");
}
})())){
el.setAttribute(ks_11980,value);
} else {
(el[ks_11980] = value);
}

}

return el;
});
shadow.dom.set_attrs = (function shadow$dom$set_attrs(el,attrs){
return cljs.core.reduce_kv((function (el__$1,key,value){
shadow.dom.set_attr_STAR_(el__$1,key,value);

return el__$1;
}),shadow.dom.dom_node(el),attrs);
});
shadow.dom.set_attr = (function shadow$dom$set_attr(el,key,value){
return shadow.dom.set_attr_STAR_(shadow.dom.dom_node(el),key,value);
});
shadow.dom.has_class_QMARK_ = (function shadow$dom$has_class_QMARK_(el,cls){
return goog.dom.classlist.contains(shadow.dom.dom_node(el),cls);
});
shadow.dom.merge_class_string = (function shadow$dom$merge_class_string(current,extra_class){
if(cljs.core.seq(current)){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(current)," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(extra_class)].join('');
} else {
return extra_class;
}
});
shadow.dom.parse_tag = (function shadow$dom$parse_tag(spec){
var spec__$1 = cljs.core.name(spec);
var fdot = spec__$1.indexOf(".");
var fhash = spec__$1.indexOf("#");
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1,null,null], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fdot),null,clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1))),null], null);
} else {
if((fhash > fdot)){
throw ["cant have id after class?",spec__$1].join('');
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1)),fdot),clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);

}
}
}
}
});
shadow.dom.create_dom_node = (function shadow$dom$create_dom_node(tag_def,p__10507){
var map__10508 = p__10507;
var map__10508__$1 = cljs.core.__destructure_map(map__10508);
var props = map__10508__$1;
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__10508__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var tag_props = ({});
var vec__10517 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10517,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10517,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10517,(2),null);
if(cljs.core.truth_(tag_id)){
(tag_props["id"] = tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
(tag_props["class"] = shadow.dom.merge_class_string(class$,tag_classes));
} else {
}

var G__10522 = goog.dom.createDom(tag_name,tag_props);
shadow.dom.set_attrs(G__10522,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996)));

return G__10522;
});
shadow.dom.append = (function shadow$dom$append(var_args){
var G__10528 = arguments.length;
switch (G__10528) {
case 1:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.append.cljs$core$IFn$_invoke$arity$1 = (function (node){
if(cljs.core.truth_(node)){
var temp__5804__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5804__auto__)){
var n = temp__5804__auto__;
document.body.appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$core$IFn$_invoke$arity$2 = (function (el,node){
if(cljs.core.truth_(node)){
var temp__5804__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5804__auto__)){
var n = temp__5804__auto__;
shadow.dom.dom_node(el).appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$lang$maxFixedArity = 2);

shadow.dom.destructure_node = (function shadow$dom$destructure_node(create_fn,p__10539){
var vec__10541 = p__10539;
var seq__10542 = cljs.core.seq(vec__10541);
var first__10543 = cljs.core.first(seq__10542);
var seq__10542__$1 = cljs.core.next(seq__10542);
var nn = first__10543;
var first__10543__$1 = cljs.core.first(seq__10542__$1);
var seq__10542__$2 = cljs.core.next(seq__10542__$1);
var np = first__10543__$1;
var nc = seq__10542__$2;
var node = vec__10541;
if((nn instanceof cljs.core.Keyword)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("invalid dom node",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"node","node",581201198),node], null));
}

if((((np == null)) && ((nc == null)))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__10554 = nn;
var G__10555 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__10554,G__10555) : create_fn.call(null,G__10554,G__10555));
})(),cljs.core.List.EMPTY], null);
} else {
if(cljs.core.map_QMARK_(np)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(nn,np) : create_fn.call(null,nn,np)),nc], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__10556 = nn;
var G__10557 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__10556,G__10557) : create_fn.call(null,G__10556,G__10557));
})(),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(nc,np)], null);

}
}
});
shadow.dom.make_dom_node = (function shadow$dom$make_dom_node(structure){
var vec__10562 = shadow.dom.destructure_node(shadow.dom.create_dom_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10562,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10562,(1),null);
var seq__10566_11995 = cljs.core.seq(node_children);
var chunk__10567_11996 = null;
var count__10568_11997 = (0);
var i__10569_11998 = (0);
while(true){
if((i__10569_11998 < count__10568_11997)){
var child_struct_11999 = chunk__10567_11996.cljs$core$IIndexed$_nth$arity$2(null,i__10569_11998);
var children_12000 = shadow.dom.dom_node(child_struct_11999);
if(cljs.core.seq_QMARK_(children_12000)){
var seq__10618_12001 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_12000));
var chunk__10620_12002 = null;
var count__10621_12003 = (0);
var i__10622_12004 = (0);
while(true){
if((i__10622_12004 < count__10621_12003)){
var child_12006 = chunk__10620_12002.cljs$core$IIndexed$_nth$arity$2(null,i__10622_12004);
if(cljs.core.truth_(child_12006)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_12006);


var G__12007 = seq__10618_12001;
var G__12008 = chunk__10620_12002;
var G__12009 = count__10621_12003;
var G__12010 = (i__10622_12004 + (1));
seq__10618_12001 = G__12007;
chunk__10620_12002 = G__12008;
count__10621_12003 = G__12009;
i__10622_12004 = G__12010;
continue;
} else {
var G__12011 = seq__10618_12001;
var G__12012 = chunk__10620_12002;
var G__12013 = count__10621_12003;
var G__12014 = (i__10622_12004 + (1));
seq__10618_12001 = G__12011;
chunk__10620_12002 = G__12012;
count__10621_12003 = G__12013;
i__10622_12004 = G__12014;
continue;
}
} else {
var temp__5804__auto___12015 = cljs.core.seq(seq__10618_12001);
if(temp__5804__auto___12015){
var seq__10618_12016__$1 = temp__5804__auto___12015;
if(cljs.core.chunked_seq_QMARK_(seq__10618_12016__$1)){
var c__5525__auto___12017 = cljs.core.chunk_first(seq__10618_12016__$1);
var G__12018 = cljs.core.chunk_rest(seq__10618_12016__$1);
var G__12019 = c__5525__auto___12017;
var G__12020 = cljs.core.count(c__5525__auto___12017);
var G__12021 = (0);
seq__10618_12001 = G__12018;
chunk__10620_12002 = G__12019;
count__10621_12003 = G__12020;
i__10622_12004 = G__12021;
continue;
} else {
var child_12022 = cljs.core.first(seq__10618_12016__$1);
if(cljs.core.truth_(child_12022)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_12022);


var G__12023 = cljs.core.next(seq__10618_12016__$1);
var G__12024 = null;
var G__12025 = (0);
var G__12026 = (0);
seq__10618_12001 = G__12023;
chunk__10620_12002 = G__12024;
count__10621_12003 = G__12025;
i__10622_12004 = G__12026;
continue;
} else {
var G__12028 = cljs.core.next(seq__10618_12016__$1);
var G__12029 = null;
var G__12030 = (0);
var G__12031 = (0);
seq__10618_12001 = G__12028;
chunk__10620_12002 = G__12029;
count__10621_12003 = G__12030;
i__10622_12004 = G__12031;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_12000);
}


var G__12032 = seq__10566_11995;
var G__12033 = chunk__10567_11996;
var G__12034 = count__10568_11997;
var G__12035 = (i__10569_11998 + (1));
seq__10566_11995 = G__12032;
chunk__10567_11996 = G__12033;
count__10568_11997 = G__12034;
i__10569_11998 = G__12035;
continue;
} else {
var temp__5804__auto___12036 = cljs.core.seq(seq__10566_11995);
if(temp__5804__auto___12036){
var seq__10566_12037__$1 = temp__5804__auto___12036;
if(cljs.core.chunked_seq_QMARK_(seq__10566_12037__$1)){
var c__5525__auto___12038 = cljs.core.chunk_first(seq__10566_12037__$1);
var G__12039 = cljs.core.chunk_rest(seq__10566_12037__$1);
var G__12040 = c__5525__auto___12038;
var G__12041 = cljs.core.count(c__5525__auto___12038);
var G__12042 = (0);
seq__10566_11995 = G__12039;
chunk__10567_11996 = G__12040;
count__10568_11997 = G__12041;
i__10569_11998 = G__12042;
continue;
} else {
var child_struct_12043 = cljs.core.first(seq__10566_12037__$1);
var children_12044 = shadow.dom.dom_node(child_struct_12043);
if(cljs.core.seq_QMARK_(children_12044)){
var seq__10643_12046 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_12044));
var chunk__10645_12047 = null;
var count__10646_12048 = (0);
var i__10647_12049 = (0);
while(true){
if((i__10647_12049 < count__10646_12048)){
var child_12051 = chunk__10645_12047.cljs$core$IIndexed$_nth$arity$2(null,i__10647_12049);
if(cljs.core.truth_(child_12051)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_12051);


var G__12053 = seq__10643_12046;
var G__12054 = chunk__10645_12047;
var G__12055 = count__10646_12048;
var G__12056 = (i__10647_12049 + (1));
seq__10643_12046 = G__12053;
chunk__10645_12047 = G__12054;
count__10646_12048 = G__12055;
i__10647_12049 = G__12056;
continue;
} else {
var G__12057 = seq__10643_12046;
var G__12058 = chunk__10645_12047;
var G__12059 = count__10646_12048;
var G__12060 = (i__10647_12049 + (1));
seq__10643_12046 = G__12057;
chunk__10645_12047 = G__12058;
count__10646_12048 = G__12059;
i__10647_12049 = G__12060;
continue;
}
} else {
var temp__5804__auto___12062__$1 = cljs.core.seq(seq__10643_12046);
if(temp__5804__auto___12062__$1){
var seq__10643_12063__$1 = temp__5804__auto___12062__$1;
if(cljs.core.chunked_seq_QMARK_(seq__10643_12063__$1)){
var c__5525__auto___12066 = cljs.core.chunk_first(seq__10643_12063__$1);
var G__12067 = cljs.core.chunk_rest(seq__10643_12063__$1);
var G__12068 = c__5525__auto___12066;
var G__12069 = cljs.core.count(c__5525__auto___12066);
var G__12070 = (0);
seq__10643_12046 = G__12067;
chunk__10645_12047 = G__12068;
count__10646_12048 = G__12069;
i__10647_12049 = G__12070;
continue;
} else {
var child_12073 = cljs.core.first(seq__10643_12063__$1);
if(cljs.core.truth_(child_12073)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_12073);


var G__12074 = cljs.core.next(seq__10643_12063__$1);
var G__12075 = null;
var G__12076 = (0);
var G__12077 = (0);
seq__10643_12046 = G__12074;
chunk__10645_12047 = G__12075;
count__10646_12048 = G__12076;
i__10647_12049 = G__12077;
continue;
} else {
var G__12078 = cljs.core.next(seq__10643_12063__$1);
var G__12079 = null;
var G__12080 = (0);
var G__12081 = (0);
seq__10643_12046 = G__12078;
chunk__10645_12047 = G__12079;
count__10646_12048 = G__12080;
i__10647_12049 = G__12081;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_12044);
}


var G__12082 = cljs.core.next(seq__10566_12037__$1);
var G__12083 = null;
var G__12084 = (0);
var G__12085 = (0);
seq__10566_11995 = G__12082;
chunk__10567_11996 = G__12083;
count__10568_11997 = G__12084;
i__10569_11998 = G__12085;
continue;
}
} else {
}
}
break;
}

return node;
});
(cljs.core.Keyword.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.Keyword.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$__$1], null));
}));

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_dom,this$__$1);
}));
if(cljs.core.truth_(((typeof HTMLElement) != 'undefined'))){
(HTMLElement.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(HTMLElement.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
if(cljs.core.truth_(((typeof DocumentFragment) != 'undefined'))){
(DocumentFragment.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(DocumentFragment.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
/**
 * clear node children
 */
shadow.dom.reset = (function shadow$dom$reset(node){
return goog.dom.removeChildren(shadow.dom.dom_node(node));
});
shadow.dom.remove = (function shadow$dom$remove(node){
if((((!((node == null))))?(((((node.cljs$lang$protocol_mask$partition0$ & (8388608))) || ((cljs.core.PROTOCOL_SENTINEL === node.cljs$core$ISeqable$))))?true:false):false)){
var seq__10699 = cljs.core.seq(node);
var chunk__10700 = null;
var count__10701 = (0);
var i__10702 = (0);
while(true){
if((i__10702 < count__10701)){
var n = chunk__10700.cljs$core$IIndexed$_nth$arity$2(null,i__10702);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__12094 = seq__10699;
var G__12095 = chunk__10700;
var G__12096 = count__10701;
var G__12097 = (i__10702 + (1));
seq__10699 = G__12094;
chunk__10700 = G__12095;
count__10701 = G__12096;
i__10702 = G__12097;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__10699);
if(temp__5804__auto__){
var seq__10699__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__10699__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__10699__$1);
var G__12100 = cljs.core.chunk_rest(seq__10699__$1);
var G__12101 = c__5525__auto__;
var G__12102 = cljs.core.count(c__5525__auto__);
var G__12103 = (0);
seq__10699 = G__12100;
chunk__10700 = G__12101;
count__10701 = G__12102;
i__10702 = G__12103;
continue;
} else {
var n = cljs.core.first(seq__10699__$1);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__12104 = cljs.core.next(seq__10699__$1);
var G__12105 = null;
var G__12106 = (0);
var G__12107 = (0);
seq__10699 = G__12104;
chunk__10700 = G__12105;
count__10701 = G__12106;
i__10702 = G__12107;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return goog.dom.removeNode(node);
}
});
shadow.dom.replace_node = (function shadow$dom$replace_node(old,new$){
return goog.dom.replaceNode(shadow.dom.dom_node(new$),shadow.dom.dom_node(old));
});
shadow.dom.text = (function shadow$dom$text(var_args){
var G__10718 = arguments.length;
switch (G__10718) {
case 2:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.text.cljs$core$IFn$_invoke$arity$2 = (function (el,new_text){
return (shadow.dom.dom_node(el).innerText = new_text);
}));

(shadow.dom.text.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.dom_node(el).innerText;
}));

(shadow.dom.text.cljs$lang$maxFixedArity = 2);

shadow.dom.check = (function shadow$dom$check(var_args){
var G__10728 = arguments.length;
switch (G__10728) {
case 1:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.check.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2(el,true);
}));

(shadow.dom.check.cljs$core$IFn$_invoke$arity$2 = (function (el,checked){
return (shadow.dom.dom_node(el).checked = checked);
}));

(shadow.dom.check.cljs$lang$maxFixedArity = 2);

shadow.dom.checked_QMARK_ = (function shadow$dom$checked_QMARK_(el){
return shadow.dom.dom_node(el).checked;
});
shadow.dom.form_elements = (function shadow$dom$form_elements(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).elements));
});
shadow.dom.children = (function shadow$dom$children(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).children));
});
shadow.dom.child_nodes = (function shadow$dom$child_nodes(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).childNodes));
});
shadow.dom.attr = (function shadow$dom$attr(var_args){
var G__10747 = arguments.length;
switch (G__10747) {
case 2:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$2 = (function (el,key){
return shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
}));

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$3 = (function (el,key,default$){
var or__5002__auto__ = shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return default$;
}
}));

(shadow.dom.attr.cljs$lang$maxFixedArity = 3);

shadow.dom.del_attr = (function shadow$dom$del_attr(el,key){
return shadow.dom.dom_node(el).removeAttribute(cljs.core.name(key));
});
shadow.dom.data = (function shadow$dom$data(el,key){
return shadow.dom.dom_node(el).getAttribute(["data-",cljs.core.name(key)].join(''));
});
shadow.dom.set_data = (function shadow$dom$set_data(el,key,value){
return shadow.dom.dom_node(el).setAttribute(["data-",cljs.core.name(key)].join(''),cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));
});
shadow.dom.set_html = (function shadow$dom$set_html(node,text){
return (shadow.dom.dom_node(node).innerHTML = text);
});
shadow.dom.get_html = (function shadow$dom$get_html(node){
return shadow.dom.dom_node(node).innerHTML;
});
shadow.dom.fragment = (function shadow$dom$fragment(var_args){
var args__5732__auto__ = [];
var len__5726__auto___12119 = arguments.length;
var i__5727__auto___12120 = (0);
while(true){
if((i__5727__auto___12120 < len__5726__auto___12119)){
args__5732__auto__.push((arguments[i__5727__auto___12120]));

var G__12121 = (i__5727__auto___12120 + (1));
i__5727__auto___12120 = G__12121;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic = (function (nodes){
var fragment = document.createDocumentFragment();
var seq__10773_12122 = cljs.core.seq(nodes);
var chunk__10774_12123 = null;
var count__10775_12124 = (0);
var i__10776_12125 = (0);
while(true){
if((i__10776_12125 < count__10775_12124)){
var node_12126 = chunk__10774_12123.cljs$core$IIndexed$_nth$arity$2(null,i__10776_12125);
fragment.appendChild(shadow.dom._to_dom(node_12126));


var G__12135 = seq__10773_12122;
var G__12136 = chunk__10774_12123;
var G__12137 = count__10775_12124;
var G__12138 = (i__10776_12125 + (1));
seq__10773_12122 = G__12135;
chunk__10774_12123 = G__12136;
count__10775_12124 = G__12137;
i__10776_12125 = G__12138;
continue;
} else {
var temp__5804__auto___12139 = cljs.core.seq(seq__10773_12122);
if(temp__5804__auto___12139){
var seq__10773_12140__$1 = temp__5804__auto___12139;
if(cljs.core.chunked_seq_QMARK_(seq__10773_12140__$1)){
var c__5525__auto___12141 = cljs.core.chunk_first(seq__10773_12140__$1);
var G__12142 = cljs.core.chunk_rest(seq__10773_12140__$1);
var G__12143 = c__5525__auto___12141;
var G__12144 = cljs.core.count(c__5525__auto___12141);
var G__12145 = (0);
seq__10773_12122 = G__12142;
chunk__10774_12123 = G__12143;
count__10775_12124 = G__12144;
i__10776_12125 = G__12145;
continue;
} else {
var node_12146 = cljs.core.first(seq__10773_12140__$1);
fragment.appendChild(shadow.dom._to_dom(node_12146));


var G__12147 = cljs.core.next(seq__10773_12140__$1);
var G__12148 = null;
var G__12149 = (0);
var G__12150 = (0);
seq__10773_12122 = G__12147;
chunk__10774_12123 = G__12148;
count__10775_12124 = G__12149;
i__10776_12125 = G__12150;
continue;
}
} else {
}
}
break;
}

return (new shadow.dom.NativeColl(fragment));
}));

(shadow.dom.fragment.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(shadow.dom.fragment.cljs$lang$applyTo = (function (seq10769){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq10769));
}));

/**
 * given a html string, eval all <script> tags and return the html without the scripts
 * don't do this for everything, only content you trust.
 */
shadow.dom.eval_scripts = (function shadow$dom$eval_scripts(s){
var scripts = cljs.core.re_seq(/<script[^>]*?>(.+?)<\/script>/,s);
var seq__10795_12151 = cljs.core.seq(scripts);
var chunk__10796_12152 = null;
var count__10797_12153 = (0);
var i__10798_12154 = (0);
while(true){
if((i__10798_12154 < count__10797_12153)){
var vec__10809_12155 = chunk__10796_12152.cljs$core$IIndexed$_nth$arity$2(null,i__10798_12154);
var script_tag_12156 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10809_12155,(0),null);
var script_body_12157 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10809_12155,(1),null);
eval(script_body_12157);


var G__12158 = seq__10795_12151;
var G__12159 = chunk__10796_12152;
var G__12160 = count__10797_12153;
var G__12161 = (i__10798_12154 + (1));
seq__10795_12151 = G__12158;
chunk__10796_12152 = G__12159;
count__10797_12153 = G__12160;
i__10798_12154 = G__12161;
continue;
} else {
var temp__5804__auto___12162 = cljs.core.seq(seq__10795_12151);
if(temp__5804__auto___12162){
var seq__10795_12163__$1 = temp__5804__auto___12162;
if(cljs.core.chunked_seq_QMARK_(seq__10795_12163__$1)){
var c__5525__auto___12164 = cljs.core.chunk_first(seq__10795_12163__$1);
var G__12165 = cljs.core.chunk_rest(seq__10795_12163__$1);
var G__12166 = c__5525__auto___12164;
var G__12167 = cljs.core.count(c__5525__auto___12164);
var G__12168 = (0);
seq__10795_12151 = G__12165;
chunk__10796_12152 = G__12166;
count__10797_12153 = G__12167;
i__10798_12154 = G__12168;
continue;
} else {
var vec__10814_12169 = cljs.core.first(seq__10795_12163__$1);
var script_tag_12170 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10814_12169,(0),null);
var script_body_12171 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10814_12169,(1),null);
eval(script_body_12171);


var G__12172 = cljs.core.next(seq__10795_12163__$1);
var G__12173 = null;
var G__12174 = (0);
var G__12175 = (0);
seq__10795_12151 = G__12172;
chunk__10796_12152 = G__12173;
count__10797_12153 = G__12174;
i__10798_12154 = G__12175;
continue;
}
} else {
}
}
break;
}

return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (s__$1,p__10820){
var vec__10821 = p__10820;
var script_tag = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10821,(0),null);
var script_body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10821,(1),null);
return clojure.string.replace(s__$1,script_tag,"");
}),s,scripts);
});
shadow.dom.str__GT_fragment = (function shadow$dom$str__GT_fragment(s){
var el = document.createElement("div");
(el.innerHTML = s);

return (new shadow.dom.NativeColl(goog.dom.childrenToNode_(document,el)));
});
shadow.dom.node_name = (function shadow$dom$node_name(el){
return shadow.dom.dom_node(el).nodeName;
});
shadow.dom.ancestor_by_class = (function shadow$dom$ancestor_by_class(el,cls){
return goog.dom.getAncestorByClass(shadow.dom.dom_node(el),cls);
});
shadow.dom.ancestor_by_tag = (function shadow$dom$ancestor_by_tag(var_args){
var G__10842 = arguments.length;
switch (G__10842) {
case 2:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2 = (function (el,tag){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag));
}));

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3 = (function (el,tag,cls){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag),cljs.core.name(cls));
}));

(shadow.dom.ancestor_by_tag.cljs$lang$maxFixedArity = 3);

shadow.dom.get_value = (function shadow$dom$get_value(dom){
return goog.dom.forms.getValue(shadow.dom.dom_node(dom));
});
shadow.dom.set_value = (function shadow$dom$set_value(dom,value){
return goog.dom.forms.setValue(shadow.dom.dom_node(dom),value);
});
shadow.dom.px = (function shadow$dom$px(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1((value | (0))),"px"].join('');
});
shadow.dom.pct = (function shadow$dom$pct(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(value),"%"].join('');
});
shadow.dom.remove_style_STAR_ = (function shadow$dom$remove_style_STAR_(el,style){
return el.style.removeProperty(cljs.core.name(style));
});
shadow.dom.remove_style = (function shadow$dom$remove_style(el,style){
var el__$1 = shadow.dom.dom_node(el);
return shadow.dom.remove_style_STAR_(el__$1,style);
});
shadow.dom.remove_styles = (function shadow$dom$remove_styles(el,style_keys){
var el__$1 = shadow.dom.dom_node(el);
var seq__10859 = cljs.core.seq(style_keys);
var chunk__10860 = null;
var count__10861 = (0);
var i__10862 = (0);
while(true){
if((i__10862 < count__10861)){
var it = chunk__10860.cljs$core$IIndexed$_nth$arity$2(null,i__10862);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__12191 = seq__10859;
var G__12192 = chunk__10860;
var G__12193 = count__10861;
var G__12194 = (i__10862 + (1));
seq__10859 = G__12191;
chunk__10860 = G__12192;
count__10861 = G__12193;
i__10862 = G__12194;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__10859);
if(temp__5804__auto__){
var seq__10859__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__10859__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__10859__$1);
var G__12195 = cljs.core.chunk_rest(seq__10859__$1);
var G__12196 = c__5525__auto__;
var G__12197 = cljs.core.count(c__5525__auto__);
var G__12198 = (0);
seq__10859 = G__12195;
chunk__10860 = G__12196;
count__10861 = G__12197;
i__10862 = G__12198;
continue;
} else {
var it = cljs.core.first(seq__10859__$1);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__12199 = cljs.core.next(seq__10859__$1);
var G__12200 = null;
var G__12201 = (0);
var G__12202 = (0);
seq__10859 = G__12199;
chunk__10860 = G__12200;
count__10861 = G__12201;
i__10862 = G__12202;
continue;
}
} else {
return null;
}
}
break;
}
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Coordinate = (function (x,y,__meta,__extmap,__hash){
this.x = x;
this.y = y;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5300__auto__,k__5301__auto__){
var self__ = this;
var this__5300__auto____$1 = this;
return this__5300__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5301__auto__,null);
}));

(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k10880,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__10902 = k10880;
var G__10902__$1 = (((G__10902 instanceof cljs.core.Keyword))?G__10902.fqn:null);
switch (G__10902__$1) {
case "x":
return self__.x;

break;
case "y":
return self__.y;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k10880,else__5303__auto__);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__10906){
var vec__10907 = p__10906;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10907,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__10907,(1),null);
return (f__5321__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5321__auto__.cljs$core$IFn$_invoke$arity$3(ret__5323__auto__,k__5324__auto__,v__5325__auto__) : f__5321__auto__.call(null,ret__5323__auto__,k__5324__auto__,v__5325__auto__));
}),init__5322__auto__,this__5320__auto____$1);
}));

(shadow.dom.Coordinate.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5315__auto__,writer__5316__auto__,opts__5317__auto__){
var self__ = this;
var this__5315__auto____$1 = this;
var pr_pair__5318__auto__ = (function (keyval__5319__auto__){
return cljs.core.pr_sequential_writer(writer__5316__auto__,cljs.core.pr_writer,""," ","",opts__5317__auto__,keyval__5319__auto__);
});
return cljs.core.pr_sequential_writer(writer__5316__auto__,pr_pair__5318__auto__,"#shadow.dom.Coordinate{",", ","}",opts__5317__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"x","x",2099068185),self__.x],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"y","y",-1757859776),self__.y],null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__10879){
var self__ = this;
var G__10879__$1 = this;
return (new cljs.core.RecordIter((0),G__10879__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5298__auto__){
var self__ = this;
var this__5298__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5295__auto__){
var self__ = this;
var this__5295__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5304__auto__){
var self__ = this;
var this__5304__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5296__auto__){
var self__ = this;
var this__5296__auto____$1 = this;
var h__5111__auto__ = self__.__hash;
if((!((h__5111__auto__ == null)))){
return h__5111__auto__;
} else {
var h__5111__auto____$1 = (function (coll__5297__auto__){
return (145542109 ^ cljs.core.hash_unordered_coll(coll__5297__auto__));
})(this__5296__auto____$1);
(self__.__hash = h__5111__auto____$1);

return h__5111__auto____$1;
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this10881,other10882){
var self__ = this;
var this10881__$1 = this;
return (((!((other10882 == null)))) && ((((this10881__$1.constructor === other10882.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this10881__$1.x,other10882.x)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this10881__$1.y,other10882.y)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this10881__$1.__extmap,other10882.__extmap)))))))));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5310__auto__,k__5311__auto__){
var self__ = this;
var this__5310__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"y","y",-1757859776),null,new cljs.core.Keyword(null,"x","x",2099068185),null], null), null),k__5311__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5310__auto____$1),self__.__meta),k__5311__auto__);
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5311__auto__)),null));
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k10880){
var self__ = this;
var this__5307__auto____$1 = this;
var G__10942 = k10880;
var G__10942__$1 = (((G__10942 instanceof cljs.core.Keyword))?G__10942.fqn:null);
switch (G__10942__$1) {
case "x":
case "y":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k10880);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__10879){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__10954 = cljs.core.keyword_identical_QMARK_;
var expr__10955 = k__5309__auto__;
if(cljs.core.truth_((pred__10954.cljs$core$IFn$_invoke$arity$2 ? pred__10954.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"x","x",2099068185),expr__10955) : pred__10954.call(null,new cljs.core.Keyword(null,"x","x",2099068185),expr__10955)))){
return (new shadow.dom.Coordinate(G__10879,self__.y,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__10954.cljs$core$IFn$_invoke$arity$2 ? pred__10954.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"y","y",-1757859776),expr__10955) : pred__10954.call(null,new cljs.core.Keyword(null,"y","y",-1757859776),expr__10955)))){
return (new shadow.dom.Coordinate(self__.x,G__10879,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__10879),null));
}
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"x","x",2099068185),self__.x,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"y","y",-1757859776),self__.y,null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__10879){
var self__ = this;
var this__5299__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,G__10879,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5305__auto__,entry__5306__auto__){
var self__ = this;
var this__5305__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5306__auto__)){
return this__5305__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5306__auto__,(0)),cljs.core._nth(entry__5306__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5305__auto____$1,entry__5306__auto__);
}
}));

(shadow.dom.Coordinate.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"x","x",-555367584,null),new cljs.core.Symbol(null,"y","y",-117328249,null)], null);
}));

(shadow.dom.Coordinate.cljs$lang$type = true);

(shadow.dom.Coordinate.cljs$lang$ctorPrSeq = (function (this__5346__auto__){
return (new cljs.core.List(null,"shadow.dom/Coordinate",null,(1),null));
}));

(shadow.dom.Coordinate.cljs$lang$ctorPrWriter = (function (this__5346__auto__,writer__5347__auto__){
return cljs.core._write(writer__5347__auto__,"shadow.dom/Coordinate");
}));

/**
 * Positional factory function for shadow.dom/Coordinate.
 */
shadow.dom.__GT_Coordinate = (function shadow$dom$__GT_Coordinate(x,y){
return (new shadow.dom.Coordinate(x,y,null,null,null));
});

/**
 * Factory function for shadow.dom/Coordinate, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Coordinate = (function shadow$dom$map__GT_Coordinate(G__10889){
var extmap__5342__auto__ = (function (){var G__10981 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__10889,new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"y","y",-1757859776)], 0));
if(cljs.core.record_QMARK_(G__10889)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__10981);
} else {
return G__10981;
}
})();
return (new shadow.dom.Coordinate(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(G__10889),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(G__10889),null,cljs.core.not_empty(extmap__5342__auto__),null));
});

shadow.dom.get_position = (function shadow$dom$get_position(el){
var pos = goog.style.getPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_client_position = (function shadow$dom$get_client_position(el){
var pos = goog.style.getClientPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_page_offset = (function shadow$dom$get_page_offset(el){
var pos = goog.style.getPageOffset(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Size = (function (w,h,__meta,__extmap,__hash){
this.w = w;
this.h = h;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5300__auto__,k__5301__auto__){
var self__ = this;
var this__5300__auto____$1 = this;
return this__5300__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5301__auto__,null);
}));

(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k11000,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__11020 = k11000;
var G__11020__$1 = (((G__11020 instanceof cljs.core.Keyword))?G__11020.fqn:null);
switch (G__11020__$1) {
case "w":
return self__.w;

break;
case "h":
return self__.h;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k11000,else__5303__auto__);

}
}));

(shadow.dom.Size.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__11032){
var vec__11033 = p__11032;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11033,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11033,(1),null);
return (f__5321__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5321__auto__.cljs$core$IFn$_invoke$arity$3(ret__5323__auto__,k__5324__auto__,v__5325__auto__) : f__5321__auto__.call(null,ret__5323__auto__,k__5324__auto__,v__5325__auto__));
}),init__5322__auto__,this__5320__auto____$1);
}));

(shadow.dom.Size.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5315__auto__,writer__5316__auto__,opts__5317__auto__){
var self__ = this;
var this__5315__auto____$1 = this;
var pr_pair__5318__auto__ = (function (keyval__5319__auto__){
return cljs.core.pr_sequential_writer(writer__5316__auto__,cljs.core.pr_writer,""," ","",opts__5317__auto__,keyval__5319__auto__);
});
return cljs.core.pr_sequential_writer(writer__5316__auto__,pr_pair__5318__auto__,"#shadow.dom.Size{",", ","}",opts__5317__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"w","w",354169001),self__.w],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"h","h",1109658740),self__.h],null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__10999){
var self__ = this;
var G__10999__$1 = this;
return (new cljs.core.RecordIter((0),G__10999__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"w","w",354169001),new cljs.core.Keyword(null,"h","h",1109658740)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Size.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5298__auto__){
var self__ = this;
var this__5298__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Size.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5295__auto__){
var self__ = this;
var this__5295__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5304__auto__){
var self__ = this;
var this__5304__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5296__auto__){
var self__ = this;
var this__5296__auto____$1 = this;
var h__5111__auto__ = self__.__hash;
if((!((h__5111__auto__ == null)))){
return h__5111__auto__;
} else {
var h__5111__auto____$1 = (function (coll__5297__auto__){
return (-1228019642 ^ cljs.core.hash_unordered_coll(coll__5297__auto__));
})(this__5296__auto____$1);
(self__.__hash = h__5111__auto____$1);

return h__5111__auto____$1;
}
}));

(shadow.dom.Size.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this11001,other11002){
var self__ = this;
var this11001__$1 = this;
return (((!((other11002 == null)))) && ((((this11001__$1.constructor === other11002.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this11001__$1.w,other11002.w)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this11001__$1.h,other11002.h)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this11001__$1.__extmap,other11002.__extmap)))))))));
}));

(shadow.dom.Size.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5310__auto__,k__5311__auto__){
var self__ = this;
var this__5310__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),null,new cljs.core.Keyword(null,"h","h",1109658740),null], null), null),k__5311__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5310__auto____$1),self__.__meta),k__5311__auto__);
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5311__auto__)),null));
}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k11000){
var self__ = this;
var this__5307__auto____$1 = this;
var G__11144 = k11000;
var G__11144__$1 = (((G__11144 instanceof cljs.core.Keyword))?G__11144.fqn:null);
switch (G__11144__$1) {
case "w":
case "h":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k11000);

}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__10999){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__11162 = cljs.core.keyword_identical_QMARK_;
var expr__11163 = k__5309__auto__;
if(cljs.core.truth_((pred__11162.cljs$core$IFn$_invoke$arity$2 ? pred__11162.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"w","w",354169001),expr__11163) : pred__11162.call(null,new cljs.core.Keyword(null,"w","w",354169001),expr__11163)))){
return (new shadow.dom.Size(G__10999,self__.h,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__11162.cljs$core$IFn$_invoke$arity$2 ? pred__11162.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"h","h",1109658740),expr__11163) : pred__11162.call(null,new cljs.core.Keyword(null,"h","h",1109658740),expr__11163)))){
return (new shadow.dom.Size(self__.w,G__10999,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__10999),null));
}
}
}));

(shadow.dom.Size.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"w","w",354169001),self__.w,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"h","h",1109658740),self__.h,null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__10999){
var self__ = this;
var this__5299__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,G__10999,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5305__auto__,entry__5306__auto__){
var self__ = this;
var this__5305__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5306__auto__)){
return this__5305__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5306__auto__,(0)),cljs.core._nth(entry__5306__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5305__auto____$1,entry__5306__auto__);
}
}));

(shadow.dom.Size.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"w","w",1994700528,null),new cljs.core.Symbol(null,"h","h",-1544777029,null)], null);
}));

(shadow.dom.Size.cljs$lang$type = true);

(shadow.dom.Size.cljs$lang$ctorPrSeq = (function (this__5346__auto__){
return (new cljs.core.List(null,"shadow.dom/Size",null,(1),null));
}));

(shadow.dom.Size.cljs$lang$ctorPrWriter = (function (this__5346__auto__,writer__5347__auto__){
return cljs.core._write(writer__5347__auto__,"shadow.dom/Size");
}));

/**
 * Positional factory function for shadow.dom/Size.
 */
shadow.dom.__GT_Size = (function shadow$dom$__GT_Size(w,h){
return (new shadow.dom.Size(w,h,null,null,null));
});

/**
 * Factory function for shadow.dom/Size, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Size = (function shadow$dom$map__GT_Size(G__11008){
var extmap__5342__auto__ = (function (){var G__11181 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__11008,new cljs.core.Keyword(null,"w","w",354169001),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"h","h",1109658740)], 0));
if(cljs.core.record_QMARK_(G__11008)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__11181);
} else {
return G__11181;
}
})();
return (new shadow.dom.Size(new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(G__11008),new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(G__11008),null,cljs.core.not_empty(extmap__5342__auto__),null));
});

shadow.dom.size__GT_clj = (function shadow$dom$size__GT_clj(size){
return (new shadow.dom.Size(size.width,size.height,null,null,null));
});
shadow.dom.get_size = (function shadow$dom$get_size(el){
return shadow.dom.size__GT_clj(goog.style.getSize(shadow.dom.dom_node(el)));
});
shadow.dom.get_height = (function shadow$dom$get_height(el){
return shadow.dom.get_size(el).h;
});
shadow.dom.get_viewport_size = (function shadow$dom$get_viewport_size(){
return shadow.dom.size__GT_clj(goog.dom.getViewportSize());
});
shadow.dom.first_child = (function shadow$dom$first_child(el){
return (shadow.dom.dom_node(el).children[(0)]);
});
shadow.dom.select_option_values = (function shadow$dom$select_option_values(el){
var native$ = shadow.dom.dom_node(el);
var opts = (native$["options"]);
var a__5590__auto__ = opts;
var l__5591__auto__ = a__5590__auto__.length;
var i = (0);
var ret = cljs.core.PersistentVector.EMPTY;
while(true){
if((i < l__5591__auto__)){
var G__12242 = (i + (1));
var G__12243 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,(opts[i]["value"]));
i = G__12242;
ret = G__12243;
continue;
} else {
return ret;
}
break;
}
});
shadow.dom.build_url = (function shadow$dom$build_url(path,query_params){
if(cljs.core.empty_QMARK_(query_params)){
return path;
} else {
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path),"?",clojure.string.join.cljs$core$IFn$_invoke$arity$2("&",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__11300){
var vec__11302 = p__11300;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11302,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11302,(1),null);
return [cljs.core.name(k),"=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(encodeURIComponent(cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)))].join('');
}),query_params))].join('');
}
});
shadow.dom.redirect = (function shadow$dom$redirect(var_args){
var G__11325 = arguments.length;
switch (G__11325) {
case 1:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1 = (function (path){
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2(path,cljs.core.PersistentArrayMap.EMPTY);
}));

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2 = (function (path,query_params){
return (document["location"]["href"] = shadow.dom.build_url(path,query_params));
}));

(shadow.dom.redirect.cljs$lang$maxFixedArity = 2);

shadow.dom.reload_BANG_ = (function shadow$dom$reload_BANG_(){
return (document.location.href = document.location.href);
});
shadow.dom.tag_name = (function shadow$dom$tag_name(el){
var dom = shadow.dom.dom_node(el);
return dom.tagName;
});
shadow.dom.insert_after = (function shadow$dom$insert_after(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingAfter(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_before = (function shadow$dom$insert_before(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingBefore(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_first = (function shadow$dom$insert_first(ref,new$){
var temp__5802__auto__ = shadow.dom.dom_node(ref).firstChild;
if(cljs.core.truth_(temp__5802__auto__)){
var child = temp__5802__auto__;
return shadow.dom.insert_before(child,new$);
} else {
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2(ref,new$);
}
});
shadow.dom.index_of = (function shadow$dom$index_of(el){
var el__$1 = shadow.dom.dom_node(el);
var i = (0);
while(true){
var ps = el__$1.previousSibling;
if((ps == null)){
return i;
} else {
var G__12251 = ps;
var G__12252 = (i + (1));
el__$1 = G__12251;
i = G__12252;
continue;
}
break;
}
});
shadow.dom.get_parent = (function shadow$dom$get_parent(el){
return goog.dom.getParentElement(shadow.dom.dom_node(el));
});
shadow.dom.parents = (function shadow$dom$parents(el){
var parent = shadow.dom.get_parent(el);
if(cljs.core.truth_(parent)){
return cljs.core.cons(parent,(new cljs.core.LazySeq(null,(function (){
return (shadow.dom.parents.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.parents.cljs$core$IFn$_invoke$arity$1(parent) : shadow.dom.parents.call(null,parent));
}),null,null)));
} else {
return null;
}
});
shadow.dom.matches = (function shadow$dom$matches(el,sel){
return shadow.dom.dom_node(el).matches(sel);
});
shadow.dom.get_next_sibling = (function shadow$dom$get_next_sibling(el){
return goog.dom.getNextElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.get_previous_sibling = (function shadow$dom$get_previous_sibling(el){
return goog.dom.getPreviousElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.xmlns = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, ["svg","http://www.w3.org/2000/svg","xlink","http://www.w3.org/1999/xlink"], null));
shadow.dom.create_svg_node = (function shadow$dom$create_svg_node(tag_def,props){
var vec__11512 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11512,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11512,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11512,(2),null);
var el = document.createElementNS("http://www.w3.org/2000/svg",tag_name);
if(cljs.core.truth_(tag_id)){
el.setAttribute("id",tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
el.setAttribute("class",shadow.dom.merge_class_string(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props),tag_classes));
} else {
}

var seq__11519_12261 = cljs.core.seq(props);
var chunk__11520_12262 = null;
var count__11521_12263 = (0);
var i__11522_12264 = (0);
while(true){
if((i__11522_12264 < count__11521_12263)){
var vec__11605_12299 = chunk__11520_12262.cljs$core$IIndexed$_nth$arity$2(null,i__11522_12264);
var k_12300 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11605_12299,(0),null);
var v_12301 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11605_12299,(1),null);
el.setAttributeNS((function (){var temp__5804__auto__ = cljs.core.namespace(k_12300);
if(cljs.core.truth_(temp__5804__auto__)){
var ns = temp__5804__auto__;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_12300),v_12301);


var G__12312 = seq__11519_12261;
var G__12313 = chunk__11520_12262;
var G__12314 = count__11521_12263;
var G__12315 = (i__11522_12264 + (1));
seq__11519_12261 = G__12312;
chunk__11520_12262 = G__12313;
count__11521_12263 = G__12314;
i__11522_12264 = G__12315;
continue;
} else {
var temp__5804__auto___12320 = cljs.core.seq(seq__11519_12261);
if(temp__5804__auto___12320){
var seq__11519_12321__$1 = temp__5804__auto___12320;
if(cljs.core.chunked_seq_QMARK_(seq__11519_12321__$1)){
var c__5525__auto___12322 = cljs.core.chunk_first(seq__11519_12321__$1);
var G__12323 = cljs.core.chunk_rest(seq__11519_12321__$1);
var G__12324 = c__5525__auto___12322;
var G__12325 = cljs.core.count(c__5525__auto___12322);
var G__12326 = (0);
seq__11519_12261 = G__12323;
chunk__11520_12262 = G__12324;
count__11521_12263 = G__12325;
i__11522_12264 = G__12326;
continue;
} else {
var vec__11621_12327 = cljs.core.first(seq__11519_12321__$1);
var k_12328 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11621_12327,(0),null);
var v_12329 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11621_12327,(1),null);
el.setAttributeNS((function (){var temp__5804__auto____$1 = cljs.core.namespace(k_12328);
if(cljs.core.truth_(temp__5804__auto____$1)){
var ns = temp__5804__auto____$1;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_12328),v_12329);


var G__12331 = cljs.core.next(seq__11519_12321__$1);
var G__12332 = null;
var G__12333 = (0);
var G__12334 = (0);
seq__11519_12261 = G__12331;
chunk__11520_12262 = G__12332;
count__11521_12263 = G__12333;
i__11522_12264 = G__12334;
continue;
}
} else {
}
}
break;
}

return el;
});
shadow.dom.svg_node = (function shadow$dom$svg_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$SVGElement$))))?true:false):false)){
return el.shadow$dom$SVGElement$_to_svg$arity$1(null);
} else {
return el;

}
}
});
shadow.dom.make_svg_node = (function shadow$dom$make_svg_node(structure){
var vec__11647 = shadow.dom.destructure_node(shadow.dom.create_svg_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11647,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11647,(1),null);
var seq__11665_12338 = cljs.core.seq(node_children);
var chunk__11667_12339 = null;
var count__11668_12340 = (0);
var i__11669_12341 = (0);
while(true){
if((i__11669_12341 < count__11668_12340)){
var child_struct_12343 = chunk__11667_12339.cljs$core$IIndexed$_nth$arity$2(null,i__11669_12341);
if((!((child_struct_12343 == null)))){
if(typeof child_struct_12343 === 'string'){
var text_12345 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_12345),child_struct_12343].join(''));
} else {
var children_12347 = shadow.dom.svg_node(child_struct_12343);
if(cljs.core.seq_QMARK_(children_12347)){
var seq__11791_12348 = cljs.core.seq(children_12347);
var chunk__11793_12349 = null;
var count__11794_12350 = (0);
var i__11795_12351 = (0);
while(true){
if((i__11795_12351 < count__11794_12350)){
var child_12352 = chunk__11793_12349.cljs$core$IIndexed$_nth$arity$2(null,i__11795_12351);
if(cljs.core.truth_(child_12352)){
node.appendChild(child_12352);


var G__12353 = seq__11791_12348;
var G__12354 = chunk__11793_12349;
var G__12355 = count__11794_12350;
var G__12356 = (i__11795_12351 + (1));
seq__11791_12348 = G__12353;
chunk__11793_12349 = G__12354;
count__11794_12350 = G__12355;
i__11795_12351 = G__12356;
continue;
} else {
var G__12357 = seq__11791_12348;
var G__12358 = chunk__11793_12349;
var G__12359 = count__11794_12350;
var G__12360 = (i__11795_12351 + (1));
seq__11791_12348 = G__12357;
chunk__11793_12349 = G__12358;
count__11794_12350 = G__12359;
i__11795_12351 = G__12360;
continue;
}
} else {
var temp__5804__auto___12361 = cljs.core.seq(seq__11791_12348);
if(temp__5804__auto___12361){
var seq__11791_12362__$1 = temp__5804__auto___12361;
if(cljs.core.chunked_seq_QMARK_(seq__11791_12362__$1)){
var c__5525__auto___12364 = cljs.core.chunk_first(seq__11791_12362__$1);
var G__12365 = cljs.core.chunk_rest(seq__11791_12362__$1);
var G__12366 = c__5525__auto___12364;
var G__12367 = cljs.core.count(c__5525__auto___12364);
var G__12368 = (0);
seq__11791_12348 = G__12365;
chunk__11793_12349 = G__12366;
count__11794_12350 = G__12367;
i__11795_12351 = G__12368;
continue;
} else {
var child_12369 = cljs.core.first(seq__11791_12362__$1);
if(cljs.core.truth_(child_12369)){
node.appendChild(child_12369);


var G__12370 = cljs.core.next(seq__11791_12362__$1);
var G__12371 = null;
var G__12372 = (0);
var G__12373 = (0);
seq__11791_12348 = G__12370;
chunk__11793_12349 = G__12371;
count__11794_12350 = G__12372;
i__11795_12351 = G__12373;
continue;
} else {
var G__12374 = cljs.core.next(seq__11791_12362__$1);
var G__12375 = null;
var G__12376 = (0);
var G__12377 = (0);
seq__11791_12348 = G__12374;
chunk__11793_12349 = G__12375;
count__11794_12350 = G__12376;
i__11795_12351 = G__12377;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_12347);
}
}


var G__12378 = seq__11665_12338;
var G__12379 = chunk__11667_12339;
var G__12380 = count__11668_12340;
var G__12381 = (i__11669_12341 + (1));
seq__11665_12338 = G__12378;
chunk__11667_12339 = G__12379;
count__11668_12340 = G__12380;
i__11669_12341 = G__12381;
continue;
} else {
var G__12382 = seq__11665_12338;
var G__12383 = chunk__11667_12339;
var G__12384 = count__11668_12340;
var G__12385 = (i__11669_12341 + (1));
seq__11665_12338 = G__12382;
chunk__11667_12339 = G__12383;
count__11668_12340 = G__12384;
i__11669_12341 = G__12385;
continue;
}
} else {
var temp__5804__auto___12386 = cljs.core.seq(seq__11665_12338);
if(temp__5804__auto___12386){
var seq__11665_12391__$1 = temp__5804__auto___12386;
if(cljs.core.chunked_seq_QMARK_(seq__11665_12391__$1)){
var c__5525__auto___12392 = cljs.core.chunk_first(seq__11665_12391__$1);
var G__12393 = cljs.core.chunk_rest(seq__11665_12391__$1);
var G__12394 = c__5525__auto___12392;
var G__12395 = cljs.core.count(c__5525__auto___12392);
var G__12396 = (0);
seq__11665_12338 = G__12393;
chunk__11667_12339 = G__12394;
count__11668_12340 = G__12395;
i__11669_12341 = G__12396;
continue;
} else {
var child_struct_12398 = cljs.core.first(seq__11665_12391__$1);
if((!((child_struct_12398 == null)))){
if(typeof child_struct_12398 === 'string'){
var text_12399 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_12399),child_struct_12398].join(''));
} else {
var children_12404 = shadow.dom.svg_node(child_struct_12398);
if(cljs.core.seq_QMARK_(children_12404)){
var seq__11807_12407 = cljs.core.seq(children_12404);
var chunk__11810_12408 = null;
var count__11811_12409 = (0);
var i__11812_12410 = (0);
while(true){
if((i__11812_12410 < count__11811_12409)){
var child_12416 = chunk__11810_12408.cljs$core$IIndexed$_nth$arity$2(null,i__11812_12410);
if(cljs.core.truth_(child_12416)){
node.appendChild(child_12416);


var G__12418 = seq__11807_12407;
var G__12419 = chunk__11810_12408;
var G__12420 = count__11811_12409;
var G__12421 = (i__11812_12410 + (1));
seq__11807_12407 = G__12418;
chunk__11810_12408 = G__12419;
count__11811_12409 = G__12420;
i__11812_12410 = G__12421;
continue;
} else {
var G__12422 = seq__11807_12407;
var G__12423 = chunk__11810_12408;
var G__12424 = count__11811_12409;
var G__12425 = (i__11812_12410 + (1));
seq__11807_12407 = G__12422;
chunk__11810_12408 = G__12423;
count__11811_12409 = G__12424;
i__11812_12410 = G__12425;
continue;
}
} else {
var temp__5804__auto___12426__$1 = cljs.core.seq(seq__11807_12407);
if(temp__5804__auto___12426__$1){
var seq__11807_12431__$1 = temp__5804__auto___12426__$1;
if(cljs.core.chunked_seq_QMARK_(seq__11807_12431__$1)){
var c__5525__auto___12432 = cljs.core.chunk_first(seq__11807_12431__$1);
var G__12433 = cljs.core.chunk_rest(seq__11807_12431__$1);
var G__12434 = c__5525__auto___12432;
var G__12435 = cljs.core.count(c__5525__auto___12432);
var G__12436 = (0);
seq__11807_12407 = G__12433;
chunk__11810_12408 = G__12434;
count__11811_12409 = G__12435;
i__11812_12410 = G__12436;
continue;
} else {
var child_12437 = cljs.core.first(seq__11807_12431__$1);
if(cljs.core.truth_(child_12437)){
node.appendChild(child_12437);


var G__12438 = cljs.core.next(seq__11807_12431__$1);
var G__12439 = null;
var G__12440 = (0);
var G__12441 = (0);
seq__11807_12407 = G__12438;
chunk__11810_12408 = G__12439;
count__11811_12409 = G__12440;
i__11812_12410 = G__12441;
continue;
} else {
var G__12442 = cljs.core.next(seq__11807_12431__$1);
var G__12443 = null;
var G__12444 = (0);
var G__12445 = (0);
seq__11807_12407 = G__12442;
chunk__11810_12408 = G__12443;
count__11811_12409 = G__12444;
i__11812_12410 = G__12445;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_12404);
}
}


var G__12446 = cljs.core.next(seq__11665_12391__$1);
var G__12447 = null;
var G__12448 = (0);
var G__12449 = (0);
seq__11665_12338 = G__12446;
chunk__11667_12339 = G__12447;
count__11668_12340 = G__12448;
i__11669_12341 = G__12449;
continue;
} else {
var G__12450 = cljs.core.next(seq__11665_12391__$1);
var G__12451 = null;
var G__12452 = (0);
var G__12453 = (0);
seq__11665_12338 = G__12450;
chunk__11667_12339 = G__12451;
count__11668_12340 = G__12452;
i__11669_12341 = G__12453;
continue;
}
}
} else {
}
}
break;
}

return node;
});
(shadow.dom.SVGElement["string"] = true);

(shadow.dom._to_svg["string"] = (function (this$){
if((this$ instanceof cljs.core.Keyword)){
return shadow.dom.make_svg_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$], null));
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("strings cannot be in svgs",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"this","this",-611633625),this$], null));
}
}));

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_svg_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_svg,this$__$1);
}));

(shadow.dom.SVGElement["null"] = true);

(shadow.dom._to_svg["null"] = (function (_){
return null;
}));
shadow.dom.svg = (function shadow$dom$svg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___12454 = arguments.length;
var i__5727__auto___12455 = (0);
while(true){
if((i__5727__auto___12455 < len__5726__auto___12454)){
args__5732__auto__.push((arguments[i__5727__auto___12455]));

var G__12456 = (i__5727__auto___12455 + (1));
i__5727__auto___12455 = G__12456;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic = (function (attrs,children){
return shadow.dom._to_svg(cljs.core.vec(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),attrs], null),children)));
}));

(shadow.dom.svg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.dom.svg.cljs$lang$applyTo = (function (seq11834){
var G__11835 = cljs.core.first(seq11834);
var seq11834__$1 = cljs.core.next(seq11834);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__11835,seq11834__$1);
}));


//# sourceMappingURL=shadow.dom.js.map
