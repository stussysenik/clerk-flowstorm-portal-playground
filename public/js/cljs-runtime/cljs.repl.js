goog.provide('cljs.repl');
cljs.repl.print_doc = (function cljs$repl$print_doc(p__16424){
var map__16427 = p__16424;
var map__16427__$1 = cljs.core.__destructure_map(map__16427);
var m = map__16427__$1;
var n = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16427__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var nm = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16427__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["-------------------------"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return [(function (){var temp__5804__auto__ = new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(temp__5804__auto__)){
var ns = temp__5804__auto__;
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns),"/"].join('');
} else {
return null;
}
})(),cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('');
}
})()], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Protocol"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m))){
var seq__16429_16812 = cljs.core.seq(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m));
var chunk__16430_16813 = null;
var count__16431_16814 = (0);
var i__16432_16815 = (0);
while(true){
if((i__16432_16815 < count__16431_16814)){
var f_16816 = chunk__16430_16813.cljs$core$IIndexed$_nth$arity$2(null,i__16432_16815);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_16816], 0));


var G__16817 = seq__16429_16812;
var G__16818 = chunk__16430_16813;
var G__16819 = count__16431_16814;
var G__16820 = (i__16432_16815 + (1));
seq__16429_16812 = G__16817;
chunk__16430_16813 = G__16818;
count__16431_16814 = G__16819;
i__16432_16815 = G__16820;
continue;
} else {
var temp__5804__auto___16821 = cljs.core.seq(seq__16429_16812);
if(temp__5804__auto___16821){
var seq__16429_16822__$1 = temp__5804__auto___16821;
if(cljs.core.chunked_seq_QMARK_(seq__16429_16822__$1)){
var c__5525__auto___16823 = cljs.core.chunk_first(seq__16429_16822__$1);
var G__16824 = cljs.core.chunk_rest(seq__16429_16822__$1);
var G__16825 = c__5525__auto___16823;
var G__16826 = cljs.core.count(c__5525__auto___16823);
var G__16827 = (0);
seq__16429_16812 = G__16824;
chunk__16430_16813 = G__16825;
count__16431_16814 = G__16826;
i__16432_16815 = G__16827;
continue;
} else {
var f_16828 = cljs.core.first(seq__16429_16822__$1);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_16828], 0));


var G__16829 = cljs.core.next(seq__16429_16822__$1);
var G__16830 = null;
var G__16831 = (0);
var G__16832 = (0);
seq__16429_16812 = G__16829;
chunk__16430_16813 = G__16830;
count__16431_16814 = G__16831;
i__16432_16815 = G__16832;
continue;
}
} else {
}
}
break;
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m))){
var arglists_16833 = new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m);
}
})())){
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([arglists_16833], 0));
} else {
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"quote","quote",1377916282,null),cljs.core.first(arglists_16833)))?cljs.core.second(arglists_16833):arglists_16833)], 0));
}
} else {
}
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"special-form","special-form",-1326536374).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Special Form"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.contains_QMARK_(m,new cljs.core.Keyword(null,"url","url",276297046))){
if(cljs.core.truth_(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))){
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
} else {
return null;
}
} else {
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/special_forms#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Macro"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["REPL Special Function"], 0));
} else {
}

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
var seq__16449_16848 = cljs.core.seq(new cljs.core.Keyword(null,"methods","methods",453930866).cljs$core$IFn$_invoke$arity$1(m));
var chunk__16450_16849 = null;
var count__16451_16850 = (0);
var i__16452_16852 = (0);
while(true){
if((i__16452_16852 < count__16451_16850)){
var vec__16479_16859 = chunk__16450_16849.cljs$core$IIndexed$_nth$arity$2(null,i__16452_16852);
var name_16860 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16479_16859,(0),null);
var map__16482_16861 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16479_16859,(1),null);
var map__16482_16862__$1 = cljs.core.__destructure_map(map__16482_16861);
var doc_16863 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16482_16862__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_16864 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16482_16862__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_16860], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_16864], 0));

if(cljs.core.truth_(doc_16863)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_16863], 0));
} else {
}


