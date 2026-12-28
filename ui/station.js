(()=>{var $m=Object.create;var Ts=Object.defineProperty;var Im=Object.getOwnPropertyDescriptor;var Pm=Object.getOwnPropertyNames;var eg=Object.getPrototypeOf,tg=Object.prototype.hasOwnProperty;var na=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var ag=(e,t,a,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Pm(t))!tg.call(e,i)&&i!==a&&Ts(e,i,{get:()=>t[i],enumerable:!(n=Im(t,i))||n.enumerable});return e};var G=(e,t,a)=>(a=e!=null?$m(eg(e)):{},ag(t||!e||!e.__esModule?Ts(a,"default",{value:e,enumerable:!0}):a,e));var Us=na(K=>{"use strict";var Mc=Symbol.for("react.transitional.element"),ng=Symbol.for("react.portal"),ig=Symbol.for("react.fragment"),lg=Symbol.for("react.strict_mode"),ug=Symbol.for("react.profiler"),cg=Symbol.for("react.consumer"),og=Symbol.for("react.context"),rg=Symbol.for("react.forward_ref"),sg=Symbol.for("react.suspense"),dg=Symbol.for("react.memo"),As=Symbol.for("react.lazy"),fg=Symbol.for("react.activity"),zs=Symbol.iterator;function pg(e){return e===null||typeof e!="object"?null:(e=zs&&e[zs]||e["@@iterator"],typeof e=="function"?e:null)}var Cs={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ds=Object.assign,Os={};function qn(e,t,a){this.props=e,this.context=t,this.refs=Os,this.updater=a||Cs}qn.prototype.isReactComponent={};qn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};qn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Rs(){}Rs.prototype=qn.prototype;function Nc(e,t,a){this.props=e,this.context=t,this.refs=Os,this.updater=a||Cs}var kc=Nc.prototype=new Rs;kc.constructor=Nc;Ds(kc,qn.prototype);kc.isPureReactComponent=!0;var Ms=Array.isArray;function zc(){}var xe={H:null,A:null,T:null,S:null},Hs=Object.prototype.hasOwnProperty;function Ac(e,t,a){var n=a.ref;return{$$typeof:Mc,type:e,key:t,ref:n!==void 0?n:null,props:a}}function mg(e,t){return Ac(e.type,t,e.props)}function Cc(e){return typeof e=="object"&&e!==null&&e.$$typeof===Mc}function gg(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var Ns=/\/+/g;function Tc(e,t){return typeof e=="object"&&e!==null&&e.key!=null?gg(""+e.key):t.toString(36)}function hg(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(zc,zc):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Ln(e,t,a,n,i){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var u=!1;if(e===null)u=!0;else switch(l){case"bigint":case"string":case"number":u=!0;break;case"object":switch(e.$$typeof){case Mc:case ng:u=!0;break;case As:return u=e._init,Ln(u(e._payload),t,a,n,i)}}if(u)return i=i(e),u=n===""?"."+Tc(e,0):n,Ms(i)?(a="",u!=null&&(a=u.replace(Ns,"$&/")+"/"),Ln(i,t,a,"",function(d){return d})):i!=null&&(Cc(i)&&(i=mg(i,a+(i.key==null||e&&e.key===i.key?"":(""+i.key).replace(Ns,"$&/")+"/")+u)),t.push(i)),1;u=0;var c=n===""?".":n+":";if(Ms(e))for(var o=0;o<e.length;o++)n=e[o],l=c+Tc(n,o),u+=Ln(n,t,a,l,i);else if(o=pg(e),typeof o=="function")for(e=o.call(e),o=0;!(n=e.next()).done;)n=n.value,l=c+Tc(n,o++),u+=Ln(n,t,a,l,i);else if(l==="object"){if(typeof e.then=="function")return Ln(hg(e),t,a,n,i);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return u}function Yl(e,t,a){if(e==null)return e;var n=[],i=0;return Ln(e,n,"","",function(l){return t.call(a,l,i++)}),n}function vg(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a)},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ks=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},bg={map:Yl,forEach:function(e,t,a){Yl(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return Yl(e,function(){t++}),t},toArray:function(e){return Yl(e,function(t){return t})||[]},only:function(e){if(!Cc(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};K.Activity=fg;K.Children=bg;K.Component=qn;K.Fragment=ig;K.Profiler=ug;K.PureComponent=Nc;K.StrictMode=lg;K.Suspense=sg;K.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=xe;K.__COMPILER_RUNTIME={__proto__:null,c:function(e){return xe.H.useMemoCache(e)}};K.cache=function(e){return function(){return e.apply(null,arguments)}};K.cacheSignal=function(){return null};K.cloneElement=function(e,t,a){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var n=Ds({},e.props),i=e.key;if(t!=null)for(l in t.key!==void 0&&(i=""+t.key),t)!Hs.call(t,l)||l==="key"||l==="__self"||l==="__source"||l==="ref"&&t.ref===void 0||(n[l]=t[l]);var l=arguments.length-2;if(l===1)n.children=a;else if(1<l){for(var u=Array(l),c=0;c<l;c++)u[c]=arguments[c+2];n.children=u}return Ac(e.type,i,n)};K.createContext=function(e){return e={$$typeof:og,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:cg,_context:e},e};K.createElement=function(e,t,a){var n,i={},l=null;if(t!=null)for(n in t.key!==void 0&&(l=""+t.key),t)Hs.call(t,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(i[n]=t[n]);var u=arguments.length-2;if(u===1)i.children=a;else if(1<u){for(var c=Array(u),o=0;o<u;o++)c[o]=arguments[o+2];i.children=c}if(e&&e.defaultProps)for(n in u=e.defaultProps,u)i[n]===void 0&&(i[n]=u[n]);return Ac(e,l,i)};K.createRef=function(){return{current:null}};K.forwardRef=function(e){return{$$typeof:rg,render:e}};K.isValidElement=Cc;K.lazy=function(e){return{$$typeof:As,_payload:{_status:-1,_result:e},_init:vg}};K.memo=function(e,t){return{$$typeof:dg,type:e,compare:t===void 0?null:t}};K.startTransition=function(e){var t=xe.T,a={};xe.T=a;try{var n=e(),i=xe.S;i!==null&&i(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(zc,ks)}catch(l){ks(l)}finally{t!==null&&a.types!==null&&(t.types=a.types),xe.T=t}};K.unstable_useCacheRefresh=function(){return xe.H.useCacheRefresh()};K.use=function(e){return xe.H.use(e)};K.useActionState=function(e,t,a){return xe.H.useActionState(e,t,a)};K.useCallback=function(e,t){return xe.H.useCallback(e,t)};K.useContext=function(e){return xe.H.useContext(e)};K.useDebugValue=function(){};K.useDeferredValue=function(e,t){return xe.H.useDeferredValue(e,t)};K.useEffect=function(e,t){return xe.H.useEffect(e,t)};K.useEffectEvent=function(e){return xe.H.useEffectEvent(e)};K.useId=function(){return xe.H.useId()};K.useImperativeHandle=function(e,t,a){return xe.H.useImperativeHandle(e,t,a)};K.useInsertionEffect=function(e,t){return xe.H.useInsertionEffect(e,t)};K.useLayoutEffect=function(e,t){return xe.H.useLayoutEffect(e,t)};K.useMemo=function(e,t){return xe.H.useMemo(e,t)};K.useOptimistic=function(e,t){return xe.H.useOptimistic(e,t)};K.useReducer=function(e,t,a){return xe.H.useReducer(e,t,a)};K.useRef=function(e){return xe.H.useRef(e)};K.useState=function(e){return xe.H.useState(e)};K.useSyncExternalStore=function(e,t,a){return xe.H.useSyncExternalStore(e,t,a)};K.useTransition=function(){return xe.H.useTransition()};K.version="19.2.4"});var We=na((wy,Bs)=>{"use strict";Bs.exports=Us()});var Ks=na(Ee=>{"use strict";function Hc(e,t){var a=e.length;e.push(t);e:for(;0<a;){var n=a-1>>>1,i=e[n];if(0<jl(i,t))e[n]=t,e[a]=i,a=n;else break e}}function ia(e){return e.length===0?null:e[0]}function Gl(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var n=0,i=e.length,l=i>>>1;n<l;){var u=2*(n+1)-1,c=e[u],o=u+1,d=e[o];if(0>jl(c,a))o<i&&0>jl(d,c)?(e[n]=d,e[o]=a,n=o):(e[n]=c,e[u]=a,n=u);else if(o<i&&0>jl(d,a))e[n]=d,e[o]=a,n=o;else break e}}return t}function jl(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}Ee.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Ls=performance,Ee.unstable_now=function(){return Ls.now()}):(Dc=Date,qs=Dc.now(),Ee.unstable_now=function(){return Dc.now()-qs});var Ls,Dc,qs,pa=[],Ha=[],yg=1,Ot=null,it=3,Uc=!1,Ai=!1,Ci=!1,Bc=!1,Xs=typeof setTimeout=="function"?setTimeout:null,Gs=typeof clearTimeout=="function"?clearTimeout:null,Ys=typeof setImmediate<"u"?setImmediate:null;function Xl(e){for(var t=ia(Ha);t!==null;){if(t.callback===null)Gl(Ha);else if(t.startTime<=e)Gl(Ha),t.sortIndex=t.expirationTime,Hc(pa,t);else break;t=ia(Ha)}}function Lc(e){if(Ci=!1,Xl(e),!Ai)if(ia(pa)!==null)Ai=!0,jn||(jn=!0,Yn());else{var t=ia(Ha);t!==null&&qc(Lc,t.startTime-e)}}var jn=!1,Di=-1,Qs=5,Vs=-1;function Zs(){return Bc?!0:!(Ee.unstable_now()-Vs<Qs)}function Oc(){if(Bc=!1,jn){var e=Ee.unstable_now();Vs=e;var t=!0;try{e:{Ai=!1,Ci&&(Ci=!1,Gs(Di),Di=-1),Uc=!0;var a=it;try{t:{for(Xl(e),Ot=ia(pa);Ot!==null&&!(Ot.expirationTime>e&&Zs());){var n=Ot.callback;if(typeof n=="function"){Ot.callback=null,it=Ot.priorityLevel;var i=n(Ot.expirationTime<=e);if(e=Ee.unstable_now(),typeof i=="function"){Ot.callback=i,Xl(e),t=!0;break t}Ot===ia(pa)&&Gl(pa),Xl(e)}else Gl(pa);Ot=ia(pa)}if(Ot!==null)t=!0;else{var l=ia(Ha);l!==null&&qc(Lc,l.startTime-e),t=!1}}break e}finally{Ot=null,it=a,Uc=!1}t=void 0}}finally{t?Yn():jn=!1}}}var Yn;typeof Ys=="function"?Yn=function(){Ys(Oc)}:typeof MessageChannel<"u"?(Rc=new MessageChannel,js=Rc.port2,Rc.port1.onmessage=Oc,Yn=function(){js.postMessage(null)}):Yn=function(){Xs(Oc,0)};var Rc,js;function qc(e,t){Di=Xs(function(){e(Ee.unstable_now())},t)}Ee.unstable_IdlePriority=5;Ee.unstable_ImmediatePriority=1;Ee.unstable_LowPriority=4;Ee.unstable_NormalPriority=3;Ee.unstable_Profiling=null;Ee.unstable_UserBlockingPriority=2;Ee.unstable_cancelCallback=function(e){e.callback=null};Ee.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Qs=0<e?Math.floor(1e3/e):5};Ee.unstable_getCurrentPriorityLevel=function(){return it};Ee.unstable_next=function(e){switch(it){case 1:case 2:case 3:var t=3;break;default:t=it}var a=it;it=t;try{return e()}finally{it=a}};Ee.unstable_requestPaint=function(){Bc=!0};Ee.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=it;it=e;try{return t()}finally{it=a}};Ee.unstable_scheduleCallback=function(e,t,a){var n=Ee.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,e){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=a+i,e={id:yg++,callback:t,priorityLevel:e,startTime:a,expirationTime:i,sortIndex:-1},a>n?(e.sortIndex=a,Hc(Ha,e),ia(pa)===null&&e===ia(Ha)&&(Ci?(Gs(Di),Di=-1):Ci=!0,qc(Lc,a-n))):(e.sortIndex=i,Hc(pa,e),Ai||Uc||(Ai=!0,jn||(jn=!0,Yn()))),e};Ee.unstable_shouldYield=Zs;Ee.unstable_wrapCallback=function(e){var t=it;return function(){var a=it;it=t;try{return e.apply(this,arguments)}finally{it=a}}}});var Ws=na((Ey,Js)=>{"use strict";Js.exports=Ks()});var $s=na(ut=>{"use strict";var xg=We();function Fs(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ua(){}var lt={d:{f:Ua,r:function(){throw Error(Fs(522))},D:Ua,C:Ua,L:Ua,m:Ua,X:Ua,S:Ua,M:Ua},p:0,findDOMNode:null},_g=Symbol.for("react.portal");function wg(e,t,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:_g,key:n==null?null:""+n,children:e,containerInfo:t,implementation:a}}var Oi=xg.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Ql(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}ut.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=lt;ut.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Fs(299));return wg(e,t,null,a)};ut.flushSync=function(e){var t=Oi.T,a=lt.p;try{if(Oi.T=null,lt.p=2,e)return e()}finally{Oi.T=t,lt.p=a,lt.d.f()}};ut.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,lt.d.C(e,t))};ut.prefetchDNS=function(e){typeof e=="string"&&lt.d.D(e)};ut.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var a=t.as,n=Ql(a,t.crossOrigin),i=typeof t.integrity=="string"?t.integrity:void 0,l=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;a==="style"?lt.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:n,integrity:i,fetchPriority:l}):a==="script"&&lt.d.X(e,{crossOrigin:n,integrity:i,fetchPriority:l,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};ut.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var a=Ql(t.as,t.crossOrigin);lt.d.M(e,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&lt.d.M(e)};ut.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var a=t.as,n=Ql(a,t.crossOrigin);lt.d.L(e,a,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};ut.preloadModule=function(e,t){if(typeof e=="string")if(t){var a=Ql(t.as,t.crossOrigin);lt.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else lt.d.m(e)};ut.requestFormReset=function(e){lt.d.r(e)};ut.unstable_batchedUpdates=function(e,t){return e(t)};ut.useFormState=function(e,t,a){return Oi.H.useFormState(e,t,a)};ut.useFormStatus=function(){return Oi.H.useHostTransitionStatus()};ut.version="19.2.4"});var ed=na((zy,Ps)=>{"use strict";function Is(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Is)}catch(e){console.error(e)}}Is(),Ps.exports=$s()});var pm=na(gc=>{"use strict";var Xe=Ws(),Mf=We(),Sg=ed();function x(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Nf(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function yl(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function kf(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Af(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function td(e){if(yl(e)!==e)throw Error(x(188))}function Eg(e){var t=e.alternate;if(!t){if(t=yl(e),t===null)throw Error(x(188));return t!==e?null:e}for(var a=e,n=t;;){var i=a.return;if(i===null)break;var l=i.alternate;if(l===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===l.child){for(l=i.child;l;){if(l===a)return td(i),e;if(l===n)return td(i),t;l=l.sibling}throw Error(x(188))}if(a.return!==n.return)a=i,n=l;else{for(var u=!1,c=i.child;c;){if(c===a){u=!0,a=i,n=l;break}if(c===n){u=!0,n=i,a=l;break}c=c.sibling}if(!u){for(c=l.child;c;){if(c===a){u=!0,a=l,n=i;break}if(c===n){u=!0,n=l,a=i;break}c=c.sibling}if(!u)throw Error(x(189))}}if(a.alternate!==n)throw Error(x(190))}if(a.tag!==3)throw Error(x(188));return a.stateNode.current===a?e:t}function Cf(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Cf(e),t!==null)return t;e=e.sibling}return null}var Se=Object.assign,Tg=Symbol.for("react.element"),Vl=Symbol.for("react.transitional.element"),ji=Symbol.for("react.portal"),Kn=Symbol.for("react.fragment"),Df=Symbol.for("react.strict_mode"),xo=Symbol.for("react.profiler"),Of=Symbol.for("react.consumer"),_a=Symbol.for("react.context"),gr=Symbol.for("react.forward_ref"),_o=Symbol.for("react.suspense"),wo=Symbol.for("react.suspense_list"),hr=Symbol.for("react.memo"),Ba=Symbol.for("react.lazy"),So=Symbol.for("react.activity"),zg=Symbol.for("react.memo_cache_sentinel"),ad=Symbol.iterator;function Ri(e){return e===null||typeof e!="object"?null:(e=ad&&e[ad]||e["@@iterator"],typeof e=="function"?e:null)}var Mg=Symbol.for("react.client.reference");function Eo(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Mg?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Kn:return"Fragment";case xo:return"Profiler";case Df:return"StrictMode";case _o:return"Suspense";case wo:return"SuspenseList";case So:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case ji:return"Portal";case _a:return e.displayName||"Context";case Of:return(e._context.displayName||"Context")+".Consumer";case gr:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case hr:return t=e.displayName||null,t!==null?t:Eo(e.type)||"Memo";case Ba:t=e._payload,e=e._init;try{return Eo(e(t))}catch{}}return null}var Xi=Array.isArray,X=Mf.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe=Sg.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,yn={pending:!1,data:null,method:null,action:null},To=[],Jn=-1;function ra(e){return{current:e}}function Ke(e){0>Jn||(e.current=To[Jn],To[Jn]=null,Jn--)}function be(e,t){Jn++,To[Jn]=e.current,e.current=t}var oa=ra(null),ll=ra(null),Ja=ra(null),Eu=ra(null);function Tu(e,t){switch(be(Ja,t),be(ll,e),be(oa,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?sf(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=sf(t),e=Pp(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ke(oa),be(oa,e)}function fi(){Ke(oa),Ke(ll),Ke(Ja)}function zo(e){e.memoizedState!==null&&be(Eu,e);var t=oa.current,a=Pp(t,e.type);t!==a&&(be(ll,e),be(oa,a))}function zu(e){ll.current===e&&(Ke(oa),Ke(ll)),Eu.current===e&&(Ke(Eu),hl._currentValue=yn)}var Yc,nd;function gn(e){if(Yc===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Yc=t&&t[1]||"",nd=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Yc+e+nd}var jc=!1;function Xc(e,t){if(!e||jc)return"";jc=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var g=function(){throw Error()};if(Object.defineProperty(g.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(g,[])}catch(p){var f=p}Reflect.construct(e,[],g)}else{try{g.call()}catch(p){f=p}e.call(g.prototype)}}else{try{throw Error()}catch(p){f=p}(g=e())&&typeof g.catch=="function"&&g.catch(function(){})}}catch(p){if(p&&f&&typeof p.stack=="string")return[p.stack,f.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=n.DetermineComponentFrameRoot(),u=l[0],c=l[1];if(u&&c){var o=u.split(`
`),d=c.split(`
`);for(i=n=0;n<o.length&&!o[n].includes("DetermineComponentFrameRoot");)n++;for(;i<d.length&&!d[i].includes("DetermineComponentFrameRoot");)i++;if(n===o.length||i===d.length)for(n=o.length-1,i=d.length-1;1<=n&&0<=i&&o[n]!==d[i];)i--;for(;1<=n&&0<=i;n--,i--)if(o[n]!==d[i]){if(n!==1||i!==1)do if(n--,i--,0>i||o[n]!==d[i]){var m=`
`+o[n].replace(" at new "," at ");return e.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",e.displayName)),m}while(1<=n&&0<=i);break}}}finally{jc=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?gn(a):""}function Ng(e,t){switch(e.tag){case 26:case 27:case 5:return gn(e.type);case 16:return gn("Lazy");case 13:return e.child!==t&&t!==null?gn("Suspense Fallback"):gn("Suspense");case 19:return gn("SuspenseList");case 0:case 15:return Xc(e.type,!1);case 11:return Xc(e.type.render,!1);case 1:return Xc(e.type,!0);case 31:return gn("Activity");default:return""}}function id(e){try{var t="",a=null;do t+=Ng(e,a),a=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Mo=Object.prototype.hasOwnProperty,vr=Xe.unstable_scheduleCallback,Gc=Xe.unstable_cancelCallback,kg=Xe.unstable_shouldYield,Ag=Xe.unstable_requestPaint,Tt=Xe.unstable_now,Cg=Xe.unstable_getCurrentPriorityLevel,Rf=Xe.unstable_ImmediatePriority,Hf=Xe.unstable_UserBlockingPriority,Mu=Xe.unstable_NormalPriority,Dg=Xe.unstable_LowPriority,Uf=Xe.unstable_IdlePriority,Og=Xe.log,Rg=Xe.unstable_setDisableYieldValue,xl=null,zt=null;function Ga(e){if(typeof Og=="function"&&Rg(e),zt&&typeof zt.setStrictMode=="function")try{zt.setStrictMode(xl,e)}catch{}}var Mt=Math.clz32?Math.clz32:Bg,Hg=Math.log,Ug=Math.LN2;function Bg(e){return e>>>=0,e===0?32:31-(Hg(e)/Ug|0)|0}var Zl=256,Kl=262144,Jl=4194304;function hn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Pu(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var i=0,l=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var c=n&134217727;return c!==0?(n=c&~l,n!==0?i=hn(n):(u&=c,u!==0?i=hn(u):a||(a=c&~e,a!==0&&(i=hn(a))))):(c=n&~l,c!==0?i=hn(c):u!==0?i=hn(u):a||(a=n&~e,a!==0&&(i=hn(a)))),i===0?0:t!==0&&t!==i&&(t&l)===0&&(l=i&-i,a=t&-t,l>=a||l===32&&(a&4194048)!==0)?t:i}function _l(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Lg(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Bf(){var e=Jl;return Jl<<=1,(Jl&62914560)===0&&(Jl=4194304),e}function Qc(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function wl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function qg(e,t,a,n,i,l){var u=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var c=e.entanglements,o=e.expirationTimes,d=e.hiddenUpdates;for(a=u&~a;0<a;){var m=31-Mt(a),g=1<<m;c[m]=0,o[m]=-1;var f=d[m];if(f!==null)for(d[m]=null,m=0;m<f.length;m++){var p=f[m];p!==null&&(p.lane&=-536870913)}a&=~g}n!==0&&Lf(e,n,0),l!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=l&~(u&~t))}function Lf(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-Mt(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&261930}function qf(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-Mt(a),i=1<<n;i&t|e[n]&t&&(e[n]|=t),a&=~i}}function Yf(e,t){var a=t&-t;return a=(a&42)!==0?1:br(a),(a&(e.suspendedLanes|t))!==0?0:a}function br(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function yr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function jf(){var e=oe.p;return e!==0?e:(e=window.event,e===void 0?32:sm(e.type))}function ld(e,t){var a=oe.p;try{return oe.p=e,t()}finally{oe.p=a}}var on=Math.random().toString(36).slice(2),$e="__reactFiber$"+on,ht="__reactProps$"+on,Si="__reactContainer$"+on,No="__reactEvents$"+on,Yg="__reactListeners$"+on,jg="__reactHandles$"+on,ud="__reactResources$"+on,Sl="__reactMarker$"+on;function xr(e){delete e[$e],delete e[ht],delete e[No],delete e[Yg],delete e[jg]}function Wn(e){var t=e[$e];if(t)return t;for(var a=e.parentNode;a;){if(t=a[Si]||a[$e]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=gf(e);e!==null;){if(a=e[$e])return a;e=gf(e)}return t}e=a,a=e.parentNode}return null}function Ei(e){if(e=e[$e]||e[Si]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Gi(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(x(33))}function li(e){var t=e[ud];return t||(t=e[ud]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Ze(e){e[Sl]=!0}var Xf=new Set,Gf={};function kn(e,t){pi(e,t),pi(e+"Capture",t)}function pi(e,t){for(Gf[e]=t,e=0;e<t.length;e++)Xf.add(t[e])}var Xg=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),cd={},od={};function Gg(e){return Mo.call(od,e)?!0:Mo.call(cd,e)?!1:Xg.test(e)?od[e]=!0:(cd[e]=!0,!1)}function ru(e,t,a){if(Gg(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function Wl(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function ma(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+n)}}function Ht(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Qf(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Qg(e,t,a){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(u){a=""+u,l.call(this,u)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(u){a=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ko(e){if(!e._valueTracker){var t=Qf(e)?"checked":"value";e._valueTracker=Qg(e,t,""+e[t])}}function Vf(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=Qf(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function Nu(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Vg=/[\n"\\]/g;function Lt(e){return e.replace(Vg,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Ao(e,t,a,n,i,l,u,c){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Ht(t)):e.value!==""+Ht(t)&&(e.value=""+Ht(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?Co(e,u,Ht(t)):a!=null?Co(e,u,Ht(a)):n!=null&&e.removeAttribute("value"),i==null&&l!=null&&(e.defaultChecked=!!l),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+Ht(c):e.removeAttribute("name")}function Zf(e,t,a,n,i,l,u,c){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),t!=null||a!=null){if(!(l!=="submit"&&l!=="reset"||t!=null)){ko(e);return}a=a!=null?""+Ht(a):"",t=t!=null?""+Ht(t):a,c||t===e.value||(e.value=t),e.defaultValue=t}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=c?e.checked:!!n,e.defaultChecked=!!n,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),ko(e)}function Co(e,t,a){t==="number"&&Nu(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function ui(e,t,a,n){if(e=e.options,t){t={};for(var i=0;i<a.length;i++)t["$"+a[i]]=!0;for(a=0;a<e.length;a++)i=t.hasOwnProperty("$"+e[a].value),e[a].selected!==i&&(e[a].selected=i),i&&n&&(e[a].defaultSelected=!0)}else{for(a=""+Ht(a),t=null,i=0;i<e.length;i++){if(e[i].value===a){e[i].selected=!0,n&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Kf(e,t,a){if(t!=null&&(t=""+Ht(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+Ht(a):""}function Jf(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(x(92));if(Xi(n)){if(1<n.length)throw Error(x(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=Ht(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n),ko(e)}function mi(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Zg=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function rd(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||Zg.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Wf(e,t,a){if(t!=null&&typeof t!="object")throw Error(x(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var i in t)n=t[i],t.hasOwnProperty(i)&&a[i]!==n&&rd(e,i,n)}else for(var l in t)t.hasOwnProperty(l)&&rd(e,l,t[l])}function _r(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Kg=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Jg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function su(e){return Jg.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function wa(){}var Do=null;function wr(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Fn=null,ci=null;function sd(e){var t=Ei(e);if(t&&(e=t.stateNode)){var a=e[ht]||null;e:switch(e=t.stateNode,t.type){case"input":if(Ao(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Lt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var i=n[ht]||null;if(!i)throw Error(x(90));Ao(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&Vf(n)}break e;case"textarea":Kf(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&ui(e,!!a.multiple,t,!1)}}}var Vc=!1;function Ff(e,t,a){if(Vc)return e(t,a);Vc=!0;try{var n=e(t);return n}finally{if(Vc=!1,(Fn!==null||ci!==null)&&(dc(),Fn&&(t=Fn,e=ci,ci=Fn=null,sd(t),e)))for(t=0;t<e.length;t++)sd(e[t])}}function ul(e,t){var a=e.stateNode;if(a===null)return null;var n=a[ht]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(x(231,t,typeof a));return a}var Ma=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Oo=!1;if(Ma)try{Xn={},Object.defineProperty(Xn,"passive",{get:function(){Oo=!0}}),window.addEventListener("test",Xn,Xn),window.removeEventListener("test",Xn,Xn)}catch{Oo=!1}var Xn,Qa=null,Sr=null,du=null;function $f(){if(du)return du;var e,t=Sr,a=t.length,n,i="value"in Qa?Qa.value:Qa.textContent,l=i.length;for(e=0;e<a&&t[e]===i[e];e++);var u=a-e;for(n=1;n<=u&&t[a-n]===i[l-n];n++);return du=i.slice(e,1<n?1-n:void 0)}function fu(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Fl(){return!0}function dd(){return!1}function vt(e){function t(a,n,i,l,u){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=l,this.target=u,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(a=e[c],this[c]=a?a(l):l[c]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Fl:dd,this.isPropagationStopped=dd,this}return Se(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Fl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Fl)},persist:function(){},isPersistent:Fl}),t}var An={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ec=vt(An),El=Se({},An,{view:0,detail:0}),Wg=vt(El),Zc,Kc,Hi,tc=Se({},El,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Er,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Hi&&(Hi&&e.type==="mousemove"?(Zc=e.screenX-Hi.screenX,Kc=e.screenY-Hi.screenY):Kc=Zc=0,Hi=e),Zc)},movementY:function(e){return"movementY"in e?e.movementY:Kc}}),fd=vt(tc),Fg=Se({},tc,{dataTransfer:0}),$g=vt(Fg),Ig=Se({},El,{relatedTarget:0}),Jc=vt(Ig),Pg=Se({},An,{animationName:0,elapsedTime:0,pseudoElement:0}),eh=vt(Pg),th=Se({},An,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ah=vt(th),nh=Se({},An,{data:0}),pd=vt(nh),ih={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},lh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},uh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ch(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=uh[e])?!!t[e]:!1}function Er(){return ch}var oh=Se({},El,{key:function(e){if(e.key){var t=ih[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=fu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?lh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Er,charCode:function(e){return e.type==="keypress"?fu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?fu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),rh=vt(oh),sh=Se({},tc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),md=vt(sh),dh=Se({},El,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Er}),fh=vt(dh),ph=Se({},An,{propertyName:0,elapsedTime:0,pseudoElement:0}),mh=vt(ph),gh=Se({},tc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),hh=vt(gh),vh=Se({},An,{newState:0,oldState:0}),bh=vt(vh),yh=[9,13,27,32],Tr=Ma&&"CompositionEvent"in window,Zi=null;Ma&&"documentMode"in document&&(Zi=document.documentMode);var xh=Ma&&"TextEvent"in window&&!Zi,If=Ma&&(!Tr||Zi&&8<Zi&&11>=Zi),gd=" ",hd=!1;function Pf(e,t){switch(e){case"keyup":return yh.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function e0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var $n=!1;function _h(e,t){switch(e){case"compositionend":return e0(t);case"keypress":return t.which!==32?null:(hd=!0,gd);case"textInput":return e=t.data,e===gd&&hd?null:e;default:return null}}function wh(e,t){if($n)return e==="compositionend"||!Tr&&Pf(e,t)?(e=$f(),du=Sr=Qa=null,$n=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return If&&t.locale!=="ko"?null:t.data;default:return null}}var Sh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function vd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Sh[e.type]:t==="textarea"}function t0(e,t,a,n){Fn?ci?ci.push(n):ci=[n]:Fn=n,t=Zu(t,"onChange"),0<t.length&&(a=new ec("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var Ki=null,cl=null;function Eh(e){Fp(e,0)}function ac(e){var t=Gi(e);if(Vf(t))return e}function bd(e,t){if(e==="change")return t}var a0=!1;Ma&&(Ma?(Il="oninput"in document,Il||(Wc=document.createElement("div"),Wc.setAttribute("oninput","return;"),Il=typeof Wc.oninput=="function"),$l=Il):$l=!1,a0=$l&&(!document.documentMode||9<document.documentMode));var $l,Il,Wc;function yd(){Ki&&(Ki.detachEvent("onpropertychange",n0),cl=Ki=null)}function n0(e){if(e.propertyName==="value"&&ac(cl)){var t=[];t0(t,cl,e,wr(e)),Ff(Eh,t)}}function Th(e,t,a){e==="focusin"?(yd(),Ki=t,cl=a,Ki.attachEvent("onpropertychange",n0)):e==="focusout"&&yd()}function zh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ac(cl)}function Mh(e,t){if(e==="click")return ac(t)}function Nh(e,t){if(e==="input"||e==="change")return ac(t)}function kh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var kt=typeof Object.is=="function"?Object.is:kh;function ol(e,t){if(kt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!Mo.call(t,i)||!kt(e[i],t[i]))return!1}return!0}function xd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function _d(e,t){var a=xd(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=xd(a)}}function i0(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?i0(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function l0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Nu(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Nu(e.document)}return t}function zr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Ah=Ma&&"documentMode"in document&&11>=document.documentMode,In=null,Ro=null,Ji=null,Ho=!1;function wd(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Ho||In==null||In!==Nu(n)||(n=In,"selectionStart"in n&&zr(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Ji&&ol(Ji,n)||(Ji=n,n=Zu(Ro,"onSelect"),0<n.length&&(t=new ec("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=In)))}function mn(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Pn={animationend:mn("Animation","AnimationEnd"),animationiteration:mn("Animation","AnimationIteration"),animationstart:mn("Animation","AnimationStart"),transitionrun:mn("Transition","TransitionRun"),transitionstart:mn("Transition","TransitionStart"),transitioncancel:mn("Transition","TransitionCancel"),transitionend:mn("Transition","TransitionEnd")},Fc={},u0={};Ma&&(u0=document.createElement("div").style,"AnimationEvent"in window||(delete Pn.animationend.animation,delete Pn.animationiteration.animation,delete Pn.animationstart.animation),"TransitionEvent"in window||delete Pn.transitionend.transition);function Cn(e){if(Fc[e])return Fc[e];if(!Pn[e])return e;var t=Pn[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in u0)return Fc[e]=t[a];return e}var c0=Cn("animationend"),o0=Cn("animationiteration"),r0=Cn("animationstart"),Ch=Cn("transitionrun"),Dh=Cn("transitionstart"),Oh=Cn("transitioncancel"),s0=Cn("transitionend"),d0=new Map,Uo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Uo.push("scrollEnd");function Pt(e,t){d0.set(e,t),kn(t,[e])}var ku=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Rt=[],ei=0,Mr=0;function nc(){for(var e=ei,t=Mr=ei=0;t<e;){var a=Rt[t];Rt[t++]=null;var n=Rt[t];Rt[t++]=null;var i=Rt[t];Rt[t++]=null;var l=Rt[t];if(Rt[t++]=null,n!==null&&i!==null){var u=n.pending;u===null?i.next=i:(i.next=u.next,u.next=i),n.pending=i}l!==0&&f0(a,i,l)}}function ic(e,t,a,n){Rt[ei++]=e,Rt[ei++]=t,Rt[ei++]=a,Rt[ei++]=n,Mr|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function Nr(e,t,a,n){return ic(e,t,a,n),Au(e)}function Dn(e,t){return ic(e,null,null,t),Au(e)}function f0(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var i=!1,l=e.return;l!==null;)l.childLanes|=a,n=l.alternate,n!==null&&(n.childLanes|=a),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(i=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,i&&t!==null&&(i=31-Mt(a),e=l.hiddenUpdates,n=e[i],n===null?e[i]=[t]:n.push(t),t.lane=a|536870912),l):null}function Au(e){if(50<nl)throw nl=0,nr=null,Error(x(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ti={};function Rh(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function St(e,t,a,n){return new Rh(e,t,a,n)}function kr(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ea(e,t){var a=e.alternate;return a===null?(a=St(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function p0(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function pu(e,t,a,n,i,l){var u=0;if(n=e,typeof e=="function")kr(e)&&(u=1);else if(typeof e=="string")u=Bv(e,a,oa.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case So:return e=St(31,a,t,i),e.elementType=So,e.lanes=l,e;case Kn:return xn(a.children,i,l,t);case Df:u=8,i|=24;break;case xo:return e=St(12,a,t,i|2),e.elementType=xo,e.lanes=l,e;case _o:return e=St(13,a,t,i),e.elementType=_o,e.lanes=l,e;case wo:return e=St(19,a,t,i),e.elementType=wo,e.lanes=l,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case _a:u=10;break e;case Of:u=9;break e;case gr:u=11;break e;case hr:u=14;break e;case Ba:u=16,n=null;break e}u=29,a=Error(x(130,e===null?"null":typeof e,"")),n=null}return t=St(u,a,t,i),t.elementType=e,t.type=n,t.lanes=l,t}function xn(e,t,a,n){return e=St(7,e,n,t),e.lanes=a,e}function $c(e,t,a){return e=St(6,e,null,t),e.lanes=a,e}function m0(e){var t=St(18,null,null,0);return t.stateNode=e,t}function Ic(e,t,a){return t=St(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Sd=new WeakMap;function Yt(e,t){if(typeof e=="object"&&e!==null){var a=Sd.get(e);return a!==void 0?a:(t={value:e,source:t,stack:id(t)},Sd.set(e,t),t)}return{value:e,source:t,stack:id(t)}}var ai=[],ni=0,Cu=null,rl=0,Ut=[],Bt=0,nn=null,la=1,ua="";function ya(e,t){ai[ni++]=rl,ai[ni++]=Cu,Cu=e,rl=t}function g0(e,t,a){Ut[Bt++]=la,Ut[Bt++]=ua,Ut[Bt++]=nn,nn=e;var n=la;e=ua;var i=32-Mt(n)-1;n&=~(1<<i),a+=1;var l=32-Mt(t)+i;if(30<l){var u=i-i%5;l=(n&(1<<u)-1).toString(32),n>>=u,i-=u,la=1<<32-Mt(t)+i|a<<i|n,ua=l+e}else la=1<<l|a<<i|n,ua=e}function Ar(e){e.return!==null&&(ya(e,1),g0(e,1,0))}function Cr(e){for(;e===Cu;)Cu=ai[--ni],ai[ni]=null,rl=ai[--ni],ai[ni]=null;for(;e===nn;)nn=Ut[--Bt],Ut[Bt]=null,ua=Ut[--Bt],Ut[Bt]=null,la=Ut[--Bt],Ut[Bt]=null}function h0(e,t){Ut[Bt++]=la,Ut[Bt++]=ua,Ut[Bt++]=nn,la=t.id,ua=t.overflow,nn=e}var Ie=null,we=null,ae=!1,Wa=null,jt=!1,Bo=Error(x(519));function ln(e){var t=Error(x(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw sl(Yt(t,e)),Bo}function Ed(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[$e]=e,t[ht]=n,a){case"dialog":$("cancel",t),$("close",t);break;case"iframe":case"object":case"embed":$("load",t);break;case"video":case"audio":for(a=0;a<ml.length;a++)$(ml[a],t);break;case"source":$("error",t);break;case"img":case"image":case"link":$("error",t),$("load",t);break;case"details":$("toggle",t);break;case"input":$("invalid",t),Zf(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":$("invalid",t);break;case"textarea":$("invalid",t),Jf(t,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||Ip(t.textContent,a)?(n.popover!=null&&($("beforetoggle",t),$("toggle",t)),n.onScroll!=null&&$("scroll",t),n.onScrollEnd!=null&&$("scrollend",t),n.onClick!=null&&(t.onclick=wa),t=!0):t=!1,t||ln(e,!0)}function Td(e){for(Ie=e.return;Ie;)switch(Ie.tag){case 5:case 31:case 13:jt=!1;return;case 27:case 3:jt=!0;return;default:Ie=Ie.return}}function Gn(e){if(e!==Ie)return!1;if(!ae)return Td(e),ae=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||or(e.type,e.memoizedProps)),a=!a),a&&we&&ln(e),Td(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(x(317));we=mf(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(x(317));we=mf(e)}else t===27?(t=we,rn(e.type)?(e=fr,fr=null,we=e):we=t):we=Ie?Gt(e.stateNode.nextSibling):null;return!0}function En(){we=Ie=null,ae=!1}function Pc(){var e=Wa;return e!==null&&(mt===null?mt=e:mt.push.apply(mt,e),Wa=null),e}function sl(e){Wa===null?Wa=[e]:Wa.push(e)}var Lo=ra(null),On=null,Sa=null;function qa(e,t,a){be(Lo,t._currentValue),t._currentValue=a}function Ta(e){e._currentValue=Lo.current,Ke(Lo)}function qo(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function Yo(e,t,a,n){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var l=i.dependencies;if(l!==null){var u=i.child;l=l.firstContext;e:for(;l!==null;){var c=l;l=i;for(var o=0;o<t.length;o++)if(c.context===t[o]){l.lanes|=a,c=l.alternate,c!==null&&(c.lanes|=a),qo(l.return,a,e),n||(u=null);break e}l=c.next}}else if(i.tag===18){if(u=i.return,u===null)throw Error(x(341));u.lanes|=a,l=u.alternate,l!==null&&(l.lanes|=a),qo(u,a,e),u=null}else u=i.child;if(u!==null)u.return=i;else for(u=i;u!==null;){if(u===e){u=null;break}if(i=u.sibling,i!==null){i.return=u.return,u=i;break}u=u.return}i=u}}function Ti(e,t,a,n){e=null;for(var i=t,l=!1;i!==null;){if(!l){if((i.flags&524288)!==0)l=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var u=i.alternate;if(u===null)throw Error(x(387));if(u=u.memoizedProps,u!==null){var c=i.type;kt(i.pendingProps.value,u.value)||(e!==null?e.push(c):e=[c])}}else if(i===Eu.current){if(u=i.alternate,u===null)throw Error(x(387));u.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(hl):e=[hl])}i=i.return}e!==null&&Yo(t,e,a,n),t.flags|=262144}function Du(e){for(e=e.firstContext;e!==null;){if(!kt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Tn(e){On=e,Sa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Pe(e){return v0(On,e)}function Pl(e,t){return On===null&&Tn(e),v0(e,t)}function v0(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Sa===null){if(e===null)throw Error(x(308));Sa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Sa=Sa.next=t;return a}var Hh=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},Uh=Xe.unstable_scheduleCallback,Bh=Xe.unstable_NormalPriority,Be={$$typeof:_a,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Dr(){return{controller:new Hh,data:new Map,refCount:0}}function Tl(e){e.refCount--,e.refCount===0&&Uh(Bh,function(){e.controller.abort()})}var Wi=null,jo=0,gi=0,oi=null;function Lh(e,t){if(Wi===null){var a=Wi=[];jo=0,gi=ns(),oi={status:"pending",value:void 0,then:function(n){a.push(n)}}}return jo++,t.then(zd,zd),t}function zd(){if(--jo===0&&Wi!==null){oi!==null&&(oi.status="fulfilled");var e=Wi;Wi=null,gi=0,oi=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function qh(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var i=0;i<a.length;i++)(0,a[i])(t)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var Md=X.S;X.S=function(e,t){Cp=Tt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Lh(e,t),Md!==null&&Md(e,t)};var _n=ra(null);function Or(){var e=_n.current;return e!==null?e:he.pooledCache}function mu(e,t){t===null?be(_n,_n.current):be(_n,t.pool)}function b0(){var e=Or();return e===null?null:{parent:Be._currentValue,pool:e}}var zi=Error(x(460)),Rr=Error(x(474)),lc=Error(x(542)),Ou={then:function(){}};function Nd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function y0(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(wa,wa),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Ad(e),e;default:if(typeof t.status=="string")t.then(wa,wa);else{if(e=he,e!==null&&100<e.shellSuspendCounter)throw Error(x(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=n}},function(n){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Ad(e),e}throw wn=t,zi}}function vn(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(wn=a,zi):a}}var wn=null;function kd(){if(wn===null)throw Error(x(459));var e=wn;return wn=null,e}function Ad(e){if(e===zi||e===lc)throw Error(x(483))}var ri=null,dl=0;function eu(e){var t=dl;return dl+=1,ri===null&&(ri=[]),y0(ri,e,t)}function Ui(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function tu(e,t){throw t.$$typeof===Tg?Error(x(525)):(e=Object.prototype.toString.call(t),Error(x(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function x0(e){function t(r,s){if(e){var h=r.deletions;h===null?(r.deletions=[s],r.flags|=16):h.push(s)}}function a(r,s){if(!e)return null;for(;s!==null;)t(r,s),s=s.sibling;return null}function n(r){for(var s=new Map;r!==null;)r.key!==null?s.set(r.key,r):s.set(r.index,r),r=r.sibling;return s}function i(r,s){return r=Ea(r,s),r.index=0,r.sibling=null,r}function l(r,s,h){return r.index=h,e?(h=r.alternate,h!==null?(h=h.index,h<s?(r.flags|=67108866,s):h):(r.flags|=67108866,s)):(r.flags|=1048576,s)}function u(r){return e&&r.alternate===null&&(r.flags|=67108866),r}function c(r,s,h,v){return s===null||s.tag!==6?(s=$c(h,r.mode,v),s.return=r,s):(s=i(s,h),s.return=r,s)}function o(r,s,h,v){var z=h.type;return z===Kn?m(r,s,h.props.children,v,h.key):s!==null&&(s.elementType===z||typeof z=="object"&&z!==null&&z.$$typeof===Ba&&vn(z)===s.type)?(s=i(s,h.props),Ui(s,h),s.return=r,s):(s=pu(h.type,h.key,h.props,null,r.mode,v),Ui(s,h),s.return=r,s)}function d(r,s,h,v){return s===null||s.tag!==4||s.stateNode.containerInfo!==h.containerInfo||s.stateNode.implementation!==h.implementation?(s=Ic(h,r.mode,v),s.return=r,s):(s=i(s,h.children||[]),s.return=r,s)}function m(r,s,h,v,z){return s===null||s.tag!==7?(s=xn(h,r.mode,v,z),s.return=r,s):(s=i(s,h),s.return=r,s)}function g(r,s,h){if(typeof s=="string"&&s!==""||typeof s=="number"||typeof s=="bigint")return s=$c(""+s,r.mode,h),s.return=r,s;if(typeof s=="object"&&s!==null){switch(s.$$typeof){case Vl:return h=pu(s.type,s.key,s.props,null,r.mode,h),Ui(h,s),h.return=r,h;case ji:return s=Ic(s,r.mode,h),s.return=r,s;case Ba:return s=vn(s),g(r,s,h)}if(Xi(s)||Ri(s))return s=xn(s,r.mode,h,null),s.return=r,s;if(typeof s.then=="function")return g(r,eu(s),h);if(s.$$typeof===_a)return g(r,Pl(r,s),h);tu(r,s)}return null}function f(r,s,h,v){var z=s!==null?s.key:null;if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return z!==null?null:c(r,s,""+h,v);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Vl:return h.key===z?o(r,s,h,v):null;case ji:return h.key===z?d(r,s,h,v):null;case Ba:return h=vn(h),f(r,s,h,v)}if(Xi(h)||Ri(h))return z!==null?null:m(r,s,h,v,null);if(typeof h.then=="function")return f(r,s,eu(h),v);if(h.$$typeof===_a)return f(r,s,Pl(r,h),v);tu(r,h)}return null}function p(r,s,h,v,z){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return r=r.get(h)||null,c(s,r,""+v,z);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Vl:return r=r.get(v.key===null?h:v.key)||null,o(s,r,v,z);case ji:return r=r.get(v.key===null?h:v.key)||null,d(s,r,v,z);case Ba:return v=vn(v),p(r,s,h,v,z)}if(Xi(v)||Ri(v))return r=r.get(h)||null,m(s,r,v,z,null);if(typeof v.then=="function")return p(r,s,h,eu(v),z);if(v.$$typeof===_a)return p(r,s,h,Pl(s,v),z);tu(s,v)}return null}function y(r,s,h,v){for(var z=null,U=null,T=s,C=s=0,N=null;T!==null&&C<h.length;C++){T.index>C?(N=T,T=null):N=T.sibling;var D=f(r,T,h[C],v);if(D===null){T===null&&(T=N);break}e&&T&&D.alternate===null&&t(r,T),s=l(D,s,C),U===null?z=D:U.sibling=D,U=D,T=N}if(C===h.length)return a(r,T),ae&&ya(r,C),z;if(T===null){for(;C<h.length;C++)T=g(r,h[C],v),T!==null&&(s=l(T,s,C),U===null?z=T:U.sibling=T,U=T);return ae&&ya(r,C),z}for(T=n(T);C<h.length;C++)N=p(T,r,C,h[C],v),N!==null&&(e&&N.alternate!==null&&T.delete(N.key===null?C:N.key),s=l(N,s,C),U===null?z=N:U.sibling=N,U=N);return e&&T.forEach(function(B){return t(r,B)}),ae&&ya(r,C),z}function _(r,s,h,v){if(h==null)throw Error(x(151));for(var z=null,U=null,T=s,C=s=0,N=null,D=h.next();T!==null&&!D.done;C++,D=h.next()){T.index>C?(N=T,T=null):N=T.sibling;var B=f(r,T,D.value,v);if(B===null){T===null&&(T=N);break}e&&T&&B.alternate===null&&t(r,T),s=l(B,s,C),U===null?z=B:U.sibling=B,U=B,T=N}if(D.done)return a(r,T),ae&&ya(r,C),z;if(T===null){for(;!D.done;C++,D=h.next())D=g(r,D.value,v),D!==null&&(s=l(D,s,C),U===null?z=D:U.sibling=D,U=D);return ae&&ya(r,C),z}for(T=n(T);!D.done;C++,D=h.next())D=p(T,r,C,D.value,v),D!==null&&(e&&D.alternate!==null&&T.delete(D.key===null?C:D.key),s=l(D,s,C),U===null?z=D:U.sibling=D,U=D);return e&&T.forEach(function(J){return t(r,J)}),ae&&ya(r,C),z}function E(r,s,h,v){if(typeof h=="object"&&h!==null&&h.type===Kn&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case Vl:e:{for(var z=h.key;s!==null;){if(s.key===z){if(z=h.type,z===Kn){if(s.tag===7){a(r,s.sibling),v=i(s,h.props.children),v.return=r,r=v;break e}}else if(s.elementType===z||typeof z=="object"&&z!==null&&z.$$typeof===Ba&&vn(z)===s.type){a(r,s.sibling),v=i(s,h.props),Ui(v,h),v.return=r,r=v;break e}a(r,s);break}else t(r,s);s=s.sibling}h.type===Kn?(v=xn(h.props.children,r.mode,v,h.key),v.return=r,r=v):(v=pu(h.type,h.key,h.props,null,r.mode,v),Ui(v,h),v.return=r,r=v)}return u(r);case ji:e:{for(z=h.key;s!==null;){if(s.key===z)if(s.tag===4&&s.stateNode.containerInfo===h.containerInfo&&s.stateNode.implementation===h.implementation){a(r,s.sibling),v=i(s,h.children||[]),v.return=r,r=v;break e}else{a(r,s);break}else t(r,s);s=s.sibling}v=Ic(h,r.mode,v),v.return=r,r=v}return u(r);case Ba:return h=vn(h),E(r,s,h,v)}if(Xi(h))return y(r,s,h,v);if(Ri(h)){if(z=Ri(h),typeof z!="function")throw Error(x(150));return h=z.call(h),_(r,s,h,v)}if(typeof h.then=="function")return E(r,s,eu(h),v);if(h.$$typeof===_a)return E(r,s,Pl(r,h),v);tu(r,h)}return typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint"?(h=""+h,s!==null&&s.tag===6?(a(r,s.sibling),v=i(s,h),v.return=r,r=v):(a(r,s),v=$c(h,r.mode,v),v.return=r,r=v),u(r)):a(r,s)}return function(r,s,h,v){try{dl=0;var z=E(r,s,h,v);return ri=null,z}catch(T){if(T===zi||T===lc)throw T;var U=St(29,T,null,r.mode);return U.lanes=v,U.return=r,U}}}var zn=x0(!0),_0=x0(!1),La=!1;function Hr(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Xo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Fa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function $a(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(ce&2)!==0){var i=n.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),n.pending=t,t=Au(e),f0(e,null,a),t}return ic(e,n,t,a),Au(e)}function Fi(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,qf(e,a)}}function eo(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,l=null;if(a=a.firstBaseUpdate,a!==null){do{var u={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};l===null?i=l=u:l=l.next=u,a=a.next}while(a!==null);l===null?i=l=t:l=l.next=t}else i=l=t;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:l,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Go=!1;function $i(){if(Go){var e=oi;if(e!==null)throw e}}function Ii(e,t,a,n){Go=!1;var i=e.updateQueue;La=!1;var l=i.firstBaseUpdate,u=i.lastBaseUpdate,c=i.shared.pending;if(c!==null){i.shared.pending=null;var o=c,d=o.next;o.next=null,u===null?l=d:u.next=d,u=o;var m=e.alternate;m!==null&&(m=m.updateQueue,c=m.lastBaseUpdate,c!==u&&(c===null?m.firstBaseUpdate=d:c.next=d,m.lastBaseUpdate=o))}if(l!==null){var g=i.baseState;u=0,m=d=o=null,c=l;do{var f=c.lane&-536870913,p=f!==c.lane;if(p?(ee&f)===f:(n&f)===f){f!==0&&f===gi&&(Go=!0),m!==null&&(m=m.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var y=e,_=c;f=t;var E=a;switch(_.tag){case 1:if(y=_.payload,typeof y=="function"){g=y.call(E,g,f);break e}g=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=_.payload,f=typeof y=="function"?y.call(E,g,f):y,f==null)break e;g=Se({},g,f);break e;case 2:La=!0}}f=c.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:c.tag,payload:c.payload,callback:c.callback,next:null},m===null?(d=m=p,o=g):m=m.next=p,u|=f;if(c=c.next,c===null){if(c=i.shared.pending,c===null)break;p=c,c=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(!0);m===null&&(o=g),i.baseState=o,i.firstBaseUpdate=d,i.lastBaseUpdate=m,l===null&&(i.shared.lanes=0),cn|=u,e.lanes=u,e.memoizedState=g}}function w0(e,t){if(typeof e!="function")throw Error(x(191,e));e.call(t)}function S0(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)w0(a[e],t)}var hi=ra(null),Ru=ra(0);function Cd(e,t){e=Ca,be(Ru,e),be(hi,t),Ca=e|t.baseLanes}function Qo(){be(Ru,Ca),be(hi,hi.current)}function Ur(){Ca=Ru.current,Ke(hi),Ke(Ru)}var At=ra(null),Xt=null;function Ya(e){var t=e.alternate;be(De,De.current&1),be(At,e),Xt===null&&(t===null||hi.current!==null||t.memoizedState!==null)&&(Xt=e)}function Vo(e){be(De,De.current),be(At,e),Xt===null&&(Xt=e)}function E0(e){e.tag===22?(be(De,De.current),be(At,e),Xt===null&&(Xt=e)):ja(e)}function ja(){be(De,De.current),be(At,At.current)}function wt(e){Ke(At),Xt===e&&(Xt=null),Ke(De)}var De=ra(0);function Hu(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||sr(a)||dr(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Na=0,W=null,pe=null,He=null,Uu=!1,si=!1,Mn=!1,Bu=0,fl=0,di=null,Yh=0;function Ae(){throw Error(x(321))}function Br(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!kt(e[a],t[a]))return!1;return!0}function Lr(e,t,a,n,i,l){return Na=l,W=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,X.H=e===null||e.memoizedState===null?tp:Wr,Mn=!1,l=a(n,i),Mn=!1,si&&(l=z0(t,a,n,i)),T0(e),l}function T0(e){X.H=pl;var t=pe!==null&&pe.next!==null;if(Na=0,He=pe=W=null,Uu=!1,fl=0,di=null,t)throw Error(x(300));e===null||Le||(e=e.dependencies,e!==null&&Du(e)&&(Le=!0))}function z0(e,t,a,n){W=e;var i=0;do{if(si&&(di=null),fl=0,si=!1,25<=i)throw Error(x(301));if(i+=1,He=pe=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}X.H=ap,l=t(a,n)}while(si);return l}function jh(){var e=X.H,t=e.useState()[0];return t=typeof t.then=="function"?zl(t):t,e=e.useState()[0],(pe!==null?pe.memoizedState:null)!==e&&(W.flags|=1024),t}function qr(){var e=Bu!==0;return Bu=0,e}function Yr(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function jr(e){if(Uu){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Uu=!1}Na=0,He=pe=W=null,si=!1,fl=Bu=0,di=null}function ct(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return He===null?W.memoizedState=He=e:He=He.next=e,He}function Oe(){if(pe===null){var e=W.alternate;e=e!==null?e.memoizedState:null}else e=pe.next;var t=He===null?W.memoizedState:He.next;if(t!==null)He=t,pe=e;else{if(e===null)throw W.alternate===null?Error(x(467)):Error(x(310));pe=e,e={memoizedState:pe.memoizedState,baseState:pe.baseState,baseQueue:pe.baseQueue,queue:pe.queue,next:null},He===null?W.memoizedState=He=e:He=He.next=e}return He}function uc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function zl(e){var t=fl;return fl+=1,di===null&&(di=[]),e=y0(di,e,t),t=W,(He===null?t.memoizedState:He.next)===null&&(t=t.alternate,X.H=t===null||t.memoizedState===null?tp:Wr),e}function cc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return zl(e);if(e.$$typeof===_a)return Pe(e)}throw Error(x(438,String(e)))}function Xr(e){var t=null,a=W.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=W.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=uc(),W.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=zg;return t.index++,a}function ka(e,t){return typeof t=="function"?t(e):t}function gu(e){var t=Oe();return Gr(t,pe,e)}function Gr(e,t,a){var n=e.queue;if(n===null)throw Error(x(311));n.lastRenderedReducer=a;var i=e.baseQueue,l=n.pending;if(l!==null){if(i!==null){var u=i.next;i.next=l.next,l.next=u}t.baseQueue=i=l,n.pending=null}if(l=e.baseState,i===null)e.memoizedState=l;else{t=i.next;var c=u=null,o=null,d=t,m=!1;do{var g=d.lane&-536870913;if(g!==d.lane?(ee&g)===g:(Na&g)===g){var f=d.revertLane;if(f===0)o!==null&&(o=o.next={lane:0,revertLane:0,gesture:null,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),g===gi&&(m=!0);else if((Na&f)===f){d=d.next,f===gi&&(m=!0);continue}else g={lane:0,revertLane:d.revertLane,gesture:null,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null},o===null?(c=o=g,u=l):o=o.next=g,W.lanes|=f,cn|=f;g=d.action,Mn&&a(l,g),l=d.hasEagerState?d.eagerState:a(l,g)}else f={lane:g,revertLane:d.revertLane,gesture:d.gesture,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null},o===null?(c=o=f,u=l):o=o.next=f,W.lanes|=g,cn|=g;d=d.next}while(d!==null&&d!==t);if(o===null?u=l:o.next=c,!kt(l,e.memoizedState)&&(Le=!0,m&&(a=oi,a!==null)))throw a;e.memoizedState=l,e.baseState=u,e.baseQueue=o,n.lastRenderedState=l}return i===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function to(e){var t=Oe(),a=t.queue;if(a===null)throw Error(x(311));a.lastRenderedReducer=e;var n=a.dispatch,i=a.pending,l=t.memoizedState;if(i!==null){a.pending=null;var u=i=i.next;do l=e(l,u.action),u=u.next;while(u!==i);kt(l,t.memoizedState)||(Le=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),a.lastRenderedState=l}return[l,n]}function M0(e,t,a){var n=W,i=Oe(),l=ae;if(l){if(a===void 0)throw Error(x(407));a=a()}else a=t();var u=!kt((pe||i).memoizedState,a);if(u&&(i.memoizedState=a,Le=!0),i=i.queue,Qr(A0.bind(null,n,i,e),[e]),i.getSnapshot!==t||u||He!==null&&He.memoizedState.tag&1){if(n.flags|=2048,vi(9,{destroy:void 0},k0.bind(null,n,i,a,t),null),he===null)throw Error(x(349));l||(Na&127)!==0||N0(n,t,a)}return a}function N0(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=W.updateQueue,t===null?(t=uc(),W.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function k0(e,t,a,n){t.value=a,t.getSnapshot=n,C0(t)&&D0(e)}function A0(e,t,a){return a(function(){C0(t)&&D0(e)})}function C0(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!kt(e,a)}catch{return!0}}function D0(e){var t=Dn(e,2);t!==null&&gt(t,e,2)}function Zo(e){var t=ct();if(typeof e=="function"){var a=e;if(e=a(),Mn){Ga(!0);try{a()}finally{Ga(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ka,lastRenderedState:e},t}function O0(e,t,a,n){return e.baseState=a,Gr(e,pe,typeof n=="function"?n:ka)}function Xh(e,t,a,n,i){if(rc(e))throw Error(x(485));if(e=t.action,e!==null){var l={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){l.listeners.push(u)}};X.T!==null?a(!0):l.isTransition=!1,n(l),a=t.pending,a===null?(l.next=t.pending=l,R0(t,l)):(l.next=a.next,t.pending=a.next=l)}}function R0(e,t){var a=t.action,n=t.payload,i=e.state;if(t.isTransition){var l=X.T,u={};X.T=u;try{var c=a(i,n),o=X.S;o!==null&&o(u,c),Dd(e,t,c)}catch(d){Ko(e,t,d)}finally{l!==null&&u.types!==null&&(l.types=u.types),X.T=l}}else try{l=a(i,n),Dd(e,t,l)}catch(d){Ko(e,t,d)}}function Dd(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Od(e,t,n)},function(n){return Ko(e,t,n)}):Od(e,t,a)}function Od(e,t,a){t.status="fulfilled",t.value=a,H0(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,R0(e,a)))}function Ko(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,H0(t),t=t.next;while(t!==n)}e.action=null}function H0(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function U0(e,t){return t}function Rd(e,t){if(ae){var a=he.formState;if(a!==null){e:{var n=W;if(ae){if(we){t:{for(var i=we,l=jt;i.nodeType!==8;){if(!l){i=null;break t}if(i=Gt(i.nextSibling),i===null){i=null;break t}}l=i.data,i=l==="F!"||l==="F"?i:null}if(i){we=Gt(i.nextSibling),n=i.data==="F!";break e}}ln(n)}n=!1}n&&(t=a[0])}}return a=ct(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:U0,lastRenderedState:t},a.queue=n,a=I0.bind(null,W,n),n.dispatch=a,n=Zo(!1),l=Jr.bind(null,W,!1,n.queue),n=ct(),i={state:t,dispatch:null,action:e,pending:null},n.queue=i,a=Xh.bind(null,W,i,l,a),i.dispatch=a,n.memoizedState=e,[t,a,!1]}function Hd(e){var t=Oe();return B0(t,pe,e)}function B0(e,t,a){if(t=Gr(e,t,U0)[0],e=gu(ka)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=zl(t)}catch(u){throw u===zi?lc:u}else n=t;t=Oe();var i=t.queue,l=i.dispatch;return a!==t.memoizedState&&(W.flags|=2048,vi(9,{destroy:void 0},Gh.bind(null,i,a),null)),[n,l,e]}function Gh(e,t){e.action=t}function Ud(e){var t=Oe(),a=pe;if(a!==null)return B0(t,a,e);Oe(),t=t.memoizedState,a=Oe();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function vi(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=W.updateQueue,t===null&&(t=uc(),W.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function L0(){return Oe().memoizedState}function hu(e,t,a,n){var i=ct();W.flags|=e,i.memoizedState=vi(1|t,{destroy:void 0},a,n===void 0?null:n)}function oc(e,t,a,n){var i=Oe();n=n===void 0?null:n;var l=i.memoizedState.inst;pe!==null&&n!==null&&Br(n,pe.memoizedState.deps)?i.memoizedState=vi(t,l,a,n):(W.flags|=e,i.memoizedState=vi(1|t,l,a,n))}function Bd(e,t){hu(8390656,8,e,t)}function Qr(e,t){oc(2048,8,e,t)}function Qh(e){W.flags|=4;var t=W.updateQueue;if(t===null)t=uc(),W.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function q0(e){var t=Oe().memoizedState;return Qh({ref:t,nextImpl:e}),function(){if((ce&2)!==0)throw Error(x(440));return t.impl.apply(void 0,arguments)}}function Y0(e,t){return oc(4,2,e,t)}function j0(e,t){return oc(4,4,e,t)}function X0(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function G0(e,t,a){a=a!=null?a.concat([e]):null,oc(4,4,X0.bind(null,t,e),a)}function Vr(){}function Q0(e,t){var a=Oe();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&Br(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function V0(e,t){var a=Oe();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&Br(t,n[1]))return n[0];if(n=e(),Mn){Ga(!0);try{e()}finally{Ga(!1)}}return a.memoizedState=[n,t],n}function Zr(e,t,a){return a===void 0||(Na&1073741824)!==0&&(ee&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=Op(),W.lanes|=e,cn|=e,a)}function Z0(e,t,a,n){return kt(a,t)?a:hi.current!==null?(e=Zr(e,a,n),kt(e,t)||(Le=!0),e):(Na&42)===0||(Na&1073741824)!==0&&(ee&261930)===0?(Le=!0,e.memoizedState=a):(e=Op(),W.lanes|=e,cn|=e,t)}function K0(e,t,a,n,i){var l=oe.p;oe.p=l!==0&&8>l?l:8;var u=X.T,c={};X.T=c,Jr(e,!1,t,a);try{var o=i(),d=X.S;if(d!==null&&d(c,o),o!==null&&typeof o=="object"&&typeof o.then=="function"){var m=qh(o,n);Pi(e,t,m,Nt(e))}else Pi(e,t,n,Nt(e))}catch(g){Pi(e,t,{then:function(){},status:"rejected",reason:g},Nt())}finally{oe.p=l,u!==null&&c.types!==null&&(u.types=c.types),X.T=u}}function Vh(){}function Jo(e,t,a,n){if(e.tag!==5)throw Error(x(476));var i=J0(e).queue;K0(e,i,t,yn,a===null?Vh:function(){return W0(e),a(n)})}function J0(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:yn,baseState:yn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ka,lastRenderedState:yn},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ka,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function W0(e){var t=J0(e);t.next===null&&(t=e.alternate.memoizedState),Pi(e,t.next.queue,{},Nt())}function Kr(){return Pe(hl)}function F0(){return Oe().memoizedState}function $0(){return Oe().memoizedState}function Zh(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Nt();e=Fa(a);var n=$a(t,e,a);n!==null&&(gt(n,t,a),Fi(n,t,a)),t={cache:Dr()},e.payload=t;return}t=t.return}}function Kh(e,t,a){var n=Nt();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},rc(e)?P0(t,a):(a=Nr(e,t,a,n),a!==null&&(gt(a,e,n),ep(a,t,n)))}function I0(e,t,a){var n=Nt();Pi(e,t,a,n)}function Pi(e,t,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(rc(e))P0(t,i);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var u=t.lastRenderedState,c=l(u,a);if(i.hasEagerState=!0,i.eagerState=c,kt(c,u))return ic(e,t,i,0),he===null&&nc(),!1}catch{}if(a=Nr(e,t,i,n),a!==null)return gt(a,e,n),ep(a,t,n),!0}return!1}function Jr(e,t,a,n){if(n={lane:2,revertLane:ns(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},rc(e)){if(t)throw Error(x(479))}else t=Nr(e,a,n,2),t!==null&&gt(t,e,2)}function rc(e){var t=e.alternate;return e===W||t!==null&&t===W}function P0(e,t){si=Uu=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function ep(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,qf(e,a)}}var pl={readContext:Pe,use:cc,useCallback:Ae,useContext:Ae,useEffect:Ae,useImperativeHandle:Ae,useLayoutEffect:Ae,useInsertionEffect:Ae,useMemo:Ae,useReducer:Ae,useRef:Ae,useState:Ae,useDebugValue:Ae,useDeferredValue:Ae,useTransition:Ae,useSyncExternalStore:Ae,useId:Ae,useHostTransitionStatus:Ae,useFormState:Ae,useActionState:Ae,useOptimistic:Ae,useMemoCache:Ae,useCacheRefresh:Ae};pl.useEffectEvent=Ae;var tp={readContext:Pe,use:cc,useCallback:function(e,t){return ct().memoizedState=[e,t===void 0?null:t],e},useContext:Pe,useEffect:Bd,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,hu(4194308,4,X0.bind(null,t,e),a)},useLayoutEffect:function(e,t){return hu(4194308,4,e,t)},useInsertionEffect:function(e,t){hu(4,2,e,t)},useMemo:function(e,t){var a=ct();t=t===void 0?null:t;var n=e();if(Mn){Ga(!0);try{e()}finally{Ga(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=ct();if(a!==void 0){var i=a(t);if(Mn){Ga(!0);try{a(t)}finally{Ga(!1)}}}else i=t;return n.memoizedState=n.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},n.queue=e,e=e.dispatch=Kh.bind(null,W,e),[n.memoizedState,e]},useRef:function(e){var t=ct();return e={current:e},t.memoizedState=e},useState:function(e){e=Zo(e);var t=e.queue,a=I0.bind(null,W,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Vr,useDeferredValue:function(e,t){var a=ct();return Zr(a,e,t)},useTransition:function(){var e=Zo(!1);return e=K0.bind(null,W,e.queue,!0,!1),ct().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=W,i=ct();if(ae){if(a===void 0)throw Error(x(407));a=a()}else{if(a=t(),he===null)throw Error(x(349));(ee&127)!==0||N0(n,t,a)}i.memoizedState=a;var l={value:a,getSnapshot:t};return i.queue=l,Bd(A0.bind(null,n,l,e),[e]),n.flags|=2048,vi(9,{destroy:void 0},k0.bind(null,n,l,a,t),null),a},useId:function(){var e=ct(),t=he.identifierPrefix;if(ae){var a=ua,n=la;a=(n&~(1<<32-Mt(n)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Bu++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=Yh++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Kr,useFormState:Rd,useActionState:Rd,useOptimistic:function(e){var t=ct();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Jr.bind(null,W,!0,a),a.dispatch=t,[e,t]},useMemoCache:Xr,useCacheRefresh:function(){return ct().memoizedState=Zh.bind(null,W)},useEffectEvent:function(e){var t=ct(),a={impl:e};return t.memoizedState=a,function(){if((ce&2)!==0)throw Error(x(440));return a.impl.apply(void 0,arguments)}}},Wr={readContext:Pe,use:cc,useCallback:Q0,useContext:Pe,useEffect:Qr,useImperativeHandle:G0,useInsertionEffect:Y0,useLayoutEffect:j0,useMemo:V0,useReducer:gu,useRef:L0,useState:function(){return gu(ka)},useDebugValue:Vr,useDeferredValue:function(e,t){var a=Oe();return Z0(a,pe.memoizedState,e,t)},useTransition:function(){var e=gu(ka)[0],t=Oe().memoizedState;return[typeof e=="boolean"?e:zl(e),t]},useSyncExternalStore:M0,useId:F0,useHostTransitionStatus:Kr,useFormState:Hd,useActionState:Hd,useOptimistic:function(e,t){var a=Oe();return O0(a,pe,e,t)},useMemoCache:Xr,useCacheRefresh:$0};Wr.useEffectEvent=q0;var ap={readContext:Pe,use:cc,useCallback:Q0,useContext:Pe,useEffect:Qr,useImperativeHandle:G0,useInsertionEffect:Y0,useLayoutEffect:j0,useMemo:V0,useReducer:to,useRef:L0,useState:function(){return to(ka)},useDebugValue:Vr,useDeferredValue:function(e,t){var a=Oe();return pe===null?Zr(a,e,t):Z0(a,pe.memoizedState,e,t)},useTransition:function(){var e=to(ka)[0],t=Oe().memoizedState;return[typeof e=="boolean"?e:zl(e),t]},useSyncExternalStore:M0,useId:F0,useHostTransitionStatus:Kr,useFormState:Ud,useActionState:Ud,useOptimistic:function(e,t){var a=Oe();return pe!==null?O0(a,pe,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Xr,useCacheRefresh:$0};ap.useEffectEvent=q0;function ao(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:Se({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Wo={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Nt(),i=Fa(n);i.payload=t,a!=null&&(i.callback=a),t=$a(e,i,n),t!==null&&(gt(t,e,n),Fi(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Nt(),i=Fa(n);i.tag=1,i.payload=t,a!=null&&(i.callback=a),t=$a(e,i,n),t!==null&&(gt(t,e,n),Fi(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Nt(),n=Fa(a);n.tag=2,t!=null&&(n.callback=t),t=$a(e,n,a),t!==null&&(gt(t,e,a),Fi(t,e,a))}};function Ld(e,t,a,n,i,l,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,l,u):t.prototype&&t.prototype.isPureReactComponent?!ol(a,n)||!ol(i,l):!0}function qd(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&Wo.enqueueReplaceState(t,t.state,null)}function Nn(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=Se({},a));for(var i in e)a[i]===void 0&&(a[i]=e[i])}return a}function np(e){ku(e)}function ip(e){console.error(e)}function lp(e){ku(e)}function Lu(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function Yd(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Fo(e,t,a){return a=Fa(a),a.tag=3,a.payload={element:null},a.callback=function(){Lu(e,t)},a}function up(e){return e=Fa(e),e.tag=3,e}function cp(e,t,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var l=n.value;e.payload=function(){return i(l)},e.callback=function(){Yd(t,a,n)}}var u=a.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){Yd(t,a,n),typeof i!="function"&&(Ia===null?Ia=new Set([this]):Ia.add(this));var c=n.stack;this.componentDidCatch(n.value,{componentStack:c!==null?c:""})})}function Jh(e,t,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&Ti(t,a,i,!0),a=At.current,a!==null){switch(a.tag){case 31:case 13:return Xt===null?Gu():a.alternate===null&&Ce===0&&(Ce=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===Ou?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),mo(e,n,i)),!1;case 22:return a.flags|=65536,n===Ou?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),mo(e,n,i)),!1}throw Error(x(435,a.tag))}return mo(e,n,i),Gu(),!1}if(ae)return t=At.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,n!==Bo&&(e=Error(x(422),{cause:n}),sl(Yt(e,a)))):(n!==Bo&&(t=Error(x(423),{cause:n}),sl(Yt(t,a))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,n=Yt(n,a),i=Fo(e.stateNode,n,i),eo(e,i),Ce!==4&&(Ce=2)),!1;var l=Error(x(520),{cause:n});if(l=Yt(l,a),al===null?al=[l]:al.push(l),Ce!==4&&(Ce=2),t===null)return!0;n=Yt(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=i&-i,a.lanes|=e,e=Fo(a.stateNode,n,e),eo(a,e),!1;case 1:if(t=a.type,l=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&(Ia===null||!Ia.has(l))))return a.flags|=65536,i&=-i,a.lanes|=i,i=up(i),cp(i,e,a,n),eo(a,i),!1}a=a.return}while(a!==null);return!1}var Fr=Error(x(461)),Le=!1;function Fe(e,t,a,n){t.child=e===null?_0(t,null,a,n):zn(t,e.child,a,n)}function jd(e,t,a,n,i){a=a.render;var l=t.ref;if("ref"in n){var u={};for(var c in n)c!=="ref"&&(u[c]=n[c])}else u=n;return Tn(t),n=Lr(e,t,a,u,l,i),c=qr(),e!==null&&!Le?(Yr(e,t,i),Aa(e,t,i)):(ae&&c&&Ar(t),t.flags|=1,Fe(e,t,n,i),t.child)}function Xd(e,t,a,n,i){if(e===null){var l=a.type;return typeof l=="function"&&!kr(l)&&l.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=l,op(e,t,l,n,i)):(e=pu(a.type,null,n,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!$r(e,i)){var u=l.memoizedProps;if(a=a.compare,a=a!==null?a:ol,a(u,n)&&e.ref===t.ref)return Aa(e,t,i)}return t.flags|=1,e=Ea(l,n),e.ref=t.ref,e.return=t,t.child=e}function op(e,t,a,n,i){if(e!==null){var l=e.memoizedProps;if(ol(l,n)&&e.ref===t.ref)if(Le=!1,t.pendingProps=n=l,$r(e,i))(e.flags&131072)!==0&&(Le=!0);else return t.lanes=e.lanes,Aa(e,t,i)}return $o(e,t,a,n,i)}function rp(e,t,a,n){var i=n.children,l=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(l=l!==null?l.baseLanes|a:a,e!==null){for(n=t.child=e.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~l}else n=0,t.child=null;return Gd(e,t,l,a,n)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&mu(t,l!==null?l.cachePool:null),l!==null?Cd(t,l):Qo(),E0(t);else return n=t.lanes=536870912,Gd(e,t,l!==null?l.baseLanes|a:a,a,n)}else l!==null?(mu(t,l.cachePool),Cd(t,l),ja(t),t.memoizedState=null):(e!==null&&mu(t,null),Qo(),ja(t));return Fe(e,t,i,a),t.child}function Qi(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Gd(e,t,a,n,i){var l=Or();return l=l===null?null:{parent:Be._currentValue,pool:l},t.memoizedState={baseLanes:a,cachePool:l},e!==null&&mu(t,null),Qo(),E0(t),e!==null&&Ti(e,t,n,!0),t.childLanes=i,null}function vu(e,t){return t=qu({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Qd(e,t,a){return zn(t,e.child,null,a),e=vu(t,t.pendingProps),e.flags|=2,wt(t),t.memoizedState=null,e}function Wh(e,t,a){var n=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ae){if(n.mode==="hidden")return e=vu(t,n),t.lanes=536870912,Qi(null,e);if(Vo(t),(e=we)?(e=tm(e,jt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:nn!==null?{id:la,overflow:ua}:null,retryLane:536870912,hydrationErrors:null},a=m0(e),a.return=t,t.child=a,Ie=t,we=null)):e=null,e===null)throw ln(t);return t.lanes=536870912,null}return vu(t,n)}var l=e.memoizedState;if(l!==null){var u=l.dehydrated;if(Vo(t),i)if(t.flags&256)t.flags&=-257,t=Qd(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(x(558));else if(Le||Ti(e,t,a,!1),i=(a&e.childLanes)!==0,Le||i){if(n=he,n!==null&&(u=Yf(n,a),u!==0&&u!==l.retryLane))throw l.retryLane=u,Dn(e,u),gt(n,e,u),Fr;Gu(),t=Qd(e,t,a)}else e=l.treeContext,we=Gt(u.nextSibling),Ie=t,ae=!0,Wa=null,jt=!1,e!==null&&h0(t,e),t=vu(t,n),t.flags|=4096;return t}return e=Ea(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function bu(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(x(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function $o(e,t,a,n,i){return Tn(t),a=Lr(e,t,a,n,void 0,i),n=qr(),e!==null&&!Le?(Yr(e,t,i),Aa(e,t,i)):(ae&&n&&Ar(t),t.flags|=1,Fe(e,t,a,i),t.child)}function Vd(e,t,a,n,i,l){return Tn(t),t.updateQueue=null,a=z0(t,n,a,i),T0(e),n=qr(),e!==null&&!Le?(Yr(e,t,l),Aa(e,t,l)):(ae&&n&&Ar(t),t.flags|=1,Fe(e,t,a,l),t.child)}function Zd(e,t,a,n,i){if(Tn(t),t.stateNode===null){var l=ti,u=a.contextType;typeof u=="object"&&u!==null&&(l=Pe(u)),l=new a(n,l),t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=Wo,t.stateNode=l,l._reactInternals=t,l=t.stateNode,l.props=n,l.state=t.memoizedState,l.refs={},Hr(t),u=a.contextType,l.context=typeof u=="object"&&u!==null?Pe(u):ti,l.state=t.memoizedState,u=a.getDerivedStateFromProps,typeof u=="function"&&(ao(t,a,u,n),l.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(u=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),u!==l.state&&Wo.enqueueReplaceState(l,l.state,null),Ii(t,n,l,i),$i(),l.state=t.memoizedState),typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){l=t.stateNode;var c=t.memoizedProps,o=Nn(a,c);l.props=o;var d=l.context,m=a.contextType;u=ti,typeof m=="object"&&m!==null&&(u=Pe(m));var g=a.getDerivedStateFromProps;m=typeof g=="function"||typeof l.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,m||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(c||d!==u)&&qd(t,l,n,u),La=!1;var f=t.memoizedState;l.state=f,Ii(t,n,l,i),$i(),d=t.memoizedState,c||f!==d||La?(typeof g=="function"&&(ao(t,a,g,n),d=t.memoizedState),(o=La||Ld(t,a,o,n,f,d,u))?(m||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=d),l.props=n,l.state=d,l.context=u,n=o):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{l=t.stateNode,Xo(e,t),u=t.memoizedProps,m=Nn(a,u),l.props=m,g=t.pendingProps,f=l.context,d=a.contextType,o=ti,typeof d=="object"&&d!==null&&(o=Pe(d)),c=a.getDerivedStateFromProps,(d=typeof c=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(u!==g||f!==o)&&qd(t,l,n,o),La=!1,f=t.memoizedState,l.state=f,Ii(t,n,l,i),$i();var p=t.memoizedState;u!==g||f!==p||La||e!==null&&e.dependencies!==null&&Du(e.dependencies)?(typeof c=="function"&&(ao(t,a,c,n),p=t.memoizedState),(m=La||Ld(t,a,m,n,f,p,o)||e!==null&&e.dependencies!==null&&Du(e.dependencies))?(d||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(n,p,o),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(n,p,o)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||u===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=p),l.props=n,l.state=p,l.context=o,n=m):(typeof l.componentDidUpdate!="function"||u===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),n=!1)}return l=n,bu(e,t),n=(t.flags&128)!==0,l||n?(l=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:l.render(),t.flags|=1,e!==null&&n?(t.child=zn(t,e.child,null,i),t.child=zn(t,null,a,i)):Fe(e,t,a,i),t.memoizedState=l.state,e=t.child):e=Aa(e,t,i),e}function Kd(e,t,a,n){return En(),t.flags|=256,Fe(e,t,a,n),t.child}var no={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function io(e){return{baseLanes:e,cachePool:b0()}}function lo(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Et),e}function sp(e,t,a){var n=t.pendingProps,i=!1,l=(t.flags&128)!==0,u;if((u=l)||(u=e!==null&&e.memoizedState===null?!1:(De.current&2)!==0),u&&(i=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if(ae){if(i?Ya(t):ja(t),(e=we)?(e=tm(e,jt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:nn!==null?{id:la,overflow:ua}:null,retryLane:536870912,hydrationErrors:null},a=m0(e),a.return=t,t.child=a,Ie=t,we=null)):e=null,e===null)throw ln(t);return dr(e)?t.lanes=32:t.lanes=536870912,null}var c=n.children;return n=n.fallback,i?(ja(t),i=t.mode,c=qu({mode:"hidden",children:c},i),n=xn(n,i,a,null),c.return=t,n.return=t,c.sibling=n,t.child=c,n=t.child,n.memoizedState=io(a),n.childLanes=lo(e,u,a),t.memoizedState=no,Qi(null,n)):(Ya(t),Io(t,c))}var o=e.memoizedState;if(o!==null&&(c=o.dehydrated,c!==null)){if(l)t.flags&256?(Ya(t),t.flags&=-257,t=uo(e,t,a)):t.memoizedState!==null?(ja(t),t.child=e.child,t.flags|=128,t=null):(ja(t),c=n.fallback,i=t.mode,n=qu({mode:"visible",children:n.children},i),c=xn(c,i,a,null),c.flags|=2,n.return=t,c.return=t,n.sibling=c,t.child=n,zn(t,e.child,null,a),n=t.child,n.memoizedState=io(a),n.childLanes=lo(e,u,a),t.memoizedState=no,t=Qi(null,n));else if(Ya(t),dr(c)){if(u=c.nextSibling&&c.nextSibling.dataset,u)var d=u.dgst;u=d,n=Error(x(419)),n.stack="",n.digest=u,sl({value:n,source:null,stack:null}),t=uo(e,t,a)}else if(Le||Ti(e,t,a,!1),u=(a&e.childLanes)!==0,Le||u){if(u=he,u!==null&&(n=Yf(u,a),n!==0&&n!==o.retryLane))throw o.retryLane=n,Dn(e,n),gt(u,e,n),Fr;sr(c)||Gu(),t=uo(e,t,a)}else sr(c)?(t.flags|=192,t.child=e.child,t=null):(e=o.treeContext,we=Gt(c.nextSibling),Ie=t,ae=!0,Wa=null,jt=!1,e!==null&&h0(t,e),t=Io(t,n.children),t.flags|=4096);return t}return i?(ja(t),c=n.fallback,i=t.mode,o=e.child,d=o.sibling,n=Ea(o,{mode:"hidden",children:n.children}),n.subtreeFlags=o.subtreeFlags&65011712,d!==null?c=Ea(d,c):(c=xn(c,i,a,null),c.flags|=2),c.return=t,n.return=t,n.sibling=c,t.child=n,Qi(null,n),n=t.child,c=e.child.memoizedState,c===null?c=io(a):(i=c.cachePool,i!==null?(o=Be._currentValue,i=i.parent!==o?{parent:o,pool:o}:i):i=b0(),c={baseLanes:c.baseLanes|a,cachePool:i}),n.memoizedState=c,n.childLanes=lo(e,u,a),t.memoizedState=no,Qi(e.child,n)):(Ya(t),a=e.child,e=a.sibling,a=Ea(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=a,t.memoizedState=null,a)}function Io(e,t){return t=qu({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function qu(e,t){return e=St(22,e,null,t),e.lanes=0,e}function uo(e,t,a){return zn(t,e.child,null,a),e=Io(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Jd(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),qo(e.return,t,a)}function co(e,t,a,n,i,l){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:l}:(u.isBackwards=t,u.rendering=null,u.renderingStartTime=0,u.last=n,u.tail=a,u.tailMode=i,u.treeForkCount=l)}function dp(e,t,a){var n=t.pendingProps,i=n.revealOrder,l=n.tail;n=n.children;var u=De.current,c=(u&2)!==0;if(c?(u=u&1|2,t.flags|=128):u&=1,be(De,u),Fe(e,t,n,a),n=ae?rl:0,!c&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Jd(e,a,t);else if(e.tag===19)Jd(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"forwards":for(a=t.child,i=null;a!==null;)e=a.alternate,e!==null&&Hu(e)===null&&(i=a),a=a.sibling;a=i,a===null?(i=t.child,t.child=null):(i=a.sibling,a.sibling=null),co(t,!1,i,a,l,n);break;case"backwards":case"unstable_legacy-backwards":for(a=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Hu(e)===null){t.child=i;break}e=i.sibling,i.sibling=a,a=i,i=e}co(t,!0,a,null,l,n);break;case"together":co(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function Aa(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),cn|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Ti(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(x(153));if(t.child!==null){for(e=t.child,a=Ea(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Ea(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function $r(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Du(e)))}function Fh(e,t,a){switch(t.tag){case 3:Tu(t,t.stateNode.containerInfo),qa(t,Be,e.memoizedState.cache),En();break;case 27:case 5:zo(t);break;case 4:Tu(t,t.stateNode.containerInfo);break;case 10:qa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Vo(t),null;break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(Ya(t),t.flags|=128,null):(a&t.child.childLanes)!==0?sp(e,t,a):(Ya(t),e=Aa(e,t,a),e!==null?e.sibling:null);Ya(t);break;case 19:var i=(e.flags&128)!==0;if(n=(a&t.childLanes)!==0,n||(Ti(e,t,a,!1),n=(a&t.childLanes)!==0),i){if(n)return dp(e,t,a);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),be(De,De.current),n)break;return null;case 22:return t.lanes=0,rp(e,t,a,t.pendingProps);case 24:qa(t,Be,e.memoizedState.cache)}return Aa(e,t,a)}function fp(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Le=!0;else{if(!$r(e,a)&&(t.flags&128)===0)return Le=!1,Fh(e,t,a);Le=(e.flags&131072)!==0}else Le=!1,ae&&(t.flags&1048576)!==0&&g0(t,rl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=vn(t.elementType),t.type=e,typeof e=="function")kr(e)?(n=Nn(e,n),t.tag=1,t=Zd(null,t,e,n,a)):(t.tag=0,t=$o(null,t,e,n,a));else{if(e!=null){var i=e.$$typeof;if(i===gr){t.tag=11,t=jd(null,t,e,n,a);break e}else if(i===hr){t.tag=14,t=Xd(null,t,e,n,a);break e}}throw t=Eo(e)||e,Error(x(306,t,""))}}return t;case 0:return $o(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,i=Nn(n,t.pendingProps),Zd(e,t,n,i,a);case 3:e:{if(Tu(t,t.stateNode.containerInfo),e===null)throw Error(x(387));n=t.pendingProps;var l=t.memoizedState;i=l.element,Xo(e,t),Ii(t,n,null,a);var u=t.memoizedState;if(n=u.cache,qa(t,Be,n),n!==l.cache&&Yo(t,[Be],a,!0),$i(),n=u.element,l.isDehydrated)if(l={element:n,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){t=Kd(e,t,n,a);break e}else if(n!==i){i=Yt(Error(x(424)),t),sl(i),t=Kd(e,t,n,a);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,we=Gt(e.firstChild),Ie=t,ae=!0,Wa=null,jt=!0,a=_0(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(En(),n===i){t=Aa(e,t,a);break e}Fe(e,t,n,a)}t=t.child}return t;case 26:return bu(e,t),e===null?(a=vf(t.type,null,t.pendingProps,null))?t.memoizedState=a:ae||(a=t.type,e=t.pendingProps,n=Ku(Ja.current).createElement(a),n[$e]=t,n[ht]=e,et(n,a,e),Ze(n),t.stateNode=n):t.memoizedState=vf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return zo(t),e===null&&ae&&(n=t.stateNode=am(t.type,t.pendingProps,Ja.current),Ie=t,jt=!0,i=we,rn(t.type)?(fr=i,we=Gt(n.firstChild)):we=i),Fe(e,t,t.pendingProps.children,a),bu(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ae&&((i=n=we)&&(n=Ev(n,t.type,t.pendingProps,jt),n!==null?(t.stateNode=n,Ie=t,we=Gt(n.firstChild),jt=!1,i=!0):i=!1),i||ln(t)),zo(t),i=t.type,l=t.pendingProps,u=e!==null?e.memoizedProps:null,n=l.children,or(i,l)?n=null:u!==null&&or(i,u)&&(t.flags|=32),t.memoizedState!==null&&(i=Lr(e,t,jh,null,null,a),hl._currentValue=i),bu(e,t),Fe(e,t,n,a),t.child;case 6:return e===null&&ae&&((e=a=we)&&(a=Tv(a,t.pendingProps,jt),a!==null?(t.stateNode=a,Ie=t,we=null,e=!0):e=!1),e||ln(t)),null;case 13:return sp(e,t,a);case 4:return Tu(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=zn(t,null,n,a):Fe(e,t,n,a),t.child;case 11:return jd(e,t,t.type,t.pendingProps,a);case 7:return Fe(e,t,t.pendingProps,a),t.child;case 8:return Fe(e,t,t.pendingProps.children,a),t.child;case 12:return Fe(e,t,t.pendingProps.children,a),t.child;case 10:return n=t.pendingProps,qa(t,t.type,n.value),Fe(e,t,n.children,a),t.child;case 9:return i=t.type._context,n=t.pendingProps.children,Tn(t),i=Pe(i),n=n(i),t.flags|=1,Fe(e,t,n,a),t.child;case 14:return Xd(e,t,t.type,t.pendingProps,a);case 15:return op(e,t,t.type,t.pendingProps,a);case 19:return dp(e,t,a);case 31:return Wh(e,t,a);case 22:return rp(e,t,a,t.pendingProps);case 24:return Tn(t),n=Pe(Be),e===null?(i=Or(),i===null&&(i=he,l=Dr(),i.pooledCache=l,l.refCount++,l!==null&&(i.pooledCacheLanes|=a),i=l),t.memoizedState={parent:n,cache:i},Hr(t),qa(t,Be,i)):((e.lanes&a)!==0&&(Xo(e,t),Ii(t,null,null,a),$i()),i=e.memoizedState,l=t.memoizedState,i.parent!==n?(i={parent:n,cache:n},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),qa(t,Be,n)):(n=l.cache,qa(t,Be,n),n!==i.cache&&Yo(t,[Be],a,!0))),Fe(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(x(156,t.tag))}function ga(e){e.flags|=4}function oo(e,t,a,n,i){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(Up())e.flags|=8192;else throw wn=Ou,Rr}else e.flags&=-16777217}function Wd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!lm(t))if(Up())e.flags|=8192;else throw wn=Ou,Rr}function au(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Bf():536870912,e.lanes|=t,bi|=t)}function Bi(e,t){if(!ae)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function _e(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var i=e.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&65011712,n|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function $h(e,t,a){var n=t.pendingProps;switch(Cr(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _e(t),null;case 1:return _e(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ta(Be),fi(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Gn(t)?ga(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Pc())),_e(t),null;case 26:var i=t.type,l=t.memoizedState;return e===null?(ga(t),l!==null?(_e(t),Wd(t,l)):(_e(t),oo(t,i,null,n,a))):l?l!==e.memoizedState?(ga(t),_e(t),Wd(t,l)):(_e(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&ga(t),_e(t),oo(t,i,e,n,a)),null;case 27:if(zu(t),a=Ja.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&ga(t);else{if(!n){if(t.stateNode===null)throw Error(x(166));return _e(t),null}e=oa.current,Gn(t)?Ed(t,e):(e=am(i,n,a),t.stateNode=e,ga(t))}return _e(t),null;case 5:if(zu(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&ga(t);else{if(!n){if(t.stateNode===null)throw Error(x(166));return _e(t),null}if(l=oa.current,Gn(t))Ed(t,l);else{var u=Ku(Ja.current);switch(l){case 1:l=u.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:l=u.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":l=u.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":l=u.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":l=u.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof n.is=="string"?u.createElement("select",{is:n.is}):u.createElement("select"),n.multiple?l.multiple=!0:n.size&&(l.size=n.size);break;default:l=typeof n.is=="string"?u.createElement(i,{is:n.is}):u.createElement(i)}}l[$e]=t,l[ht]=n;e:for(u=t.child;u!==null;){if(u.tag===5||u.tag===6)l.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}t.stateNode=l;e:switch(et(l,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&ga(t)}}return _e(t),oo(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&ga(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(x(166));if(e=Ja.current,Gn(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,i=Ie,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}e[$e]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||Ip(e.nodeValue,a)),e||ln(t,!0)}else e=Ku(e).createTextNode(n),e[$e]=t,t.stateNode=e}return _e(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(n=Gn(t),a!==null){if(e===null){if(!n)throw Error(x(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(x(557));e[$e]=t}else En(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;_e(t),e=!1}else a=Pc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(wt(t),t):(wt(t),null);if((t.flags&128)!==0)throw Error(x(558))}return _e(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=Gn(t),n!==null&&n.dehydrated!==null){if(e===null){if(!i)throw Error(x(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(x(317));i[$e]=t}else En(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;_e(t),i=!1}else i=Pc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(wt(t),t):(wt(t),null)}return wt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=n!==null,e=e!==null&&e.memoizedState!==null,a&&(n=t.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),l=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),l!==i&&(n.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),au(t,t.updateQueue),_e(t),null);case 4:return fi(),e===null&&is(t.stateNode.containerInfo),_e(t),null;case 10:return Ta(t.type),_e(t),null;case 19:if(Ke(De),n=t.memoizedState,n===null)return _e(t),null;if(i=(t.flags&128)!==0,l=n.rendering,l===null)if(i)Bi(n,!1);else{if(Ce!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=Hu(e),l!==null){for(t.flags|=128,Bi(n,!1),e=l.updateQueue,t.updateQueue=e,au(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)p0(a,e),a=a.sibling;return be(De,De.current&1|2),ae&&ya(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&Tt()>ju&&(t.flags|=128,i=!0,Bi(n,!1),t.lanes=4194304)}else{if(!i)if(e=Hu(l),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,au(t,e),Bi(n,!0),n.tail===null&&n.tailMode==="hidden"&&!l.alternate&&!ae)return _e(t),null}else 2*Tt()-n.renderingStartTime>ju&&a!==536870912&&(t.flags|=128,i=!0,Bi(n,!1),t.lanes=4194304);n.isBackwards?(l.sibling=t.child,t.child=l):(e=n.last,e!==null?e.sibling=l:t.child=l,n.last=l)}return n.tail!==null?(e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=Tt(),e.sibling=null,a=De.current,be(De,i?a&1|2:a&1),ae&&ya(t,n.treeForkCount),e):(_e(t),null);case 22:case 23:return wt(t),Ur(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(_e(t),t.subtreeFlags&6&&(t.flags|=8192)):_e(t),a=t.updateQueue,a!==null&&au(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&Ke(_n),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Ta(Be),_e(t),null;case 25:return null;case 30:return null}throw Error(x(156,t.tag))}function Ih(e,t){switch(Cr(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ta(Be),fi(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return zu(t),null;case 31:if(t.memoizedState!==null){if(wt(t),t.alternate===null)throw Error(x(340));En()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(wt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(x(340));En()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ke(De),null;case 4:return fi(),null;case 10:return Ta(t.type),null;case 22:case 23:return wt(t),Ur(),e!==null&&Ke(_n),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ta(Be),null;case 25:return null;default:return null}}function pp(e,t){switch(Cr(t),t.tag){case 3:Ta(Be),fi();break;case 26:case 27:case 5:zu(t);break;case 4:fi();break;case 31:t.memoizedState!==null&&wt(t);break;case 13:wt(t);break;case 19:Ke(De);break;case 10:Ta(t.type);break;case 22:case 23:wt(t),Ur(),e!==null&&Ke(_n);break;case 24:Ta(Be)}}function Ml(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&e)===e){n=void 0;var l=a.create,u=a.inst;n=l(),u.destroy=n}a=a.next}while(a!==i)}}catch(c){de(t,t.return,c)}}function un(e,t,a){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var l=i.next;n=l;do{if((n.tag&e)===e){var u=n.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,i=t;var o=a,d=c;try{d()}catch(m){de(i,o,m)}}}n=n.next}while(n!==l)}}catch(m){de(t,t.return,m)}}function mp(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{S0(t,a)}catch(n){de(e,e.return,n)}}}function gp(e,t,a){a.props=Nn(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){de(e,t,n)}}function el(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(i){de(e,t,i)}}function ca(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){de(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){de(e,t,i)}else a.current=null}function hp(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){de(e,e.return,i)}}function ro(e,t,a){try{var n=e.stateNode;bv(n,e.type,a,t),n[ht]=t}catch(i){de(e,e.return,i)}}function vp(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&rn(e.type)||e.tag===4}function so(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||vp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&rn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Po(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=wa));else if(n!==4&&(n===27&&rn(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(Po(e,t,a),e=e.sibling;e!==null;)Po(e,t,a),e=e.sibling}function Yu(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(n===27&&rn(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Yu(e,t,a),e=e.sibling;e!==null;)Yu(e,t,a),e=e.sibling}function bp(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);et(t,n,a),t[$e]=e,t[ht]=a}catch(l){de(e,e.return,l)}}var xa=!1,Ue=!1,fo=!1,Fd=typeof WeakSet=="function"?WeakSet:Set,Ve=null;function Ph(e,t){if(e=e.containerInfo,ur=$u,e=l0(e),zr(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var i=n.anchorOffset,l=n.focusNode;n=n.focusOffset;try{a.nodeType,l.nodeType}catch{a=null;break e}var u=0,c=-1,o=-1,d=0,m=0,g=e,f=null;t:for(;;){for(var p;g!==a||i!==0&&g.nodeType!==3||(c=u+i),g!==l||n!==0&&g.nodeType!==3||(o=u+n),g.nodeType===3&&(u+=g.nodeValue.length),(p=g.firstChild)!==null;)f=g,g=p;for(;;){if(g===e)break t;if(f===a&&++d===i&&(c=u),f===l&&++m===n&&(o=u),(p=g.nextSibling)!==null)break;g=f,f=g.parentNode}g=p}a=c===-1||o===-1?null:{start:c,end:o}}else a=null}a=a||{start:0,end:0}}else a=null;for(cr={focusedElem:e,selectionRange:a},$u=!1,Ve=t;Ve!==null;)if(t=Ve,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,Ve=e;else for(;Ve!==null;){switch(t=Ve,l=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)i=e[a],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&l!==null){e=void 0,a=t,i=l.memoizedProps,l=l.memoizedState,n=a.stateNode;try{var y=Nn(a.type,i);e=n.getSnapshotBeforeUpdate(y,l),n.__reactInternalSnapshotBeforeUpdate=e}catch(_){de(a,a.return,_)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)rr(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":rr(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(x(163))}if(e=t.sibling,e!==null){e.return=t.return,Ve=e;break}Ve=t.return}}function yp(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:va(e,a),n&4&&Ml(5,a);break;case 1:if(va(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(u){de(a,a.return,u)}else{var i=Nn(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){de(a,a.return,u)}}n&64&&mp(a),n&512&&el(a,a.return);break;case 3:if(va(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{S0(e,t)}catch(u){de(a,a.return,u)}}break;case 27:t===null&&n&4&&bp(a);case 26:case 5:va(e,a),t===null&&n&4&&hp(a),n&512&&el(a,a.return);break;case 12:va(e,a);break;case 31:va(e,a),n&4&&wp(e,a);break;case 13:va(e,a),n&4&&Sp(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=ov.bind(null,a),zv(e,a))));break;case 22:if(n=a.memoizedState!==null||xa,!n){t=t!==null&&t.memoizedState!==null||Ue,i=xa;var l=Ue;xa=n,(Ue=t)&&!l?ba(e,a,(a.subtreeFlags&8772)!==0):va(e,a),xa=i,Ue=l}break;case 30:break;default:va(e,a)}}function xp(e){var t=e.alternate;t!==null&&(e.alternate=null,xp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&xr(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Te=null,pt=!1;function ha(e,t,a){for(a=a.child;a!==null;)_p(e,t,a),a=a.sibling}function _p(e,t,a){if(zt&&typeof zt.onCommitFiberUnmount=="function")try{zt.onCommitFiberUnmount(xl,a)}catch{}switch(a.tag){case 26:Ue||ca(a,t),ha(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ue||ca(a,t);var n=Te,i=pt;rn(a.type)&&(Te=a.stateNode,pt=!1),ha(e,t,a),il(a.stateNode),Te=n,pt=i;break;case 5:Ue||ca(a,t);case 6:if(n=Te,i=pt,Te=null,ha(e,t,a),Te=n,pt=i,Te!==null)if(pt)try{(Te.nodeType===9?Te.body:Te.nodeName==="HTML"?Te.ownerDocument.body:Te).removeChild(a.stateNode)}catch(l){de(a,t,l)}else try{Te.removeChild(a.stateNode)}catch(l){de(a,t,l)}break;case 18:Te!==null&&(pt?(e=Te,ff(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),wi(e)):ff(Te,a.stateNode));break;case 4:n=Te,i=pt,Te=a.stateNode.containerInfo,pt=!0,ha(e,t,a),Te=n,pt=i;break;case 0:case 11:case 14:case 15:un(2,a,t),Ue||un(4,a,t),ha(e,t,a);break;case 1:Ue||(ca(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&gp(a,t,n)),ha(e,t,a);break;case 21:ha(e,t,a);break;case 22:Ue=(n=Ue)||a.memoizedState!==null,ha(e,t,a),Ue=n;break;default:ha(e,t,a)}}function wp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{wi(e)}catch(a){de(t,t.return,a)}}}function Sp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{wi(e)}catch(a){de(t,t.return,a)}}function ev(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Fd),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Fd),t;default:throw Error(x(435,e.tag))}}function nu(e,t){var a=ev(e);t.forEach(function(n){if(!a.has(n)){a.add(n);var i=rv.bind(null,e,n);n.then(i,i)}})}function dt(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n],l=e,u=t,c=u;e:for(;c!==null;){switch(c.tag){case 27:if(rn(c.type)){Te=c.stateNode,pt=!1;break e}break;case 5:Te=c.stateNode,pt=!1;break e;case 3:case 4:Te=c.stateNode.containerInfo,pt=!0;break e}c=c.return}if(Te===null)throw Error(x(160));_p(l,u,i),Te=null,pt=!1,l=i.alternate,l!==null&&(l.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Ep(t,e),t=t.sibling}var It=null;function Ep(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:dt(t,e),ft(e),n&4&&(un(3,e,e.return),Ml(3,e),un(5,e,e.return));break;case 1:dt(t,e),ft(e),n&512&&(Ue||a===null||ca(a,a.return)),n&64&&xa&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var i=It;if(dt(t,e),ft(e),n&512&&(Ue||a===null||ca(a,a.return)),n&4){var l=a!==null?a.memoizedState:null;if(n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null){e:{n=e.type,a=e.memoizedProps,i=i.ownerDocument||i;t:switch(n){case"title":l=i.getElementsByTagName("title")[0],(!l||l[Sl]||l[$e]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=i.createElement(n),i.head.insertBefore(l,i.querySelector("head > title"))),et(l,n,a),l[$e]=e,Ze(l),n=l;break e;case"link":var u=yf("link","href",i).get(n+(a.href||""));if(u){for(var c=0;c<u.length;c++)if(l=u[c],l.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&l.getAttribute("rel")===(a.rel==null?null:a.rel)&&l.getAttribute("title")===(a.title==null?null:a.title)&&l.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(c,1);break t}}l=i.createElement(n),et(l,n,a),i.head.appendChild(l);break;case"meta":if(u=yf("meta","content",i).get(n+(a.content||""))){for(c=0;c<u.length;c++)if(l=u[c],l.getAttribute("content")===(a.content==null?null:""+a.content)&&l.getAttribute("name")===(a.name==null?null:a.name)&&l.getAttribute("property")===(a.property==null?null:a.property)&&l.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&l.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(c,1);break t}}l=i.createElement(n),et(l,n,a),i.head.appendChild(l);break;default:throw Error(x(468,n))}l[$e]=e,Ze(l),n=l}e.stateNode=n}else xf(i,e.type,e.stateNode);else e.stateNode=bf(i,n,e.memoizedProps);else l!==n?(l===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):l.count--,n===null?xf(i,e.type,e.stateNode):bf(i,n,e.memoizedProps)):n===null&&e.stateNode!==null&&ro(e,e.memoizedProps,a.memoizedProps)}break;case 27:dt(t,e),ft(e),n&512&&(Ue||a===null||ca(a,a.return)),a!==null&&n&4&&ro(e,e.memoizedProps,a.memoizedProps);break;case 5:if(dt(t,e),ft(e),n&512&&(Ue||a===null||ca(a,a.return)),e.flags&32){i=e.stateNode;try{mi(i,"")}catch(y){de(e,e.return,y)}}n&4&&e.stateNode!=null&&(i=e.memoizedProps,ro(e,i,a!==null?a.memoizedProps:i)),n&1024&&(fo=!0);break;case 6:if(dt(t,e),ft(e),n&4){if(e.stateNode===null)throw Error(x(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n}catch(y){de(e,e.return,y)}}break;case 3:if(_u=null,i=It,It=Ju(t.containerInfo),dt(t,e),It=i,ft(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{wi(t.containerInfo)}catch(y){de(e,e.return,y)}fo&&(fo=!1,Tp(e));break;case 4:n=It,It=Ju(e.stateNode.containerInfo),dt(t,e),ft(e),It=n;break;case 12:dt(t,e),ft(e);break;case 31:dt(t,e),ft(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,nu(e,n)));break;case 13:dt(t,e),ft(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(sc=Tt()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,nu(e,n)));break;case 22:i=e.memoizedState!==null;var o=a!==null&&a.memoizedState!==null,d=xa,m=Ue;if(xa=d||i,Ue=m||o,dt(t,e),Ue=m,xa=d,ft(e),n&8192)e:for(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(a===null||o||xa||Ue||bn(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){o=a=t;try{if(l=o.stateNode,i)u=l.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none";else{c=o.stateNode;var g=o.memoizedProps.style,f=g!=null&&g.hasOwnProperty("display")?g.display:null;c.style.display=f==null||typeof f=="boolean"?"":(""+f).trim()}}catch(y){de(o,o.return,y)}}}else if(t.tag===6){if(a===null){o=t;try{o.stateNode.nodeValue=i?"":o.memoizedProps}catch(y){de(o,o.return,y)}}}else if(t.tag===18){if(a===null){o=t;try{var p=o.stateNode;i?pf(p,!0):pf(o.stateNode,!1)}catch(y){de(o,o.return,y)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,nu(e,a))));break;case 19:dt(t,e),ft(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,nu(e,n)));break;case 30:break;case 21:break;default:dt(t,e),ft(e)}}function ft(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(vp(n)){a=n;break}n=n.return}if(a==null)throw Error(x(160));switch(a.tag){case 27:var i=a.stateNode,l=so(e);Yu(e,l,i);break;case 5:var u=a.stateNode;a.flags&32&&(mi(u,""),a.flags&=-33);var c=so(e);Yu(e,c,u);break;case 3:case 4:var o=a.stateNode.containerInfo,d=so(e);Po(e,d,o);break;default:throw Error(x(161))}}catch(m){de(e,e.return,m)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Tp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Tp(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function va(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)yp(e,t.alternate,t),t=t.sibling}function bn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:un(4,t,t.return),bn(t);break;case 1:ca(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&gp(t,t.return,a),bn(t);break;case 27:il(t.stateNode);case 26:case 5:ca(t,t.return),bn(t);break;case 22:t.memoizedState===null&&bn(t);break;case 30:bn(t);break;default:bn(t)}e=e.sibling}}function ba(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,i=e,l=t,u=l.flags;switch(l.tag){case 0:case 11:case 15:ba(i,l,a),Ml(4,l);break;case 1:if(ba(i,l,a),n=l,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(d){de(n,n.return,d)}if(n=l,i=n.updateQueue,i!==null){var c=n.stateNode;try{var o=i.shared.hiddenCallbacks;if(o!==null)for(i.shared.hiddenCallbacks=null,i=0;i<o.length;i++)w0(o[i],c)}catch(d){de(n,n.return,d)}}a&&u&64&&mp(l),el(l,l.return);break;case 27:bp(l);case 26:case 5:ba(i,l,a),a&&n===null&&u&4&&hp(l),el(l,l.return);break;case 12:ba(i,l,a);break;case 31:ba(i,l,a),a&&u&4&&wp(i,l);break;case 13:ba(i,l,a),a&&u&4&&Sp(i,l);break;case 22:l.memoizedState===null&&ba(i,l,a),el(l,l.return);break;case 30:break;default:ba(i,l,a)}t=t.sibling}}function Ir(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Tl(a))}function Pr(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Tl(e))}function $t(e,t,a,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)zp(e,t,a,n),t=t.sibling}function zp(e,t,a,n){var i=t.flags;switch(t.tag){case 0:case 11:case 15:$t(e,t,a,n),i&2048&&Ml(9,t);break;case 1:$t(e,t,a,n);break;case 3:$t(e,t,a,n),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Tl(e)));break;case 12:if(i&2048){$t(e,t,a,n),e=t.stateNode;try{var l=t.memoizedProps,u=l.id,c=l.onPostCommit;typeof c=="function"&&c(u,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(o){de(t,t.return,o)}}else $t(e,t,a,n);break;case 31:$t(e,t,a,n);break;case 13:$t(e,t,a,n);break;case 23:break;case 22:l=t.stateNode,u=t.alternate,t.memoizedState!==null?l._visibility&2?$t(e,t,a,n):tl(e,t):l._visibility&2?$t(e,t,a,n):(l._visibility|=2,Vn(e,t,a,n,(t.subtreeFlags&10256)!==0||!1)),i&2048&&Ir(u,t);break;case 24:$t(e,t,a,n),i&2048&&Pr(t.alternate,t);break;default:$t(e,t,a,n)}}function Vn(e,t,a,n,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var l=e,u=t,c=a,o=n,d=u.flags;switch(u.tag){case 0:case 11:case 15:Vn(l,u,c,o,i),Ml(8,u);break;case 23:break;case 22:var m=u.stateNode;u.memoizedState!==null?m._visibility&2?Vn(l,u,c,o,i):tl(l,u):(m._visibility|=2,Vn(l,u,c,o,i)),i&&d&2048&&Ir(u.alternate,u);break;case 24:Vn(l,u,c,o,i),i&&d&2048&&Pr(u.alternate,u);break;default:Vn(l,u,c,o,i)}t=t.sibling}}function tl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,i=n.flags;switch(n.tag){case 22:tl(a,n),i&2048&&Ir(n.alternate,n);break;case 24:tl(a,n),i&2048&&Pr(n.alternate,n);break;default:tl(a,n)}t=t.sibling}}var Vi=8192;function Qn(e,t,a){if(e.subtreeFlags&Vi)for(e=e.child;e!==null;)Mp(e,t,a),e=e.sibling}function Mp(e,t,a){switch(e.tag){case 26:Qn(e,t,a),e.flags&Vi&&e.memoizedState!==null&&Lv(a,It,e.memoizedState,e.memoizedProps);break;case 5:Qn(e,t,a);break;case 3:case 4:var n=It;It=Ju(e.stateNode.containerInfo),Qn(e,t,a),It=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=Vi,Vi=16777216,Qn(e,t,a),Vi=n):Qn(e,t,a));break;default:Qn(e,t,a)}}function Np(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Li(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];Ve=n,Ap(n,e)}Np(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)kp(e),e=e.sibling}function kp(e){switch(e.tag){case 0:case 11:case 15:Li(e),e.flags&2048&&un(9,e,e.return);break;case 3:Li(e);break;case 12:Li(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,yu(e)):Li(e);break;default:Li(e)}}function yu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];Ve=n,Ap(n,e)}Np(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:un(8,t,t.return),yu(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,yu(t));break;default:yu(t)}e=e.sibling}}function Ap(e,t){for(;Ve!==null;){var a=Ve;switch(a.tag){case 0:case 11:case 15:un(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Tl(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,Ve=n;else e:for(a=e;Ve!==null;){n=Ve;var i=n.sibling,l=n.return;if(xp(n),n===a){Ve=null;break e}if(i!==null){i.return=l,Ve=i;break e}Ve=l}}}var tv={getCacheForType:function(e){var t=Pe(Be),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return Pe(Be).controller.signal}},av=typeof WeakMap=="function"?WeakMap:Map,ce=0,he=null,I=null,ee=0,se=0,_t=null,Va=!1,Mi=!1,es=!1,Ca=0,Ce=0,cn=0,Sn=0,ts=0,Et=0,bi=0,al=null,mt=null,er=!1,sc=0,Cp=0,ju=1/0,Xu=null,Ia=null,je=0,Pa=null,yi=null,za=0,tr=0,ar=null,Dp=null,nl=0,nr=null;function Nt(){return(ce&2)!==0&&ee!==0?ee&-ee:X.T!==null?ns():jf()}function Op(){if(Et===0)if((ee&536870912)===0||ae){var e=Kl;Kl<<=1,(Kl&3932160)===0&&(Kl=262144),Et=e}else Et=536870912;return e=At.current,e!==null&&(e.flags|=32),Et}function gt(e,t,a){(e===he&&(se===2||se===9)||e.cancelPendingCommit!==null)&&(xi(e,0),Za(e,ee,Et,!1)),wl(e,a),((ce&2)===0||e!==he)&&(e===he&&((ce&2)===0&&(Sn|=a),Ce===4&&Za(e,ee,Et,!1)),sa(e))}function Rp(e,t,a){if((ce&6)!==0)throw Error(x(327));var n=!a&&(t&127)===0&&(t&e.expiredLanes)===0||_l(e,t),i=n?lv(e,t):po(e,t,!0),l=n;do{if(i===0){Mi&&!n&&Za(e,t,0,!1);break}else{if(a=e.current.alternate,l&&!nv(a)){i=po(e,t,!1),l=!1;continue}if(i===2){if(l=t,e.errorRecoveryDisabledLanes&l)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var c=e;i=al;var o=c.current.memoizedState.isDehydrated;if(o&&(xi(c,u).flags|=256),u=po(c,u,!1),u!==2){if(es&&!o){c.errorRecoveryDisabledLanes|=l,Sn|=l,i=4;break e}l=mt,mt=i,l!==null&&(mt===null?mt=l:mt.push.apply(mt,l))}i=u}if(l=!1,i!==2)continue}}if(i===1){xi(e,0),Za(e,t,0,!0);break}e:{switch(n=e,l=i,l){case 0:case 1:throw Error(x(345));case 4:if((t&4194048)!==t)break;case 6:Za(n,t,Et,!Va);break e;case 2:mt=null;break;case 3:case 5:break;default:throw Error(x(329))}if((t&62914560)===t&&(i=sc+300-Tt(),10<i)){if(Za(n,t,Et,!Va),Pu(n,0,!0)!==0)break e;za=t,n.timeoutHandle=em($d.bind(null,n,a,mt,Xu,er,t,Et,Sn,bi,Va,l,"Throttled",-0,0),i);break e}$d(n,a,mt,Xu,er,t,Et,Sn,bi,Va,l,null,-0,0)}}break}while(!0);sa(e)}function $d(e,t,a,n,i,l,u,c,o,d,m,g,f,p){if(e.timeoutHandle=-1,g=t.subtreeFlags,g&8192||(g&16785408)===16785408){g={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:wa},Mp(t,l,g);var y=(l&62914560)===l?sc-Tt():(l&4194048)===l?Cp-Tt():0;if(y=qv(g,y),y!==null){za=l,e.cancelPendingCommit=y(Pd.bind(null,e,t,l,a,n,i,u,c,o,m,g,null,f,p)),Za(e,l,u,!d);return}}Pd(e,t,l,a,n,i,u,c,o)}function nv(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],l=i.getSnapshot;i=i.value;try{if(!kt(l(),i))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Za(e,t,a,n){t&=~ts,t&=~Sn,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var i=t;0<i;){var l=31-Mt(i),u=1<<l;n[l]=-1,i&=~u}a!==0&&Lf(e,a,t)}function dc(){return(ce&6)===0?(Nl(0,!1),!1):!0}function as(){if(I!==null){if(se===0)var e=I.return;else e=I,Sa=On=null,jr(e),ri=null,dl=0,e=I;for(;e!==null;)pp(e.alternate,e),e=e.return;I=null}}function xi(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,_v(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),za=0,as(),he=e,I=a=Ea(e.current,null),ee=t,se=0,_t=null,Va=!1,Mi=_l(e,t),es=!1,bi=Et=ts=Sn=cn=Ce=0,mt=al=null,er=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-Mt(n),l=1<<i;t|=e[i],n&=~l}return Ca=t,nc(),a}function Hp(e,t){W=null,X.H=pl,t===zi||t===lc?(t=kd(),se=3):t===Rr?(t=kd(),se=4):se=t===Fr?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,_t=t,I===null&&(Ce=1,Lu(e,Yt(t,e.current)))}function Up(){var e=At.current;return e===null?!0:(ee&4194048)===ee?Xt===null:(ee&62914560)===ee||(ee&536870912)!==0?e===Xt:!1}function Bp(){var e=X.H;return X.H=pl,e===null?pl:e}function Lp(){var e=X.A;return X.A=tv,e}function Gu(){Ce=4,Va||(ee&4194048)!==ee&&At.current!==null||(Mi=!0),(cn&134217727)===0&&(Sn&134217727)===0||he===null||Za(he,ee,Et,!1)}function po(e,t,a){var n=ce;ce|=2;var i=Bp(),l=Lp();(he!==e||ee!==t)&&(Xu=null,xi(e,t)),t=!1;var u=Ce;e:do try{if(se!==0&&I!==null){var c=I,o=_t;switch(se){case 8:as(),u=6;break e;case 3:case 2:case 9:case 6:At.current===null&&(t=!0);var d=se;if(se=0,_t=null,ii(e,c,o,d),a&&Mi){u=0;break e}break;default:d=se,se=0,_t=null,ii(e,c,o,d)}}iv(),u=Ce;break}catch(m){Hp(e,m)}while(!0);return t&&e.shellSuspendCounter++,Sa=On=null,ce=n,X.H=i,X.A=l,I===null&&(he=null,ee=0,nc()),u}function iv(){for(;I!==null;)qp(I)}function lv(e,t){var a=ce;ce|=2;var n=Bp(),i=Lp();he!==e||ee!==t?(Xu=null,ju=Tt()+500,xi(e,t)):Mi=_l(e,t);e:do try{if(se!==0&&I!==null){t=I;var l=_t;t:switch(se){case 1:se=0,_t=null,ii(e,t,l,1);break;case 2:case 9:if(Nd(l)){se=0,_t=null,Id(t);break}t=function(){se!==2&&se!==9||he!==e||(se=7),sa(e)},l.then(t,t);break e;case 3:se=7;break e;case 4:se=5;break e;case 7:Nd(l)?(se=0,_t=null,Id(t)):(se=0,_t=null,ii(e,t,l,7));break;case 5:var u=null;switch(I.tag){case 26:u=I.memoizedState;case 5:case 27:var c=I;if(u?lm(u):c.stateNode.complete){se=0,_t=null;var o=c.sibling;if(o!==null)I=o;else{var d=c.return;d!==null?(I=d,fc(d)):I=null}break t}}se=0,_t=null,ii(e,t,l,5);break;case 6:se=0,_t=null,ii(e,t,l,6);break;case 8:as(),Ce=6;break e;default:throw Error(x(462))}}uv();break}catch(m){Hp(e,m)}while(!0);return Sa=On=null,X.H=n,X.A=i,ce=a,I!==null?0:(he=null,ee=0,nc(),Ce)}function uv(){for(;I!==null&&!kg();)qp(I)}function qp(e){var t=fp(e.alternate,e,Ca);e.memoizedProps=e.pendingProps,t===null?fc(e):I=t}function Id(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Vd(a,t,t.pendingProps,t.type,void 0,ee);break;case 11:t=Vd(a,t,t.pendingProps,t.type.render,t.ref,ee);break;case 5:jr(t);default:pp(a,t),t=I=p0(t,Ca),t=fp(a,t,Ca)}e.memoizedProps=e.pendingProps,t===null?fc(e):I=t}function ii(e,t,a,n){Sa=On=null,jr(t),ri=null,dl=0;var i=t.return;try{if(Jh(e,i,t,a,ee)){Ce=1,Lu(e,Yt(a,e.current)),I=null;return}}catch(l){if(i!==null)throw I=i,l;Ce=1,Lu(e,Yt(a,e.current)),I=null;return}t.flags&32768?(ae||n===1?e=!0:Mi||(ee&536870912)!==0?e=!1:(Va=e=!0,(n===2||n===9||n===3||n===6)&&(n=At.current,n!==null&&n.tag===13&&(n.flags|=16384))),Yp(t,e)):fc(t)}function fc(e){var t=e;do{if((t.flags&32768)!==0){Yp(t,Va);return}e=t.return;var a=$h(t.alternate,t,Ca);if(a!==null){I=a;return}if(t=t.sibling,t!==null){I=t;return}I=t=e}while(t!==null);Ce===0&&(Ce=5)}function Yp(e,t){do{var a=Ih(e.alternate,e);if(a!==null){a.flags&=32767,I=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){I=e;return}I=e=a}while(e!==null);Ce=6,I=null}function Pd(e,t,a,n,i,l,u,c,o){e.cancelPendingCommit=null;do pc();while(je!==0);if((ce&6)!==0)throw Error(x(327));if(t!==null){if(t===e.current)throw Error(x(177));if(l=t.lanes|t.childLanes,l|=Mr,qg(e,a,l,u,c,o),e===he&&(I=he=null,ee=0),yi=t,Pa=e,za=a,tr=l,ar=i,Dp=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,sv(Mu,function(){return Vp(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=X.T,X.T=null,i=oe.p,oe.p=2,u=ce,ce|=4;try{Ph(e,t,a)}finally{ce=u,oe.p=i,X.T=n}}je=1,jp(),Xp(),Gp()}}function jp(){if(je===1){je=0;var e=Pa,t=yi,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=X.T,X.T=null;var n=oe.p;oe.p=2;var i=ce;ce|=4;try{Ep(t,e);var l=cr,u=l0(e.containerInfo),c=l.focusedElem,o=l.selectionRange;if(u!==c&&c&&c.ownerDocument&&i0(c.ownerDocument.documentElement,c)){if(o!==null&&zr(c)){var d=o.start,m=o.end;if(m===void 0&&(m=d),"selectionStart"in c)c.selectionStart=d,c.selectionEnd=Math.min(m,c.value.length);else{var g=c.ownerDocument||document,f=g&&g.defaultView||window;if(f.getSelection){var p=f.getSelection(),y=c.textContent.length,_=Math.min(o.start,y),E=o.end===void 0?_:Math.min(o.end,y);!p.extend&&_>E&&(u=E,E=_,_=u);var r=_d(c,_),s=_d(c,E);if(r&&s&&(p.rangeCount!==1||p.anchorNode!==r.node||p.anchorOffset!==r.offset||p.focusNode!==s.node||p.focusOffset!==s.offset)){var h=g.createRange();h.setStart(r.node,r.offset),p.removeAllRanges(),_>E?(p.addRange(h),p.extend(s.node,s.offset)):(h.setEnd(s.node,s.offset),p.addRange(h))}}}}for(g=[],p=c;p=p.parentNode;)p.nodeType===1&&g.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<g.length;c++){var v=g[c];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}$u=!!ur,cr=ur=null}finally{ce=i,oe.p=n,X.T=a}}e.current=t,je=2}}function Xp(){if(je===2){je=0;var e=Pa,t=yi,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=X.T,X.T=null;var n=oe.p;oe.p=2;var i=ce;ce|=4;try{yp(e,t.alternate,t)}finally{ce=i,oe.p=n,X.T=a}}je=3}}function Gp(){if(je===4||je===3){je=0,Ag();var e=Pa,t=yi,a=za,n=Dp;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?je=5:(je=0,yi=Pa=null,Qp(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(Ia=null),yr(a),t=t.stateNode,zt&&typeof zt.onCommitFiberRoot=="function")try{zt.onCommitFiberRoot(xl,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=X.T,i=oe.p,oe.p=2,X.T=null;try{for(var l=e.onRecoverableError,u=0;u<n.length;u++){var c=n[u];l(c.value,{componentStack:c.stack})}}finally{X.T=t,oe.p=i}}(za&3)!==0&&pc(),sa(e),i=e.pendingLanes,(a&261930)!==0&&(i&42)!==0?e===nr?nl++:(nl=0,nr=e):nl=0,Nl(0,!1)}}function Qp(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Tl(t)))}function pc(){return jp(),Xp(),Gp(),Vp()}function Vp(){if(je!==5)return!1;var e=Pa,t=tr;tr=0;var a=yr(za),n=X.T,i=oe.p;try{oe.p=32>a?32:a,X.T=null,a=ar,ar=null;var l=Pa,u=za;if(je=0,yi=Pa=null,za=0,(ce&6)!==0)throw Error(x(331));var c=ce;if(ce|=4,kp(l.current),zp(l,l.current,u,a),ce=c,Nl(0,!1),zt&&typeof zt.onPostCommitFiberRoot=="function")try{zt.onPostCommitFiberRoot(xl,l)}catch{}return!0}finally{oe.p=i,X.T=n,Qp(e,t)}}function ef(e,t,a){t=Yt(a,t),t=Fo(e.stateNode,t,2),e=$a(e,t,2),e!==null&&(wl(e,2),sa(e))}function de(e,t,a){if(e.tag===3)ef(e,e,a);else for(;t!==null;){if(t.tag===3){ef(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Ia===null||!Ia.has(n))){e=Yt(a,e),a=up(2),n=$a(t,a,2),n!==null&&(cp(a,n,t,e),wl(n,2),sa(n));break}}t=t.return}}function mo(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new av;var i=new Set;n.set(t,i)}else i=n.get(t),i===void 0&&(i=new Set,n.set(t,i));i.has(a)||(es=!0,i.add(a),e=cv.bind(null,e,t,a),t.then(e,e))}function cv(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,he===e&&(ee&a)===a&&(Ce===4||Ce===3&&(ee&62914560)===ee&&300>Tt()-sc?(ce&2)===0&&xi(e,0):ts|=a,bi===ee&&(bi=0)),sa(e)}function Zp(e,t){t===0&&(t=Bf()),e=Dn(e,t),e!==null&&(wl(e,t),sa(e))}function ov(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Zp(e,a)}function rv(e,t){var a=0;switch(e.tag){case 31:case 13:var n=e.stateNode,i=e.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(x(314))}n!==null&&n.delete(t),Zp(e,a)}function sv(e,t){return vr(e,t)}var Qu=null,Zn=null,ir=!1,Vu=!1,go=!1,Ka=0;function sa(e){e!==Zn&&e.next===null&&(Zn===null?Qu=Zn=e:Zn=Zn.next=e),Vu=!0,ir||(ir=!0,fv())}function Nl(e,t){if(!go&&Vu){go=!0;do for(var a=!1,n=Qu;n!==null;){if(!t)if(e!==0){var i=n.pendingLanes;if(i===0)var l=0;else{var u=n.suspendedLanes,c=n.pingedLanes;l=(1<<31-Mt(42|e)+1)-1,l&=i&~(u&~c),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(a=!0,tf(n,l))}else l=ee,l=Pu(n,n===he?l:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(l&3)===0||_l(n,l)||(a=!0,tf(n,l));n=n.next}while(a);go=!1}}function dv(){Kp()}function Kp(){Vu=ir=!1;var e=0;Ka!==0&&xv()&&(e=Ka);for(var t=Tt(),a=null,n=Qu;n!==null;){var i=n.next,l=Jp(n,t);l===0?(n.next=null,a===null?Qu=i:a.next=i,i===null&&(Zn=a)):(a=n,(e!==0||(l&3)!==0)&&(Vu=!0)),n=i}je!==0&&je!==5||Nl(e,!1),Ka!==0&&(Ka=0)}function Jp(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,i=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var u=31-Mt(l),c=1<<u,o=i[u];o===-1?((c&a)===0||(c&n)!==0)&&(i[u]=Lg(c,t)):o<=t&&(e.expiredLanes|=c),l&=~c}if(t=he,a=ee,a=Pu(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(se===2||se===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&Gc(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||_l(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&Gc(n),yr(a)){case 2:case 8:a=Hf;break;case 32:a=Mu;break;case 268435456:a=Uf;break;default:a=Mu}return n=Wp.bind(null,e),a=vr(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&Gc(n),e.callbackPriority=2,e.callbackNode=null,2}function Wp(e,t){if(je!==0&&je!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(pc()&&e.callbackNode!==a)return null;var n=ee;return n=Pu(e,e===he?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(Rp(e,n,t),Jp(e,Tt()),e.callbackNode!=null&&e.callbackNode===a?Wp.bind(null,e):null)}function tf(e,t){if(pc())return null;Rp(e,t,!0)}function fv(){wv(function(){(ce&6)!==0?vr(Rf,dv):Kp()})}function ns(){if(Ka===0){var e=gi;e===0&&(e=Zl,Zl<<=1,(Zl&261888)===0&&(Zl=256)),Ka=e}return Ka}function af(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:su(""+e)}function nf(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function pv(e,t,a,n,i){if(t==="submit"&&a&&a.stateNode===i){var l=af((i[ht]||null).action),u=n.submitter;u&&(t=(t=u[ht]||null)?af(t.formAction):u.getAttribute("formAction"),t!==null&&(l=t,u=null));var c=new ec("action","action",null,n,i);e.push({event:c,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Ka!==0){var o=u?nf(i,u):new FormData(i);Jo(a,{pending:!0,data:o,method:i.method,action:l},null,o)}}else typeof l=="function"&&(c.preventDefault(),o=u?nf(i,u):new FormData(i),Jo(a,{pending:!0,data:o,method:i.method,action:l},l,o))},currentTarget:i}]})}}for(iu=0;iu<Uo.length;iu++)lu=Uo[iu],lf=lu.toLowerCase(),uf=lu[0].toUpperCase()+lu.slice(1),Pt(lf,"on"+uf);var lu,lf,uf,iu;Pt(c0,"onAnimationEnd");Pt(o0,"onAnimationIteration");Pt(r0,"onAnimationStart");Pt("dblclick","onDoubleClick");Pt("focusin","onFocus");Pt("focusout","onBlur");Pt(Ch,"onTransitionRun");Pt(Dh,"onTransitionStart");Pt(Oh,"onTransitionCancel");Pt(s0,"onTransitionEnd");pi("onMouseEnter",["mouseout","mouseover"]);pi("onMouseLeave",["mouseout","mouseover"]);pi("onPointerEnter",["pointerout","pointerover"]);pi("onPointerLeave",["pointerout","pointerover"]);kn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));kn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));kn("onBeforeInput",["compositionend","keypress","textInput","paste"]);kn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));kn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));kn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ml="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ml));function Fp(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],i=n.event;n=n.listeners;e:{var l=void 0;if(t)for(var u=n.length-1;0<=u;u--){var c=n[u],o=c.instance,d=c.currentTarget;if(c=c.listener,o!==l&&i.isPropagationStopped())break e;l=c,i.currentTarget=d;try{l(i)}catch(m){ku(m)}i.currentTarget=null,l=o}else for(u=0;u<n.length;u++){if(c=n[u],o=c.instance,d=c.currentTarget,c=c.listener,o!==l&&i.isPropagationStopped())break e;l=c,i.currentTarget=d;try{l(i)}catch(m){ku(m)}i.currentTarget=null,l=o}}}}function $(e,t){var a=t[No];a===void 0&&(a=t[No]=new Set);var n=e+"__bubble";a.has(n)||($p(t,e,2,!1),a.add(n))}function ho(e,t,a){var n=0;t&&(n|=4),$p(a,e,n,t)}var uu="_reactListening"+Math.random().toString(36).slice(2);function is(e){if(!e[uu]){e[uu]=!0,Xf.forEach(function(a){a!=="selectionchange"&&(mv.has(a)||ho(a,!1,e),ho(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[uu]||(t[uu]=!0,ho("selectionchange",!1,t))}}function $p(e,t,a,n){switch(sm(t)){case 2:var i=Xv;break;case 8:i=Gv;break;default:i=os}a=i.bind(null,t,a,e),i=void 0,!Oo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),n?i!==void 0?e.addEventListener(t,a,{capture:!0,passive:i}):e.addEventListener(t,a,!0):i!==void 0?e.addEventListener(t,a,{passive:i}):e.addEventListener(t,a,!1)}function vo(e,t,a,n,i){var l=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var u=n.tag;if(u===3||u===4){var c=n.stateNode.containerInfo;if(c===i)break;if(u===4)for(u=n.return;u!==null;){var o=u.tag;if((o===3||o===4)&&u.stateNode.containerInfo===i)return;u=u.return}for(;c!==null;){if(u=Wn(c),u===null)return;if(o=u.tag,o===5||o===6||o===26||o===27){n=l=u;continue e}c=c.parentNode}}n=n.return}Ff(function(){var d=l,m=wr(a),g=[];e:{var f=d0.get(e);if(f!==void 0){var p=ec,y=e;switch(e){case"keypress":if(fu(a)===0)break e;case"keydown":case"keyup":p=rh;break;case"focusin":y="focus",p=Jc;break;case"focusout":y="blur",p=Jc;break;case"beforeblur":case"afterblur":p=Jc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=fd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=$g;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=fh;break;case c0:case o0:case r0:p=eh;break;case s0:p=mh;break;case"scroll":case"scrollend":p=Wg;break;case"wheel":p=hh;break;case"copy":case"cut":case"paste":p=ah;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=md;break;case"toggle":case"beforetoggle":p=bh}var _=(t&4)!==0,E=!_&&(e==="scroll"||e==="scrollend"),r=_?f!==null?f+"Capture":null:f;_=[];for(var s=d,h;s!==null;){var v=s;if(h=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||h===null||r===null||(v=ul(s,r),v!=null&&_.push(gl(s,v,h))),E)break;s=s.return}0<_.length&&(f=new p(f,y,null,a,m),g.push({event:f,listeners:_}))}}if((t&7)===0){e:{if(f=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",f&&a!==Do&&(y=a.relatedTarget||a.fromElement)&&(Wn(y)||y[Si]))break e;if((p||f)&&(f=m.window===m?m:(f=m.ownerDocument)?f.defaultView||f.parentWindow:window,p?(y=a.relatedTarget||a.toElement,p=d,y=y?Wn(y):null,y!==null&&(E=yl(y),_=y.tag,y!==E||_!==5&&_!==27&&_!==6)&&(y=null)):(p=null,y=d),p!==y)){if(_=fd,v="onMouseLeave",r="onMouseEnter",s="mouse",(e==="pointerout"||e==="pointerover")&&(_=md,v="onPointerLeave",r="onPointerEnter",s="pointer"),E=p==null?f:Gi(p),h=y==null?f:Gi(y),f=new _(v,s+"leave",p,a,m),f.target=E,f.relatedTarget=h,v=null,Wn(m)===d&&(_=new _(r,s+"enter",y,a,m),_.target=h,_.relatedTarget=E,v=_),E=v,p&&y)t:{for(_=gv,r=p,s=y,h=0,v=r;v;v=_(v))h++;v=0;for(var z=s;z;z=_(z))v++;for(;0<h-v;)r=_(r),h--;for(;0<v-h;)s=_(s),v--;for(;h--;){if(r===s||s!==null&&r===s.alternate){_=r;break t}r=_(r),s=_(s)}_=null}else _=null;p!==null&&cf(g,f,p,_,!1),y!==null&&E!==null&&cf(g,E,y,_,!0)}}e:{if(f=d?Gi(d):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var U=bd;else if(vd(f))if(a0)U=Nh;else{U=zh;var T=Th}else p=f.nodeName,!p||p.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?d&&_r(d.elementType)&&(U=bd):U=Mh;if(U&&(U=U(e,d))){t0(g,U,a,m);break e}T&&T(e,f,d),e==="focusout"&&d&&f.type==="number"&&d.memoizedProps.value!=null&&Co(f,"number",f.value)}switch(T=d?Gi(d):window,e){case"focusin":(vd(T)||T.contentEditable==="true")&&(In=T,Ro=d,Ji=null);break;case"focusout":Ji=Ro=In=null;break;case"mousedown":Ho=!0;break;case"contextmenu":case"mouseup":case"dragend":Ho=!1,wd(g,a,m);break;case"selectionchange":if(Ah)break;case"keydown":case"keyup":wd(g,a,m)}var C;if(Tr)e:{switch(e){case"compositionstart":var N="onCompositionStart";break e;case"compositionend":N="onCompositionEnd";break e;case"compositionupdate":N="onCompositionUpdate";break e}N=void 0}else $n?Pf(e,a)&&(N="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(N="onCompositionStart");N&&(If&&a.locale!=="ko"&&($n||N!=="onCompositionStart"?N==="onCompositionEnd"&&$n&&(C=$f()):(Qa=m,Sr="value"in Qa?Qa.value:Qa.textContent,$n=!0)),T=Zu(d,N),0<T.length&&(N=new pd(N,e,null,a,m),g.push({event:N,listeners:T}),C?N.data=C:(C=e0(a),C!==null&&(N.data=C)))),(C=xh?_h(e,a):wh(e,a))&&(N=Zu(d,"onBeforeInput"),0<N.length&&(T=new pd("onBeforeInput","beforeinput",null,a,m),g.push({event:T,listeners:N}),T.data=C)),pv(g,e,d,a,m)}Fp(g,t)})}function gl(e,t,a){return{instance:e,listener:t,currentTarget:a}}function Zu(e,t){for(var a=t+"Capture",n=[];e!==null;){var i=e,l=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||l===null||(i=ul(e,a),i!=null&&n.unshift(gl(e,i,l)),i=ul(e,t),i!=null&&n.push(gl(e,i,l))),e.tag===3)return n;e=e.return}return[]}function gv(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function cf(e,t,a,n,i){for(var l=t._reactName,u=[];a!==null&&a!==n;){var c=a,o=c.alternate,d=c.stateNode;if(c=c.tag,o!==null&&o===n)break;c!==5&&c!==26&&c!==27||d===null||(o=d,i?(d=ul(a,l),d!=null&&u.unshift(gl(a,d,o))):i||(d=ul(a,l),d!=null&&u.push(gl(a,d,o)))),a=a.return}u.length!==0&&e.push({event:t,listeners:u})}var hv=/\r\n?/g,vv=/\u0000|\uFFFD/g;function of(e){return(typeof e=="string"?e:""+e).replace(hv,`
`).replace(vv,"")}function Ip(e,t){return t=of(t),of(e)===t}function fe(e,t,a,n,i,l){switch(a){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||mi(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&mi(e,""+n);break;case"className":Wl(e,"class",n);break;case"tabIndex":Wl(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Wl(e,a,n);break;case"style":Wf(e,n,l);break;case"data":if(t!=="object"){Wl(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=su(""+n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(a==="formAction"?(t!=="input"&&fe(e,t,"name",i.name,i,null),fe(e,t,"formEncType",i.formEncType,i,null),fe(e,t,"formMethod",i.formMethod,i,null),fe(e,t,"formTarget",i.formTarget,i,null)):(fe(e,t,"encType",i.encType,i,null),fe(e,t,"method",i.method,i,null),fe(e,t,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=su(""+n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=wa);break;case"onScroll":n!=null&&$("scroll",e);break;case"onScrollEnd":n!=null&&$("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(x(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(x(60));e.innerHTML=a}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=su(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""+n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":$("beforetoggle",e),$("toggle",e),ru(e,"popover",n);break;case"xlinkActuate":ma(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":ma(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":ma(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":ma(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":ma(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":ma(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":ma(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":ma(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":ma(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":ru(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Kg.get(a)||a,ru(e,a,n))}}function lr(e,t,a,n,i,l){switch(a){case"style":Wf(e,n,l);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(x(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(x(60));e.innerHTML=a}}break;case"children":typeof n=="string"?mi(e,n):(typeof n=="number"||typeof n=="bigint")&&mi(e,""+n);break;case"onScroll":n!=null&&$("scroll",e);break;case"onScrollEnd":n!=null&&$("scrollend",e);break;case"onClick":n!=null&&(e.onclick=wa);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Gf.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),t=a.slice(2,i?a.length-7:void 0),l=e[ht]||null,l=l!=null?l[a]:null,typeof l=="function"&&e.removeEventListener(t,l,i),typeof n=="function")){typeof l!="function"&&l!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,n,i);break e}a in e?e[a]=n:n===!0?e.setAttribute(a,""):ru(e,a,n)}}}function et(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":$("error",e),$("load",e);var n=!1,i=!1,l;for(l in a)if(a.hasOwnProperty(l)){var u=a[l];if(u!=null)switch(l){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(x(137,t));default:fe(e,t,l,u,a,null)}}i&&fe(e,t,"srcSet",a.srcSet,a,null),n&&fe(e,t,"src",a.src,a,null);return;case"input":$("invalid",e);var c=l=u=i=null,o=null,d=null;for(n in a)if(a.hasOwnProperty(n)){var m=a[n];if(m!=null)switch(n){case"name":i=m;break;case"type":u=m;break;case"checked":o=m;break;case"defaultChecked":d=m;break;case"value":l=m;break;case"defaultValue":c=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(x(137,t));break;default:fe(e,t,n,m,a,null)}}Zf(e,l,c,o,d,u,i,!1);return;case"select":$("invalid",e),n=u=l=null;for(i in a)if(a.hasOwnProperty(i)&&(c=a[i],c!=null))switch(i){case"value":l=c;break;case"defaultValue":u=c;break;case"multiple":n=c;default:fe(e,t,i,c,a,null)}t=l,a=u,e.multiple=!!n,t!=null?ui(e,!!n,t,!1):a!=null&&ui(e,!!n,a,!0);return;case"textarea":$("invalid",e),l=i=n=null;for(u in a)if(a.hasOwnProperty(u)&&(c=a[u],c!=null))switch(u){case"value":n=c;break;case"defaultValue":i=c;break;case"children":l=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(x(91));break;default:fe(e,t,u,c,a,null)}Jf(e,n,i,l);return;case"option":for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null)&&(o==="selected"?e.selected=n&&typeof n!="function"&&typeof n!="symbol":fe(e,t,o,n,a,null));return;case"dialog":$("beforetoggle",e),$("toggle",e),$("cancel",e),$("close",e);break;case"iframe":case"object":$("load",e);break;case"video":case"audio":for(n=0;n<ml.length;n++)$(ml[n],e);break;case"image":$("error",e),$("load",e);break;case"details":$("toggle",e);break;case"embed":case"source":case"link":$("error",e),$("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(d in a)if(a.hasOwnProperty(d)&&(n=a[d],n!=null))switch(d){case"children":case"dangerouslySetInnerHTML":throw Error(x(137,t));default:fe(e,t,d,n,a,null)}return;default:if(_r(t)){for(m in a)a.hasOwnProperty(m)&&(n=a[m],n!==void 0&&lr(e,t,m,n,a,void 0));return}}for(c in a)a.hasOwnProperty(c)&&(n=a[c],n!=null&&fe(e,t,c,n,a,null))}function bv(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,l=null,u=null,c=null,o=null,d=null,m=null;for(p in a){var g=a[p];if(a.hasOwnProperty(p)&&g!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":o=g;default:n.hasOwnProperty(p)||fe(e,t,p,null,n,g)}}for(var f in n){var p=n[f];if(g=a[f],n.hasOwnProperty(f)&&(p!=null||g!=null))switch(f){case"type":l=p;break;case"name":i=p;break;case"checked":d=p;break;case"defaultChecked":m=p;break;case"value":u=p;break;case"defaultValue":c=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(x(137,t));break;default:p!==g&&fe(e,t,f,p,n,g)}}Ao(e,u,c,o,d,m,l,i);return;case"select":p=u=c=f=null;for(l in a)if(o=a[l],a.hasOwnProperty(l)&&o!=null)switch(l){case"value":break;case"multiple":p=o;default:n.hasOwnProperty(l)||fe(e,t,l,null,n,o)}for(i in n)if(l=n[i],o=a[i],n.hasOwnProperty(i)&&(l!=null||o!=null))switch(i){case"value":f=l;break;case"defaultValue":c=l;break;case"multiple":u=l;default:l!==o&&fe(e,t,i,l,n,o)}t=c,a=u,n=p,f!=null?ui(e,!!a,f,!1):!!n!=!!a&&(t!=null?ui(e,!!a,t,!0):ui(e,!!a,a?[]:"",!1));return;case"textarea":p=f=null;for(c in a)if(i=a[c],a.hasOwnProperty(c)&&i!=null&&!n.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:fe(e,t,c,null,n,i)}for(u in n)if(i=n[u],l=a[u],n.hasOwnProperty(u)&&(i!=null||l!=null))switch(u){case"value":f=i;break;case"defaultValue":p=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(x(91));break;default:i!==l&&fe(e,t,u,i,n,l)}Kf(e,f,p);return;case"option":for(var y in a)f=a[y],a.hasOwnProperty(y)&&f!=null&&!n.hasOwnProperty(y)&&(y==="selected"?e.selected=!1:fe(e,t,y,null,n,f));for(o in n)f=n[o],p=a[o],n.hasOwnProperty(o)&&f!==p&&(f!=null||p!=null)&&(o==="selected"?e.selected=f&&typeof f!="function"&&typeof f!="symbol":fe(e,t,o,f,n,p));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var _ in a)f=a[_],a.hasOwnProperty(_)&&f!=null&&!n.hasOwnProperty(_)&&fe(e,t,_,null,n,f);for(d in n)if(f=n[d],p=a[d],n.hasOwnProperty(d)&&f!==p&&(f!=null||p!=null))switch(d){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(x(137,t));break;default:fe(e,t,d,f,n,p)}return;default:if(_r(t)){for(var E in a)f=a[E],a.hasOwnProperty(E)&&f!==void 0&&!n.hasOwnProperty(E)&&lr(e,t,E,void 0,n,f);for(m in n)f=n[m],p=a[m],!n.hasOwnProperty(m)||f===p||f===void 0&&p===void 0||lr(e,t,m,f,n,p);return}}for(var r in a)f=a[r],a.hasOwnProperty(r)&&f!=null&&!n.hasOwnProperty(r)&&fe(e,t,r,null,n,f);for(g in n)f=n[g],p=a[g],!n.hasOwnProperty(g)||f===p||f==null&&p==null||fe(e,t,g,f,n,p)}function rf(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function yv(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],l=i.transferSize,u=i.initiatorType,c=i.duration;if(l&&c&&rf(u)){for(u=0,c=i.responseEnd,n+=1;n<a.length;n++){var o=a[n],d=o.startTime;if(d>c)break;var m=o.transferSize,g=o.initiatorType;m&&rf(g)&&(o=o.responseEnd,u+=m*(o<c?1:(c-d)/(o-d)))}if(--n,t+=8*(l+u)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var ur=null,cr=null;function Ku(e){return e.nodeType===9?e:e.ownerDocument}function sf(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Pp(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function or(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var bo=null;function xv(){var e=window.event;return e&&e.type==="popstate"?e===bo?!1:(bo=e,!0):(bo=null,!1)}var em=typeof setTimeout=="function"?setTimeout:void 0,_v=typeof clearTimeout=="function"?clearTimeout:void 0,df=typeof Promise=="function"?Promise:void 0,wv=typeof queueMicrotask=="function"?queueMicrotask:typeof df<"u"?function(e){return df.resolve(null).then(e).catch(Sv)}:em;function Sv(e){setTimeout(function(){throw e})}function rn(e){return e==="head"}function ff(e,t){var a=t,n=0;do{var i=a.nextSibling;if(e.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){e.removeChild(i),wi(t);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")il(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,il(a);for(var l=a.firstChild;l;){var u=l.nextSibling,c=l.nodeName;l[Sl]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&l.rel.toLowerCase()==="stylesheet"||a.removeChild(l),l=u}}else a==="body"&&il(e.ownerDocument.body);a=i}while(a);wi(t)}function pf(e,t){var a=e;e=0;do{var n=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=n}while(a)}function rr(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":rr(a),xr(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Ev(e,t,a,n){for(;e.nodeType===1;){var i=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[Sl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var l=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=Gt(e.nextSibling),e===null)break}return null}function Tv(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Gt(e.nextSibling),e===null))return null;return e}function tm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Gt(e.nextSibling),e===null))return null;return e}function sr(e){return e.data==="$?"||e.data==="$~"}function dr(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function zv(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function Gt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var fr=null;function mf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Gt(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function gf(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function am(e,t,a){switch(t=Ku(a),e){case"html":if(e=t.documentElement,!e)throw Error(x(452));return e;case"head":if(e=t.head,!e)throw Error(x(453));return e;case"body":if(e=t.body,!e)throw Error(x(454));return e;default:throw Error(x(451))}}function il(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);xr(e)}var Qt=new Map,hf=new Set;function Ju(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Da=oe.d;oe.d={f:Mv,r:Nv,D:kv,C:Av,L:Cv,m:Dv,X:Rv,S:Ov,M:Hv};function Mv(){var e=Da.f(),t=dc();return e||t}function Nv(e){var t=Ei(e);t!==null&&t.tag===5&&t.type==="form"?W0(t):Da.r(e)}var Ni=typeof document>"u"?null:document;function nm(e,t,a){var n=Ni;if(n&&typeof t=="string"&&t){var i=Lt(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:a,href:t},n.querySelector(i)===null&&(t=n.createElement("link"),et(t,"link",e),Ze(t),n.head.appendChild(t)))}}function kv(e){Da.D(e),nm("dns-prefetch",e,null)}function Av(e,t){Da.C(e,t),nm("preconnect",e,t)}function Cv(e,t,a){Da.L(e,t,a);var n=Ni;if(n&&e&&t){var i='link[rel="preload"][as="'+Lt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+Lt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+Lt(a.imageSizes)+'"]')):i+='[href="'+Lt(e)+'"]';var l=i;switch(t){case"style":l=_i(e);break;case"script":l=ki(e)}Qt.has(l)||(e=Se({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Qt.set(l,e),n.querySelector(i)!==null||t==="style"&&n.querySelector(kl(l))||t==="script"&&n.querySelector(Al(l))||(t=n.createElement("link"),et(t,"link",e),Ze(t),n.head.appendChild(t)))}}function Dv(e,t){Da.m(e,t);var a=Ni;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+Lt(n)+'"][href="'+Lt(e)+'"]',l=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=ki(e)}if(!Qt.has(l)&&(e=Se({rel:"modulepreload",href:e},t),Qt.set(l,e),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Al(l)))return}n=a.createElement("link"),et(n,"link",e),Ze(n),a.head.appendChild(n)}}}function Ov(e,t,a){Da.S(e,t,a);var n=Ni;if(n&&e){var i=li(n).hoistableStyles,l=_i(e);t=t||"default";var u=i.get(l);if(!u){var c={loading:0,preload:null};if(u=n.querySelector(kl(l)))c.loading=5;else{e=Se({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Qt.get(l))&&ls(e,a);var o=u=n.createElement("link");Ze(o),et(o,"link",e),o._p=new Promise(function(d,m){o.onload=d,o.onerror=m}),o.addEventListener("load",function(){c.loading|=1}),o.addEventListener("error",function(){c.loading|=2}),c.loading|=4,xu(u,t,n)}u={type:"stylesheet",instance:u,count:1,state:c},i.set(l,u)}}}function Rv(e,t){Da.X(e,t);var a=Ni;if(a&&e){var n=li(a).hoistableScripts,i=ki(e),l=n.get(i);l||(l=a.querySelector(Al(i)),l||(e=Se({src:e,async:!0},t),(t=Qt.get(i))&&us(e,t),l=a.createElement("script"),Ze(l),et(l,"link",e),a.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(i,l))}}function Hv(e,t){Da.M(e,t);var a=Ni;if(a&&e){var n=li(a).hoistableScripts,i=ki(e),l=n.get(i);l||(l=a.querySelector(Al(i)),l||(e=Se({src:e,async:!0,type:"module"},t),(t=Qt.get(i))&&us(e,t),l=a.createElement("script"),Ze(l),et(l,"link",e),a.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(i,l))}}function vf(e,t,a,n){var i=(i=Ja.current)?Ju(i):null;if(!i)throw Error(x(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=_i(a.href),a=li(i).hoistableStyles,n=a.get(t),n||(n={type:"style",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=_i(a.href);var l=li(i).hoistableStyles,u=l.get(e);if(u||(i=i.ownerDocument||i,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,u),(l=i.querySelector(kl(e)))&&!l._p&&(u.instance=l,u.state.loading=5),Qt.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Qt.set(e,a),l||Uv(i,e,a,u.state))),t&&n===null)throw Error(x(528,""));return u}if(t&&n!==null)throw Error(x(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=ki(a),a=li(i).hoistableScripts,n=a.get(t),n||(n={type:"script",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(x(444,e))}}function _i(e){return'href="'+Lt(e)+'"'}function kl(e){return'link[rel="stylesheet"]['+e+"]"}function im(e){return Se({},e,{"data-precedence":e.precedence,precedence:null})}function Uv(e,t,a,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),et(t,"link",a),Ze(t),e.head.appendChild(t))}function ki(e){return'[src="'+Lt(e)+'"]'}function Al(e){return"script[async]"+e}function bf(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+Lt(a.href)+'"]');if(n)return t.instance=n,Ze(n),n;var i=Se({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),Ze(n),et(n,"style",i),xu(n,a.precedence,e),t.instance=n;case"stylesheet":i=_i(a.href);var l=e.querySelector(kl(i));if(l)return t.state.loading|=4,t.instance=l,Ze(l),l;n=im(a),(i=Qt.get(i))&&ls(n,i),l=(e.ownerDocument||e).createElement("link"),Ze(l);var u=l;return u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),et(l,"link",n),t.state.loading|=4,xu(l,a.precedence,e),t.instance=l;case"script":return l=ki(a.src),(i=e.querySelector(Al(l)))?(t.instance=i,Ze(i),i):(n=a,(i=Qt.get(l))&&(n=Se({},a),us(n,i)),e=e.ownerDocument||e,i=e.createElement("script"),Ze(i),et(i,"link",n),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(x(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,xu(n,a.precedence,e));return t.instance}function xu(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,l=i,u=0;u<n.length;u++){var c=n[u];if(c.dataset.precedence===t)l=c;else if(l!==i)break}l?l.parentNode.insertBefore(e,l.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function ls(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function us(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var _u=null;function yf(e,t,a){if(_u===null){var n=new Map,i=_u=new Map;i.set(a,n)}else i=_u,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),i=0;i<a.length;i++){var l=a[i];if(!(l[Sl]||l[$e]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var u=l.getAttribute(t)||"";u=e+u;var c=n.get(u);c?c.push(l):n.set(u,[l])}}return n}function xf(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Bv(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function lm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Lv(e,t,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=_i(n.href),l=t.querySelector(kl(i));if(l){t=l._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Wu.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=l,Ze(l);return}l=t.ownerDocument||t,n=im(n),(i=Qt.get(i))&&ls(n,i),l=l.createElement("link"),Ze(l);var u=l;u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),et(l,"link",n),a.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Wu.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var yo=0;function qv(e,t){return e.stylesheets&&e.count===0&&wu(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var n=setTimeout(function(){if(e.stylesheets&&wu(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+t);0<e.imgBytes&&yo===0&&(yo=62500*yv());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&wu(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>yo?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function Wu(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)wu(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Fu=null;function wu(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Fu=new Map,t.forEach(Yv,e),Fu=null,Wu.call(e))}function Yv(e,t){if(!(t.state.loading&4)){var a=Fu.get(e);if(a)var n=a.get(null);else{a=new Map,Fu.set(e,a);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<i.length;l++){var u=i[l];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(a.set(u.dataset.precedence,u),n=u)}n&&a.set(null,n)}i=t.instance,u=i.getAttribute("data-precedence"),l=a.get(u)||n,l===n&&a.set(null,i),a.set(u,i),this.count++,n=Wu.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),l?l.parentNode.insertBefore(i,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var hl={$$typeof:_a,Provider:null,Consumer:null,_currentValue:yn,_currentValue2:yn,_threadCount:0};function jv(e,t,a,n,i,l,u,c,o){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Qc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qc(0),this.hiddenUpdates=Qc(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=l,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function um(e,t,a,n,i,l,u,c,o,d,m,g){return e=new jv(e,t,a,u,o,d,m,g,c),t=1,l===!0&&(t|=24),l=St(3,null,null,t),e.current=l,l.stateNode=e,t=Dr(),t.refCount++,e.pooledCache=t,t.refCount++,l.memoizedState={element:n,isDehydrated:a,cache:t},Hr(l),e}function cm(e){return e?(e=ti,e):ti}function om(e,t,a,n,i,l){i=cm(i),n.context===null?n.context=i:n.pendingContext=i,n=Fa(t),n.payload={element:a},l=l===void 0?null:l,l!==null&&(n.callback=l),a=$a(e,n,t),a!==null&&(gt(a,e,t),Fi(a,e,t))}function _f(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function cs(e,t){_f(e,t),(e=e.alternate)&&_f(e,t)}function rm(e){if(e.tag===13||e.tag===31){var t=Dn(e,67108864);t!==null&&gt(t,e,67108864),cs(e,67108864)}}function wf(e){if(e.tag===13||e.tag===31){var t=Nt();t=br(t);var a=Dn(e,t);a!==null&&gt(a,e,t),cs(e,t)}}var $u=!0;function Xv(e,t,a,n){var i=X.T;X.T=null;var l=oe.p;try{oe.p=2,os(e,t,a,n)}finally{oe.p=l,X.T=i}}function Gv(e,t,a,n){var i=X.T;X.T=null;var l=oe.p;try{oe.p=8,os(e,t,a,n)}finally{oe.p=l,X.T=i}}function os(e,t,a,n){if($u){var i=pr(n);if(i===null)vo(e,t,n,Iu,a),Sf(e,n);else if(Vv(i,e,t,a,n))n.stopPropagation();else if(Sf(e,n),t&4&&-1<Qv.indexOf(e)){for(;i!==null;){var l=Ei(i);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var u=hn(l.pendingLanes);if(u!==0){var c=l;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var o=1<<31-Mt(u);c.entanglements[1]|=o,u&=~o}sa(l),(ce&6)===0&&(ju=Tt()+500,Nl(0,!1))}}break;case 31:case 13:c=Dn(l,2),c!==null&&gt(c,l,2),dc(),cs(l,2)}if(l=pr(n),l===null&&vo(e,t,n,Iu,a),l===i)break;i=l}i!==null&&n.stopPropagation()}else vo(e,t,n,null,a)}}function pr(e){return e=wr(e),rs(e)}var Iu=null;function rs(e){if(Iu=null,e=Wn(e),e!==null){var t=yl(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=kf(t),e!==null)return e;e=null}else if(a===31){if(e=Af(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Iu=e,null}function sm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Cg()){case Rf:return 2;case Hf:return 8;case Mu:case Dg:return 32;case Uf:return 268435456;default:return 32}default:return 32}}var mr=!1,en=null,tn=null,an=null,vl=new Map,bl=new Map,Xa=[],Qv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Sf(e,t){switch(e){case"focusin":case"focusout":en=null;break;case"dragenter":case"dragleave":tn=null;break;case"mouseover":case"mouseout":an=null;break;case"pointerover":case"pointerout":vl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":bl.delete(t.pointerId)}}function qi(e,t,a,n,i,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:l,targetContainers:[i]},t!==null&&(t=Ei(t),t!==null&&rm(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Vv(e,t,a,n,i){switch(t){case"focusin":return en=qi(en,e,t,a,n,i),!0;case"dragenter":return tn=qi(tn,e,t,a,n,i),!0;case"mouseover":return an=qi(an,e,t,a,n,i),!0;case"pointerover":var l=i.pointerId;return vl.set(l,qi(vl.get(l)||null,e,t,a,n,i)),!0;case"gotpointercapture":return l=i.pointerId,bl.set(l,qi(bl.get(l)||null,e,t,a,n,i)),!0}return!1}function dm(e){var t=Wn(e.target);if(t!==null){var a=yl(t);if(a!==null){if(t=a.tag,t===13){if(t=kf(a),t!==null){e.blockedOn=t,ld(e.priority,function(){wf(a)});return}}else if(t===31){if(t=Af(a),t!==null){e.blockedOn=t,ld(e.priority,function(){wf(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Su(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=pr(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);Do=n,a.target.dispatchEvent(n),Do=null}else return t=Ei(a),t!==null&&rm(t),e.blockedOn=a,!1;t.shift()}return!0}function Ef(e,t,a){Su(e)&&a.delete(t)}function Zv(){mr=!1,en!==null&&Su(en)&&(en=null),tn!==null&&Su(tn)&&(tn=null),an!==null&&Su(an)&&(an=null),vl.forEach(Ef),bl.forEach(Ef)}function cu(e,t){e.blockedOn===t&&(e.blockedOn=null,mr||(mr=!0,Xe.unstable_scheduleCallback(Xe.unstable_NormalPriority,Zv)))}var ou=null;function Tf(e){ou!==e&&(ou=e,Xe.unstable_scheduleCallback(Xe.unstable_NormalPriority,function(){ou===e&&(ou=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],i=e[t+2];if(typeof n!="function"){if(rs(n||a)===null)continue;break}var l=Ei(a);l!==null&&(e.splice(t,3),t-=3,Jo(l,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function wi(e){function t(o){return cu(o,e)}en!==null&&cu(en,e),tn!==null&&cu(tn,e),an!==null&&cu(an,e),vl.forEach(t),bl.forEach(t);for(var a=0;a<Xa.length;a++){var n=Xa[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<Xa.length&&(a=Xa[0],a.blockedOn===null);)dm(a),a.blockedOn===null&&Xa.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],l=a[n+1],u=i[ht]||null;if(typeof l=="function")u||Tf(a);else if(u){var c=null;if(l&&l.hasAttribute("formAction")){if(i=l,u=l[ht]||null)c=u.formAction;else if(rs(i)!==null)continue}else c=u.action;typeof c=="function"?a[n+1]=c:(a.splice(n,3),n-=3),Tf(a)}}}function fm(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(u){return i=u})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function ss(e){this._internalRoot=e}mc.prototype.render=ss.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(x(409));var a=t.current,n=Nt();om(a,n,e,t,null,null)};mc.prototype.unmount=ss.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;om(e.current,2,null,e,null,null),dc(),t[Si]=null}};function mc(e){this._internalRoot=e}mc.prototype.unstable_scheduleHydration=function(e){if(e){var t=jf();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Xa.length&&t!==0&&t<Xa[a].priority;a++);Xa.splice(a,0,e),a===0&&dm(e)}};var zf=Mf.version;if(zf!=="19.2.4")throw Error(x(527,zf,"19.2.4"));oe.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(x(188)):(e=Object.keys(e).join(","),Error(x(268,e)));return e=Eg(t),e=e!==null?Cf(e):null,e=e===null?null:e.stateNode,e};var Kv={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:X,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Yi=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Yi.isDisabled&&Yi.supportsFiber))try{xl=Yi.inject(Kv),zt=Yi}catch{}var Yi;gc.createRoot=function(e,t){if(!Nf(e))throw Error(x(299));var a=!1,n="",i=np,l=ip,u=lp;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=um(e,1,!1,null,null,a,n,null,i,l,u,fm),e[Si]=t.current,is(e),new ss(t)};gc.hydrateRoot=function(e,t,a){if(!Nf(e))throw Error(x(299));var n=!1,i="",l=np,u=ip,c=lp,o=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(l=a.onUncaughtError),a.onCaughtError!==void 0&&(u=a.onCaughtError),a.onRecoverableError!==void 0&&(c=a.onRecoverableError),a.formState!==void 0&&(o=a.formState)),t=um(e,1,!0,t,a??null,n,i,o,l,u,c,fm),t.context=cm(null),a=t.current,n=Nt(),n=br(n),i=Fa(n),i.callback=null,$a(a,i,n),a=n,t.current.lanes=a,wl(t,a),sa(t),e[Si]=t.current,is(e),new mc(t)};gc.version="19.2.4"});var hm=na((Ny,gm)=>{"use strict";function mm(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(mm)}catch(e){console.error(e)}}mm(),gm.exports=pm()});var bm=na(hc=>{"use strict";var Jv=Symbol.for("react.transitional.element"),Wv=Symbol.for("react.fragment");function vm(e,t,a){var n=null;if(a!==void 0&&(n=""+a),t.key!==void 0&&(n=""+t.key),"key"in t){a={};for(var i in t)i!=="key"&&(a[i]=t[i])}else a=t;return t=a.ref,{$$typeof:Jv,type:e,key:n,ref:t!==void 0?t:null,props:a}}hc.Fragment=Wv;hc.jsx=vm;hc.jsxs=vm});var ie=na((Ay,ym)=>{"use strict";ym.exports=bm()});var Hn=G(We()),Qm=G(hm());var xm=G(We()),bt=G(ie());function vc({tone:e="neutral",size:t="sm",dot:a,live:n,icon:i,count:l,max:u=99,className:c,children:o,...d}){let m=Fv.includes(e)?e:"neutral",g=t==="md"?"md":"sm",f=typeof l=="number"&&Number.isFinite(l),p=f?null:n||a?"dot":i!=null&&i!==!1?"icon":null;return!f&&!p&&(o==null||o===!1||o==="")?null:(0,bt.jsxs)(bt.Fragment,{children:[(0,bt.jsx)("style",{href:"ui-badge-clean",precedence:"default",children:tb}),(0,bt.jsxs)("span",{className:["ui-bdgc",c].filter(Boolean).join(" "),"data-tone":m,"data-size":g,"data-count":f?"":void 0,"data-lead":p??void 0,...d,children:[p==="dot"&&(0,bt.jsx)("span",{className:"ui-bdgc__dot","data-live":n?"":void 0,"aria-hidden":"true"}),p==="icon"&&(0,bt.jsx)("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:(0,bt.jsx)(Pv,{icon:i})}),f?$v(l,u):(0,bt.jsx)("span",{className:"ui-bdgc__label",children:o})]})]})}var Fv=["neutral","info","success","warning","danger","purple"],$v=(e,t)=>{let a=Math.max(0,Math.floor(e)),n=Math.max(0,Math.floor(Number.isFinite(t)?t:99)),i=l=>new Intl.NumberFormat().format(l);return a>n?`${i(n)}+`:i(a)},Iv=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Pv({icon:e}){return Iv(e)?(0,bt.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...n}],i)=>(0,xm.createElement)(t,{...n,key:String(a??i),..."strokeWidth"in n?{strokeWidth:eb}:null}))}):(0,bt.jsx)(bt.Fragment,{children:e})}var eb=2,tb=`
/* Colors as variables \u2013 override them on .ui-bdgc (see Theming in the docs) */
.ui-bdgc {
  --ui-bdgc-neutral-bg: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-bdgc-neutral-fg: rgba(0, 0, 0, 0.61);
  --ui-bdgc-neutral-dot: rgba(0, 0, 0, 0.3);
  --ui-bdgc-info-bg: var(--aui-info-soft, #008ff519);
  --ui-bdgc-info-fg: var(--aui-info, #006dcbf2);
  --ui-bdgc-success-bg: var(--aui-success-soft, #00a43319);
  --ui-bdgc-success-fg: var(--aui-success, #007d2ee0);
  --ui-bdgc-warning-bg: var(--aui-warning-soft, #ff9c0029);
  --ui-bdgc-warning-fg: var(--aui-warning, #b25e00);
  --ui-bdgc-danger-bg: var(--aui-danger-soft, #f52b0018);
  --ui-bdgc-danger-fg: var(--aui-danger, #d72400da);
  --ui-bdgc-purple-bg: color-mix(in srgb, var(--aui-purple, #a651f0) 11%, transparent);
  --ui-bdgc-purple-fg: #8a35d6;

  --bg: var(--ui-bdgc-neutral-bg);
  --fg: var(--ui-bdgc-neutral-fg);
  --dot: currentColor;
  --h: 18px;
  --pad: 6px;
  --lead: 4px;
  --mark: 12px;

  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  max-width: 100%;
  height: var(--h);
  padding: 0 var(--pad);
  border-radius: calc(var(--aui-radius-sm, 5px) - 1px);
  background: var(--bg);
  color: var(--fg);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0;
  white-space: nowrap;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
}
.ui-bdgc[data-size="md"] {
  --h: 20px;
  --pad: 7px;
  --lead: 5px;
  --mark: 13px;
  gap: 5px;
  border-radius: var(--aui-radius-sm, 5px);
  font-size: 12px;
}
/* A dot or icon in front sits a little closer to the edge, so it looks as far in as the text on the other side */
.ui-bdgc[data-lead] {
  padding-inline-start: var(--lead);
}

.ui-bdgc[data-tone="neutral"] { --dot: var(--ui-bdgc-neutral-dot); }
.ui-bdgc[data-tone="info"] { --bg: var(--ui-bdgc-info-bg); --fg: var(--ui-bdgc-info-fg); }
.ui-bdgc[data-tone="success"] { --bg: var(--ui-bdgc-success-bg); --fg: var(--ui-bdgc-success-fg); }
.ui-bdgc[data-tone="warning"] { --bg: var(--ui-bdgc-warning-bg); --fg: var(--ui-bdgc-warning-fg); }
.ui-bdgc[data-tone="danger"] { --bg: var(--ui-bdgc-danger-bg); --fg: var(--ui-bdgc-danger-fg); }
.ui-bdgc[data-tone="purple"] { --bg: var(--ui-bdgc-purple-bg); --fg: var(--ui-bdgc-purple-fg); }

/* Long text ends in \u2026 instead of pushing the row wider */
.ui-bdgc__label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ui-bdgc__dot {
  position: relative;
  flex: none;
  width: 6px;
  height: 6px;
  margin: 0 1px;
  border-radius: 50%;
  background: var(--dot);
}
/* Live: a soft halo grows out of the dot and fades, over and over */
.ui-bdgc__dot[data-live]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--dot);
  animation: ui-bdgc-live 1.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
@keyframes ui-bdgc-live {
  0% { transform: scale(1); opacity: 0.5; }
  70%, 100% { transform: scale(2.6); opacity: 0; }
}

.ui-bdgc__icon {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--mark);
  height: var(--mark);
}
.ui-bdgc__icon > svg,
.ui-bdgc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}

/* Count: round, at least as wide as it is high, the number centred */
.ui-bdgc[data-count] {
  justify-content: center;
  min-width: var(--h);
  padding: 0 5px;
  border-radius: 999px;
}

@media (prefers-reduced-motion: reduce) {
  .ui-bdgc__dot[data-live]::after {
    animation: none;
    opacity: 0;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-bdgc {
  --ui-bdgc-neutral-bg: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-bdgc-neutral-fg: rgba(255, 255, 255, 0.62);
  --ui-bdgc-neutral-dot: rgba(255, 255, 255, 0.34);
  --ui-bdgc-info-bg: var(--aui-info-soft, #0077ff3a);
  --ui-bdgc-info-fg: var(--aui-info, #70b8ff);
  --ui-bdgc-success-bg: var(--aui-success-soft, #00f04a1f);
  --ui-bdgc-success-fg: var(--aui-success, #5fc88a);
  --ui-bdgc-warning-bg: var(--aui-warning-soft, #fb6a0025);
  --ui-bdgc-warning-fg: var(--aui-warning, #ffb35c);
  --ui-bdgc-danger-bg: var(--aui-danger-soft, #ff35232b);
  --ui-bdgc-danger-fg: var(--aui-danger, #ff8a7a);
  --ui-bdgc-purple-bg: color-mix(in srgb, var(--aui-purple, #b98af0) 16%, transparent);
  --ui-bdgc-purple-fg: #c9a2f5;
}
`;var Vt=G(We()),yt=G(ie());function tt({variant:e="primary",size:t="md",loading:a=!1,icon:n,iconRight:i,children:l,className:u,disabled:c,onClick:o,onPointerEnter:d,type:m="button",ref:g,...f}){let p=typeof l=="string"?l:void 0,y=l!=null&&l!==!1&&l!=="",_=!y&&!!(n||i),E=ab.includes(e)?e:"primary",r=nb.includes(t)?t:"md",s=(0,Vt.useRef)(null),h=(0,Vt.useRef)(0),[v,z]=(0,Vt.useState)(!1);(0,Vt.useEffect)(()=>z(!0),[]);let U=p??"label",T=a&&n?"spinner":wm(n),C=wm(i),N=`${U}|${T}|${C}`,D=(0,Vt.useRef)(N);return(0,Vt.useLayoutEffect)(()=>{let B=s.current;if(!B)return;let J=B.getBoundingClientRect().width,O=h.current,j=D.current!==N;h.current=J,D.current=N,!(!j||!O||Math.abs(O-J)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||B.animate([{width:`${O}px`},{width:`${J}px`}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),(0,yt.jsxs)(yt.Fragment,{children:[(0,yt.jsx)("style",{href:"ui-button-clean",precedence:"default",children:ub}),(0,yt.jsxs)("button",{type:m,className:["ui-buttonc",u].filter(Boolean).join(" "),"data-variant":E,"data-size":r,"data-loading":a||void 0,"data-icon-only":_||void 0,"data-icon-left":!_&&!!n||void 0,"data-icon-right":!_&&!!i||void 0,"data-ready":v||void 0,ref:B=>{s.current=B,typeof g=="function"?g(B):g&&(g.current=B)},disabled:c,"aria-busy":a||void 0,"aria-disabled":a||void 0,onClick:B=>{if(a){B.preventDefault();return}o?.(B)},onPointerEnter:B=>{let J=B.currentTarget.querySelector(".ui-buttonc__label");J&&p&&!f.title&&(J.title=J.scrollWidth>J.clientWidth+1?p:""),d?.(B)},...f,children:[n&&(0,yt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:_m,children:a?(0,yt.jsx)(ib,{}):n},`icon-${T}`),y&&(0,yt.jsx)("span",{className:"ui-buttonc__label","data-text":p,dir:"auto",children:l},`label-${U}`),i&&(0,yt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:_m,children:i},`icon-right-${C}`)]})]})}var ab=["primary","secondary","ghost","destructive"],nb=["sm","md","lg"],_m=e=>{e.target instanceof HTMLImageElement&&(e.target.style.visibility="hidden")},ib=()=>(0,yt.jsxs)("svg",{className:"ui-buttonc__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[(0,yt.jsx)("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),(0,yt.jsx)("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),ds=new WeakMap,lb=1;function wm(e){if(!(0,Vt.isValidElement)(e)||typeof e.type=="string")return 0;let t=e.type;return ds.has(t)||ds.set(t,lb++),ds.get(t)}var ub=`
/* Colors and motion as variables \u2013 override them on .ui-buttonc (see Theming in the docs) */
.ui-buttonc {
  --ui-btnc-title: var(--aui-ink, #000);
  --ui-btnc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-btnc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-btnc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-btnc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-btnc-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-btnc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-btnc-surface: var(--aui-surface, #ffffff);
  --ui-btnc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-btnc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-btnc-wash: rgba(0, 0, 0, 0.03);
  --ui-btnc-danger: var(--aui-danger, #c4320a);
  --ui-btnc-danger-bg: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-btnc-danger-bg-hover: color-mix(in srgb, var(--aui-red, #f04438) 12%, transparent);
  --ui-btnc-shine: rgba(255, 255, 255, 0.82);
  --ui-btnc-shine-on-solid: #ffffff;
  --ui-btnc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-btnc-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --ui-btnc-load: 650ms;

  --h: 28px;
  --px: 10px;
  --gap: 6px;
  --fs: 13px;
  --lh: 20px;
  --icon: 16px;
  --radius: var(--aui-radius, 6px);

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--gap);
  box-sizing: border-box;
  height: var(--h);
  padding: 0 var(--px);
  margin: 0;
  border: 0;
  border-radius: var(--radius);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--fs);
  font-weight: 500;
  line-height: var(--lh);
  letter-spacing: 0;
  max-width: 100%;
  min-width: 0;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  transition:
    background-color 140ms ease,
    color 140ms ease,
    box-shadow 140ms ease,
    transform 160ms var(--ui-btnc-ease),
    opacity 140ms ease;
}

/* Sizes: 24 \xB7 28 \xB7 32 high (taller on touch screens, see below) */
.ui-buttonc[data-size="sm"] {
  --h: 24px;
  --px: 8px;
  --gap: 4px;
  --fs: 12px;
  --lh: 16px;
  --icon: 14px;
  --radius: var(--aui-radius, 6px);
}
.ui-buttonc[data-size="lg"] {
  --h: 32px;
  --px: 12px;
  --gap: 6px;
  --fs: 13px;
  --icon: 16px;
  --radius: var(--aui-radius, 6px);
}
/* Touch screens: every size grows to a comfortable tap height \u2013 32 \xB7 34 \xB7 36 \u2013 the look stays the same */
@media (pointer: coarse) {
  .ui-buttonc[data-size="sm"] { --h: 32px; }
  .ui-buttonc[data-size="md"] { --h: 34px; }
  .ui-buttonc[data-size="lg"] { --h: 36px; }
}
/* An icon sits closer to the edge than the text, so both look evenly spaced */
.ui-buttonc[data-icon-left] {
  padding-left: calc(var(--px) - 2px);
}
.ui-buttonc[data-icon-right] {
  padding-right: calc(var(--px) - 2px);
}
.ui-buttonc[data-icon-only] {
  width: var(--h);
  padding: 0;
}

/* primary: a dark chip */
.ui-buttonc[data-variant="primary"] {
  background: var(--ui-btnc-solid);
  color: var(--ui-btnc-on-solid);
}
.ui-buttonc[data-variant="primary"]:hover:not(:disabled) {
  background: var(--ui-btnc-solid-hover);
}

/* secondary: white with the card's hairline shadow */
.ui-buttonc[data-variant="secondary"] {
  background: var(--ui-btnc-surface);
  color: var(--ui-btnc-title);
  box-shadow: var(--ui-btnc-shadow);
}
.ui-buttonc[data-variant="secondary"] .ui-buttonc__icon {
  color: var(--ui-btnc-icon);
}
.ui-buttonc[data-variant="secondary"]:hover:not(:disabled) {
  box-shadow: var(--ui-btnc-shadow-hover);
}

/* ghost: a muted label, a soft wash appears on hover */
.ui-buttonc[data-variant="ghost"] {
  background: transparent;
  color: var(--ui-btnc-muted);
}
.ui-buttonc[data-variant="ghost"] .ui-buttonc__icon {
  color: var(--ui-btnc-icon);
}
.ui-buttonc[data-variant="ghost"]:hover:not(:disabled) {
  background: var(--ui-btnc-wash);
  color: var(--ui-btnc-ink);
}
.ui-buttonc[data-variant="ghost"]:hover:not(:disabled) .ui-buttonc__icon {
  color: var(--ui-btnc-ink);
}

/* destructive: red label on a minimal red fill, no stroke */
.ui-buttonc[data-variant="destructive"] {
  background: var(--ui-btnc-danger-bg);
  color: var(--ui-btnc-danger);
}
.ui-buttonc[data-variant="destructive"]:hover:not(:disabled) {
  background: var(--ui-btnc-danger-bg-hover);
}

.ui-buttonc .ui-buttonc__icon {
  transition: color 140ms ease;
}
.ui-buttonc:active:not(:disabled):not([data-loading]) {
  transform: scale(0.97);
}
.ui-buttonc:focus-visible {
  outline: 2px solid var(--ui-btnc-focus);
  outline-offset: 2px;
}
.ui-buttonc:disabled {
  opacity: 0.4;
  cursor: default;
}
.ui-buttonc[data-loading] {
  cursor: default;
}

.ui-buttonc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: var(--icon);
  height: var(--icon);
}
.ui-buttonc__icon {
  overflow: hidden;
}
.ui-buttonc__icon > svg,
.ui-buttonc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}
.ui-buttonc__icon > img {
  object-fit: contain;
}

/* Morph: the button clips while its width glides; changed parts blur in */
.ui-buttonc {
  overflow: clip;
}
.ui-buttonc[data-ready] .ui-buttonc__label {
  animation: ui-buttonc-label-in 480ms cubic-bezier(0.25, 1, 0.5, 1) both;
}
.ui-buttonc[data-ready] .ui-buttonc__icon {
  animation: ui-buttonc-icon-in 520ms cubic-bezier(0.25, 1, 0.5, 1) both;
}

/* Loading: a light band sweeps across a copy of the dimmed label */
/* A label too long for its parent ends in "\u2026" \u2013 the full text shows on hover */
.ui-buttonc__label {
  position: relative;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-buttonc__label::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-btnc-shine) 50%, transparent 62%) 100% 0 / 300% 100%
    no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  opacity: 0;
  pointer-events: none;
}
.ui-buttonc[data-variant="primary"] .ui-buttonc__label::after {
  --ui-btnc-shine: var(--ui-btnc-shine-on-solid);
}
.ui-buttonc[data-loading] .ui-buttonc__label {
  color: color-mix(in srgb, currentColor 50%, transparent);
}
.ui-buttonc[data-loading] .ui-buttonc__label::after {
  opacity: 1;
  animation: ui-buttonc-sweep calc(var(--ui-btnc-load) * 1.6) linear infinite;
}
.ui-buttonc__spinner {
  animation: ui-buttonc-spin 900ms linear infinite;
}

@keyframes ui-buttonc-label-in {
  from {
    opacity: 0;
    filter: blur(3px);
    transform: translateY(25%);
  }
}
@keyframes ui-buttonc-icon-in {
  from {
    opacity: 0;
    filter: blur(2px);
    transform: scale(0.7);
  }
}

@keyframes ui-buttonc-spin {
  to {
    transform: rotate(1turn);
  }
}

@keyframes ui-buttonc-sweep {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: 0% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ui-buttonc[data-ready] .ui-buttonc__label,
  .ui-buttonc[data-ready] .ui-buttonc__icon {
    animation: none;
  }
  .ui-buttonc {
    transition-duration: 1ms;
  }
  .ui-buttonc[data-loading] .ui-buttonc__label::after {
    animation: none;
    opacity: 0;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-buttonc {
  /* primary inverts: a light chip with dark text */
  --ui-btnc-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-btnc-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-btnc-on-solid: var(--aui-on-primary, #161618);
  --ui-btnc-shine-on-solid: #ffffff;

  --ui-btnc-title: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-btnc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-btnc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-btnc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-btnc-surface: var(--aui-surface, #1c1c1e);
  --ui-btnc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-btnc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-btnc-wash: rgba(255, 255, 255, 0.06);
  --ui-btnc-danger: var(--aui-danger, #ff8a7a);
  --ui-btnc-danger-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-btnc-danger-bg-hover: color-mix(in srgb, var(--aui-red, #ff6b5f) 20%, transparent);
  --ui-btnc-shine: #ffffff;
  --ui-btnc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}

/* Hover of the primary button follows its fill \u2013 also a brand color from --aui-primary. Browsers without
   color-mix() (Safari before 16.2) keep the fixed hover above */
@supports (color: color-mix(in srgb, red 50%, transparent)) {
  .ui-buttonc {
    --ui-btnc-solid-hover: color-mix(in srgb, var(--ui-btnc-solid) 91%, transparent);
  }
}
`;var ot=G(ie());function Cl({as:e="div",interactive:t,selected:a,className:n,children:i,...l}){let u=["div","section","article","li"].includes(e)?e:"div";return(0,ot.jsxs)(ot.Fragment,{children:[(0,ot.jsx)("style",{href:"ui-card-clean",precedence:"default",children:cb}),(0,ot.jsx)(u,{className:["ui-crdc",n].filter(Boolean).join(" "),"data-interactive":t?"":void 0,"data-selected":a?"":void 0,...l,children:i})]})}function Dl({title:e,description:t,icon:a,action:n,titleAs:i="h3",className:l,children:u,...c}){let o=["h2","h3","h4","p"].includes(i)?i:"h3",d=m=>m!=null&&m!==!1&&m!=="";return(0,ot.jsxs)("div",{className:["ui-crdc__head",l].filter(Boolean).join(" "),...c,children:[d(a)&&(0,ot.jsx)("span",{className:"ui-crdc__icon",children:a}),(0,ot.jsxs)("div",{className:"ui-crdc__titles",children:[d(e)&&(0,ot.jsx)(o,{className:"ui-crdc__title",children:e}),d(t)&&(0,ot.jsx)("p",{className:"ui-crdc__desc",children:t}),u]}),d(n)&&(0,ot.jsx)("div",{className:"ui-crdc__action",children:n})]})}function Ol({className:e,...t}){return(0,ot.jsx)("div",{className:["ui-crdc__body",e].filter(Boolean).join(" "),...t})}function fs({className:e,...t}){return(0,ot.jsx)("div",{className:["ui-crdc__foot",e].filter(Boolean).join(" "),...t})}var cb=`
/* Colors as variables \u2013 override them on .ui-crdc (see Theming in the docs) */
.ui-crdc {
  --ui-crdc-surface: var(--aui-surface, #ffffff);
  --ui-crdc-strong: var(--aui-ink, #000000);
  --ui-crdc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-crdc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-crdc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-crdc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 2px 6px -1px rgba(0, 0, 0, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-crdc-selected: color-mix(in srgb, var(--ui-crdc-ink) 3.5%, var(--ui-crdc-surface));
  --ui-crdc-shadow-selected: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-crdc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-crdc-radius: var(--aui-radius-lg, 10px);
  --ui-crdc-pad: 16px;

  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: var(--ui-crdc-pad);
  border-radius: var(--ui-crdc-radius);
  background: var(--ui-crdc-surface);
  box-shadow: var(--ui-crdc-shadow);
  color: var(--ui-crdc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  text-align: start;
  list-style: none;
  -webkit-font-smoothing: antialiased;
  transition: box-shadow 160ms ease, background-color 160ms ease;
}
.ui-crdc *, .ui-crdc *::before, .ui-crdc *::after { box-sizing: border-box; }

/* ----- Header: icon \xB7 title and quiet line \xB7 action ----- */
.ui-crdc__head { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-crdc__icon { display: flex; flex: none; align-items: center; justify-content: center; min-width: 20px; min-height: 20px; color: var(--ui-crdc-muted); }
/* A larger icon tile sits beside both lines; a 16px icon on the title's line */
.ui-crdc__icon > svg { display: block; width: 16px; height: 16px; }
.ui-crdc__titles { display: grid; flex: 1; gap: 2px; min-width: 0; }
.ui-crdc__title { margin: 0; font-size: 13px; line-height: 20px; font-weight: 500; letter-spacing: 0; color: var(--ui-crdc-strong); overflow-wrap: anywhere; }
.ui-crdc__desc { margin: 0; font-size: 13px; line-height: 20px; color: var(--ui-crdc-muted); overflow-wrap: anywhere; }
/* The action sits on the title's line, centred on it \u2013 a 28px button reaches 4px above and below */
.ui-crdc__action { display: flex; flex: none; align-items: center; gap: 4px; height: 20px; }

/* ----- Content and footer ----- */
.ui-crdc__body { min-width: 0; overflow-wrap: anywhere; }
.ui-crdc__foot { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; min-height: 28px; font-size: 12px; line-height: 16px; color: var(--ui-crdc-muted); }

/* ----- Interactive: the whole card is a click target ----- */
.ui-crdc[data-interactive] { cursor: pointer; }
.ui-crdc[data-interactive]:hover { box-shadow: var(--ui-crdc-shadow-hover); }
/* The title's link or button reads like the title and stretches over the whole card */
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button) {
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  text-align: inherit;
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button)::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: var(--ui-crdc-radius);
}
/* Other controls in the card stay clickable above the stretched title */
.ui-crdc[data-interactive] :is(a, button, input, select, textarea, label, summary, [tabindex]):not(.ui-crdc__title *) {
  position: relative;
  z-index: 1;
}
/* The ring goes around the whole card, not the title text */
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button):focus-visible { outline: none; }
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button):focus-visible::after {
  outline: 2px solid var(--ui-crdc-focus);
  outline-offset: 2px;
}

/* ----- Selected: a gray fill and a firmer edge, no colored ring ----- */
.ui-crdc[data-selected] { background: var(--ui-crdc-selected); box-shadow: var(--ui-crdc-shadow-selected); }
.ui-crdc[data-selected][data-interactive]:hover { box-shadow: var(--ui-crdc-shadow-selected); }

/* Touch screens: no hover lift that sticks after a tap */
@media (hover: none) {
  .ui-crdc[data-interactive]:hover:not([data-selected]) { box-shadow: var(--ui-crdc-shadow); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-crdc { transition: none; }
}
/* Windows high contrast: shadows are dropped \u2013 a border keeps the card's edge */
@media (forced-colors: active) {
  .ui-crdc { border: 1px solid CanvasText; }
  .ui-crdc[data-selected] { border: 2px solid Highlight; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-crdc {
  --ui-crdc-surface: var(--aui-surface, #1b1b1e);
  --ui-crdc-strong: var(--aui-ink, #ffffff);
  --ui-crdc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-crdc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-crdc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px rgba(0, 0, 0, 0.4));
  --ui-crdc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 2px 6px rgba(0, 0, 0, 0.4);
  --ui-crdc-selected: color-mix(in srgb, var(--ui-crdc-ink) 6%, var(--ui-crdc-surface));
  --ui-crdc-shadow-selected: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-crdc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var Zt=G(We()),qe=G(ie());function Tm({code:e,language:t,filename:a,showLineNumbers:n=!1,highlightLines:i,wrap:l=!1,maxHeight:u,copyable:c=!0,onCopy:o,className:d,style:m}){let g=typeof e=="string"?e:e==null?"":String(e),f=g.replace(/\r\n?/g,`
`).replace(/\n$/,""),p=sb(t),y=(0,Zt.useMemo)(()=>gb(mb(f,p)),[f,p]),_=(0,Zt.useMemo)(()=>new Set(Array.isArray(i)?i:[]),[i]),E=a||db(t),r=(0,Zt.useRef)(null),[s,h]=(0,Zt.useState)(!1),[v,z]=(0,Zt.useState)(!1);(0,Zt.useLayoutEffect)(()=>{let N=r.current;if(!N)return;let D=()=>h(N.scrollWidth>N.clientWidth+1||N.scrollHeight>N.clientHeight+1);D();let B=new ResizeObserver(D);return B.observe(N),N.firstElementChild&&B.observe(N.firstElementChild),()=>B.disconnect()},[f,l,u,n]),(0,Zt.useEffect)(()=>{if(!v)return;let N=window.setTimeout(()=>z(!1),1400);return()=>window.clearTimeout(N)},[v]);let U=()=>hb(g).then(N=>{N&&(z(!0),o?.(g))}),T=!!E||c,C=String(y.length).length;return(0,qe.jsxs)("figure",{className:["ui-codec",d].filter(Boolean).join(" "),"data-wrap":l||void 0,"data-numbers":n||void 0,style:{...m,"--ui-codec-digits":C},children:[(0,qe.jsx)("style",{href:"ui-code-block-clean",precedence:"default",children:vb}),T&&(0,qe.jsxs)("figcaption",{className:"ui-codec__head",children:[(0,qe.jsx)("span",{className:"ui-codec__label",dir:"auto",title:E||void 0,children:E}),c&&(0,qe.jsxs)("button",{type:"button",className:"ui-codec__copy","data-copied":v||void 0,"aria-label":v?"Copied":"Copy code",title:v?"Copied":"Copy code",onClick:U,children:[(0,qe.jsxs)("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,qe.jsx)("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),(0,qe.jsx)("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),(0,qe.jsx)("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,qe.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),c&&(0,qe.jsx)("span",{className:"ui-codec__sr",role:"status",children:v?"Copied":""}),(0,qe.jsx)("div",{ref:r,className:"ui-codec__scroll",style:u!=null?{maxHeight:u}:void 0,tabIndex:s?0:void 0,role:s?"region":void 0,"aria-label":s?`${E||"Code"}, code`:void 0,children:(0,qe.jsx)("pre",{className:"ui-codec__pre",dir:"ltr",children:(0,qe.jsx)("code",{className:"ui-codec__code",children:y.map((N,D)=>(0,qe.jsxs)("span",{className:"ui-codec__line","data-marked":_.has(D+1)||void 0,children:[n&&(0,qe.jsx)("span",{className:"ui-codec__ln","aria-hidden":"true",children:D+1}),(0,qe.jsx)("span",{className:"ui-codec__text",children:N.map(([B,J],O)=>B?(0,qe.jsx)("span",{className:`ui-codec__t-${B}`,children:J},O):J)})]},D))})})})]})}var ob={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},rb={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},sb=e=>e?ob[e.toLowerCase()]??null:null,db=e=>e?rb[e.toLowerCase()]??e:"",ps="(?![\\s\\S])",Sm=`\\/\\*[\\s\\S]*?(?:\\*\\/|${ps})`,fb={js:[["com",`\\/\\/[^\\n]*|${Sm}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${Sm}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${ps})|'''[\\s\\S]*?(?:'''|${ps})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},Em=new Map;function pb(e){let t=Em.get(e);if(!t){let a=fb[e];t={re:new RegExp(a.map(([,n])=>`(${n})`).join("|"),"gm"),kinds:a.map(([n])=>n)},Em.set(e,t)}return t}function mb(e,t){if(!t||!e)return[[null,e]];let{re:a,kinds:n}=pb(t);a.lastIndex=0;let i=[],l=0,u;for(;u=a.exec(e);){if(!u[0]){a.lastIndex++;continue}u.index>l&&i.push([null,e.slice(l,u.index)]);let c=u.findIndex((o,d)=>d>0&&o!==void 0);i.push([n[c-1]??null,u[0]]),l=u.index+u[0].length}return l<e.length&&i.push([null,e.slice(l)]),i}function gb(e){let t=[[]];for(let[a,n]of e)n.split(`
`).forEach((i,l)=>{l&&t.push([]),i&&t[t.length-1].push([a,i])});return t}async function hb(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(t),t.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return t.remove(),a}}var vb=`
/* Colors as variables \u2013 override them on .ui-codec (see Theming in the docs) */
.ui-codec {
  --ui-codec-bg: #fafafa;
  --ui-codec-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-codec-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-codec-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-codec-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-codec-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-codec-wash: rgba(0, 0, 0, 0.04);
  --ui-codec-mark: rgba(0, 96, 226, 0.06);
  --ui-codec-mark-edge: rgba(0, 96, 226, 0.5);
  --ui-codec-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-codec-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-codec-mono: var(--aui-font-mono, ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace);
  /* Tokens */
  --ui-codec-com: rgba(0, 0, 0, 0.42);
  --ui-codec-str: #0b8576;
  --ui-codec-kw: #8a35d6;
  --ui-codec-num: #b25e00;
  --ui-codec-lit: #b25e00;
  --ui-codec-fn: #1f63c9;
  --ui-codec-key: rgba(0, 0, 0, 0.88);
  --ui-codec-var: #1f63c9;

  box-sizing: border-box;
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  margin: 0;
  overflow: hidden;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-codec-bg);
  box-shadow: 0 0 0 0.5px var(--ui-codec-line);
  color: var(--ui-codec-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  -webkit-font-smoothing: antialiased;
}
.ui-codec *, .ui-codec *::before, .ui-codec *::after { box-sizing: border-box; }

/* Header: the name on the left, copy on the right \u2013 36px, the button as far from the right edge as from the top */
.ui-codec__head {
  position: relative;
  display: flex;
  flex: none;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 6px 0 14px;
  box-shadow: inset 0 -0.5px 0 var(--ui-codec-line);
}
.ui-codec__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-codec-muted);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-codec__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* Copy: a quiet ghost button; the copy glyph blurs into a check */
.ui-codec__copy {
  all: unset;
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-codec-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-codec__copy svg {
  position: absolute;
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity 200ms ease, transform 320ms var(--ui-codec-ease), filter 200ms ease;
}
.ui-codec__copy-icon rect { fill: currentColor; stroke: none; }
.ui-codec__copy .ui-codec__copy-done { opacity: 0; transform: scale(0.6); filter: blur(2px); stroke-width: 1.7; }
.ui-codec__copy[data-copied] { color: var(--ui-codec-ink); }
.ui-codec__copy[data-copied] .ui-codec__copy-icon { opacity: 0; transform: scale(0.6); filter: blur(2px); }
.ui-codec__copy[data-copied] .ui-codec__copy-done { opacity: 1; transform: none; filter: none; }
.ui-codec__copy:focus-visible { outline: 2px solid var(--ui-codec-focus); outline-offset: 2px; }
@media (hover: hover) {
  .ui-codec__copy:hover { background: var(--ui-codec-wash); color: var(--ui-codec-ink); }
}

/* The code: scrolls sideways (or wraps) and, past maxHeight, down \u2013 never wider than its container */
.ui-codec__scroll {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  scrollbar-color: rgba(0, 0, 0, 0.16) transparent;
}
.ui-codec__scroll:focus-visible { outline: 2px solid var(--ui-codec-focus); outline-offset: -2px; }
.ui-codec__pre {
  margin: 0;
  padding: 10px 0;
  font-family: var(--ui-codec-mono);
  font-size: 12px;
  line-height: 20px;
  color: var(--ui-codec-ink);
  tab-size: 2;
  text-align: left;
}
.ui-codec__code { display: block; width: max-content; min-width: 100%; font: inherit; }
.ui-codec[data-wrap] .ui-codec__code { width: auto; }

.ui-codec__line { display: flex; min-height: 20px; padding: 0 14px; }
.ui-codec__text { flex: 1 0 auto; white-space: pre; }
.ui-codec[data-wrap] .ui-codec__text { flex: 1 1 auto; min-width: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.ui-codec__line[data-marked] { background: var(--ui-codec-mark); box-shadow: inset 2px 0 0 var(--ui-codec-mark-edge); }

/* Line numbers stay in place while long lines scroll sideways */
.ui-codec[data-numbers] .ui-codec__line { padding-left: 0; }
.ui-codec__ln {
  position: sticky;
  left: 0;
  z-index: 1;
  flex: none;
  min-width: calc(var(--ui-codec-digits, 2) * 1ch + 30px);
  padding: 0 14px 0 16px;
  background: var(--ui-codec-bg);
  color: var(--ui-codec-faint);
  text-align: right;
  font-variant-numeric: tabular-nums;
  -webkit-user-select: none;
  user-select: none;
}
.ui-codec__line[data-marked] .ui-codec__ln {
  background: linear-gradient(var(--ui-codec-mark), var(--ui-codec-mark)), var(--ui-codec-bg);
  box-shadow: inset 2px 0 0 var(--ui-codec-mark-edge);
  color: var(--ui-codec-muted);
}

.ui-codec__t-com { color: var(--ui-codec-com); }
.ui-codec__t-str { color: var(--ui-codec-str); }
.ui-codec__t-kw { color: var(--ui-codec-kw); }
.ui-codec__t-num { color: var(--ui-codec-num); }
.ui-codec__t-lit { color: var(--ui-codec-lit); }
.ui-codec__t-fn { color: var(--ui-codec-fn); }
.ui-codec__t-key { color: var(--ui-codec-key); }
.ui-codec__t-var { color: var(--ui-codec-var); }

/* Touch screens: a bigger hit area around the copy button, the look stays */
@media (pointer: coarse) {
  .ui-codec__copy::after { content: ""; position: absolute; inset: -6px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-codec__copy, .ui-codec__copy svg { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-codec {
  --ui-codec-bg: #1c1c1e;
  --ui-codec-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-codec-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-codec-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-codec-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-codec-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-codec-wash: rgba(255, 255, 255, 0.06);
  --ui-codec-mark: rgba(77, 141, 255, 0.1);
  --ui-codec-mark-edge: rgba(77, 141, 255, 0.6);
  --ui-codec-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-codec-com: rgba(255, 255, 255, 0.38);
  --ui-codec-str: #4fc3b4;
  --ui-codec-kw: #cfaef5;
  --ui-codec-num: #f2a15c;
  --ui-codec-lit: #f2a15c;
  --ui-codec-fn: #7cb4ff;
  --ui-codec-key: rgba(255, 255, 255, 0.9);
  --ui-codec-var: #7cb4ff;
}
:where(.dark, [data-theme="dark"]) .ui-codec__scroll { scrollbar-color: rgba(255, 255, 255, 0.18) transparent; }
`;var ze=G(We()),Je=G(ie());function yc({open:e,defaultOpen:t,onOpenChange:a,trigger:n,title:i,description:l,size:u="md",width:c,initialFocus:o,contained:d,children:m,footer:g,closeOnBackdrop:f=!0,closeButton:p=!0,closeLabel:y="Close",..._}){let[E,r,s]=yb(e,t,a);return(0,Je.jsxs)(Je.Fragment,{children:[xb(n,E,r,s),(0,Je.jsx)(bb,{..._,open:E,onDismiss:()=>r(!1),title:i,description:l,size:u,width:c,initialFocus:o,contained:d,closeOnBackdrop:f,opener:s,close:p?{label:y,onClick:()=>r(!1)}:void 0,footer:g,children:m})]})}var gs=200;function bb({open:e,onDismiss:t,title:a,description:n,size:i="md",width:l,initialFocus:u,contained:c,closeOnBackdrop:o,opener:d,alert:m,busy:g,close:f,footer:p,children:y,className:_,style:E,...r}){let s=(0,ze.useId)(),h=`${s}-title`,v=`${s}-desc`,z=(0,ze.useRef)(null),U=(0,ze.useRef)(null),T=(0,ze.useRef)(t);T.current=t;let C=(0,ze.useRef)(g);C.current=g;let N=(0,ze.useRef)(e),[D,B]=(0,ze.useState)(e),[J,O]=(0,ze.useState)(!1),[j,ue]=(0,ze.useState)(e);e!==j&&(ue(e),e?(B(!0),O(!1)):D&&O(!0)),(0,ze.useEffect)(()=>{if(!J)return;let M=window.setTimeout(()=>{B(!1),O(!1)},zm()?0:gs);return()=>window.clearTimeout(M)},[J]),(0,ze.useLayoutEffect)(()=>{let M=z.current;if(!D||!M)return;let L=d.current??document.activeElement;d.current=null;let q=!c;M.open||(q?M.showModal():M.show()),q&&Sb(),(q||!N.current)&&(u?.current??M.querySelector("[data-autofocus]")??ms(M.querySelector(".ui-dlgc__body"))??ms(M.querySelector(".ui-dlgc__foot"))??ms(M)??U.current)?.focus({preventScroll:!0}),N.current=!1;let P=!1,me=0,ke=H=>{let F=H instanceof Element?H.closest('[aria-expanded="true"], :popover-open'):null;return!!F&&F!==M&&M.contains(F)},ye=H=>{if(H.preventDefault(),P){P=!1;return}C.current||T.current()},w=()=>{if(!M.open){if(!C.current)return T.current();q?M.showModal():M.show()}},A=H=>{if(H.key==="Escape"){if(ke(H.target)){P=!0,window.clearTimeout(me),me=window.setTimeout(()=>P=!1);return}H.stopPropagation(),!q&&!H.defaultPrevented&&ye(H)}H.key==="Tab"&&!q&&wb(H,M)};return M.addEventListener("cancel",ye),M.addEventListener("close",w),M.addEventListener("keydown",A),()=>{window.clearTimeout(me),M.removeEventListener("cancel",ye),M.removeEventListener("close",w),M.removeEventListener("keydown",A);let H=M.contains(document.activeElement);M.open&&M.close(),q&&Eb();let F=document.activeElement;L?.isConnected&&(H||!F||F===document.body)&&L.focus({preventScroll:!0})}},[D]);let R=(0,ze.useRef)(!1),Y=M=>{let L=R.current&&M.target===M.currentTarget;if(R.current=!1,!(!L||J)){if(o&&!g)return T.current();zm()||U.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!D)return null;let le=l!=null?{"--ui-dlgc-w":typeof l=="number"?`${l}px`:l}:void 0;return(0,Je.jsxs)("dialog",{...r,ref:z,className:["ui-dlgc",_].filter(Boolean).join(" "),style:E,role:m?"alertdialog":r.role,"aria-modal":c?!0:void 0,"aria-labelledby":h,"aria-describedby":bc(n)?v:r["aria-describedby"],"aria-busy":g||void 0,"data-contained":c||void 0,"data-leaving":J||void 0,onPointerDown:M=>R.current=M.target===M.currentTarget,onClick:Y,children:[(0,Je.jsx)("style",{href:"ui-dialog-clean",precedence:"default",children:Tb}),(0,Je.jsxs)("div",{ref:U,className:"ui-dlgc__panel","data-size":i,"data-alert":m||void 0,tabIndex:-1,style:le,children:[(0,Je.jsxs)("div",{className:"ui-dlgc__head",children:[(0,Je.jsxs)("div",{className:"ui-dlgc__heading",children:[(0,Je.jsx)("h2",{className:"ui-dlgc__title",id:h,children:a}),bc(n)&&(0,Je.jsx)("p",{className:"ui-dlgc__desc",id:v,children:n})]}),f&&(0,Je.jsx)("button",{type:"button",className:"ui-dlgc__close","aria-label":f.label,title:f.label,onClick:f.onClick,children:(0,Je.jsx)("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:(0,Je.jsx)("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),bc(y)&&(0,Je.jsx)("div",{className:"ui-dlgc__body",children:y}),bc(p)&&(0,Je.jsx)("div",{className:"ui-dlgc__foot",children:p})]})]})}function yb(e,t,a){let[n,i]=(0,ze.useState)(t??!1),l=(0,ze.useRef)(null),u=e!==void 0,c=u?e:n;return[c,d=>{d!==c&&(u||i(d),a?.(d))},l]}function xb(e,t,a,n){return(0,ze.isValidElement)(e)?(0,ze.cloneElement)(e,{"aria-haspopup":"dialog","aria-expanded":t,onClick:i=>{e.props.onClick?.(i),!i.defaultPrevented&&(n.current=i.currentTarget,a(!0))}}):null}var bc=e=>e!=null&&typeof e!="boolean"&&e!=="",zm=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,_b="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",Mm=e=>e?[...e.querySelectorAll(_b)].filter(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0):[],ms=e=>Mm(e)[0]??null;function wb(e,t){let a=Mm(t);if(!a.length)return e.preventDefault();let n=a[0],i=a[a.length-1],l=document.activeElement,u=!l||!a.includes(l);e.shiftKey&&(l===n||u)?(e.preventDefault(),i.focus()):!e.shiftKey&&(l===i||u)&&(e.preventDefault(),n.focus())}var hs=0,Rl=null;function Sb(){if(hs++>0)return;let e=document.documentElement,t=window.innerWidth-e.clientWidth;Rl={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",t>0&&(e.style.scrollbarGutter="stable")}function Eb(){if(--hs>0||!Rl)return;hs=0;let e=document.documentElement;e.style.overflow=Rl.overflow,e.style.scrollbarGutter=Rl.gutter,Rl=null}var Tb=`
/* Colors and motion as variables \u2013 override them on .ui-dlgc (see Theming in the docs) */
.ui-dlgc {
  --ui-dlgc-scrim: rgba(0, 0, 0, 0.16);
  --ui-dlgc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-dlgc-strong: var(--aui-ink, #000000);
  --ui-dlgc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-dlgc-text: rgba(0, 0, 0, 0.61);
  --ui-dlgc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-dlgc-line: var(--aui-border, rgba(0, 0, 0, 0.07));
  --ui-dlgc-wash: rgba(0, 0, 0, 0.04);
  --ui-dlgc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 24px 48px -12px rgba(0, 0, 0, 0.22), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-dlgc-btn: var(--aui-surface, #ffffff);
  --ui-dlgc-btn-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-dlgc-btn-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-dlgc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-dlgc-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-dlgc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-dlgc-danger: var(--aui-danger, #c4320a);
  --ui-dlgc-danger-bg: rgba(240, 68, 56, 0.08);
  --ui-dlgc-danger-bg-hover: rgba(240, 68, 56, 0.13);
  --ui-dlgc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dlgc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* The layer: the whole window (or its frame when contained), dimmed, the card in the middle */
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 24px 16px;
  border: 0;
  background: var(--ui-dlgc-scrim);
  color: var(--ui-dlgc-ink);
  overflow: hidden;
  overscroll-behavior: contain;
  container: ui-dlgc / size;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  -webkit-font-smoothing: antialiased;
  animation: ui-dlgc-scrim 180ms ease both;
}
.ui-dlgc:not([open]) { display: none; }
.ui-dlgc::backdrop { background: transparent; }
.ui-dlgc[data-contained] { position: absolute; z-index: 70; }
.ui-dlgc *, .ui-dlgc *::before, .ui-dlgc *::after { box-sizing: border-box; }

/* The card: white with a 0.5px edge and a soft drop; the header and the actions stay, the content scrolls */
.ui-dlgc__panel {
  --ui-dlgc-w: 480px;
  position: relative;
  display: flex;
  flex-direction: column;
  width: var(--ui-dlgc-w);
  max-width: 100%;
  max-height: 100%;
  min-height: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 4px);
  background: var(--ui-dlgc-surface);
  box-shadow: var(--ui-dlgc-shadow);
  /* Normally only the content scrolls; when even the title and the actions don't fit (a short frame, a phone on its
     side) the whole card scrolls, so the actions stay reachable */
  overflow: hidden auto;
  animation: ui-dlgc-in 240ms var(--ui-dlgc-ease) both;
}
.ui-dlgc__panel[data-size="sm"] { --ui-dlgc-w: 400px; }
.ui-dlgc__panel[data-size="lg"] { --ui-dlgc-w: 720px; }
.ui-dlgc__panel:focus { outline: none; }

/* Title and quiet line; the \xD7 sits on the title's first line */
.ui-dlgc__head {
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: 12px;
  padding-block: 16px 0;
  padding-inline: 20px 12px;
}
.ui-dlgc__head:not(:has(.ui-dlgc__close)) { padding-inline-end: 20px; }
.ui-dlgc__head:last-child { padding-bottom: 20px; }
.ui-dlgc__panel[data-alert] .ui-dlgc__head { padding-top: 20px; }
.ui-dlgc__heading { display: grid; flex: 1; gap: 4px; min-width: 0; }
.ui-dlgc__title { margin: 0; font-size: 15px; line-height: 22px; font-weight: 500; letter-spacing: -0.005em; color: var(--ui-dlgc-strong); overflow-wrap: anywhere; }
.ui-dlgc__desc { margin: 0; color: var(--ui-dlgc-text); overflow-wrap: anywhere; }

.ui-dlgc__close {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  margin: -3px 0 0;
  padding: 0;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: transparent;
  color: var(--ui-dlgc-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease, transform 160ms var(--ui-dlgc-ease);
}
.ui-dlgc__close svg { display: block; width: 15px; height: 15px; }
.ui-dlgc__close:hover { background: var(--ui-dlgc-wash); color: var(--ui-dlgc-ink); }
.ui-dlgc__close:active { transform: scale(0.94); }

/*
 * The content scrolls between the fixed header and footer. A hairline shows at the top once it is scrolled and at
 * the bottom while there is more \u2013 drawn by covers that scroll along with the content, so no script is needed
 */
.ui-dlgc__body {
  flex: 1 1 auto;
  min-height: 0;
  padding: 12px 20px 20px;
  overflow: auto;
  overscroll-behavior: contain;
  overflow-wrap: anywhere;
  background:
    linear-gradient(var(--ui-dlgc-surface) 0 0) top / 100% 2px no-repeat local,
    linear-gradient(var(--ui-dlgc-surface) 0 0) bottom / 100% 2px no-repeat local,
    linear-gradient(var(--ui-dlgc-line) 0 0) top / 100% 1px no-repeat scroll,
    linear-gradient(var(--ui-dlgc-line) 0 0) bottom / 100% 1px no-repeat scroll,
    var(--ui-dlgc-surface);
}

/* The actions, aligned to the end; they wrap onto a second line rather than squeezing */
.ui-dlgc__foot {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 0 16px 16px;
}
.ui-dlgc__body + .ui-dlgc__foot { padding-top: 0; }
.ui-dlgc__head + .ui-dlgc__foot { padding-top: 20px; }

/* AlertDialog's own two buttons \u2013 the clean Button's secondary, dark chip and red fill */
.ui-dlgc__btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  min-width: 0;
  max-width: 100%;
  margin: 0;
  padding: 0 10px;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: var(--ui-dlgc-btn);
  box-shadow: var(--ui-dlgc-btn-shadow);
  color: var(--ui-dlgc-strong);
  font: inherit;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, box-shadow 140ms ease, color 140ms ease, transform 160ms var(--ui-dlgc-ease), opacity 140ms ease;
}
.ui-dlgc__btn:hover:not(:disabled) { box-shadow: var(--ui-dlgc-btn-shadow-hover); }
.ui-dlgc__btn[data-tone="primary"] { background: var(--ui-dlgc-solid); box-shadow: none; color: var(--ui-dlgc-on-solid); }
.ui-dlgc__btn[data-tone="primary"]:hover { background: var(--ui-dlgc-solid-hover); box-shadow: none; }
.ui-dlgc__btn[data-tone="danger"] { background: var(--ui-dlgc-danger-bg); box-shadow: none; color: var(--ui-dlgc-danger); }
.ui-dlgc__btn[data-tone="danger"]:hover { background: var(--ui-dlgc-danger-bg-hover); box-shadow: none; }
.ui-dlgc__btn:active:not(:disabled):not([data-busy]) { transform: scale(0.97); }
.ui-dlgc__btn:disabled { opacity: 0.4; cursor: default; }
.ui-dlgc__btn-label { overflow: hidden; text-overflow: ellipsis; }
/* Busy: the label keeps the width, a small arc turns in its place */
.ui-dlgc__btn[data-busy] { cursor: progress; }
.ui-dlgc__btn[data-busy] .ui-dlgc__btn-label { visibility: hidden; }
.ui-dlgc__spin {
  position: absolute;
  inset: 0;
  width: 14px;
  height: 14px;
  margin: auto;
  border: 1.5px solid currentColor;
  border-inline-end-color: transparent;
  border-radius: 50%;
  animation: ui-dlgc-turn 700ms linear infinite;
}

.ui-dlgc :is(.ui-dlgc__close, .ui-dlgc__btn):focus-visible {
  outline: 2px solid var(--ui-dlgc-focus);
  outline-offset: 2px;
}

/* The way out: the backdrop fades, the card shrinks a little as it goes */
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${gs}ms ease both; }
.ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-out 150ms ease-in both; }

@keyframes ui-dlgc-scrim { from { background-color: transparent; } }
@keyframes ui-dlgc-scrim-out { to { background-color: transparent; } }
@keyframes ui-dlgc-in { from { opacity: 0; transform: translateY(6px) scale(0.97); } }
@keyframes ui-dlgc-out { to { opacity: 0; transform: scale(0.98); } }
@keyframes ui-dlgc-sheet-in { from { transform: translateY(100%); } }
@keyframes ui-dlgc-sheet-out { to { transform: translateY(100%); } }
@keyframes ui-dlgc-turn { to { transform: rotate(1turn); } }

/*
 * Phones (or a narrow frame): a sheet from the bottom \u2013 full width, the actions within the thumb's reach and above
 * the home bar, the content scrolling under the title
 */
@container ui-dlgc (max-width: 520px) {
  .ui-dlgc__panel {
    /* Out over the layer's padding to the edges and the bottom; at least 40px of backdrop stay above it */
    width: calc(100% + 32px);
    max-width: none;
    max-height: calc(100% + 8px);
    margin: auto -16px -24px;
    border-end-start-radius: 0;
    border-end-end-radius: 0;
    animation: ui-dlgc-sheet-in 320ms var(--ui-dlgc-ease) both;
  }
  .ui-dlgc__foot, .ui-dlgc__head:last-child { padding-bottom: max(16px, env(safe-area-inset-bottom)); }
  .ui-dlgc__panel[data-alert] .ui-dlgc__btn { flex: 1 1 0; }
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${gs}ms cubic-bezier(0.4, 0, 1, 1) both; }
}

/* Touch screens: bigger targets \u2013 the look stays */
@media (pointer: coarse) {
  .ui-dlgc__btn { height: 36px; padding: 0 14px; }
  .ui-dlgc__close { width: 32px; height: 32px; margin: -5px -2px 0 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-dlgc, .ui-dlgc__panel, .ui-dlgc[data-leaving], .ui-dlgc[data-leaving] .ui-dlgc__panel { animation-duration: 1ms; }
  .ui-dlgc__spin { animation-duration: 1.6s; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dlgc {
  --ui-dlgc-scrim: rgba(0, 0, 0, 0.5);
  --ui-dlgc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-dlgc-strong: var(--aui-ink, #ffffff);
  --ui-dlgc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-dlgc-text: rgba(255, 255, 255, 0.62);
  --ui-dlgc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-dlgc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-dlgc-wash: rgba(255, 255, 255, 0.06);
  --ui-dlgc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 24px 48px -12px rgba(0, 0, 0, 0.6));
  --ui-dlgc-btn: #232326;
  --ui-dlgc-btn-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.12)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-dlgc-btn-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.18)), 0 1px 3px rgba(0, 0, 0, 0.45);
  --ui-dlgc-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-dlgc-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-dlgc-on-solid: var(--aui-on-primary, #161618);
  --ui-dlgc-danger: var(--aui-danger, #ff8a7a);
  --ui-dlgc-danger-bg: rgba(255, 107, 95, 0.14);
  --ui-dlgc-danger-bg-hover: rgba(255, 107, 95, 0.2);
  --ui-dlgc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}

/* Hover of the dark chip follows its fill \u2013 also a brand color from --aui-primary */
@supports (color: color-mix(in srgb, red 50%, transparent)) {
  .ui-dlgc { --ui-dlgc-solid-hover: color-mix(in srgb, var(--ui-dlgc-solid) 91%, transparent); }
}
`;var Nm=G(We()),Kt=G(ie());function Hl({keys:e,size:t="sm",platform:a,className:n,children:i,...l}){let u=Db(),c=a==="mac"||a==="other"?a:u,d=(e==null?[]:(typeof e=="string"?[e]:[...e]).filter(m=>typeof m=="string"&&m.trim()!=="")).map(m=>kb(m,c));return!d.length&&(i==null||i===!1||i==="")?null:(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)("style",{href:"ui-kbd-clean",precedence:"default",children:Ob}),(0,Kt.jsx)("kbd",{className:["ui-kbdc",n].filter(Boolean).join(" "),"data-size":t==="md"?"md":"sm","data-os":c,...l,children:d.length?(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)("span",{className:"ui-kbdc__keys","aria-hidden":"true",children:d.map((m,g)=>(0,Kt.jsx)("span",{className:"ui-kbdc__key","data-glyph":m.glyph?"":void 0,children:m.label},g))}),(0,Kt.jsx)("span",{className:"ui-kbdc__sr",children:d.map(m=>m.spoken).join(" ")})]}):i})]})}var zb={mod:{mac:"\u2318",other:"Ctrl",spoken:["Command","Control"],glyph:!0},cmd:{mac:"\u2318",other:"\u2318",spoken:["Command","Command"],glyph:!0},ctrl:{mac:"\u2303",other:"Ctrl",spoken:["Control","Control"],glyph:!0},alt:{mac:"\u2325",other:"Alt",spoken:["Option","Alt"],glyph:!0},shift:{mac:"\u21E7",other:"Shift",spoken:["Shift","Shift"],glyph:!0},enter:{mac:"\u21B5",other:"Enter",spoken:["Return","Enter"],glyph:!0},esc:{mac:"Esc",other:"Esc",spoken:["Escape","Escape"]},tab:{mac:"Tab",other:"Tab",spoken:["Tab","Tab"]},space:{mac:"Space",other:"Space",spoken:["Space","Space"]},backspace:{mac:"\u232B",other:"Backspace",spoken:["Delete","Backspace"],glyph:!0},delete:{mac:"\u2326",other:"Del",spoken:["Forward delete","Delete"],glyph:!0},up:{mac:"\u2191",other:"\u2191",spoken:["Up arrow","Up arrow"],glyph:!0},down:{mac:"\u2193",other:"\u2193",spoken:["Down arrow","Down arrow"],glyph:!0},left:{mac:"\u2190",other:"\u2190",spoken:["Left arrow","Left arrow"],glyph:!0},right:{mac:"\u2192",other:"\u2192",spoken:["Right arrow","Right arrow"],glyph:!0},pageup:{mac:"PgUp",other:"PgUp",spoken:["Page up","Page up"]},pagedown:{mac:"PgDn",other:"PgDn",spoken:["Page down","Page down"]},home:{mac:"Home",other:"Home",spoken:["Home","Home"]},end:{mac:"End",other:"End",spoken:["End","End"]}},Mb={command:"cmd",meta:"cmd","\u2318":"cmd",control:"ctrl",option:"alt",opt:"alt",return:"enter",escape:"esc",del:"delete",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right",pgup:"pageup",pgdn:"pagedown"},Nb={".":"Period",",":"Comma","/":"Slash","\\":"Backslash","?":"Question mark","[":"Left bracket","]":"Right bracket","-":"Minus","+":"Plus","=":"Equals",";":"Semicolon","'":"Quote","`":"Backtick"},kb=(e,t)=>{let a=e.trim(),n=Mb[a.toLowerCase()]??a.toLowerCase(),i=zb[n];if(i){let u=t==="mac",c=u?i.mac:i.other;return{label:c,spoken:i.spoken[u?0:1],glyph:!!i.glyph&&c.length===1}}let l=a.length===1?a.toUpperCase():a;return{label:l,spoken:Nb[a]??l,glyph:!1}},Ab=()=>()=>{},Cb=()=>{if(typeof navigator>"u")return!1;let e=navigator;return/mac|iphone|ipad|ipod/i.test(e.userAgentData?.platform||e.platform||e.userAgent||"")},Db=()=>(0,Nm.useSyncExternalStore)(Ab,Cb,()=>!1)?"mac":"other",Ob=`
/* Colors as variables \u2013 override them on .ui-kbdc (see Theming in the docs). The chip takes its tint from the text
   around it, so it reads on white, in dark mode and on a dark button alike */
.ui-kbdc {
  --ui-kbdc-bg: color-mix(in srgb, currentColor 7%, transparent);
  --ui-kbdc-edge: color-mix(in srgb, currentColor 6%, transparent);
  --h: 16px;
  --pad: 4px;

  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: var(--h);
  height: var(--h);
  margin: 0;
  padding: 0 var(--pad);
  border-radius: calc(var(--aui-radius-sm, 5px) - 1px);
  background: var(--ui-kbdc-bg);
  box-shadow: inset 0 0 0 0.5px var(--ui-kbdc-edge);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 10.5px;
  font-weight: 500;
  font-style: normal;
  line-height: 1;
  letter-spacing: 0.02em;
  white-space: nowrap;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
  user-select: none;
}
.ui-kbdc[data-size="md"] {
  --h: 20px;
  --pad: 5px;
  border-radius: var(--aui-radius-sm, 5px);
  font-size: 12px;
}

/* A combo sits in one chip: \u2318K close together, "Ctrl K" with a small space \u2013 left to right even in RTL text, like
   the keys are pressed */
.ui-kbdc__keys {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  direction: ltr;
  unicode-bidi: isolate;
}
.ui-kbdc[data-os="other"] .ui-kbdc__keys { gap: 3px; }
/* \u2318 \u21E7 \u2325 and arrows look small next to letters in most fonts \u2013 a touch larger */
.ui-kbdc__key[data-glyph] { font-size: 1.1em; }

/* Read by screen readers, not drawn */
.ui-kbdc__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.ui-kbdc:has(.ui-kbdc__sr) { position: relative; }

/* Windows high contrast: the tint is dropped, an edge keeps the chip visible */
@media (forced-colors: active) {
  .ui-kbdc { border: 1px solid CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> \u2013 the tint follows the light text */
:where(.dark, [data-theme="dark"]) .ui-kbdc {
  --ui-kbdc-bg: color-mix(in srgb, currentColor 10%, transparent);
  --ui-kbdc-edge: color-mix(in srgb, currentColor 8%, transparent);
}
`;var rt=G(We()),Re=G(ie());function km({value:e,defaultValue:t=null,onValueChange:a,min:n,max:i,step:l=1,largeStep:u,unit:c,prefix:o,locale:d,formatOptions:m,label:g,hint:f,error:p,optional:y=!1,size:_="md",className:E,inputClassName:r,id:s,name:h,form:v,disabled:z,readOnly:U,placeholder:T,onKeyDown:C,onBlur:N,ref:D,"aria-describedby":B,...J}){let O=(0,rt.useId)(),j=s??`${O}-input`,ue=`${O}-message`,R=(0,rt.useRef)(null),[Y,le]=(0,rt.useState)(t),M=e!==void 0,L=M?e:Y,q=L!=null&&Number.isFinite(L)?L:null,[P,me]=(0,rt.useState)(null),ke=l>0&&Number.isFinite(l)?l:1,ye=u&&u>0?u:ke*10,w=n??-1/0,A=i??1/0,H=(0,rt.useMemo)(()=>{try{return new Intl.NumberFormat(d,m)}catch{return new Intl.NumberFormat(void 0,m)}},[d,m]),F=m?.style==="percent",V=(0,rt.useMemo)(()=>Ub(H),[H]),ne=P??(q===null?"":H.format(q)),Qe=!!p||J["aria-invalid"]===!0||J["aria-invalid"]==="true",ta=xc(p)?p:xc(f)?f:null,Un=Rb.includes(_)?_:"md",k=g==null&&!J["aria-label"]&&!J["aria-labelledby"]&&typeof T=="string"?T:void 0,Z=Q=>Math.min(A,Math.max(w,Q)),ge=Q=>{M||le(Q),Q!==q&&a?.(Q)},fa=Q=>{let re=Q.replace(/[\s  ]/g,"");if(re==="")return null;V.group&&(re=re.split(V.group).join("")),V.decimal!=="."&&(re=re.split(V.decimal).join("."));let Ye=/^[-−]|[-−]$|^\(.*\)$/.test(re);if(re=re.replace(/[^\d.]/g,""),re===""||re==="."||(re.match(/\./g)?.length??0)>1)return NaN;let pn=Number(re)*(Ye?-1:1);return F?pn/100:pn},dn=()=>{if(P===null)return;let Q=fa(P);if(me(null),Q===null)return ge(null);Number.isFinite(Q)&&ge(Z(vs(Q,ke)))},st=(Q,re=ke)=>{if(z||U)return;let Ye=P!==null?fa(P):q,pn=Ye!==null&&Number.isFinite(Ye)?Ye:null,ql=Number.isFinite(w)?w:0,Bn;if(pn===null)Bn=Z(Number.isFinite(w)?w:0);else if(re!==ke)Bn=Z(vs(ql+Math.round((pn+Q*re-ql)/ke)*ke,ke));else{let Es=(pn-ql)/re,Fm=Q>0?Math.floor(Es+1e-9)+1:Math.ceil(Es-1e-9)-1;Bn=Z(vs(ql+Fm*re,re))}if(me(null),Bn===pn){P!==null&&ge(Bn);return}ge(Bn),bs(R.current,Q)},Dt=q!==null&&q<=w,fn=q!==null&&q>=A,aa=(0,rt.useRef)(null),Ra=()=>{aa.current&&window.clearTimeout(aa.current.timer),aa.current=null},Ec=(0,rt.useRef)(st);Ec.current=st;let Jm=Q=>{Ra(),Ec.current(Q);let re=Ye=>{aa.current={dir:Q,timer:window.setTimeout(()=>{Ec.current(Q),re(Ye>=400?120:Math.max(40,Ye*.9))},Ye)}};re(400)};(0,rt.useEffect)(()=>Ra,[]),(0,rt.useEffect)(()=>{aa.current&&(aa.current.dir>0&&fn||aa.current.dir<0&&Dt)&&Ra()},[fn,Dt]);let ws=typeof c=="string"?c:"",Wm=q===null?void 0:`${typeof o=="string"?o:""}${H.format(q)}${ws?` ${ws}`:""}`,Ss=Q=>{let re=z||U||(Q>0?fn:Dt);return(0,Re.jsx)("button",{type:"button",className:"ui-nmic__step",tabIndex:-1,"aria-label":Q>0?"Increase":"Decrease","aria-controls":j,"aria-disabled":re||void 0,disabled:z,onPointerDown:Ye=>{Ye.button===0&&(Ye.preventDefault(),re||Jm(Q))},onPointerUp:Ra,onPointerLeave:Ra,onPointerCancel:Ra,onContextMenu:Ye=>Ye.preventDefault(),onClick:Ye=>{Ye.detail===0&&!re&&st(Q)},children:Q>0?(0,Re.jsx)(Lb,{}):(0,Re.jsx)(Bb,{})})};return(0,Re.jsxs)("div",{className:["ui-nmic",E].filter(Boolean).join(" "),"data-size":Un,"data-invalid":Qe||void 0,"data-disabled":z||void 0,"data-readonly":U||void 0,children:[(0,Re.jsx)("style",{href:"ui-number-input-clean",precedence:"default",children:qb}),g!=null&&(0,Re.jsxs)("div",{className:"ui-nmic__head",children:[(0,Re.jsx)("label",{className:"ui-nmic__label",htmlFor:j,children:g}),y&&(0,Re.jsx)("span",{className:"ui-nmic__optional",children:"Optional"})]}),(0,Re.jsxs)("div",{className:"ui-nmic__box",onPointerDown:Q=>{Q.target===R.current||Q.target.closest("button")||(Q.preventDefault(),R.current?.focus())},children:[o!=null&&(0,Re.jsx)("span",{className:"ui-nmic__affix","data-side":"start",children:o}),(0,Re.jsx)("input",{...J,ref:Q=>{R.current=Q,typeof D=="function"?D(Q):D&&(D.current=Q)},id:j,className:["ui-nmic__input",r].filter(Boolean).join(" "),type:"text",inputMode:w<0?"text":!Number.isInteger(ke)||V.decimals||F?"decimal":"numeric",role:"spinbutton",autoComplete:"off",autoCorrect:"off",spellCheck:!1,value:ne,placeholder:T,disabled:z,readOnly:U,form:v,"aria-label":J["aria-label"]??k,"aria-valuenow":q??void 0,"aria-valuemin":Number.isFinite(w)?w:void 0,"aria-valuemax":Number.isFinite(A)?A:void 0,"aria-valuetext":Wm,"aria-invalid":Qe||void 0,"aria-describedby":[B,ta?ue:null].filter(Boolean).join(" ")||void 0,style:{width:`calc(${Math.max(2,(ne||T||"").length)}ch + 2px)`,...J.style},onChange:Q=>me(Q.target.value.replace(Hb,"")),onBlur:Q=>{dn(),N?.(Q)},onKeyDown:Q=>{if(C?.(Q),Q.defaultPrevented||Q.nativeEvent.isComposing)return;let re={ArrowUp:()=>st(1),ArrowDown:()=>st(-1),PageUp:()=>st(1,ye),PageDown:()=>st(-1,ye),Enter:()=>dn(),Escape:()=>me(null)};Number.isFinite(w)&&(re.Home=()=>(me(null),ge(w),bs(R.current,-1))),Number.isFinite(A)&&(re.End=()=>(me(null),ge(A),bs(R.current,1)));let Ye=re[Q.key];!Ye||U||Q.key==="Escape"&&P===null||(Q.key!=="Enter"&&Q.preventDefault(),Ye())}}),c!=null&&(0,Re.jsx)("span",{className:"ui-nmic__affix","data-side":"end",children:c}),(0,Re.jsxs)("span",{className:"ui-nmic__steps",children:[Ss(-1),Ss(1)]})]}),h&&(0,Re.jsx)("input",{type:"hidden",name:h,form:v,value:q??"",disabled:z}),ta&&(0,Re.jsx)("p",{className:"ui-nmic__message",id:ue,dir:"auto","aria-live":xc(p)?"polite":void 0,children:ta},xc(p)?"error":"hint")]})}var Rb=["sm","md","lg"],Hb=/[^\d.,'’\s  \-−%]/g,xc=e=>e!=null&&typeof e!="boolean"&&e!=="";function Ub(e){let t=e.formatToParts(-12345.6789);return{group:t.find(a=>a.type==="group")?.value??"",decimal:t.find(a=>a.type==="decimal")?.value??".",decimals:(e.resolvedOptions().minimumFractionDigits??0)>0}}function vs(e,t){let a=Math.max(10,(String(t).split(".")[1]??"").length);return Number(e.toFixed(Math.min(a,15)))}function bs(e,t){!e||typeof e.animate!="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||e.animate([{transform:`translateY(${t*5}px)`,opacity:.35,filter:"blur(1.5px)"},{transform:"none",opacity:1,filter:"none"}],{duration:220,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function Bb(){return(0,Re.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,Re.jsx)("path",{d:"M20 12H4"})})}function Lb(){return(0,Re.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,Re.jsx)("path",{d:"M12 4v16M20 12H4"})})}var qb=`
/* Colors and motion as variables \u2013 override them on .ui-nmic (see Theming in the docs) */
.ui-nmic {
  --ui-nmic-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-nmic-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-nmic-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-nmic-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-nmic-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-nmic-surface: var(--aui-surface, #ffffff);
  --ui-nmic-wash: rgba(0, 0, 0, 0.04);
  --ui-nmic-press: rgba(0, 0, 0, 0.07);
  --ui-nmic-readonly: rgba(0, 0, 0, 0.02);
  --ui-nmic-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-nmic-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-nmic-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-nmic-danger: var(--aui-danger, #c4320a);
  --ui-nmic-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-nmic-danger-edge-focus: rgba(229, 72, 77, 0.8);
  --ui-nmic-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-nmic-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --h: 32px;
  --px: 10px;
  --fs: 13px;
  --radius: var(--aui-radius, 7px);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-nmic-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-nmic[data-size="sm"] { --h: 28px; --px: 8px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-nmic[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-nmic { --fs: 16px; }
  .ui-nmic[data-size="sm"] { --h: 36px; }
  .ui-nmic[data-size="md"] { --h: 40px; }
  .ui-nmic[data-size="lg"] { --h: 44px; }
}

.ui-nmic__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-nmic__label { min-width: 0; font-weight: 500; color: var(--ui-nmic-title); overflow-wrap: anywhere; cursor: default; }
.ui-nmic__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-nmic-subtle); }

/* The box: white, a hairline shadow as its edge; hover and focus only make that edge firmer \u2013 no ring */
.ui-nmic__box {
  display: flex;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  height: var(--h);
  min-width: 0;
  padding-inline: var(--px) 4px;
  border-radius: var(--radius);
  background: var(--ui-nmic-surface);
  box-shadow: var(--ui-nmic-shadow);
  cursor: text;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-nmic__box:hover { box-shadow: var(--ui-nmic-shadow-hover); }
.ui-nmic__box:has(.ui-nmic__input:focus) { box-shadow: var(--ui-nmic-shadow-focus); }
.ui-nmic[data-invalid] .ui-nmic__box { box-shadow: 0 0 0 1px var(--ui-nmic-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-nmic[data-invalid] .ui-nmic__box:has(.ui-nmic__input:focus) { box-shadow: 0 0 0 1px var(--ui-nmic-danger-edge-focus), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-nmic[data-readonly] .ui-nmic__box { background: var(--ui-nmic-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08); cursor: default; }
.ui-nmic[data-disabled] .ui-nmic__box { background: var(--ui-nmic-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-nmic[data-disabled] { opacity: 0.55; }

/* The value: as wide as its text (set inline), so the unit follows it; it shrinks before the buttons do */
.ui-nmic__input {
  flex: 0 1 auto;
  min-width: 2ch;
  max-width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  font-variant-numeric: tabular-nums;
  color: var(--ui-nmic-ink);
  text-overflow: ellipsis;
  -webkit-appearance: none;
  appearance: none;
}
.ui-nmic__input::placeholder { color: var(--ui-nmic-faint); opacity: 1; }
.ui-nmic__input:disabled { cursor: not-allowed; }

/* Prefix and unit: quiet text right against the value */
.ui-nmic__affix {
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  min-width: 0;
  max-width: 40%;
  font-size: var(--fs);
  color: var(--ui-nmic-subtle);
  white-space: nowrap;
  user-select: none;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-nmic__affix[data-side="start"] { margin-inline-end: -2px; }
.ui-nmic__affix > svg { display: block; width: 16px; height: 16px; flex: none; color: var(--ui-nmic-icon); }

/* \u2212 and +: two small ghost buttons at the end */
.ui-nmic__steps { display: flex; flex: none; gap: 2px; margin-inline-start: auto; padding-inline-start: 4px; }
.ui-nmic__step {
  display: grid;
  place-items: center;
  position: relative;
  width: calc(var(--h) - 8px);
  height: calc(var(--h) - 8px);
  max-width: 26px;
  max-height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: calc(var(--radius) - 3px);
  background: transparent;
  color: var(--ui-nmic-icon);
  cursor: pointer;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-nmic__step:hover:not([aria-disabled]):not(:disabled) { background: var(--ui-nmic-wash); color: var(--ui-nmic-ink); }
.ui-nmic__step:active:not([aria-disabled]):not(:disabled) { background: var(--ui-nmic-press); }
.ui-nmic__step:focus-visible { outline: 2px solid var(--ui-nmic-focus); outline-offset: -2px; }
.ui-nmic__step[aria-disabled], .ui-nmic__step:disabled { opacity: 0.35; cursor: default; }
.ui-nmic__step svg { display: block; transition: transform 120ms var(--ui-nmic-ease); }
.ui-nmic__step:active:not([aria-disabled]):not(:disabled) svg { transform: scale(0.86); }
.ui-nmic[data-readonly] .ui-nmic__steps { display: none; }
/* Touch screens: bigger buttons and a hit area that reaches past them */
@media (pointer: coarse) {
  .ui-nmic__step { width: 32px; height: 32px; max-width: none; max-height: none; }
  .ui-nmic__step::before { content: ""; position: absolute; inset: -4px 0; }
}

/* Under the field: the hint, or the error in its place */
.ui-nmic__message {
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-nmic-subtle);
  overflow-wrap: anywhere;
  animation: ui-nmic-message 260ms var(--ui-nmic-ease);
}
.ui-nmic[data-invalid] .ui-nmic__message { color: var(--ui-nmic-danger); }

@keyframes ui-nmic-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-nmic * { animation-duration: 1ms !important; transition-duration: 1ms !important; }
  .ui-nmic__box { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-nmic {
  --ui-nmic-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-nmic-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-nmic-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-nmic-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-nmic-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-nmic-surface: var(--aui-surface, #1c1c1e);
  --ui-nmic-wash: rgba(255, 255, 255, 0.07);
  --ui-nmic-press: rgba(255, 255, 255, 0.11);
  --ui-nmic-readonly: rgba(255, 255, 255, 0.03);
  --ui-nmic-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nmic-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nmic-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nmic-danger: var(--aui-danger, #ff8a7a);
  --ui-nmic-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-nmic-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-nmic-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-nmic[data-readonly] .ui-nmic__box,
:where(.dark, [data-theme="dark"]) .ui-nmic[data-disabled] .ui-nmic__box { box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12); }
`;var at=G(We()),sn=G(ie());function Cm({orientation:e="vertical",type:t="hover",fade:a=!1,maxHeight:n,viewportRef:i,onScroll:l,className:u,style:c,children:o,"aria-label":d,"aria-labelledby":m,ref:g,...f}){let p=(0,at.useRef)(null),y=(0,at.useRef)(null),_=(0,at.useRef)(null),E=(0,at.useRef)({y:null,x:null}),r=(0,at.useRef)(0),s=(0,at.useRef)(null),[h,v]=(0,at.useState)(!1),z=e!=="horizontal",U=e!=="vertical",T=(0,at.useCallback)(()=>{let R=y.current,Y=p.current;if(!R||!Y)return;let le=getComputedStyle(Y),M=le.direction==="rtl",L=parseFloat(le.getPropertyValue("--ui-sac-fade"))||24,q={y:z&&R.scrollHeight-R.clientHeight>1,x:U&&R.scrollWidth-R.clientWidth>1};for(let P of["y","x"]){Y.toggleAttribute(`data-scroll-${P}`,q[P]);let me=E.current[P],ke=me?.parentElement;if(!q[P]||!me||!ke)continue;let ye=P==="y"?R.clientHeight:R.clientWidth,w=P==="y"?R.scrollHeight:R.scrollWidth,A=Math.abs(P==="y"?R.scrollTop:R.scrollLeft),H=P==="y"?ke.clientHeight:ke.clientWidth,F=Math.max(Math.min(24,H),Math.round(H*ye/w)),V=w-ye>0?(H-F)*Math.min(A,w-ye)/(w-ye):0;P==="y"?(me.style.height=`${F}px`,me.style.transform=`translate3d(0, ${V}px, 0)`):(me.style.width=`${F}px`,me.style.transform=`translate3d(${M?-V:V}px, 0, 0)`);let ne=w-ye-A;Y.style.setProperty(`--ui-sac-${P}-start`,`${Math.min(A,L)}px`),Y.style.setProperty(`--ui-sac-${P}-end`,`${Math.min(Math.max(ne,0),L)}px`)}q.y||(Y.style.setProperty("--ui-sac-y-start","0px"),Y.style.setProperty("--ui-sac-y-end","0px")),q.x||(Y.style.setProperty("--ui-sac-x-start","0px"),Y.style.setProperty("--ui-sac-x-end","0px")),v(q.x||q.y)},[U,z]);(0,at.useLayoutEffect)(()=>{if(T(),typeof ResizeObserver>"u")return;let R=new ResizeObserver(()=>T());return y.current&&R.observe(y.current),_.current&&R.observe(_.current),()=>R.disconnect()},[T]),(0,at.useEffect)(()=>()=>window.clearTimeout(r.current),[]);let C=R=>{T();let Y=p.current;Y&&(Y.setAttribute("data-scrolling",""),window.clearTimeout(r.current),r.current=window.setTimeout(()=>Y.removeAttribute("data-scrolling"),800)),l?.(R)},N=R=>Y=>{let le=y.current,M=E.current[R],L=M?.parentElement;if(Y.button!==0||!le||!M||!L)return;Y.preventDefault(),Y.stopPropagation();let q=L.getBoundingClientRect(),P=R==="y"?q.height/(L.offsetHeight||1):q.width/(L.offsetWidth||1),me=R==="y"?L.clientHeight:L.clientWidth,ke=R==="y"?M.offsetHeight:M.offsetWidth,ye=R==="y"?le.scrollHeight-le.clientHeight:le.scrollWidth-le.clientWidth;s.current={axis:R,from:R==="y"?Y.clientY:Y.clientX,start:R==="y"?le.scrollTop:le.scrollLeft,per:ye/Math.max(1,me-ke)/(P||1)},M.setPointerCapture(Y.pointerId),p.current?.setAttribute("data-dragging","")},D=R=>{let Y=s.current,le=y.current;if(!Y||!le)return;let M=((Y.axis==="y"?R.clientY:R.clientX)-Y.from)*Y.per;Y.axis==="y"?le.scrollTop=Y.start+M:le.scrollLeft=Y.start+M},B=()=>{s.current=null,p.current?.removeAttribute("data-dragging")},J=R=>Y=>{let le=y.current,M=E.current[R];if(Y.button!==0||!le||!M||Y.target===M)return;Y.preventDefault();let L=M.getBoundingClientRect(),q=R==="y"?Y.clientY<L.top:getComputedStyle(le).direction==="rtl"?Y.clientX>L.right:Y.clientX<L.left,P=(R==="y"?le.clientHeight:le.clientWidth)*.9*(q?-1:1),me=R==="x"&&getComputedStyle(le).direction==="rtl"?-1:1,ke=!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;le.scrollBy({[R==="y"?"top":"left"]:P*me,behavior:ke?"smooth":"auto"})},O=(0,at.useCallback)(R=>{y.current=R,Am(i,R)},[i]),j=(0,at.useCallback)(R=>{p.current=R,Am(g,R)},[g]),ue=R=>(0,sn.jsx)("div",{className:"ui-sac__bar","data-axis":R,"aria-hidden":"true",onPointerDown:J(R),children:(0,sn.jsx)("div",{className:"ui-sac__thumb",ref:Y=>{E.current[R]=Y},onPointerDown:N(R),onPointerMove:D,onPointerUp:B,onPointerCancel:B,onLostPointerCapture:B})});return(0,sn.jsxs)("div",{ref:j,className:["ui-sac",u].filter(Boolean).join(" "),"data-orientation":e,"data-type":t,"data-fade":a?"":void 0,style:n!=null?{maxHeight:n,...c}:c,...f,children:[(0,sn.jsx)("style",{href:"ui-scroll-area-clean",precedence:"default",children:Yb}),(0,sn.jsx)("div",{ref:O,className:"ui-sac__viewport",tabIndex:h?0:void 0,role:d||m?"region":void 0,"aria-label":d,"aria-labelledby":m,onScroll:C,children:(0,sn.jsx)("div",{ref:_,className:"ui-sac__content",children:o})}),z&&ue("y"),U&&ue("x")]})}function Am(e,t){typeof e=="function"?e(t):e&&(e.current=t)}var Yb=`
/* The fades' lengths animate as you near an end */
@property --ui-sac-y-start { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sac-y-end { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sac-x-start { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sac-x-end { syntax: "<length>"; inherits: true; initial-value: 0px; }

/* Colors and sizes as variables \u2013 override them on .ui-sac (see Theming in the docs) */
.ui-sac {
  --ui-sac-thumb: rgba(0, 0, 0, 0.2);
  --ui-sac-thumb-hover: rgba(0, 0, 0, 0.34);
  --ui-sac-thumb-active: rgba(0, 0, 0, 0.45);
  --ui-sac-size: 5px;
  --ui-sac-size-hover: 7px;
  --ui-sac-inset: 2px;
  --ui-sac-fade: 24px;
  --ui-sac-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-sac-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A column, so a height or max-height on the box is what the viewport fills */
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.ui-sac *, .ui-sac *::before, .ui-sac *::after { box-sizing: border-box; }

/* The element that scrolls: the browser's own scrolling, its bar hidden \u2013 ours is drawn on top */
.ui-sac__viewport {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  border-radius: inherit;
  overflow: hidden;
  overscroll-behavior: contain;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}
.ui-sac__viewport::-webkit-scrollbar { display: none; }
.ui-sac[data-orientation="vertical"] > .ui-sac__viewport { overflow-y: auto; }
.ui-sac[data-orientation="horizontal"] > .ui-sac__viewport { overflow-x: auto; }
.ui-sac[data-orientation="both"] > .ui-sac__viewport { overflow: auto; }
.ui-sac__viewport:focus { outline: none; }
/* Inside the box, so no card edge or overflow cuts it */
.ui-sac__viewport:focus-visible { outline: 2px solid var(--ui-sac-focus); outline-offset: -2px; }

/* Sideways the content keeps its natural width, so a wide row really overflows; text still wraps at the box */
.ui-sac:not([data-orientation="vertical"]) .ui-sac__content { min-width: fit-content; }

/* Soft fades where there is more \u2013 a mask, so it works on any background */
.ui-sac[data-fade][data-scroll-y] > .ui-sac__viewport {
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 var(--ui-sac-y-start), #000 calc(100% - var(--ui-sac-y-end)), transparent);
  mask-image: linear-gradient(to bottom, transparent, #000 var(--ui-sac-y-start), #000 calc(100% - var(--ui-sac-y-end)), transparent);
}
.ui-sac[data-fade][data-scroll-x]:not([data-scroll-y]) > .ui-sac__viewport {
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--ui-sac-x-start), #000 calc(100% - var(--ui-sac-x-end)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--ui-sac-x-start), #000 calc(100% - var(--ui-sac-x-end)), transparent);
}
.ui-sac[data-fade][dir="rtl"][data-scroll-x]:not([data-scroll-y]) > .ui-sac__viewport,
[dir="rtl"] .ui-sac[data-fade][data-scroll-x]:not([data-scroll-y]) > .ui-sac__viewport {
  -webkit-mask-image: linear-gradient(to left, transparent, #000 var(--ui-sac-x-start), #000 calc(100% - var(--ui-sac-x-end)), transparent);
  mask-image: linear-gradient(to left, transparent, #000 var(--ui-sac-x-start), #000 calc(100% - var(--ui-sac-x-end)), transparent);
}
.ui-sac[data-fade] {
  transition: --ui-sac-y-start 160ms ease, --ui-sac-y-end 160ms ease, --ui-sac-x-start 160ms ease, --ui-sac-x-end 160ms ease;
}

/* The bar: a 10px strip over the content's edge, the thumb in it \u2013 hidden until there is something to scroll */
.ui-sac__bar {
  position: absolute;
  z-index: 1;
  display: none;
  opacity: 0;
  touch-action: none;
  user-select: none;
  transition: opacity 280ms var(--ui-sac-ease);
}
.ui-sac__bar[data-axis="y"] { top: var(--ui-sac-inset); bottom: var(--ui-sac-inset); inset-inline-end: 0; width: 10px; }
.ui-sac__bar[data-axis="x"] { left: var(--ui-sac-inset); right: var(--ui-sac-inset); bottom: 0; height: 10px; }
/* Both bars: each stops short of the corner the other one runs into */
.ui-sac[data-scroll-y][data-scroll-x] > .ui-sac__bar[data-axis="y"] { bottom: 10px; }
.ui-sac[data-scroll-y][data-scroll-x] > .ui-sac__bar[data-axis="x"] { inset-inline-end: 10px; }
.ui-sac[data-scroll-y] > .ui-sac__bar[data-axis="y"], .ui-sac[data-scroll-x] > .ui-sac__bar[data-axis="x"] { display: block; }

.ui-sac__thumb {
  position: absolute;
  border-radius: 999px;
  background: var(--ui-sac-thumb);
  cursor: default;
  transition: background-color 150ms ease, width 150ms var(--ui-sac-ease), height 150ms var(--ui-sac-ease);
  will-change: transform;
}
/* A wider, invisible grab area around the thin thumb */
.ui-sac__thumb::before { content: ""; position: absolute; inset: -4px; }
.ui-sac__bar[data-axis="y"] > .ui-sac__thumb { top: 0; inset-inline-end: var(--ui-sac-inset); width: var(--ui-sac-size); }
.ui-sac__bar[data-axis="x"] > .ui-sac__thumb { inset-inline-start: 0; bottom: var(--ui-sac-inset); height: var(--ui-sac-size); }
.ui-sac__bar[data-axis="y"]:hover > .ui-sac__thumb, .ui-sac[data-dragging] > .ui-sac__bar[data-axis="y"] > .ui-sac__thumb { width: var(--ui-sac-size-hover); }
.ui-sac__bar[data-axis="x"]:hover > .ui-sac__thumb, .ui-sac[data-dragging] > .ui-sac__bar[data-axis="x"] > .ui-sac__thumb { height: var(--ui-sac-size-hover); }
.ui-sac__bar:hover > .ui-sac__thumb { background: var(--ui-sac-thumb-hover); }
.ui-sac[data-dragging] .ui-sac__thumb { background: var(--ui-sac-thumb-active); }
.ui-sac[data-dragging] { user-select: none; }

/* When it shows: hover \u2013 while the pointer is over the box or it scrolls \xB7 scroll \u2013 only while it scrolls \xB7 always */
.ui-sac[data-type="always"] > .ui-sac__bar,
.ui-sac[data-scrolling] > .ui-sac__bar,
.ui-sac[data-dragging] > .ui-sac__bar { opacity: 1; transition-duration: 120ms; }
@media (hover: hover) {
  .ui-sac[data-type="hover"]:hover > .ui-sac__bar { opacity: 1; transition-duration: 120ms; }
}
/* Faded out it lets the pointer through to the content under it */
.ui-sac > .ui-sac__bar { pointer-events: none; }
.ui-sac:is([data-type="always"], [data-scrolling], [data-dragging]) > .ui-sac__bar { pointer-events: auto; }
@media (hover: hover) {
  .ui-sac[data-type="hover"]:hover > .ui-sac__bar { pointer-events: auto; }
}

/* Touch screens: the finger scrolls the content \u2013 the bar only shows where you are, a little thicker */
@media (pointer: coarse) {
  .ui-sac { --ui-sac-size: 4px; --ui-sac-size-hover: 4px; }
  .ui-sac > .ui-sac__bar { pointer-events: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-sac__bar, .ui-sac__thumb, .ui-sac[data-fade] { transition-duration: 1ms !important; }
}

/* Windows high contrast: the thumb keeps a system color */
@media (forced-colors: active) {
  .ui-sac__thumb { background: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sac {
  --ui-sac-thumb: rgba(255, 255, 255, 0.2);
  --ui-sac-thumb-hover: rgba(255, 255, 255, 0.34);
  --ui-sac-thumb-active: rgba(255, 255, 255, 0.46);
  --ui-sac-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var Ge=G(We()),Ct=G(ie());function Dm({options:e,value:t,defaultValue:a,onChange:n,size:i="md",variant:l="buttons",fullWidth:u=!1,kind:c="radio",disabled:o=!1,"aria-label":d,"aria-labelledby":m,className:g}){let f=(0,Ge.useMemo)(()=>{let w=new Set;return(Array.isArray(e)?e:[]).filter(A=>!A||A.value==null||w.has(String(A.value))?!1:(w.add(String(A.value)),!0))},[e]),p=i==="sm"||i==="lg"?i:"md",y=l==="tray"||l==="underline"?l:"buttons",[_,E]=(0,Ge.useState)(()=>a??f.find(w=>!w.disabled)?.value),r=t!==void 0?t:_,s=(0,Ge.useRef)(null),h=(0,Ge.useRef)(null),v=(0,Ge.useRef)(null),z=(0,Ge.useRef)(null),U=(0,Ge.useRef)(r);U.current=r;let T=(0,Ge.useRef)(!1),C=(0,Ge.useRef)(0),N=(0,Ge.useRef)(void 0),D=(0,Ge.useRef)(null),B=()=>Array.from(v.current?.querySelectorAll(":scope > .ui-segc__opt")??[]),J=f.findIndex(w=>w.value===r),O=J>=0?J:f.findIndex(w=>!w.disabled),j=w=>{let A=f.find(H=>H.value===w);!A||A.disabled||o||w===U.current||(U.current=w,t===void 0&&E(w),n?.(w))},ue=()=>{let w=B();if(!w.length||!v.current)return;let A=getComputedStyle(w[0]),H=parseFloat(A.paddingLeft)+parseFloat(A.paddingRight),F=w.map(V=>V.firstElementChild.offsetWidth+H);u?(v.current.style.setProperty("--ui-segc-min",`${Math.max(...F)}px`),w.forEach(V=>V.style.width="")):w.forEach((V,ne)=>V.style.width=`${F[ne]}px`)},R=w=>{let A=v.current,H=z.current;if(!A||!H)return;let F=A.querySelector(":scope > .ui-segc__opt[data-active]");if(!F||!F.offsetWidth){H.style.opacity="0";return}let V=F.offsetLeft,ne=F.offsetWidth;if(y==="underline"){let Un=F.firstElementChild;V+=Un.offsetLeft,ne=Un.offsetWidth}let Qe=!H.dataset.ready||!w&&!T.current,ta=parseFloat(H.style.left)||0;!Qe&&V!==ta&&(H.dataset.dir=V>ta?"right":"left"),Qe&&(H.style.transition="none"),H.style.opacity="1",H.style.left=`${V}px`,H.style.right=`${A.clientWidth-V-ne}px`,Qe&&(H.dataset.ready="1",H.offsetWidth,H.style.transition="")},Y=()=>{let w=h.current;if(!w)return;let A=w.scrollWidth-w.clientWidth;s.current?.toggleAttribute("data-overflow",A>1),w.style.setProperty("--ui-segc-fade-l",w.scrollLeft>1?"24px":"0px"),w.style.setProperty("--ui-segc-fade-r",w.scrollLeft<A-1?"24px":"0px")},le=w=>{let A=h.current,H=v.current,F=H?.querySelector(":scope > .ui-segc__opt[data-active]");if(!A||!H||!F||A.scrollWidth<=A.clientWidth+1)return;let V=H.offsetLeft+F.offsetLeft-(A.clientWidth-F.offsetWidth)/2;A.scrollTo({left:Math.max(0,V),behavior:w?"smooth":"auto"})};(0,Ge.useLayoutEffect)(()=>{let w=v.current,A=h.current;if(!w||!A)return;let H=()=>{ue(),R(!1),Y()};H();let F=requestAnimationFrame(()=>s.current?.setAttribute("data-ready","")),V=0,ne=new ResizeObserver(()=>{cancelAnimationFrame(V),V=requestAnimationFrame(H)});return ne.observe(A),ne.observe(w),w.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach(Qe=>ne.observe(Qe)),()=>{ne.disconnect(),cancelAnimationFrame(V),cancelAnimationFrame(F)}},[f.length,u,y,p]),(0,Ge.useLayoutEffect)(()=>{if(N.current===r)return;let w=N.current===void 0;N.current=r,w||(T.current=!0,clearTimeout(C.current),C.current=window.setTimeout(()=>T.current=!1,240)),R(!w),le(!w);let A=v.current;!w&&A&&A.contains(document.activeElement)&&B()[J]?.focus({preventScroll:!0})},[r]),(0,Ge.useEffect)(()=>()=>clearTimeout(C.current),[]);let M=w=>{let A=f.filter(Qe=>!Qe.disabled);if(!A.length||o)return;let H=c==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],F=c==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],V=A.findIndex(Qe=>Qe.value===U.current),ne;H.includes(w.key)?ne=A[(V-1+A.length)%A.length]:F.includes(w.key)?ne=A[(V+1)%A.length]:w.key==="Home"?ne=A[0]:w.key==="End"&&(ne=A[A.length-1]),ne&&(w.preventDefault(),j(ne.value),B()[f.indexOf(ne)]?.focus())},L=w=>{let A=-1,H=1/0;return B().forEach((F,V)=>{let ne=F.getBoundingClientRect(),Qe=w<ne.left?ne.left-w:w>ne.right?w-ne.right:0;Qe<H&&(H=Qe,A=V)}),f[A]},q=()=>{D.current=null,s.current?.removeAttribute("data-pressed")},P=w=>{if(o||w.button!==0)return;let A=L(w.clientX);if(!A||A.disabled)return;let H=w.pointerType==="touch",F=!H||A.value===U.current;if(D.current={id:w.pointerId,touch:H,drag:F,x:w.clientX,moved:!1},F&&s.current?.setAttribute("data-pressed",""),!H){j(A.value);try{w.currentTarget.setPointerCapture(w.pointerId)}catch{}}},me=w=>{let A=D.current;if(!A||A.id!==w.pointerId||!A.moved&&Math.abs(w.clientX-A.x)<(A.touch?8:3)||(A.moved=!0,!A.drag))return;let H=L(w.clientX);H&&!H.disabled&&j(H.value)},ke=w=>{let A=D.current;if(!(!A||A.id!==w.pointerId)){if(A.touch&&!A.moved){let H=L(w.clientX);H&&j(H.value)}q()}},ye=c==="tabs";return(0,Ct.jsxs)("div",{ref:s,className:["ui-segc",g].filter(Boolean).join(" "),"data-size":p,"data-variant":y,"data-full":u||void 0,"data-disabled":o||void 0,children:[(0,Ct.jsx)("style",{href:"ui-segmented-control-clean",precedence:"default",children:Xb}),(0,Ct.jsx)("div",{ref:h,className:"ui-segc__scroller",onScroll:Y,children:(0,Ct.jsxs)("div",{ref:v,className:"ui-segc__track",role:ye?"tablist":"radiogroup","aria-label":d,"aria-labelledby":m,"aria-disabled":o||void 0,"aria-orientation":ye?"horizontal":void 0,onKeyDown:M,onPointerDown:P,onPointerMove:me,onPointerUp:ke,onPointerCancel:q,onLostPointerCapture:q,children:[(0,Ct.jsx)("span",{ref:z,className:"ui-segc__pill","aria-hidden":"true"}),f.map((w,A)=>{let H=A===J,F=w.label??(w.icon?null:String(w.value)),V=jb(w.count);return(0,Ct.jsx)("button",{type:"button",className:"ui-segc__opt",role:ye?"tab":"radio","aria-checked":ye?void 0:H,"aria-selected":ye?H:void 0,"aria-controls":ye?w.controls:void 0,"aria-label":w.ariaLabel,"data-active":H||void 0,disabled:w.disabled||o,tabIndex:A===O?0:-1,onClick:()=>j(w.value),children:(0,Ct.jsxs)("span",{className:"ui-segc__content",children:[w.icon&&(0,Ct.jsx)("span",{className:"ui-segc__icon",onErrorCapture:ne=>ne.target.style.visibility="hidden",children:w.icon}),F!=null&&(0,Ct.jsx)("span",{className:"ui-segc__label",dir:"auto",children:F}),V!=null&&V!==""&&(0,Ct.jsx)("span",{className:"ui-segc__count",children:V},String(V)),w.badge!=null&&(0,Ct.jsx)("span",{className:"ui-segc__badge",children:w.badge})]})},String(w.value))})]})})]})}var jb=e=>typeof e=="number"?Number.isFinite(e)?e.toLocaleString("en-US"):null:e,Xb=`
/* Animatable custom properties: the equal segment width and the soft edges glide too */
@property --ui-segc-min { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-segc-fade-l { syntax: "<length>"; inherits: false; initial-value: 0px; }
@property --ui-segc-fade-r { syntax: "<length>"; inherits: false; initial-value: 0px; }

.ui-segc {
  --ui-segc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-segc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-segc-hover-text: rgba(0, 0, 0, 0.75);
  --ui-segc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-segc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-segc-fill: rgba(0, 0, 0, 0.06);
  --ui-segc-track: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  --ui-segc-card: var(--aui-surface, #ffffff);
  --ui-segc-card-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-segc-accent: rgba(0, 96, 226, 0.765);
  --ui-segc-accent-soft: rgba(0, 96, 226, 0.08);
  --ui-segc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-segc-ease: cubic-bezier(0.25, 0.9, 0.3, 1);
  /* Size: md \u2013 28px chips, 4px 10px */
  --ui-segc-h: 28px;
  --ui-segc-px: 10px;
  --ui-segc-fs: 13px;
  --ui-segc-lh: 20px;
  --ui-segc-icon: 16px;
  --ui-segc-gap: 8px;
  --ui-segc-pad: 2px;
  --ui-segc-ring: 4px;
  box-sizing: border-box;
  display: inline-flex;
  max-width: 100%;
  min-width: 0;
  vertical-align: middle;
  border-radius: calc(var(--aui-radius, 7px) + 1px);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-segc-fs);
  font-weight: 500;
  line-height: var(--ui-segc-lh);
  color: var(--ui-segc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-segc[data-size="sm"] { --ui-segc-h: 24px; --ui-segc-px: 8px; --ui-segc-fs: 12px; --ui-segc-lh: 16px; --ui-segc-icon: 14px; --ui-segc-gap: 6px; }
.ui-segc[data-size="lg"] { --ui-segc-h: 32px; --ui-segc-px: 12px; --ui-segc-icon: 16px; --ui-segc-gap: 8px; }
.ui-segc[data-full] { display: flex; width: 100%; }
.ui-segc[data-disabled] { opacity: 0.5; pointer-events: none; }
.ui-segc *, .ui-segc *::before, .ui-segc *::after { box-sizing: border-box; }
:where(.ui-segc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; }
:where(.ui-segc) svg { display: block; flex: none; }

/* Scrolls sideways only when it doesn't fit; the padding keeps focus rings from being cut off */
.ui-segc__scroller {
  position: relative;
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  padding: var(--ui-segc-pad);
  border-radius: inherit;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--ui-segc-fade-l), #000 calc(100% - var(--ui-segc-fade-r)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--ui-segc-fade-l), #000 calc(100% - var(--ui-segc-fade-r)), transparent);
  transition: --ui-segc-fade-l 160ms ease, --ui-segc-fade-r 160ms ease;
}
.ui-segc__scroller::-webkit-scrollbar { display: none; }

.ui-segc__track {
  position: relative;
  display: flex;
  width: max-content;
  min-width: 100%;
  /* Horizontal drags move the indicator; vertical ones still scroll the page */
  touch-action: pan-y;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
/* When it scrolls, swipes scroll it instead of dragging the indicator */
.ui-segc[data-overflow] .ui-segc__track { touch-action: pan-x pan-y; }
/* Equal segments, each as wide as the widest one needs */
.ui-segc[data-full] .ui-segc__track { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(var(--ui-segc-min), 1fr); }
.ui-segc[data-ready] .ui-segc__track { transition: --ui-segc-min 200ms var(--ui-segc-ease); }

/* An option */
.ui-segc__opt {
  position: relative;
  z-index: 1;
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  height: var(--ui-segc-h);
  padding: 0 var(--ui-segc-px);
  overflow: clip;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  white-space: nowrap;
  /* Hover washes are short and crisp, in and out */
  transition: color 90ms ease, background-color 90ms ease;
}
.ui-segc[data-ready]:not([data-full]) .ui-segc__opt { transition: color 90ms ease, background-color 90ms ease, width 200ms var(--ui-segc-ease); }
.ui-segc__opt[data-active] { color: var(--ui-segc-ink); }
.ui-segc__opt:disabled { opacity: 0.4; cursor: not-allowed; }
.ui-segc__opt:focus-visible { outline: 2px solid var(--ui-segc-focus); outline-offset: -2px; }
@media (hover: hover) {
  .ui-segc__opt:not([data-active]):not(:disabled):hover { background-color: var(--ui-segc-wash); }
}

.ui-segc__content { display: inline-flex; flex: none; align-items: center; gap: 6px; }
.ui-segc[data-size="sm"] .ui-segc__content { gap: 5px; }
.ui-segc__icon { display: grid; place-items: center; width: var(--ui-segc-icon); height: var(--ui-segc-icon); color: var(--aui-muted, rgba(0, 0, 0, 0.447)); transition: color 90ms ease; }
.ui-segc__opt[data-active] .ui-segc__icon { color: var(--ui-segc-ink); }
.ui-segc__icon svg, .ui-segc__icon img { width: 100%; height: 100%; }
/* Images fill the tile without leaving it, whatever their shape */
.ui-segc__icon { overflow: hidden; }
.ui-segc__icon img { display: block; object-fit: contain; }
.ui-segc__label { display: block; }

.ui-segc__count {
  display: inline-grid;
  place-items: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-segc-fill);
  font-size: 11px;
  line-height: 16px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--ui-segc-text);
  animation: ui-segc-in 200ms var(--ui-segc-ease) both;
}
.ui-segc__opt[data-active] .ui-segc__count { background: var(--ui-segc-card); box-shadow: 0 0 0 0.5px var(--ui-segc-line); color: var(--ui-segc-ink); }
.ui-segc[data-size="sm"] .ui-segc__count { min-width: 14px; height: 14px; padding: 0 3px; border-radius: calc(var(--aui-radius-sm, 5px) - 1px); font-size: 10px; line-height: 14px; }
.ui-segc__badge {
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 6px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-segc-accent-soft);
  font-size: 11px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-segc-accent);
}
.ui-segc[data-size="sm"] .ui-segc__badge { height: 16px; padding: 0 5px; font-size: 10px; }

/* The indicator: left and right edges slide separately \u2013 the one facing the target leads a touch. Short and crisp */
.ui-segc__pill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 100%;
  z-index: 0;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  background: var(--ui-segc-fill);
  opacity: 0;
  pointer-events: none;
  transition: left 200ms var(--ui-segc-ease), right 200ms var(--ui-segc-ease), scale 120ms var(--ui-segc-ease), opacity 120ms ease;
}
.ui-segc__pill[data-dir="right"] { transition-duration: 220ms, 160ms, 120ms, 120ms; }
.ui-segc__pill[data-dir="left"] { transition-duration: 160ms, 220ms, 120ms, 120ms; }
/* Press feedback: the indicator gives a little while held or dragged */
.ui-segc[data-pressed]:not([data-variant="underline"]) .ui-segc__pill { scale: 0.97; }

/* Buttons (default): separate chips with a hairline; the light-gray fill slides to the active one.
   The control reaches a few px past its box so focus rings are never clipped, and still lines up with its neighbours */
.ui-segc[data-variant="buttons"] { --ui-segc-pad: var(--ui-segc-ring); margin: calc(var(--ui-segc-ring) * -1); max-width: calc(100% + var(--ui-segc-ring) * 2); }
.ui-segc[data-variant="buttons"][data-full] { width: calc(100% + var(--ui-segc-ring) * 2); }
.ui-segc[data-variant="buttons"] .ui-segc__track { gap: var(--ui-segc-gap); }
.ui-segc[data-variant="buttons"] .ui-segc__opt { box-shadow: inset 0 0 0 0.5px var(--ui-segc-line); }
.ui-segc[data-variant="buttons"] .ui-segc__opt:focus-visible { outline-offset: 2px; }

/* Tray: a compact light-gray track with a white raised pill */
.ui-segc[data-variant="tray"] { background: var(--ui-segc-track); }
.ui-segc[data-variant="tray"] .ui-segc__opt { height: calc(var(--ui-segc-h) - var(--ui-segc-pad) * 2); }
.ui-segc[data-variant="tray"] .ui-segc__pill { background: var(--ui-segc-card); box-shadow: var(--ui-segc-card-shadow); }

/* Underline: text tabs on a hairline */
.ui-segc[data-variant="underline"] { --ui-segc-px: 2px; --ui-segc-gap: 20px; border-radius: 0; box-shadow: inset 0 -0.5px 0 var(--ui-segc-line); }
.ui-segc[data-variant="underline"] .ui-segc__scroller { padding: 0; }
.ui-segc[data-variant="underline"]:not([data-full]) .ui-segc__track { gap: var(--ui-segc-gap); }
.ui-segc[data-variant="underline"][data-full] { --ui-segc-px: 10px; }
.ui-segc[data-variant="underline"] .ui-segc__opt { height: calc(var(--ui-segc-h) + 6px); }
.ui-segc[data-variant="underline"] .ui-segc__opt:focus-visible { outline-offset: -2px; }
.ui-segc[data-variant="underline"] .ui-segc__pill { top: auto; height: 1.5px; border-radius: 1.5px 1.5px 0 0; background: var(--ui-segc-ink); }
@media (hover: hover) {
  .ui-segc[data-variant="underline"] .ui-segc__opt:not([data-active]):not(:disabled):hover { background-color: transparent; color: var(--ui-segc-hover-text); }
}

@keyframes ui-segc-in { from { opacity: 0; transform: translateY(2px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }

/* Touch screens: every option at least 40px tall */
@media (hover: none) and (pointer: coarse) {
  .ui-segc[data-size] { --ui-segc-h: 40px; }
  .ui-segc[data-size="lg"] { --ui-segc-h: 44px; }
  .ui-segc[data-variant="tray"][data-size] { --ui-segc-h: 44px; }
  .ui-segc[data-variant="underline"] .ui-segc__opt { height: var(--ui-segc-h); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-segc *, .ui-segc *::before, .ui-segc *::after { animation: none !important; transition: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-segc {
  --ui-segc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-segc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-segc-hover-text: rgba(255, 255, 255, 0.78);
  --ui-segc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-segc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-segc-fill: rgba(255, 255, 255, 0.08);
  --ui-segc-track: var(--aui-subtle, rgba(255, 255, 255, 0.05));
  --ui-segc-card: var(--aui-surface, #2c2c2f);
  --ui-segc-card-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-segc-accent: var(--aui-blue, #4fb0fe);
  --ui-segc-accent-soft: rgba(77, 141, 255, 0.14);
  --ui-segc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-segc__icon { color: var(--aui-muted, rgba(255, 255, 255, 0.46)); }
:where(.dark, [data-theme="dark"]) .ui-segc__opt[data-active] .ui-segc__icon { color: var(--ui-segc-ink); }
`;var nt=G(We()),ve=G(ie());function Om({options:e,value:t,defaultValue:a=null,onChange:n,placeholder:i="Choose\u2026",label:l,hint:u,error:c,optional:o=!1,size:d="md",disabled:m=!1,name:g,required:f,id:p,className:y,"aria-label":_,ref:E}){let r=(0,nt.useId)(),s=p??`${r}-trigger`,h=`${r}-list`,v=`${r}-label`,z=`${r}-message`,U=k=>`${r}-option-${k}`,[T,C]=(0,nt.useState)(a),N=t!==void 0?t:T,D=e.find(k=>k.value===N)??null,[B,J]=(0,nt.useState)(!1),[O,j]=(0,nt.useState)(-1),[ue,R]=(0,nt.useState)(null),[Y,le]=(0,nt.useState)(null),M=(0,nt.useRef)(null),L=(0,nt.useRef)(null),q=(0,nt.useRef)({text:"",at:0}),P=!!c,me=_c(c)?c:_c(u)?u:null,ke=Gb.includes(d)?d:"md",ye=k=>k>=0&&k<e.length&&!e[k].disabled,w=()=>e.findIndex(k=>!k.disabled),A=()=>{for(let k=e.length-1;k>=0;k--)if(!e[k].disabled)return k;return-1},H=(k,Z)=>{for(let ge=k+Z;ge>=0&&ge<e.length;ge+=Z)if(!e[ge].disabled)return ge;return k},F=k=>{if(m||!e.length)return;let Z=e.findIndex(ge=>ge.value===N);j(k??(ye(Z)?Z:w())),J(!0)},V=(k=!0)=>{J(!1),le(null),R(null),k&&M.current?.focus({preventScroll:!0})},ne=k=>{if(!ye(k))return;let Z=e[k];t===void 0&&C(Z.value),Z.value!==N&&n?.(Z.value,Z),V()},Qe=()=>{let k=M.current;if(!k)return;let Z=k.getBoundingClientRect(),ge=4,fa=8,dn=window.innerHeight-Z.bottom-ge-fa,st=Z.top-ge-fa,Dt=Math.min(L.current?.scrollHeight??280,288),fn=dn<Math.min(Dt,160)&&st>dn,aa=Math.max(Z.width,180),Ra=Math.min(Math.max(fa,Z.left),window.innerWidth-aa-fa);R({top:fn?Z.top-ge:Z.bottom+ge,left:Ra,width:aa,maxHeight:Math.max(120,Math.min(288,fn?st:dn)),up:fn})};(0,nt.useLayoutEffect)(()=>{if(!B)return;let k=L.current;k&&"showPopover"in k&&!k.matches(":popover-open")&&k.showPopover(),Qe();let Z=()=>Qe();return window.addEventListener("resize",Z),window.addEventListener("scroll",Z,!0),()=>{window.removeEventListener("resize",Z),window.removeEventListener("scroll",Z,!0),k&&"hidePopover"in k&&k.matches(":popover-open")&&k.hidePopover()}},[B]),(0,nt.useEffect)(()=>{if(!B)return;let k=Z=>{let ge=Z.target;M.current?.contains(ge)||L.current?.contains(ge)||V(!1)};return document.addEventListener("pointerdown",k,!0),()=>document.removeEventListener("pointerdown",k,!0)},[B]),(0,nt.useLayoutEffect)(()=>{if(!B||O<0)return;let k=L.current?.querySelector(`[data-index="${O}"]`);k&&(le({top:k.offsetTop,height:k.offsetHeight}),k.scrollIntoView({block:"nearest"}))},[O,B,ue]);let ta=k=>{let Z=Date.now();q.current.text=Z-q.current.at>700?k:q.current.text+k,q.current.at=Z;let ge=q.current.text.toLowerCase(),fa=B?O:e.findIndex(Dt=>Dt.value===N),st=[...e.keys()].map(Dt=>(Dt+fa+(ge.length===1?1:0)+e.length)%e.length).find(Dt=>ye(Dt)&&e[Dt].label.toLowerCase().startsWith(ge));st!==void 0&&(B?j(st):ne(st))},Un=k=>{if(!m){if(!B){k.key==="ArrowDown"||k.key==="ArrowUp"||k.key==="Enter"||k.key===" "?(k.preventDefault(),F()):k.key.length===1&&!k.metaKey&&!k.ctrlKey&&!k.altKey&&ta(k.key);return}switch(k.key){case"ArrowDown":k.preventDefault(),j(Z=>H(Z,1));break;case"ArrowUp":k.preventDefault(),j(Z=>H(Z,-1));break;case"Home":case"PageUp":k.preventDefault(),j(w());break;case"End":case"PageDown":k.preventDefault(),j(A());break;case"Enter":case" ":k.preventDefault(),k.key===" "&&Date.now()-q.current.at<700?ta(" "):ne(O);break;case"Escape":k.preventDefault(),V();break;case"Tab":V(!1);break;default:k.key.length===1&&!k.metaKey&&!k.ctrlKey&&!k.altKey&&ta(k.key)}}};return(0,ve.jsxs)("div",{className:["ui-selc",y].filter(Boolean).join(" "),"data-size":ke,"data-open":B||void 0,"data-invalid":P||void 0,"data-disabled":m||void 0,children:[(0,ve.jsx)("style",{href:"ui-select-clean",precedence:"default",children:Zb}),l!=null&&(0,ve.jsxs)("div",{className:"ui-selc__head",children:[(0,ve.jsx)("label",{className:"ui-selc__label",id:v,htmlFor:s,children:l}),o&&(0,ve.jsx)("span",{className:"ui-selc__optional",children:"Optional"})]}),(0,ve.jsxs)("button",{ref:k=>{M.current=k,typeof E=="function"?E(k):E&&(E.current=k)},id:s,type:"button",className:"ui-selc__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":B,"aria-controls":h,"aria-activedescendant":B&&O>=0?U(O):void 0,"aria-label":_,"aria-labelledby":_?void 0:l!=null?`${v} ${s}`:void 0,"aria-describedby":me?z:void 0,"aria-invalid":P||void 0,"aria-required":f||void 0,disabled:m,onClick:()=>B?V():F(),onKeyDown:Un,children:[D?.icon&&(0,ve.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:D.icon}),(0,ve.jsx)("span",{className:"ui-selc__value","data-empty":D?void 0:"",title:D?.label,children:D?D.label:i}),(0,ve.jsx)("span",{className:"ui-selc__chevron","aria-hidden":"true",children:(0,ve.jsx)(Qb,{})})]}),g&&(0,ve.jsx)("input",{type:"hidden",name:g,value:N??""}),B&&(0,ve.jsxs)("div",{ref:L,id:h,className:"ui-selc__list",role:"listbox","aria-labelledby":l!=null?v:void 0,"aria-label":l==null?_??i:void 0,popover:"manual","data-up":ue?.up||void 0,style:ue?{top:ue.up?void 0:ue.top,bottom:ue.up?window.innerHeight-ue.top:void 0,left:ue.left,width:ue.width,maxHeight:ue.maxHeight}:void 0,onPointerLeave:()=>j(-1),children:[Y&&(0,ve.jsx)("span",{className:"ui-selc__glow","aria-hidden":"true",style:{transform:`translateY(${Y.top}px)`,height:Y.height}}),e.map((k,Z)=>(0,ve.jsxs)("div",{id:U(Z),className:"ui-selc__option",role:"option","data-index":Z,"aria-selected":k.value===N,"aria-disabled":k.disabled||void 0,"data-active":Z===O||void 0,onPointerMove:()=>k.disabled||Z===O||j(Z),onPointerDown:ge=>ge.preventDefault(),onClick:()=>ne(Z),children:[k.icon&&(0,ve.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:k.icon}),(0,ve.jsxs)("span",{className:"ui-selc__text",children:[(0,ve.jsx)("span",{className:"ui-selc__option-label",children:k.label}),k.description&&(0,ve.jsx)("span",{className:"ui-selc__option-hint",children:k.description})]}),(0,ve.jsx)("span",{className:"ui-selc__check","aria-hidden":"true",children:k.value===N&&(0,ve.jsx)(Vb,{})})]},k.value))]}),me&&(0,ve.jsx)("p",{className:"ui-selc__message",id:z,"aria-live":_c(c)?"polite":void 0,children:me},_c(c)?"error":"hint")]})}var Gb=["sm","md","lg"],_c=e=>e!=null&&typeof e!="boolean"&&e!=="";function Qb(){return(0,ve.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ve.jsx)("path",{d:"m7 10 5 5 5-5"})})}function Vb(){return(0,ve.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ve.jsx)("path",{className:"ui-selc__tick",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var Zb=`
/* Colors and motion as variables \u2013 override them on .ui-selc (see Theming in the docs) */
.ui-selc {
  --ui-selc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-selc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-selc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-selc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-selc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-selc-surface: var(--aui-surface, #ffffff);
  --ui-selc-menu: var(--aui-surface, #ffffff);
  --ui-selc-glow: rgba(0, 0, 0, 0.045);
  --ui-selc-readonly: rgba(0, 0, 0, 0.02);
  --ui-selc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-selc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-selc-shadow-open: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-selc-shadow-menu: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 8px 24px -6px rgba(0, 0, 0, 0.14), 0 2px 6px -2px rgba(0, 0, 0, 0.06);
  --ui-selc-danger: var(--aui-danger, #c4320a);
  --ui-selc-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-selc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-selc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --h: 32px;
  --px: 10px;
  --fs: 13px;
  --radius: var(--aui-radius, 7px);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-selc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-selc[data-size="sm"] { --h: 28px; --px: 8px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-selc[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height and 16px text */
@media (pointer: coarse) {
  .ui-selc { --fs: 16px; }
  .ui-selc[data-size="sm"] { --h: 34px; }
  .ui-selc[data-size="md"] { --h: 38px; }
  .ui-selc[data-size="lg"] { --h: 40px; }
}

.ui-selc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-selc__label { min-width: 0; font-weight: 500; color: var(--ui-selc-title); overflow-wrap: anywhere; cursor: default; }
.ui-selc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-selc-subtle); }

/* The field: the Text Field's look \u2013 white, a hairline edge that firms up on hover and while open */
.ui-selc__trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  width: 100%;
  height: var(--h);
  min-width: 0;
  margin: 0;
  padding: 0 calc(var(--px) - 2px) 0 var(--px);
  border: 0;
  border-radius: var(--radius);
  background: var(--ui-selc-surface);
  box-shadow: var(--ui-selc-shadow);
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-selc-ink);
  text-align: start;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-selc__trigger:hover { box-shadow: var(--ui-selc-shadow-hover); }
.ui-selc[data-open] .ui-selc__trigger { box-shadow: var(--ui-selc-shadow-open); }
.ui-selc__trigger:focus-visible { outline: 2px solid var(--ui-selc-focus); outline-offset: 2px; }
.ui-selc[data-invalid] .ui-selc__trigger { box-shadow: 0 0 0 1px var(--ui-selc-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-selc__trigger:disabled { background: var(--ui-selc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-selc[data-disabled] { opacity: 0.55; }

.ui-selc__value { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-selc__value[data-empty] { color: var(--ui-selc-faint); }
.ui-selc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-selc-icon); }
.ui-selc__icon > svg, .ui-selc__icon > img { display: block; width: 16px; height: 16px; }
.ui-selc__chevron { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-selc-icon); transition: transform 240ms var(--ui-selc-ease); }
.ui-selc[data-open] .ui-selc__chevron { transform: rotate(180deg); }

/* The list: a white card in the top layer, at the field's edge */
.ui-selc__list {
  position: fixed;
  inset: auto;
  z-index: 1000;
  box-sizing: border-box;
  margin: 0;
  padding: 4px;
  border: 0;
  border-radius: 10px;
  background: var(--ui-selc-menu);
  box-shadow: var(--ui-selc-shadow-menu);
  color: var(--ui-selc-ink);
  font: inherit;
  overflow-x: hidden; overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  transform-origin: top center;
  animation: ui-selc-in 200ms var(--ui-selc-ease) both;
}
.ui-selc__list[data-up] { transform-origin: bottom center; }
.ui-selc__list::backdrop { display: none; }

/* One soft highlight that glides between the rows */
.ui-selc__glow {
  position: absolute;
  top: 0;
  left: 4px;
  right: 4px;
  border-radius: 6px;
  background: var(--ui-selc-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-selc-ease), height 180ms var(--ui-selc-ease);
}

.ui-selc__option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 32px;
  padding: 6px 8px;
  box-sizing: border-box;
  border-radius: 6px;
  font-size: 13px;
  line-height: 20px;
  cursor: pointer;
  user-select: none;
}
.ui-selc__option[aria-disabled] { color: var(--ui-selc-faint); cursor: default; }
.ui-selc__option[aria-disabled] .ui-selc__icon { opacity: 0.5; }
.ui-selc__text { display: grid; flex: 1; min-width: 0; }
.ui-selc__option-label { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-selc__option[aria-selected="true"] .ui-selc__option-label { font-weight: 500; }
.ui-selc__option-hint { overflow: hidden; font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-selc-subtle); }
.ui-selc__check { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-selc-ink); }
.ui-selc__tick { stroke-dasharray: 1; animation: ui-selc-draw 280ms 40ms var(--ui-selc-ease) both; }
@media (pointer: coarse) {
  .ui-selc__option { min-height: 40px; font-size: 15px; }
}

.ui-selc__message { margin: 0; font-size: 12px; line-height: 16px; color: var(--ui-selc-subtle); overflow-wrap: anywhere; animation: ui-selc-message 260ms var(--ui-selc-ease); }
.ui-selc[data-invalid] .ui-selc__message { color: var(--ui-selc-danger); }

@keyframes ui-selc-in {
  from { opacity: 0; transform: translateY(-4px) scale(0.98); }
}
.ui-selc__list[data-up] { animation-name: ui-selc-in-up; }
@keyframes ui-selc-in-up {
  from { opacity: 0; transform: translateY(4px) scale(0.98); }
}
@keyframes ui-selc-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}
@keyframes ui-selc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-selc *, .ui-selc__list { animation-duration: 1ms !important; }
  .ui-selc__glow, .ui-selc__chevron, .ui-selc__trigger { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-selc {
  --ui-selc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-selc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-selc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-selc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-selc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-selc-surface: var(--aui-surface, #1c1c1e);
  --ui-selc-menu: var(--aui-surface, #1f1f22);
  --ui-selc-glow: rgba(255, 255, 255, 0.07);
  --ui-selc-readonly: rgba(255, 255, 255, 0.03);
  --ui-selc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-selc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-selc-shadow-open: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-selc-shadow-menu: 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 32px -8px rgba(0, 0, 0, 0.6);
  --ui-selc-danger: var(--aui-danger, #ff8a7a);
  --ui-selc-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-selc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var Jt=G(ie());function Ul({orientation:e="horizontal",decorative:t=!0,label:a,className:n,...i}){let l=e==="vertical",u=!l&&a!=null&&a!==!1&&a!=="",c=u&&(typeof a=="string"||typeof a=="number")?String(a):void 0,o=t?u?{}:{role:"none"}:{role:"separator","aria-orientation":l?"vertical":void 0,"aria-label":c};return(0,Jt.jsxs)(Jt.Fragment,{children:[(0,Jt.jsx)("style",{href:"ui-separator-clean",precedence:"default",children:Kb}),(0,Jt.jsx)("div",{className:["ui-sepc",n].filter(Boolean).join(" "),"data-orientation":l?"vertical":"horizontal","data-label":u?"":void 0,...o,...i,children:u&&(0,Jt.jsxs)(Jt.Fragment,{children:[(0,Jt.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"}),(0,Jt.jsx)("span",{className:"ui-sepc__label",children:a}),(0,Jt.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"})]})})]})}var Kb=`
/* Colors as variables \u2013 override them on .ui-sepc (see Theming in the docs) */
.ui-sepc {
  --ui-sepc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-sepc-text: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-sepc-weight: 0.5px;
  flex: none;
  box-sizing: border-box;
}

/* A line across: a border, so it stays one crisp device pixel on any screen */
.ui-sepc[data-orientation="horizontal"]:not([data-label]) {
  width: 100%;
  height: 0;
  border-top: var(--ui-sepc-weight) solid var(--ui-sepc-line);
}

/* Upright between tools: 16px high, centred in its row \u2013 set height to change it */
.ui-sepc[data-orientation="vertical"] {
  display: inline-block;
  align-self: center;
  width: 0;
  vertical-align: middle;
  height: 16px;
  border-inline-start: var(--ui-sepc-weight) solid var(--ui-sepc-line);
}

/* With a label: line \xB7 word \xB7 line, the word in the middle */
.ui-sepc[data-label] {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-sepc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-sepc__line {
  flex: 1 1 0;
  min-width: 12px;
  height: 0;
  border-top: var(--ui-sepc-weight) solid var(--ui-sepc-line);
}
/* A long label wraps inside the middle rather than pushing the lines out */
.ui-sepc__label {
  flex: 0 1 auto;
  min-width: 0;
  max-width: 80%;
  text-align: center;
  overflow-wrap: anywhere;
}

/* Windows high contrast: the line keeps a system color */
@media (forced-colors: active) {
  .ui-sepc { --ui-sepc-line: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sepc {
  --ui-sepc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-sepc-text: var(--aui-muted, rgba(255, 255, 255, 0.45));
}
`;var Rm=G(We()),Wt=G(ie());function ys({label:e,description:t,placement:a="start",size:n="md",className:i,id:l,disabled:u,ref:c,"aria-describedby":o,...d}){let m=(0,Rm.useId)(),g=l??`${m}-input`,f=`${m}-desc`;return(0,Wt.jsxs)("div",{className:["ui-swc",i].filter(Boolean).join(" "),"data-placement":a==="end"?"end":"start","data-size":n==="sm"?"sm":"md","data-disabled":u||void 0,children:[(0,Wt.jsx)("style",{href:"ui-switch-clean",precedence:"default",children:Jb}),(0,Wt.jsxs)("label",{className:"ui-swc__row",htmlFor:g,children:[(0,Wt.jsxs)("span",{className:"ui-swc__control",children:[(0,Wt.jsx)("input",{...d,ref:c,id:g,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:u,"aria-describedby":[o,t?f:null].filter(Boolean).join(" ")||void 0}),(0,Wt.jsx)("span",{className:"ui-swc__track","aria-hidden":"true",children:(0,Wt.jsx)("span",{className:"ui-swc__thumb"})})]}),(e!=null||t!=null)&&(0,Wt.jsxs)("span",{className:"ui-swc__text",children:[e!=null&&(0,Wt.jsx)("span",{className:"ui-swc__label",children:e}),t!=null&&(0,Wt.jsx)("span",{className:"ui-swc__desc",id:f,children:t})]})]})]})}var Jb=`
/* Colors and motion as variables \u2013 override them on .ui-swc (see Theming in the docs) */
.ui-swc {
  --ui-swc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-swc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-swc-off: rgba(0, 0, 0, 0.12);
  --ui-swc-off-hover: rgba(0, 0, 0, 0.18);
  --ui-swc-on: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-swc-on-hover: rgba(0, 0, 0, 0.78);
  --ui-swc-thumb: #ffffff;
  --ui-swc-thumb-shadow: 0 1px 2px rgba(0, 0, 0, 0.18), 0 0 0 0.5px rgba(0, 0, 0, 0.04);
  --ui-swc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-swc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  /* The track: --w \xD7 --h, the thumb --h minus 4px */
  --w: 32px;
  --h: 20px;

  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-swc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-swc[data-size="sm"] { --w: 26px; --h: 16px; }

.ui-swc__row { display: flex; align-items: flex-start; gap: 10px; min-width: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
/* At the end: the text first, the switch on the far right */
.ui-swc[data-placement="end"] .ui-swc__row { flex-direction: row-reverse; justify-content: space-between; gap: 16px; }
.ui-swc[data-disabled] .ui-swc__row { cursor: not-allowed; opacity: 0.5; }

/* The switch sits on the first line of the label, centered on it */
.ui-swc__control { position: relative; display: grid; flex: none; place-items: center; height: max(var(--h), 20px); }
.ui-swc__input { position: absolute; inset: -6px; width: calc(100% + 12px); height: calc(100% + 12px); margin: 0; opacity: 0; cursor: inherit; }
.ui-swc__track {
  position: relative;
  display: block;
  width: var(--w);
  height: var(--h);
  border-radius: 999px;
  background: var(--ui-swc-off);
  pointer-events: none;
  transition: background-color 200ms ease;
}
.ui-swc__thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: calc(var(--h) - 4px);
  height: calc(var(--h) - 4px);
  border-radius: 999px;
  background: var(--ui-swc-thumb);
  box-shadow: var(--ui-swc-thumb-shadow);
  transition: transform 260ms var(--ui-swc-ease), width 160ms var(--ui-swc-ease);
}
.ui-swc__row:hover .ui-swc__input:not(:disabled):not(:checked) + .ui-swc__track { background: var(--ui-swc-off-hover); }
.ui-swc__input:checked + .ui-swc__track { background: var(--ui-swc-on); }
.ui-swc__row:hover .ui-swc__input:not(:disabled):checked + .ui-swc__track { background: var(--ui-swc-on-hover); }
.ui-swc__input:checked + .ui-swc__track .ui-swc__thumb { transform: translateX(calc(var(--w) - var(--h))); }
/* Pressed: the thumb stretches toward where it's going */
.ui-swc__input:active:not(:disabled) + .ui-swc__track .ui-swc__thumb { width: calc(var(--h) + 1px); }
.ui-swc__input:active:not(:disabled):checked + .ui-swc__track .ui-swc__thumb { transform: translateX(calc(var(--w) - var(--h) - 5px)); }
.ui-swc__input:focus-visible + .ui-swc__track { outline: 2px solid var(--ui-swc-focus); outline-offset: 2px; }

.ui-swc__text { display: grid; flex: 1; min-width: 0; }
.ui-swc__label { color: var(--ui-swc-ink); overflow-wrap: anywhere; }
.ui-swc__desc { font-size: 12px; line-height: 16px; color: var(--ui-swc-subtle); overflow-wrap: anywhere; }

/* Touch screens: a bigger switch and 15px text */
@media (pointer: coarse) {
  .ui-swc { --w: 40px; --h: 24px; font-size: 15px; line-height: 22px; }
  .ui-swc[data-size="sm"] { --w: 34px; --h: 20px; }
  .ui-swc__control { height: max(var(--h), 22px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-swc__track, .ui-swc__thumb { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-swc {
  --ui-swc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-swc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-swc-off: rgba(255, 255, 255, 0.16);
  --ui-swc-off-hover: rgba(255, 255, 255, 0.22);
  --ui-swc-on: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-swc-on-hover: rgba(255, 255, 255, 0.8);
  --ui-swc-thumb: #ffffff;
  --ui-swc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-swc__input:checked + .ui-swc__track .ui-swc__thumb { background: #161618; box-shadow: none; }
`;var Me=G(We()),ea=G(ie()),Wb=300,Fb=120,da={current:null,warmUntil:0};function Hm({content:e,shortcut:t,children:a,side:n="top",align:i="center",offset:l=6,delay:u=500,disabled:c,open:o,onOpenChange:d,className:m}){let g=(0,Me.useId)(),f=`${g}-tip`,p=`${g}-keys`,y=(0,Me.useRef)(null),_=(0,Me.useRef)(null),E=(0,Me.useRef)(0),r=(0,Me.useRef)(!1),[s,h]=(0,Me.useState)(!1),[v,z]=(0,Me.useState)(!1),[U,T]=(0,Me.useState)(!1),C=e==null||typeof e=="boolean"||e==="",N=!c&&!C&&(o??s),D=(0,Me.useRef)(()=>{});D.current=M=>{window.clearTimeout(E.current),o===void 0&&h(M),M!==N&&d?.(M)};let B=(0,Me.useRef)({close:()=>D.current(!1)}),J=M=>{window.clearTimeout(E.current);let L=y.current;if(c||C||r.current||!L||L.getAttribute("aria-expanded")==="true")return;let q=da.current&&da.current!==B.current||Date.now()<da.warmUntil;M||q?(z(!!q),D.current(!0)):E.current=window.setTimeout(()=>{z(!1),D.current(!0)},Math.max(0,u))},O=(M=!1)=>{window.clearTimeout(E.current),M?E.current=window.setTimeout(()=>D.current(!1),Fb):D.current(!1)};if((0,Me.useEffect)(()=>{if(!N)return;let M=B.current;da.current&&da.current!==M&&da.current.close(),da.current=M;let L=y.current,q=(L?.getAttribute("aria-label")||L?.textContent||"").trim();return T(typeof e=="string"&&e.trim()===q),()=>{da.current===M&&(da.current=null,da.warmUntil=Date.now()+Wb)}},[N]),(0,Me.useEffect)(()=>()=>window.clearTimeout(E.current),[]),(0,Me.useLayoutEffect)(()=>{let M=_.current;if(!N||!M)return;$b(M);let L=()=>{let P=y.current;P&&Pb(M,P,n,i,l)};L(),window.addEventListener("resize",L),window.addEventListener("scroll",L,!0);let q=typeof ResizeObserver>"u"?null:new ResizeObserver(L);return q?.observe(M),()=>{window.removeEventListener("resize",L),window.removeEventListener("scroll",L,!0),q?.disconnect(),Ib(M)}},[N,n,i,l]),(0,Me.useEffect)(()=>{if(!N)return;let M=L=>{L.key!=="Escape"||L.defaultPrevented||(L.preventDefault(),L.stopPropagation(),r.current=!0,D.current(!1))};return window.addEventListener("keydown",M,!0),()=>window.removeEventListener("keydown",M,!0)},[N]),!(0,Me.isValidElement)(a))return(0,ea.jsx)(ea.Fragment,{children:a});let j=a.props,ue=(M,L)=>j[M]?.(L),R=(M,L)=>q=>{ue(M,q),q.defaultPrevented||L(q)},Y=[j["aria-describedby"],N&&(U?t?p:null:f)].filter(Boolean).join(" ")||void 0,le=(0,Me.cloneElement)(a,{ref:M=>{y.current=M;let L=j.ref;typeof L=="function"?L(M):L&&(L.current=M)},"aria-describedby":Y,onPointerEnter:R("onPointerEnter",M=>{M.pointerType!=="touch"&&J(!1)}),onPointerLeave:R("onPointerLeave",M=>{r.current=!1,M.pointerType!=="touch"&&O(!0)}),onPointerDown:R("onPointerDown",()=>{r.current=!0,O()}),onClick:R("onClick",()=>{r.current=!0,O()}),onFocus:R("onFocus",M=>{let L=!0;try{L=M.currentTarget.matches(":focus-visible")}catch{}L&&J(!0)}),onBlur:R("onBlur",()=>{r.current=!1,O()})});return(0,ea.jsxs)(ea.Fragment,{children:[le,N&&(0,ea.jsxs)("span",{ref:_,id:f,role:"tooltip",className:["ui-tipc",m].filter(Boolean).join(" "),popover:"manual","data-side":n,"data-instant":v||void 0,onPointerEnter:()=>window.clearTimeout(E.current),onPointerLeave:()=>O(!0),children:[(0,ea.jsx)("style",{href:"ui-tooltip-clean",precedence:"default",children:ey}),(0,ea.jsx)("span",{className:"ui-tipc__text",dir:"auto",children:e}),t&&(0,ea.jsx)("kbd",{className:"ui-tipc__keys",id:p,children:t})]})]})}function $b(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function Ib(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Pb(e,t,a,n,i){let u=t.getBoundingClientRect(),c=document.documentElement.clientWidth||window.innerWidth,o=window.innerHeight,d=e.offsetWidth,m=e.offsetHeight,g={bottom:o-u.bottom-i-8,top:u.top-i-8,right:c-u.right-i-8,left:u.left-i-8},f={top:"bottom",bottom:"top",left:"right",right:"left"},p=a;g[p]<(p==="top"||p==="bottom"?m:d)&&g[f[p]]>g[p]&&(p=f[p]),(p==="left"||p==="right")&&g[p]<d&&(p=g.top>=m||g.top>=g.bottom?"top":"bottom");let y=getComputedStyle(t).direction==="rtl",_=(p==="top"||p==="bottom")&&y&&n!=="center"?n==="start"?"end":"start":n,E,r;p==="top"||p==="bottom"?(E=p==="bottom"?u.bottom+i:u.top-i-m,r=_==="start"?u.left:_==="end"?u.right-d:u.left+u.width/2-d/2,r=Math.min(Math.max(8,r),c-8-d)):(r=p==="right"?u.right+i:u.left-i-d,E=_==="start"?u.top:_==="end"?u.bottom-m:u.top+u.height/2-m/2,E=Math.min(Math.max(8,E),Math.max(8,o-8-m))),e.style.top=`${Math.round(E)}px`,e.style.left=`${Math.round(r)}px`,e.dataset.side=p}var ey=`
/* Colors and motion as variables \u2013 override them on .ui-tipc (see Theming in the docs) */
.ui-tipc {
  --ui-tipc-bg: rgba(24, 24, 27, 0.92);
  --ui-tipc-ink: #fcfcfc;
  --ui-tipc-muted: rgba(255, 255, 255, 0.6);
  --ui-tipc-shadow: 0 4px 12px -4px rgba(0, 0, 0, 0.24);
  --ui-tipc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A small dark label in the top layer \u2013 it fits its text and wraps at 240px */
  position: fixed;
  inset: auto;
  z-index: 1001;
  display: flex;
  align-items: baseline;
  gap: 6px;
  box-sizing: border-box;
  width: max-content;
  max-width: min(240px, calc(100vw - 16px));
  margin: 0;
  padding: 4px 8px;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: var(--ui-tipc-bg);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  box-shadow: var(--ui-tipc-shadow);
  color: var(--ui-tipc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  text-align: start;
  white-space: normal;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  animation: ui-tipc-in 140ms var(--ui-tipc-ease) both;
}
.ui-tipc::backdrop { display: none; }
.ui-tipc__text { min-width: 0; overflow-wrap: anywhere; }
/* The shortcut: quieter, never broken across lines */
.ui-tipc__keys {
  flex: none;
  margin: 0;
  font: inherit;
  font-feature-settings: "tnum";
  letter-spacing: 0.02em;
  color: var(--ui-tipc-muted);
  white-space: nowrap;
}

/* It drifts in 2px from the trigger's side; a neighbour in the skip-delay window shows at once */
.ui-tipc[data-side="bottom"] { animation-name: ui-tipc-in-down; }
.ui-tipc[data-side="left"] { animation-name: ui-tipc-in-left; }
.ui-tipc[data-side="right"] { animation-name: ui-tipc-in-right; }
.ui-tipc[data-instant] { animation: none; }
@keyframes ui-tipc-in { from { opacity: 0; transform: translateY(2px); } }
@keyframes ui-tipc-in-down { from { opacity: 0; transform: translateY(-2px); } }
@keyframes ui-tipc-in-left { from { opacity: 0; transform: translateX(2px); } }
@keyframes ui-tipc-in-right { from { opacity: 0; transform: translateX(-2px); } }

/* Touch screens (a tablet with a mouse or pen): a little larger type */
@media (pointer: coarse) {
  .ui-tipc { padding: 5px 9px; font-size: 13px; line-height: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tipc { animation: none; }
}

/* Dark mode: a light label \u2013 follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tipc {
  --ui-tipc-bg: rgba(250, 250, 250, 0.94);
  --ui-tipc-ink: #111113;
  --ui-tipc-muted: rgba(0, 0, 0, 0.5);
  --ui-tipc-shadow: 0 4px 12px -4px rgba(0, 0, 0, 0.6);
  color-scheme: dark;
}
`;var Oa=G(We());var wc,Sc;function te(e,t=null){wc.receive(JSON.stringify([e,t,Sc?.auv]))}function Um(e,t){new QWebChannel(qt.webChannelTransport,a=>{wc=a.objects.station,wc.state.connect(n=>{Sc={...Sc,...JSON.parse(n)},e(Sc)}),wc.prompt.connect(n=>t(JSON.parse(n))),te("ready")})}function Rn(e){return[Math.floor(e/6e4),Math.floor(e/1e3)%60].map(t=>String(t).padStart(2,"0")).join(":")+"."+Math.floor(e%1e3/100)}var xt=G(ie()),ty={waves:"M2 6q2.5-3 5 0t5 0 5 0 5 0M2 12q2.5-3 5 0t5 0 5 0 5 0M2 18q2.5-3 5 0t5 0 5 0 5 0",log:"M4 4h16v16H4zM8 9l3 3-3 3m5 0h3",arrow:"M3 12h17m-6-6 6 6-6 6",pilot:"M12 2 21 21 12 17 3 21Z",tunings:"M4 7h8m4 0h4M4 17h3m4 0h9M16 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M11 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0",telemetry:"M2 12h5l3-8 4 16 3-8h5",voyage:"M4 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0M8 17h9a3 3 0 0 0 0-6H7a3 3 0 0 1 0-6h9M16 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0",up:"m6 15 6-6 6 6",down:"m6 9 6 6 6-6"};function Ft({name:e}){return(0,xt.jsx)("svg",{"aria-hidden":!0,width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:(0,xt.jsx)("path",{d:ty[e]})})}function Bl({name:e,title:t,summary:a,children:n,quick:i,open:l,change:u}){let c=(0,Oa.useId)(),o=(0,Oa.useRef)(null),d=(0,Oa.useRef)(null),m=(0,Oa.useRef)(null);(0,Oa.useLayoutEffect)(()=>{let f=o.current,p=(l?m:d).current,y=()=>{f.style.width=p.offsetWidth+"px",f.style.height=p.offsetHeight+"px"};y();let _=new ResizeObserver(y);return _.observe(p),()=>_.disconnect()},[l]);function g(){let f=o.current?.contains(document.activeElement)&&document.activeElement?.matches(":focus-visible");u(!l),f&&requestAnimationFrame(()=>o.current?.querySelector(l?".unfold":".fold-back")?.focus({preventScroll:!0}))}return(0,xt.jsxs)("section",{"data-float":!0,ref:o,"aria-label":t,className:"floating "+e+(l?" expanded":""),onKeyDown:f=>{l&&f.key==="Escape"&&!f.defaultPrevented&&!document.querySelector(":popover-open")&&(f.stopPropagation(),g())},children:[(0,xt.jsxs)("div",{className:"face",ref:d,inert:l,children:[(0,xt.jsxs)("button",{className:"unfold","aria-label":"\u5C55\u5F00"+t,"aria-expanded":l,"aria-controls":c,onClick:g,children:[(0,xt.jsx)(Ft,{name:e}),(0,xt.jsx)("b",{children:t}),a,(0,xt.jsx)(Ft,{name:"up"})]}),i]}),(0,xt.jsxs)("div",{className:"inside",ref:m,id:c,inert:!l,children:[(0,xt.jsx)(tt,{className:"fold-back",size:"sm",variant:"ghost","aria-label":"\u6536\u8D77"+t,"aria-expanded":l,"aria-controls":c,onClick:g,children:(0,xt.jsx)(Ft,{name:"down"})}),n]})]})}function Bm({onResize:e}){return(0,Oa.useLayoutEffect)(()=>{let t=document.querySelector("#scene"),a=[...document.querySelectorAll("[data-float],.island .shell")],n=!1,i,l=0,u="";function c(){l=0;let p=[...a,...document.querySelectorAll(".ui-tipc")].filter(_=>getComputedStyle(_).visibility!=="hidden").map(_=>{let E=_.getBoundingClientRect();return _.tagName==="ASIDE"?[0,0,E.width,E.height].map(Math.round):[Math.floor(E.left)-12,Math.floor(E.top)-12,Math.ceil(E.width)+25,Math.ceil(E.height)+25]}),y=JSON.stringify(p);y!==u&&(te("islands",p),u=y)}function o(){l||(l=requestAnimationFrame(c))}function d(){let{x:p,y,width:_,height:E}=t.getBoundingClientRect();e({narrow:_<1500,compact:E<=775}),te("viewport",[p,y,_,E].map(Math.round)),c()}function m(){if(!!document.querySelector("dialog[open],.island .open,#vehicle[aria-expanded=true],[role=listbox]:not(#choices):popover-open"))window.clearTimeout(i),i=void 0,n||(n=!0,te("overlay",!0));else if(n&&i===void 0){let y=document.querySelector(".island .shell")?.getAnimations().some(_=>_ instanceof CSSTransition&&_.transitionProperty==="height");i=window.setTimeout(()=>{i=void 0,n=!1,c(),te("overlay",!1)},y?560:220)}o()}let g=new MutationObserver(m);g.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["open","class","aria-expanded"]});let f=new ResizeObserver(o);return a.forEach(p=>f.observe(p)),document.addEventListener("toggle",m,!0),window.addEventListener("resize",d),d(),()=>{window.clearTimeout(i),cancelAnimationFrame(l),f.disconnect(),g.disconnect(),document.removeEventListener("toggle",m,!0),window.removeEventListener("resize",d)}},[e]),(0,xt.jsx)("div",{id:"scene"})}var Ne=G(We());var S=G(ie());function Ym(){let e=(0,Ne.useRef)(null),[t,a]=(0,Ne.useState)(!1);return(0,Ne.useEffect)(()=>{if(!t)return;let n=l=>{e.current?.contains(l.target)||a(!1)};function i(l){l.key==="Escape"&&(a(!1),e.current?.querySelector("button")?.focus())}return document.addEventListener("pointerdown",n,!0),document.addEventListener("focusin",n),document.addEventListener("keydown",i),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("focusin",n),document.removeEventListener("keydown",i)}},[t]),{ref:e,open:t,setOpen:a}}var ay=[{id:"6",name:"\u5C0F\u6D77\u9F99\uFF08\u516D\u6868\uFF09",desc:"\u516D\u6868 \xB7 \u5B9A\u70B9\u60AC\u505C",bars:[2,4,0]},{id:"A",name:"\u56DE\u8F6C\u4F53 AUV",desc:"\u5355\u6868 \xB7 \u5B9A\u5411\u5B9A\u6DF1",bars:[1,0,4]}],Lm=["\u5E73\u63A8\u6868","\u659C\u6868","\u8235\u9762"],Ll=e=>(0,S.jsx)("svg",{"aria-hidden":!0,width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.85",strokeLinecap:"round",strokeLinejoin:"round",children:(0,S.jsx)("path",{d:e})});function ny({name:e}){let[t,a]=(0,Ne.useState)(e),n=t!==e;return(0,Ne.useEffect)(()=>{if(!n)return;let i=setTimeout(()=>a(e),matchMedia("(prefers-reduced-motion: reduce)").matches?0:240);return()=>clearTimeout(i)},[e,n]),(0,S.jsx)("span",{className:"name",children:(0,S.jsx)("span",{className:n?"out":"in",onAnimationEnd:i=>{n&&i.animationName==="swap-out"&&a(e)},children:t},t)})}function iy({s:e}){let t=e.camera!=="fixed",a=(0,Ne.useRef)("follow");return(0,Ne.useEffect)(()=>{t&&(a.current=e.camera)},[e.camera,t]),(0,S.jsxs)("div",{className:"prefs",children:[(0,S.jsxs)("button",{className:"toggle",role:"switch","aria-checked":t,onClick:()=>te("camera",t?"fixed":a.current),children:[Ll("M3 6h12v12H3zM15 10l6-3v10l-6-3"),"\u8DDF\u968F\u822A\u884C\u5668",(0,S.jsx)("span",{className:"mini"})]}),(0,S.jsx)("div",{className:"fold",inert:!t,children:(0,S.jsx)("div",{children:(0,S.jsxs)("div",{className:"effort",children:["\u76F8\u673A\u89C6\u89D2",(0,S.jsxs)("div",{className:"modes",children:[(0,S.jsx)("span",{className:"thumb",style:{transform:e.camera==="chase"?"translateX(100%) translateX(4px)":"translateX(0)"}}),(0,S.jsx)("button",{"aria-pressed":e.camera==="follow",onClick:()=>te("camera","follow"),children:"\u4F4D\u7F6E\u8DDF\u968F"}),(0,S.jsx)("button",{"aria-pressed":e.camera==="chase",onClick:()=>te("camera","chase"),children:"\u7B2C\u4E09\u4EBA\u79F0"})]})]})})}),(0,S.jsxs)("button",{className:"toggle",role:"switch","aria-checked":e.seabed,onClick:()=>te("seabed",!e.seabed),children:[Ll("M2 7q2-3 5 0t5 0 5 0 5 0M2 12q2-3 5 0t5 0 5 0 5 0M2 17q2-3 5 0t5 0 5 0 5 0"),"\u6C34\u4E0B\u73AF\u5883",(0,S.jsx)("span",{className:"mini"})]})]})}function jm({s:e}){return(0,S.jsx)(ly,{items:ay,headings:Lm,title:"\u822A\u884C\u5668",index:Number(e.auv),select:t=>te("vehicle",!!t),caption:t=>t.bars.map((a,n)=>(0,S.jsxs)("span",{children:[n>0&&" \xB7 ",Lm[n]," ",(0,S.jsx)("b",{children:a})]},n)),children:(0,S.jsx)(iy,{s:e})})}function ly({items:e,headings:t,title:a,index:n,select:i,caption:l,children:u}){let{ref:c,open:o,setOpen:d}=Ym(),[m,g]=(0,Ne.useState)(-1),[f,p]=(0,Ne.useState)(!1),y=m<0?n:m;function _(r){g(r),requestAnimationFrame(()=>c.current?.querySelectorAll("[role=option]")[r]?.focus())}function E(r){d(!1),c.current?.querySelector("button")?.focus(),r!==n&&i(r)}return(0,S.jsx)("div",{className:"picker",ref:c,onKeyDown:r=>{if(!r.target.closest(".prefs"))if(["ArrowDown","ArrowUp","Home","End"].includes(r.key)){r.preventDefault(),p(!0),d(!0);let s=r.key==="ArrowUp"?-1:1;_(r.key==="Home"?0:r.key==="End"?e.length-1:o?(y+s+e.length)%e.length:n)}else o&&["Enter"," "].includes(r.key)&&(r.preventDefault(),E(y))},children:(0,S.jsxs)("div",{className:o?f?"picker-keyboard":"":"closed",children:[(0,S.jsxs)("button",{className:"trigger",id:"vehicle","aria-haspopup":"listbox","aria-controls":"choices","aria-expanded":o,onClick:r=>{p(!r.detail),g(-1),d(!o)},children:[(0,S.jsx)("span",{className:"mark",children:e[n].id}),(0,S.jsx)(ny,{name:e[n].name}),Ll("m6 10 6 6 6-6")]}),(0,S.jsxs)("div",{className:"menu",inert:!o,children:[(0,S.jsxs)("div",{className:"card",children:[(0,S.jsxs)("div",{className:"head",children:[a,(0,S.jsx)("div",{className:"stats",children:t.map(r=>(0,S.jsx)("b",{children:r},r))})]}),(0,S.jsx)("div",{id:"choices",className:m>=0?"fading":"",role:"listbox","aria-label":a,onPointerLeave:()=>g(-1),children:e.map((r,s)=>(0,S.jsxs)("div",{role:"option","aria-selected":s===n,tabIndex:s===y?0:-1,className:"option"+(y===s&&o?" compare hot":""),onFocus:()=>g(s),onPointerMove:()=>g(s),onClick:()=>E(s),children:[(0,S.jsxs)("span",{className:"id",children:[(0,S.jsx)("span",{className:"mark",children:r.id}),(0,S.jsxs)("span",{children:[(0,S.jsxs)("b",{children:[r.name,Ll("m4 12 5 5L20 6")]}),(0,S.jsx)("small",{children:r.desc})]})]}),(0,S.jsx)("span",{className:"stats",children:r.fallback?(0,S.jsx)("small",{className:"fallback",children:r.fallback}):r.bars.map((h,v)=>(0,S.jsx)("span",{className:"bar","aria-label":t[v]+h,children:[0,1,2,3,4].map(z=>(0,S.jsx)("i",{className:z<h?"lit":"",style:{"--i":z}},z))},v))})]},r.id))})]}),u,(0,S.jsxs)("div",{className:"foot",children:[(0,S.jsx)("span",{children:l(e[y])}),(0,S.jsxs)("span",{className:"tools",children:[(0,S.jsx)("kbd",{children:"\u2191\u2193"}),(0,S.jsx)("kbd",{children:"\u21B5"})]})]})]})]})})}function Xm({s:e,logs:t}){let a=e.recording?"\u8BB0\u5F55\u4E2D":e.review?e.playing?"\u56DE\u653E\u4E2D":"\u56DE\u653E\u6682\u505C":"\u5B9E\u65F6",n=e.status.\u5F53\u524D\u52A8\u4F5C,i=a+" \xB7 "+n.split(" \xB7 ")[0],l=e.review||e.recording?Rn(e.ms).split(".")[0]:e.speed+"%",u=e.recording||e.playing||!e.review&&e.action!=="STOP",c=[["\u5F53\u524D\u52A8\u4F5C",n],["\u822A\u901F",e.velocity.toFixed(2)+" \u8247\u957F/s"],["\u6C34\u6D41",e.flow.toFixed(2)+" \u8247\u957F/s \xB7 "+e.heading+"\xB0"]],o=e.review&&e.end?e.ms/e.end:e.speed/100;return(0,S.jsx)(uy,{state:a,label:i,timer:l,running:u,rows:c,progress:o,title:"\u822A\u884C\u72B6\u6001",actions:["\u6307\u4EE4\u65E5\u5FD7",e.review?"\u8FD4\u56DE\u5B9E\u65F6":"\u505C\u6B62"],onFirst:t,onStop:()=>te(e.review?"live":"stop")})}function uy({title:e,state:t,label:a,timer:n,running:i,rows:l,progress:u,actions:c,onFirst:o,onStop:d}){let{ref:m,open:g,setOpen:f}=Ym(),[p,y]=(0,Ne.useState)(152),_=(0,Ne.useRef)(!1);(0,Ne.useLayoutEffect)(()=>{let r=m.current,s=()=>y(Math.min(360,r.clientWidth,Math.round(r.querySelector(".measure").getBoundingClientRect().width+76))),h=new ResizeObserver(s);return h.observe(r),h.observe(r.querySelector(".measure")),s(),()=>h.disconnect()},[]),(0,Ne.useLayoutEffect)(()=>{_.current&&m.current?.querySelector("button")?.focus({preventScroll:!0}),_.current=!1},[g]);let E=(0,S.jsxs)("button",{className:g?"head":"head pill",style:g?void 0:{maxWidth:m.current?.clientWidth},"aria-expanded":g,"aria-controls":g?"steps":void 0,onClick:r=>{_.current=r.detail===0&&r.currentTarget===document.activeElement,f(!g)},children:[(0,S.jsx)("span",{className:"avatar","aria-hidden":!0,children:Array.from({length:9},(r,s)=>(0,S.jsx)("i",{style:{"--i":Math.floor(s/3)+s%3}},s))}),(0,S.jsx)("span",{className:"title",children:g?e:a}),g&&(0,S.jsx)("span",{className:"status",children:t}),(0,S.jsx)("time",{children:n}),(0,S.jsx)("span",{className:"meter",children:(0,S.jsxs)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.9",children:[(0,S.jsx)("circle",{cx:"8",cy:"8",r:"6",opacity:".2"}),(0,S.jsx)("circle",{pathLength:"100",cx:"8",cy:"8",r:"6",transform:"rotate(-90 8 8)",strokeDasharray:u*100+" 100"})]})})]});return(0,S.jsxs)("div",{className:"island",ref:m,onKeyDown:r=>{g&&r.key==="Escape"&&(_.current=!0)},children:[(0,S.jsx)("div",{className:"wrap",children:(0,S.jsx)("div",{className:"shell "+(g?"open ":"")+(i?"working":""),style:{width:g?340:p,height:g?194:36},children:g?(0,S.jsxs)("div",{className:"panel",id:"steps",children:[E,(0,S.jsx)("div",{className:"rows",children:l.map(([r,s],h)=>(0,S.jsxs)("div",{className:"row",children:[(0,S.jsx)("span",{className:"kind",children:i&&!h?(0,S.jsx)("svg",{width:"16",height:"16",fill:"#a651f0",children:[4,8,12].map(v=>(0,S.jsx)("circle",{cx:v,cy:"8",r:"1.067"},v))}):Ll("m4 12 5 5L20 6")}),(0,S.jsx)("span",{className:i&&!h?"running-label":"",children:r}),s&&(0,S.jsx)("span",{className:"detail",children:s})]},r))}),(0,S.jsxs)("div",{className:"foot",children:[(0,S.jsx)("button",{onClick:()=>{f(!1),o()},children:c[0]}),(0,S.jsx)("button",{className:"stop",onClick:()=>{d(),f(!1)},children:c[1]})]})]}):E})}),(0,S.jsxs)("span",{"aria-hidden":!0,className:"measure",children:[a,(0,S.jsx)("time",{children:n})]})]})}var qm=["#4fb0fe","#ee3e9e","#a651f0","#13b3a0","#a3a3a3"],cy=["\u822A\u901F","\u6C34\u6D41"];function Gm({s:e}){let t=e.series,a=Math.max(1,(t.at(-1)?.[0]??0)-(t[0]?.[0]??0)),n=!!e.end&&!e.recording,i=Math.max(.6,Math.ceil(Math.max(...t.map(u=>Math.max(u[1],u[2])))*5)/5);return(0,S.jsx)(oy,{data:t,names:cy,limit:i,time:u=>e.samples?Rn(Math.round(u*a)):+((u-1)*a/1e3).toFixed(1)+" s",playhead:e.review?e.ms/a:null,seek:n?u=>te("seek",Math.round(u*e.end)):void 0,title:(e.samples?"\u822A\u8FF9\u901F\u5EA6":"\u5B9E\u65F6\u822A\u901F")+" \xB7 \u8247\u957F/s",headline:u=>(0,S.jsxs)(S.Fragment,{children:[(e.samples?u?.[1]??0:e.velocity).toFixed(2),(0,S.jsxs)("span",{children:["\u6C34\u6D41 ",((e.samples?u?.[2]:null)??e.flow).toFixed(2)]})]}),label:"\u822A\u8FF9\u56DE\u653E\u65F6\u95F4\u8F74",footer:n?"\u62D6\u52A8\u66F2\u7EBF\u5B9A\u4F4D\u56DE\u653E":"\u84DD\u7EBF\u4E3A\u822A\u901F\uFF0C\u7C89\u7EBF\u4E3A\u6C34\u6D41"})}function oy({data:e,names:t,limit:a,time:n,playhead:i,seek:l,title:u,headline:c,label:o,footer:d,tick:m=p=>String(+p.toFixed(2)),value:g=p=>p.toFixed(2),date:f=n}){let[p,y]=(0,Ne.useState)(null),[_,E]=(0,Ne.useState)(320),r=(0,Ne.useRef)(null);(0,Ne.useLayoutEffect)(()=>{let O=new ResizeObserver(()=>E(r.current.clientWidth));return O.observe(r.current),()=>O.disconnect()},[]);let s=e[0]?.[0]??0,h=e.at(-1)?.[0]??s,v=Math.max(1,h-s),z=O=>(O[0]-s)/v,U=p??i,T=(0,Ne.useRef)(0);(0,Ne.useLayoutEffect)(()=>{U!==null&&(T.current=U)},[U]);let C=U??T.current,N=e.reduce((O,j)=>Math.abs(z(O)-C)<Math.abs(z(j)-C)?O:j,e[0]),D=U===null?e.at(-1):N;function B(O,j=!1){j&&O.preventDefault();let ue=O.currentTarget.getBoundingClientRect(),R=Math.min(1,Math.max(0,(O.clientX-ue.left)/ue.width));y(R),l&&(j||O.currentTarget.hasPointerCapture(O.pointerId))&&l(R)}let J=t.map((O,j)=>({name:O,color:qm[j],value:N?.[j+1]??0}));return(0,S.jsx)("div",{className:"kpi",children:(0,S.jsxs)("section",{className:"panel",children:[(0,S.jsxs)("header",{children:[u,(0,S.jsx)("div",{className:"row",children:c(D)})]}),(0,S.jsxs)("div",{className:"area"+(N&&U!==null?" show":""),ref:r,tabIndex:0,role:"slider","aria-label":o,"aria-valuemin":0,"aria-valuemax":v,"aria-valuenow":Math.round(C*v),"aria-valuetext":n(C),onPointerDown:O=>{O.button===0&&(O.currentTarget.setPointerCapture(O.pointerId),B(O,!0))},onPointerMove:O=>B(O),onPointerLeave:()=>y(null),onPointerCancel:()=>y(null),onFocus:O=>{O.target.matches(":focus-visible")&&y(i??0)},onBlur:()=>y(null),onKeyDown:O=>{if(O.key==="Escape"){y(null);return}let j={Home:0,End:v,ArrowLeft:C*v-100,ArrowRight:C*v+100,PageDown:C*v-1e3,PageUp:C*v+1e3}[O.key];if(j==null)return;O.preventDefault();let ue=Math.max(0,Math.min(v,Math.round(j)));y(ue/v),l?.(ue/v)},children:[(0,S.jsx)("div",{className:"grid",children:[a,a/2,0].map((O,j)=>(0,S.jsx)("i",{style:{top:j*50+"%"},children:(0,S.jsx)("span",{children:m(O)})},j))}),(0,S.jsx)("svg",{className:"plot",viewBox:"0 0 600 120",preserveAspectRatio:"none",fill:"none","aria-hidden":!0,children:t.map((O,j)=>(0,S.jsx)("polyline",{points:e.map(ue=>z(ue)*600+","+(120-120*ue[j+1]/a)).join(" "),stroke:qm[j],strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round",vectorEffect:"non-scaling-stroke"},O))}),(0,S.jsxs)("div",{className:"marker",children:[(0,S.jsx)("div",{className:"guide",style:{left:C*100+"%"}}),J.map(O=>(0,S.jsx)("i",{className:"dot",style:{background:O.color,left:C*100+"%",top:100-O.value/a*100+"%"}},O.name))]}),(0,S.jsxs)("div",{className:"tip","aria-hidden":!N||p===null,"data-flip":C*_+174>_&&C>.5||void 0,style:{left:C*100+"%"},children:[(0,S.jsx)("b",{children:f(C)}),J.sort((O,j)=>j.value-O.value).map(O=>(0,S.jsxs)("div",{className:"row",children:[(0,S.jsx)("i",{style:{background:O.color}}),(0,S.jsx)("span",{children:O.name}),g(O.value)]},O.name))]})]}),(0,S.jsxs)("div",{className:"dates",children:[(0,S.jsx)("span",{children:n(0)}),(0,S.jsx)("span",{children:n(.5)}),(0,S.jsx)("span",{children:n(1)})]}),(0,S.jsx)("footer",{children:d})]})})}var b=G(ie()),ry=[{label:"\u8DDF\u968F",value:"follow"},{label:"\u7B2C\u4E09\u4EBA\u79F0",value:"chase"},{label:"\u5168\u666F",value:"fixed"}],sy=[["TURN_L","\u5DE6\u8F6C","A"],["FWD","\u524D\u8FDB","W"],["TURN_R","\u53F3\u8F6C","D"],["UP","\u4E0A\u6D6E","R","\u7A7A\u683C"],["BWD","\u540E\u9000","S"],["DOWN","\u4E0B\u6F5C","F","Shift"]];function dy({s:e,logs:t}){let a=[[e.auv?"\u524D\u8FDB / \u505C\u6868":"\u524D\u8FDB / \u540E\u9000","W","S"],["\u5DE6\u8F6C / \u53F3\u8F6C","A","D"],["\u4E0A\u6D6E / \u4E0B\u6F5C","R","F"],["\u505C\u6B62","esc"],["\u56DE\u8D77\u70B9","home"]];return(0,b.jsxs)("aside",{"data-float":!0,"aria-label":"\u5168\u5C40\u8BBE\u7F6E\u4E0E\u64CD\u4F5C\u8BF4\u660E",children:[(0,b.jsxs)("header",{children:[(0,b.jsx)(Ft,{name:"waves"}),(0,b.jsx)("h1",{children:"\u5C0F\u6D77\u9F99"}),(0,b.jsx)(vc,{children:"\u4EFF\u771F"})]}),(0,b.jsxs)("section",{children:[(0,b.jsx)("h2",{children:"\u822A\u884C\u5668"}),(0,b.jsx)(jm,{s:e})]}),(0,b.jsxs)("section",{children:[(0,b.jsx)("h2",{children:"\u76F8\u673A\u89C6\u89D2"}),(0,b.jsx)(Dm,{options:ry,fullWidth:!0,size:"sm","aria-label":"\u76F8\u673A\u89C6\u89D2",variant:"tray",value:e.camera,onChange:n=>te("camera",n)}),(0,b.jsx)("p",{children:e.camera==="chase"?"\u62D6\u52A8\u73AF\u7ED5\u8247\u8EAB\uFF0C\u6EDA\u8F6E\u7F29\u653E\u3002":"\u62D6\u52A8\u65CB\u8F6C\uFF0C\u6EDA\u8F6E\u7F29\u653E\uFF0C\u4E2D\u952E\u5E73\u79FB\u3002"}),(0,b.jsx)(ys,{id:"seabed",label:"\u6C34\u4E0B\u73AF\u5883",placement:"end",checked:e.seabed,onChange:n=>te("seabed",n.currentTarget.checked)})]}),(0,b.jsx)(Ul,{}),(0,b.jsxs)("section",{children:[(0,b.jsx)("h2",{children:"\u64CD\u4F5C\u5FEB\u6377\u952E"}),(0,b.jsx)("dl",{children:a.map(([n,...i])=>(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:n}),(0,b.jsx)("dd",{children:i.map(l=>(0,b.jsx)(Hl,{size:"md",keys:l},l))})]},n))})]}),(0,b.jsxs)("section",{className:"legend",children:[(0,b.jsx)("h2",{children:"\u753B\u9762\u8BF4\u660E"}),(0,b.jsxs)("div",{children:[(0,b.jsx)(Ft,{name:"arrow"}),"\u6A59\u8272\u7BAD\u5934\u8868\u793A\u63A8\u529B"]}),(0,b.jsxs)("div",{children:[(0,b.jsx)(Ft,{name:"arrow"}),"\u767D\u8272\u7BAD\u5934\u8868\u793A\u6C34\u6D41"]})]}),(0,b.jsx)("footer",{children:(0,b.jsxs)(tt,{variant:"secondary",onClick:t,children:[(0,b.jsx)(Ft,{name:"log"}),"\u6307\u4EE4\u65E5\u5FD7"]})})]})}function fy({s:e,compact:t}){let a=e.action.split("+"),n=["CRUISE","HOVER"].includes(e.action);function i(u,c){e.auv&&u==="BWD"?te("stop"):te("press",[c,u])}function l(u,c){c.button===0&&(c.currentTarget.setPointerCapture(c.pointerId),i(u,"ptr"+c.pointerId))}return(0,b.jsxs)(Cl,{children:[(0,b.jsx)(Dl,{icon:(0,b.jsx)(Ft,{name:"pilot"}),title:"\u822A\u884C\u63A7\u5236",action:(0,b.jsx)(ys,{label:e.auv?"\u5DE1\u822A":"\u60AC\u505C",placement:"end",id:"auto",checked:n,disabled:e.review,onChange:u=>te("auto",u.currentTarget.checked)})}),(0,b.jsxs)(Ol,{children:[(0,b.jsx)("div",{className:"pad",children:sy.map(([u,c,o,d])=>{let m=e.auv&&u==="BWD",g=m?"\u505C\u6868":c;return(0,b.jsx)(Hm,{content:m?"\u505C\u6868\u6ED1\u884C":"\u6309\u4F4F"+g+"\uFF0C\u677E\u5F00\u505C\u6B62",shortcut:d?o+" / "+d:o,children:(0,b.jsxs)(tt,{size:t?"sm":"lg",id:u,variant:a.includes(u)?"primary":"secondary",disabled:e.review,onPointerDown:f=>l(u,f),onLostPointerCapture:f=>te("release","ptr"+f.pointerId),onKeyDown:f=>{f.key==="Enter"&&!f.repeat&&i(u,"enter")},onKeyUp:f=>{f.key==="Enter"&&te("release","enter")},onBlur:()=>te("release","enter"),children:[g," ",(0,b.jsx)(Hl,{keys:o})]})},u)})}),(0,b.jsxs)("div",{className:"pair actions",children:[(0,b.jsxs)(tt,{size:t?"sm":"md",variant:"destructive",id:"stop",disabled:e.review,onPointerDown:()=>te("stop"),onClick:u=>{u.detail||te("stop")},children:["\u505C\u6B62 ",(0,b.jsx)(Hl,{keys:"esc"})]}),(0,b.jsxs)(tt,{size:t?"sm":"md",variant:"ghost",id:"home",disabled:e.review,onClick:()=>te("home"),children:["\u56DE\u8D77\u70B9 ",(0,b.jsx)(Hl,{keys:"home"})]})]})]})]})}function py({s:e}){function t(a,n,i,l,u,c=1){return(0,b.jsxs)("div",{className:"field",children:[(0,b.jsx)("label",{htmlFor:a,children:n}),(0,b.jsx)(km,{size:"sm",id:a,"aria-label":n,locale:"zh-CN",min:l,max:u,unit:i,step:c,formatOptions:{minimumFractionDigits:c<1?2:0},disabled:e.review||a==="speed"&&e.action==="HOVER",value:e[a],onValueChange:o=>{o!==null&&te(a,o)}})]})}return(0,b.jsxs)(Cl,{children:[(0,b.jsx)(Dl,{title:"\u822A\u884C\u53C2\u6570",icon:(0,b.jsx)(Ft,{name:"tunings"})}),(0,b.jsxs)(Ol,{className:"settings",children:[t("speed",e.auv?"\u4E3B\u6868\u6CB9\u95E8":"\u6307\u4EE4\u901F\u5EA6","%",10,100),e.auv&&(0,b.jsxs)(b.Fragment,{children:[t("targetHeading","\u76EE\u6807\u822A\u5411","\xB0",0,359),t("depth","\u76EE\u6807\u6DF1\u5EA6","m",e.minDepth,e.maxDepth,.05)]}),t("flow","\u6C34\u6D41\u901F\u5EA6 \xB7 \u8247\u957F/s","",0,.5,.01),t("heading","\u6D41\u5411","\xB0",0,359)]})]})}function my({s:e}){return(0,b.jsxs)("svg",{id:"map",viewBox:"-9 -9 192 126",role:"img","aria-label":"\u4FEF\u89C6\u5C0F\u5730\u56FE\uFF0C\u53F3\u4E3A\u6B63 X\uFF0C\u4E0A\u4E3A\u6B63 Y",children:[(0,b.jsx)("defs",{children:(0,b.jsx)("pattern",{id:"mesh",width:"17.4",height:"18",patternUnits:"userSpaceOnUse",children:(0,b.jsx)("path",{d:"M17.4 0H0V18",fill:"none",stroke:"#dfe5ea"})})}),(0,b.jsx)("rect",{width:"174",height:"108",fill:"#f7f9fb"}),(0,b.jsx)("rect",{width:"174",height:"108",fill:"url(#mesh)",stroke:"#ced6dd"}),["-X","+X","-Y","+Y"].map((t,a)=>e.walls.includes(t)&&(0,b.jsx)("path",{d:["M0 0V108","M174 0V108","M0 108H174","M0 0H174"][a],stroke:"#e79013",strokeWidth:"3"},t)),(0,b.jsx)("circle",{cx:"87",cy:"54",r:"4",fill:"none",stroke:"#93a2b2",strokeWidth:"1.6"}),(0,b.jsx)("path",{id:"position",transform:"translate("+e.x*174+" "+e.y*108+") rotate("+e.yaw+")",d:"M11 0 -7 -7 -4 0 -7 7Z",fill:"#3384f7",stroke:"white",strokeWidth:"1.25"})]})}function Vm({s:e}){let t=e.status.\u822A\u884C\u8FB9\u754C;return(0,b.jsx)(vc,{tone:t==="\u2014"?"success":"warning",dot:!0,children:t==="\u2014"?"\u822A\u533A\u5185":t})}function gy({s:e,logs:t}){return(0,b.jsxs)(Cl,{children:[(0,b.jsx)(Dl,{icon:(0,b.jsx)(Ft,{name:"telemetry"}),title:e.review?"\u56DE\u653E\u72B6\u6001":"\u5B9E\u65F6\u72B6\u6001",action:(0,b.jsx)(Vm,{s:e})}),(0,b.jsx)(Ol,{children:(0,b.jsx)(Cm,{className:"readings","aria-label":"\u72B6\u6001\u8BFB\u6570",children:(0,b.jsx)("dl",{children:Object.entries(e.status).filter(([a])=>!["\u822A\u884C\u8FB9\u754C","\u6E32\u67D3\u5E27\u7387"].includes(a)).map(([a,n])=>(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:a}),(0,b.jsx)("dd",{children:n})]},a))})})}),(0,b.jsx)(Ul,{}),(0,b.jsx)(fs,{children:(0,b.jsxs)("div",{className:"maprow",children:[(0,b.jsx)(my,{s:e}),(0,b.jsxs)("div",{className:"maptext",children:[(0,b.jsx)("span",{children:"+X \u2192\u3000+Y \u2191"}),(0,b.jsx)("span",{children:e.auv?"\u5BF9\u6C34 "+e.water.toFixed(2)+" m/s":"\u822A\u901F "+e.velocity.toFixed(2)+" \u8247\u957F/s"}),(0,b.jsx)(tt,{variant:"secondary",id:"log",onClick:t,children:"\u6307\u4EE4\u65E5\u5FD7"})]})]})}),(0,b.jsx)(Ul,{}),(0,b.jsxs)("div",{className:"stats-line",title:"\u6A59\u8272\u7BAD\u5934\u4E3A\u4EFF\u771F\u63A8\u529B",children:[e.triangles," \u4E2A\u4E09\u89D2\u9762",(0,b.jsx)("span",{children:e.status.\u6E32\u67D3\u5E27\u7387})]})]})}function Zm({s:e,quick:t=!1}){return(0,b.jsx)(tt,{id:t?"quick-record":"record",size:t?"sm":"md",variant:e.recording?"destructive":"primary",disabled:e.review,onClick:()=>te("record"),children:e.recording?"\u7ED3\u675F\u8BB0\u5F55":"\u5F00\u59CB\u8BB0\u5F55"})}function hy({s:e}){return(0,b.jsxs)(Cl,{className:"track",children:[(0,b.jsx)(Dl,{icon:(0,b.jsx)(Ft,{name:"voyage"}),title:"\u822A\u8FF9",action:(0,b.jsx)(vc,{live:e.recording||e.playing,tone:e.recording?"danger":e.review?"info":"neutral",children:e.recording?"\u8BB0\u5F55\u4E2D":e.review?e.playing?"\u56DE\u653E\u4E2D":"\u5DF2\u6682\u505C":e.dirty?"\u672A\u5BFC\u51FA":e.samples?e.samples+" \u4E2A\u91C7\u6837\u70B9":"\u672A\u8BB0\u5F55"})}),(0,b.jsx)(Gm,{s:e}),(0,b.jsxs)(Ol,{className:"transport",children:[(0,b.jsxs)("div",{className:"line",children:[(0,b.jsxs)("span",{children:[Rn(e.ms)," / ",Rn(e.end)]}),(0,b.jsx)("div",{className:"events",children:(0,b.jsx)(Om,{id:"events",size:"sm","aria-label":"\u822A\u8FF9\u4E8B\u4EF6",options:e.events,value:null,disabled:!e.events.length||e.recording,placeholder:e.events.length?"\u8DF3\u8F6C\u4E8B\u4EF6":"\u65E0\u4E8B\u4EF6",onChange:t=>te("seek",+t)})})]}),(0,b.jsxs)("div",{className:"playback",children:[(0,b.jsx)(Zm,{s:e}),(0,b.jsx)(tt,{id:"play",variant:"secondary",disabled:e.samples<2||e.recording,onClick:()=>te("play"),children:e.playing?"\u6682\u505C":"\u56DE\u653E"}),(0,b.jsx)(tt,{id:"live",variant:"secondary",disabled:!e.review,onClick:()=>te("live"),children:"\u8FD4\u56DE\u5B9E\u65F6"})]})]}),(0,b.jsx)(Ul,{}),(0,b.jsxs)(fs,{children:[(0,b.jsx)(tt,{id:"open",variant:"ghost",disabled:e.review||e.recording,onClick:()=>te("open"),children:"\u6253\u5F00 CSV"}),(0,b.jsx)(tt,{id:"export",variant:"ghost",disabled:!e.samples||e.recording,onClick:()=>te("export"),children:"\u5BFC\u51FA CSV"})]})]})}function vy({s:e,p:t,answer:a}){let[n,i]=(0,Hn.useState)(!1),[l,u]=(0,Hn.useState)({pilot:!0,tunings:!1,telemetry:!1}),[c,o]=(0,Hn.useState)(!1),[{narrow:d,compact:m},g]=(0,Hn.useState)({narrow:!0,compact:innerHeight<=775});function f(E){return{name:E,open:l[E]&&!(d&&c),change:r=>{d&&o(!1),u(s=>({...s,[E]:r}))}}}let p=()=>i(!0),y=(0,Hn.useRef)(null);t&&(y.current=t);let _=t??y.current;return e.error?(0,b.jsx)(yc,{open:!0,title:"\u65E0\u6CD5\u8F7D\u5165\u6A21\u578B",description:e.error,closeButton:!1,closeOnBackdrop:!1}):(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(dy,{s:e,logs:p}),(0,b.jsxs)("main",{children:[(0,b.jsx)(Bm,{onResize:g}),(0,b.jsx)(Xm,{s:e,logs:p}),(0,b.jsxs)("div",{className:"port",children:[(0,b.jsx)(Bl,{...f("tunings"),title:"\u822A\u884C\u53C2\u6570",summary:(0,b.jsxs)("span",{children:[e.speed,"%"]}),children:(0,b.jsx)(py,{s:e},String(e.auv))}),(0,b.jsx)(Bl,{...f("pilot"),title:"\u822A\u884C\u63A7\u5236",summary:(0,b.jsx)("span",{children:e.status.\u5F53\u524D\u52A8\u4F5C.split(" \xB7 ")[0]}),children:(0,b.jsx)(fy,{s:e,compact:m},String(e.auv))})]}),(0,b.jsx)("div",{className:"starboard",children:(0,b.jsx)(Bl,{...f("telemetry"),title:e.review?"\u56DE\u653E\u72B6\u6001":"\u5B9E\u65F6\u72B6\u6001",summary:(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)("span",{children:[e.velocity.toFixed(2)," \u8247\u957F/s"]}),(0,b.jsx)(Vm,{s:e})]}),children:(0,b.jsx)(gy,{s:e,logs:p})})}),(0,b.jsx)("div",{className:"keel",children:(0,b.jsx)(Bl,{name:"voyage",title:"\u822A\u8FF9",open:c,change:o,summary:(0,b.jsx)("span",{children:Rn(e.ms||e.end)}),quick:(0,b.jsx)(Zm,{s:e,quick:!0}),children:(0,b.jsx)(hy,{s:e})})})]}),(0,b.jsx)(yc,{open:n,onOpenChange:i,title:"\u6307\u4EE4\u65E5\u5FD7",description:"\u865A\u62DF\u56DE\u73AF \xB7 \u6700\u8FD1 600 \u6761\uFF0C\u6700\u65B0\u62A5\u6587\u5728\u524D",closeLabel:"\u5173\u95ED",children:(0,b.jsx)(Tm,{filename:"TX / RX",maxHeight:"48vh",wrap:!0,code:e.log.slice().reverse().join(`
`)||"\u64CD\u4F5C\u540E\u663E\u793A\u53D1\u9001\u62A5\u6587\u4E0E\u56DE\u6267"})}),(0,b.jsx)(yc,{open:!!t,title:_?.title,description:_?.text,closeLabel:"\u5173\u95ED",closeOnBackdrop:!1,onOpenChange:E=>{!E&&t&&a("cancel")},footer:(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(tt,{id:"cancel",variant:"secondary",onClick:()=>a("cancel"),children:_?.mode==="notice"?"\u77E5\u9053\u4E86":"\u53D6\u6D88"}),_?.mode==="save"&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(tt,{variant:"ghost",id:"discard",onClick:()=>a("discard"),children:"\u653E\u5F03\u4FDD\u5B58"}),(0,b.jsx)(tt,{id:"save",onClick:()=>a("save"),children:"\u5BFC\u51FA CSV"})]}),_?.mode==="overwrite"&&(0,b.jsx)(tt,{variant:"destructive",id:"overwrite",onClick:()=>a("overwrite"),children:"\u8986\u76D6"})]})})]})}document.addEventListener("focusin",e=>te("editing",!!e.target.closest("input,[role=slider],[role=radio],[role=option],[role=combobox]")));document.addEventListener("focusout",()=>te("editing",!1));var by=(0,Qm.createRoot)(document.getElementById("root")),Km,_s=null;function xs(){by.render((0,b.jsx)(vy,{s:Km,p:_s,answer:yy}))}function yy(e){_s=null,xs(),te("answer",e)}Um(e=>{Km=e,xs()},e=>{_s=e,xs()});})();
/*! For license information please see station.js.LEGAL.txt */
