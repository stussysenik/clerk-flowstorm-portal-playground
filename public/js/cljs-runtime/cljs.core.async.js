goog.provide('cljs.core.async');
goog.scope(function(){
  cljs.core.async.goog$module$goog$array = goog.module.get('goog.array');
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async12678 = (function (f,blockable,meta12679){
this.f = f;
this.blockable = blockable;
this.meta12679 = meta12679;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async12678.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_12680,meta12679__$1){
var self__ = this;
var _12680__$1 = this;
return (new cljs.core.async.t_cljs$core$async12678(self__.f,self__.blockable,meta12679__$1));
}));

(cljs.core.async.t_cljs$core$async12678.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_12680){
var self__ = this;
var _12680__$1 = this;
return self__.meta12679;
}));

(cljs.core.async.t_cljs$core$async12678.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async12678.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async12678.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async12678.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async12678.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta12679","meta12679",280096201,null)], null);
}));

(cljs.core.async.t_cljs$core$async12678.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async12678.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async12678");

(cljs.core.async.t_cljs$core$async12678.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async12678");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async12678.
 */
cljs.core.async.__GT_t_cljs$core$async12678 = (function cljs$core$async$__GT_t_cljs$core$async12678(f,blockable,meta12679){
return (new cljs.core.async.t_cljs$core$async12678(f,blockable,meta12679));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__12673 = arguments.length;
switch (G__12673) {
case 1:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1 = (function (f){
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(f,true);
}));

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2 = (function (f,blockable){
return (new cljs.core.async.t_cljs$core$async12678(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
}));

(cljs.core.async.fn_handler.cljs$lang$maxFixedArity = 2);

/**
 * Returns a fixed buffer of size n. When full, puts will block/park.
 */
cljs.core.async.buffer = (function cljs$core$async$buffer(n){
return cljs.core.async.impl.buffers.fixed_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete but
 *   val will be dropped (no transfer).
 */
cljs.core.async.dropping_buffer = (function cljs$core$async$dropping_buffer(n){
return cljs.core.async.impl.buffers.dropping_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete, and be
 *   buffered, but oldest elements in buffer will be dropped (not
 *   transferred).
 */
cljs.core.async.sliding_buffer = (function cljs$core$async$sliding_buffer(n){
return cljs.core.async.impl.buffers.sliding_buffer(n);
});
/**
 * Returns true if a channel created with buff will never block. That is to say,
 * puts into this buffer will never cause the buffer to be full. 
 */
cljs.core.async.unblocking_buffer_QMARK_ = (function cljs$core$async$unblocking_buffer_QMARK_(buff){
if((!((buff == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === buff.cljs$core$async$impl$protocols$UnblockingBuffer$)))){
return true;
} else {
if((!buff.cljs$lang$protocol_mask$partition$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
}
});
/**
 * Creates a channel with an optional buffer, an optional transducer (like (map f),
 *   (filter p) etc or a composition thereof), and an optional exception handler.
 *   If buf-or-n is a number, will create and use a fixed buffer of that size. If a
 *   transducer is supplied a buffer must be specified. ex-handler must be a
 *   fn of one argument - if an exception occurs during transformation it will be called
 *   with the thrown value as an argument, and any non-nil return value will be placed
 *   in the channel.
 */
cljs.core.async.chan = (function cljs$core$async$chan(var_args){
var G__12702 = arguments.length;
switch (G__12702) {
case 0:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1 = (function (buf_or_n){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,null,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2 = (function (buf_or_n,xform){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,xform,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3 = (function (buf_or_n,xform,ex_handler){
var buf_or_n__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(buf_or_n,(0)))?null:buf_or_n);
if(cljs.core.truth_(xform)){
if(cljs.core.truth_(buf_or_n__$1)){
} else {
throw (new Error(["Assert failed: ","buffer must be supplied when transducer is","\n","buf-or-n"].join('')));
}
} else {
}

return cljs.core.async.impl.channels.chan.cljs$core$IFn$_invoke$arity$3(((typeof buf_or_n__$1 === 'number')?cljs.core.async.buffer(buf_or_n__$1):buf_or_n__$1),xform,ex_handler);
}));

(cljs.core.async.chan.cljs$lang$maxFixedArity = 3);

/**
 * Creates a promise channel with an optional transducer, and an optional
 *   exception-handler. A promise channel can take exactly one value that consumers
 *   will receive. Once full, puts complete but val is dropped (no transfer).
 *   Consumers will block until either a value is placed in the channel or the
 *   channel is closed. See chan for the semantics of xform and ex-handler.
 */
cljs.core.async.promise_chan = (function cljs$core$async$promise_chan(var_args){
var G__12727 = arguments.length;
switch (G__12727) {
case 0:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1 = (function (xform){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2(xform,null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2 = (function (xform,ex_handler){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(cljs.core.async.impl.buffers.promise_buffer(),xform,ex_handler);
}));

(cljs.core.async.promise_chan.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel that will close after msecs
 */
cljs.core.async.timeout = (function cljs$core$async$timeout(msecs){
return cljs.core.async.impl.timers.timeout(msecs);
});
/**
 * takes a val from port. Must be called inside a (go ...) block. Will
 *   return nil if closed. Will park if nothing is available.
 *   Returns true unless port is already closed
 */
cljs.core.async._LT__BANG_ = (function cljs$core$async$_LT__BANG_(port){
throw (new Error("<! used not in (go ...) block"));
});
/**
 * Asynchronously takes a val from port, passing to fn1. Will pass nil
 * if closed. If on-caller? (default true) is true, and value is
 * immediately available, will call fn1 on calling thread.
 * Returns nil.
 */
cljs.core.async.take_BANG_ = (function cljs$core$async$take_BANG_(var_args){
var G__12741 = arguments.length;
switch (G__12741) {
case 2:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,fn1){
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3(port,fn1,true);
}));

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,fn1,on_caller_QMARK_){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(ret)){
var val_15265 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_15265) : fn1.call(null,val_15265));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_15265) : fn1.call(null,val_15265));
}));
}
} else {
}

return null;
}));

(cljs.core.async.take_BANG_.cljs$lang$maxFixedArity = 3);

cljs.core.async.nop = (function cljs$core$async$nop(_){
return null;
});
cljs.core.async.fhnop = cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(cljs.core.async.nop);
/**
 * puts a val into port. nil values are not allowed. Must be called
 *   inside a (go ...) block. Will park if no buffer space is available.
 *   Returns true unless port is already closed.
 */
cljs.core.async._GT__BANG_ = (function cljs$core$async$_GT__BANG_(port,val){
throw (new Error(">! used not in (go ...) block"));
});
/**
 * Asynchronously puts a val into port, calling fn1 (if supplied) when
 * complete. nil values are not allowed. Will throw if closed. If
 * on-caller? (default true) is true, and the put is immediately
 * accepted, will call fn1 on calling thread.  Returns nil.
 */
cljs.core.async.put_BANG_ = (function cljs$core$async$put_BANG_(var_args){
var G__12765 = arguments.length;
switch (G__12765) {
case 2:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,val){
var temp__5802__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fhnop);
if(cljs.core.truth_(temp__5802__auto__)){
var ret = temp__5802__auto__;
return cljs.core.deref(ret);
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,val,fn1){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4(port,val,fn1,true);
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4 = (function (port,val,fn1,on_caller_QMARK_){
var temp__5802__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(temp__5802__auto__)){
var retb = temp__5802__auto__;
var ret = cljs.core.deref(retb);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
}));
}

return ret;
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$lang$maxFixedArity = 4);

cljs.core.async.close_BANG_ = (function cljs$core$async$close_BANG_(port){
return cljs.core.async.impl.protocols.close_BANG_(port);
});
cljs.core.async.random_array = (function cljs$core$async$random_array(n){
var a = (new Array(n));
var n__5593__auto___15283 = n;
var x_15284 = (0);
while(true){
if((x_15284 < n__5593__auto___15283)){
(a[x_15284] = x_15284);

var G__15286 = (x_15284 + (1));
x_15284 = G__15286;
continue;
} else {
}
break;
}

cljs.core.async.goog$module$goog$array.shuffle(a);

return a;
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async12772 = (function (flag,meta12773){
this.flag = flag;
this.meta12773 = meta12773;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async12772.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_12774,meta12773__$1){
var self__ = this;
var _12774__$1 = this;
return (new cljs.core.async.t_cljs$core$async12772(self__.flag,meta12773__$1));
}));

(cljs.core.async.t_cljs$core$async12772.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_12774){
var self__ = this;
var _12774__$1 = this;
return self__.meta12773;
}));

(cljs.core.async.t_cljs$core$async12772.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async12772.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async12772.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async12772.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async12772.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta12773","meta12773",1062214048,null)], null);
}));

(cljs.core.async.t_cljs$core$async12772.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async12772.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async12772");

(cljs.core.async.t_cljs$core$async12772.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async12772");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async12772.
 */
cljs.core.async.__GT_t_cljs$core$async12772 = (function cljs$core$async$__GT_t_cljs$core$async12772(flag,meta12773){
return (new cljs.core.async.t_cljs$core$async12772(flag,meta12773));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async12772(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async12776 = (function (flag,cb,meta12777){
this.flag = flag;
this.cb = cb;
this.meta12777 = meta12777;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async12776.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_12778,meta12777__$1){
var self__ = this;
var _12778__$1 = this;
return (new cljs.core.async.t_cljs$core$async12776(self__.flag,self__.cb,meta12777__$1));
}));

(cljs.core.async.t_cljs$core$async12776.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_12778){
var self__ = this;
var _12778__$1 = this;
return self__.meta12777;
}));

(cljs.core.async.t_cljs$core$async12776.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async12776.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async12776.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async12776.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async12776.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta12777","meta12777",-1966173291,null)], null);
}));

(cljs.core.async.t_cljs$core$async12776.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async12776.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async12776");

(cljs.core.async.t_cljs$core$async12776.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async12776");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async12776.
 */
cljs.core.async.__GT_t_cljs$core$async12776 = (function cljs$core$async$__GT_t_cljs$core$async12776(flag,cb,meta12777){
return (new cljs.core.async.t_cljs$core$async12776(flag,cb,meta12777));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async12776(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * returns derefable [val port] if immediate, nil if enqueued
 */
cljs.core.async.do_alts = (function cljs$core$async$do_alts(fret,ports,opts){
if((cljs.core.count(ports) > (0))){
} else {
throw (new Error(["Assert failed: ","alts must have at least one channel operation","\n","(pos? (count ports))"].join('')));
}

var flag = cljs.core.async.alt_flag();
var n = cljs.core.count(ports);
var idxs = cljs.core.async.random_array(n);
var priority = new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(opts);
var ret = (function (){var i = (0);
while(true){
if((i < n)){
var idx = (cljs.core.truth_(priority)?i:(idxs[i]));
var port = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports,idx);
var wport = ((cljs.core.vector_QMARK_(port))?(port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((0)) : port.call(null,(0))):null);
var vbox = (cljs.core.truth_(wport)?(function (){var val = (port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((1)) : port.call(null,(1)));
return cljs.core.async.impl.protocols.put_BANG_(wport,val,cljs.core.async.alt_handler(flag,((function (i,val,idx,port,wport,flag,n,idxs,priority){
return (function (p1__12804_SHARP_){
var G__12842 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__12804_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__12842) : fret.call(null,G__12842));
});})(i,val,idx,port,wport,flag,n,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,n,idxs,priority){
return (function (p1__12805_SHARP_){
var G__12847 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__12805_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__12847) : fret.call(null,G__12847));
});})(i,idx,port,wport,flag,n,idxs,priority))
)));
if(cljs.core.truth_(vbox)){
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.deref(vbox),(function (){var or__5002__auto__ = wport;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return port;
}
})()], null));
} else {
var G__15306 = (i + (1));
i = G__15306;
continue;
}
} else {
return null;
}
break;
}
})();
var or__5002__auto__ = ret;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
if(cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"default","default",-1987822328))){
var temp__5804__auto__ = (function (){var and__5000__auto__ = flag.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1(null);
if(cljs.core.truth_(and__5000__auto__)){
return flag.cljs$core$async$impl$protocols$Handler$commit$arity$1(null);
} else {
return and__5000__auto__;
}
})();
if(cljs.core.truth_(temp__5804__auto__)){
var got = temp__5804__auto__;
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"default","default",-1987822328).cljs$core$IFn$_invoke$arity$1(opts),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Completes at most one of several channel operations. Must be called
 * inside a (go ...) block. ports is a vector of channel endpoints,
 * which can be either a channel to take from or a vector of
 *   [channel-to-put-to val-to-put], in any combination. Takes will be
 *   made as if by <!, and puts will be made as if by >!. Unless
 *   the :priority option is true, if more than one port operation is
 *   ready a non-deterministic choice will be made. If no operation is
 *   ready and a :default value is supplied, [default-val :default] will
 *   be returned, otherwise alts! will park until the first operation to
 *   become ready completes. Returns [val port] of the completed
 *   operation, where val is the value taken for takes, and a
 *   boolean (true unless already closed, as per put!) for puts.
 * 
 *   opts are passed as :key val ... Supported options:
 * 
 *   :default val - the value to use if none of the operations are immediately ready
 *   :priority true - (default nil) when true, the operations will be tried in order.
 * 
 *   Note: there is no guarantee that the port exps or val exprs will be
 *   used, nor in what order should they be, so they should not be
 *   depended upon for side effects.
 */
cljs.core.async.alts_BANG_ = (function cljs$core$async$alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___15307 = arguments.length;
var i__5727__auto___15308 = (0);
while(true){
if((i__5727__auto___15308 < len__5726__auto___15307)){
args__5732__auto__.push((arguments[i__5727__auto___15308]));

var G__15309 = (i__5727__auto___15308 + (1));
i__5727__auto___15308 = G__15309;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__12868){
var map__12872 = p__12868;
var map__12872__$1 = cljs.core.__destructure_map(map__12872);
var opts = map__12872__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq12860){
var G__12861 = cljs.core.first(seq12860);
var seq12860__$1 = cljs.core.next(seq12860);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__12861,seq12860__$1);
}));

/**
 * Puts a val into port if it's possible to do so immediately.
 *   nil values are not allowed. Never blocks. Returns true if offer succeeds.
 */
cljs.core.async.offer_BANG_ = (function cljs$core$async$offer_BANG_(port,val){
var ret = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes a val from port if it's possible to do so immediately.
 *   Never blocks. Returns value if successful, nil otherwise.
 */
cljs.core.async.poll_BANG_ = (function cljs$core$async$poll_BANG_(port){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes elements from the from channel and supplies them to the to
 * channel. By default, the to channel will be closed when the from
 * channel closes, but can be determined by the close?  parameter. Will
 * stop consuming the from channel if the to channel closes
 */
cljs.core.async.pipe = (function cljs$core$async$pipe(var_args){
var G__12893 = arguments.length;
switch (G__12893) {
case 2:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2 = (function (from,to){
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3(from,to,true);
}));

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3 = (function (from,to,close_QMARK_){
var c__12570__auto___15319 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = (function (state_12995){
var state_val_12996 = (state_12995[(1)]);
if((state_val_12996 === (7))){
var inst_12990 = (state_12995[(2)]);
var state_12995__$1 = state_12995;
var statearr_13004_15320 = state_12995__$1;
(statearr_13004_15320[(2)] = inst_12990);

(statearr_13004_15320[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12996 === (1))){
var state_12995__$1 = state_12995;
var statearr_13005_15321 = state_12995__$1;
(statearr_13005_15321[(2)] = null);

(statearr_13005_15321[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12996 === (4))){
var inst_12969 = (state_12995[(7)]);
var inst_12969__$1 = (state_12995[(2)]);
var inst_12970 = (inst_12969__$1 == null);
var state_12995__$1 = (function (){var statearr_13011 = state_12995;
(statearr_13011[(7)] = inst_12969__$1);

return statearr_13011;
})();
if(cljs.core.truth_(inst_12970)){
var statearr_13012_15323 = state_12995__$1;
(statearr_13012_15323[(1)] = (5));

} else {
var statearr_13013_15324 = state_12995__$1;
(statearr_13013_15324[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12996 === (13))){
var state_12995__$1 = state_12995;
var statearr_13020_15325 = state_12995__$1;
(statearr_13020_15325[(2)] = null);

(statearr_13020_15325[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12996 === (6))){
var inst_12969 = (state_12995[(7)]);
var state_12995__$1 = state_12995;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_12995__$1,(11),to,inst_12969);
} else {
if((state_val_12996 === (3))){
var inst_12992 = (state_12995[(2)]);
var state_12995__$1 = state_12995;
return cljs.core.async.impl.ioc_helpers.return_chan(state_12995__$1,inst_12992);
} else {
if((state_val_12996 === (12))){
var state_12995__$1 = state_12995;
var statearr_13039_15332 = state_12995__$1;
(statearr_13039_15332[(2)] = null);

(statearr_13039_15332[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12996 === (2))){
var state_12995__$1 = state_12995;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_12995__$1,(4),from);
} else {
if((state_val_12996 === (11))){
var inst_12979 = (state_12995[(2)]);
var state_12995__$1 = state_12995;
if(cljs.core.truth_(inst_12979)){
var statearr_13044_15333 = state_12995__$1;
(statearr_13044_15333[(1)] = (12));

} else {
var statearr_13045_15334 = state_12995__$1;
(statearr_13045_15334[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12996 === (9))){
var state_12995__$1 = state_12995;
var statearr_13046_15335 = state_12995__$1;
(statearr_13046_15335[(2)] = null);

(statearr_13046_15335[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12996 === (5))){
var state_12995__$1 = state_12995;
if(cljs.core.truth_(close_QMARK_)){
var statearr_13053_15336 = state_12995__$1;
(statearr_13053_15336[(1)] = (8));

} else {
var statearr_13054_15337 = state_12995__$1;
(statearr_13054_15337[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12996 === (14))){
var inst_12988 = (state_12995[(2)]);
var state_12995__$1 = state_12995;
var statearr_13055_15338 = state_12995__$1;
(statearr_13055_15338[(2)] = inst_12988);

(statearr_13055_15338[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12996 === (10))){
var inst_12976 = (state_12995[(2)]);
var state_12995__$1 = state_12995;
var statearr_13057_15340 = state_12995__$1;
(statearr_13057_15340[(2)] = inst_12976);

(statearr_13057_15340[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12996 === (8))){
var inst_12973 = cljs.core.async.close_BANG_(to);
var state_12995__$1 = state_12995;
var statearr_13058_15341 = state_12995__$1;
(statearr_13058_15341[(2)] = inst_12973);

(statearr_13058_15341[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11823__auto__ = null;
var cljs$core$async$state_machine__11823__auto____0 = (function (){
var statearr_13066 = [null,null,null,null,null,null,null,null];
(statearr_13066[(0)] = cljs$core$async$state_machine__11823__auto__);

(statearr_13066[(1)] = (1));

return statearr_13066;
});
var cljs$core$async$state_machine__11823__auto____1 = (function (state_12995){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_12995);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e13067){var ex__11826__auto__ = e13067;
var statearr_13072_15358 = state_12995;
(statearr_13072_15358[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_12995[(4)]))){
var statearr_13073_15359 = state_12995;
(statearr_13073_15359[(1)] = cljs.core.first((state_12995[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15360 = state_12995;
state_12995 = G__15360;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$state_machine__11823__auto__ = function(state_12995){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11823__auto____1.call(this,state_12995);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11823__auto____0;
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11823__auto____1;
return cljs$core$async$state_machine__11823__auto__;
})()
})();
var state__12572__auto__ = (function (){var statearr_13078 = f__12571__auto__();
(statearr_13078[(6)] = c__12570__auto___15319);

return statearr_13078;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
}));


return to;
}));

(cljs.core.async.pipe.cljs$lang$maxFixedArity = 3);

cljs.core.async.pipeline_STAR_ = (function cljs$core$async$pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,type){
if((n > (0))){
} else {
throw (new Error("Assert failed: (pos? n)"));
}

var jobs = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var results = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var process__$1 = (function (p__13083){
var vec__13085 = p__13083;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13085,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13085,(1),null);
var job = vec__13085;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__12570__auto___15381 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = (function (state_13092){
var state_val_13093 = (state_13092[(1)]);
if((state_val_13093 === (1))){
var state_13092__$1 = state_13092;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13092__$1,(2),res,v);
} else {
if((state_val_13093 === (2))){
var inst_13089 = (state_13092[(2)]);
var inst_13090 = cljs.core.async.close_BANG_(res);
var state_13092__$1 = (function (){var statearr_13094 = state_13092;
(statearr_13094[(7)] = inst_13089);

return statearr_13094;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_13092__$1,inst_13090);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____0 = (function (){
var statearr_13095 = [null,null,null,null,null,null,null,null];
(statearr_13095[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__);

(statearr_13095[(1)] = (1));

return statearr_13095;
});
var cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____1 = (function (state_13092){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_13092);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e13096){var ex__11826__auto__ = e13096;
var statearr_13098_15385 = state_13092;
(statearr_13098_15385[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_13092[(4)]))){
var statearr_13099_15386 = state_13092;
(statearr_13099_15386[(1)] = cljs.core.first((state_13092[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15387 = state_13092;
state_13092 = G__15387;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__ = function(state_13092){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____1.call(this,state_13092);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__;
})()
})();
var state__12572__auto__ = (function (){var statearr_13100 = f__12571__auto__();
(statearr_13100[(6)] = c__12570__auto___15381);

return statearr_13100;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__13102){
var vec__13103 = p__13102;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13103,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__13103,(1),null);
var job = vec__13103;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
(xf.cljs$core$IFn$_invoke$arity$2 ? xf.cljs$core$IFn$_invoke$arity$2(v,res) : xf.call(null,v,res));

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var n__5593__auto___15388 = n;
var __15389 = (0);
while(true){
if((__15389 < n__5593__auto___15388)){
var G__13106_15390 = type;
var G__13106_15391__$1 = (((G__13106_15390 instanceof cljs.core.Keyword))?G__13106_15390.fqn:null);
switch (G__13106_15391__$1) {
case "compute":
var c__12570__auto___15398 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__15389,c__12570__auto___15398,G__13106_15390,G__13106_15391__$1,n__5593__auto___15388,jobs,results,process__$1,async){
return (function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = ((function (__15389,c__12570__auto___15398,G__13106_15390,G__13106_15391__$1,n__5593__auto___15388,jobs,results,process__$1,async){
return (function (state_13120){
var state_val_13121 = (state_13120[(1)]);
if((state_val_13121 === (1))){
var state_13120__$1 = state_13120;
var statearr_13122_15400 = state_13120__$1;
(statearr_13122_15400[(2)] = null);

(statearr_13122_15400[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13121 === (2))){
var state_13120__$1 = state_13120;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13120__$1,(4),jobs);
} else {
if((state_val_13121 === (3))){
var inst_13118 = (state_13120[(2)]);
var state_13120__$1 = state_13120;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13120__$1,inst_13118);
} else {
if((state_val_13121 === (4))){
var inst_13110 = (state_13120[(2)]);
var inst_13111 = process__$1(inst_13110);
var state_13120__$1 = state_13120;
if(cljs.core.truth_(inst_13111)){
var statearr_13124_15402 = state_13120__$1;
(statearr_13124_15402[(1)] = (5));

} else {
var statearr_13125_15403 = state_13120__$1;
(statearr_13125_15403[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13121 === (5))){
var state_13120__$1 = state_13120;
var statearr_13126_15404 = state_13120__$1;
(statearr_13126_15404[(2)] = null);

(statearr_13126_15404[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13121 === (6))){
var state_13120__$1 = state_13120;
var statearr_13128_15405 = state_13120__$1;
(statearr_13128_15405[(2)] = null);

(statearr_13128_15405[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13121 === (7))){
var inst_13116 = (state_13120[(2)]);
var state_13120__$1 = state_13120;
var statearr_13129_15406 = state_13120__$1;
(statearr_13129_15406[(2)] = inst_13116);

(statearr_13129_15406[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__15389,c__12570__auto___15398,G__13106_15390,G__13106_15391__$1,n__5593__auto___15388,jobs,results,process__$1,async))
;
return ((function (__15389,switch__11822__auto__,c__12570__auto___15398,G__13106_15390,G__13106_15391__$1,n__5593__auto___15388,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____0 = (function (){
var statearr_13130 = [null,null,null,null,null,null,null];
(statearr_13130[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__);

(statearr_13130[(1)] = (1));

return statearr_13130;
});
var cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____1 = (function (state_13120){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_13120);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e13131){var ex__11826__auto__ = e13131;
var statearr_13132_15413 = state_13120;
(statearr_13132_15413[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_13120[(4)]))){
var statearr_13133_15423 = state_13120;
(statearr_13133_15423[(1)] = cljs.core.first((state_13120[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15424 = state_13120;
state_13120 = G__15424;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__ = function(state_13120){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____1.call(this,state_13120);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__;
})()
;})(__15389,switch__11822__auto__,c__12570__auto___15398,G__13106_15390,G__13106_15391__$1,n__5593__auto___15388,jobs,results,process__$1,async))
})();
var state__12572__auto__ = (function (){var statearr_13134 = f__12571__auto__();
(statearr_13134[(6)] = c__12570__auto___15398);

return statearr_13134;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
});})(__15389,c__12570__auto___15398,G__13106_15390,G__13106_15391__$1,n__5593__auto___15388,jobs,results,process__$1,async))
);


break;
case "async":
var c__12570__auto___15425 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__15389,c__12570__auto___15425,G__13106_15390,G__13106_15391__$1,n__5593__auto___15388,jobs,results,process__$1,async){
return (function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = ((function (__15389,c__12570__auto___15425,G__13106_15390,G__13106_15391__$1,n__5593__auto___15388,jobs,results,process__$1,async){
return (function (state_13148){
var state_val_13149 = (state_13148[(1)]);
if((state_val_13149 === (1))){
var state_13148__$1 = state_13148;
var statearr_13150_15429 = state_13148__$1;
(statearr_13150_15429[(2)] = null);

(statearr_13150_15429[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13149 === (2))){
var state_13148__$1 = state_13148;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13148__$1,(4),jobs);
} else {
if((state_val_13149 === (3))){
var inst_13146 = (state_13148[(2)]);
var state_13148__$1 = state_13148;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13148__$1,inst_13146);
} else {
if((state_val_13149 === (4))){
var inst_13138 = (state_13148[(2)]);
var inst_13139 = async(inst_13138);
var state_13148__$1 = state_13148;
if(cljs.core.truth_(inst_13139)){
var statearr_13151_15437 = state_13148__$1;
(statearr_13151_15437[(1)] = (5));

} else {
var statearr_13152_15438 = state_13148__$1;
(statearr_13152_15438[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13149 === (5))){
var state_13148__$1 = state_13148;
var statearr_13154_15439 = state_13148__$1;
(statearr_13154_15439[(2)] = null);

(statearr_13154_15439[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13149 === (6))){
var state_13148__$1 = state_13148;
var statearr_13156_15440 = state_13148__$1;
(statearr_13156_15440[(2)] = null);

(statearr_13156_15440[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13149 === (7))){
var inst_13144 = (state_13148[(2)]);
var state_13148__$1 = state_13148;
var statearr_13159_15441 = state_13148__$1;
(statearr_13159_15441[(2)] = inst_13144);

(statearr_13159_15441[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__15389,c__12570__auto___15425,G__13106_15390,G__13106_15391__$1,n__5593__auto___15388,jobs,results,process__$1,async))
;
return ((function (__15389,switch__11822__auto__,c__12570__auto___15425,G__13106_15390,G__13106_15391__$1,n__5593__auto___15388,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____0 = (function (){
var statearr_13160 = [null,null,null,null,null,null,null];
(statearr_13160[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__);

(statearr_13160[(1)] = (1));

return statearr_13160;
});
var cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____1 = (function (state_13148){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_13148);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e13161){var ex__11826__auto__ = e13161;
var statearr_13162_15450 = state_13148;
(statearr_13162_15450[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_13148[(4)]))){
var statearr_13166_15451 = state_13148;
(statearr_13166_15451[(1)] = cljs.core.first((state_13148[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15452 = state_13148;
state_13148 = G__15452;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__ = function(state_13148){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____1.call(this,state_13148);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__;
})()
;})(__15389,switch__11822__auto__,c__12570__auto___15425,G__13106_15390,G__13106_15391__$1,n__5593__auto___15388,jobs,results,process__$1,async))
})();
var state__12572__auto__ = (function (){var statearr_13168 = f__12571__auto__();
(statearr_13168[(6)] = c__12570__auto___15425);

return statearr_13168;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
});})(__15389,c__12570__auto___15425,G__13106_15390,G__13106_15391__$1,n__5593__auto___15388,jobs,results,process__$1,async))
);


break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__13106_15391__$1)].join('')));

}

var G__15453 = (__15389 + (1));
__15389 = G__15453;
continue;
} else {
}
break;
}

var c__12570__auto___15454 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = (function (state_13193){
var state_val_13194 = (state_13193[(1)]);
if((state_val_13194 === (7))){
var inst_13189 = (state_13193[(2)]);
var state_13193__$1 = state_13193;
var statearr_13200_15455 = state_13193__$1;
(statearr_13200_15455[(2)] = inst_13189);

(statearr_13200_15455[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13194 === (1))){
var state_13193__$1 = state_13193;
var statearr_13202_15456 = state_13193__$1;
(statearr_13202_15456[(2)] = null);

(statearr_13202_15456[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13194 === (4))){
var inst_13174 = (state_13193[(7)]);
var inst_13174__$1 = (state_13193[(2)]);
var inst_13175 = (inst_13174__$1 == null);
var state_13193__$1 = (function (){var statearr_13203 = state_13193;
(statearr_13203[(7)] = inst_13174__$1);

return statearr_13203;
})();
if(cljs.core.truth_(inst_13175)){
var statearr_13204_15457 = state_13193__$1;
(statearr_13204_15457[(1)] = (5));

} else {
var statearr_13206_15458 = state_13193__$1;
(statearr_13206_15458[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13194 === (6))){
var inst_13179 = (state_13193[(8)]);
var inst_13174 = (state_13193[(7)]);
var inst_13179__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_13180 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_13181 = [inst_13174,inst_13179__$1];
var inst_13182 = (new cljs.core.PersistentVector(null,2,(5),inst_13180,inst_13181,null));
var state_13193__$1 = (function (){var statearr_13208 = state_13193;
(statearr_13208[(8)] = inst_13179__$1);

return statearr_13208;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13193__$1,(8),jobs,inst_13182);
} else {
if((state_val_13194 === (3))){
var inst_13191 = (state_13193[(2)]);
var state_13193__$1 = state_13193;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13193__$1,inst_13191);
} else {
if((state_val_13194 === (2))){
var state_13193__$1 = state_13193;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13193__$1,(4),from);
} else {
if((state_val_13194 === (9))){
var inst_13186 = (state_13193[(2)]);
var state_13193__$1 = (function (){var statearr_13214 = state_13193;
(statearr_13214[(9)] = inst_13186);

return statearr_13214;
})();
var statearr_13215_15468 = state_13193__$1;
(statearr_13215_15468[(2)] = null);

(statearr_13215_15468[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13194 === (5))){
var inst_13177 = cljs.core.async.close_BANG_(jobs);
var state_13193__$1 = state_13193;
var statearr_13216_15469 = state_13193__$1;
(statearr_13216_15469[(2)] = inst_13177);

(statearr_13216_15469[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13194 === (8))){
var inst_13179 = (state_13193[(8)]);
var inst_13184 = (state_13193[(2)]);
var state_13193__$1 = (function (){var statearr_13218 = state_13193;
(statearr_13218[(10)] = inst_13184);

return statearr_13218;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13193__$1,(9),results,inst_13179);
} else {
return null;
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____0 = (function (){
var statearr_13219 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_13219[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__);

(statearr_13219[(1)] = (1));

return statearr_13219;
});
var cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____1 = (function (state_13193){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_13193);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e13220){var ex__11826__auto__ = e13220;
var statearr_13221_15470 = state_13193;
(statearr_13221_15470[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_13193[(4)]))){
var statearr_13222_15471 = state_13193;
(statearr_13222_15471[(1)] = cljs.core.first((state_13193[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15472 = state_13193;
state_13193 = G__15472;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__ = function(state_13193){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____1.call(this,state_13193);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__;
})()
})();
var state__12572__auto__ = (function (){var statearr_13224 = f__12571__auto__();
(statearr_13224[(6)] = c__12570__auto___15454);

return statearr_13224;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
}));


var c__12570__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = (function (state_13262){
var state_val_13263 = (state_13262[(1)]);
if((state_val_13263 === (7))){
var inst_13258 = (state_13262[(2)]);
var state_13262__$1 = state_13262;
var statearr_13264_15474 = state_13262__$1;
(statearr_13264_15474[(2)] = inst_13258);

(statearr_13264_15474[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13263 === (20))){
var state_13262__$1 = state_13262;
var statearr_13265_15481 = state_13262__$1;
(statearr_13265_15481[(2)] = null);

(statearr_13265_15481[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13263 === (1))){
var state_13262__$1 = state_13262;
var statearr_13267_15494 = state_13262__$1;
(statearr_13267_15494[(2)] = null);

(statearr_13267_15494[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13263 === (4))){
var inst_13227 = (state_13262[(7)]);
var inst_13227__$1 = (state_13262[(2)]);
var inst_13228 = (inst_13227__$1 == null);
var state_13262__$1 = (function (){var statearr_13268 = state_13262;
(statearr_13268[(7)] = inst_13227__$1);

return statearr_13268;
})();
if(cljs.core.truth_(inst_13228)){
var statearr_13269_15495 = state_13262__$1;
(statearr_13269_15495[(1)] = (5));

} else {
var statearr_13270_15496 = state_13262__$1;
(statearr_13270_15496[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13263 === (15))){
var inst_13240 = (state_13262[(8)]);
var state_13262__$1 = state_13262;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13262__$1,(18),to,inst_13240);
} else {
if((state_val_13263 === (21))){
var inst_13253 = (state_13262[(2)]);
var state_13262__$1 = state_13262;
var statearr_13271_15500 = state_13262__$1;
(statearr_13271_15500[(2)] = inst_13253);

(statearr_13271_15500[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13263 === (13))){
var inst_13255 = (state_13262[(2)]);
var state_13262__$1 = (function (){var statearr_13272 = state_13262;
(statearr_13272[(9)] = inst_13255);

return statearr_13272;
})();
var statearr_13273_15501 = state_13262__$1;
(statearr_13273_15501[(2)] = null);

(statearr_13273_15501[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13263 === (6))){
var inst_13227 = (state_13262[(7)]);
var state_13262__$1 = state_13262;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13262__$1,(11),inst_13227);
} else {
if((state_val_13263 === (17))){
var inst_13248 = (state_13262[(2)]);
var state_13262__$1 = state_13262;
if(cljs.core.truth_(inst_13248)){
var statearr_13276_15503 = state_13262__$1;
(statearr_13276_15503[(1)] = (19));

} else {
var statearr_13277_15505 = state_13262__$1;
(statearr_13277_15505[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13263 === (3))){
var inst_13260 = (state_13262[(2)]);
var state_13262__$1 = state_13262;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13262__$1,inst_13260);
} else {
if((state_val_13263 === (12))){
var inst_13237 = (state_13262[(10)]);
var state_13262__$1 = state_13262;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13262__$1,(14),inst_13237);
} else {
if((state_val_13263 === (2))){
var state_13262__$1 = state_13262;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13262__$1,(4),results);
} else {
if((state_val_13263 === (19))){
var state_13262__$1 = state_13262;
var statearr_13281_15515 = state_13262__$1;
(statearr_13281_15515[(2)] = null);

(statearr_13281_15515[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13263 === (11))){
var inst_13237 = (state_13262[(2)]);
var state_13262__$1 = (function (){var statearr_13282 = state_13262;
(statearr_13282[(10)] = inst_13237);

return statearr_13282;
})();
var statearr_13283_15516 = state_13262__$1;
(statearr_13283_15516[(2)] = null);

(statearr_13283_15516[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13263 === (9))){
var state_13262__$1 = state_13262;
var statearr_13284_15517 = state_13262__$1;
(statearr_13284_15517[(2)] = null);

(statearr_13284_15517[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13263 === (5))){
var state_13262__$1 = state_13262;
if(cljs.core.truth_(close_QMARK_)){
var statearr_13286_15518 = state_13262__$1;
(statearr_13286_15518[(1)] = (8));

} else {
var statearr_13287_15519 = state_13262__$1;
(statearr_13287_15519[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13263 === (14))){
var inst_13240 = (state_13262[(8)]);
var inst_13242 = (state_13262[(11)]);
var inst_13240__$1 = (state_13262[(2)]);
var inst_13241 = (inst_13240__$1 == null);
var inst_13242__$1 = cljs.core.not(inst_13241);
var state_13262__$1 = (function (){var statearr_13288 = state_13262;
(statearr_13288[(8)] = inst_13240__$1);

(statearr_13288[(11)] = inst_13242__$1);

return statearr_13288;
})();
if(inst_13242__$1){
var statearr_13289_15524 = state_13262__$1;
(statearr_13289_15524[(1)] = (15));

} else {
var statearr_13290_15525 = state_13262__$1;
(statearr_13290_15525[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13263 === (16))){
var inst_13242 = (state_13262[(11)]);
var state_13262__$1 = state_13262;
var statearr_13291_15526 = state_13262__$1;
(statearr_13291_15526[(2)] = inst_13242);

(statearr_13291_15526[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13263 === (10))){
var inst_13234 = (state_13262[(2)]);
var state_13262__$1 = state_13262;
var statearr_13292_15531 = state_13262__$1;
(statearr_13292_15531[(2)] = inst_13234);

(statearr_13292_15531[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13263 === (18))){
var inst_13245 = (state_13262[(2)]);
var state_13262__$1 = state_13262;
var statearr_13293_15532 = state_13262__$1;
(statearr_13293_15532[(2)] = inst_13245);

(statearr_13293_15532[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13263 === (8))){
var inst_13231 = cljs.core.async.close_BANG_(to);
var state_13262__$1 = state_13262;
var statearr_13295_15543 = state_13262__$1;
(statearr_13295_15543[(2)] = inst_13231);

(statearr_13295_15543[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____0 = (function (){
var statearr_13296 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_13296[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__);

(statearr_13296[(1)] = (1));

return statearr_13296;
});
var cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____1 = (function (state_13262){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_13262);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e13297){var ex__11826__auto__ = e13297;
var statearr_13298_15544 = state_13262;
(statearr_13298_15544[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_13262[(4)]))){
var statearr_13299_15546 = state_13262;
(statearr_13299_15546[(1)] = cljs.core.first((state_13262[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15547 = state_13262;
state_13262 = G__15547;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__ = function(state_13262){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____1.call(this,state_13262);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__11823__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__11823__auto__;
})()
})();
var state__12572__auto__ = (function (){var statearr_13300 = f__12571__auto__();
(statearr_13300[(6)] = c__12570__auto__);

return statearr_13300;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
}));

return c__12570__auto__;
});
/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the async function af, with parallelism n. af
 *   must be a function of two arguments, the first an input value and
 *   the second a channel on which to place the result(s). The
 *   presumption is that af will return immediately, having launched some
 *   asynchronous operation whose completion/callback will put results on
 *   the channel, then close! it. Outputs will be returned in order
 *   relative to the inputs. By default, the to channel will be closed
 *   when the from channel closes, but can be determined by the close?
 *   parameter. Will stop consuming the from channel if the to channel
 *   closes. See also pipeline, pipeline-blocking.
 */
cljs.core.async.pipeline_async = (function cljs$core$async$pipeline_async(var_args){
var G__13302 = arguments.length;
switch (G__13302) {
case 4:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4 = (function (n,to,af,from){
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5(n,to,af,from,true);
}));

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5 = (function (n,to,af,from,close_QMARK_){
return cljs.core.async.pipeline_STAR_(n,to,af,from,close_QMARK_,null,new cljs.core.Keyword(null,"async","async",1050769601));
}));

(cljs.core.async.pipeline_async.cljs$lang$maxFixedArity = 5);

/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the transducer xf, with parallelism n. Because
 *   it is parallel, the transducer will be applied independently to each
 *   element, not across elements, and may produce zero or more outputs
 *   per input.  Outputs will be returned in order relative to the
 *   inputs. By default, the to channel will be closed when the from
 *   channel closes, but can be determined by the close?  parameter. Will
 *   stop consuming the from channel if the to channel closes.
 * 
 *   Note this is supplied for API compatibility with the Clojure version.
 *   Values of N > 1 will not result in actual concurrency in a
 *   single-threaded runtime.
 */
cljs.core.async.pipeline = (function cljs$core$async$pipeline(var_args){
var G__13306 = arguments.length;
switch (G__13306) {
case 4:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case 6:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4 = (function (n,to,xf,from){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5(n,to,xf,from,true);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5 = (function (n,to,xf,from,close_QMARK_){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6(n,to,xf,from,close_QMARK_,null);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6 = (function (n,to,xf,from,close_QMARK_,ex_handler){
return cljs.core.async.pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,new cljs.core.Keyword(null,"compute","compute",1555393130));
}));

(cljs.core.async.pipeline.cljs$lang$maxFixedArity = 6);

/**
 * Takes a predicate and a source channel and returns a vector of two
 *   channels, the first of which will contain the values for which the
 *   predicate returned true, the second those for which it returned
 *   false.
 * 
 *   The out channels will be unbuffered by default, or two buf-or-ns can
 *   be supplied. The channels will close after the source channel has
 *   closed.
 */
cljs.core.async.split = (function cljs$core$async$split(var_args){
var G__13310 = arguments.length;
switch (G__13310) {
case 2:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4(p,ch,null,null);
}));

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$4 = (function (p,ch,t_buf_or_n,f_buf_or_n){
var tc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(t_buf_or_n);
var fc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(f_buf_or_n);
var c__12570__auto___15569 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = (function (state_13342){
var state_val_13343 = (state_13342[(1)]);
if((state_val_13343 === (7))){
var inst_13338 = (state_13342[(2)]);
var state_13342__$1 = state_13342;
var statearr_13345_15573 = state_13342__$1;
(statearr_13345_15573[(2)] = inst_13338);

(statearr_13345_15573[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13343 === (1))){
var state_13342__$1 = state_13342;
var statearr_13350_15574 = state_13342__$1;
(statearr_13350_15574[(2)] = null);

(statearr_13350_15574[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13343 === (4))){
var inst_13318 = (state_13342[(7)]);
var inst_13318__$1 = (state_13342[(2)]);
var inst_13319 = (inst_13318__$1 == null);
var state_13342__$1 = (function (){var statearr_13351 = state_13342;
(statearr_13351[(7)] = inst_13318__$1);

return statearr_13351;
})();
if(cljs.core.truth_(inst_13319)){
var statearr_13352_15581 = state_13342__$1;
(statearr_13352_15581[(1)] = (5));

} else {
var statearr_13353_15582 = state_13342__$1;
(statearr_13353_15582[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13343 === (13))){
var state_13342__$1 = state_13342;
var statearr_13355_15584 = state_13342__$1;
(statearr_13355_15584[(2)] = null);

(statearr_13355_15584[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13343 === (6))){
var inst_13318 = (state_13342[(7)]);
var inst_13324 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_13318) : p.call(null,inst_13318));
var state_13342__$1 = state_13342;
if(cljs.core.truth_(inst_13324)){
var statearr_13356_15585 = state_13342__$1;
(statearr_13356_15585[(1)] = (9));

} else {
var statearr_13357_15586 = state_13342__$1;
(statearr_13357_15586[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13343 === (3))){
var inst_13340 = (state_13342[(2)]);
var state_13342__$1 = state_13342;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13342__$1,inst_13340);
} else {
if((state_val_13343 === (12))){
var state_13342__$1 = state_13342;
var statearr_13358_15587 = state_13342__$1;
(statearr_13358_15587[(2)] = null);

(statearr_13358_15587[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13343 === (2))){
var state_13342__$1 = state_13342;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13342__$1,(4),ch);
} else {
if((state_val_13343 === (11))){
var inst_13318 = (state_13342[(7)]);
var inst_13328 = (state_13342[(2)]);
var state_13342__$1 = state_13342;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13342__$1,(8),inst_13328,inst_13318);
} else {
if((state_val_13343 === (9))){
var state_13342__$1 = state_13342;
var statearr_13359_15589 = state_13342__$1;
(statearr_13359_15589[(2)] = tc);

(statearr_13359_15589[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13343 === (5))){
var inst_13321 = cljs.core.async.close_BANG_(tc);
var inst_13322 = cljs.core.async.close_BANG_(fc);
var state_13342__$1 = (function (){var statearr_13361 = state_13342;
(statearr_13361[(8)] = inst_13321);

return statearr_13361;
})();
var statearr_13362_15596 = state_13342__$1;
(statearr_13362_15596[(2)] = inst_13322);

(statearr_13362_15596[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13343 === (14))){
var inst_13336 = (state_13342[(2)]);
var state_13342__$1 = state_13342;
var statearr_13363_15597 = state_13342__$1;
(statearr_13363_15597[(2)] = inst_13336);

(statearr_13363_15597[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13343 === (10))){
var state_13342__$1 = state_13342;
var statearr_13364_15598 = state_13342__$1;
(statearr_13364_15598[(2)] = fc);

(statearr_13364_15598[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13343 === (8))){
var inst_13330 = (state_13342[(2)]);
var state_13342__$1 = state_13342;
if(cljs.core.truth_(inst_13330)){
var statearr_13365_15606 = state_13342__$1;
(statearr_13365_15606[(1)] = (12));

} else {
var statearr_13366_15607 = state_13342__$1;
(statearr_13366_15607[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11823__auto__ = null;
var cljs$core$async$state_machine__11823__auto____0 = (function (){
var statearr_13367 = [null,null,null,null,null,null,null,null,null];
(statearr_13367[(0)] = cljs$core$async$state_machine__11823__auto__);

(statearr_13367[(1)] = (1));

return statearr_13367;
});
var cljs$core$async$state_machine__11823__auto____1 = (function (state_13342){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_13342);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e13369){var ex__11826__auto__ = e13369;
var statearr_13370_15609 = state_13342;
(statearr_13370_15609[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_13342[(4)]))){
var statearr_13371_15610 = state_13342;
(statearr_13371_15610[(1)] = cljs.core.first((state_13342[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15611 = state_13342;
state_13342 = G__15611;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$state_machine__11823__auto__ = function(state_13342){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11823__auto____1.call(this,state_13342);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11823__auto____0;
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11823__auto____1;
return cljs$core$async$state_machine__11823__auto__;
})()
})();
var state__12572__auto__ = (function (){var statearr_13372 = f__12571__auto__();
(statearr_13372[(6)] = c__12570__auto___15569);

return statearr_13372;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
}));


return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tc,fc], null);
}));

(cljs.core.async.split.cljs$lang$maxFixedArity = 4);

/**
 * f should be a function of 2 arguments. Returns a channel containing
 *   the single result of applying f to init and the first item from the
 *   channel, then applying f to that result and the 2nd item, etc. If
 *   the channel closes without yielding items, returns init and f is not
 *   called. ch must close before reduce produces a result.
 */
cljs.core.async.reduce = (function cljs$core$async$reduce(f,init,ch){
var c__12570__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = (function (state_13395){
var state_val_13396 = (state_13395[(1)]);
if((state_val_13396 === (7))){
var inst_13391 = (state_13395[(2)]);
var state_13395__$1 = state_13395;
var statearr_13397_15615 = state_13395__$1;
(statearr_13397_15615[(2)] = inst_13391);

(statearr_13397_15615[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13396 === (1))){
var inst_13373 = init;
var inst_13375 = inst_13373;
var state_13395__$1 = (function (){var statearr_13398 = state_13395;
(statearr_13398[(7)] = inst_13375);

return statearr_13398;
})();
var statearr_13400_15616 = state_13395__$1;
(statearr_13400_15616[(2)] = null);

(statearr_13400_15616[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13396 === (4))){
var inst_13378 = (state_13395[(8)]);
var inst_13378__$1 = (state_13395[(2)]);
var inst_13379 = (inst_13378__$1 == null);
var state_13395__$1 = (function (){var statearr_13401 = state_13395;
(statearr_13401[(8)] = inst_13378__$1);

return statearr_13401;
})();
if(cljs.core.truth_(inst_13379)){
var statearr_13405_15617 = state_13395__$1;
(statearr_13405_15617[(1)] = (5));

} else {
var statearr_13406_15618 = state_13395__$1;
(statearr_13406_15618[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13396 === (6))){
var inst_13382 = (state_13395[(9)]);
var inst_13378 = (state_13395[(8)]);
var inst_13375 = (state_13395[(7)]);
var inst_13382__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_13375,inst_13378) : f.call(null,inst_13375,inst_13378));
var inst_13383 = cljs.core.reduced_QMARK_(inst_13382__$1);
var state_13395__$1 = (function (){var statearr_13407 = state_13395;
(statearr_13407[(9)] = inst_13382__$1);

return statearr_13407;
})();
if(inst_13383){
var statearr_13408_15619 = state_13395__$1;
(statearr_13408_15619[(1)] = (8));

} else {
var statearr_13409_15620 = state_13395__$1;
(statearr_13409_15620[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13396 === (3))){
var inst_13393 = (state_13395[(2)]);
var state_13395__$1 = state_13395;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13395__$1,inst_13393);
} else {
if((state_val_13396 === (2))){
var state_13395__$1 = state_13395;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13395__$1,(4),ch);
} else {
if((state_val_13396 === (9))){
var inst_13382 = (state_13395[(9)]);
var inst_13375 = inst_13382;
var state_13395__$1 = (function (){var statearr_13411 = state_13395;
(statearr_13411[(7)] = inst_13375);

return statearr_13411;
})();
var statearr_13412_15623 = state_13395__$1;
(statearr_13412_15623[(2)] = null);

(statearr_13412_15623[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13396 === (5))){
var inst_13375 = (state_13395[(7)]);
var state_13395__$1 = state_13395;
var statearr_13413_15624 = state_13395__$1;
(statearr_13413_15624[(2)] = inst_13375);

(statearr_13413_15624[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13396 === (10))){
var inst_13389 = (state_13395[(2)]);
var state_13395__$1 = state_13395;
var statearr_13414_15625 = state_13395__$1;
(statearr_13414_15625[(2)] = inst_13389);

(statearr_13414_15625[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13396 === (8))){
var inst_13382 = (state_13395[(9)]);
var inst_13385 = cljs.core.deref(inst_13382);
var state_13395__$1 = state_13395;
var statearr_13415_15626 = state_13395__$1;
(statearr_13415_15626[(2)] = inst_13385);

(statearr_13415_15626[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$reduce_$_state_machine__11823__auto__ = null;
var cljs$core$async$reduce_$_state_machine__11823__auto____0 = (function (){
var statearr_13416 = [null,null,null,null,null,null,null,null,null,null];
(statearr_13416[(0)] = cljs$core$async$reduce_$_state_machine__11823__auto__);

(statearr_13416[(1)] = (1));

return statearr_13416;
});
var cljs$core$async$reduce_$_state_machine__11823__auto____1 = (function (state_13395){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_13395);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e13417){var ex__11826__auto__ = e13417;
var statearr_13418_15631 = state_13395;
(statearr_13418_15631[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_13395[(4)]))){
var statearr_13420_15632 = state_13395;
(statearr_13420_15632[(1)] = cljs.core.first((state_13395[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15633 = state_13395;
state_13395 = G__15633;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__11823__auto__ = function(state_13395){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__11823__auto____1.call(this,state_13395);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__11823__auto____0;
cljs$core$async$reduce_$_state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__11823__auto____1;
return cljs$core$async$reduce_$_state_machine__11823__auto__;
})()
})();
var state__12572__auto__ = (function (){var statearr_13422 = f__12571__auto__();
(statearr_13422[(6)] = c__12570__auto__);

return statearr_13422;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
}));

return c__12570__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null,f));
var c__12570__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = (function (state_13430){
var state_val_13433 = (state_13430[(1)]);
if((state_val_13433 === (1))){
var inst_13423 = cljs.core.async.reduce(f__$1,init,ch);
var state_13430__$1 = state_13430;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13430__$1,(2),inst_13423);
} else {
if((state_val_13433 === (2))){
var inst_13425 = (state_13430[(2)]);
var inst_13426 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_13425) : f__$1.call(null,inst_13425));
var state_13430__$1 = state_13430;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13430__$1,inst_13426);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__11823__auto__ = null;
var cljs$core$async$transduce_$_state_machine__11823__auto____0 = (function (){
var statearr_13436 = [null,null,null,null,null,null,null];
(statearr_13436[(0)] = cljs$core$async$transduce_$_state_machine__11823__auto__);

(statearr_13436[(1)] = (1));

return statearr_13436;
});
var cljs$core$async$transduce_$_state_machine__11823__auto____1 = (function (state_13430){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_13430);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e13437){var ex__11826__auto__ = e13437;
var statearr_13438_15635 = state_13430;
(statearr_13438_15635[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_13430[(4)]))){
var statearr_13440_15636 = state_13430;
(statearr_13440_15636[(1)] = cljs.core.first((state_13430[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15638 = state_13430;
state_13430 = G__15638;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__11823__auto__ = function(state_13430){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__11823__auto____1.call(this,state_13430);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__11823__auto____0;
cljs$core$async$transduce_$_state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__11823__auto____1;
return cljs$core$async$transduce_$_state_machine__11823__auto__;
})()
})();
var state__12572__auto__ = (function (){var statearr_13441 = f__12571__auto__();
(statearr_13441[(6)] = c__12570__auto__);

return statearr_13441;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
}));

return c__12570__auto__;
});
/**
 * Puts the contents of coll into the supplied channel.
 * 
 *   By default the channel will be closed after the items are copied,
 *   but can be determined by the close? parameter.
 * 
 *   Returns a channel which will close after the items are copied.
 */
cljs.core.async.onto_chan_BANG_ = (function cljs$core$async$onto_chan_BANG_(var_args){
var G__13447 = arguments.length;
switch (G__13447) {
case 2:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
var c__12570__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = (function (state_13473){
var state_val_13474 = (state_13473[(1)]);
if((state_val_13474 === (7))){
var inst_13455 = (state_13473[(2)]);
var state_13473__$1 = state_13473;
var statearr_13475_15644 = state_13473__$1;
(statearr_13475_15644[(2)] = inst_13455);

(statearr_13475_15644[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13474 === (1))){
var inst_13449 = cljs.core.seq(coll);
var inst_13450 = inst_13449;
var state_13473__$1 = (function (){var statearr_13476 = state_13473;
(statearr_13476[(7)] = inst_13450);

return statearr_13476;
})();
var statearr_13477_15645 = state_13473__$1;
(statearr_13477_15645[(2)] = null);

(statearr_13477_15645[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13474 === (4))){
var inst_13450 = (state_13473[(7)]);
var inst_13453 = cljs.core.first(inst_13450);
var state_13473__$1 = state_13473;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_13473__$1,(7),ch,inst_13453);
} else {
if((state_val_13474 === (13))){
var inst_13467 = (state_13473[(2)]);
var state_13473__$1 = state_13473;
var statearr_13478_15646 = state_13473__$1;
(statearr_13478_15646[(2)] = inst_13467);

(statearr_13478_15646[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13474 === (6))){
var inst_13458 = (state_13473[(2)]);
var state_13473__$1 = state_13473;
if(cljs.core.truth_(inst_13458)){
var statearr_13480_15650 = state_13473__$1;
(statearr_13480_15650[(1)] = (8));

} else {
var statearr_13481_15651 = state_13473__$1;
(statearr_13481_15651[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13474 === (3))){
var inst_13471 = (state_13473[(2)]);
var state_13473__$1 = state_13473;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13473__$1,inst_13471);
} else {
if((state_val_13474 === (12))){
var state_13473__$1 = state_13473;
var statearr_13482_15652 = state_13473__$1;
(statearr_13482_15652[(2)] = null);

(statearr_13482_15652[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13474 === (2))){
var inst_13450 = (state_13473[(7)]);
var state_13473__$1 = state_13473;
if(cljs.core.truth_(inst_13450)){
var statearr_13483_15653 = state_13473__$1;
(statearr_13483_15653[(1)] = (4));

} else {
var statearr_13484_15654 = state_13473__$1;
(statearr_13484_15654[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13474 === (11))){
var inst_13464 = cljs.core.async.close_BANG_(ch);
var state_13473__$1 = state_13473;
var statearr_13485_15656 = state_13473__$1;
(statearr_13485_15656[(2)] = inst_13464);

(statearr_13485_15656[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13474 === (9))){
var state_13473__$1 = state_13473;
if(cljs.core.truth_(close_QMARK_)){
var statearr_13486_15658 = state_13473__$1;
(statearr_13486_15658[(1)] = (11));

} else {
var statearr_13487_15659 = state_13473__$1;
(statearr_13487_15659[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13474 === (5))){
var inst_13450 = (state_13473[(7)]);
var state_13473__$1 = state_13473;
var statearr_13489_15660 = state_13473__$1;
(statearr_13489_15660[(2)] = inst_13450);

(statearr_13489_15660[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13474 === (10))){
var inst_13469 = (state_13473[(2)]);
var state_13473__$1 = state_13473;
var statearr_13490_15661 = state_13473__$1;
(statearr_13490_15661[(2)] = inst_13469);

(statearr_13490_15661[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13474 === (8))){
var inst_13450 = (state_13473[(7)]);
var inst_13460 = cljs.core.next(inst_13450);
var inst_13450__$1 = inst_13460;
var state_13473__$1 = (function (){var statearr_13492 = state_13473;
(statearr_13492[(7)] = inst_13450__$1);

return statearr_13492;
})();
var statearr_13493_15662 = state_13473__$1;
(statearr_13493_15662[(2)] = null);

(statearr_13493_15662[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11823__auto__ = null;
var cljs$core$async$state_machine__11823__auto____0 = (function (){
var statearr_13494 = [null,null,null,null,null,null,null,null];
(statearr_13494[(0)] = cljs$core$async$state_machine__11823__auto__);

(statearr_13494[(1)] = (1));

return statearr_13494;
});
var cljs$core$async$state_machine__11823__auto____1 = (function (state_13473){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_13473);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e13498){var ex__11826__auto__ = e13498;
var statearr_13499_15663 = state_13473;
(statearr_13499_15663[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_13473[(4)]))){
var statearr_13500_15664 = state_13473;
(statearr_13500_15664[(1)] = cljs.core.first((state_13473[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15665 = state_13473;
state_13473 = G__15665;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$state_machine__11823__auto__ = function(state_13473){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11823__auto____1.call(this,state_13473);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11823__auto____0;
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11823__auto____1;
return cljs$core$async$state_machine__11823__auto__;
})()
})();
var state__12572__auto__ = (function (){var statearr_13502 = f__12571__auto__();
(statearr_13502[(6)] = c__12570__auto__);

return statearr_13502;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
}));

return c__12570__auto__;
}));

(cljs.core.async.onto_chan_BANG_.cljs$lang$maxFixedArity = 3);

/**
 * Creates and returns a channel which contains the contents of coll,
 *   closing when exhausted.
 */
cljs.core.async.to_chan_BANG_ = (function cljs$core$async$to_chan_BANG_(coll){
var ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.bounded_count((100),coll));
cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2(ch,coll);

return ch;
});
/**
 * Deprecated - use onto-chan!
 */
cljs.core.async.onto_chan = (function cljs$core$async$onto_chan(var_args){
var G__13504 = arguments.length;
switch (G__13504) {
case 2:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,close_QMARK_);
}));

(cljs.core.async.onto_chan.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - use to-chan!
 */
cljs.core.async.to_chan = (function cljs$core$async$to_chan(coll){
return cljs.core.async.to_chan_BANG_(coll);
});

/**
 * @interface
 */
cljs.core.async.Mux = function(){};

var cljs$core$async$Mux$muxch_STAR_$dyn_15672 = (function (_){
var x__5350__auto__ = (((_ == null))?null:_);
var m__5351__auto__ = (cljs.core.async.muxch_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5351__auto__.call(null,_));
} else {
var m__5349__auto__ = (cljs.core.async.muxch_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5349__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("Mux.muxch*",_);
}
}
});
cljs.core.async.muxch_STAR_ = (function cljs$core$async$muxch_STAR_(_){
if((((!((_ == null)))) && ((!((_.cljs$core$async$Mux$muxch_STAR_$arity$1 == null)))))){
return _.cljs$core$async$Mux$muxch_STAR_$arity$1(_);
} else {
return cljs$core$async$Mux$muxch_STAR_$dyn_15672(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_15677 = (function (m,ch,close_QMARK_){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.tap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5351__auto__.call(null,m,ch,close_QMARK_));
} else {
var m__5349__auto__ = (cljs.core.async.tap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5349__auto__.call(null,m,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Mult.tap*",m);
}
}
});
cljs.core.async.tap_STAR_ = (function cljs$core$async$tap_STAR_(m,ch,close_QMARK_){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$tap_STAR_$arity$3 == null)))))){
return m.cljs$core$async$Mult$tap_STAR_$arity$3(m,ch,close_QMARK_);
} else {
return cljs$core$async$Mult$tap_STAR_$dyn_15677(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_15682 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null,m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.untap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mult.untap*",m);
}
}
});
cljs.core.async.untap_STAR_ = (function cljs$core$async$untap_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mult$untap_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mult$untap_STAR_$dyn_15682(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_15686 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5351__auto__.call(null,m));
} else {
var m__5349__auto__ = (cljs.core.async.untap_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5349__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mult.untap-all*",m);
}
}
});
cljs.core.async.untap_all_STAR_ = (function cljs$core$async$untap_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mult$untap_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mult$untap_all_STAR_$dyn_15686(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async13517 = (function (ch,cs,meta13518){
this.ch = ch;
this.cs = cs;
this.meta13518 = meta13518;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async13517.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_13519,meta13518__$1){
var self__ = this;
var _13519__$1 = this;
return (new cljs.core.async.t_cljs$core$async13517(self__.ch,self__.cs,meta13518__$1));
}));

(cljs.core.async.t_cljs$core$async13517.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_13519){
var self__ = this;
var _13519__$1 = this;
return self__.meta13518;
}));

(cljs.core.async.t_cljs$core$async13517.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13517.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async13517.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13517.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async13517.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async13517.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async13517.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta13518","meta13518",650664661,null)], null);
}));

(cljs.core.async.t_cljs$core$async13517.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async13517.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async13517");

(cljs.core.async.t_cljs$core$async13517.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async13517");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async13517.
 */
cljs.core.async.__GT_t_cljs$core$async13517 = (function cljs$core$async$__GT_t_cljs$core$async13517(ch,cs,meta13518){
return (new cljs.core.async.t_cljs$core$async13517(ch,cs,meta13518));
});


/**
 * Creates and returns a mult(iple) of the supplied channel. Channels
 *   containing copies of the channel can be created with 'tap', and
 *   detached with 'untap'.
 * 
 *   Each item is distributed to all taps in parallel and synchronously,
 *   i.e. each tap must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow taps from holding up the mult.
 * 
 *   Items received when there are no taps get dropped.
 * 
 *   If a tap puts to a closed channel, it will be removed from the mult.
 */
cljs.core.async.mult = (function cljs$core$async$mult(ch){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var m = (new cljs.core.async.t_cljs$core$async13517(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__12570__auto___15693 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = (function (state_13661){
var state_val_13662 = (state_13661[(1)]);
if((state_val_13662 === (7))){
var inst_13657 = (state_13661[(2)]);
var state_13661__$1 = state_13661;
var statearr_13667_15700 = state_13661__$1;
(statearr_13667_15700[(2)] = inst_13657);

(statearr_13667_15700[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (20))){
var inst_13560 = (state_13661[(7)]);
var inst_13572 = cljs.core.first(inst_13560);
var inst_13573 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_13572,(0),null);
var inst_13574 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_13572,(1),null);
var state_13661__$1 = (function (){var statearr_13668 = state_13661;
(statearr_13668[(8)] = inst_13573);

return statearr_13668;
})();
if(cljs.core.truth_(inst_13574)){
var statearr_13669_15701 = state_13661__$1;
(statearr_13669_15701[(1)] = (22));

} else {
var statearr_13670_15702 = state_13661__$1;
(statearr_13670_15702[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (27))){
var inst_13603 = (state_13661[(9)]);
var inst_13605 = (state_13661[(10)]);
var inst_13611 = (state_13661[(11)]);
var inst_13529 = (state_13661[(12)]);
var inst_13611__$1 = cljs.core._nth(inst_13603,inst_13605);
var inst_13612 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_13611__$1,inst_13529,done);
var state_13661__$1 = (function (){var statearr_13671 = state_13661;
(statearr_13671[(11)] = inst_13611__$1);

return statearr_13671;
})();
if(cljs.core.truth_(inst_13612)){
var statearr_13672_15706 = state_13661__$1;
(statearr_13672_15706[(1)] = (30));

} else {
var statearr_13673_15707 = state_13661__$1;
(statearr_13673_15707[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (1))){
var state_13661__$1 = state_13661;
var statearr_13674_15708 = state_13661__$1;
(statearr_13674_15708[(2)] = null);

(statearr_13674_15708[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (24))){
var inst_13560 = (state_13661[(7)]);
var inst_13579 = (state_13661[(2)]);
var inst_13580 = cljs.core.next(inst_13560);
var inst_13538 = inst_13580;
var inst_13539 = null;
var inst_13540 = (0);
var inst_13541 = (0);
var state_13661__$1 = (function (){var statearr_13675 = state_13661;
(statearr_13675[(13)] = inst_13540);

(statearr_13675[(14)] = inst_13579);

(statearr_13675[(15)] = inst_13539);

(statearr_13675[(16)] = inst_13541);

(statearr_13675[(17)] = inst_13538);

return statearr_13675;
})();
var statearr_13676_15711 = state_13661__$1;
(statearr_13676_15711[(2)] = null);

(statearr_13676_15711[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (39))){
var state_13661__$1 = state_13661;
var statearr_13681_15713 = state_13661__$1;
(statearr_13681_15713[(2)] = null);

(statearr_13681_15713[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (4))){
var inst_13529 = (state_13661[(12)]);
var inst_13529__$1 = (state_13661[(2)]);
var inst_13530 = (inst_13529__$1 == null);
var state_13661__$1 = (function (){var statearr_13682 = state_13661;
(statearr_13682[(12)] = inst_13529__$1);

return statearr_13682;
})();
if(cljs.core.truth_(inst_13530)){
var statearr_13683_15717 = state_13661__$1;
(statearr_13683_15717[(1)] = (5));

} else {
var statearr_13685_15718 = state_13661__$1;
(statearr_13685_15718[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (15))){
var inst_13540 = (state_13661[(13)]);
var inst_13539 = (state_13661[(15)]);
var inst_13541 = (state_13661[(16)]);
var inst_13538 = (state_13661[(17)]);
var inst_13556 = (state_13661[(2)]);
var inst_13557 = (inst_13541 + (1));
var tmp13678 = inst_13540;
var tmp13679 = inst_13539;
var tmp13680 = inst_13538;
var inst_13538__$1 = tmp13680;
var inst_13539__$1 = tmp13679;
var inst_13540__$1 = tmp13678;
var inst_13541__$1 = inst_13557;
var state_13661__$1 = (function (){var statearr_13691 = state_13661;
(statearr_13691[(13)] = inst_13540__$1);

(statearr_13691[(15)] = inst_13539__$1);

(statearr_13691[(16)] = inst_13541__$1);

(statearr_13691[(18)] = inst_13556);

(statearr_13691[(17)] = inst_13538__$1);

return statearr_13691;
})();
var statearr_13692_15720 = state_13661__$1;
(statearr_13692_15720[(2)] = null);

(statearr_13692_15720[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (21))){
var inst_13583 = (state_13661[(2)]);
var state_13661__$1 = state_13661;
var statearr_13697_15721 = state_13661__$1;
(statearr_13697_15721[(2)] = inst_13583);

(statearr_13697_15721[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (31))){
var inst_13611 = (state_13661[(11)]);
var inst_13615 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_13611);
var state_13661__$1 = state_13661;
var statearr_13698_15722 = state_13661__$1;
(statearr_13698_15722[(2)] = inst_13615);

(statearr_13698_15722[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (32))){
var inst_13603 = (state_13661[(9)]);
var inst_13602 = (state_13661[(19)]);
var inst_13605 = (state_13661[(10)]);
var inst_13604 = (state_13661[(20)]);
var inst_13617 = (state_13661[(2)]);
var inst_13618 = (inst_13605 + (1));
var tmp13694 = inst_13603;
var tmp13695 = inst_13602;
var tmp13696 = inst_13604;
var inst_13602__$1 = tmp13695;
var inst_13603__$1 = tmp13694;
var inst_13604__$1 = tmp13696;
var inst_13605__$1 = inst_13618;
var state_13661__$1 = (function (){var statearr_13699 = state_13661;
(statearr_13699[(9)] = inst_13603__$1);

(statearr_13699[(19)] = inst_13602__$1);

(statearr_13699[(21)] = inst_13617);

(statearr_13699[(10)] = inst_13605__$1);

(statearr_13699[(20)] = inst_13604__$1);

return statearr_13699;
})();
var statearr_13700_15723 = state_13661__$1;
(statearr_13700_15723[(2)] = null);

(statearr_13700_15723[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (40))){
var inst_13630 = (state_13661[(22)]);
var inst_13634 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_13630);
var state_13661__$1 = state_13661;
var statearr_13702_15730 = state_13661__$1;
(statearr_13702_15730[(2)] = inst_13634);

(statearr_13702_15730[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (33))){
var inst_13621 = (state_13661[(23)]);
var inst_13623 = cljs.core.chunked_seq_QMARK_(inst_13621);
var state_13661__$1 = state_13661;
if(inst_13623){
var statearr_13703_15732 = state_13661__$1;
(statearr_13703_15732[(1)] = (36));

} else {
var statearr_13705_15733 = state_13661__$1;
(statearr_13705_15733[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (13))){
var inst_13550 = (state_13661[(24)]);
var inst_13553 = cljs.core.async.close_BANG_(inst_13550);
var state_13661__$1 = state_13661;
var statearr_13709_15734 = state_13661__$1;
(statearr_13709_15734[(2)] = inst_13553);

(statearr_13709_15734[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (22))){
var inst_13573 = (state_13661[(8)]);
var inst_13576 = cljs.core.async.close_BANG_(inst_13573);
var state_13661__$1 = state_13661;
var statearr_13710_15735 = state_13661__$1;
(statearr_13710_15735[(2)] = inst_13576);

(statearr_13710_15735[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (36))){
var inst_13621 = (state_13661[(23)]);
var inst_13625 = cljs.core.chunk_first(inst_13621);
var inst_13626 = cljs.core.chunk_rest(inst_13621);
var inst_13627 = cljs.core.count(inst_13625);
var inst_13602 = inst_13626;
var inst_13603 = inst_13625;
var inst_13604 = inst_13627;
var inst_13605 = (0);
var state_13661__$1 = (function (){var statearr_13711 = state_13661;
(statearr_13711[(9)] = inst_13603);

(statearr_13711[(19)] = inst_13602);

(statearr_13711[(10)] = inst_13605);

(statearr_13711[(20)] = inst_13604);

return statearr_13711;
})();
var statearr_13712_15745 = state_13661__$1;
(statearr_13712_15745[(2)] = null);

(statearr_13712_15745[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (41))){
var inst_13621 = (state_13661[(23)]);
var inst_13636 = (state_13661[(2)]);
var inst_13637 = cljs.core.next(inst_13621);
var inst_13602 = inst_13637;
var inst_13603 = null;
var inst_13604 = (0);
var inst_13605 = (0);
var state_13661__$1 = (function (){var statearr_13713 = state_13661;
(statearr_13713[(9)] = inst_13603);

(statearr_13713[(19)] = inst_13602);

(statearr_13713[(10)] = inst_13605);

(statearr_13713[(20)] = inst_13604);

(statearr_13713[(25)] = inst_13636);

return statearr_13713;
})();
var statearr_13714_15746 = state_13661__$1;
(statearr_13714_15746[(2)] = null);

(statearr_13714_15746[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (43))){
var state_13661__$1 = state_13661;
var statearr_13715_15747 = state_13661__$1;
(statearr_13715_15747[(2)] = null);

(statearr_13715_15747[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (29))){
var inst_13645 = (state_13661[(2)]);
var state_13661__$1 = state_13661;
var statearr_13716_15748 = state_13661__$1;
(statearr_13716_15748[(2)] = inst_13645);

(statearr_13716_15748[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (44))){
var inst_13654 = (state_13661[(2)]);
var state_13661__$1 = (function (){var statearr_13717 = state_13661;
(statearr_13717[(26)] = inst_13654);

return statearr_13717;
})();
var statearr_13718_15749 = state_13661__$1;
(statearr_13718_15749[(2)] = null);

(statearr_13718_15749[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (6))){
var inst_13593 = (state_13661[(27)]);
var inst_13592 = cljs.core.deref(cs);
var inst_13593__$1 = cljs.core.keys(inst_13592);
var inst_13594 = cljs.core.count(inst_13593__$1);
var inst_13595 = cljs.core.reset_BANG_(dctr,inst_13594);
var inst_13601 = cljs.core.seq(inst_13593__$1);
var inst_13602 = inst_13601;
var inst_13603 = null;
var inst_13604 = (0);
var inst_13605 = (0);
var state_13661__$1 = (function (){var statearr_13719 = state_13661;
(statearr_13719[(27)] = inst_13593__$1);

(statearr_13719[(9)] = inst_13603);

(statearr_13719[(19)] = inst_13602);

(statearr_13719[(28)] = inst_13595);

(statearr_13719[(10)] = inst_13605);

(statearr_13719[(20)] = inst_13604);

return statearr_13719;
})();
var statearr_13723_15754 = state_13661__$1;
(statearr_13723_15754[(2)] = null);

(statearr_13723_15754[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (28))){
var inst_13621 = (state_13661[(23)]);
var inst_13602 = (state_13661[(19)]);
var inst_13621__$1 = cljs.core.seq(inst_13602);
var state_13661__$1 = (function (){var statearr_13724 = state_13661;
(statearr_13724[(23)] = inst_13621__$1);

return statearr_13724;
})();
if(inst_13621__$1){
var statearr_13725_15756 = state_13661__$1;
(statearr_13725_15756[(1)] = (33));

} else {
var statearr_13726_15757 = state_13661__$1;
(statearr_13726_15757[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (25))){
var inst_13605 = (state_13661[(10)]);
var inst_13604 = (state_13661[(20)]);
var inst_13608 = (inst_13605 < inst_13604);
var inst_13609 = inst_13608;
var state_13661__$1 = state_13661;
if(cljs.core.truth_(inst_13609)){
var statearr_13730_15759 = state_13661__$1;
(statearr_13730_15759[(1)] = (27));

} else {
var statearr_13731_15760 = state_13661__$1;
(statearr_13731_15760[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (34))){
var state_13661__$1 = state_13661;
var statearr_13740_15761 = state_13661__$1;
(statearr_13740_15761[(2)] = null);

(statearr_13740_15761[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (17))){
var state_13661__$1 = state_13661;
var statearr_13749_15766 = state_13661__$1;
(statearr_13749_15766[(2)] = null);

(statearr_13749_15766[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (3))){
var inst_13659 = (state_13661[(2)]);
var state_13661__$1 = state_13661;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13661__$1,inst_13659);
} else {
if((state_val_13662 === (12))){
var inst_13588 = (state_13661[(2)]);
var state_13661__$1 = state_13661;
var statearr_13763_15767 = state_13661__$1;
(statearr_13763_15767[(2)] = inst_13588);

(statearr_13763_15767[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (2))){
var state_13661__$1 = state_13661;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13661__$1,(4),ch);
} else {
if((state_val_13662 === (23))){
var state_13661__$1 = state_13661;
var statearr_13768_15769 = state_13661__$1;
(statearr_13768_15769[(2)] = null);

(statearr_13768_15769[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (35))){
var inst_13643 = (state_13661[(2)]);
var state_13661__$1 = state_13661;
var statearr_13772_15770 = state_13661__$1;
(statearr_13772_15770[(2)] = inst_13643);

(statearr_13772_15770[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (19))){
var inst_13560 = (state_13661[(7)]);
var inst_13564 = cljs.core.chunk_first(inst_13560);
var inst_13565 = cljs.core.chunk_rest(inst_13560);
var inst_13566 = cljs.core.count(inst_13564);
var inst_13538 = inst_13565;
var inst_13539 = inst_13564;
var inst_13540 = inst_13566;
var inst_13541 = (0);
var state_13661__$1 = (function (){var statearr_13774 = state_13661;
(statearr_13774[(13)] = inst_13540);

(statearr_13774[(15)] = inst_13539);

(statearr_13774[(16)] = inst_13541);

(statearr_13774[(17)] = inst_13538);

return statearr_13774;
})();
var statearr_13778_15771 = state_13661__$1;
(statearr_13778_15771[(2)] = null);

(statearr_13778_15771[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (11))){
var inst_13560 = (state_13661[(7)]);
var inst_13538 = (state_13661[(17)]);
var inst_13560__$1 = cljs.core.seq(inst_13538);
var state_13661__$1 = (function (){var statearr_13780 = state_13661;
(statearr_13780[(7)] = inst_13560__$1);

return statearr_13780;
})();
if(inst_13560__$1){
var statearr_13781_15772 = state_13661__$1;
(statearr_13781_15772[(1)] = (16));

} else {
var statearr_13783_15773 = state_13661__$1;
(statearr_13783_15773[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (9))){
var inst_13590 = (state_13661[(2)]);
var state_13661__$1 = state_13661;
var statearr_13786_15774 = state_13661__$1;
(statearr_13786_15774[(2)] = inst_13590);

(statearr_13786_15774[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (5))){
var inst_13536 = cljs.core.deref(cs);
var inst_13537 = cljs.core.seq(inst_13536);
var inst_13538 = inst_13537;
var inst_13539 = null;
var inst_13540 = (0);
var inst_13541 = (0);
var state_13661__$1 = (function (){var statearr_13788 = state_13661;
(statearr_13788[(13)] = inst_13540);

(statearr_13788[(15)] = inst_13539);

(statearr_13788[(16)] = inst_13541);

(statearr_13788[(17)] = inst_13538);

return statearr_13788;
})();
var statearr_13791_15775 = state_13661__$1;
(statearr_13791_15775[(2)] = null);

(statearr_13791_15775[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (14))){
var state_13661__$1 = state_13661;
var statearr_13793_15776 = state_13661__$1;
(statearr_13793_15776[(2)] = null);

(statearr_13793_15776[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (45))){
var inst_13651 = (state_13661[(2)]);
var state_13661__$1 = state_13661;
var statearr_13795_15777 = state_13661__$1;
(statearr_13795_15777[(2)] = inst_13651);

(statearr_13795_15777[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (26))){
var inst_13593 = (state_13661[(27)]);
var inst_13647 = (state_13661[(2)]);
var inst_13648 = cljs.core.seq(inst_13593);
var state_13661__$1 = (function (){var statearr_13803 = state_13661;
(statearr_13803[(29)] = inst_13647);

return statearr_13803;
})();
if(inst_13648){
var statearr_13805_15789 = state_13661__$1;
(statearr_13805_15789[(1)] = (42));

} else {
var statearr_13807_15791 = state_13661__$1;
(statearr_13807_15791[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (16))){
var inst_13560 = (state_13661[(7)]);
var inst_13562 = cljs.core.chunked_seq_QMARK_(inst_13560);
var state_13661__$1 = state_13661;
if(inst_13562){
var statearr_13811_15800 = state_13661__$1;
(statearr_13811_15800[(1)] = (19));

} else {
var statearr_13812_15804 = state_13661__$1;
(statearr_13812_15804[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (38))){
var inst_13640 = (state_13661[(2)]);
var state_13661__$1 = state_13661;
var statearr_13814_15816 = state_13661__$1;
(statearr_13814_15816[(2)] = inst_13640);

(statearr_13814_15816[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (30))){
var state_13661__$1 = state_13661;
var statearr_13819_15826 = state_13661__$1;
(statearr_13819_15826[(2)] = null);

(statearr_13819_15826[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (10))){
var inst_13539 = (state_13661[(15)]);
var inst_13541 = (state_13661[(16)]);
var inst_13549 = cljs.core._nth(inst_13539,inst_13541);
var inst_13550 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_13549,(0),null);
var inst_13551 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_13549,(1),null);
var state_13661__$1 = (function (){var statearr_13823 = state_13661;
(statearr_13823[(24)] = inst_13550);

return statearr_13823;
})();
if(cljs.core.truth_(inst_13551)){
var statearr_13825_15827 = state_13661__$1;
(statearr_13825_15827[(1)] = (13));

} else {
var statearr_13826_15828 = state_13661__$1;
(statearr_13826_15828[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (18))){
var inst_13586 = (state_13661[(2)]);
var state_13661__$1 = state_13661;
var statearr_13828_15829 = state_13661__$1;
(statearr_13828_15829[(2)] = inst_13586);

(statearr_13828_15829[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (42))){
var state_13661__$1 = state_13661;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13661__$1,(45),dchan);
} else {
if((state_val_13662 === (37))){
var inst_13630 = (state_13661[(22)]);
var inst_13621 = (state_13661[(23)]);
var inst_13529 = (state_13661[(12)]);
var inst_13630__$1 = cljs.core.first(inst_13621);
var inst_13631 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_13630__$1,inst_13529,done);
var state_13661__$1 = (function (){var statearr_13837 = state_13661;
(statearr_13837[(22)] = inst_13630__$1);

return statearr_13837;
})();
if(cljs.core.truth_(inst_13631)){
var statearr_13838_15836 = state_13661__$1;
(statearr_13838_15836[(1)] = (39));

} else {
var statearr_13839_15837 = state_13661__$1;
(statearr_13839_15837[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13662 === (8))){
var inst_13540 = (state_13661[(13)]);
var inst_13541 = (state_13661[(16)]);
var inst_13543 = (inst_13541 < inst_13540);
var inst_13544 = inst_13543;
var state_13661__$1 = state_13661;
if(cljs.core.truth_(inst_13544)){
var statearr_13843_15840 = state_13661__$1;
(statearr_13843_15840[(1)] = (10));

} else {
var statearr_13845_15843 = state_13661__$1;
(statearr_13845_15843[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mult_$_state_machine__11823__auto__ = null;
var cljs$core$async$mult_$_state_machine__11823__auto____0 = (function (){
var statearr_13849 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_13849[(0)] = cljs$core$async$mult_$_state_machine__11823__auto__);

(statearr_13849[(1)] = (1));

return statearr_13849;
});
var cljs$core$async$mult_$_state_machine__11823__auto____1 = (function (state_13661){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_13661);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e13855){var ex__11826__auto__ = e13855;
var statearr_13856_15845 = state_13661;
(statearr_13856_15845[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_13661[(4)]))){
var statearr_13860_15846 = state_13661;
(statearr_13860_15846[(1)] = cljs.core.first((state_13661[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15847 = state_13661;
state_13661 = G__15847;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__11823__auto__ = function(state_13661){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__11823__auto____1.call(this,state_13661);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__11823__auto____0;
cljs$core$async$mult_$_state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__11823__auto____1;
return cljs$core$async$mult_$_state_machine__11823__auto__;
})()
})();
var state__12572__auto__ = (function (){var statearr_13865 = f__12571__auto__();
(statearr_13865[(6)] = c__12570__auto___15693);

return statearr_13865;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
}));


return m;
});
/**
 * Copies the mult source onto the supplied channel.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.tap = (function cljs$core$async$tap(var_args){
var G__13871 = arguments.length;
switch (G__13871) {
case 2:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2 = (function (mult,ch){
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(mult,ch,true);
}));

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3 = (function (mult,ch,close_QMARK_){
cljs.core.async.tap_STAR_(mult,ch,close_QMARK_);

return ch;
}));

(cljs.core.async.tap.cljs$lang$maxFixedArity = 3);

/**
 * Disconnects a target channel from a mult
 */
cljs.core.async.untap = (function cljs$core$async$untap(mult,ch){
return cljs.core.async.untap_STAR_(mult,ch);
});
/**
 * Disconnects all target channels from a mult
 */
cljs.core.async.untap_all = (function cljs$core$async$untap_all(mult){
return cljs.core.async.untap_all_STAR_(mult);
});

/**
 * @interface
 */
cljs.core.async.Mix = function(){};

var cljs$core$async$Mix$admix_STAR_$dyn_15854 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.admix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null,m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.admix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.admix*",m);
}
}
});
cljs.core.async.admix_STAR_ = (function cljs$core$async$admix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$admix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$admix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$admix_STAR_$dyn_15854(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_15855 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null,m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.unmix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.unmix*",m);
}
}
});
cljs.core.async.unmix_STAR_ = (function cljs$core$async$unmix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$unmix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$unmix_STAR_$dyn_15855(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_15856 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5351__auto__.call(null,m));
} else {
var m__5349__auto__ = (cljs.core.async.unmix_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5349__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mix.unmix-all*",m);
}
}
});
cljs.core.async.unmix_all_STAR_ = (function cljs$core$async$unmix_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mix$unmix_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mix$unmix_all_STAR_$dyn_15856(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_15861 = (function (m,state_map){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.toggle_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5351__auto__.call(null,m,state_map));
} else {
var m__5349__auto__ = (cljs.core.async.toggle_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5349__auto__.call(null,m,state_map));
} else {
throw cljs.core.missing_protocol("Mix.toggle*",m);
}
}
});
cljs.core.async.toggle_STAR_ = (function cljs$core$async$toggle_STAR_(m,state_map){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$toggle_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$toggle_STAR_$arity$2(m,state_map);
} else {
return cljs$core$async$Mix$toggle_STAR_$dyn_15861(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_15862 = (function (m,mode){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.solo_mode_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5351__auto__.call(null,m,mode));
} else {
var m__5349__auto__ = (cljs.core.async.solo_mode_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5349__auto__.call(null,m,mode));
} else {
throw cljs.core.missing_protocol("Mix.solo-mode*",m);
}
}
});
cljs.core.async.solo_mode_STAR_ = (function cljs$core$async$solo_mode_STAR_(m,mode){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$solo_mode_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$solo_mode_STAR_$arity$2(m,mode);
} else {
return cljs$core$async$Mix$solo_mode_STAR_$dyn_15862(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___15868 = arguments.length;
var i__5727__auto___15869 = (0);
while(true){
if((i__5727__auto___15869 < len__5726__auto___15868)){
args__5732__auto__.push((arguments[i__5727__auto___15869]));

var G__15871 = (i__5727__auto___15869 + (1));
i__5727__auto___15869 = G__15871;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((3) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5733__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__13955){
var map__13956 = p__13955;
var map__13956__$1 = cljs.core.__destructure_map(map__13956);
var opts = map__13956__$1;
var statearr_13958_15878 = state;
(statearr_13958_15878[(1)] = cont_block);


var temp__5804__auto__ = cljs.core.async.do_alts((function (val){
var statearr_13962_15882 = state;
(statearr_13962_15882[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5804__auto__)){
var cb = temp__5804__auto__;
var statearr_13964_15884 = state;
(statearr_13964_15884[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq13936){
var G__13937 = cljs.core.first(seq13936);
var seq13936__$1 = cljs.core.next(seq13936);
var G__13938 = cljs.core.first(seq13936__$1);
var seq13936__$2 = cljs.core.next(seq13936__$1);
var G__13939 = cljs.core.first(seq13936__$2);
var seq13936__$3 = cljs.core.next(seq13936__$2);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__13937,G__13938,G__13939,seq13936__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async13984 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta13985){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta13985 = meta13985;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async13984.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_13986,meta13985__$1){
var self__ = this;
var _13986__$1 = this;
return (new cljs.core.async.t_cljs$core$async13984(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta13985__$1));
}));

(cljs.core.async.t_cljs$core$async13984.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_13986){
var self__ = this;
var _13986__$1 = this;
return self__.meta13985;
}));

(cljs.core.async.t_cljs$core$async13984.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13984.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async13984.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13984.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async13984.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async13984.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async13984.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async13984.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null,mode)))){
} else {
throw (new Error(["Assert failed: ",["mode must be one of: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)].join(''),"\n","(solo-modes mode)"].join('')));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async13984.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta13985","meta13985",-889652578,null)], null);
}));

(cljs.core.async.t_cljs$core$async13984.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async13984.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async13984");

(cljs.core.async.t_cljs$core$async13984.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async13984");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async13984.
 */
cljs.core.async.__GT_t_cljs$core$async13984 = (function cljs$core$async$__GT_t_cljs$core$async13984(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta13985){
return (new cljs.core.async.t_cljs$core$async13984(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta13985));
});


/**
 * Creates and returns a mix of one or more input channels which will
 *   be put on the supplied out channel. Input sources can be added to
 *   the mix with 'admix', and removed with 'unmix'. A mix supports
 *   soloing, muting and pausing multiple inputs atomically using
 *   'toggle', and can solo using either muting or pausing as determined
 *   by 'solo-mode'.
 * 
 *   Each channel can have zero or more boolean modes set via 'toggle':
 * 
 *   :solo - when true, only this (ond other soloed) channel(s) will appear
 *        in the mix output channel. :mute and :pause states of soloed
 *        channels are ignored. If solo-mode is :mute, non-soloed
 *        channels are muted, if :pause, non-soloed channels are
 *        paused.
 * 
 *   :mute - muted channels will have their contents consumed but not included in the mix
 *   :pause - paused channels will not have their contents consumed (and thus also not included in the mix)
 */
cljs.core.async.mix = (function cljs$core$async$mix(out){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var solo_modes = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pause","pause",-2095325672),null,new cljs.core.Keyword(null,"mute","mute",1151223646),null], null), null);
var attrs = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(solo_modes,new cljs.core.Keyword(null,"solo","solo",-316350075));
var solo_mode = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"mute","mute",1151223646));
var change = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.async.sliding_buffer((1)));
var changed = (function (){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(change,true);
});
var pick = (function (attr,chs){
return cljs.core.reduce_kv((function (ret,c,v){
if(cljs.core.truth_((attr.cljs$core$IFn$_invoke$arity$1 ? attr.cljs$core$IFn$_invoke$arity$1(v) : attr.call(null,v)))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,c);
} else {
return ret;
}
}),cljs.core.PersistentHashSet.EMPTY,chs);
});
var calc_state = (function (){
var chs = cljs.core.deref(cs);
var mode = cljs.core.deref(solo_mode);
var solos = pick(new cljs.core.Keyword(null,"solo","solo",-316350075),chs);
var pauses = pick(new cljs.core.Keyword(null,"pause","pause",-2095325672),chs);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"solos","solos",1441458643),solos,new cljs.core.Keyword(null,"mutes","mutes",1068806309),pick(new cljs.core.Keyword(null,"mute","mute",1151223646),chs),new cljs.core.Keyword(null,"reads","reads",-1215067361),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"pause","pause",-2095325672))) && ((!(cljs.core.empty_QMARK_(solos))))))?cljs.core.vec(solos):cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(pauses,cljs.core.keys(chs)))),change)], null);
});
var m = (new cljs.core.async.t_cljs$core$async13984(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__12570__auto___15897 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = (function (state_14060){
var state_val_14061 = (state_14060[(1)]);
if((state_val_14061 === (7))){
var inst_14020 = (state_14060[(2)]);
var state_14060__$1 = state_14060;
if(cljs.core.truth_(inst_14020)){
var statearr_14062_15898 = state_14060__$1;
(statearr_14062_15898[(1)] = (8));

} else {
var statearr_14063_15899 = state_14060__$1;
(statearr_14063_15899[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (20))){
var inst_14013 = (state_14060[(7)]);
var state_14060__$1 = state_14060;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14060__$1,(23),out,inst_14013);
} else {
if((state_val_14061 === (1))){
var inst_13996 = calc_state();
var inst_13997 = cljs.core.__destructure_map(inst_13996);
var inst_13998 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_13997,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_13999 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_13997,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_14000 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_13997,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_14001 = inst_13996;
var state_14060__$1 = (function (){var statearr_14064 = state_14060;
(statearr_14064[(8)] = inst_14000);

(statearr_14064[(9)] = inst_13998);

(statearr_14064[(10)] = inst_14001);

(statearr_14064[(11)] = inst_13999);

return statearr_14064;
})();
var statearr_14065_15900 = state_14060__$1;
(statearr_14065_15900[(2)] = null);

(statearr_14065_15900[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (24))){
var inst_14004 = (state_14060[(12)]);
var inst_14001 = inst_14004;
var state_14060__$1 = (function (){var statearr_14066 = state_14060;
(statearr_14066[(10)] = inst_14001);

return statearr_14066;
})();
var statearr_14067_15901 = state_14060__$1;
(statearr_14067_15901[(2)] = null);

(statearr_14067_15901[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (4))){
var inst_14013 = (state_14060[(7)]);
var inst_14015 = (state_14060[(13)]);
var inst_14012 = (state_14060[(2)]);
var inst_14013__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_14012,(0),null);
var inst_14014 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_14012,(1),null);
var inst_14015__$1 = (inst_14013__$1 == null);
var state_14060__$1 = (function (){var statearr_14068 = state_14060;
(statearr_14068[(14)] = inst_14014);

(statearr_14068[(7)] = inst_14013__$1);

(statearr_14068[(13)] = inst_14015__$1);

return statearr_14068;
})();
if(cljs.core.truth_(inst_14015__$1)){
var statearr_14069_15902 = state_14060__$1;
(statearr_14069_15902[(1)] = (5));

} else {
var statearr_14070_15903 = state_14060__$1;
(statearr_14070_15903[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (15))){
var inst_14034 = (state_14060[(15)]);
var inst_14005 = (state_14060[(16)]);
var inst_14034__$1 = cljs.core.empty_QMARK_(inst_14005);
var state_14060__$1 = (function (){var statearr_14071 = state_14060;
(statearr_14071[(15)] = inst_14034__$1);

return statearr_14071;
})();
if(inst_14034__$1){
var statearr_14072_15905 = state_14060__$1;
(statearr_14072_15905[(1)] = (17));

} else {
var statearr_14073_15907 = state_14060__$1;
(statearr_14073_15907[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (21))){
var inst_14004 = (state_14060[(12)]);
var inst_14001 = inst_14004;
var state_14060__$1 = (function (){var statearr_14074 = state_14060;
(statearr_14074[(10)] = inst_14001);

return statearr_14074;
})();
var statearr_14075_15908 = state_14060__$1;
(statearr_14075_15908[(2)] = null);

(statearr_14075_15908[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (13))){
var inst_14027 = (state_14060[(2)]);
var inst_14028 = calc_state();
var inst_14001 = inst_14028;
var state_14060__$1 = (function (){var statearr_14076 = state_14060;
(statearr_14076[(17)] = inst_14027);

(statearr_14076[(10)] = inst_14001);

return statearr_14076;
})();
var statearr_14077_15909 = state_14060__$1;
(statearr_14077_15909[(2)] = null);

(statearr_14077_15909[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (22))){
var inst_14054 = (state_14060[(2)]);
var state_14060__$1 = state_14060;
var statearr_14079_15910 = state_14060__$1;
(statearr_14079_15910[(2)] = inst_14054);

(statearr_14079_15910[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (6))){
var inst_14014 = (state_14060[(14)]);
var inst_14018 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_14014,change);
var state_14060__$1 = state_14060;
var statearr_14082_15911 = state_14060__$1;
(statearr_14082_15911[(2)] = inst_14018);

(statearr_14082_15911[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (25))){
var state_14060__$1 = state_14060;
var statearr_14083_15912 = state_14060__$1;
(statearr_14083_15912[(2)] = null);

(statearr_14083_15912[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (17))){
var inst_14014 = (state_14060[(14)]);
var inst_14006 = (state_14060[(18)]);
var inst_14036 = (inst_14006.cljs$core$IFn$_invoke$arity$1 ? inst_14006.cljs$core$IFn$_invoke$arity$1(inst_14014) : inst_14006.call(null,inst_14014));
var inst_14037 = cljs.core.not(inst_14036);
var state_14060__$1 = state_14060;
var statearr_14084_15913 = state_14060__$1;
(statearr_14084_15913[(2)] = inst_14037);

(statearr_14084_15913[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (3))){
var inst_14058 = (state_14060[(2)]);
var state_14060__$1 = state_14060;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14060__$1,inst_14058);
} else {
if((state_val_14061 === (12))){
var state_14060__$1 = state_14060;
var statearr_14085_15915 = state_14060__$1;
(statearr_14085_15915[(2)] = null);

(statearr_14085_15915[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (2))){
var inst_14004 = (state_14060[(12)]);
var inst_14001 = (state_14060[(10)]);
var inst_14004__$1 = cljs.core.__destructure_map(inst_14001);
var inst_14005 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_14004__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_14006 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_14004__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_14007 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_14004__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_14060__$1 = (function (){var statearr_14086 = state_14060;
(statearr_14086[(12)] = inst_14004__$1);

(statearr_14086[(18)] = inst_14006);

(statearr_14086[(16)] = inst_14005);

return statearr_14086;
})();
return cljs.core.async.ioc_alts_BANG_(state_14060__$1,(4),inst_14007);
} else {
if((state_val_14061 === (23))){
var inst_14045 = (state_14060[(2)]);
var state_14060__$1 = state_14060;
if(cljs.core.truth_(inst_14045)){
var statearr_14091_15917 = state_14060__$1;
(statearr_14091_15917[(1)] = (24));

} else {
var statearr_14092_15918 = state_14060__$1;
(statearr_14092_15918[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (19))){
var inst_14040 = (state_14060[(2)]);
var state_14060__$1 = state_14060;
var statearr_14093_15919 = state_14060__$1;
(statearr_14093_15919[(2)] = inst_14040);

(statearr_14093_15919[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (11))){
var inst_14014 = (state_14060[(14)]);
var inst_14024 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_14014);
var state_14060__$1 = state_14060;
var statearr_14094_15920 = state_14060__$1;
(statearr_14094_15920[(2)] = inst_14024);

(statearr_14094_15920[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (9))){
var inst_14014 = (state_14060[(14)]);
var inst_14031 = (state_14060[(19)]);
var inst_14005 = (state_14060[(16)]);
var inst_14031__$1 = (inst_14005.cljs$core$IFn$_invoke$arity$1 ? inst_14005.cljs$core$IFn$_invoke$arity$1(inst_14014) : inst_14005.call(null,inst_14014));
var state_14060__$1 = (function (){var statearr_14095 = state_14060;
(statearr_14095[(19)] = inst_14031__$1);

return statearr_14095;
})();
if(cljs.core.truth_(inst_14031__$1)){
var statearr_14096_15922 = state_14060__$1;
(statearr_14096_15922[(1)] = (14));

} else {
var statearr_14097_15923 = state_14060__$1;
(statearr_14097_15923[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (5))){
var inst_14015 = (state_14060[(13)]);
var state_14060__$1 = state_14060;
var statearr_14103_15928 = state_14060__$1;
(statearr_14103_15928[(2)] = inst_14015);

(statearr_14103_15928[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (14))){
var inst_14031 = (state_14060[(19)]);
var state_14060__$1 = state_14060;
var statearr_14105_15929 = state_14060__$1;
(statearr_14105_15929[(2)] = inst_14031);

(statearr_14105_15929[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (26))){
var inst_14050 = (state_14060[(2)]);
var state_14060__$1 = state_14060;
var statearr_14106_15930 = state_14060__$1;
(statearr_14106_15930[(2)] = inst_14050);

(statearr_14106_15930[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (16))){
var inst_14042 = (state_14060[(2)]);
var state_14060__$1 = state_14060;
if(cljs.core.truth_(inst_14042)){
var statearr_14107_15937 = state_14060__$1;
(statearr_14107_15937[(1)] = (20));

} else {
var statearr_14108_15938 = state_14060__$1;
(statearr_14108_15938[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (10))){
var inst_14056 = (state_14060[(2)]);
var state_14060__$1 = state_14060;
var statearr_14109_15939 = state_14060__$1;
(statearr_14109_15939[(2)] = inst_14056);

(statearr_14109_15939[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (18))){
var inst_14034 = (state_14060[(15)]);
var state_14060__$1 = state_14060;
var statearr_14110_15940 = state_14060__$1;
(statearr_14110_15940[(2)] = inst_14034);

(statearr_14110_15940[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (8))){
var inst_14013 = (state_14060[(7)]);
var inst_14022 = (inst_14013 == null);
var state_14060__$1 = state_14060;
if(cljs.core.truth_(inst_14022)){
var statearr_14111_15944 = state_14060__$1;
(statearr_14111_15944[(1)] = (11));

} else {
var statearr_14112_15945 = state_14060__$1;
(statearr_14112_15945[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mix_$_state_machine__11823__auto__ = null;
var cljs$core$async$mix_$_state_machine__11823__auto____0 = (function (){
var statearr_14122 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_14122[(0)] = cljs$core$async$mix_$_state_machine__11823__auto__);

(statearr_14122[(1)] = (1));

return statearr_14122;
});
var cljs$core$async$mix_$_state_machine__11823__auto____1 = (function (state_14060){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_14060);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e14127){var ex__11826__auto__ = e14127;
var statearr_14128_15946 = state_14060;
(statearr_14128_15946[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_14060[(4)]))){
var statearr_14132_15947 = state_14060;
(statearr_14132_15947[(1)] = cljs.core.first((state_14060[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15948 = state_14060;
state_14060 = G__15948;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__11823__auto__ = function(state_14060){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__11823__auto____1.call(this,state_14060);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__11823__auto____0;
cljs$core$async$mix_$_state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__11823__auto____1;
return cljs$core$async$mix_$_state_machine__11823__auto__;
})()
})();
var state__12572__auto__ = (function (){var statearr_14134 = f__12571__auto__();
(statearr_14134[(6)] = c__12570__auto___15897);

return statearr_14134;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
}));


return m;
});
/**
 * Adds ch as an input to the mix
 */
cljs.core.async.admix = (function cljs$core$async$admix(mix,ch){
return cljs.core.async.admix_STAR_(mix,ch);
});
/**
 * Removes ch as an input to the mix
 */
cljs.core.async.unmix = (function cljs$core$async$unmix(mix,ch){
return cljs.core.async.unmix_STAR_(mix,ch);
});
/**
 * removes all inputs from the mix
 */
cljs.core.async.unmix_all = (function cljs$core$async$unmix_all(mix){
return cljs.core.async.unmix_all_STAR_(mix);
});
/**
 * Atomically sets the state(s) of one or more channels in a mix. The
 *   state map is a map of channels -> channel-state-map. A
 *   channel-state-map is a map of attrs -> boolean, where attr is one or
 *   more of :mute, :pause or :solo. Any states supplied are merged with
 *   the current state.
 * 
 *   Note that channels can be added to a mix via toggle, which can be
 *   used to add channels in a particular (e.g. paused) state.
 */
cljs.core.async.toggle = (function cljs$core$async$toggle(mix,state_map){
return cljs.core.async.toggle_STAR_(mix,state_map);
});
/**
 * Sets the solo mode of the mix. mode must be one of :mute or :pause
 */
cljs.core.async.solo_mode = (function cljs$core$async$solo_mode(mix,mode){
return cljs.core.async.solo_mode_STAR_(mix,mode);
});

/**
 * @interface
 */
cljs.core.async.Pub = function(){};

var cljs$core$async$Pub$sub_STAR_$dyn_15949 = (function (p,v,ch,close_QMARK_){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.sub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5351__auto__.call(null,p,v,ch,close_QMARK_));
} else {
var m__5349__auto__ = (cljs.core.async.sub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5349__auto__.call(null,p,v,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Pub.sub*",p);
}
}
});
cljs.core.async.sub_STAR_ = (function cljs$core$async$sub_STAR_(p,v,ch,close_QMARK_){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$sub_STAR_$arity$4 == null)))))){
return p.cljs$core$async$Pub$sub_STAR_$arity$4(p,v,ch,close_QMARK_);
} else {
return cljs$core$async$Pub$sub_STAR_$dyn_15949(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_15956 = (function (p,v,ch){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5351__auto__.call(null,p,v,ch));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5349__auto__.call(null,p,v,ch));
} else {
throw cljs.core.missing_protocol("Pub.unsub*",p);
}
}
});
cljs.core.async.unsub_STAR_ = (function cljs$core$async$unsub_STAR_(p,v,ch){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_STAR_$arity$3 == null)))))){
return p.cljs$core$async$Pub$unsub_STAR_$arity$3(p,v,ch);
} else {
return cljs$core$async$Pub$unsub_STAR_$dyn_15956(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_15957 = (function() {
var G__15958 = null;
var G__15958__1 = (function (p){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5351__auto__.call(null,p));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5349__auto__.call(null,p));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
var G__15958__2 = (function (p,v){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5351__auto__.call(null,p,v));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5349__auto__.call(null,p,v));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
G__15958 = function(p,v){
switch(arguments.length){
case 1:
return G__15958__1.call(this,p);
case 2:
return G__15958__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__15958.cljs$core$IFn$_invoke$arity$1 = G__15958__1;
G__15958.cljs$core$IFn$_invoke$arity$2 = G__15958__2;
return G__15958;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__14169 = arguments.length;
switch (G__14169) {
case 1:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1 = (function (p){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$1 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$1(p);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_15957(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_15957(p,v);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$lang$maxFixedArity = 2);



/**
* @constructor
 * @implements {cljs.core.async.Pub}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14198 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta14199){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta14199 = meta14199;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14198.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14200,meta14199__$1){
var self__ = this;
var _14200__$1 = this;
return (new cljs.core.async.t_cljs$core$async14198(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta14199__$1));
}));

(cljs.core.async.t_cljs$core$async14198.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14200){
var self__ = this;
var _14200__$1 = this;
return self__.meta14199;
}));

(cljs.core.async.t_cljs$core$async14198.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14198.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async14198.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14198.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null,topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async14198.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
var self__ = this;
var p__$1 = this;
var temp__5804__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.mults),topic);
if(cljs.core.truth_(temp__5804__auto__)){
var m = temp__5804__auto__;
return cljs.core.async.untap(m,ch__$1);
} else {
return null;
}
}));

(cljs.core.async.t_cljs$core$async14198.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async14198.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async14198.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta14199","meta14199",1955950267,null)], null);
}));

(cljs.core.async.t_cljs$core$async14198.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14198.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14198");

(cljs.core.async.t_cljs$core$async14198.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async14198");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14198.
 */
cljs.core.async.__GT_t_cljs$core$async14198 = (function cljs$core$async$__GT_t_cljs$core$async14198(ch,topic_fn,buf_fn,mults,ensure_mult,meta14199){
return (new cljs.core.async.t_cljs$core$async14198(ch,topic_fn,buf_fn,mults,ensure_mult,meta14199));
});


/**
 * Creates and returns a pub(lication) of the supplied channel,
 *   partitioned into topics by the topic-fn. topic-fn will be applied to
 *   each value on the channel and the result will determine the 'topic'
 *   on which that value will be put. Channels can be subscribed to
 *   receive copies of topics using 'sub', and unsubscribed using
 *   'unsub'. Each topic will be handled by an internal mult on a
 *   dedicated channel. By default these internal channels are
 *   unbuffered, but a buf-fn can be supplied which, given a topic,
 *   creates a buffer with desired properties.
 * 
 *   Each item is distributed to all subs in parallel and synchronously,
 *   i.e. each sub must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow subs from holding up the pub.
 * 
 *   Items received when there are no matching subs get dropped.
 * 
 *   Note that if buf-fns are used then each topic is handled
 *   asynchronously, i.e. if a channel is subscribed to more than one
 *   topic it should not expect them to be interleaved identically with
 *   the source.
 */
cljs.core.async.pub = (function cljs$core$async$pub(var_args){
var G__14196 = arguments.length;
switch (G__14196) {
case 2:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2 = (function (ch,topic_fn){
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3(ch,topic_fn,cljs.core.constantly(null));
}));

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3 = (function (ch,topic_fn,buf_fn){
var mults = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var ensure_mult = (function (topic){
var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(mults),topic);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__14186_SHARP_){
if(cljs.core.truth_((p1__14186_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__14186_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__14186_SHARP_.call(null,topic)))){
return p1__14186_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__14186_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null,topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async14198(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__12570__auto___15967 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = (function (state_14298){
var state_val_14299 = (state_14298[(1)]);
if((state_val_14299 === (7))){
var inst_14294 = (state_14298[(2)]);
var state_14298__$1 = state_14298;
var statearr_14300_15968 = state_14298__$1;
(statearr_14300_15968[(2)] = inst_14294);

(statearr_14300_15968[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (20))){
var state_14298__$1 = state_14298;
var statearr_14301_15969 = state_14298__$1;
(statearr_14301_15969[(2)] = null);

(statearr_14301_15969[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (1))){
var state_14298__$1 = state_14298;
var statearr_14306_15970 = state_14298__$1;
(statearr_14306_15970[(2)] = null);

(statearr_14306_15970[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (24))){
var inst_14274 = (state_14298[(7)]);
var inst_14286 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_14274);
var state_14298__$1 = state_14298;
var statearr_14307_15972 = state_14298__$1;
(statearr_14307_15972[(2)] = inst_14286);

(statearr_14307_15972[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (4))){
var inst_14222 = (state_14298[(8)]);
var inst_14222__$1 = (state_14298[(2)]);
var inst_14226 = (inst_14222__$1 == null);
var state_14298__$1 = (function (){var statearr_14308 = state_14298;
(statearr_14308[(8)] = inst_14222__$1);

return statearr_14308;
})();
if(cljs.core.truth_(inst_14226)){
var statearr_14309_15973 = state_14298__$1;
(statearr_14309_15973[(1)] = (5));

} else {
var statearr_14310_15974 = state_14298__$1;
(statearr_14310_15974[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (15))){
var inst_14268 = (state_14298[(2)]);
var state_14298__$1 = state_14298;
var statearr_14311_15975 = state_14298__$1;
(statearr_14311_15975[(2)] = inst_14268);

(statearr_14311_15975[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (21))){
var inst_14291 = (state_14298[(2)]);
var state_14298__$1 = (function (){var statearr_14312 = state_14298;
(statearr_14312[(9)] = inst_14291);

return statearr_14312;
})();
var statearr_14313_15976 = state_14298__$1;
(statearr_14313_15976[(2)] = null);

(statearr_14313_15976[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (13))){
var inst_14250 = (state_14298[(10)]);
var inst_14252 = cljs.core.chunked_seq_QMARK_(inst_14250);
var state_14298__$1 = state_14298;
if(inst_14252){
var statearr_14315_15978 = state_14298__$1;
(statearr_14315_15978[(1)] = (16));

} else {
var statearr_14316_15979 = state_14298__$1;
(statearr_14316_15979[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (22))){
var inst_14283 = (state_14298[(2)]);
var state_14298__$1 = state_14298;
if(cljs.core.truth_(inst_14283)){
var statearr_14317_15980 = state_14298__$1;
(statearr_14317_15980[(1)] = (23));

} else {
var statearr_14318_15981 = state_14298__$1;
(statearr_14318_15981[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (6))){
var inst_14276 = (state_14298[(11)]);
var inst_14222 = (state_14298[(8)]);
var inst_14274 = (state_14298[(7)]);
var inst_14274__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_14222) : topic_fn.call(null,inst_14222));
var inst_14275 = cljs.core.deref(mults);
var inst_14276__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_14275,inst_14274__$1);
var state_14298__$1 = (function (){var statearr_14319 = state_14298;
(statearr_14319[(11)] = inst_14276__$1);

(statearr_14319[(7)] = inst_14274__$1);

return statearr_14319;
})();
if(cljs.core.truth_(inst_14276__$1)){
var statearr_14320_15982 = state_14298__$1;
(statearr_14320_15982[(1)] = (19));

} else {
var statearr_14321_15983 = state_14298__$1;
(statearr_14321_15983[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (25))){
var inst_14288 = (state_14298[(2)]);
var state_14298__$1 = state_14298;
var statearr_14322_15984 = state_14298__$1;
(statearr_14322_15984[(2)] = inst_14288);

(statearr_14322_15984[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (17))){
var inst_14250 = (state_14298[(10)]);
var inst_14259 = cljs.core.first(inst_14250);
var inst_14260 = cljs.core.async.muxch_STAR_(inst_14259);
var inst_14261 = cljs.core.async.close_BANG_(inst_14260);
var inst_14262 = cljs.core.next(inst_14250);
var inst_14236 = inst_14262;
var inst_14237 = null;
var inst_14238 = (0);
var inst_14239 = (0);
var state_14298__$1 = (function (){var statearr_14323 = state_14298;
(statearr_14323[(12)] = inst_14237);

(statearr_14323[(13)] = inst_14238);

(statearr_14323[(14)] = inst_14239);

(statearr_14323[(15)] = inst_14236);

(statearr_14323[(16)] = inst_14261);

return statearr_14323;
})();
var statearr_14324_15989 = state_14298__$1;
(statearr_14324_15989[(2)] = null);

(statearr_14324_15989[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (3))){
var inst_14296 = (state_14298[(2)]);
var state_14298__$1 = state_14298;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14298__$1,inst_14296);
} else {
if((state_val_14299 === (12))){
var inst_14270 = (state_14298[(2)]);
var state_14298__$1 = state_14298;
var statearr_14327_15993 = state_14298__$1;
(statearr_14327_15993[(2)] = inst_14270);

(statearr_14327_15993[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (2))){
var state_14298__$1 = state_14298;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14298__$1,(4),ch);
} else {
if((state_val_14299 === (23))){
var state_14298__$1 = state_14298;
var statearr_14328_15995 = state_14298__$1;
(statearr_14328_15995[(2)] = null);

(statearr_14328_15995[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (19))){
var inst_14276 = (state_14298[(11)]);
var inst_14222 = (state_14298[(8)]);
var inst_14281 = cljs.core.async.muxch_STAR_(inst_14276);
var state_14298__$1 = state_14298;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14298__$1,(22),inst_14281,inst_14222);
} else {
if((state_val_14299 === (11))){
var inst_14236 = (state_14298[(15)]);
var inst_14250 = (state_14298[(10)]);
var inst_14250__$1 = cljs.core.seq(inst_14236);
var state_14298__$1 = (function (){var statearr_14329 = state_14298;
(statearr_14329[(10)] = inst_14250__$1);

return statearr_14329;
})();
if(inst_14250__$1){
var statearr_14330_15999 = state_14298__$1;
(statearr_14330_15999[(1)] = (13));

} else {
var statearr_14331_16000 = state_14298__$1;
(statearr_14331_16000[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (9))){
var inst_14272 = (state_14298[(2)]);
var state_14298__$1 = state_14298;
var statearr_14332_16001 = state_14298__$1;
(statearr_14332_16001[(2)] = inst_14272);

(statearr_14332_16001[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (5))){
var inst_14233 = cljs.core.deref(mults);
var inst_14234 = cljs.core.vals(inst_14233);
var inst_14235 = cljs.core.seq(inst_14234);
var inst_14236 = inst_14235;
var inst_14237 = null;
var inst_14238 = (0);
var inst_14239 = (0);
var state_14298__$1 = (function (){var statearr_14333 = state_14298;
(statearr_14333[(12)] = inst_14237);

(statearr_14333[(13)] = inst_14238);

(statearr_14333[(14)] = inst_14239);

(statearr_14333[(15)] = inst_14236);

return statearr_14333;
})();
var statearr_14334_16006 = state_14298__$1;
(statearr_14334_16006[(2)] = null);

(statearr_14334_16006[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (14))){
var state_14298__$1 = state_14298;
var statearr_14338_16007 = state_14298__$1;
(statearr_14338_16007[(2)] = null);

(statearr_14338_16007[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (16))){
var inst_14250 = (state_14298[(10)]);
var inst_14254 = cljs.core.chunk_first(inst_14250);
var inst_14255 = cljs.core.chunk_rest(inst_14250);
var inst_14256 = cljs.core.count(inst_14254);
var inst_14236 = inst_14255;
var inst_14237 = inst_14254;
var inst_14238 = inst_14256;
var inst_14239 = (0);
var state_14298__$1 = (function (){var statearr_14339 = state_14298;
(statearr_14339[(12)] = inst_14237);

(statearr_14339[(13)] = inst_14238);

(statearr_14339[(14)] = inst_14239);

(statearr_14339[(15)] = inst_14236);

return statearr_14339;
})();
var statearr_14340_16008 = state_14298__$1;
(statearr_14340_16008[(2)] = null);

(statearr_14340_16008[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (10))){
var inst_14237 = (state_14298[(12)]);
var inst_14238 = (state_14298[(13)]);
var inst_14239 = (state_14298[(14)]);
var inst_14236 = (state_14298[(15)]);
var inst_14244 = cljs.core._nth(inst_14237,inst_14239);
var inst_14245 = cljs.core.async.muxch_STAR_(inst_14244);
var inst_14246 = cljs.core.async.close_BANG_(inst_14245);
var inst_14247 = (inst_14239 + (1));
var tmp14335 = inst_14237;
var tmp14336 = inst_14238;
var tmp14337 = inst_14236;
var inst_14236__$1 = tmp14337;
var inst_14237__$1 = tmp14335;
var inst_14238__$1 = tmp14336;
var inst_14239__$1 = inst_14247;
var state_14298__$1 = (function (){var statearr_14341 = state_14298;
(statearr_14341[(12)] = inst_14237__$1);

(statearr_14341[(13)] = inst_14238__$1);

(statearr_14341[(17)] = inst_14246);

(statearr_14341[(14)] = inst_14239__$1);

(statearr_14341[(15)] = inst_14236__$1);

return statearr_14341;
})();
var statearr_14342_16012 = state_14298__$1;
(statearr_14342_16012[(2)] = null);

(statearr_14342_16012[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (18))){
var inst_14265 = (state_14298[(2)]);
var state_14298__$1 = state_14298;
var statearr_14343_16013 = state_14298__$1;
(statearr_14343_16013[(2)] = inst_14265);

(statearr_14343_16013[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14299 === (8))){
var inst_14238 = (state_14298[(13)]);
var inst_14239 = (state_14298[(14)]);
var inst_14241 = (inst_14239 < inst_14238);
var inst_14242 = inst_14241;
var state_14298__$1 = state_14298;
if(cljs.core.truth_(inst_14242)){
var statearr_14344_16018 = state_14298__$1;
(statearr_14344_16018[(1)] = (10));

} else {
var statearr_14345_16019 = state_14298__$1;
(statearr_14345_16019[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11823__auto__ = null;
var cljs$core$async$state_machine__11823__auto____0 = (function (){
var statearr_14346 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_14346[(0)] = cljs$core$async$state_machine__11823__auto__);

(statearr_14346[(1)] = (1));

return statearr_14346;
});
var cljs$core$async$state_machine__11823__auto____1 = (function (state_14298){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_14298);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e14350){var ex__11826__auto__ = e14350;
var statearr_14351_16020 = state_14298;
(statearr_14351_16020[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_14298[(4)]))){
var statearr_14352_16021 = state_14298;
(statearr_14352_16021[(1)] = cljs.core.first((state_14298[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16022 = state_14298;
state_14298 = G__16022;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$state_machine__11823__auto__ = function(state_14298){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11823__auto____1.call(this,state_14298);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11823__auto____0;
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11823__auto____1;
return cljs$core$async$state_machine__11823__auto__;
})()
})();
var state__12572__auto__ = (function (){var statearr_14353 = f__12571__auto__();
(statearr_14353[(6)] = c__12570__auto___15967);

return statearr_14353;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
}));


return p;
}));

(cljs.core.async.pub.cljs$lang$maxFixedArity = 3);

/**
 * Subscribes a channel to a topic of a pub.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.sub = (function cljs$core$async$sub(var_args){
var G__14355 = arguments.length;
switch (G__14355) {
case 3:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3 = (function (p,topic,ch){
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4(p,topic,ch,true);
}));

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4 = (function (p,topic,ch,close_QMARK_){
return cljs.core.async.sub_STAR_(p,topic,ch,close_QMARK_);
}));

(cljs.core.async.sub.cljs$lang$maxFixedArity = 4);

/**
 * Unsubscribes a channel from a topic of a pub
 */
cljs.core.async.unsub = (function cljs$core$async$unsub(p,topic,ch){
return cljs.core.async.unsub_STAR_(p,topic,ch);
});
/**
 * Unsubscribes all channels from a pub, or a topic of a pub
 */
cljs.core.async.unsub_all = (function cljs$core$async$unsub_all(var_args){
var G__14358 = arguments.length;
switch (G__14358) {
case 1:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1 = (function (p){
return cljs.core.async.unsub_all_STAR_(p);
}));

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2 = (function (p,topic){
return cljs.core.async.unsub_all_STAR_(p,topic);
}));

(cljs.core.async.unsub_all.cljs$lang$maxFixedArity = 2);

/**
 * Takes a function and a collection of source channels, and returns a
 *   channel which contains the values produced by applying f to the set
 *   of first items taken from each source channel, followed by applying
 *   f to the set of second items from each channel, until any one of the
 *   channels is closed, at which point the output channel will be
 *   closed. The returned channel will be unbuffered by default, or a
 *   buf-or-n can be supplied
 */
cljs.core.async.map = (function cljs$core$async$map(var_args){
var G__14363 = arguments.length;
switch (G__14363) {
case 2:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$2 = (function (f,chs){
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3(f,chs,null);
}));

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$3 = (function (f,chs,buf_or_n){
var chs__$1 = cljs.core.vec(chs);
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var cnt = cljs.core.count(chs__$1);
var rets = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(cnt);
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return (function (ret){
(rets[i] = ret);

if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,rets.slice((0)));
} else {
return null;
}
});
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cnt));
if((cnt === (0))){
cljs.core.async.close_BANG_(out);
} else {
var c__12570__auto___16036 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = (function (state_14412){
var state_val_14413 = (state_14412[(1)]);
if((state_val_14413 === (7))){
var state_14412__$1 = state_14412;
var statearr_14414_16037 = state_14412__$1;
(statearr_14414_16037[(2)] = null);

(statearr_14414_16037[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14413 === (1))){
var state_14412__$1 = state_14412;
var statearr_14419_16038 = state_14412__$1;
(statearr_14419_16038[(2)] = null);

(statearr_14419_16038[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14413 === (4))){
var inst_14368 = (state_14412[(7)]);
var inst_14369 = (state_14412[(8)]);
var inst_14371 = (inst_14369 < inst_14368);
var state_14412__$1 = state_14412;
if(cljs.core.truth_(inst_14371)){
var statearr_14440_16039 = state_14412__$1;
(statearr_14440_16039[(1)] = (6));

} else {
var statearr_14441_16040 = state_14412__$1;
(statearr_14441_16040[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14413 === (15))){
var inst_14398 = (state_14412[(9)]);
var inst_14403 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_14398);
var state_14412__$1 = state_14412;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14412__$1,(17),out,inst_14403);
} else {
if((state_val_14413 === (13))){
var inst_14398 = (state_14412[(9)]);
var inst_14398__$1 = (state_14412[(2)]);
var inst_14399 = cljs.core.some(cljs.core.nil_QMARK_,inst_14398__$1);
var state_14412__$1 = (function (){var statearr_14442 = state_14412;
(statearr_14442[(9)] = inst_14398__$1);

return statearr_14442;
})();
if(cljs.core.truth_(inst_14399)){
var statearr_14443_16042 = state_14412__$1;
(statearr_14443_16042[(1)] = (14));

} else {
var statearr_14444_16043 = state_14412__$1;
(statearr_14444_16043[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14413 === (6))){
var state_14412__$1 = state_14412;
var statearr_14445_16044 = state_14412__$1;
(statearr_14445_16044[(2)] = null);

(statearr_14445_16044[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14413 === (17))){
var inst_14405 = (state_14412[(2)]);
var state_14412__$1 = (function (){var statearr_14454 = state_14412;
(statearr_14454[(10)] = inst_14405);

return statearr_14454;
})();
var statearr_14456_16045 = state_14412__$1;
(statearr_14456_16045[(2)] = null);

(statearr_14456_16045[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14413 === (3))){
var inst_14410 = (state_14412[(2)]);
var state_14412__$1 = state_14412;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14412__$1,inst_14410);
} else {
if((state_val_14413 === (12))){
var _ = (function (){var statearr_14459 = state_14412;
(statearr_14459[(4)] = cljs.core.rest((state_14412[(4)])));

return statearr_14459;
})();
var state_14412__$1 = state_14412;
var ex14451 = (state_14412__$1[(2)]);
var statearr_14460_16049 = state_14412__$1;
(statearr_14460_16049[(5)] = ex14451);


if((ex14451 instanceof Object)){
var statearr_14469_16053 = state_14412__$1;
(statearr_14469_16053[(1)] = (11));

(statearr_14469_16053[(5)] = null);

} else {
throw ex14451;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14413 === (2))){
var inst_14367 = cljs.core.reset_BANG_(dctr,cnt);
var inst_14368 = cnt;
var inst_14369 = (0);
var state_14412__$1 = (function (){var statearr_14471 = state_14412;
(statearr_14471[(7)] = inst_14368);

(statearr_14471[(11)] = inst_14367);

(statearr_14471[(8)] = inst_14369);

return statearr_14471;
})();
var statearr_14473_16054 = state_14412__$1;
(statearr_14473_16054[(2)] = null);

(statearr_14473_16054[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14413 === (11))){
var inst_14373 = (state_14412[(2)]);
var inst_14374 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_14412__$1 = (function (){var statearr_14474 = state_14412;
(statearr_14474[(12)] = inst_14373);

return statearr_14474;
})();
var statearr_14475_16057 = state_14412__$1;
(statearr_14475_16057[(2)] = inst_14374);

(statearr_14475_16057[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14413 === (9))){
var inst_14369 = (state_14412[(8)]);
var _ = (function (){var statearr_14477 = state_14412;
(statearr_14477[(4)] = cljs.core.cons((12),(state_14412[(4)])));

return statearr_14477;
})();
var inst_14383 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_14369) : chs__$1.call(null,inst_14369));
var inst_14384 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_14369) : done.call(null,inst_14369));
var inst_14385 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_14383,inst_14384);
var ___$1 = (function (){var statearr_14478 = state_14412;
(statearr_14478[(4)] = cljs.core.rest((state_14412[(4)])));

return statearr_14478;
})();
var state_14412__$1 = state_14412;
var statearr_14480_16059 = state_14412__$1;
(statearr_14480_16059[(2)] = inst_14385);

(statearr_14480_16059[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14413 === (5))){
var inst_14396 = (state_14412[(2)]);
var state_14412__$1 = (function (){var statearr_14482 = state_14412;
(statearr_14482[(13)] = inst_14396);

return statearr_14482;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14412__$1,(13),dchan);
} else {
if((state_val_14413 === (14))){
var inst_14401 = cljs.core.async.close_BANG_(out);
var state_14412__$1 = state_14412;
var statearr_14483_16060 = state_14412__$1;
(statearr_14483_16060[(2)] = inst_14401);

(statearr_14483_16060[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14413 === (16))){
var inst_14408 = (state_14412[(2)]);
var state_14412__$1 = state_14412;
var statearr_14484_16061 = state_14412__$1;
(statearr_14484_16061[(2)] = inst_14408);

(statearr_14484_16061[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14413 === (10))){
var inst_14369 = (state_14412[(8)]);
var inst_14388 = (state_14412[(2)]);
var inst_14390 = (inst_14369 + (1));
var inst_14369__$1 = inst_14390;
var state_14412__$1 = (function (){var statearr_14485 = state_14412;
(statearr_14485[(14)] = inst_14388);

(statearr_14485[(8)] = inst_14369__$1);

return statearr_14485;
})();
var statearr_14486_16062 = state_14412__$1;
(statearr_14486_16062[(2)] = null);

(statearr_14486_16062[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14413 === (8))){
var inst_14394 = (state_14412[(2)]);
var state_14412__$1 = state_14412;
var statearr_14490_16063 = state_14412__$1;
(statearr_14490_16063[(2)] = inst_14394);

(statearr_14490_16063[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11823__auto__ = null;
var cljs$core$async$state_machine__11823__auto____0 = (function (){
var statearr_14491 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_14491[(0)] = cljs$core$async$state_machine__11823__auto__);

(statearr_14491[(1)] = (1));

return statearr_14491;
});
var cljs$core$async$state_machine__11823__auto____1 = (function (state_14412){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_14412);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e14492){var ex__11826__auto__ = e14492;
var statearr_14493_16064 = state_14412;
(statearr_14493_16064[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_14412[(4)]))){
var statearr_14494_16067 = state_14412;
(statearr_14494_16067[(1)] = cljs.core.first((state_14412[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16068 = state_14412;
state_14412 = G__16068;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$state_machine__11823__auto__ = function(state_14412){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11823__auto____1.call(this,state_14412);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11823__auto____0;
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11823__auto____1;
return cljs$core$async$state_machine__11823__auto__;
})()
})();
var state__12572__auto__ = (function (){var statearr_14498 = f__12571__auto__();
(statearr_14498[(6)] = c__12570__auto___16036);

return statearr_14498;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
}));

}

return out;
}));

(cljs.core.async.map.cljs$lang$maxFixedArity = 3);

/**
 * Takes a collection of source channels and returns a channel which
 *   contains all values taken from them. The returned channel will be
 *   unbuffered by default, or a buf-or-n can be supplied. The channel
 *   will close after all the source channels have closed.
 */
cljs.core.async.merge = (function cljs$core$async$merge(var_args){
var G__14501 = arguments.length;
switch (G__14501) {
case 1:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1 = (function (chs){
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2(chs,null);
}));

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2 = (function (chs,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__12570__auto___16077 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = (function (state_14557){
var state_val_14558 = (state_14557[(1)]);
if((state_val_14558 === (7))){
var inst_14525 = (state_14557[(7)]);
var inst_14524 = (state_14557[(8)]);
var inst_14524__$1 = (state_14557[(2)]);
var inst_14525__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_14524__$1,(0),null);
var inst_14526 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_14524__$1,(1),null);
var inst_14527 = (inst_14525__$1 == null);
var state_14557__$1 = (function (){var statearr_14564 = state_14557;
(statearr_14564[(7)] = inst_14525__$1);

(statearr_14564[(8)] = inst_14524__$1);

(statearr_14564[(9)] = inst_14526);

return statearr_14564;
})();
if(cljs.core.truth_(inst_14527)){
var statearr_14565_16078 = state_14557__$1;
(statearr_14565_16078[(1)] = (8));

} else {
var statearr_14566_16079 = state_14557__$1;
(statearr_14566_16079[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14558 === (1))){
var inst_14507 = cljs.core.vec(chs);
var inst_14508 = inst_14507;
var state_14557__$1 = (function (){var statearr_14567 = state_14557;
(statearr_14567[(10)] = inst_14508);

return statearr_14567;
})();
var statearr_14568_16084 = state_14557__$1;
(statearr_14568_16084[(2)] = null);

(statearr_14568_16084[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14558 === (4))){
var inst_14508 = (state_14557[(10)]);
var state_14557__$1 = state_14557;
return cljs.core.async.ioc_alts_BANG_(state_14557__$1,(7),inst_14508);
} else {
if((state_val_14558 === (6))){
var inst_14547 = (state_14557[(2)]);
var state_14557__$1 = state_14557;
var statearr_14576_16085 = state_14557__$1;
(statearr_14576_16085[(2)] = inst_14547);

(statearr_14576_16085[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14558 === (3))){
var inst_14549 = (state_14557[(2)]);
var state_14557__$1 = state_14557;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14557__$1,inst_14549);
} else {
if((state_val_14558 === (2))){
var inst_14508 = (state_14557[(10)]);
var inst_14510 = cljs.core.count(inst_14508);
var inst_14511 = (inst_14510 > (0));
var state_14557__$1 = state_14557;
if(cljs.core.truth_(inst_14511)){
var statearr_14581_16086 = state_14557__$1;
(statearr_14581_16086[(1)] = (4));

} else {
var statearr_14582_16087 = state_14557__$1;
(statearr_14582_16087[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14558 === (11))){
var inst_14508 = (state_14557[(10)]);
var inst_14540 = (state_14557[(2)]);
var tmp14580 = inst_14508;
var inst_14508__$1 = tmp14580;
var state_14557__$1 = (function (){var statearr_14583 = state_14557;
(statearr_14583[(11)] = inst_14540);

(statearr_14583[(10)] = inst_14508__$1);

return statearr_14583;
})();
var statearr_14584_16095 = state_14557__$1;
(statearr_14584_16095[(2)] = null);

(statearr_14584_16095[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14558 === (9))){
var inst_14525 = (state_14557[(7)]);
var state_14557__$1 = state_14557;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14557__$1,(11),out,inst_14525);
} else {
if((state_val_14558 === (5))){
var inst_14545 = cljs.core.async.close_BANG_(out);
var state_14557__$1 = state_14557;
var statearr_14588_16096 = state_14557__$1;
(statearr_14588_16096[(2)] = inst_14545);

(statearr_14588_16096[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14558 === (10))){
var inst_14543 = (state_14557[(2)]);
var state_14557__$1 = state_14557;
var statearr_14589_16103 = state_14557__$1;
(statearr_14589_16103[(2)] = inst_14543);

(statearr_14589_16103[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14558 === (8))){
var inst_14525 = (state_14557[(7)]);
var inst_14508 = (state_14557[(10)]);
var inst_14524 = (state_14557[(8)]);
var inst_14526 = (state_14557[(9)]);
var inst_14535 = (function (){var cs = inst_14508;
var vec__14516 = inst_14524;
var v = inst_14525;
var c = inst_14526;
return (function (p1__14499_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__14499_SHARP_);
});
})();
var inst_14536 = cljs.core.filterv(inst_14535,inst_14508);
var inst_14508__$1 = inst_14536;
var state_14557__$1 = (function (){var statearr_14590 = state_14557;
(statearr_14590[(10)] = inst_14508__$1);

return statearr_14590;
})();
var statearr_14591_16105 = state_14557__$1;
(statearr_14591_16105[(2)] = null);

(statearr_14591_16105[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11823__auto__ = null;
var cljs$core$async$state_machine__11823__auto____0 = (function (){
var statearr_14592 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_14592[(0)] = cljs$core$async$state_machine__11823__auto__);

(statearr_14592[(1)] = (1));

return statearr_14592;
});
var cljs$core$async$state_machine__11823__auto____1 = (function (state_14557){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_14557);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e14594){var ex__11826__auto__ = e14594;
var statearr_14595_16111 = state_14557;
(statearr_14595_16111[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_14557[(4)]))){
var statearr_14596_16112 = state_14557;
(statearr_14596_16112[(1)] = cljs.core.first((state_14557[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16113 = state_14557;
state_14557 = G__16113;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$state_machine__11823__auto__ = function(state_14557){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11823__auto____1.call(this,state_14557);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11823__auto____0;
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11823__auto____1;
return cljs$core$async$state_machine__11823__auto__;
})()
})();
var state__12572__auto__ = (function (){var statearr_14604 = f__12571__auto__();
(statearr_14604[(6)] = c__12570__auto___16077);

return statearr_14604;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
}));


return out;
}));

(cljs.core.async.merge.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel containing the single (collection) result of the
 *   items taken from the channel conjoined to the supplied
 *   collection. ch must close before into produces a result.
 */
cljs.core.async.into = (function cljs$core$async$into(coll,ch){
return cljs.core.async.reduce(cljs.core.conj,coll,ch);
});
/**
 * Returns a channel that will return, at most, n items from ch. After n items
 * have been returned, or ch has been closed, the return chanel will close.
 * 
 *   The output channel is unbuffered by default, unless buf-or-n is given.
 */
cljs.core.async.take = (function cljs$core$async$take(var_args){
var G__14606 = arguments.length;
switch (G__14606) {
case 2:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__12570__auto___16127 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = (function (state_14635){
var state_val_14636 = (state_14635[(1)]);
if((state_val_14636 === (7))){
var inst_14613 = (state_14635[(7)]);
var inst_14613__$1 = (state_14635[(2)]);
var inst_14614 = (inst_14613__$1 == null);
var inst_14615 = cljs.core.not(inst_14614);
var state_14635__$1 = (function (){var statearr_14637 = state_14635;
(statearr_14637[(7)] = inst_14613__$1);

return statearr_14637;
})();
if(inst_14615){
var statearr_14638_16132 = state_14635__$1;
(statearr_14638_16132[(1)] = (8));

} else {
var statearr_14639_16133 = state_14635__$1;
(statearr_14639_16133[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14636 === (1))){
var inst_14608 = (0);
var state_14635__$1 = (function (){var statearr_14640 = state_14635;
(statearr_14640[(8)] = inst_14608);

return statearr_14640;
})();
var statearr_14643_16134 = state_14635__$1;
(statearr_14643_16134[(2)] = null);

(statearr_14643_16134[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14636 === (4))){
var state_14635__$1 = state_14635;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14635__$1,(7),ch);
} else {
if((state_val_14636 === (6))){
var inst_14627 = (state_14635[(2)]);
var state_14635__$1 = state_14635;
var statearr_14644_16136 = state_14635__$1;
(statearr_14644_16136[(2)] = inst_14627);

(statearr_14644_16136[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14636 === (3))){
var inst_14629 = (state_14635[(2)]);
var inst_14630 = cljs.core.async.close_BANG_(out);
var state_14635__$1 = (function (){var statearr_14648 = state_14635;
(statearr_14648[(9)] = inst_14629);

return statearr_14648;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_14635__$1,inst_14630);
} else {
if((state_val_14636 === (2))){
var inst_14608 = (state_14635[(8)]);
var inst_14610 = (inst_14608 < n);
var state_14635__$1 = state_14635;
if(cljs.core.truth_(inst_14610)){
var statearr_14650_16145 = state_14635__$1;
(statearr_14650_16145[(1)] = (4));

} else {
var statearr_14651_16146 = state_14635__$1;
(statearr_14651_16146[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14636 === (11))){
var inst_14608 = (state_14635[(8)]);
var inst_14618 = (state_14635[(2)]);
var inst_14620 = (inst_14608 + (1));
var inst_14608__$1 = inst_14620;
var state_14635__$1 = (function (){var statearr_14652 = state_14635;
(statearr_14652[(10)] = inst_14618);

(statearr_14652[(8)] = inst_14608__$1);

return statearr_14652;
})();
var statearr_14655_16147 = state_14635__$1;
(statearr_14655_16147[(2)] = null);

(statearr_14655_16147[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14636 === (9))){
var state_14635__$1 = state_14635;
var statearr_14657_16148 = state_14635__$1;
(statearr_14657_16148[(2)] = null);

(statearr_14657_16148[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14636 === (5))){
var state_14635__$1 = state_14635;
var statearr_14658_16149 = state_14635__$1;
(statearr_14658_16149[(2)] = null);

(statearr_14658_16149[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14636 === (10))){
var inst_14624 = (state_14635[(2)]);
var state_14635__$1 = state_14635;
var statearr_14659_16150 = state_14635__$1;
(statearr_14659_16150[(2)] = inst_14624);

(statearr_14659_16150[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14636 === (8))){
var inst_14613 = (state_14635[(7)]);
var state_14635__$1 = state_14635;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14635__$1,(11),out,inst_14613);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11823__auto__ = null;
var cljs$core$async$state_machine__11823__auto____0 = (function (){
var statearr_14664 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_14664[(0)] = cljs$core$async$state_machine__11823__auto__);

(statearr_14664[(1)] = (1));

return statearr_14664;
});
var cljs$core$async$state_machine__11823__auto____1 = (function (state_14635){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_14635);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e14665){var ex__11826__auto__ = e14665;
var statearr_14666_16152 = state_14635;
(statearr_14666_16152[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_14635[(4)]))){
var statearr_14668_16153 = state_14635;
(statearr_14668_16153[(1)] = cljs.core.first((state_14635[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16154 = state_14635;
state_14635 = G__16154;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$state_machine__11823__auto__ = function(state_14635){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11823__auto____1.call(this,state_14635);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11823__auto____0;
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11823__auto____1;
return cljs$core$async$state_machine__11823__auto__;
})()
})();
var state__12572__auto__ = (function (){var statearr_14669 = f__12571__auto__();
(statearr_14669[(6)] = c__12570__auto___16127);

return statearr_14669;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
}));


return out;
}));

(cljs.core.async.take.cljs$lang$maxFixedArity = 3);


/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14681 = (function (f,ch,meta14677,_,fn1,meta14682){
this.f = f;
this.ch = ch;
this.meta14677 = meta14677;
this._ = _;
this.fn1 = fn1;
this.meta14682 = meta14682;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14681.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14683,meta14682__$1){
var self__ = this;
var _14683__$1 = this;
return (new cljs.core.async.t_cljs$core$async14681(self__.f,self__.ch,self__.meta14677,self__._,self__.fn1,meta14682__$1));
}));

(cljs.core.async.t_cljs$core$async14681.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14683){
var self__ = this;
var _14683__$1 = this;
return self__.meta14682;
}));

(cljs.core.async.t_cljs$core$async14681.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14681.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async14681.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async14681.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__14671_SHARP_){
var G__14689 = (((p1__14671_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__14671_SHARP_) : self__.f.call(null,p1__14671_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__14689) : f1.call(null,G__14689));
});
}));

(cljs.core.async.t_cljs$core$async14681.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta14677","meta14677",-516620491,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async14676","cljs.core.async/t_cljs$core$async14676",-37417381,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta14682","meta14682",1402705711,null)], null);
}));

(cljs.core.async.t_cljs$core$async14681.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14681.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14681");

(cljs.core.async.t_cljs$core$async14681.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async14681");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14681.
 */
cljs.core.async.__GT_t_cljs$core$async14681 = (function cljs$core$async$__GT_t_cljs$core$async14681(f,ch,meta14677,_,fn1,meta14682){
return (new cljs.core.async.t_cljs$core$async14681(f,ch,meta14677,_,fn1,meta14682));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14676 = (function (f,ch,meta14677){
this.f = f;
this.ch = ch;
this.meta14677 = meta14677;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14676.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14678,meta14677__$1){
var self__ = this;
var _14678__$1 = this;
return (new cljs.core.async.t_cljs$core$async14676(self__.f,self__.ch,meta14677__$1));
}));

(cljs.core.async.t_cljs$core$async14676.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14678){
var self__ = this;
var _14678__$1 = this;
return self__.meta14677;
}));

(cljs.core.async.t_cljs$core$async14676.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14676.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async14676.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async14676.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14676.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async14681(self__.f,self__.ch,self__.meta14677,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5000__auto__ = ret;
if(cljs.core.truth_(and__5000__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5000__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__14691 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__14691) : self__.f.call(null,G__14691));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async14676.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14676.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async14676.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta14677","meta14677",-516620491,null)], null);
}));

(cljs.core.async.t_cljs$core$async14676.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14676.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14676");

(cljs.core.async.t_cljs$core$async14676.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async14676");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14676.
 */
cljs.core.async.__GT_t_cljs$core$async14676 = (function cljs$core$async$__GT_t_cljs$core$async14676(f,ch,meta14677){
return (new cljs.core.async.t_cljs$core$async14676(f,ch,meta14677));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async14676(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14695 = (function (f,ch,meta14696){
this.f = f;
this.ch = ch;
this.meta14696 = meta14696;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14695.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14697,meta14696__$1){
var self__ = this;
var _14697__$1 = this;
return (new cljs.core.async.t_cljs$core$async14695(self__.f,self__.ch,meta14696__$1));
}));

(cljs.core.async.t_cljs$core$async14695.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14697){
var self__ = this;
var _14697__$1 = this;
return self__.meta14696;
}));

(cljs.core.async.t_cljs$core$async14695.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14695.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async14695.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14695.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async14695.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14695.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null,val)),fn1);
}));

(cljs.core.async.t_cljs$core$async14695.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta14696","meta14696",-359282558,null)], null);
}));

(cljs.core.async.t_cljs$core$async14695.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14695.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14695");

(cljs.core.async.t_cljs$core$async14695.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async14695");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14695.
 */
cljs.core.async.__GT_t_cljs$core$async14695 = (function cljs$core$async$__GT_t_cljs$core$async14695(f,ch,meta14696){
return (new cljs.core.async.t_cljs$core$async14695(f,ch,meta14696));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async14695(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14712 = (function (p,ch,meta14713){
this.p = p;
this.ch = ch;
this.meta14713 = meta14713;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14712.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14714,meta14713__$1){
var self__ = this;
var _14714__$1 = this;
return (new cljs.core.async.t_cljs$core$async14712(self__.p,self__.ch,meta14713__$1));
}));

(cljs.core.async.t_cljs$core$async14712.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14714){
var self__ = this;
var _14714__$1 = this;
return self__.meta14713;
}));

(cljs.core.async.t_cljs$core$async14712.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14712.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async14712.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async14712.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14712.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async14712.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14712.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null,val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async14712.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta14713","meta14713",1535644533,null)], null);
}));

(cljs.core.async.t_cljs$core$async14712.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14712.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14712");

(cljs.core.async.t_cljs$core$async14712.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async14712");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14712.
 */
cljs.core.async.__GT_t_cljs$core$async14712 = (function cljs$core$async$__GT_t_cljs$core$async14712(p,ch,meta14713){
return (new cljs.core.async.t_cljs$core$async14712(p,ch,meta14713));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async14712(p,ch,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_GT_ = (function cljs$core$async$remove_GT_(p,ch){
return cljs.core.async.filter_GT_(cljs.core.complement(p),ch);
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_LT_ = (function cljs$core$async$filter_LT_(var_args){
var G__14721 = arguments.length;
switch (G__14721) {
case 2:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__12570__auto___16167 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = (function (state_14745){
var state_val_14746 = (state_14745[(1)]);
if((state_val_14746 === (7))){
var inst_14740 = (state_14745[(2)]);
var state_14745__$1 = state_14745;
var statearr_14754_16168 = state_14745__$1;
(statearr_14754_16168[(2)] = inst_14740);

(statearr_14754_16168[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14746 === (1))){
var state_14745__$1 = state_14745;
var statearr_14755_16169 = state_14745__$1;
(statearr_14755_16169[(2)] = null);

(statearr_14755_16169[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14746 === (4))){
var inst_14726 = (state_14745[(7)]);
var inst_14726__$1 = (state_14745[(2)]);
var inst_14727 = (inst_14726__$1 == null);
var state_14745__$1 = (function (){var statearr_14756 = state_14745;
(statearr_14756[(7)] = inst_14726__$1);

return statearr_14756;
})();
if(cljs.core.truth_(inst_14727)){
var statearr_14757_16174 = state_14745__$1;
(statearr_14757_16174[(1)] = (5));

} else {
var statearr_14758_16175 = state_14745__$1;
(statearr_14758_16175[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14746 === (6))){
var inst_14726 = (state_14745[(7)]);
var inst_14731 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_14726) : p.call(null,inst_14726));
var state_14745__$1 = state_14745;
if(cljs.core.truth_(inst_14731)){
var statearr_14759_16182 = state_14745__$1;
(statearr_14759_16182[(1)] = (8));

} else {
var statearr_14760_16183 = state_14745__$1;
(statearr_14760_16183[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14746 === (3))){
var inst_14742 = (state_14745[(2)]);
var state_14745__$1 = state_14745;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14745__$1,inst_14742);
} else {
if((state_val_14746 === (2))){
var state_14745__$1 = state_14745;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14745__$1,(4),ch);
} else {
if((state_val_14746 === (11))){
var inst_14734 = (state_14745[(2)]);
var state_14745__$1 = state_14745;
var statearr_14761_16184 = state_14745__$1;
(statearr_14761_16184[(2)] = inst_14734);

(statearr_14761_16184[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14746 === (9))){
var state_14745__$1 = state_14745;
var statearr_14762_16189 = state_14745__$1;
(statearr_14762_16189[(2)] = null);

(statearr_14762_16189[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14746 === (5))){
var inst_14729 = cljs.core.async.close_BANG_(out);
var state_14745__$1 = state_14745;
var statearr_14763_16190 = state_14745__$1;
(statearr_14763_16190[(2)] = inst_14729);

(statearr_14763_16190[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14746 === (10))){
var inst_14737 = (state_14745[(2)]);
var state_14745__$1 = (function (){var statearr_14764 = state_14745;
(statearr_14764[(8)] = inst_14737);

return statearr_14764;
})();
var statearr_14765_16191 = state_14745__$1;
(statearr_14765_16191[(2)] = null);

(statearr_14765_16191[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14746 === (8))){
var inst_14726 = (state_14745[(7)]);
var state_14745__$1 = state_14745;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14745__$1,(11),out,inst_14726);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11823__auto__ = null;
var cljs$core$async$state_machine__11823__auto____0 = (function (){
var statearr_14766 = [null,null,null,null,null,null,null,null,null];
(statearr_14766[(0)] = cljs$core$async$state_machine__11823__auto__);

(statearr_14766[(1)] = (1));

return statearr_14766;
});
var cljs$core$async$state_machine__11823__auto____1 = (function (state_14745){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_14745);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e14767){var ex__11826__auto__ = e14767;
var statearr_14768_16196 = state_14745;
(statearr_14768_16196[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_14745[(4)]))){
var statearr_14770_16197 = state_14745;
(statearr_14770_16197[(1)] = cljs.core.first((state_14745[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16198 = state_14745;
state_14745 = G__16198;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$state_machine__11823__auto__ = function(state_14745){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11823__auto____1.call(this,state_14745);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11823__auto____0;
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11823__auto____1;
return cljs$core$async$state_machine__11823__auto__;
})()
})();
var state__12572__auto__ = (function (){var statearr_14771 = f__12571__auto__();
(statearr_14771[(6)] = c__12570__auto___16167);

return statearr_14771;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__14774 = arguments.length;
switch (G__14774) {
case 2:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(cljs.core.complement(p),ch,buf_or_n);
}));

(cljs.core.async.remove_LT_.cljs$lang$maxFixedArity = 3);

cljs.core.async.mapcat_STAR_ = (function cljs$core$async$mapcat_STAR_(f,in$,out){
var c__12570__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = (function (state_14845){
var state_val_14846 = (state_14845[(1)]);
if((state_val_14846 === (7))){
var inst_14841 = (state_14845[(2)]);
var state_14845__$1 = state_14845;
var statearr_14850_16207 = state_14845__$1;
(statearr_14850_16207[(2)] = inst_14841);

(statearr_14850_16207[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14846 === (20))){
var inst_14810 = (state_14845[(7)]);
var inst_14822 = (state_14845[(2)]);
var inst_14823 = cljs.core.next(inst_14810);
var inst_14796 = inst_14823;
var inst_14797 = null;
var inst_14798 = (0);
var inst_14799 = (0);
var state_14845__$1 = (function (){var statearr_14851 = state_14845;
(statearr_14851[(8)] = inst_14797);

(statearr_14851[(9)] = inst_14796);

(statearr_14851[(10)] = inst_14799);

(statearr_14851[(11)] = inst_14822);

(statearr_14851[(12)] = inst_14798);

return statearr_14851;
})();
var statearr_14852_16215 = state_14845__$1;
(statearr_14852_16215[(2)] = null);

(statearr_14852_16215[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14846 === (1))){
var state_14845__$1 = state_14845;
var statearr_14853_16216 = state_14845__$1;
(statearr_14853_16216[(2)] = null);

(statearr_14853_16216[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14846 === (4))){
var inst_14785 = (state_14845[(13)]);
var inst_14785__$1 = (state_14845[(2)]);
var inst_14786 = (inst_14785__$1 == null);
var state_14845__$1 = (function (){var statearr_14854 = state_14845;
(statearr_14854[(13)] = inst_14785__$1);

return statearr_14854;
})();
if(cljs.core.truth_(inst_14786)){
var statearr_14855_16217 = state_14845__$1;
(statearr_14855_16217[(1)] = (5));

} else {
var statearr_14856_16221 = state_14845__$1;
(statearr_14856_16221[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14846 === (15))){
var state_14845__$1 = state_14845;
var statearr_14860_16225 = state_14845__$1;
(statearr_14860_16225[(2)] = null);

(statearr_14860_16225[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14846 === (21))){
var state_14845__$1 = state_14845;
var statearr_14861_16230 = state_14845__$1;
(statearr_14861_16230[(2)] = null);

(statearr_14861_16230[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14846 === (13))){
var inst_14797 = (state_14845[(8)]);
var inst_14796 = (state_14845[(9)]);
var inst_14799 = (state_14845[(10)]);
var inst_14798 = (state_14845[(12)]);
var inst_14806 = (state_14845[(2)]);
var inst_14807 = (inst_14799 + (1));
var tmp14857 = inst_14797;
var tmp14858 = inst_14796;
var tmp14859 = inst_14798;
var inst_14796__$1 = tmp14858;
var inst_14797__$1 = tmp14857;
var inst_14798__$1 = tmp14859;
var inst_14799__$1 = inst_14807;
var state_14845__$1 = (function (){var statearr_14862 = state_14845;
(statearr_14862[(8)] = inst_14797__$1);

(statearr_14862[(9)] = inst_14796__$1);

(statearr_14862[(10)] = inst_14799__$1);

(statearr_14862[(14)] = inst_14806);

(statearr_14862[(12)] = inst_14798__$1);

return statearr_14862;
})();
var statearr_14863_16234 = state_14845__$1;
(statearr_14863_16234[(2)] = null);

(statearr_14863_16234[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14846 === (22))){
var state_14845__$1 = state_14845;
var statearr_14864_16238 = state_14845__$1;
(statearr_14864_16238[(2)] = null);

(statearr_14864_16238[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14846 === (6))){
var inst_14785 = (state_14845[(13)]);
var inst_14794 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_14785) : f.call(null,inst_14785));
var inst_14795 = cljs.core.seq(inst_14794);
var inst_14796 = inst_14795;
var inst_14797 = null;
var inst_14798 = (0);
var inst_14799 = (0);
var state_14845__$1 = (function (){var statearr_14865 = state_14845;
(statearr_14865[(8)] = inst_14797);

(statearr_14865[(9)] = inst_14796);

(statearr_14865[(10)] = inst_14799);

(statearr_14865[(12)] = inst_14798);

return statearr_14865;
})();
var statearr_14866_16246 = state_14845__$1;
(statearr_14866_16246[(2)] = null);

(statearr_14866_16246[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14846 === (17))){
var inst_14810 = (state_14845[(7)]);
var inst_14815 = cljs.core.chunk_first(inst_14810);
var inst_14816 = cljs.core.chunk_rest(inst_14810);
var inst_14817 = cljs.core.count(inst_14815);
var inst_14796 = inst_14816;
var inst_14797 = inst_14815;
var inst_14798 = inst_14817;
var inst_14799 = (0);
var state_14845__$1 = (function (){var statearr_14867 = state_14845;
(statearr_14867[(8)] = inst_14797);

(statearr_14867[(9)] = inst_14796);

(statearr_14867[(10)] = inst_14799);

(statearr_14867[(12)] = inst_14798);

return statearr_14867;
})();
var statearr_14868_16247 = state_14845__$1;
(statearr_14868_16247[(2)] = null);

(statearr_14868_16247[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14846 === (3))){
var inst_14843 = (state_14845[(2)]);
var state_14845__$1 = state_14845;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14845__$1,inst_14843);
} else {
if((state_val_14846 === (12))){
var inst_14831 = (state_14845[(2)]);
var state_14845__$1 = state_14845;
var statearr_14869_16248 = state_14845__$1;
(statearr_14869_16248[(2)] = inst_14831);

(statearr_14869_16248[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14846 === (2))){
var state_14845__$1 = state_14845;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14845__$1,(4),in$);
} else {
if((state_val_14846 === (23))){
var inst_14839 = (state_14845[(2)]);
var state_14845__$1 = state_14845;
var statearr_14870_16249 = state_14845__$1;
(statearr_14870_16249[(2)] = inst_14839);

(statearr_14870_16249[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14846 === (19))){
var inst_14826 = (state_14845[(2)]);
var state_14845__$1 = state_14845;
var statearr_14873_16250 = state_14845__$1;
(statearr_14873_16250[(2)] = inst_14826);

(statearr_14873_16250[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14846 === (11))){
var inst_14796 = (state_14845[(9)]);
var inst_14810 = (state_14845[(7)]);
var inst_14810__$1 = cljs.core.seq(inst_14796);
var state_14845__$1 = (function (){var statearr_14874 = state_14845;
(statearr_14874[(7)] = inst_14810__$1);

return statearr_14874;
})();
if(inst_14810__$1){
var statearr_14875_16251 = state_14845__$1;
(statearr_14875_16251[(1)] = (14));

} else {
var statearr_14876_16252 = state_14845__$1;
(statearr_14876_16252[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14846 === (9))){
var inst_14833 = (state_14845[(2)]);
var inst_14834 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_14845__$1 = (function (){var statearr_14877 = state_14845;
(statearr_14877[(15)] = inst_14833);

return statearr_14877;
})();
if(cljs.core.truth_(inst_14834)){
var statearr_14881_16253 = state_14845__$1;
(statearr_14881_16253[(1)] = (21));

} else {
var statearr_14882_16254 = state_14845__$1;
(statearr_14882_16254[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14846 === (5))){
var inst_14788 = cljs.core.async.close_BANG_(out);
var state_14845__$1 = state_14845;
var statearr_14883_16255 = state_14845__$1;
(statearr_14883_16255[(2)] = inst_14788);

(statearr_14883_16255[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14846 === (14))){
var inst_14810 = (state_14845[(7)]);
var inst_14812 = cljs.core.chunked_seq_QMARK_(inst_14810);
var state_14845__$1 = state_14845;
if(inst_14812){
var statearr_14884_16256 = state_14845__$1;
(statearr_14884_16256[(1)] = (17));

} else {
var statearr_14885_16257 = state_14845__$1;
(statearr_14885_16257[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14846 === (16))){
var inst_14829 = (state_14845[(2)]);
var state_14845__$1 = state_14845;
var statearr_14886_16258 = state_14845__$1;
(statearr_14886_16258[(2)] = inst_14829);

(statearr_14886_16258[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14846 === (10))){
var inst_14797 = (state_14845[(8)]);
var inst_14799 = (state_14845[(10)]);
var inst_14804 = cljs.core._nth(inst_14797,inst_14799);
var state_14845__$1 = state_14845;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14845__$1,(13),out,inst_14804);
} else {
if((state_val_14846 === (18))){
var inst_14810 = (state_14845[(7)]);
var inst_14820 = cljs.core.first(inst_14810);
var state_14845__$1 = state_14845;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14845__$1,(20),out,inst_14820);
} else {
if((state_val_14846 === (8))){
var inst_14799 = (state_14845[(10)]);
var inst_14798 = (state_14845[(12)]);
var inst_14801 = (inst_14799 < inst_14798);
var inst_14802 = inst_14801;
var state_14845__$1 = state_14845;
if(cljs.core.truth_(inst_14802)){
var statearr_14887_16259 = state_14845__$1;
(statearr_14887_16259[(1)] = (10));

} else {
var statearr_14888_16260 = state_14845__$1;
(statearr_14888_16260[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mapcat_STAR__$_state_machine__11823__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__11823__auto____0 = (function (){
var statearr_14889 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_14889[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__11823__auto__);

(statearr_14889[(1)] = (1));

return statearr_14889;
});
var cljs$core$async$mapcat_STAR__$_state_machine__11823__auto____1 = (function (state_14845){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_14845);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e14890){var ex__11826__auto__ = e14890;
var statearr_14891_16264 = state_14845;
(statearr_14891_16264[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_14845[(4)]))){
var statearr_14892_16265 = state_14845;
(statearr_14892_16265[(1)] = cljs.core.first((state_14845[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16266 = state_14845;
state_14845 = G__16266;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__11823__auto__ = function(state_14845){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__11823__auto____1.call(this,state_14845);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__11823__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__11823__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__11823__auto__;
})()
})();
var state__12572__auto__ = (function (){var statearr_14893 = f__12571__auto__();
(statearr_14893[(6)] = c__12570__auto__);

return statearr_14893;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
}));

return c__12570__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__14895 = arguments.length;
switch (G__14895) {
case 2:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2 = (function (f,in$){
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3(f,in$,null);
}));

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3 = (function (f,in$,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return out;
}));

(cljs.core.async.mapcat_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_GT_ = (function cljs$core$async$mapcat_GT_(var_args){
var G__14897 = arguments.length;
switch (G__14897) {
case 2:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2 = (function (f,out){
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3(f,out,null);
}));

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3 = (function (f,out,buf_or_n){
var in$ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return in$;
}));

(cljs.core.async.mapcat_GT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.unique = (function cljs$core$async$unique(var_args){
var G__14899 = arguments.length;
switch (G__14899) {
case 1:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1 = (function (ch){
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2(ch,null);
}));

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2 = (function (ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__12570__auto___16279 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = (function (state_14926){
var state_val_14927 = (state_14926[(1)]);
if((state_val_14927 === (7))){
var inst_14921 = (state_14926[(2)]);
var state_14926__$1 = state_14926;
var statearr_14928_16281 = state_14926__$1;
(statearr_14928_16281[(2)] = inst_14921);

(statearr_14928_16281[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14927 === (1))){
var inst_14903 = null;
var state_14926__$1 = (function (){var statearr_14929 = state_14926;
(statearr_14929[(7)] = inst_14903);

return statearr_14929;
})();
var statearr_14930_16288 = state_14926__$1;
(statearr_14930_16288[(2)] = null);

(statearr_14930_16288[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14927 === (4))){
var inst_14906 = (state_14926[(8)]);
var inst_14906__$1 = (state_14926[(2)]);
var inst_14907 = (inst_14906__$1 == null);
var inst_14908 = cljs.core.not(inst_14907);
var state_14926__$1 = (function (){var statearr_14931 = state_14926;
(statearr_14931[(8)] = inst_14906__$1);

return statearr_14931;
})();
if(inst_14908){
var statearr_14932_16292 = state_14926__$1;
(statearr_14932_16292[(1)] = (5));

} else {
var statearr_14933_16293 = state_14926__$1;
(statearr_14933_16293[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14927 === (6))){
var state_14926__$1 = state_14926;
var statearr_14934_16298 = state_14926__$1;
(statearr_14934_16298[(2)] = null);

(statearr_14934_16298[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14927 === (3))){
var inst_14923 = (state_14926[(2)]);
var inst_14924 = cljs.core.async.close_BANG_(out);
var state_14926__$1 = (function (){var statearr_14935 = state_14926;
(statearr_14935[(9)] = inst_14923);

return statearr_14935;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_14926__$1,inst_14924);
} else {
if((state_val_14927 === (2))){
var state_14926__$1 = state_14926;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14926__$1,(4),ch);
} else {
if((state_val_14927 === (11))){
var inst_14906 = (state_14926[(8)]);
var inst_14915 = (state_14926[(2)]);
var inst_14903 = inst_14906;
var state_14926__$1 = (function (){var statearr_14936 = state_14926;
(statearr_14936[(7)] = inst_14903);

(statearr_14936[(10)] = inst_14915);

return statearr_14936;
})();
var statearr_14937_16303 = state_14926__$1;
(statearr_14937_16303[(2)] = null);

(statearr_14937_16303[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14927 === (9))){
var inst_14906 = (state_14926[(8)]);
var state_14926__$1 = state_14926;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14926__$1,(11),out,inst_14906);
} else {
if((state_val_14927 === (5))){
var inst_14906 = (state_14926[(8)]);
var inst_14903 = (state_14926[(7)]);
var inst_14910 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_14906,inst_14903);
var state_14926__$1 = state_14926;
if(inst_14910){
var statearr_14939_16306 = state_14926__$1;
(statearr_14939_16306[(1)] = (8));

} else {
var statearr_14940_16307 = state_14926__$1;
(statearr_14940_16307[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14927 === (10))){
var inst_14918 = (state_14926[(2)]);
var state_14926__$1 = state_14926;
var statearr_14941_16308 = state_14926__$1;
(statearr_14941_16308[(2)] = inst_14918);

(statearr_14941_16308[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14927 === (8))){
var inst_14903 = (state_14926[(7)]);
var tmp14938 = inst_14903;
var inst_14903__$1 = tmp14938;
var state_14926__$1 = (function (){var statearr_14942 = state_14926;
(statearr_14942[(7)] = inst_14903__$1);

return statearr_14942;
})();
var statearr_14943_16309 = state_14926__$1;
(statearr_14943_16309[(2)] = null);

(statearr_14943_16309[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11823__auto__ = null;
var cljs$core$async$state_machine__11823__auto____0 = (function (){
var statearr_14944 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_14944[(0)] = cljs$core$async$state_machine__11823__auto__);

(statearr_14944[(1)] = (1));

return statearr_14944;
});
var cljs$core$async$state_machine__11823__auto____1 = (function (state_14926){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_14926);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e14945){var ex__11826__auto__ = e14945;
var statearr_14946_16315 = state_14926;
(statearr_14946_16315[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_14926[(4)]))){
var statearr_14947_16316 = state_14926;
(statearr_14947_16316[(1)] = cljs.core.first((state_14926[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16318 = state_14926;
state_14926 = G__16318;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$state_machine__11823__auto__ = function(state_14926){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11823__auto____1.call(this,state_14926);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11823__auto____0;
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11823__auto____1;
return cljs$core$async$state_machine__11823__auto__;
})()
})();
var state__12572__auto__ = (function (){var statearr_14948 = f__12571__auto__();
(statearr_14948[(6)] = c__12570__auto___16279);

return statearr_14948;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__14950 = arguments.length;
switch (G__14950) {
case 2:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__12570__auto___16326 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = (function (state_14999){
var state_val_15000 = (state_14999[(1)]);
if((state_val_15000 === (7))){
var inst_14995 = (state_14999[(2)]);
var state_14999__$1 = state_14999;
var statearr_15001_16328 = state_14999__$1;
(statearr_15001_16328[(2)] = inst_14995);

(statearr_15001_16328[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15000 === (1))){
var inst_14962 = (new Array(n));
var inst_14963 = inst_14962;
var inst_14964 = (0);
var state_14999__$1 = (function (){var statearr_15002 = state_14999;
(statearr_15002[(7)] = inst_14963);

(statearr_15002[(8)] = inst_14964);

return statearr_15002;
})();
var statearr_15003_16334 = state_14999__$1;
(statearr_15003_16334[(2)] = null);

(statearr_15003_16334[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15000 === (4))){
var inst_14967 = (state_14999[(9)]);
var inst_14967__$1 = (state_14999[(2)]);
var inst_14968 = (inst_14967__$1 == null);
var inst_14969 = cljs.core.not(inst_14968);
var state_14999__$1 = (function (){var statearr_15004 = state_14999;
(statearr_15004[(9)] = inst_14967__$1);

return statearr_15004;
})();
if(inst_14969){
var statearr_15022_16336 = state_14999__$1;
(statearr_15022_16336[(1)] = (5));

} else {
var statearr_15029_16337 = state_14999__$1;
(statearr_15029_16337[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15000 === (15))){
var inst_14989 = (state_14999[(2)]);
var state_14999__$1 = state_14999;
var statearr_15030_16338 = state_14999__$1;
(statearr_15030_16338[(2)] = inst_14989);

(statearr_15030_16338[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15000 === (13))){
var state_14999__$1 = state_14999;
var statearr_15031_16341 = state_14999__$1;
(statearr_15031_16341[(2)] = null);

(statearr_15031_16341[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15000 === (6))){
var inst_14964 = (state_14999[(8)]);
var inst_14985 = (inst_14964 > (0));
var state_14999__$1 = state_14999;
if(cljs.core.truth_(inst_14985)){
var statearr_15032_16344 = state_14999__$1;
(statearr_15032_16344[(1)] = (12));

} else {
var statearr_15033_16345 = state_14999__$1;
(statearr_15033_16345[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15000 === (3))){
var inst_14997 = (state_14999[(2)]);
var state_14999__$1 = state_14999;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14999__$1,inst_14997);
} else {
if((state_val_15000 === (12))){
var inst_14963 = (state_14999[(7)]);
var inst_14987 = cljs.core.vec(inst_14963);
var state_14999__$1 = state_14999;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14999__$1,(15),out,inst_14987);
} else {
if((state_val_15000 === (2))){
var state_14999__$1 = state_14999;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14999__$1,(4),ch);
} else {
if((state_val_15000 === (11))){
var inst_14979 = (state_14999[(2)]);
var inst_14980 = (new Array(n));
var inst_14963 = inst_14980;
var inst_14964 = (0);
var state_14999__$1 = (function (){var statearr_15057 = state_14999;
(statearr_15057[(7)] = inst_14963);

(statearr_15057[(8)] = inst_14964);

(statearr_15057[(10)] = inst_14979);

return statearr_15057;
})();
var statearr_15058_16354 = state_14999__$1;
(statearr_15058_16354[(2)] = null);

(statearr_15058_16354[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15000 === (9))){
var inst_14963 = (state_14999[(7)]);
var inst_14977 = cljs.core.vec(inst_14963);
var state_14999__$1 = state_14999;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14999__$1,(11),out,inst_14977);
} else {
if((state_val_15000 === (5))){
var inst_14963 = (state_14999[(7)]);
var inst_14972 = (state_14999[(11)]);
var inst_14964 = (state_14999[(8)]);
var inst_14967 = (state_14999[(9)]);
var inst_14971 = (inst_14963[inst_14964] = inst_14967);
var inst_14972__$1 = (inst_14964 + (1));
var inst_14973 = (inst_14972__$1 < n);
var state_14999__$1 = (function (){var statearr_15061 = state_14999;
(statearr_15061[(11)] = inst_14972__$1);

(statearr_15061[(12)] = inst_14971);

return statearr_15061;
})();
if(cljs.core.truth_(inst_14973)){
var statearr_15062_16360 = state_14999__$1;
(statearr_15062_16360[(1)] = (8));

} else {
var statearr_15063_16361 = state_14999__$1;
(statearr_15063_16361[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15000 === (14))){
var inst_14992 = (state_14999[(2)]);
var inst_14993 = cljs.core.async.close_BANG_(out);
var state_14999__$1 = (function (){var statearr_15066 = state_14999;
(statearr_15066[(13)] = inst_14992);

return statearr_15066;
})();
var statearr_15067_16362 = state_14999__$1;
(statearr_15067_16362[(2)] = inst_14993);

(statearr_15067_16362[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15000 === (10))){
var inst_14983 = (state_14999[(2)]);
var state_14999__$1 = state_14999;
var statearr_15068_16363 = state_14999__$1;
(statearr_15068_16363[(2)] = inst_14983);

(statearr_15068_16363[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15000 === (8))){
var inst_14963 = (state_14999[(7)]);
var inst_14972 = (state_14999[(11)]);
var tmp15064 = inst_14963;
var inst_14963__$1 = tmp15064;
var inst_14964 = inst_14972;
var state_14999__$1 = (function (){var statearr_15075 = state_14999;
(statearr_15075[(7)] = inst_14963__$1);

(statearr_15075[(8)] = inst_14964);

return statearr_15075;
})();
var statearr_15076_16364 = state_14999__$1;
(statearr_15076_16364[(2)] = null);

(statearr_15076_16364[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11823__auto__ = null;
var cljs$core$async$state_machine__11823__auto____0 = (function (){
var statearr_15081 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_15081[(0)] = cljs$core$async$state_machine__11823__auto__);

(statearr_15081[(1)] = (1));

return statearr_15081;
});
var cljs$core$async$state_machine__11823__auto____1 = (function (state_14999){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_14999);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e15082){var ex__11826__auto__ = e15082;
var statearr_15083_16382 = state_14999;
(statearr_15083_16382[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_14999[(4)]))){
var statearr_15087_16383 = state_14999;
(statearr_15087_16383[(1)] = cljs.core.first((state_14999[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16384 = state_14999;
state_14999 = G__16384;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$state_machine__11823__auto__ = function(state_14999){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11823__auto____1.call(this,state_14999);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11823__auto____0;
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11823__auto____1;
return cljs$core$async$state_machine__11823__auto__;
})()
})();
var state__12572__auto__ = (function (){var statearr_15088 = f__12571__auto__();
(statearr_15088[(6)] = c__12570__auto___16326);

return statearr_15088;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__15093 = arguments.length;
switch (G__15093) {
case 2:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2 = (function (f,ch){
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3(f,ch,null);
}));

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3 = (function (f,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__12570__auto___16402 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__12571__auto__ = (function (){var switch__11822__auto__ = (function (state_15155){
var state_val_15156 = (state_15155[(1)]);
if((state_val_15156 === (7))){
var inst_15143 = (state_15155[(2)]);
var state_15155__$1 = state_15155;
var statearr_15160_16408 = state_15155__$1;
(statearr_15160_16408[(2)] = inst_15143);

(statearr_15160_16408[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15156 === (1))){
var inst_15100 = [];
var inst_15101 = inst_15100;
var inst_15102 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_15155__$1 = (function (){var statearr_15161 = state_15155;
(statearr_15161[(7)] = inst_15102);

(statearr_15161[(8)] = inst_15101);

return statearr_15161;
})();
var statearr_15162_16415 = state_15155__$1;
(statearr_15162_16415[(2)] = null);

(statearr_15162_16415[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15156 === (4))){
var inst_15105 = (state_15155[(9)]);
var inst_15105__$1 = (state_15155[(2)]);
var inst_15106 = (inst_15105__$1 == null);
var inst_15107 = cljs.core.not(inst_15106);
var state_15155__$1 = (function (){var statearr_15163 = state_15155;
(statearr_15163[(9)] = inst_15105__$1);

return statearr_15163;
})();
if(inst_15107){
var statearr_15164_16417 = state_15155__$1;
(statearr_15164_16417[(1)] = (5));

} else {
var statearr_15165_16419 = state_15155__$1;
(statearr_15165_16419[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15156 === (15))){
var inst_15101 = (state_15155[(8)]);
var inst_15135 = cljs.core.vec(inst_15101);
var state_15155__$1 = state_15155;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15155__$1,(18),out,inst_15135);
} else {
if((state_val_15156 === (13))){
var inst_15127 = (state_15155[(2)]);
var state_15155__$1 = state_15155;
var statearr_15169_16428 = state_15155__$1;
(statearr_15169_16428[(2)] = inst_15127);

(statearr_15169_16428[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15156 === (6))){
var inst_15101 = (state_15155[(8)]);
var inst_15129 = inst_15101.length;
var inst_15133 = (inst_15129 > (0));
var state_15155__$1 = state_15155;
if(cljs.core.truth_(inst_15133)){
var statearr_15170_16440 = state_15155__$1;
(statearr_15170_16440[(1)] = (15));

} else {
var statearr_15171_16442 = state_15155__$1;
(statearr_15171_16442[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15156 === (17))){
var inst_15140 = (state_15155[(2)]);
var inst_15141 = cljs.core.async.close_BANG_(out);
var state_15155__$1 = (function (){var statearr_15172 = state_15155;
(statearr_15172[(10)] = inst_15140);

return statearr_15172;
})();
var statearr_15173_16461 = state_15155__$1;
(statearr_15173_16461[(2)] = inst_15141);

(statearr_15173_16461[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15156 === (3))){
var inst_15145 = (state_15155[(2)]);
var state_15155__$1 = state_15155;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15155__$1,inst_15145);
} else {
if((state_val_15156 === (12))){
var inst_15101 = (state_15155[(8)]);
var inst_15120 = cljs.core.vec(inst_15101);
var state_15155__$1 = state_15155;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15155__$1,(14),out,inst_15120);
} else {
if((state_val_15156 === (2))){
var state_15155__$1 = state_15155;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15155__$1,(4),ch);
} else {
if((state_val_15156 === (11))){
var inst_15105 = (state_15155[(9)]);
var inst_15101 = (state_15155[(8)]);
var inst_15109 = (state_15155[(11)]);
var inst_15117 = inst_15101.push(inst_15105);
var tmp15174 = inst_15101;
var inst_15101__$1 = tmp15174;
var inst_15102 = inst_15109;
var state_15155__$1 = (function (){var statearr_15178 = state_15155;
(statearr_15178[(7)] = inst_15102);

(statearr_15178[(12)] = inst_15117);

(statearr_15178[(8)] = inst_15101__$1);

return statearr_15178;
})();
var statearr_15179_16483 = state_15155__$1;
(statearr_15179_16483[(2)] = null);

(statearr_15179_16483[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15156 === (9))){
var inst_15102 = (state_15155[(7)]);
var inst_15113 = cljs.core.keyword_identical_QMARK_(inst_15102,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_15155__$1 = state_15155;
var statearr_15180_16492 = state_15155__$1;
(statearr_15180_16492[(2)] = inst_15113);

(statearr_15180_16492[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15156 === (5))){
var inst_15102 = (state_15155[(7)]);
var inst_15110 = (state_15155[(13)]);
var inst_15105 = (state_15155[(9)]);
var inst_15109 = (state_15155[(11)]);
var inst_15109__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_15105) : f.call(null,inst_15105));
var inst_15110__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_15109__$1,inst_15102);
var state_15155__$1 = (function (){var statearr_15181 = state_15155;
(statearr_15181[(13)] = inst_15110__$1);

(statearr_15181[(11)] = inst_15109__$1);

return statearr_15181;
})();
if(inst_15110__$1){
var statearr_15182_16493 = state_15155__$1;
(statearr_15182_16493[(1)] = (8));

} else {
var statearr_15183_16494 = state_15155__$1;
(statearr_15183_16494[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15156 === (14))){
var inst_15105 = (state_15155[(9)]);
var inst_15109 = (state_15155[(11)]);
var inst_15122 = (state_15155[(2)]);
var inst_15123 = [];
var inst_15124 = inst_15123.push(inst_15105);
var inst_15101 = inst_15123;
var inst_15102 = inst_15109;
var state_15155__$1 = (function (){var statearr_15184 = state_15155;
(statearr_15184[(14)] = inst_15122);

(statearr_15184[(7)] = inst_15102);

(statearr_15184[(15)] = inst_15124);

(statearr_15184[(8)] = inst_15101);

return statearr_15184;
})();
var statearr_15185_16495 = state_15155__$1;
(statearr_15185_16495[(2)] = null);

(statearr_15185_16495[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15156 === (16))){
var state_15155__$1 = state_15155;
var statearr_15186_16496 = state_15155__$1;
(statearr_15186_16496[(2)] = null);

(statearr_15186_16496[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15156 === (10))){
var inst_15115 = (state_15155[(2)]);
var state_15155__$1 = state_15155;
if(cljs.core.truth_(inst_15115)){
var statearr_15187_16501 = state_15155__$1;
(statearr_15187_16501[(1)] = (11));

} else {
var statearr_15188_16502 = state_15155__$1;
(statearr_15188_16502[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15156 === (18))){
var inst_15137 = (state_15155[(2)]);
var state_15155__$1 = state_15155;
var statearr_15189_16504 = state_15155__$1;
(statearr_15189_16504[(2)] = inst_15137);

(statearr_15189_16504[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15156 === (8))){
var inst_15110 = (state_15155[(13)]);
var state_15155__$1 = state_15155;
var statearr_15190_16505 = state_15155__$1;
(statearr_15190_16505[(2)] = inst_15110);

(statearr_15190_16505[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__11823__auto__ = null;
var cljs$core$async$state_machine__11823__auto____0 = (function (){
var statearr_15192 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_15192[(0)] = cljs$core$async$state_machine__11823__auto__);

(statearr_15192[(1)] = (1));

return statearr_15192;
});
var cljs$core$async$state_machine__11823__auto____1 = (function (state_15155){
while(true){
var ret_value__11824__auto__ = (function (){try{while(true){
var result__11825__auto__ = switch__11822__auto__(state_15155);
if(cljs.core.keyword_identical_QMARK_(result__11825__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11825__auto__;
}
break;
}
}catch (e15193){var ex__11826__auto__ = e15193;
var statearr_15195_16508 = state_15155;
(statearr_15195_16508[(2)] = ex__11826__auto__);


if(cljs.core.seq((state_15155[(4)]))){
var statearr_15196_16509 = state_15155;
(statearr_15196_16509[(1)] = cljs.core.first((state_15155[(4)])));

} else {
throw ex__11826__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11824__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16510 = state_15155;
state_15155 = G__16510;
continue;
} else {
return ret_value__11824__auto__;
}
break;
}
});
cljs$core$async$state_machine__11823__auto__ = function(state_15155){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__11823__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__11823__auto____1.call(this,state_15155);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__11823__auto____0;
cljs$core$async$state_machine__11823__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__11823__auto____1;
return cljs$core$async$state_machine__11823__auto__;
})()
})();
var state__12572__auto__ = (function (){var statearr_15197 = f__12571__auto__();
(statearr_15197[(6)] = c__12570__auto___16402);

return statearr_15197;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__12572__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map