var G__16879 = seq__16449_16848;
var G__16880 = chunk__16450_16849;
var G__16881 = count__16451_16850;
var G__16882 = (i__16452_16852 + (1));
seq__16449_16848 = G__16879;
chunk__16450_16849 = G__16880;
count__16451_16850 = G__16881;
i__16452_16852 = G__16882;
continue;
} else {
var temp__5804__auto___16883 = cljs.core.seq(seq__16449_16848);
if(temp__5804__auto___16883){
var seq__16449_16884__$1 = temp__5804__auto___16883;
if(cljs.core.chunked_seq_QMARK_(seq__16449_16884__$1)){
var c__5525__auto___16886 = cljs.core.chunk_first(seq__16449_16884__$1);
var G__16887 = cljs.core.chunk_rest(seq__16449_16884__$1);
var G__16888 = c__5525__auto___16886;
var G__16889 = cljs.core.count(c__5525__auto___16886);
var G__16890 = (0);
seq__16449_16848 = G__16887;
chunk__16450_16849 = G__16888;
count__16451_16850 = G__16889;
i__16452_16852 = G__16890;
continue;
} else {
var vec__16488_16891 = cljs.core.first(seq__16449_16884__$1);
var name_16892 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16488_16891,(0),null);
var map__16491_16893 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16488_16891,(1),null);
var map__16491_16894__$1 = cljs.core.__destructure_map(map__16491_16893);
var doc_16895 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16491_16894__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_16896 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16491_16894__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_16892], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_16896], 0));

if(cljs.core.truth_(doc_16895)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_16895], 0));
} else {
}


var G__16897 = cljs.core.next(seq__16449_16884__$1);
var G__16898 = null;
var G__16899 = (0);
var G__16900 = (0);
seq__16449_16848 = G__16897;
chunk__16450_16849 = G__16898;
count__16451_16850 = G__16899;
i__16452_16852 = G__16900;
continue;
}
} else {
}
}
break;
}
} else {
}

if(cljs.core.truth_(n)){
var temp__5804__auto__ = cljs.spec.alpha.get_spec(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ns_name(n)),cljs.core.name(nm)));
if(cljs.core.truth_(temp__5804__auto__)){
var fnspec = temp__5804__auto__;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));

var seq__16497 = cljs.core.seq(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.Keyword(null,"ret","ret",-468222814),new cljs.core.Keyword(null,"fn","fn",-1175266204)], null));
var chunk__16498 = null;
var count__16499 = (0);
var i__16500 = (0);
while(true){
if((i__16500 < count__16499)){
var role = chunk__16498.cljs$core$IIndexed$_nth$arity$2(null,i__16500);
var temp__5804__auto___16901__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5804__auto___16901__$1)){
var spec_16906 = temp__5804__auto___16901__$1;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_16906)], 0));
} else {
}


var G__16908 = seq__16497;
var G__16909 = chunk__16498;
var G__16910 = count__16499;
var G__16911 = (i__16500 + (1));
seq__16497 = G__16908;
chunk__16498 = G__16909;
count__16499 = G__16910;
i__16500 = G__16911;
continue;
} else {
var temp__5804__auto____$1 = cljs.core.seq(seq__16497);
if(temp__5804__auto____$1){
var seq__16497__$1 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(seq__16497__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__16497__$1);
var G__16916 = cljs.core.chunk_rest(seq__16497__$1);
var G__16917 = c__5525__auto__;
var G__16918 = cljs.core.count(c__5525__auto__);
var G__16919 = (0);
seq__16497 = G__16916;
chunk__16498 = G__16917;
count__16499 = G__16918;
i__16500 = G__16919;
continue;
} else {
var role = cljs.core.first(seq__16497__$1);
var temp__5804__auto___16920__$2 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5804__auto___16920__$2)){
var spec_16922 = temp__5804__auto___16920__$2;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_16922)], 0));
} else {
}


var G__16928 = cljs.core.next(seq__16497__$1);
var G__16929 = null;
var G__16930 = (0);
var G__16931 = (0);
seq__16497 = G__16928;
chunk__16498 = G__16929;
count__16499 = G__16930;
i__16500 = G__16931;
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
} else {
return null;
}
}
});
/**
 * Constructs a data representation for a Error with keys:
 *  :cause - root cause message
 *  :phase - error phase
 *  :via - cause chain, with cause keys:
 *           :type - exception class symbol
 *           :message - exception message
 *           :data - ex-data
 *           :at - top stack element
 *  :trace - root cause stack elements
 */
cljs.repl.Error__GT_map = (function cljs$repl$Error__GT_map(o){
return cljs.core.Throwable__GT_map(o);
});
/**
 * Returns an analysis of the phase, error, cause, and location of an error that occurred
 *   based on Throwable data, as returned by Throwable->map. All attributes other than phase
 *   are optional:
 *  :clojure.error/phase - keyword phase indicator, one of:
 *    :read-source :compile-syntax-check :compilation :macro-syntax-check :macroexpansion
 *    :execution :read-eval-result :print-eval-result
 *  :clojure.error/source - file name (no path)
 *  :clojure.error/line - integer line number
 *  :clojure.error/column - integer column number
 *  :clojure.error/symbol - symbol being expanded/compiled/invoked
 *  :clojure.error/class - cause exception class symbol
 *  :clojure.error/cause - cause exception message
 *  :clojure.error/spec - explain-data for spec error
 */
cljs.repl.ex_triage = (function cljs$repl$ex_triage(datafied_throwable){
var map__16520 = datafied_throwable;
var map__16520__$1 = cljs.core.__destructure_map(map__16520);
var via = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16520__$1,new cljs.core.Keyword(null,"via","via",-1904457336));
var trace = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16520__$1,new cljs.core.Keyword(null,"trace","trace",-1082747415));
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__16520__$1,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"execution","execution",253283524));
var map__16521 = cljs.core.last(via);
var map__16521__$1 = cljs.core.__destructure_map(map__16521);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16521__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16521__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16521__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var map__16522 = data;
var map__16522__$1 = cljs.core.__destructure_map(map__16522);
var problems = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16522__$1,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814));
var fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16522__$1,new cljs.core.Keyword("cljs.spec.alpha","fn","cljs.spec.alpha/fn",408600443));
var caller = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16522__$1,new cljs.core.Keyword("cljs.spec.test.alpha","caller","cljs.spec.test.alpha/caller",-398302390));
var map__16523 = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.first(via));
var map__16523__$1 = cljs.core.__destructure_map(map__16523);
var top_data = map__16523__$1;
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16523__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3((function (){var G__16535 = phase;
var G__16535__$1 = (((G__16535 instanceof cljs.core.Keyword))?G__16535.fqn:null);
switch (G__16535__$1) {
case "read-source":
var map__16536 = data;
var map__16536__$1 = cljs.core.__destructure_map(map__16536);
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16536__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16536__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var G__16538 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.second(via)),top_data], 0));
var G__16538__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16538,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__16538);
var G__16538__$2 = (cljs.core.truth_((function (){var fexpr__16539 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__16539.cljs$core$IFn$_invoke$arity$1 ? fexpr__16539.cljs$core$IFn$_invoke$arity$1(source) : fexpr__16539.call(null,source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__16538__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__16538__$1);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16538__$2,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__16538__$2;
}

break;
case "compile-syntax-check":
case "compilation":
case "macro-syntax-check":
case "macroexpansion":
var G__16540 = top_data;
var G__16540__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16540,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__16540);
var G__16540__$2 = (cljs.core.truth_((function (){var fexpr__16564 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__16564.cljs$core$IFn$_invoke$arity$1 ? fexpr__16564.cljs$core$IFn$_invoke$arity$1(source) : fexpr__16564.call(null,source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__16540__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__16540__$1);
var G__16540__$3 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16540__$2,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__16540__$2);
var G__16540__$4 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16540__$3,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__16540__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16540__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__16540__$4;
}

break;
case "read-eval-result":
case "print-eval-result":
var vec__16593 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16593,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16593,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16593,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16593,(3),null);
var G__16612 = top_data;
var G__16612__$1 = (cljs.core.truth_(line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16612,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),line):G__16612);
var G__16612__$2 = (cljs.core.truth_(file)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16612__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file):G__16612__$1);
var G__16612__$3 = (cljs.core.truth_((function (){var and__5000__auto__ = source__$1;
if(cljs.core.truth_(and__5000__auto__)){
return method;
} else {
return and__5000__auto__;
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16612__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null))):G__16612__$2);
var G__16612__$4 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16612__$3,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__16612__$3);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16612__$4,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__16612__$4;
}

break;
case "execution":
var vec__16638 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16638,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16638,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16638,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16638,(3),null);
var file__$1 = cljs.core.first(cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__16518_SHARP_){
var or__5002__auto__ = (p1__16518_SHARP_ == null);
if(or__5002__auto__){
return or__5002__auto__;
} else {
var fexpr__16641 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__16641.cljs$core$IFn$_invoke$arity$1 ? fexpr__16641.cljs$core$IFn$_invoke$arity$1(p1__16518_SHARP_) : fexpr__16641.call(null,p1__16518_SHARP_));
}
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(caller),file], null)));
var err_line = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(caller);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return line;
}
})();
var G__16646 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type], null);
var G__16646__$1 = (cljs.core.truth_(err_line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16646,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),err_line):G__16646);
var G__16646__$2 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16646__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__16646__$1);
var G__16646__$3 = (cljs.core.truth_((function (){var or__5002__auto__ = fn;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var and__5000__auto__ = source__$1;
if(cljs.core.truth_(and__5000__auto__)){
return method;
} else {
return and__5000__auto__;
}
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16646__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(function (){var or__5002__auto__ = fn;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null));
}
})()):G__16646__$2);
var G__16646__$4 = (cljs.core.truth_(file__$1)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16646__$3,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file__$1):G__16646__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__16646__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__16646__$4;
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__16535__$1)].join('')));

}
})(),new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358),phase);
});
/**
 * Returns a string from exception data, as produced by ex-triage.
 *   The first line summarizes the exception phase and location.
 *   The subsequent lines describe the cause.
 */
cljs.repl.ex_str = (function cljs$repl$ex_str(p__16709){
var map__16710 = p__16709;
var map__16710__$1 = cljs.core.__destructure_map(map__16710);
var triage_data = map__16710__$1;
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16710__$1,new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16710__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16710__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16710__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var symbol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16710__$1,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16710__$1,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890));
var cause = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16710__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742));
var spec = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__16710__$1,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595));
var loc = [cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = source;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "<cljs repl>";
}
})()),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = line;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (1);
}
})()),(cljs.core.truth_(column)?[":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column)].join(''):"")].join('');
var class_name = cljs.core.name((function (){var or__5002__auto__ = class$;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
var simple_class = class_name;
var cause_type = ((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["RuntimeException",null,"Exception",null], null), null),simple_class))?"":[" (",simple_class,")"].join(''));
var format = goog.string.format;
var G__16738 = phase;
var G__16738__$1 = (((G__16738 instanceof cljs.core.Keyword))?G__16738.fqn:null);
switch (G__16738__$1) {
case "read-source":
return (format.cljs$core$IFn$_invoke$arity$3 ? format.cljs$core$IFn$_invoke$arity$3("Syntax error reading source at (%s).\n%s\n",loc,cause) : format.call(null,"Syntax error reading source at (%s).\n%s\n",loc,cause));

break;
case "macro-syntax-check":
var G__16741 = "Syntax error macroexpanding %sat (%s).\n%s";
var G__16742 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__16743 = loc;
var G__16744 = (cljs.core.truth_(spec)?(function (){var sb__5647__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__16753_17049 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__16754_17050 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__16755_17051 = true;
var _STAR_print_fn_STAR__temp_val__16756_17052 = (function (x__5648__auto__){
return sb__5647__auto__.append(x__5648__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__16755_17051);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__16756_17052);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__16694_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__16694_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__16754_17050);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__16753_17049);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5647__auto__);
})():(format.cljs$core$IFn$_invoke$arity$2 ? format.cljs$core$IFn$_invoke$arity$2("%s\n",cause) : format.call(null,"%s\n",cause)));
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__16741,G__16742,G__16743,G__16744) : format.call(null,G__16741,G__16742,G__16743,G__16744));

break;
case "macroexpansion":
var G__16760 = "Unexpected error%s macroexpanding %sat (%s).\n%s\n";
var G__16761 = cause_type;
var G__16762 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__16763 = loc;
var G__16764 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__16760,G__16761,G__16762,G__16763,G__16764) : format.call(null,G__16760,G__16761,G__16762,G__16763,G__16764));

break;
case "compile-syntax-check":
var G__16769 = "Syntax error%s compiling %sat (%s).\n%s\n";
var G__16770 = cause_type;
var G__16771 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__16772 = loc;
var G__16773 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__16769,G__16770,G__16771,G__16772,G__16773) : format.call(null,G__16769,G__16770,G__16771,G__16772,G__16773));

break;
case "compilation":
var G__16774 = "Unexpected error%s compiling %sat (%s).\n%s\n";
var G__16775 = cause_type;
var G__16776 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__16777 = loc;
var G__16778 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__16774,G__16775,G__16776,G__16777,G__16778) : format.call(null,G__16774,G__16775,G__16776,G__16777,G__16778));

break;
case "read-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null,"Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "print-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null,"Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "execution":
if(cljs.core.truth_(spec)){
var G__16779 = "Execution error - invalid arguments to %s at (%s).\n%s";
var G__16780 = symbol;
var G__16781 = loc;
var G__16782 = (function (){var sb__5647__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__16783_17062 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__16784_17063 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__16785_17064 = true;
var _STAR_print_fn_STAR__temp_val__16786_17065 = (function (x__5648__auto__){
return sb__5647__auto__.append(x__5648__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__16785_17064);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__16786_17065);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__16705_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__16705_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__16784_17063);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__16783_17062);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5647__auto__);
})();
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__16779,G__16780,G__16781,G__16782) : format.call(null,G__16779,G__16780,G__16781,G__16782));
} else {
var G__16798 = "Execution error%s at %s(%s).\n%s\n";
var G__16799 = cause_type;
var G__16800 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__16801 = loc;
var G__16802 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__16798,G__16799,G__16800,G__16801,G__16802) : format.call(null,G__16798,G__16799,G__16800,G__16801,G__16802));
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__16738__$1)].join('')));

}
});
cljs.repl.error__GT_str = (function cljs$repl$error__GT_str(error){
return cljs.repl.ex_str(cljs.repl.ex_triage(cljs.repl.Error__GT_map(error)));
});

//# sourceMappingURL=cljs.repl.js.map
