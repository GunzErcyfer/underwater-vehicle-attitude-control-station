(()=>{var Zm=Object.create;var Ss=Object.defineProperty;var Vm=Object.getOwnPropertyDescriptor;var Km=Object.getOwnPropertyNames;var Jm=Object.getPrototypeOf,Wm=Object.prototype.hasOwnProperty;var ta=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var $m=(e,t,a,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Km(t))!Wm.call(e,i)&&i!==a&&Ss(e,i,{get:()=>t[i],enumerable:!(n=Vm(t,i))||n.enumerable});return e};var X=(e,t,a)=>(a=e!=null?Zm(Jm(e)):{},$m(t||!e||!e.__esModule?Ss(a,"default",{value:e,enumerable:!0}):a,e));var Hs=ta(Z=>{"use strict";var Ec=Symbol.for("react.transitional.element"),Fm=Symbol.for("react.portal"),Im=Symbol.for("react.fragment"),Pm=Symbol.for("react.strict_mode"),eg=Symbol.for("react.profiler"),tg=Symbol.for("react.consumer"),ag=Symbol.for("react.context"),ng=Symbol.for("react.forward_ref"),ig=Symbol.for("react.suspense"),lg=Symbol.for("react.memo"),Ms=Symbol.for("react.lazy"),ug=Symbol.for("react.activity"),Es=Symbol.iterator;function cg(e){return e===null||typeof e!="object"?null:(e=Es&&e[Es]||e["@@iterator"],typeof e=="function"?e:null)}var As={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ks=Object.assign,Cs={};function Rn(e,t,a){this.props=e,this.context=t,this.refs=Cs,this.updater=a||As}Rn.prototype.isReactComponent={};Rn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Rn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Ds(){}Ds.prototype=Rn.prototype;function Tc(e,t,a){this.props=e,this.context=t,this.refs=Cs,this.updater=a||As}var zc=Tc.prototype=new Ds;zc.constructor=Tc;ks(zc,Rn.prototype);zc.isPureReactComponent=!0;var Ts=Array.isArray;function Sc(){}var ye={H:null,A:null,T:null,S:null},Os=Object.prototype.hasOwnProperty;function Nc(e,t,a){var n=a.ref;return{$$typeof:Ec,type:e,key:t,ref:n!==void 0?n:null,props:a}}function og(e,t){return Nc(e.type,t,e.props)}function Mc(e){return typeof e=="object"&&e!==null&&e.$$typeof===Ec}function rg(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var zs=/\/+/g;function wc(e,t){return typeof e=="object"&&e!==null&&e.key!=null?rg(""+e.key):t.toString(36)}function sg(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Sc,Sc):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Hn(e,t,a,n,i){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var u=!1;if(e===null)u=!0;else switch(l){case"bigint":case"string":case"number":u=!0;break;case"object":switch(e.$$typeof){case Ec:case Fm:u=!0;break;case Ms:return u=e._init,Hn(u(e._payload),t,a,n,i)}}if(u)return i=i(e),u=n===""?"."+wc(e,0):n,Ts(i)?(a="",u!=null&&(a=u.replace(zs,"$&/")+"/"),Hn(i,t,a,"",function(r){return r})):i!=null&&(Mc(i)&&(i=og(i,a+(i.key==null||e&&e.key===i.key?"":(""+i.key).replace(zs,"$&/")+"/")+u)),t.push(i)),1;u=0;var c=n===""?".":n+":";if(Ts(e))for(var o=0;o<e.length;o++)n=e[o],l=c+wc(n,o),u+=Hn(n,t,a,l,i);else if(o=cg(e),typeof o=="function")for(e=o.call(e),o=0;!(n=e.next()).done;)n=n.value,l=c+wc(n,o++),u+=Hn(n,t,a,l,i);else if(l==="object"){if(typeof e.then=="function")return Hn(sg(e),t,a,n,i);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return u}function Ol(e,t,a){if(e==null)return e;var n=[],i=0;return Hn(e,n,"","",function(l){return t.call(a,l,i++)}),n}function dg(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a)},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Ns=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},fg={map:Ol,forEach:function(e,t,a){Ol(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return Ol(e,function(){t++}),t},toArray:function(e){return Ol(e,function(t){return t})||[]},only:function(e){if(!Mc(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Z.Activity=ug;Z.Children=fg;Z.Component=Rn;Z.Fragment=Im;Z.Profiler=eg;Z.PureComponent=Tc;Z.StrictMode=Pm;Z.Suspense=ig;Z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ye;Z.__COMPILER_RUNTIME={__proto__:null,c:function(e){return ye.H.useMemoCache(e)}};Z.cache=function(e){return function(){return e.apply(null,arguments)}};Z.cacheSignal=function(){return null};Z.cloneElement=function(e,t,a){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var n=ks({},e.props),i=e.key;if(t!=null)for(l in t.key!==void 0&&(i=""+t.key),t)!Os.call(t,l)||l==="key"||l==="__self"||l==="__source"||l==="ref"&&t.ref===void 0||(n[l]=t[l]);var l=arguments.length-2;if(l===1)n.children=a;else if(1<l){for(var u=Array(l),c=0;c<l;c++)u[c]=arguments[c+2];n.children=u}return Nc(e.type,i,n)};Z.createContext=function(e){return e={$$typeof:ag,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:tg,_context:e},e};Z.createElement=function(e,t,a){var n,i={},l=null;if(t!=null)for(n in t.key!==void 0&&(l=""+t.key),t)Os.call(t,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(i[n]=t[n]);var u=arguments.length-2;if(u===1)i.children=a;else if(1<u){for(var c=Array(u),o=0;o<u;o++)c[o]=arguments[o+2];i.children=c}if(e&&e.defaultProps)for(n in u=e.defaultProps,u)i[n]===void 0&&(i[n]=u[n]);return Nc(e,l,i)};Z.createRef=function(){return{current:null}};Z.forwardRef=function(e){return{$$typeof:ng,render:e}};Z.isValidElement=Mc;Z.lazy=function(e){return{$$typeof:Ms,_payload:{_status:-1,_result:e},_init:dg}};Z.memo=function(e,t){return{$$typeof:lg,type:e,compare:t===void 0?null:t}};Z.startTransition=function(e){var t=ye.T,a={};ye.T=a;try{var n=e(),i=ye.S;i!==null&&i(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(Sc,Ns)}catch(l){Ns(l)}finally{t!==null&&a.types!==null&&(t.types=a.types),ye.T=t}};Z.unstable_useCacheRefresh=function(){return ye.H.useCacheRefresh()};Z.use=function(e){return ye.H.use(e)};Z.useActionState=function(e,t,a){return ye.H.useActionState(e,t,a)};Z.useCallback=function(e,t){return ye.H.useCallback(e,t)};Z.useContext=function(e){return ye.H.useContext(e)};Z.useDebugValue=function(){};Z.useDeferredValue=function(e,t){return ye.H.useDeferredValue(e,t)};Z.useEffect=function(e,t){return ye.H.useEffect(e,t)};Z.useEffectEvent=function(e){return ye.H.useEffectEvent(e)};Z.useId=function(){return ye.H.useId()};Z.useImperativeHandle=function(e,t,a){return ye.H.useImperativeHandle(e,t,a)};Z.useInsertionEffect=function(e,t){return ye.H.useInsertionEffect(e,t)};Z.useLayoutEffect=function(e,t){return ye.H.useLayoutEffect(e,t)};Z.useMemo=function(e,t){return ye.H.useMemo(e,t)};Z.useOptimistic=function(e,t){return ye.H.useOptimistic(e,t)};Z.useReducer=function(e,t,a){return ye.H.useReducer(e,t,a)};Z.useRef=function(e){return ye.H.useRef(e)};Z.useState=function(e){return ye.H.useState(e)};Z.useSyncExternalStore=function(e,t,a){return ye.H.useSyncExternalStore(e,t,a)};Z.useTransition=function(){return ye.H.useTransition()};Z.version="19.2.4"});var at=ta((ry,Rs)=>{"use strict";Rs.exports=Hs()});var Zs=ta(Se=>{"use strict";function Dc(e,t){var a=e.length;e.push(t);e:for(;0<a;){var n=a-1>>>1,i=e[n];if(0<Hl(i,t))e[n]=t,e[a]=i,a=n;else break e}}function aa(e){return e.length===0?null:e[0]}function Ul(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var n=0,i=e.length,l=i>>>1;n<l;){var u=2*(n+1)-1,c=e[u],o=u+1,r=e[o];if(0>Hl(c,a))o<i&&0>Hl(r,c)?(e[n]=r,e[o]=a,n=o):(e[n]=c,e[u]=a,n=u);else if(o<i&&0>Hl(r,a))e[n]=r,e[o]=a,n=o;else break e}}return t}function Hl(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}Se.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Us=performance,Se.unstable_now=function(){return Us.now()}):(Ac=Date,Bs=Ac.now(),Se.unstable_now=function(){return Ac.now()-Bs});var Us,Ac,Bs,da=[],Oa=[],pg=1,Dt=null,nt=3,Oc=!1,Ni=!1,Mi=!1,Hc=!1,Ys=typeof setTimeout=="function"?setTimeout:null,js=typeof clearTimeout=="function"?clearTimeout:null,Ls=typeof setImmediate<"u"?setImmediate:null;function Rl(e){for(var t=aa(Oa);t!==null;){if(t.callback===null)Ul(Oa);else if(t.startTime<=e)Ul(Oa),t.sortIndex=t.expirationTime,Dc(da,t);else break;t=aa(Oa)}}function Rc(e){if(Mi=!1,Rl(e),!Ni)if(aa(da)!==null)Ni=!0,Bn||(Bn=!0,Un());else{var t=aa(Oa);t!==null&&Uc(Rc,t.startTime-e)}}var Bn=!1,Ai=-1,Xs=5,Gs=-1;function Qs(){return Hc?!0:!(Se.unstable_now()-Gs<Xs)}function kc(){if(Hc=!1,Bn){var e=Se.unstable_now();Gs=e;var t=!0;try{e:{Ni=!1,Mi&&(Mi=!1,js(Ai),Ai=-1),Oc=!0;var a=nt;try{t:{for(Rl(e),Dt=aa(da);Dt!==null&&!(Dt.expirationTime>e&&Qs());){var n=Dt.callback;if(typeof n=="function"){Dt.callback=null,nt=Dt.priorityLevel;var i=n(Dt.expirationTime<=e);if(e=Se.unstable_now(),typeof i=="function"){Dt.callback=i,Rl(e),t=!0;break t}Dt===aa(da)&&Ul(da),Rl(e)}else Ul(da);Dt=aa(da)}if(Dt!==null)t=!0;else{var l=aa(Oa);l!==null&&Uc(Rc,l.startTime-e),t=!1}}break e}finally{Dt=null,nt=a,Oc=!1}t=void 0}}finally{t?Un():Bn=!1}}}var Un;typeof Ls=="function"?Un=function(){Ls(kc)}:typeof MessageChannel<"u"?(Cc=new MessageChannel,qs=Cc.port2,Cc.port1.onmessage=kc,Un=function(){qs.postMessage(null)}):Un=function(){Ys(kc,0)};var Cc,qs;function Uc(e,t){Ai=Ys(function(){e(Se.unstable_now())},t)}Se.unstable_IdlePriority=5;Se.unstable_ImmediatePriority=1;Se.unstable_LowPriority=4;Se.unstable_NormalPriority=3;Se.unstable_Profiling=null;Se.unstable_UserBlockingPriority=2;Se.unstable_cancelCallback=function(e){e.callback=null};Se.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Xs=0<e?Math.floor(1e3/e):5};Se.unstable_getCurrentPriorityLevel=function(){return nt};Se.unstable_next=function(e){switch(nt){case 1:case 2:case 3:var t=3;break;default:t=nt}var a=nt;nt=t;try{return e()}finally{nt=a}};Se.unstable_requestPaint=function(){Hc=!0};Se.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=nt;nt=e;try{return t()}finally{nt=a}};Se.unstable_scheduleCallback=function(e,t,a){var n=Se.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,e){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=a+i,e={id:pg++,callback:t,priorityLevel:e,startTime:a,expirationTime:i,sortIndex:-1},a>n?(e.sortIndex=a,Dc(Oa,e),aa(da)===null&&e===aa(Oa)&&(Mi?(js(Ai),Ai=-1):Mi=!0,Uc(Rc,a-n))):(e.sortIndex=i,Dc(da,e),Ni||Oc||(Ni=!0,Bn||(Bn=!0,Un()))),e};Se.unstable_shouldYield=Qs;Se.unstable_wrapCallback=function(e){var t=nt;return function(){var a=nt;nt=t;try{return e.apply(this,arguments)}finally{nt=a}}}});var Ks=ta((dy,Vs)=>{"use strict";Vs.exports=Zs()});var Ws=ta(lt=>{"use strict";var mg=at();function Js(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ha(){}var it={d:{f:Ha,r:function(){throw Error(Js(522))},D:Ha,C:Ha,L:Ha,m:Ha,X:Ha,S:Ha,M:Ha},p:0,findDOMNode:null},gg=Symbol.for("react.portal");function hg(e,t,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:gg,key:n==null?null:""+n,children:e,containerInfo:t,implementation:a}}var ki=mg.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Bl(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}lt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=it;lt.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Js(299));return hg(e,t,null,a)};lt.flushSync=function(e){var t=ki.T,a=it.p;try{if(ki.T=null,it.p=2,e)return e()}finally{ki.T=t,it.p=a,it.d.f()}};lt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,it.d.C(e,t))};lt.prefetchDNS=function(e){typeof e=="string"&&it.d.D(e)};lt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var a=t.as,n=Bl(a,t.crossOrigin),i=typeof t.integrity=="string"?t.integrity:void 0,l=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;a==="style"?it.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:n,integrity:i,fetchPriority:l}):a==="script"&&it.d.X(e,{crossOrigin:n,integrity:i,fetchPriority:l,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};lt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var a=Bl(t.as,t.crossOrigin);it.d.M(e,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&it.d.M(e)};lt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var a=t.as,n=Bl(a,t.crossOrigin);it.d.L(e,a,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};lt.preloadModule=function(e,t){if(typeof e=="string")if(t){var a=Bl(t.as,t.crossOrigin);it.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else it.d.m(e)};lt.requestFormReset=function(e){it.d.r(e)};lt.unstable_batchedUpdates=function(e,t){return e(t)};lt.useFormState=function(e,t,a){return ki.H.useFormState(e,t,a)};lt.useFormStatus=function(){return ki.H.useHostTransitionStatus()};lt.version="19.2.4"});var Is=ta((py,Fs)=>{"use strict";function $s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($s)}catch(e){console.error(e)}}$s(),Fs.exports=Ws()});var dm=ta(oc=>{"use strict";var Xe=Ks(),Tf=at(),vg=Is();function y(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function zf(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function hl(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function Nf(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Mf(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ps(e){if(hl(e)!==e)throw Error(y(188))}function bg(e){var t=e.alternate;if(!t){if(t=hl(e),t===null)throw Error(y(188));return t!==e?null:e}for(var a=e,n=t;;){var i=a.return;if(i===null)break;var l=i.alternate;if(l===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===l.child){for(l=i.child;l;){if(l===a)return Ps(i),e;if(l===n)return Ps(i),t;l=l.sibling}throw Error(y(188))}if(a.return!==n.return)a=i,n=l;else{for(var u=!1,c=i.child;c;){if(c===a){u=!0,a=i,n=l;break}if(c===n){u=!0,n=i,a=l;break}c=c.sibling}if(!u){for(c=l.child;c;){if(c===a){u=!0,a=l,n=i;break}if(c===n){u=!0,n=l,a=i;break}c=c.sibling}if(!u)throw Error(y(189))}}if(a.alternate!==n)throw Error(y(190))}if(a.tag!==3)throw Error(y(188));return a.stateNode.current===a?e:t}function Af(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Af(e),t!==null)return t;e=e.sibling}return null}var we=Object.assign,yg=Symbol.for("react.element"),Ll=Symbol.for("react.transitional.element"),Li=Symbol.for("react.portal"),Gn=Symbol.for("react.fragment"),kf=Symbol.for("react.strict_mode"),vo=Symbol.for("react.profiler"),Cf=Symbol.for("react.consumer"),ya=Symbol.for("react.context"),fr=Symbol.for("react.forward_ref"),bo=Symbol.for("react.suspense"),yo=Symbol.for("react.suspense_list"),pr=Symbol.for("react.memo"),Ra=Symbol.for("react.lazy"),xo=Symbol.for("react.activity"),xg=Symbol.for("react.memo_cache_sentinel"),ed=Symbol.iterator;function Ci(e){return e===null||typeof e!="object"?null:(e=ed&&e[ed]||e["@@iterator"],typeof e=="function"?e:null)}var _g=Symbol.for("react.client.reference");function _o(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===_g?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Gn:return"Fragment";case vo:return"Profiler";case kf:return"StrictMode";case bo:return"Suspense";case yo:return"SuspenseList";case xo:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case Li:return"Portal";case ya:return e.displayName||"Context";case Cf:return(e._context.displayName||"Context")+".Consumer";case fr:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case pr:return t=e.displayName||null,t!==null?t:_o(e.type)||"Memo";case Ra:t=e._payload,e=e._init;try{return _o(e(t))}catch{}}return null}var qi=Array.isArray,Y=Tf.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,le=vg.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,vn={pending:!1,data:null,method:null,action:null},wo=[],Qn=-1;function ca(e){return{current:e}}function Ke(e){0>Qn||(e.current=wo[Qn],wo[Qn]=null,Qn--)}function ve(e,t){Qn++,wo[Qn]=e.current,e.current=t}var ua=ca(null),al=ca(null),Va=ca(null),vu=ca(null);function bu(e,t){switch(ve(Va,t),ve(al,e),ve(ua,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?of(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=of(t),e=Fp(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ke(ua),ve(ua,e)}function oi(){Ke(ua),Ke(al),Ke(Va)}function So(e){e.memoizedState!==null&&ve(vu,e);var t=ua.current,a=Fp(t,e.type);t!==a&&(ve(al,e),ve(ua,a))}function yu(e){al.current===e&&(Ke(ua),Ke(al)),vu.current===e&&(Ke(vu),pl._currentValue=vn)}var Bc,td;function pn(e){if(Bc===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Bc=t&&t[1]||"",td=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Bc+e+td}var Lc=!1;function qc(e,t){if(!e||Lc)return"";Lc=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(f){var m=f}Reflect.construct(e,[],h)}else{try{h.call()}catch(f){m=f}e.call(h.prototype)}}else{try{throw Error()}catch(f){m=f}(h=e())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(f){if(f&&m&&typeof f.stack=="string")return[f.stack,m.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=n.DetermineComponentFrameRoot(),u=l[0],c=l[1];if(u&&c){var o=u.split(`
`),r=c.split(`
`);for(i=n=0;n<o.length&&!o[n].includes("DetermineComponentFrameRoot");)n++;for(;i<r.length&&!r[i].includes("DetermineComponentFrameRoot");)i++;if(n===o.length||i===r.length)for(n=o.length-1,i=r.length-1;1<=n&&0<=i&&o[n]!==r[i];)i--;for(;1<=n&&0<=i;n--,i--)if(o[n]!==r[i]){if(n!==1||i!==1)do if(n--,i--,0>i||o[n]!==r[i]){var p=`
`+o[n].replace(" at new "," at ");return e.displayName&&p.includes("<anonymous>")&&(p=p.replace("<anonymous>",e.displayName)),p}while(1<=n&&0<=i);break}}}finally{Lc=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?pn(a):""}function wg(e,t){switch(e.tag){case 26:case 27:case 5:return pn(e.type);case 16:return pn("Lazy");case 13:return e.child!==t&&t!==null?pn("Suspense Fallback"):pn("Suspense");case 19:return pn("SuspenseList");case 0:case 15:return qc(e.type,!1);case 11:return qc(e.type.render,!1);case 1:return qc(e.type,!0);case 31:return pn("Activity");default:return""}}function ad(e){try{var t="",a=null;do t+=wg(e,a),a=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Eo=Object.prototype.hasOwnProperty,mr=Xe.unstable_scheduleCallback,Yc=Xe.unstable_cancelCallback,Sg=Xe.unstable_shouldYield,Eg=Xe.unstable_requestPaint,Et=Xe.unstable_now,Tg=Xe.unstable_getCurrentPriorityLevel,Df=Xe.unstable_ImmediatePriority,Of=Xe.unstable_UserBlockingPriority,xu=Xe.unstable_NormalPriority,zg=Xe.unstable_LowPriority,Hf=Xe.unstable_IdlePriority,Ng=Xe.log,Mg=Xe.unstable_setDisableYieldValue,vl=null,Tt=null;function ja(e){if(typeof Ng=="function"&&Mg(e),Tt&&typeof Tt.setStrictMode=="function")try{Tt.setStrictMode(vl,e)}catch{}}var zt=Math.clz32?Math.clz32:Cg,Ag=Math.log,kg=Math.LN2;function Cg(e){return e>>>=0,e===0?32:31-(Ag(e)/kg|0)|0}var ql=256,Yl=262144,jl=4194304;function mn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Vu(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var i=0,l=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var c=n&134217727;return c!==0?(n=c&~l,n!==0?i=mn(n):(u&=c,u!==0?i=mn(u):a||(a=c&~e,a!==0&&(i=mn(a))))):(c=n&~l,c!==0?i=mn(c):u!==0?i=mn(u):a||(a=n&~e,a!==0&&(i=mn(a)))),i===0?0:t!==0&&t!==i&&(t&l)===0&&(l=i&-i,a=t&-t,l>=a||l===32&&(a&4194048)!==0)?t:i}function bl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Dg(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Rf(){var e=jl;return jl<<=1,(jl&62914560)===0&&(jl=4194304),e}function jc(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function yl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Og(e,t,a,n,i,l){var u=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var c=e.entanglements,o=e.expirationTimes,r=e.hiddenUpdates;for(a=u&~a;0<a;){var p=31-zt(a),h=1<<p;c[p]=0,o[p]=-1;var m=r[p];if(m!==null)for(r[p]=null,p=0;p<m.length;p++){var f=m[p];f!==null&&(f.lane&=-536870913)}a&=~h}n!==0&&Uf(e,n,0),l!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=l&~(u&~t))}function Uf(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-zt(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&261930}function Bf(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-zt(a),i=1<<n;i&t|e[n]&t&&(e[n]|=t),a&=~i}}function Lf(e,t){var a=t&-t;return a=(a&42)!==0?1:gr(a),(a&(e.suspendedLanes|t))!==0?0:a}function gr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function hr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function qf(){var e=le.p;return e!==0?e:(e=window.event,e===void 0?32:om(e.type))}function nd(e,t){var a=le.p;try{return le.p=e,t()}finally{le.p=a}}var un=Math.random().toString(36).slice(2),$e="__reactFiber$"+un,gt="__reactProps$"+un,yi="__reactContainer$"+un,To="__reactEvents$"+un,Hg="__reactListeners$"+un,Rg="__reactHandles$"+un,id="__reactResources$"+un,xl="__reactMarker$"+un;function vr(e){delete e[$e],delete e[gt],delete e[To],delete e[Hg],delete e[Rg]}function Zn(e){var t=e[$e];if(t)return t;for(var a=e.parentNode;a;){if(t=a[yi]||a[$e]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=pf(e);e!==null;){if(a=e[$e])return a;e=pf(e)}return t}e=a,a=e.parentNode}return null}function xi(e){if(e=e[$e]||e[yi]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Yi(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(y(33))}function ti(e){var t=e[id];return t||(t=e[id]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Ve(e){e[xl]=!0}var Yf=new Set,jf={};function Nn(e,t){ri(e,t),ri(e+"Capture",t)}function ri(e,t){for(jf[e]=t,e=0;e<t.length;e++)Yf.add(t[e])}var Ug=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ld={},ud={};function Bg(e){return Eo.call(ud,e)?!0:Eo.call(ld,e)?!1:Ug.test(e)?ud[e]=!0:(ld[e]=!0,!1)}function au(e,t,a){if(Bg(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function Xl(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function fa(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+n)}}function Ht(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Xf(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Lg(e,t,a){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(u){a=""+u,l.call(this,u)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(u){a=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function zo(e){if(!e._valueTracker){var t=Xf(e)?"checked":"value";e._valueTracker=Lg(e,t,""+e[t])}}function Gf(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=Xf(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function _u(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var qg=/[\n"\\]/g;function Bt(e){return e.replace(qg,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function No(e,t,a,n,i,l,u,c){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Ht(t)):e.value!==""+Ht(t)&&(e.value=""+Ht(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?Mo(e,u,Ht(t)):a!=null?Mo(e,u,Ht(a)):n!=null&&e.removeAttribute("value"),i==null&&l!=null&&(e.defaultChecked=!!l),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+Ht(c):e.removeAttribute("name")}function Qf(e,t,a,n,i,l,u,c){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),t!=null||a!=null){if(!(l!=="submit"&&l!=="reset"||t!=null)){zo(e);return}a=a!=null?""+Ht(a):"",t=t!=null?""+Ht(t):a,c||t===e.value||(e.value=t),e.defaultValue=t}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=c?e.checked:!!n,e.defaultChecked=!!n,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),zo(e)}function Mo(e,t,a){t==="number"&&_u(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function ai(e,t,a,n){if(e=e.options,t){t={};for(var i=0;i<a.length;i++)t["$"+a[i]]=!0;for(a=0;a<e.length;a++)i=t.hasOwnProperty("$"+e[a].value),e[a].selected!==i&&(e[a].selected=i),i&&n&&(e[a].defaultSelected=!0)}else{for(a=""+Ht(a),t=null,i=0;i<e.length;i++){if(e[i].value===a){e[i].selected=!0,n&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Zf(e,t,a){if(t!=null&&(t=""+Ht(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+Ht(a):""}function Vf(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(y(92));if(qi(n)){if(1<n.length)throw Error(y(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=Ht(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n),zo(e)}function si(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Yg=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function cd(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||Yg.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Kf(e,t,a){if(t!=null&&typeof t!="object")throw Error(y(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var i in t)n=t[i],t.hasOwnProperty(i)&&a[i]!==n&&cd(e,i,n)}else for(var l in t)t.hasOwnProperty(l)&&cd(e,l,t[l])}function br(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var jg=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Xg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function nu(e){return Xg.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function xa(){}var Ao=null;function yr(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Vn=null,ni=null;function od(e){var t=xi(e);if(t&&(e=t.stateNode)){var a=e[gt]||null;e:switch(e=t.stateNode,t.type){case"input":if(No(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Bt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var i=n[gt]||null;if(!i)throw Error(y(90));No(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&Gf(n)}break e;case"textarea":Zf(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&ai(e,!!a.multiple,t,!1)}}}var Xc=!1;function Jf(e,t,a){if(Xc)return e(t,a);Xc=!0;try{var n=e(t);return n}finally{if(Xc=!1,(Vn!==null||ni!==null)&&(ic(),Vn&&(t=Vn,e=ni,ni=Vn=null,od(t),e)))for(t=0;t<e.length;t++)od(e[t])}}function nl(e,t){var a=e.stateNode;if(a===null)return null;var n=a[gt]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(y(231,t,typeof a));return a}var Ta=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ko=!1;if(Ta)try{Ln={},Object.defineProperty(Ln,"passive",{get:function(){ko=!0}}),window.addEventListener("test",Ln,Ln),window.removeEventListener("test",Ln,Ln)}catch{ko=!1}var Ln,Xa=null,xr=null,iu=null;function Wf(){if(iu)return iu;var e,t=xr,a=t.length,n,i="value"in Xa?Xa.value:Xa.textContent,l=i.length;for(e=0;e<a&&t[e]===i[e];e++);var u=a-e;for(n=1;n<=u&&t[a-n]===i[l-n];n++);return iu=i.slice(e,1<n?1-n:void 0)}function lu(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Gl(){return!0}function rd(){return!1}function ht(e){function t(a,n,i,l,u){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=l,this.target=u,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(a=e[c],this[c]=a?a(l):l[c]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Gl:rd,this.isPropagationStopped=rd,this}return we(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Gl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Gl)},persist:function(){},isPersistent:Gl}),t}var Mn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ku=ht(Mn),_l=we({},Mn,{view:0,detail:0}),Gg=ht(_l),Gc,Qc,Di,Ju=we({},_l,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_r,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Di&&(Di&&e.type==="mousemove"?(Gc=e.screenX-Di.screenX,Qc=e.screenY-Di.screenY):Qc=Gc=0,Di=e),Gc)},movementY:function(e){return"movementY"in e?e.movementY:Qc}}),sd=ht(Ju),Qg=we({},Ju,{dataTransfer:0}),Zg=ht(Qg),Vg=we({},_l,{relatedTarget:0}),Zc=ht(Vg),Kg=we({},Mn,{animationName:0,elapsedTime:0,pseudoElement:0}),Jg=ht(Kg),Wg=we({},Mn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),$g=ht(Wg),Fg=we({},Mn,{data:0}),dd=ht(Fg),Ig={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Pg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},eh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function th(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=eh[e])?!!t[e]:!1}function _r(){return th}var ah=we({},_l,{key:function(e){if(e.key){var t=Ig[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=lu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Pg[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_r,charCode:function(e){return e.type==="keypress"?lu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?lu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),nh=ht(ah),ih=we({},Ju,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),fd=ht(ih),lh=we({},_l,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_r}),uh=ht(lh),ch=we({},Mn,{propertyName:0,elapsedTime:0,pseudoElement:0}),oh=ht(ch),rh=we({},Ju,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),sh=ht(rh),dh=we({},Mn,{newState:0,oldState:0}),fh=ht(dh),ph=[9,13,27,32],wr=Ta&&"CompositionEvent"in window,Gi=null;Ta&&"documentMode"in document&&(Gi=document.documentMode);var mh=Ta&&"TextEvent"in window&&!Gi,$f=Ta&&(!wr||Gi&&8<Gi&&11>=Gi),pd=" ",md=!1;function Ff(e,t){switch(e){case"keyup":return ph.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function If(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Kn=!1;function gh(e,t){switch(e){case"compositionend":return If(t);case"keypress":return t.which!==32?null:(md=!0,pd);case"textInput":return e=t.data,e===pd&&md?null:e;default:return null}}function hh(e,t){if(Kn)return e==="compositionend"||!wr&&Ff(e,t)?(e=Wf(),iu=xr=Xa=null,Kn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return $f&&t.locale!=="ko"?null:t.data;default:return null}}var vh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function gd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!vh[e.type]:t==="textarea"}function Pf(e,t,a,n){Vn?ni?ni.push(n):ni=[n]:Vn=n,t=qu(t,"onChange"),0<t.length&&(a=new Ku("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var Qi=null,il=null;function bh(e){Jp(e,0)}function Wu(e){var t=Yi(e);if(Gf(t))return e}function hd(e,t){if(e==="change")return t}var e0=!1;Ta&&(Ta?(Zl="oninput"in document,Zl||(Vc=document.createElement("div"),Vc.setAttribute("oninput","return;"),Zl=typeof Vc.oninput=="function"),Ql=Zl):Ql=!1,e0=Ql&&(!document.documentMode||9<document.documentMode));var Ql,Zl,Vc;function vd(){Qi&&(Qi.detachEvent("onpropertychange",t0),il=Qi=null)}function t0(e){if(e.propertyName==="value"&&Wu(il)){var t=[];Pf(t,il,e,yr(e)),Jf(bh,t)}}function yh(e,t,a){e==="focusin"?(vd(),Qi=t,il=a,Qi.attachEvent("onpropertychange",t0)):e==="focusout"&&vd()}function xh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Wu(il)}function _h(e,t){if(e==="click")return Wu(t)}function wh(e,t){if(e==="input"||e==="change")return Wu(t)}function Sh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Mt=typeof Object.is=="function"?Object.is:Sh;function ll(e,t){if(Mt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!Eo.call(t,i)||!Mt(e[i],t[i]))return!1}return!0}function bd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function yd(e,t){var a=bd(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=bd(a)}}function a0(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?a0(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function n0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=_u(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=_u(e.document)}return t}function Sr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Eh=Ta&&"documentMode"in document&&11>=document.documentMode,Jn=null,Co=null,Zi=null,Do=!1;function xd(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Do||Jn==null||Jn!==_u(n)||(n=Jn,"selectionStart"in n&&Sr(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Zi&&ll(Zi,n)||(Zi=n,n=qu(Co,"onSelect"),0<n.length&&(t=new Ku("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=Jn)))}function fn(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Wn={animationend:fn("Animation","AnimationEnd"),animationiteration:fn("Animation","AnimationIteration"),animationstart:fn("Animation","AnimationStart"),transitionrun:fn("Transition","TransitionRun"),transitionstart:fn("Transition","TransitionStart"),transitioncancel:fn("Transition","TransitionCancel"),transitionend:fn("Transition","TransitionEnd")},Kc={},i0={};Ta&&(i0=document.createElement("div").style,"AnimationEvent"in window||(delete Wn.animationend.animation,delete Wn.animationiteration.animation,delete Wn.animationstart.animation),"TransitionEvent"in window||delete Wn.transitionend.transition);function An(e){if(Kc[e])return Kc[e];if(!Wn[e])return e;var t=Wn[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in i0)return Kc[e]=t[a];return e}var l0=An("animationend"),u0=An("animationiteration"),c0=An("animationstart"),Th=An("transitionrun"),zh=An("transitionstart"),Nh=An("transitioncancel"),o0=An("transitionend"),r0=new Map,Oo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Oo.push("scrollEnd");function Ft(e,t){r0.set(e,t),Nn(t,[e])}var wu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ot=[],$n=0,Er=0;function $u(){for(var e=$n,t=Er=$n=0;t<e;){var a=Ot[t];Ot[t++]=null;var n=Ot[t];Ot[t++]=null;var i=Ot[t];Ot[t++]=null;var l=Ot[t];if(Ot[t++]=null,n!==null&&i!==null){var u=n.pending;u===null?i.next=i:(i.next=u.next,u.next=i),n.pending=i}l!==0&&s0(a,i,l)}}function Fu(e,t,a,n){Ot[$n++]=e,Ot[$n++]=t,Ot[$n++]=a,Ot[$n++]=n,Er|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function Tr(e,t,a,n){return Fu(e,t,a,n),Su(e)}function kn(e,t){return Fu(e,null,null,t),Su(e)}function s0(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var i=!1,l=e.return;l!==null;)l.childLanes|=a,n=l.alternate,n!==null&&(n.childLanes|=a),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(i=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,i&&t!==null&&(i=31-zt(a),e=l.hiddenUpdates,n=e[i],n===null?e[i]=[t]:n.push(t),t.lane=a|536870912),l):null}function Su(e){if(50<el)throw el=0,er=null,Error(y(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Fn={};function Mh(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wt(e,t,a,n){return new Mh(e,t,a,n)}function zr(e){return e=e.prototype,!(!e||!e.isReactComponent)}function wa(e,t){var a=e.alternate;return a===null?(a=wt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function d0(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function uu(e,t,a,n,i,l){var u=0;if(n=e,typeof e=="function")zr(e)&&(u=1);else if(typeof e=="string")u=Cv(e,a,ua.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case xo:return e=wt(31,a,t,i),e.elementType=xo,e.lanes=l,e;case Gn:return bn(a.children,i,l,t);case kf:u=8,i|=24;break;case vo:return e=wt(12,a,t,i|2),e.elementType=vo,e.lanes=l,e;case bo:return e=wt(13,a,t,i),e.elementType=bo,e.lanes=l,e;case yo:return e=wt(19,a,t,i),e.elementType=yo,e.lanes=l,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ya:u=10;break e;case Cf:u=9;break e;case fr:u=11;break e;case pr:u=14;break e;case Ra:u=16,n=null;break e}u=29,a=Error(y(130,e===null?"null":typeof e,"")),n=null}return t=wt(u,a,t,i),t.elementType=e,t.type=n,t.lanes=l,t}function bn(e,t,a,n){return e=wt(7,e,n,t),e.lanes=a,e}function Jc(e,t,a){return e=wt(6,e,null,t),e.lanes=a,e}function f0(e){var t=wt(18,null,null,0);return t.stateNode=e,t}function Wc(e,t,a){return t=wt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var _d=new WeakMap;function Lt(e,t){if(typeof e=="object"&&e!==null){var a=_d.get(e);return a!==void 0?a:(t={value:e,source:t,stack:ad(t)},_d.set(e,t),t)}return{value:e,source:t,stack:ad(t)}}var In=[],Pn=0,Eu=null,ul=0,Rt=[],Ut=0,tn=null,na=1,ia="";function va(e,t){In[Pn++]=ul,In[Pn++]=Eu,Eu=e,ul=t}function p0(e,t,a){Rt[Ut++]=na,Rt[Ut++]=ia,Rt[Ut++]=tn,tn=e;var n=na;e=ia;var i=32-zt(n)-1;n&=~(1<<i),a+=1;var l=32-zt(t)+i;if(30<l){var u=i-i%5;l=(n&(1<<u)-1).toString(32),n>>=u,i-=u,na=1<<32-zt(t)+i|a<<i|n,ia=l+e}else na=1<<l|a<<i|n,ia=e}function Nr(e){e.return!==null&&(va(e,1),p0(e,1,0))}function Mr(e){for(;e===Eu;)Eu=In[--Pn],In[Pn]=null,ul=In[--Pn],In[Pn]=null;for(;e===tn;)tn=Rt[--Ut],Rt[Ut]=null,ia=Rt[--Ut],Rt[Ut]=null,na=Rt[--Ut],Rt[Ut]=null}function m0(e,t){Rt[Ut++]=na,Rt[Ut++]=ia,Rt[Ut++]=tn,na=t.id,ia=t.overflow,tn=e}var Fe=null,_e=null,P=!1,Ka=null,Yt=!1,Ho=Error(y(519));function an(e){var t=Error(y(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw cl(Lt(t,e)),Ho}function wd(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[$e]=e,t[gt]=n,a){case"dialog":W("cancel",t),W("close",t);break;case"iframe":case"object":case"embed":W("load",t);break;case"video":case"audio":for(a=0;a<dl.length;a++)W(dl[a],t);break;case"source":W("error",t);break;case"img":case"image":case"link":W("error",t),W("load",t);break;case"details":W("toggle",t);break;case"input":W("invalid",t),Qf(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":W("invalid",t);break;case"textarea":W("invalid",t),Vf(t,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||$p(t.textContent,a)?(n.popover!=null&&(W("beforetoggle",t),W("toggle",t)),n.onScroll!=null&&W("scroll",t),n.onScrollEnd!=null&&W("scrollend",t),n.onClick!=null&&(t.onclick=xa),t=!0):t=!1,t||an(e,!0)}function Sd(e){for(Fe=e.return;Fe;)switch(Fe.tag){case 5:case 31:case 13:Yt=!1;return;case 27:case 3:Yt=!0;return;default:Fe=Fe.return}}function qn(e){if(e!==Fe)return!1;if(!P)return Sd(e),P=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||lr(e.type,e.memoizedProps)),a=!a),a&&_e&&an(e),Sd(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(y(317));_e=ff(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(y(317));_e=ff(e)}else t===27?(t=_e,cn(e.type)?(e=rr,rr=null,_e=e):_e=t):_e=Fe?Xt(e.stateNode.nextSibling):null;return!0}function wn(){_e=Fe=null,P=!1}function $c(){var e=Ka;return e!==null&&(pt===null?pt=e:pt.push.apply(pt,e),Ka=null),e}function cl(e){Ka===null?Ka=[e]:Ka.push(e)}var Ro=ca(null),Cn=null,_a=null;function Ba(e,t,a){ve(Ro,t._currentValue),t._currentValue=a}function Sa(e){e._currentValue=Ro.current,Ke(Ro)}function Uo(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function Bo(e,t,a,n){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var l=i.dependencies;if(l!==null){var u=i.child;l=l.firstContext;e:for(;l!==null;){var c=l;l=i;for(var o=0;o<t.length;o++)if(c.context===t[o]){l.lanes|=a,c=l.alternate,c!==null&&(c.lanes|=a),Uo(l.return,a,e),n||(u=null);break e}l=c.next}}else if(i.tag===18){if(u=i.return,u===null)throw Error(y(341));u.lanes|=a,l=u.alternate,l!==null&&(l.lanes|=a),Uo(u,a,e),u=null}else u=i.child;if(u!==null)u.return=i;else for(u=i;u!==null;){if(u===e){u=null;break}if(i=u.sibling,i!==null){i.return=u.return,u=i;break}u=u.return}i=u}}function _i(e,t,a,n){e=null;for(var i=t,l=!1;i!==null;){if(!l){if((i.flags&524288)!==0)l=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var u=i.alternate;if(u===null)throw Error(y(387));if(u=u.memoizedProps,u!==null){var c=i.type;Mt(i.pendingProps.value,u.value)||(e!==null?e.push(c):e=[c])}}else if(i===vu.current){if(u=i.alternate,u===null)throw Error(y(387));u.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(pl):e=[pl])}i=i.return}e!==null&&Bo(t,e,a,n),t.flags|=262144}function Tu(e){for(e=e.firstContext;e!==null;){if(!Mt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Sn(e){Cn=e,_a=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ie(e){return g0(Cn,e)}function Vl(e,t){return Cn===null&&Sn(e),g0(e,t)}function g0(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},_a===null){if(e===null)throw Error(y(308));_a=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else _a=_a.next=t;return a}var Ah=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},kh=Xe.unstable_scheduleCallback,Ch=Xe.unstable_NormalPriority,Be={$$typeof:ya,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ar(){return{controller:new Ah,data:new Map,refCount:0}}function wl(e){e.refCount--,e.refCount===0&&kh(Ch,function(){e.controller.abort()})}var Vi=null,Lo=0,di=0,ii=null;function Dh(e,t){if(Vi===null){var a=Vi=[];Lo=0,di=es(),ii={status:"pending",value:void 0,then:function(n){a.push(n)}}}return Lo++,t.then(Ed,Ed),t}function Ed(){if(--Lo===0&&Vi!==null){ii!==null&&(ii.status="fulfilled");var e=Vi;Vi=null,di=0,ii=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Oh(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var i=0;i<a.length;i++)(0,a[i])(t)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var Td=Y.S;Y.S=function(e,t){Ap=Et(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Dh(e,t),Td!==null&&Td(e,t)};var yn=ca(null);function kr(){var e=yn.current;return e!==null?e:ge.pooledCache}function cu(e,t){t===null?ve(yn,yn.current):ve(yn,t.pool)}function h0(){var e=kr();return e===null?null:{parent:Be._currentValue,pool:e}}var wi=Error(y(460)),Cr=Error(y(474)),Iu=Error(y(542)),zu={then:function(){}};function zd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function v0(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(xa,xa),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Md(e),e;default:if(typeof t.status=="string")t.then(xa,xa);else{if(e=ge,e!==null&&100<e.shellSuspendCounter)throw Error(y(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=n}},function(n){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Md(e),e}throw xn=t,wi}}function gn(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(xn=a,wi):a}}var xn=null;function Nd(){if(xn===null)throw Error(y(459));var e=xn;return xn=null,e}function Md(e){if(e===wi||e===Iu)throw Error(y(483))}var li=null,ol=0;function Kl(e){var t=ol;return ol+=1,li===null&&(li=[]),v0(li,e,t)}function Oi(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Jl(e,t){throw t.$$typeof===yg?Error(y(525)):(e=Object.prototype.toString.call(t),Error(y(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function b0(e){function t(d,s){if(e){var g=d.deletions;g===null?(d.deletions=[s],d.flags|=16):g.push(s)}}function a(d,s){if(!e)return null;for(;s!==null;)t(d,s),s=s.sibling;return null}function n(d){for(var s=new Map;d!==null;)d.key!==null?s.set(d.key,d):s.set(d.index,d),d=d.sibling;return s}function i(d,s){return d=wa(d,s),d.index=0,d.sibling=null,d}function l(d,s,g){return d.index=g,e?(g=d.alternate,g!==null?(g=g.index,g<s?(d.flags|=67108866,s):g):(d.flags|=67108866,s)):(d.flags|=1048576,s)}function u(d){return e&&d.alternate===null&&(d.flags|=67108866),d}function c(d,s,g,v){return s===null||s.tag!==6?(s=Jc(g,d.mode,v),s.return=d,s):(s=i(s,g),s.return=d,s)}function o(d,s,g,v){var b=g.type;return b===Gn?p(d,s,g.props.children,v,g.key):s!==null&&(s.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===Ra&&gn(b)===s.type)?(s=i(s,g.props),Oi(s,g),s.return=d,s):(s=uu(g.type,g.key,g.props,null,d.mode,v),Oi(s,g),s.return=d,s)}function r(d,s,g,v){return s===null||s.tag!==4||s.stateNode.containerInfo!==g.containerInfo||s.stateNode.implementation!==g.implementation?(s=Wc(g,d.mode,v),s.return=d,s):(s=i(s,g.children||[]),s.return=d,s)}function p(d,s,g,v,b){return s===null||s.tag!==7?(s=bn(g,d.mode,v,b),s.return=d,s):(s=i(s,g),s.return=d,s)}function h(d,s,g){if(typeof s=="string"&&s!==""||typeof s=="number"||typeof s=="bigint")return s=Jc(""+s,d.mode,g),s.return=d,s;if(typeof s=="object"&&s!==null){switch(s.$$typeof){case Ll:return g=uu(s.type,s.key,s.props,null,d.mode,g),Oi(g,s),g.return=d,g;case Li:return s=Wc(s,d.mode,g),s.return=d,s;case Ra:return s=gn(s),h(d,s,g)}if(qi(s)||Ci(s))return s=bn(s,d.mode,g,null),s.return=d,s;if(typeof s.then=="function")return h(d,Kl(s),g);if(s.$$typeof===ya)return h(d,Vl(d,s),g);Jl(d,s)}return null}function m(d,s,g,v){var b=s!==null?s.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return b!==null?null:c(d,s,""+g,v);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ll:return g.key===b?o(d,s,g,v):null;case Li:return g.key===b?r(d,s,g,v):null;case Ra:return g=gn(g),m(d,s,g,v)}if(qi(g)||Ci(g))return b!==null?null:p(d,s,g,v,null);if(typeof g.then=="function")return m(d,s,Kl(g),v);if(g.$$typeof===ya)return m(d,s,Vl(d,g),v);Jl(d,g)}return null}function f(d,s,g,v,b){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return d=d.get(g)||null,c(s,d,""+v,b);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Ll:return d=d.get(v.key===null?g:v.key)||null,o(s,d,v,b);case Li:return d=d.get(v.key===null?g:v.key)||null,r(s,d,v,b);case Ra:return v=gn(v),f(d,s,g,v,b)}if(qi(v)||Ci(v))return d=d.get(g)||null,p(s,d,v,b,null);if(typeof v.then=="function")return f(d,s,g,Kl(v),b);if(v.$$typeof===ya)return f(d,s,g,Vl(s,v),b);Jl(s,v)}return null}function x(d,s,g,v){for(var b=null,k=null,E=s,R=s=0,A=null;E!==null&&R<g.length;R++){E.index>R?(A=E,E=null):A=E.sibling;var D=m(d,E,g[R],v);if(D===null){E===null&&(E=A);break}e&&E&&D.alternate===null&&t(d,E),s=l(D,s,R),k===null?b=D:k.sibling=D,k=D,E=A}if(R===g.length)return a(d,E),P&&va(d,R),b;if(E===null){for(;R<g.length;R++)E=h(d,g[R],v),E!==null&&(s=l(E,s,R),k===null?b=E:k.sibling=E,k=E);return P&&va(d,R),b}for(E=n(E);R<g.length;R++)A=f(E,d,R,g[R],v),A!==null&&(e&&A.alternate!==null&&E.delete(A.key===null?R:A.key),s=l(A,s,R),k===null?b=A:k.sibling=A,k=A);return e&&E.forEach(function(B){return t(d,B)}),P&&va(d,R),b}function S(d,s,g,v){if(g==null)throw Error(y(151));for(var b=null,k=null,E=s,R=s=0,A=null,D=g.next();E!==null&&!D.done;R++,D=g.next()){E.index>R?(A=E,E=null):A=E.sibling;var B=m(d,E,D.value,v);if(B===null){E===null&&(E=A);break}e&&E&&B.alternate===null&&t(d,E),s=l(B,s,R),k===null?b=B:k.sibling=B,k=B,E=A}if(D.done)return a(d,E),P&&va(d,R),b;if(E===null){for(;!D.done;R++,D=g.next())D=h(d,D.value,v),D!==null&&(s=l(D,s,R),k===null?b=D:k.sibling=D,k=D);return P&&va(d,R),b}for(E=n(E);!D.done;R++,D=g.next())D=f(E,d,R,D.value,v),D!==null&&(e&&D.alternate!==null&&E.delete(D.key===null?R:D.key),s=l(D,s,R),k===null?b=D:k.sibling=D,k=D);return e&&E.forEach(function(J){return t(d,J)}),P&&va(d,R),b}function M(d,s,g,v){if(typeof g=="object"&&g!==null&&g.type===Gn&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Ll:e:{for(var b=g.key;s!==null;){if(s.key===b){if(b=g.type,b===Gn){if(s.tag===7){a(d,s.sibling),v=i(s,g.props.children),v.return=d,d=v;break e}}else if(s.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===Ra&&gn(b)===s.type){a(d,s.sibling),v=i(s,g.props),Oi(v,g),v.return=d,d=v;break e}a(d,s);break}else t(d,s);s=s.sibling}g.type===Gn?(v=bn(g.props.children,d.mode,v,g.key),v.return=d,d=v):(v=uu(g.type,g.key,g.props,null,d.mode,v),Oi(v,g),v.return=d,d=v)}return u(d);case Li:e:{for(b=g.key;s!==null;){if(s.key===b)if(s.tag===4&&s.stateNode.containerInfo===g.containerInfo&&s.stateNode.implementation===g.implementation){a(d,s.sibling),v=i(s,g.children||[]),v.return=d,d=v;break e}else{a(d,s);break}else t(d,s);s=s.sibling}v=Wc(g,d.mode,v),v.return=d,d=v}return u(d);case Ra:return g=gn(g),M(d,s,g,v)}if(qi(g))return x(d,s,g,v);if(Ci(g)){if(b=Ci(g),typeof b!="function")throw Error(y(150));return g=b.call(g),S(d,s,g,v)}if(typeof g.then=="function")return M(d,s,Kl(g),v);if(g.$$typeof===ya)return M(d,s,Vl(d,g),v);Jl(d,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,s!==null&&s.tag===6?(a(d,s.sibling),v=i(s,g),v.return=d,d=v):(a(d,s),v=Jc(g,d.mode,v),v.return=d,d=v),u(d)):a(d,s)}return function(d,s,g,v){try{ol=0;var b=M(d,s,g,v);return li=null,b}catch(E){if(E===wi||E===Iu)throw E;var k=wt(29,E,null,d.mode);return k.lanes=v,k.return=d,k}}}var En=b0(!0),y0=b0(!1),Ua=!1;function Dr(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function qo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ja(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Wa(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(ie&2)!==0){var i=n.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),n.pending=t,t=Su(e),s0(e,null,a),t}return Fu(e,n,t,a),Su(e)}function Ki(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,Bf(e,a)}}function Fc(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,l=null;if(a=a.firstBaseUpdate,a!==null){do{var u={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};l===null?i=l=u:l=l.next=u,a=a.next}while(a!==null);l===null?i=l=t:l=l.next=t}else i=l=t;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:l,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Yo=!1;function Ji(){if(Yo){var e=ii;if(e!==null)throw e}}function Wi(e,t,a,n){Yo=!1;var i=e.updateQueue;Ua=!1;var l=i.firstBaseUpdate,u=i.lastBaseUpdate,c=i.shared.pending;if(c!==null){i.shared.pending=null;var o=c,r=o.next;o.next=null,u===null?l=r:u.next=r,u=o;var p=e.alternate;p!==null&&(p=p.updateQueue,c=p.lastBaseUpdate,c!==u&&(c===null?p.firstBaseUpdate=r:c.next=r,p.lastBaseUpdate=o))}if(l!==null){var h=i.baseState;u=0,p=r=o=null,c=l;do{var m=c.lane&-536870913,f=m!==c.lane;if(f?(I&m)===m:(n&m)===m){m!==0&&m===di&&(Yo=!0),p!==null&&(p=p.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var x=e,S=c;m=t;var M=a;switch(S.tag){case 1:if(x=S.payload,typeof x=="function"){h=x.call(M,h,m);break e}h=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=S.payload,m=typeof x=="function"?x.call(M,h,m):x,m==null)break e;h=we({},h,m);break e;case 2:Ua=!0}}m=c.callback,m!==null&&(e.flags|=64,f&&(e.flags|=8192),f=i.callbacks,f===null?i.callbacks=[m]:f.push(m))}else f={lane:m,tag:c.tag,payload:c.payload,callback:c.callback,next:null},p===null?(r=p=f,o=h):p=p.next=f,u|=m;if(c=c.next,c===null){if(c=i.shared.pending,c===null)break;f=c,c=f.next,f.next=null,i.lastBaseUpdate=f,i.shared.pending=null}}while(!0);p===null&&(o=h),i.baseState=o,i.firstBaseUpdate=r,i.lastBaseUpdate=p,l===null&&(i.shared.lanes=0),ln|=u,e.lanes=u,e.memoizedState=h}}function x0(e,t){if(typeof e!="function")throw Error(y(191,e));e.call(t)}function _0(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)x0(a[e],t)}var fi=ca(null),Nu=ca(0);function Ad(e,t){e=Aa,ve(Nu,e),ve(fi,t),Aa=e|t.baseLanes}function jo(){ve(Nu,Aa),ve(fi,fi.current)}function Or(){Aa=Nu.current,Ke(fi),Ke(Nu)}var At=ca(null),jt=null;function La(e){var t=e.alternate;ve(De,De.current&1),ve(At,e),jt===null&&(t===null||fi.current!==null||t.memoizedState!==null)&&(jt=e)}function Xo(e){ve(De,De.current),ve(At,e),jt===null&&(jt=e)}function w0(e){e.tag===22?(ve(De,De.current),ve(At,e),jt===null&&(jt=e)):qa(e)}function qa(){ve(De,De.current),ve(At,At.current)}function _t(e){Ke(At),jt===e&&(jt=null),Ke(De)}var De=ca(0);function Mu(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||cr(a)||or(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var za=0,V=null,fe=null,Re=null,Au=!1,ui=!1,Tn=!1,ku=0,rl=0,ci=null,Hh=0;function Ae(){throw Error(y(321))}function Hr(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Mt(e[a],t[a]))return!1;return!0}function Rr(e,t,a,n,i,l){return za=l,V=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Y.H=e===null||e.memoizedState===null?P0:Vr,Tn=!1,l=a(n,i),Tn=!1,ui&&(l=E0(t,a,n,i)),S0(e),l}function S0(e){Y.H=sl;var t=fe!==null&&fe.next!==null;if(za=0,Re=fe=V=null,Au=!1,rl=0,ci=null,t)throw Error(y(300));e===null||Le||(e=e.dependencies,e!==null&&Tu(e)&&(Le=!0))}function E0(e,t,a,n){V=e;var i=0;do{if(ui&&(ci=null),rl=0,ui=!1,25<=i)throw Error(y(301));if(i+=1,Re=fe=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}Y.H=ep,l=t(a,n)}while(ui);return l}function Rh(){var e=Y.H,t=e.useState()[0];return t=typeof t.then=="function"?Sl(t):t,e=e.useState()[0],(fe!==null?fe.memoizedState:null)!==e&&(V.flags|=1024),t}function Ur(){var e=ku!==0;return ku=0,e}function Br(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Lr(e){if(Au){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Au=!1}za=0,Re=fe=V=null,ui=!1,rl=ku=0,ci=null}function ut(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Re===null?V.memoizedState=Re=e:Re=Re.next=e,Re}function Oe(){if(fe===null){var e=V.alternate;e=e!==null?e.memoizedState:null}else e=fe.next;var t=Re===null?V.memoizedState:Re.next;if(t!==null)Re=t,fe=e;else{if(e===null)throw V.alternate===null?Error(y(467)):Error(y(310));fe=e,e={memoizedState:fe.memoizedState,baseState:fe.baseState,baseQueue:fe.baseQueue,queue:fe.queue,next:null},Re===null?V.memoizedState=Re=e:Re=Re.next=e}return Re}function Pu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Sl(e){var t=rl;return rl+=1,ci===null&&(ci=[]),e=v0(ci,e,t),t=V,(Re===null?t.memoizedState:Re.next)===null&&(t=t.alternate,Y.H=t===null||t.memoizedState===null?P0:Vr),e}function ec(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Sl(e);if(e.$$typeof===ya)return Ie(e)}throw Error(y(438,String(e)))}function qr(e){var t=null,a=V.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=V.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Pu(),V.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=xg;return t.index++,a}function Na(e,t){return typeof t=="function"?t(e):t}function ou(e){var t=Oe();return Yr(t,fe,e)}function Yr(e,t,a){var n=e.queue;if(n===null)throw Error(y(311));n.lastRenderedReducer=a;var i=e.baseQueue,l=n.pending;if(l!==null){if(i!==null){var u=i.next;i.next=l.next,l.next=u}t.baseQueue=i=l,n.pending=null}if(l=e.baseState,i===null)e.memoizedState=l;else{t=i.next;var c=u=null,o=null,r=t,p=!1;do{var h=r.lane&-536870913;if(h!==r.lane?(I&h)===h:(za&h)===h){var m=r.revertLane;if(m===0)o!==null&&(o=o.next={lane:0,revertLane:0,gesture:null,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null}),h===di&&(p=!0);else if((za&m)===m){r=r.next,m===di&&(p=!0);continue}else h={lane:0,revertLane:r.revertLane,gesture:null,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null},o===null?(c=o=h,u=l):o=o.next=h,V.lanes|=m,ln|=m;h=r.action,Tn&&a(l,h),l=r.hasEagerState?r.eagerState:a(l,h)}else m={lane:h,revertLane:r.revertLane,gesture:r.gesture,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null},o===null?(c=o=m,u=l):o=o.next=m,V.lanes|=h,ln|=h;r=r.next}while(r!==null&&r!==t);if(o===null?u=l:o.next=c,!Mt(l,e.memoizedState)&&(Le=!0,p&&(a=ii,a!==null)))throw a;e.memoizedState=l,e.baseState=u,e.baseQueue=o,n.lastRenderedState=l}return i===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Ic(e){var t=Oe(),a=t.queue;if(a===null)throw Error(y(311));a.lastRenderedReducer=e;var n=a.dispatch,i=a.pending,l=t.memoizedState;if(i!==null){a.pending=null;var u=i=i.next;do l=e(l,u.action),u=u.next;while(u!==i);Mt(l,t.memoizedState)||(Le=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),a.lastRenderedState=l}return[l,n]}function T0(e,t,a){var n=V,i=Oe(),l=P;if(l){if(a===void 0)throw Error(y(407));a=a()}else a=t();var u=!Mt((fe||i).memoizedState,a);if(u&&(i.memoizedState=a,Le=!0),i=i.queue,jr(M0.bind(null,n,i,e),[e]),i.getSnapshot!==t||u||Re!==null&&Re.memoizedState.tag&1){if(n.flags|=2048,pi(9,{destroy:void 0},N0.bind(null,n,i,a,t),null),ge===null)throw Error(y(349));l||(za&127)!==0||z0(n,t,a)}return a}function z0(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=V.updateQueue,t===null?(t=Pu(),V.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function N0(e,t,a,n){t.value=a,t.getSnapshot=n,A0(t)&&k0(e)}function M0(e,t,a){return a(function(){A0(t)&&k0(e)})}function A0(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Mt(e,a)}catch{return!0}}function k0(e){var t=kn(e,2);t!==null&&mt(t,e,2)}function Go(e){var t=ut();if(typeof e=="function"){var a=e;if(e=a(),Tn){ja(!0);try{a()}finally{ja(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Na,lastRenderedState:e},t}function C0(e,t,a,n){return e.baseState=a,Yr(e,fe,typeof n=="function"?n:Na)}function Uh(e,t,a,n,i){if(ac(e))throw Error(y(485));if(e=t.action,e!==null){var l={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){l.listeners.push(u)}};Y.T!==null?a(!0):l.isTransition=!1,n(l),a=t.pending,a===null?(l.next=t.pending=l,D0(t,l)):(l.next=a.next,t.pending=a.next=l)}}function D0(e,t){var a=t.action,n=t.payload,i=e.state;if(t.isTransition){var l=Y.T,u={};Y.T=u;try{var c=a(i,n),o=Y.S;o!==null&&o(u,c),kd(e,t,c)}catch(r){Qo(e,t,r)}finally{l!==null&&u.types!==null&&(l.types=u.types),Y.T=l}}else try{l=a(i,n),kd(e,t,l)}catch(r){Qo(e,t,r)}}function kd(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Cd(e,t,n)},function(n){return Qo(e,t,n)}):Cd(e,t,a)}function Cd(e,t,a){t.status="fulfilled",t.value=a,O0(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,D0(e,a)))}function Qo(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,O0(t),t=t.next;while(t!==n)}e.action=null}function O0(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function H0(e,t){return t}function Dd(e,t){if(P){var a=ge.formState;if(a!==null){e:{var n=V;if(P){if(_e){t:{for(var i=_e,l=Yt;i.nodeType!==8;){if(!l){i=null;break t}if(i=Xt(i.nextSibling),i===null){i=null;break t}}l=i.data,i=l==="F!"||l==="F"?i:null}if(i){_e=Xt(i.nextSibling),n=i.data==="F!";break e}}an(n)}n=!1}n&&(t=a[0])}}return a=ut(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:H0,lastRenderedState:t},a.queue=n,a=$0.bind(null,V,n),n.dispatch=a,n=Go(!1),l=Zr.bind(null,V,!1,n.queue),n=ut(),i={state:t,dispatch:null,action:e,pending:null},n.queue=i,a=Uh.bind(null,V,i,l,a),i.dispatch=a,n.memoizedState=e,[t,a,!1]}function Od(e){var t=Oe();return R0(t,fe,e)}function R0(e,t,a){if(t=Yr(e,t,H0)[0],e=ou(Na)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=Sl(t)}catch(u){throw u===wi?Iu:u}else n=t;t=Oe();var i=t.queue,l=i.dispatch;return a!==t.memoizedState&&(V.flags|=2048,pi(9,{destroy:void 0},Bh.bind(null,i,a),null)),[n,l,e]}function Bh(e,t){e.action=t}function Hd(e){var t=Oe(),a=fe;if(a!==null)return R0(t,a,e);Oe(),t=t.memoizedState,a=Oe();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function pi(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=V.updateQueue,t===null&&(t=Pu(),V.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function U0(){return Oe().memoizedState}function ru(e,t,a,n){var i=ut();V.flags|=e,i.memoizedState=pi(1|t,{destroy:void 0},a,n===void 0?null:n)}function tc(e,t,a,n){var i=Oe();n=n===void 0?null:n;var l=i.memoizedState.inst;fe!==null&&n!==null&&Hr(n,fe.memoizedState.deps)?i.memoizedState=pi(t,l,a,n):(V.flags|=e,i.memoizedState=pi(1|t,l,a,n))}function Rd(e,t){ru(8390656,8,e,t)}function jr(e,t){tc(2048,8,e,t)}function Lh(e){V.flags|=4;var t=V.updateQueue;if(t===null)t=Pu(),V.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function B0(e){var t=Oe().memoizedState;return Lh({ref:t,nextImpl:e}),function(){if((ie&2)!==0)throw Error(y(440));return t.impl.apply(void 0,arguments)}}function L0(e,t){return tc(4,2,e,t)}function q0(e,t){return tc(4,4,e,t)}function Y0(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function j0(e,t,a){a=a!=null?a.concat([e]):null,tc(4,4,Y0.bind(null,t,e),a)}function Xr(){}function X0(e,t){var a=Oe();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&Hr(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function G0(e,t){var a=Oe();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&Hr(t,n[1]))return n[0];if(n=e(),Tn){ja(!0);try{e()}finally{ja(!1)}}return a.memoizedState=[n,t],n}function Gr(e,t,a){return a===void 0||(za&1073741824)!==0&&(I&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=Cp(),V.lanes|=e,ln|=e,a)}function Q0(e,t,a,n){return Mt(a,t)?a:fi.current!==null?(e=Gr(e,a,n),Mt(e,t)||(Le=!0),e):(za&42)===0||(za&1073741824)!==0&&(I&261930)===0?(Le=!0,e.memoizedState=a):(e=Cp(),V.lanes|=e,ln|=e,t)}function Z0(e,t,a,n,i){var l=le.p;le.p=l!==0&&8>l?l:8;var u=Y.T,c={};Y.T=c,Zr(e,!1,t,a);try{var o=i(),r=Y.S;if(r!==null&&r(c,o),o!==null&&typeof o=="object"&&typeof o.then=="function"){var p=Oh(o,n);$i(e,t,p,Nt(e))}else $i(e,t,n,Nt(e))}catch(h){$i(e,t,{then:function(){},status:"rejected",reason:h},Nt())}finally{le.p=l,u!==null&&c.types!==null&&(u.types=c.types),Y.T=u}}function qh(){}function Zo(e,t,a,n){if(e.tag!==5)throw Error(y(476));var i=V0(e).queue;Z0(e,i,t,vn,a===null?qh:function(){return K0(e),a(n)})}function V0(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:vn,baseState:vn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Na,lastRenderedState:vn},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Na,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function K0(e){var t=V0(e);t.next===null&&(t=e.alternate.memoizedState),$i(e,t.next.queue,{},Nt())}function Qr(){return Ie(pl)}function J0(){return Oe().memoizedState}function W0(){return Oe().memoizedState}function Yh(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Nt();e=Ja(a);var n=Wa(t,e,a);n!==null&&(mt(n,t,a),Ki(n,t,a)),t={cache:Ar()},e.payload=t;return}t=t.return}}function jh(e,t,a){var n=Nt();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ac(e)?F0(t,a):(a=Tr(e,t,a,n),a!==null&&(mt(a,e,n),I0(a,t,n)))}function $0(e,t,a){var n=Nt();$i(e,t,a,n)}function $i(e,t,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(ac(e))F0(t,i);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var u=t.lastRenderedState,c=l(u,a);if(i.hasEagerState=!0,i.eagerState=c,Mt(c,u))return Fu(e,t,i,0),ge===null&&$u(),!1}catch{}if(a=Tr(e,t,i,n),a!==null)return mt(a,e,n),I0(a,t,n),!0}return!1}function Zr(e,t,a,n){if(n={lane:2,revertLane:es(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ac(e)){if(t)throw Error(y(479))}else t=Tr(e,a,n,2),t!==null&&mt(t,e,2)}function ac(e){var t=e.alternate;return e===V||t!==null&&t===V}function F0(e,t){ui=Au=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function I0(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,Bf(e,a)}}var sl={readContext:Ie,use:ec,useCallback:Ae,useContext:Ae,useEffect:Ae,useImperativeHandle:Ae,useLayoutEffect:Ae,useInsertionEffect:Ae,useMemo:Ae,useReducer:Ae,useRef:Ae,useState:Ae,useDebugValue:Ae,useDeferredValue:Ae,useTransition:Ae,useSyncExternalStore:Ae,useId:Ae,useHostTransitionStatus:Ae,useFormState:Ae,useActionState:Ae,useOptimistic:Ae,useMemoCache:Ae,useCacheRefresh:Ae};sl.useEffectEvent=Ae;var P0={readContext:Ie,use:ec,useCallback:function(e,t){return ut().memoizedState=[e,t===void 0?null:t],e},useContext:Ie,useEffect:Rd,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,ru(4194308,4,Y0.bind(null,t,e),a)},useLayoutEffect:function(e,t){return ru(4194308,4,e,t)},useInsertionEffect:function(e,t){ru(4,2,e,t)},useMemo:function(e,t){var a=ut();t=t===void 0?null:t;var n=e();if(Tn){ja(!0);try{e()}finally{ja(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=ut();if(a!==void 0){var i=a(t);if(Tn){ja(!0);try{a(t)}finally{ja(!1)}}}else i=t;return n.memoizedState=n.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},n.queue=e,e=e.dispatch=jh.bind(null,V,e),[n.memoizedState,e]},useRef:function(e){var t=ut();return e={current:e},t.memoizedState=e},useState:function(e){e=Go(e);var t=e.queue,a=$0.bind(null,V,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Xr,useDeferredValue:function(e,t){var a=ut();return Gr(a,e,t)},useTransition:function(){var e=Go(!1);return e=Z0.bind(null,V,e.queue,!0,!1),ut().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=V,i=ut();if(P){if(a===void 0)throw Error(y(407));a=a()}else{if(a=t(),ge===null)throw Error(y(349));(I&127)!==0||z0(n,t,a)}i.memoizedState=a;var l={value:a,getSnapshot:t};return i.queue=l,Rd(M0.bind(null,n,l,e),[e]),n.flags|=2048,pi(9,{destroy:void 0},N0.bind(null,n,l,a,t),null),a},useId:function(){var e=ut(),t=ge.identifierPrefix;if(P){var a=ia,n=na;a=(n&~(1<<32-zt(n)-1)).toString(32)+a,t="_"+t+"R_"+a,a=ku++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=Hh++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Qr,useFormState:Dd,useActionState:Dd,useOptimistic:function(e){var t=ut();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Zr.bind(null,V,!0,a),a.dispatch=t,[e,t]},useMemoCache:qr,useCacheRefresh:function(){return ut().memoizedState=Yh.bind(null,V)},useEffectEvent:function(e){var t=ut(),a={impl:e};return t.memoizedState=a,function(){if((ie&2)!==0)throw Error(y(440));return a.impl.apply(void 0,arguments)}}},Vr={readContext:Ie,use:ec,useCallback:X0,useContext:Ie,useEffect:jr,useImperativeHandle:j0,useInsertionEffect:L0,useLayoutEffect:q0,useMemo:G0,useReducer:ou,useRef:U0,useState:function(){return ou(Na)},useDebugValue:Xr,useDeferredValue:function(e,t){var a=Oe();return Q0(a,fe.memoizedState,e,t)},useTransition:function(){var e=ou(Na)[0],t=Oe().memoizedState;return[typeof e=="boolean"?e:Sl(e),t]},useSyncExternalStore:T0,useId:J0,useHostTransitionStatus:Qr,useFormState:Od,useActionState:Od,useOptimistic:function(e,t){var a=Oe();return C0(a,fe,e,t)},useMemoCache:qr,useCacheRefresh:W0};Vr.useEffectEvent=B0;var ep={readContext:Ie,use:ec,useCallback:X0,useContext:Ie,useEffect:jr,useImperativeHandle:j0,useInsertionEffect:L0,useLayoutEffect:q0,useMemo:G0,useReducer:Ic,useRef:U0,useState:function(){return Ic(Na)},useDebugValue:Xr,useDeferredValue:function(e,t){var a=Oe();return fe===null?Gr(a,e,t):Q0(a,fe.memoizedState,e,t)},useTransition:function(){var e=Ic(Na)[0],t=Oe().memoizedState;return[typeof e=="boolean"?e:Sl(e),t]},useSyncExternalStore:T0,useId:J0,useHostTransitionStatus:Qr,useFormState:Hd,useActionState:Hd,useOptimistic:function(e,t){var a=Oe();return fe!==null?C0(a,fe,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:qr,useCacheRefresh:W0};ep.useEffectEvent=B0;function Pc(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:we({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Vo={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Nt(),i=Ja(n);i.payload=t,a!=null&&(i.callback=a),t=Wa(e,i,n),t!==null&&(mt(t,e,n),Ki(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Nt(),i=Ja(n);i.tag=1,i.payload=t,a!=null&&(i.callback=a),t=Wa(e,i,n),t!==null&&(mt(t,e,n),Ki(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Nt(),n=Ja(a);n.tag=2,t!=null&&(n.callback=t),t=Wa(e,n,a),t!==null&&(mt(t,e,a),Ki(t,e,a))}};function Ud(e,t,a,n,i,l,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,l,u):t.prototype&&t.prototype.isPureReactComponent?!ll(a,n)||!ll(i,l):!0}function Bd(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&Vo.enqueueReplaceState(t,t.state,null)}function zn(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=we({},a));for(var i in e)a[i]===void 0&&(a[i]=e[i])}return a}function tp(e){wu(e)}function ap(e){console.error(e)}function np(e){wu(e)}function Cu(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function Ld(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Ko(e,t,a){return a=Ja(a),a.tag=3,a.payload={element:null},a.callback=function(){Cu(e,t)},a}function ip(e){return e=Ja(e),e.tag=3,e}function lp(e,t,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var l=n.value;e.payload=function(){return i(l)},e.callback=function(){Ld(t,a,n)}}var u=a.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){Ld(t,a,n),typeof i!="function"&&($a===null?$a=new Set([this]):$a.add(this));var c=n.stack;this.componentDidCatch(n.value,{componentStack:c!==null?c:""})})}function Xh(e,t,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&_i(t,a,i,!0),a=At.current,a!==null){switch(a.tag){case 31:case 13:return jt===null?Uu():a.alternate===null&&ke===0&&(ke=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===zu?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),so(e,n,i)),!1;case 22:return a.flags|=65536,n===zu?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),so(e,n,i)),!1}throw Error(y(435,a.tag))}return so(e,n,i),Uu(),!1}if(P)return t=At.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,n!==Ho&&(e=Error(y(422),{cause:n}),cl(Lt(e,a)))):(n!==Ho&&(t=Error(y(423),{cause:n}),cl(Lt(t,a))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,n=Lt(n,a),i=Ko(e.stateNode,n,i),Fc(e,i),ke!==4&&(ke=2)),!1;var l=Error(y(520),{cause:n});if(l=Lt(l,a),Pi===null?Pi=[l]:Pi.push(l),ke!==4&&(ke=2),t===null)return!0;n=Lt(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=i&-i,a.lanes|=e,e=Ko(a.stateNode,n,e),Fc(a,e),!1;case 1:if(t=a.type,l=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&($a===null||!$a.has(l))))return a.flags|=65536,i&=-i,a.lanes|=i,i=ip(i),lp(i,e,a,n),Fc(a,i),!1}a=a.return}while(a!==null);return!1}var Kr=Error(y(461)),Le=!1;function We(e,t,a,n){t.child=e===null?y0(t,null,a,n):En(t,e.child,a,n)}function qd(e,t,a,n,i){a=a.render;var l=t.ref;if("ref"in n){var u={};for(var c in n)c!=="ref"&&(u[c]=n[c])}else u=n;return Sn(t),n=Rr(e,t,a,u,l,i),c=Ur(),e!==null&&!Le?(Br(e,t,i),Ma(e,t,i)):(P&&c&&Nr(t),t.flags|=1,We(e,t,n,i),t.child)}function Yd(e,t,a,n,i){if(e===null){var l=a.type;return typeof l=="function"&&!zr(l)&&l.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=l,up(e,t,l,n,i)):(e=uu(a.type,null,n,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!Jr(e,i)){var u=l.memoizedProps;if(a=a.compare,a=a!==null?a:ll,a(u,n)&&e.ref===t.ref)return Ma(e,t,i)}return t.flags|=1,e=wa(l,n),e.ref=t.ref,e.return=t,t.child=e}function up(e,t,a,n,i){if(e!==null){var l=e.memoizedProps;if(ll(l,n)&&e.ref===t.ref)if(Le=!1,t.pendingProps=n=l,Jr(e,i))(e.flags&131072)!==0&&(Le=!0);else return t.lanes=e.lanes,Ma(e,t,i)}return Jo(e,t,a,n,i)}function cp(e,t,a,n){var i=n.children,l=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(l=l!==null?l.baseLanes|a:a,e!==null){for(n=t.child=e.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~l}else n=0,t.child=null;return jd(e,t,l,a,n)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&cu(t,l!==null?l.cachePool:null),l!==null?Ad(t,l):jo(),w0(t);else return n=t.lanes=536870912,jd(e,t,l!==null?l.baseLanes|a:a,a,n)}else l!==null?(cu(t,l.cachePool),Ad(t,l),qa(t),t.memoizedState=null):(e!==null&&cu(t,null),jo(),qa(t));return We(e,t,i,a),t.child}function ji(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function jd(e,t,a,n,i){var l=kr();return l=l===null?null:{parent:Be._currentValue,pool:l},t.memoizedState={baseLanes:a,cachePool:l},e!==null&&cu(t,null),jo(),w0(t),e!==null&&_i(e,t,n,!0),t.childLanes=i,null}function su(e,t){return t=Du({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Xd(e,t,a){return En(t,e.child,null,a),e=su(t,t.pendingProps),e.flags|=2,_t(t),t.memoizedState=null,e}function Gh(e,t,a){var n=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(P){if(n.mode==="hidden")return e=su(t,n),t.lanes=536870912,ji(null,e);if(Xo(t),(e=_e)?(e=Pp(e,Yt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:tn!==null?{id:na,overflow:ia}:null,retryLane:536870912,hydrationErrors:null},a=f0(e),a.return=t,t.child=a,Fe=t,_e=null)):e=null,e===null)throw an(t);return t.lanes=536870912,null}return su(t,n)}var l=e.memoizedState;if(l!==null){var u=l.dehydrated;if(Xo(t),i)if(t.flags&256)t.flags&=-257,t=Xd(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(y(558));else if(Le||_i(e,t,a,!1),i=(a&e.childLanes)!==0,Le||i){if(n=ge,n!==null&&(u=Lf(n,a),u!==0&&u!==l.retryLane))throw l.retryLane=u,kn(e,u),mt(n,e,u),Kr;Uu(),t=Xd(e,t,a)}else e=l.treeContext,_e=Xt(u.nextSibling),Fe=t,P=!0,Ka=null,Yt=!1,e!==null&&m0(t,e),t=su(t,n),t.flags|=4096;return t}return e=wa(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function du(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(y(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function Jo(e,t,a,n,i){return Sn(t),a=Rr(e,t,a,n,void 0,i),n=Ur(),e!==null&&!Le?(Br(e,t,i),Ma(e,t,i)):(P&&n&&Nr(t),t.flags|=1,We(e,t,a,i),t.child)}function Gd(e,t,a,n,i,l){return Sn(t),t.updateQueue=null,a=E0(t,n,a,i),S0(e),n=Ur(),e!==null&&!Le?(Br(e,t,l),Ma(e,t,l)):(P&&n&&Nr(t),t.flags|=1,We(e,t,a,l),t.child)}function Qd(e,t,a,n,i){if(Sn(t),t.stateNode===null){var l=Fn,u=a.contextType;typeof u=="object"&&u!==null&&(l=Ie(u)),l=new a(n,l),t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=Vo,t.stateNode=l,l._reactInternals=t,l=t.stateNode,l.props=n,l.state=t.memoizedState,l.refs={},Dr(t),u=a.contextType,l.context=typeof u=="object"&&u!==null?Ie(u):Fn,l.state=t.memoizedState,u=a.getDerivedStateFromProps,typeof u=="function"&&(Pc(t,a,u,n),l.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(u=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),u!==l.state&&Vo.enqueueReplaceState(l,l.state,null),Wi(t,n,l,i),Ji(),l.state=t.memoizedState),typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){l=t.stateNode;var c=t.memoizedProps,o=zn(a,c);l.props=o;var r=l.context,p=a.contextType;u=Fn,typeof p=="object"&&p!==null&&(u=Ie(p));var h=a.getDerivedStateFromProps;p=typeof h=="function"||typeof l.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,p||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(c||r!==u)&&Bd(t,l,n,u),Ua=!1;var m=t.memoizedState;l.state=m,Wi(t,n,l,i),Ji(),r=t.memoizedState,c||m!==r||Ua?(typeof h=="function"&&(Pc(t,a,h,n),r=t.memoizedState),(o=Ua||Ud(t,a,o,n,m,r,u))?(p||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=r),l.props=n,l.state=r,l.context=u,n=o):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{l=t.stateNode,qo(e,t),u=t.memoizedProps,p=zn(a,u),l.props=p,h=t.pendingProps,m=l.context,r=a.contextType,o=Fn,typeof r=="object"&&r!==null&&(o=Ie(r)),c=a.getDerivedStateFromProps,(r=typeof c=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(u!==h||m!==o)&&Bd(t,l,n,o),Ua=!1,m=t.memoizedState,l.state=m,Wi(t,n,l,i),Ji();var f=t.memoizedState;u!==h||m!==f||Ua||e!==null&&e.dependencies!==null&&Tu(e.dependencies)?(typeof c=="function"&&(Pc(t,a,c,n),f=t.memoizedState),(p=Ua||Ud(t,a,p,n,m,f,o)||e!==null&&e.dependencies!==null&&Tu(e.dependencies))?(r||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(n,f,o),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(n,f,o)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||u===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=f),l.props=n,l.state=f,l.context=o,n=p):(typeof l.componentDidUpdate!="function"||u===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),n=!1)}return l=n,du(e,t),n=(t.flags&128)!==0,l||n?(l=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:l.render(),t.flags|=1,e!==null&&n?(t.child=En(t,e.child,null,i),t.child=En(t,null,a,i)):We(e,t,a,i),t.memoizedState=l.state,e=t.child):e=Ma(e,t,i),e}function Zd(e,t,a,n){return wn(),t.flags|=256,We(e,t,a,n),t.child}var eo={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function to(e){return{baseLanes:e,cachePool:h0()}}function ao(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=St),e}function op(e,t,a){var n=t.pendingProps,i=!1,l=(t.flags&128)!==0,u;if((u=l)||(u=e!==null&&e.memoizedState===null?!1:(De.current&2)!==0),u&&(i=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if(P){if(i?La(t):qa(t),(e=_e)?(e=Pp(e,Yt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:tn!==null?{id:na,overflow:ia}:null,retryLane:536870912,hydrationErrors:null},a=f0(e),a.return=t,t.child=a,Fe=t,_e=null)):e=null,e===null)throw an(t);return or(e)?t.lanes=32:t.lanes=536870912,null}var c=n.children;return n=n.fallback,i?(qa(t),i=t.mode,c=Du({mode:"hidden",children:c},i),n=bn(n,i,a,null),c.return=t,n.return=t,c.sibling=n,t.child=c,n=t.child,n.memoizedState=to(a),n.childLanes=ao(e,u,a),t.memoizedState=eo,ji(null,n)):(La(t),Wo(t,c))}var o=e.memoizedState;if(o!==null&&(c=o.dehydrated,c!==null)){if(l)t.flags&256?(La(t),t.flags&=-257,t=no(e,t,a)):t.memoizedState!==null?(qa(t),t.child=e.child,t.flags|=128,t=null):(qa(t),c=n.fallback,i=t.mode,n=Du({mode:"visible",children:n.children},i),c=bn(c,i,a,null),c.flags|=2,n.return=t,c.return=t,n.sibling=c,t.child=n,En(t,e.child,null,a),n=t.child,n.memoizedState=to(a),n.childLanes=ao(e,u,a),t.memoizedState=eo,t=ji(null,n));else if(La(t),or(c)){if(u=c.nextSibling&&c.nextSibling.dataset,u)var r=u.dgst;u=r,n=Error(y(419)),n.stack="",n.digest=u,cl({value:n,source:null,stack:null}),t=no(e,t,a)}else if(Le||_i(e,t,a,!1),u=(a&e.childLanes)!==0,Le||u){if(u=ge,u!==null&&(n=Lf(u,a),n!==0&&n!==o.retryLane))throw o.retryLane=n,kn(e,n),mt(u,e,n),Kr;cr(c)||Uu(),t=no(e,t,a)}else cr(c)?(t.flags|=192,t.child=e.child,t=null):(e=o.treeContext,_e=Xt(c.nextSibling),Fe=t,P=!0,Ka=null,Yt=!1,e!==null&&m0(t,e),t=Wo(t,n.children),t.flags|=4096);return t}return i?(qa(t),c=n.fallback,i=t.mode,o=e.child,r=o.sibling,n=wa(o,{mode:"hidden",children:n.children}),n.subtreeFlags=o.subtreeFlags&65011712,r!==null?c=wa(r,c):(c=bn(c,i,a,null),c.flags|=2),c.return=t,n.return=t,n.sibling=c,t.child=n,ji(null,n),n=t.child,c=e.child.memoizedState,c===null?c=to(a):(i=c.cachePool,i!==null?(o=Be._currentValue,i=i.parent!==o?{parent:o,pool:o}:i):i=h0(),c={baseLanes:c.baseLanes|a,cachePool:i}),n.memoizedState=c,n.childLanes=ao(e,u,a),t.memoizedState=eo,ji(e.child,n)):(La(t),a=e.child,e=a.sibling,a=wa(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=a,t.memoizedState=null,a)}function Wo(e,t){return t=Du({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Du(e,t){return e=wt(22,e,null,t),e.lanes=0,e}function no(e,t,a){return En(t,e.child,null,a),e=Wo(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Vd(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Uo(e.return,t,a)}function io(e,t,a,n,i,l){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:l}:(u.isBackwards=t,u.rendering=null,u.renderingStartTime=0,u.last=n,u.tail=a,u.tailMode=i,u.treeForkCount=l)}function rp(e,t,a){var n=t.pendingProps,i=n.revealOrder,l=n.tail;n=n.children;var u=De.current,c=(u&2)!==0;if(c?(u=u&1|2,t.flags|=128):u&=1,ve(De,u),We(e,t,n,a),n=P?ul:0,!c&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Vd(e,a,t);else if(e.tag===19)Vd(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"forwards":for(a=t.child,i=null;a!==null;)e=a.alternate,e!==null&&Mu(e)===null&&(i=a),a=a.sibling;a=i,a===null?(i=t.child,t.child=null):(i=a.sibling,a.sibling=null),io(t,!1,i,a,l,n);break;case"backwards":case"unstable_legacy-backwards":for(a=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Mu(e)===null){t.child=i;break}e=i.sibling,i.sibling=a,a=i,i=e}io(t,!0,a,null,l,n);break;case"together":io(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function Ma(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),ln|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(_i(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(y(153));if(t.child!==null){for(e=t.child,a=wa(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=wa(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Jr(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Tu(e)))}function Qh(e,t,a){switch(t.tag){case 3:bu(t,t.stateNode.containerInfo),Ba(t,Be,e.memoizedState.cache),wn();break;case 27:case 5:So(t);break;case 4:bu(t,t.stateNode.containerInfo);break;case 10:Ba(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Xo(t),null;break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(La(t),t.flags|=128,null):(a&t.child.childLanes)!==0?op(e,t,a):(La(t),e=Ma(e,t,a),e!==null?e.sibling:null);La(t);break;case 19:var i=(e.flags&128)!==0;if(n=(a&t.childLanes)!==0,n||(_i(e,t,a,!1),n=(a&t.childLanes)!==0),i){if(n)return rp(e,t,a);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),ve(De,De.current),n)break;return null;case 22:return t.lanes=0,cp(e,t,a,t.pendingProps);case 24:Ba(t,Be,e.memoizedState.cache)}return Ma(e,t,a)}function sp(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Le=!0;else{if(!Jr(e,a)&&(t.flags&128)===0)return Le=!1,Qh(e,t,a);Le=(e.flags&131072)!==0}else Le=!1,P&&(t.flags&1048576)!==0&&p0(t,ul,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=gn(t.elementType),t.type=e,typeof e=="function")zr(e)?(n=zn(e,n),t.tag=1,t=Qd(null,t,e,n,a)):(t.tag=0,t=Jo(null,t,e,n,a));else{if(e!=null){var i=e.$$typeof;if(i===fr){t.tag=11,t=qd(null,t,e,n,a);break e}else if(i===pr){t.tag=14,t=Yd(null,t,e,n,a);break e}}throw t=_o(e)||e,Error(y(306,t,""))}}return t;case 0:return Jo(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,i=zn(n,t.pendingProps),Qd(e,t,n,i,a);case 3:e:{if(bu(t,t.stateNode.containerInfo),e===null)throw Error(y(387));n=t.pendingProps;var l=t.memoizedState;i=l.element,qo(e,t),Wi(t,n,null,a);var u=t.memoizedState;if(n=u.cache,Ba(t,Be,n),n!==l.cache&&Bo(t,[Be],a,!0),Ji(),n=u.element,l.isDehydrated)if(l={element:n,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){t=Zd(e,t,n,a);break e}else if(n!==i){i=Lt(Error(y(424)),t),cl(i),t=Zd(e,t,n,a);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,_e=Xt(e.firstChild),Fe=t,P=!0,Ka=null,Yt=!0,a=y0(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(wn(),n===i){t=Ma(e,t,a);break e}We(e,t,n,a)}t=t.child}return t;case 26:return du(e,t),e===null?(a=gf(t.type,null,t.pendingProps,null))?t.memoizedState=a:P||(a=t.type,e=t.pendingProps,n=Yu(Va.current).createElement(a),n[$e]=t,n[gt]=e,Pe(n,a,e),Ve(n),t.stateNode=n):t.memoizedState=gf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return So(t),e===null&&P&&(n=t.stateNode=em(t.type,t.pendingProps,Va.current),Fe=t,Yt=!0,i=_e,cn(t.type)?(rr=i,_e=Xt(n.firstChild)):_e=i),We(e,t,t.pendingProps.children,a),du(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&P&&((i=n=_e)&&(n=bv(n,t.type,t.pendingProps,Yt),n!==null?(t.stateNode=n,Fe=t,_e=Xt(n.firstChild),Yt=!1,i=!0):i=!1),i||an(t)),So(t),i=t.type,l=t.pendingProps,u=e!==null?e.memoizedProps:null,n=l.children,lr(i,l)?n=null:u!==null&&lr(i,u)&&(t.flags|=32),t.memoizedState!==null&&(i=Rr(e,t,Rh,null,null,a),pl._currentValue=i),du(e,t),We(e,t,n,a),t.child;case 6:return e===null&&P&&((e=a=_e)&&(a=yv(a,t.pendingProps,Yt),a!==null?(t.stateNode=a,Fe=t,_e=null,e=!0):e=!1),e||an(t)),null;case 13:return op(e,t,a);case 4:return bu(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=En(t,null,n,a):We(e,t,n,a),t.child;case 11:return qd(e,t,t.type,t.pendingProps,a);case 7:return We(e,t,t.pendingProps,a),t.child;case 8:return We(e,t,t.pendingProps.children,a),t.child;case 12:return We(e,t,t.pendingProps.children,a),t.child;case 10:return n=t.pendingProps,Ba(t,t.type,n.value),We(e,t,n.children,a),t.child;case 9:return i=t.type._context,n=t.pendingProps.children,Sn(t),i=Ie(i),n=n(i),t.flags|=1,We(e,t,n,a),t.child;case 14:return Yd(e,t,t.type,t.pendingProps,a);case 15:return up(e,t,t.type,t.pendingProps,a);case 19:return rp(e,t,a);case 31:return Gh(e,t,a);case 22:return cp(e,t,a,t.pendingProps);case 24:return Sn(t),n=Ie(Be),e===null?(i=kr(),i===null&&(i=ge,l=Ar(),i.pooledCache=l,l.refCount++,l!==null&&(i.pooledCacheLanes|=a),i=l),t.memoizedState={parent:n,cache:i},Dr(t),Ba(t,Be,i)):((e.lanes&a)!==0&&(qo(e,t),Wi(t,null,null,a),Ji()),i=e.memoizedState,l=t.memoizedState,i.parent!==n?(i={parent:n,cache:n},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Ba(t,Be,n)):(n=l.cache,Ba(t,Be,n),n!==i.cache&&Bo(t,[Be],a,!0))),We(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(y(156,t.tag))}function pa(e){e.flags|=4}function lo(e,t,a,n,i){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(Hp())e.flags|=8192;else throw xn=zu,Cr}else e.flags&=-16777217}function Kd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!nm(t))if(Hp())e.flags|=8192;else throw xn=zu,Cr}function Wl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Rf():536870912,e.lanes|=t,mi|=t)}function Hi(e,t){if(!P)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function xe(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var i=e.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&65011712,n|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function Zh(e,t,a){var n=t.pendingProps;switch(Mr(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xe(t),null;case 1:return xe(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Sa(Be),oi(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(qn(t)?pa(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,$c())),xe(t),null;case 26:var i=t.type,l=t.memoizedState;return e===null?(pa(t),l!==null?(xe(t),Kd(t,l)):(xe(t),lo(t,i,null,n,a))):l?l!==e.memoizedState?(pa(t),xe(t),Kd(t,l)):(xe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&pa(t),xe(t),lo(t,i,e,n,a)),null;case 27:if(yu(t),a=Va.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&pa(t);else{if(!n){if(t.stateNode===null)throw Error(y(166));return xe(t),null}e=ua.current,qn(t)?wd(t,e):(e=em(i,n,a),t.stateNode=e,pa(t))}return xe(t),null;case 5:if(yu(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&pa(t);else{if(!n){if(t.stateNode===null)throw Error(y(166));return xe(t),null}if(l=ua.current,qn(t))wd(t,l);else{var u=Yu(Va.current);switch(l){case 1:l=u.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:l=u.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":l=u.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":l=u.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":l=u.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof n.is=="string"?u.createElement("select",{is:n.is}):u.createElement("select"),n.multiple?l.multiple=!0:n.size&&(l.size=n.size);break;default:l=typeof n.is=="string"?u.createElement(i,{is:n.is}):u.createElement(i)}}l[$e]=t,l[gt]=n;e:for(u=t.child;u!==null;){if(u.tag===5||u.tag===6)l.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}t.stateNode=l;e:switch(Pe(l,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&pa(t)}}return xe(t),lo(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&pa(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(y(166));if(e=Va.current,qn(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,i=Fe,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}e[$e]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||$p(e.nodeValue,a)),e||an(t,!0)}else e=Yu(e).createTextNode(n),e[$e]=t,t.stateNode=e}return xe(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(n=qn(t),a!==null){if(e===null){if(!n)throw Error(y(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(y(557));e[$e]=t}else wn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;xe(t),e=!1}else a=$c(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(_t(t),t):(_t(t),null);if((t.flags&128)!==0)throw Error(y(558))}return xe(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=qn(t),n!==null&&n.dehydrated!==null){if(e===null){if(!i)throw Error(y(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(y(317));i[$e]=t}else wn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;xe(t),i=!1}else i=$c(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(_t(t),t):(_t(t),null)}return _t(t),(t.flags&128)!==0?(t.lanes=a,t):(a=n!==null,e=e!==null&&e.memoizedState!==null,a&&(n=t.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),l=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),l!==i&&(n.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Wl(t,t.updateQueue),xe(t),null);case 4:return oi(),e===null&&ts(t.stateNode.containerInfo),xe(t),null;case 10:return Sa(t.type),xe(t),null;case 19:if(Ke(De),n=t.memoizedState,n===null)return xe(t),null;if(i=(t.flags&128)!==0,l=n.rendering,l===null)if(i)Hi(n,!1);else{if(ke!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=Mu(e),l!==null){for(t.flags|=128,Hi(n,!1),e=l.updateQueue,t.updateQueue=e,Wl(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)d0(a,e),a=a.sibling;return ve(De,De.current&1|2),P&&va(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&Et()>Hu&&(t.flags|=128,i=!0,Hi(n,!1),t.lanes=4194304)}else{if(!i)if(e=Mu(l),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,Wl(t,e),Hi(n,!0),n.tail===null&&n.tailMode==="hidden"&&!l.alternate&&!P)return xe(t),null}else 2*Et()-n.renderingStartTime>Hu&&a!==536870912&&(t.flags|=128,i=!0,Hi(n,!1),t.lanes=4194304);n.isBackwards?(l.sibling=t.child,t.child=l):(e=n.last,e!==null?e.sibling=l:t.child=l,n.last=l)}return n.tail!==null?(e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=Et(),e.sibling=null,a=De.current,ve(De,i?a&1|2:a&1),P&&va(t,n.treeForkCount),e):(xe(t),null);case 22:case 23:return _t(t),Or(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(xe(t),t.subtreeFlags&6&&(t.flags|=8192)):xe(t),a=t.updateQueue,a!==null&&Wl(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&Ke(yn),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Sa(Be),xe(t),null;case 25:return null;case 30:return null}throw Error(y(156,t.tag))}function Vh(e,t){switch(Mr(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Sa(Be),oi(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return yu(t),null;case 31:if(t.memoizedState!==null){if(_t(t),t.alternate===null)throw Error(y(340));wn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(_t(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(y(340));wn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ke(De),null;case 4:return oi(),null;case 10:return Sa(t.type),null;case 22:case 23:return _t(t),Or(),e!==null&&Ke(yn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Sa(Be),null;case 25:return null;default:return null}}function dp(e,t){switch(Mr(t),t.tag){case 3:Sa(Be),oi();break;case 26:case 27:case 5:yu(t);break;case 4:oi();break;case 31:t.memoizedState!==null&&_t(t);break;case 13:_t(t);break;case 19:Ke(De);break;case 10:Sa(t.type);break;case 22:case 23:_t(t),Or(),e!==null&&Ke(yn);break;case 24:Sa(Be)}}function El(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&e)===e){n=void 0;var l=a.create,u=a.inst;n=l(),u.destroy=n}a=a.next}while(a!==i)}}catch(c){re(t,t.return,c)}}function nn(e,t,a){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var l=i.next;n=l;do{if((n.tag&e)===e){var u=n.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,i=t;var o=a,r=c;try{r()}catch(p){re(i,o,p)}}}n=n.next}while(n!==l)}}catch(p){re(t,t.return,p)}}function fp(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{_0(t,a)}catch(n){re(e,e.return,n)}}}function pp(e,t,a){a.props=zn(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){re(e,t,n)}}function Fi(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(i){re(e,t,i)}}function la(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){re(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){re(e,t,i)}else a.current=null}function mp(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){re(e,e.return,i)}}function uo(e,t,a){try{var n=e.stateNode;fv(n,e.type,a,t),n[gt]=t}catch(i){re(e,e.return,i)}}function gp(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&cn(e.type)||e.tag===4}function co(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||gp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&cn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function $o(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=xa));else if(n!==4&&(n===27&&cn(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for($o(e,t,a),e=e.sibling;e!==null;)$o(e,t,a),e=e.sibling}function Ou(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(n===27&&cn(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Ou(e,t,a),e=e.sibling;e!==null;)Ou(e,t,a),e=e.sibling}function hp(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pe(t,n,a),t[$e]=e,t[gt]=a}catch(l){re(e,e.return,l)}}var ba=!1,Ue=!1,oo=!1,Jd=typeof WeakSet=="function"?WeakSet:Set,Ze=null;function Kh(e,t){if(e=e.containerInfo,nr=Qu,e=n0(e),Sr(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var i=n.anchorOffset,l=n.focusNode;n=n.focusOffset;try{a.nodeType,l.nodeType}catch{a=null;break e}var u=0,c=-1,o=-1,r=0,p=0,h=e,m=null;t:for(;;){for(var f;h!==a||i!==0&&h.nodeType!==3||(c=u+i),h!==l||n!==0&&h.nodeType!==3||(o=u+n),h.nodeType===3&&(u+=h.nodeValue.length),(f=h.firstChild)!==null;)m=h,h=f;for(;;){if(h===e)break t;if(m===a&&++r===i&&(c=u),m===l&&++p===n&&(o=u),(f=h.nextSibling)!==null)break;h=m,m=h.parentNode}h=f}a=c===-1||o===-1?null:{start:c,end:o}}else a=null}a=a||{start:0,end:0}}else a=null;for(ir={focusedElem:e,selectionRange:a},Qu=!1,Ze=t;Ze!==null;)if(t=Ze,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,Ze=e;else for(;Ze!==null;){switch(t=Ze,l=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)i=e[a],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&l!==null){e=void 0,a=t,i=l.memoizedProps,l=l.memoizedState,n=a.stateNode;try{var x=zn(a.type,i);e=n.getSnapshotBeforeUpdate(x,l),n.__reactInternalSnapshotBeforeUpdate=e}catch(S){re(a,a.return,S)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)ur(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":ur(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(y(163))}if(e=t.sibling,e!==null){e.return=t.return,Ze=e;break}Ze=t.return}}function vp(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:ga(e,a),n&4&&El(5,a);break;case 1:if(ga(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(u){re(a,a.return,u)}else{var i=zn(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){re(a,a.return,u)}}n&64&&fp(a),n&512&&Fi(a,a.return);break;case 3:if(ga(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{_0(e,t)}catch(u){re(a,a.return,u)}}break;case 27:t===null&&n&4&&hp(a);case 26:case 5:ga(e,a),t===null&&n&4&&mp(a),n&512&&Fi(a,a.return);break;case 12:ga(e,a);break;case 31:ga(e,a),n&4&&xp(e,a);break;case 13:ga(e,a),n&4&&_p(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=av.bind(null,a),xv(e,a))));break;case 22:if(n=a.memoizedState!==null||ba,!n){t=t!==null&&t.memoizedState!==null||Ue,i=ba;var l=Ue;ba=n,(Ue=t)&&!l?ha(e,a,(a.subtreeFlags&8772)!==0):ga(e,a),ba=i,Ue=l}break;case 30:break;default:ga(e,a)}}function bp(e){var t=e.alternate;t!==null&&(e.alternate=null,bp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&vr(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ee=null,ft=!1;function ma(e,t,a){for(a=a.child;a!==null;)yp(e,t,a),a=a.sibling}function yp(e,t,a){if(Tt&&typeof Tt.onCommitFiberUnmount=="function")try{Tt.onCommitFiberUnmount(vl,a)}catch{}switch(a.tag){case 26:Ue||la(a,t),ma(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ue||la(a,t);var n=Ee,i=ft;cn(a.type)&&(Ee=a.stateNode,ft=!1),ma(e,t,a),tl(a.stateNode),Ee=n,ft=i;break;case 5:Ue||la(a,t);case 6:if(n=Ee,i=ft,Ee=null,ma(e,t,a),Ee=n,ft=i,Ee!==null)if(ft)try{(Ee.nodeType===9?Ee.body:Ee.nodeName==="HTML"?Ee.ownerDocument.body:Ee).removeChild(a.stateNode)}catch(l){re(a,t,l)}else try{Ee.removeChild(a.stateNode)}catch(l){re(a,t,l)}break;case 18:Ee!==null&&(ft?(e=Ee,sf(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),bi(e)):sf(Ee,a.stateNode));break;case 4:n=Ee,i=ft,Ee=a.stateNode.containerInfo,ft=!0,ma(e,t,a),Ee=n,ft=i;break;case 0:case 11:case 14:case 15:nn(2,a,t),Ue||nn(4,a,t),ma(e,t,a);break;case 1:Ue||(la(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&pp(a,t,n)),ma(e,t,a);break;case 21:ma(e,t,a);break;case 22:Ue=(n=Ue)||a.memoizedState!==null,ma(e,t,a),Ue=n;break;default:ma(e,t,a)}}function xp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{bi(e)}catch(a){re(t,t.return,a)}}}function _p(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{bi(e)}catch(a){re(t,t.return,a)}}function Jh(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Jd),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Jd),t;default:throw Error(y(435,e.tag))}}function $l(e,t){var a=Jh(e);t.forEach(function(n){if(!a.has(n)){a.add(n);var i=nv.bind(null,e,n);n.then(i,i)}})}function st(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n],l=e,u=t,c=u;e:for(;c!==null;){switch(c.tag){case 27:if(cn(c.type)){Ee=c.stateNode,ft=!1;break e}break;case 5:Ee=c.stateNode,ft=!1;break e;case 3:case 4:Ee=c.stateNode.containerInfo,ft=!0;break e}c=c.return}if(Ee===null)throw Error(y(160));yp(l,u,i),Ee=null,ft=!1,l=i.alternate,l!==null&&(l.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)wp(t,e),t=t.sibling}var $t=null;function wp(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:st(t,e),dt(e),n&4&&(nn(3,e,e.return),El(3,e),nn(5,e,e.return));break;case 1:st(t,e),dt(e),n&512&&(Ue||a===null||la(a,a.return)),n&64&&ba&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var i=$t;if(st(t,e),dt(e),n&512&&(Ue||a===null||la(a,a.return)),n&4){var l=a!==null?a.memoizedState:null;if(n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null){e:{n=e.type,a=e.memoizedProps,i=i.ownerDocument||i;t:switch(n){case"title":l=i.getElementsByTagName("title")[0],(!l||l[xl]||l[$e]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=i.createElement(n),i.head.insertBefore(l,i.querySelector("head > title"))),Pe(l,n,a),l[$e]=e,Ve(l),n=l;break e;case"link":var u=vf("link","href",i).get(n+(a.href||""));if(u){for(var c=0;c<u.length;c++)if(l=u[c],l.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&l.getAttribute("rel")===(a.rel==null?null:a.rel)&&l.getAttribute("title")===(a.title==null?null:a.title)&&l.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(c,1);break t}}l=i.createElement(n),Pe(l,n,a),i.head.appendChild(l);break;case"meta":if(u=vf("meta","content",i).get(n+(a.content||""))){for(c=0;c<u.length;c++)if(l=u[c],l.getAttribute("content")===(a.content==null?null:""+a.content)&&l.getAttribute("name")===(a.name==null?null:a.name)&&l.getAttribute("property")===(a.property==null?null:a.property)&&l.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&l.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(c,1);break t}}l=i.createElement(n),Pe(l,n,a),i.head.appendChild(l);break;default:throw Error(y(468,n))}l[$e]=e,Ve(l),n=l}e.stateNode=n}else bf(i,e.type,e.stateNode);else e.stateNode=hf(i,n,e.memoizedProps);else l!==n?(l===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):l.count--,n===null?bf(i,e.type,e.stateNode):hf(i,n,e.memoizedProps)):n===null&&e.stateNode!==null&&uo(e,e.memoizedProps,a.memoizedProps)}break;case 27:st(t,e),dt(e),n&512&&(Ue||a===null||la(a,a.return)),a!==null&&n&4&&uo(e,e.memoizedProps,a.memoizedProps);break;case 5:if(st(t,e),dt(e),n&512&&(Ue||a===null||la(a,a.return)),e.flags&32){i=e.stateNode;try{si(i,"")}catch(x){re(e,e.return,x)}}n&4&&e.stateNode!=null&&(i=e.memoizedProps,uo(e,i,a!==null?a.memoizedProps:i)),n&1024&&(oo=!0);break;case 6:if(st(t,e),dt(e),n&4){if(e.stateNode===null)throw Error(y(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n}catch(x){re(e,e.return,x)}}break;case 3:if(mu=null,i=$t,$t=ju(t.containerInfo),st(t,e),$t=i,dt(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{bi(t.containerInfo)}catch(x){re(e,e.return,x)}oo&&(oo=!1,Sp(e));break;case 4:n=$t,$t=ju(e.stateNode.containerInfo),st(t,e),dt(e),$t=n;break;case 12:st(t,e),dt(e);break;case 31:st(t,e),dt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,$l(e,n)));break;case 13:st(t,e),dt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(nc=Et()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,$l(e,n)));break;case 22:i=e.memoizedState!==null;var o=a!==null&&a.memoizedState!==null,r=ba,p=Ue;if(ba=r||i,Ue=p||o,st(t,e),Ue=p,ba=r,dt(e),n&8192)e:for(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(a===null||o||ba||Ue||hn(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){o=a=t;try{if(l=o.stateNode,i)u=l.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none";else{c=o.stateNode;var h=o.memoizedProps.style,m=h!=null&&h.hasOwnProperty("display")?h.display:null;c.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(x){re(o,o.return,x)}}}else if(t.tag===6){if(a===null){o=t;try{o.stateNode.nodeValue=i?"":o.memoizedProps}catch(x){re(o,o.return,x)}}}else if(t.tag===18){if(a===null){o=t;try{var f=o.stateNode;i?df(f,!0):df(o.stateNode,!1)}catch(x){re(o,o.return,x)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,$l(e,a))));break;case 19:st(t,e),dt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,$l(e,n)));break;case 30:break;case 21:break;default:st(t,e),dt(e)}}function dt(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(gp(n)){a=n;break}n=n.return}if(a==null)throw Error(y(160));switch(a.tag){case 27:var i=a.stateNode,l=co(e);Ou(e,l,i);break;case 5:var u=a.stateNode;a.flags&32&&(si(u,""),a.flags&=-33);var c=co(e);Ou(e,c,u);break;case 3:case 4:var o=a.stateNode.containerInfo,r=co(e);$o(e,r,o);break;default:throw Error(y(161))}}catch(p){re(e,e.return,p)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Sp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Sp(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function ga(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)vp(e,t.alternate,t),t=t.sibling}function hn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:nn(4,t,t.return),hn(t);break;case 1:la(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&pp(t,t.return,a),hn(t);break;case 27:tl(t.stateNode);case 26:case 5:la(t,t.return),hn(t);break;case 22:t.memoizedState===null&&hn(t);break;case 30:hn(t);break;default:hn(t)}e=e.sibling}}function ha(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,i=e,l=t,u=l.flags;switch(l.tag){case 0:case 11:case 15:ha(i,l,a),El(4,l);break;case 1:if(ha(i,l,a),n=l,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(r){re(n,n.return,r)}if(n=l,i=n.updateQueue,i!==null){var c=n.stateNode;try{var o=i.shared.hiddenCallbacks;if(o!==null)for(i.shared.hiddenCallbacks=null,i=0;i<o.length;i++)x0(o[i],c)}catch(r){re(n,n.return,r)}}a&&u&64&&fp(l),Fi(l,l.return);break;case 27:hp(l);case 26:case 5:ha(i,l,a),a&&n===null&&u&4&&mp(l),Fi(l,l.return);break;case 12:ha(i,l,a);break;case 31:ha(i,l,a),a&&u&4&&xp(i,l);break;case 13:ha(i,l,a),a&&u&4&&_p(i,l);break;case 22:l.memoizedState===null&&ha(i,l,a),Fi(l,l.return);break;case 30:break;default:ha(i,l,a)}t=t.sibling}}function Wr(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&wl(a))}function $r(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&wl(e))}function Wt(e,t,a,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Ep(e,t,a,n),t=t.sibling}function Ep(e,t,a,n){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Wt(e,t,a,n),i&2048&&El(9,t);break;case 1:Wt(e,t,a,n);break;case 3:Wt(e,t,a,n),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&wl(e)));break;case 12:if(i&2048){Wt(e,t,a,n),e=t.stateNode;try{var l=t.memoizedProps,u=l.id,c=l.onPostCommit;typeof c=="function"&&c(u,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(o){re(t,t.return,o)}}else Wt(e,t,a,n);break;case 31:Wt(e,t,a,n);break;case 13:Wt(e,t,a,n);break;case 23:break;case 22:l=t.stateNode,u=t.alternate,t.memoizedState!==null?l._visibility&2?Wt(e,t,a,n):Ii(e,t):l._visibility&2?Wt(e,t,a,n):(l._visibility|=2,jn(e,t,a,n,(t.subtreeFlags&10256)!==0||!1)),i&2048&&Wr(u,t);break;case 24:Wt(e,t,a,n),i&2048&&$r(t.alternate,t);break;default:Wt(e,t,a,n)}}function jn(e,t,a,n,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var l=e,u=t,c=a,o=n,r=u.flags;switch(u.tag){case 0:case 11:case 15:jn(l,u,c,o,i),El(8,u);break;case 23:break;case 22:var p=u.stateNode;u.memoizedState!==null?p._visibility&2?jn(l,u,c,o,i):Ii(l,u):(p._visibility|=2,jn(l,u,c,o,i)),i&&r&2048&&Wr(u.alternate,u);break;case 24:jn(l,u,c,o,i),i&&r&2048&&$r(u.alternate,u);break;default:jn(l,u,c,o,i)}t=t.sibling}}function Ii(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,i=n.flags;switch(n.tag){case 22:Ii(a,n),i&2048&&Wr(n.alternate,n);break;case 24:Ii(a,n),i&2048&&$r(n.alternate,n);break;default:Ii(a,n)}t=t.sibling}}var Xi=8192;function Yn(e,t,a){if(e.subtreeFlags&Xi)for(e=e.child;e!==null;)Tp(e,t,a),e=e.sibling}function Tp(e,t,a){switch(e.tag){case 26:Yn(e,t,a),e.flags&Xi&&e.memoizedState!==null&&Dv(a,$t,e.memoizedState,e.memoizedProps);break;case 5:Yn(e,t,a);break;case 3:case 4:var n=$t;$t=ju(e.stateNode.containerInfo),Yn(e,t,a),$t=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=Xi,Xi=16777216,Yn(e,t,a),Xi=n):Yn(e,t,a));break;default:Yn(e,t,a)}}function zp(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ri(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];Ze=n,Mp(n,e)}zp(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Np(e),e=e.sibling}function Np(e){switch(e.tag){case 0:case 11:case 15:Ri(e),e.flags&2048&&nn(9,e,e.return);break;case 3:Ri(e);break;case 12:Ri(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,fu(e)):Ri(e);break;default:Ri(e)}}function fu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];Ze=n,Mp(n,e)}zp(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:nn(8,t,t.return),fu(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,fu(t));break;default:fu(t)}e=e.sibling}}function Mp(e,t){for(;Ze!==null;){var a=Ze;switch(a.tag){case 0:case 11:case 15:nn(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:wl(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,Ze=n;else e:for(a=e;Ze!==null;){n=Ze;var i=n.sibling,l=n.return;if(bp(n),n===a){Ze=null;break e}if(i!==null){i.return=l,Ze=i;break e}Ze=l}}}var Wh={getCacheForType:function(e){var t=Ie(Be),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return Ie(Be).controller.signal}},$h=typeof WeakMap=="function"?WeakMap:Map,ie=0,ge=null,$=null,I=0,oe=0,xt=null,Ga=!1,Si=!1,Fr=!1,Aa=0,ke=0,ln=0,_n=0,Ir=0,St=0,mi=0,Pi=null,pt=null,Fo=!1,nc=0,Ap=0,Hu=1/0,Ru=null,$a=null,je=0,Fa=null,gi=null,Ea=0,Io=0,Po=null,kp=null,el=0,er=null;function Nt(){return(ie&2)!==0&&I!==0?I&-I:Y.T!==null?es():qf()}function Cp(){if(St===0)if((I&536870912)===0||P){var e=Yl;Yl<<=1,(Yl&3932160)===0&&(Yl=262144),St=e}else St=536870912;return e=At.current,e!==null&&(e.flags|=32),St}function mt(e,t,a){(e===ge&&(oe===2||oe===9)||e.cancelPendingCommit!==null)&&(hi(e,0),Qa(e,I,St,!1)),yl(e,a),((ie&2)===0||e!==ge)&&(e===ge&&((ie&2)===0&&(_n|=a),ke===4&&Qa(e,I,St,!1)),oa(e))}function Dp(e,t,a){if((ie&6)!==0)throw Error(y(327));var n=!a&&(t&127)===0&&(t&e.expiredLanes)===0||bl(e,t),i=n?Ph(e,t):ro(e,t,!0),l=n;do{if(i===0){Si&&!n&&Qa(e,t,0,!1);break}else{if(a=e.current.alternate,l&&!Fh(a)){i=ro(e,t,!1),l=!1;continue}if(i===2){if(l=t,e.errorRecoveryDisabledLanes&l)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var c=e;i=Pi;var o=c.current.memoizedState.isDehydrated;if(o&&(hi(c,u).flags|=256),u=ro(c,u,!1),u!==2){if(Fr&&!o){c.errorRecoveryDisabledLanes|=l,_n|=l,i=4;break e}l=pt,pt=i,l!==null&&(pt===null?pt=l:pt.push.apply(pt,l))}i=u}if(l=!1,i!==2)continue}}if(i===1){hi(e,0),Qa(e,t,0,!0);break}e:{switch(n=e,l=i,l){case 0:case 1:throw Error(y(345));case 4:if((t&4194048)!==t)break;case 6:Qa(n,t,St,!Ga);break e;case 2:pt=null;break;case 3:case 5:break;default:throw Error(y(329))}if((t&62914560)===t&&(i=nc+300-Et(),10<i)){if(Qa(n,t,St,!Ga),Vu(n,0,!0)!==0)break e;Ea=t,n.timeoutHandle=Ip(Wd.bind(null,n,a,pt,Ru,Fo,t,St,_n,mi,Ga,l,"Throttled",-0,0),i);break e}Wd(n,a,pt,Ru,Fo,t,St,_n,mi,Ga,l,null,-0,0)}}break}while(!0);oa(e)}function Wd(e,t,a,n,i,l,u,c,o,r,p,h,m,f){if(e.timeoutHandle=-1,h=t.subtreeFlags,h&8192||(h&16785408)===16785408){h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:xa},Tp(t,l,h);var x=(l&62914560)===l?nc-Et():(l&4194048)===l?Ap-Et():0;if(x=Ov(h,x),x!==null){Ea=l,e.cancelPendingCommit=x(Fd.bind(null,e,t,l,a,n,i,u,c,o,p,h,null,m,f)),Qa(e,l,u,!r);return}}Fd(e,t,l,a,n,i,u,c,o)}function Fh(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],l=i.getSnapshot;i=i.value;try{if(!Mt(l(),i))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Qa(e,t,a,n){t&=~Ir,t&=~_n,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var i=t;0<i;){var l=31-zt(i),u=1<<l;n[l]=-1,i&=~u}a!==0&&Uf(e,a,t)}function ic(){return(ie&6)===0?(Tl(0,!1),!1):!0}function Pr(){if($!==null){if(oe===0)var e=$.return;else e=$,_a=Cn=null,Lr(e),li=null,ol=0,e=$;for(;e!==null;)dp(e.alternate,e),e=e.return;$=null}}function hi(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,gv(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Ea=0,Pr(),ge=e,$=a=wa(e.current,null),I=t,oe=0,xt=null,Ga=!1,Si=bl(e,t),Fr=!1,mi=St=Ir=_n=ln=ke=0,pt=Pi=null,Fo=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-zt(n),l=1<<i;t|=e[i],n&=~l}return Aa=t,$u(),a}function Op(e,t){V=null,Y.H=sl,t===wi||t===Iu?(t=Nd(),oe=3):t===Cr?(t=Nd(),oe=4):oe=t===Kr?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,xt=t,$===null&&(ke=1,Cu(e,Lt(t,e.current)))}function Hp(){var e=At.current;return e===null?!0:(I&4194048)===I?jt===null:(I&62914560)===I||(I&536870912)!==0?e===jt:!1}function Rp(){var e=Y.H;return Y.H=sl,e===null?sl:e}function Up(){var e=Y.A;return Y.A=Wh,e}function Uu(){ke=4,Ga||(I&4194048)!==I&&At.current!==null||(Si=!0),(ln&134217727)===0&&(_n&134217727)===0||ge===null||Qa(ge,I,St,!1)}function ro(e,t,a){var n=ie;ie|=2;var i=Rp(),l=Up();(ge!==e||I!==t)&&(Ru=null,hi(e,t)),t=!1;var u=ke;e:do try{if(oe!==0&&$!==null){var c=$,o=xt;switch(oe){case 8:Pr(),u=6;break e;case 3:case 2:case 9:case 6:At.current===null&&(t=!0);var r=oe;if(oe=0,xt=null,ei(e,c,o,r),a&&Si){u=0;break e}break;default:r=oe,oe=0,xt=null,ei(e,c,o,r)}}Ih(),u=ke;break}catch(p){Op(e,p)}while(!0);return t&&e.shellSuspendCounter++,_a=Cn=null,ie=n,Y.H=i,Y.A=l,$===null&&(ge=null,I=0,$u()),u}function Ih(){for(;$!==null;)Bp($)}function Ph(e,t){var a=ie;ie|=2;var n=Rp(),i=Up();ge!==e||I!==t?(Ru=null,Hu=Et()+500,hi(e,t)):Si=bl(e,t);e:do try{if(oe!==0&&$!==null){t=$;var l=xt;t:switch(oe){case 1:oe=0,xt=null,ei(e,t,l,1);break;case 2:case 9:if(zd(l)){oe=0,xt=null,$d(t);break}t=function(){oe!==2&&oe!==9||ge!==e||(oe=7),oa(e)},l.then(t,t);break e;case 3:oe=7;break e;case 4:oe=5;break e;case 7:zd(l)?(oe=0,xt=null,$d(t)):(oe=0,xt=null,ei(e,t,l,7));break;case 5:var u=null;switch($.tag){case 26:u=$.memoizedState;case 5:case 27:var c=$;if(u?nm(u):c.stateNode.complete){oe=0,xt=null;var o=c.sibling;if(o!==null)$=o;else{var r=c.return;r!==null?($=r,lc(r)):$=null}break t}}oe=0,xt=null,ei(e,t,l,5);break;case 6:oe=0,xt=null,ei(e,t,l,6);break;case 8:Pr(),ke=6;break e;default:throw Error(y(462))}}ev();break}catch(p){Op(e,p)}while(!0);return _a=Cn=null,Y.H=n,Y.A=i,ie=a,$!==null?0:(ge=null,I=0,$u(),ke)}function ev(){for(;$!==null&&!Sg();)Bp($)}function Bp(e){var t=sp(e.alternate,e,Aa);e.memoizedProps=e.pendingProps,t===null?lc(e):$=t}function $d(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Gd(a,t,t.pendingProps,t.type,void 0,I);break;case 11:t=Gd(a,t,t.pendingProps,t.type.render,t.ref,I);break;case 5:Lr(t);default:dp(a,t),t=$=d0(t,Aa),t=sp(a,t,Aa)}e.memoizedProps=e.pendingProps,t===null?lc(e):$=t}function ei(e,t,a,n){_a=Cn=null,Lr(t),li=null,ol=0;var i=t.return;try{if(Xh(e,i,t,a,I)){ke=1,Cu(e,Lt(a,e.current)),$=null;return}}catch(l){if(i!==null)throw $=i,l;ke=1,Cu(e,Lt(a,e.current)),$=null;return}t.flags&32768?(P||n===1?e=!0:Si||(I&536870912)!==0?e=!1:(Ga=e=!0,(n===2||n===9||n===3||n===6)&&(n=At.current,n!==null&&n.tag===13&&(n.flags|=16384))),Lp(t,e)):lc(t)}function lc(e){var t=e;do{if((t.flags&32768)!==0){Lp(t,Ga);return}e=t.return;var a=Zh(t.alternate,t,Aa);if(a!==null){$=a;return}if(t=t.sibling,t!==null){$=t;return}$=t=e}while(t!==null);ke===0&&(ke=5)}function Lp(e,t){do{var a=Vh(e.alternate,e);if(a!==null){a.flags&=32767,$=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){$=e;return}$=e=a}while(e!==null);ke=6,$=null}function Fd(e,t,a,n,i,l,u,c,o){e.cancelPendingCommit=null;do uc();while(je!==0);if((ie&6)!==0)throw Error(y(327));if(t!==null){if(t===e.current)throw Error(y(177));if(l=t.lanes|t.childLanes,l|=Er,Og(e,a,l,u,c,o),e===ge&&($=ge=null,I=0),gi=t,Fa=e,Ea=a,Io=l,Po=i,kp=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,iv(xu,function(){return Gp(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=Y.T,Y.T=null,i=le.p,le.p=2,u=ie,ie|=4;try{Kh(e,t,a)}finally{ie=u,le.p=i,Y.T=n}}je=1,qp(),Yp(),jp()}}function qp(){if(je===1){je=0;var e=Fa,t=gi,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=Y.T,Y.T=null;var n=le.p;le.p=2;var i=ie;ie|=4;try{wp(t,e);var l=ir,u=n0(e.containerInfo),c=l.focusedElem,o=l.selectionRange;if(u!==c&&c&&c.ownerDocument&&a0(c.ownerDocument.documentElement,c)){if(o!==null&&Sr(c)){var r=o.start,p=o.end;if(p===void 0&&(p=r),"selectionStart"in c)c.selectionStart=r,c.selectionEnd=Math.min(p,c.value.length);else{var h=c.ownerDocument||document,m=h&&h.defaultView||window;if(m.getSelection){var f=m.getSelection(),x=c.textContent.length,S=Math.min(o.start,x),M=o.end===void 0?S:Math.min(o.end,x);!f.extend&&S>M&&(u=M,M=S,S=u);var d=yd(c,S),s=yd(c,M);if(d&&s&&(f.rangeCount!==1||f.anchorNode!==d.node||f.anchorOffset!==d.offset||f.focusNode!==s.node||f.focusOffset!==s.offset)){var g=h.createRange();g.setStart(d.node,d.offset),f.removeAllRanges(),S>M?(f.addRange(g),f.extend(s.node,s.offset)):(g.setEnd(s.node,s.offset),f.addRange(g))}}}}for(h=[],f=c;f=f.parentNode;)f.nodeType===1&&h.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<h.length;c++){var v=h[c];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}Qu=!!nr,ir=nr=null}finally{ie=i,le.p=n,Y.T=a}}e.current=t,je=2}}function Yp(){if(je===2){je=0;var e=Fa,t=gi,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=Y.T,Y.T=null;var n=le.p;le.p=2;var i=ie;ie|=4;try{vp(e,t.alternate,t)}finally{ie=i,le.p=n,Y.T=a}}je=3}}function jp(){if(je===4||je===3){je=0,Eg();var e=Fa,t=gi,a=Ea,n=kp;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?je=5:(je=0,gi=Fa=null,Xp(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&($a=null),hr(a),t=t.stateNode,Tt&&typeof Tt.onCommitFiberRoot=="function")try{Tt.onCommitFiberRoot(vl,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=Y.T,i=le.p,le.p=2,Y.T=null;try{for(var l=e.onRecoverableError,u=0;u<n.length;u++){var c=n[u];l(c.value,{componentStack:c.stack})}}finally{Y.T=t,le.p=i}}(Ea&3)!==0&&uc(),oa(e),i=e.pendingLanes,(a&261930)!==0&&(i&42)!==0?e===er?el++:(el=0,er=e):el=0,Tl(0,!1)}}function Xp(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,wl(t)))}function uc(){return qp(),Yp(),jp(),Gp()}function Gp(){if(je!==5)return!1;var e=Fa,t=Io;Io=0;var a=hr(Ea),n=Y.T,i=le.p;try{le.p=32>a?32:a,Y.T=null,a=Po,Po=null;var l=Fa,u=Ea;if(je=0,gi=Fa=null,Ea=0,(ie&6)!==0)throw Error(y(331));var c=ie;if(ie|=4,Np(l.current),Ep(l,l.current,u,a),ie=c,Tl(0,!1),Tt&&typeof Tt.onPostCommitFiberRoot=="function")try{Tt.onPostCommitFiberRoot(vl,l)}catch{}return!0}finally{le.p=i,Y.T=n,Xp(e,t)}}function Id(e,t,a){t=Lt(a,t),t=Ko(e.stateNode,t,2),e=Wa(e,t,2),e!==null&&(yl(e,2),oa(e))}function re(e,t,a){if(e.tag===3)Id(e,e,a);else for(;t!==null;){if(t.tag===3){Id(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&($a===null||!$a.has(n))){e=Lt(a,e),a=ip(2),n=Wa(t,a,2),n!==null&&(lp(a,n,t,e),yl(n,2),oa(n));break}}t=t.return}}function so(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new $h;var i=new Set;n.set(t,i)}else i=n.get(t),i===void 0&&(i=new Set,n.set(t,i));i.has(a)||(Fr=!0,i.add(a),e=tv.bind(null,e,t,a),t.then(e,e))}function tv(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,ge===e&&(I&a)===a&&(ke===4||ke===3&&(I&62914560)===I&&300>Et()-nc?(ie&2)===0&&hi(e,0):Ir|=a,mi===I&&(mi=0)),oa(e)}function Qp(e,t){t===0&&(t=Rf()),e=kn(e,t),e!==null&&(yl(e,t),oa(e))}function av(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Qp(e,a)}function nv(e,t){var a=0;switch(e.tag){case 31:case 13:var n=e.stateNode,i=e.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(y(314))}n!==null&&n.delete(t),Qp(e,a)}function iv(e,t){return mr(e,t)}var Bu=null,Xn=null,tr=!1,Lu=!1,fo=!1,Za=0;function oa(e){e!==Xn&&e.next===null&&(Xn===null?Bu=Xn=e:Xn=Xn.next=e),Lu=!0,tr||(tr=!0,uv())}function Tl(e,t){if(!fo&&Lu){fo=!0;do for(var a=!1,n=Bu;n!==null;){if(!t)if(e!==0){var i=n.pendingLanes;if(i===0)var l=0;else{var u=n.suspendedLanes,c=n.pingedLanes;l=(1<<31-zt(42|e)+1)-1,l&=i&~(u&~c),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(a=!0,Pd(n,l))}else l=I,l=Vu(n,n===ge?l:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(l&3)===0||bl(n,l)||(a=!0,Pd(n,l));n=n.next}while(a);fo=!1}}function lv(){Zp()}function Zp(){Lu=tr=!1;var e=0;Za!==0&&mv()&&(e=Za);for(var t=Et(),a=null,n=Bu;n!==null;){var i=n.next,l=Vp(n,t);l===0?(n.next=null,a===null?Bu=i:a.next=i,i===null&&(Xn=a)):(a=n,(e!==0||(l&3)!==0)&&(Lu=!0)),n=i}je!==0&&je!==5||Tl(e,!1),Za!==0&&(Za=0)}function Vp(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,i=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var u=31-zt(l),c=1<<u,o=i[u];o===-1?((c&a)===0||(c&n)!==0)&&(i[u]=Dg(c,t)):o<=t&&(e.expiredLanes|=c),l&=~c}if(t=ge,a=I,a=Vu(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(oe===2||oe===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&Yc(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||bl(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&Yc(n),hr(a)){case 2:case 8:a=Of;break;case 32:a=xu;break;case 268435456:a=Hf;break;default:a=xu}return n=Kp.bind(null,e),a=mr(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&Yc(n),e.callbackPriority=2,e.callbackNode=null,2}function Kp(e,t){if(je!==0&&je!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(uc()&&e.callbackNode!==a)return null;var n=I;return n=Vu(e,e===ge?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(Dp(e,n,t),Vp(e,Et()),e.callbackNode!=null&&e.callbackNode===a?Kp.bind(null,e):null)}function Pd(e,t){if(uc())return null;Dp(e,t,!0)}function uv(){hv(function(){(ie&6)!==0?mr(Df,lv):Zp()})}function es(){if(Za===0){var e=di;e===0&&(e=ql,ql<<=1,(ql&261888)===0&&(ql=256)),Za=e}return Za}function ef(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:nu(""+e)}function tf(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function cv(e,t,a,n,i){if(t==="submit"&&a&&a.stateNode===i){var l=ef((i[gt]||null).action),u=n.submitter;u&&(t=(t=u[gt]||null)?ef(t.formAction):u.getAttribute("formAction"),t!==null&&(l=t,u=null));var c=new Ku("action","action",null,n,i);e.push({event:c,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Za!==0){var o=u?tf(i,u):new FormData(i);Zo(a,{pending:!0,data:o,method:i.method,action:l},null,o)}}else typeof l=="function"&&(c.preventDefault(),o=u?tf(i,u):new FormData(i),Zo(a,{pending:!0,data:o,method:i.method,action:l},l,o))},currentTarget:i}]})}}for(Fl=0;Fl<Oo.length;Fl++)Il=Oo[Fl],af=Il.toLowerCase(),nf=Il[0].toUpperCase()+Il.slice(1),Ft(af,"on"+nf);var Il,af,nf,Fl;Ft(l0,"onAnimationEnd");Ft(u0,"onAnimationIteration");Ft(c0,"onAnimationStart");Ft("dblclick","onDoubleClick");Ft("focusin","onFocus");Ft("focusout","onBlur");Ft(Th,"onTransitionRun");Ft(zh,"onTransitionStart");Ft(Nh,"onTransitionCancel");Ft(o0,"onTransitionEnd");ri("onMouseEnter",["mouseout","mouseover"]);ri("onMouseLeave",["mouseout","mouseover"]);ri("onPointerEnter",["pointerout","pointerover"]);ri("onPointerLeave",["pointerout","pointerover"]);Nn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Nn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Nn("onBeforeInput",["compositionend","keypress","textInput","paste"]);Nn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Nn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Nn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var dl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ov=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(dl));function Jp(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],i=n.event;n=n.listeners;e:{var l=void 0;if(t)for(var u=n.length-1;0<=u;u--){var c=n[u],o=c.instance,r=c.currentTarget;if(c=c.listener,o!==l&&i.isPropagationStopped())break e;l=c,i.currentTarget=r;try{l(i)}catch(p){wu(p)}i.currentTarget=null,l=o}else for(u=0;u<n.length;u++){if(c=n[u],o=c.instance,r=c.currentTarget,c=c.listener,o!==l&&i.isPropagationStopped())break e;l=c,i.currentTarget=r;try{l(i)}catch(p){wu(p)}i.currentTarget=null,l=o}}}}function W(e,t){var a=t[To];a===void 0&&(a=t[To]=new Set);var n=e+"__bubble";a.has(n)||(Wp(t,e,2,!1),a.add(n))}function po(e,t,a){var n=0;t&&(n|=4),Wp(a,e,n,t)}var Pl="_reactListening"+Math.random().toString(36).slice(2);function ts(e){if(!e[Pl]){e[Pl]=!0,Yf.forEach(function(a){a!=="selectionchange"&&(ov.has(a)||po(a,!1,e),po(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Pl]||(t[Pl]=!0,po("selectionchange",!1,t))}}function Wp(e,t,a,n){switch(om(t)){case 2:var i=Uv;break;case 8:i=Bv;break;default:i=ls}a=i.bind(null,t,a,e),i=void 0,!ko||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),n?i!==void 0?e.addEventListener(t,a,{capture:!0,passive:i}):e.addEventListener(t,a,!0):i!==void 0?e.addEventListener(t,a,{passive:i}):e.addEventListener(t,a,!1)}function mo(e,t,a,n,i){var l=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var u=n.tag;if(u===3||u===4){var c=n.stateNode.containerInfo;if(c===i)break;if(u===4)for(u=n.return;u!==null;){var o=u.tag;if((o===3||o===4)&&u.stateNode.containerInfo===i)return;u=u.return}for(;c!==null;){if(u=Zn(c),u===null)return;if(o=u.tag,o===5||o===6||o===26||o===27){n=l=u;continue e}c=c.parentNode}}n=n.return}Jf(function(){var r=l,p=yr(a),h=[];e:{var m=r0.get(e);if(m!==void 0){var f=Ku,x=e;switch(e){case"keypress":if(lu(a)===0)break e;case"keydown":case"keyup":f=nh;break;case"focusin":x="focus",f=Zc;break;case"focusout":x="blur",f=Zc;break;case"beforeblur":case"afterblur":f=Zc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=sd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=Zg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=uh;break;case l0:case u0:case c0:f=Jg;break;case o0:f=oh;break;case"scroll":case"scrollend":f=Gg;break;case"wheel":f=sh;break;case"copy":case"cut":case"paste":f=$g;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=fd;break;case"toggle":case"beforetoggle":f=fh}var S=(t&4)!==0,M=!S&&(e==="scroll"||e==="scrollend"),d=S?m!==null?m+"Capture":null:m;S=[];for(var s=r,g;s!==null;){var v=s;if(g=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||g===null||d===null||(v=nl(s,d),v!=null&&S.push(fl(s,v,g))),M)break;s=s.return}0<S.length&&(m=new f(m,x,null,a,p),h.push({event:m,listeners:S}))}}if((t&7)===0){e:{if(m=e==="mouseover"||e==="pointerover",f=e==="mouseout"||e==="pointerout",m&&a!==Ao&&(x=a.relatedTarget||a.fromElement)&&(Zn(x)||x[yi]))break e;if((f||m)&&(m=p.window===p?p:(m=p.ownerDocument)?m.defaultView||m.parentWindow:window,f?(x=a.relatedTarget||a.toElement,f=r,x=x?Zn(x):null,x!==null&&(M=hl(x),S=x.tag,x!==M||S!==5&&S!==27&&S!==6)&&(x=null)):(f=null,x=r),f!==x)){if(S=sd,v="onMouseLeave",d="onMouseEnter",s="mouse",(e==="pointerout"||e==="pointerover")&&(S=fd,v="onPointerLeave",d="onPointerEnter",s="pointer"),M=f==null?m:Yi(f),g=x==null?m:Yi(x),m=new S(v,s+"leave",f,a,p),m.target=M,m.relatedTarget=g,v=null,Zn(p)===r&&(S=new S(d,s+"enter",x,a,p),S.target=g,S.relatedTarget=M,v=S),M=v,f&&x)t:{for(S=rv,d=f,s=x,g=0,v=d;v;v=S(v))g++;v=0;for(var b=s;b;b=S(b))v++;for(;0<g-v;)d=S(d),g--;for(;0<v-g;)s=S(s),v--;for(;g--;){if(d===s||s!==null&&d===s.alternate){S=d;break t}d=S(d),s=S(s)}S=null}else S=null;f!==null&&lf(h,m,f,S,!1),x!==null&&M!==null&&lf(h,M,x,S,!0)}}e:{if(m=r?Yi(r):window,f=m.nodeName&&m.nodeName.toLowerCase(),f==="select"||f==="input"&&m.type==="file")var k=hd;else if(gd(m))if(e0)k=wh;else{k=xh;var E=yh}else f=m.nodeName,!f||f.toLowerCase()!=="input"||m.type!=="checkbox"&&m.type!=="radio"?r&&br(r.elementType)&&(k=hd):k=_h;if(k&&(k=k(e,r))){Pf(h,k,a,p);break e}E&&E(e,m,r),e==="focusout"&&r&&m.type==="number"&&r.memoizedProps.value!=null&&Mo(m,"number",m.value)}switch(E=r?Yi(r):window,e){case"focusin":(gd(E)||E.contentEditable==="true")&&(Jn=E,Co=r,Zi=null);break;case"focusout":Zi=Co=Jn=null;break;case"mousedown":Do=!0;break;case"contextmenu":case"mouseup":case"dragend":Do=!1,xd(h,a,p);break;case"selectionchange":if(Eh)break;case"keydown":case"keyup":xd(h,a,p)}var R;if(wr)e:{switch(e){case"compositionstart":var A="onCompositionStart";break e;case"compositionend":A="onCompositionEnd";break e;case"compositionupdate":A="onCompositionUpdate";break e}A=void 0}else Kn?Ff(e,a)&&(A="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(A="onCompositionStart");A&&($f&&a.locale!=="ko"&&(Kn||A!=="onCompositionStart"?A==="onCompositionEnd"&&Kn&&(R=Wf()):(Xa=p,xr="value"in Xa?Xa.value:Xa.textContent,Kn=!0)),E=qu(r,A),0<E.length&&(A=new dd(A,e,null,a,p),h.push({event:A,listeners:E}),R?A.data=R:(R=If(a),R!==null&&(A.data=R)))),(R=mh?gh(e,a):hh(e,a))&&(A=qu(r,"onBeforeInput"),0<A.length&&(E=new dd("onBeforeInput","beforeinput",null,a,p),h.push({event:E,listeners:A}),E.data=R)),cv(h,e,r,a,p)}Jp(h,t)})}function fl(e,t,a){return{instance:e,listener:t,currentTarget:a}}function qu(e,t){for(var a=t+"Capture",n=[];e!==null;){var i=e,l=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||l===null||(i=nl(e,a),i!=null&&n.unshift(fl(e,i,l)),i=nl(e,t),i!=null&&n.push(fl(e,i,l))),e.tag===3)return n;e=e.return}return[]}function rv(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function lf(e,t,a,n,i){for(var l=t._reactName,u=[];a!==null&&a!==n;){var c=a,o=c.alternate,r=c.stateNode;if(c=c.tag,o!==null&&o===n)break;c!==5&&c!==26&&c!==27||r===null||(o=r,i?(r=nl(a,l),r!=null&&u.unshift(fl(a,r,o))):i||(r=nl(a,l),r!=null&&u.push(fl(a,r,o)))),a=a.return}u.length!==0&&e.push({event:t,listeners:u})}var sv=/\r\n?/g,dv=/\u0000|\uFFFD/g;function uf(e){return(typeof e=="string"?e:""+e).replace(sv,`
`).replace(dv,"")}function $p(e,t){return t=uf(t),uf(e)===t}function de(e,t,a,n,i,l){switch(a){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||si(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&si(e,""+n);break;case"className":Xl(e,"class",n);break;case"tabIndex":Xl(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Xl(e,a,n);break;case"style":Kf(e,n,l);break;case"data":if(t!=="object"){Xl(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=nu(""+n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(a==="formAction"?(t!=="input"&&de(e,t,"name",i.name,i,null),de(e,t,"formEncType",i.formEncType,i,null),de(e,t,"formMethod",i.formMethod,i,null),de(e,t,"formTarget",i.formTarget,i,null)):(de(e,t,"encType",i.encType,i,null),de(e,t,"method",i.method,i,null),de(e,t,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=nu(""+n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=xa);break;case"onScroll":n!=null&&W("scroll",e);break;case"onScrollEnd":n!=null&&W("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(y(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(y(60));e.innerHTML=a}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=nu(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""+n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":W("beforetoggle",e),W("toggle",e),au(e,"popover",n);break;case"xlinkActuate":fa(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":fa(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":fa(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":fa(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":fa(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":fa(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":fa(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":fa(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":fa(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":au(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=jg.get(a)||a,au(e,a,n))}}function ar(e,t,a,n,i,l){switch(a){case"style":Kf(e,n,l);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(y(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(y(60));e.innerHTML=a}}break;case"children":typeof n=="string"?si(e,n):(typeof n=="number"||typeof n=="bigint")&&si(e,""+n);break;case"onScroll":n!=null&&W("scroll",e);break;case"onScrollEnd":n!=null&&W("scrollend",e);break;case"onClick":n!=null&&(e.onclick=xa);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!jf.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),t=a.slice(2,i?a.length-7:void 0),l=e[gt]||null,l=l!=null?l[a]:null,typeof l=="function"&&e.removeEventListener(t,l,i),typeof n=="function")){typeof l!="function"&&l!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,n,i);break e}a in e?e[a]=n:n===!0?e.setAttribute(a,""):au(e,a,n)}}}function Pe(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":W("error",e),W("load",e);var n=!1,i=!1,l;for(l in a)if(a.hasOwnProperty(l)){var u=a[l];if(u!=null)switch(l){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(y(137,t));default:de(e,t,l,u,a,null)}}i&&de(e,t,"srcSet",a.srcSet,a,null),n&&de(e,t,"src",a.src,a,null);return;case"input":W("invalid",e);var c=l=u=i=null,o=null,r=null;for(n in a)if(a.hasOwnProperty(n)){var p=a[n];if(p!=null)switch(n){case"name":i=p;break;case"type":u=p;break;case"checked":o=p;break;case"defaultChecked":r=p;break;case"value":l=p;break;case"defaultValue":c=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(y(137,t));break;default:de(e,t,n,p,a,null)}}Qf(e,l,c,o,r,u,i,!1);return;case"select":W("invalid",e),n=u=l=null;for(i in a)if(a.hasOwnProperty(i)&&(c=a[i],c!=null))switch(i){case"value":l=c;break;case"defaultValue":u=c;break;case"multiple":n=c;default:de(e,t,i,c,a,null)}t=l,a=u,e.multiple=!!n,t!=null?ai(e,!!n,t,!1):a!=null&&ai(e,!!n,a,!0);return;case"textarea":W("invalid",e),l=i=n=null;for(u in a)if(a.hasOwnProperty(u)&&(c=a[u],c!=null))switch(u){case"value":n=c;break;case"defaultValue":i=c;break;case"children":l=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(y(91));break;default:de(e,t,u,c,a,null)}Vf(e,n,i,l);return;case"option":for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null)&&(o==="selected"?e.selected=n&&typeof n!="function"&&typeof n!="symbol":de(e,t,o,n,a,null));return;case"dialog":W("beforetoggle",e),W("toggle",e),W("cancel",e),W("close",e);break;case"iframe":case"object":W("load",e);break;case"video":case"audio":for(n=0;n<dl.length;n++)W(dl[n],e);break;case"image":W("error",e),W("load",e);break;case"details":W("toggle",e);break;case"embed":case"source":case"link":W("error",e),W("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(r in a)if(a.hasOwnProperty(r)&&(n=a[r],n!=null))switch(r){case"children":case"dangerouslySetInnerHTML":throw Error(y(137,t));default:de(e,t,r,n,a,null)}return;default:if(br(t)){for(p in a)a.hasOwnProperty(p)&&(n=a[p],n!==void 0&&ar(e,t,p,n,a,void 0));return}}for(c in a)a.hasOwnProperty(c)&&(n=a[c],n!=null&&de(e,t,c,n,a,null))}function fv(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,l=null,u=null,c=null,o=null,r=null,p=null;for(f in a){var h=a[f];if(a.hasOwnProperty(f)&&h!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":o=h;default:n.hasOwnProperty(f)||de(e,t,f,null,n,h)}}for(var m in n){var f=n[m];if(h=a[m],n.hasOwnProperty(m)&&(f!=null||h!=null))switch(m){case"type":l=f;break;case"name":i=f;break;case"checked":r=f;break;case"defaultChecked":p=f;break;case"value":u=f;break;case"defaultValue":c=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(y(137,t));break;default:f!==h&&de(e,t,m,f,n,h)}}No(e,u,c,o,r,p,l,i);return;case"select":f=u=c=m=null;for(l in a)if(o=a[l],a.hasOwnProperty(l)&&o!=null)switch(l){case"value":break;case"multiple":f=o;default:n.hasOwnProperty(l)||de(e,t,l,null,n,o)}for(i in n)if(l=n[i],o=a[i],n.hasOwnProperty(i)&&(l!=null||o!=null))switch(i){case"value":m=l;break;case"defaultValue":c=l;break;case"multiple":u=l;default:l!==o&&de(e,t,i,l,n,o)}t=c,a=u,n=f,m!=null?ai(e,!!a,m,!1):!!n!=!!a&&(t!=null?ai(e,!!a,t,!0):ai(e,!!a,a?[]:"",!1));return;case"textarea":f=m=null;for(c in a)if(i=a[c],a.hasOwnProperty(c)&&i!=null&&!n.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:de(e,t,c,null,n,i)}for(u in n)if(i=n[u],l=a[u],n.hasOwnProperty(u)&&(i!=null||l!=null))switch(u){case"value":m=i;break;case"defaultValue":f=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(y(91));break;default:i!==l&&de(e,t,u,i,n,l)}Zf(e,m,f);return;case"option":for(var x in a)m=a[x],a.hasOwnProperty(x)&&m!=null&&!n.hasOwnProperty(x)&&(x==="selected"?e.selected=!1:de(e,t,x,null,n,m));for(o in n)m=n[o],f=a[o],n.hasOwnProperty(o)&&m!==f&&(m!=null||f!=null)&&(o==="selected"?e.selected=m&&typeof m!="function"&&typeof m!="symbol":de(e,t,o,m,n,f));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in a)m=a[S],a.hasOwnProperty(S)&&m!=null&&!n.hasOwnProperty(S)&&de(e,t,S,null,n,m);for(r in n)if(m=n[r],f=a[r],n.hasOwnProperty(r)&&m!==f&&(m!=null||f!=null))switch(r){case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(y(137,t));break;default:de(e,t,r,m,n,f)}return;default:if(br(t)){for(var M in a)m=a[M],a.hasOwnProperty(M)&&m!==void 0&&!n.hasOwnProperty(M)&&ar(e,t,M,void 0,n,m);for(p in n)m=n[p],f=a[p],!n.hasOwnProperty(p)||m===f||m===void 0&&f===void 0||ar(e,t,p,m,n,f);return}}for(var d in a)m=a[d],a.hasOwnProperty(d)&&m!=null&&!n.hasOwnProperty(d)&&de(e,t,d,null,n,m);for(h in n)m=n[h],f=a[h],!n.hasOwnProperty(h)||m===f||m==null&&f==null||de(e,t,h,m,n,f)}function cf(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function pv(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],l=i.transferSize,u=i.initiatorType,c=i.duration;if(l&&c&&cf(u)){for(u=0,c=i.responseEnd,n+=1;n<a.length;n++){var o=a[n],r=o.startTime;if(r>c)break;var p=o.transferSize,h=o.initiatorType;p&&cf(h)&&(o=o.responseEnd,u+=p*(o<c?1:(c-r)/(o-r)))}if(--n,t+=8*(l+u)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var nr=null,ir=null;function Yu(e){return e.nodeType===9?e:e.ownerDocument}function of(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Fp(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function lr(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var go=null;function mv(){var e=window.event;return e&&e.type==="popstate"?e===go?!1:(go=e,!0):(go=null,!1)}var Ip=typeof setTimeout=="function"?setTimeout:void 0,gv=typeof clearTimeout=="function"?clearTimeout:void 0,rf=typeof Promise=="function"?Promise:void 0,hv=typeof queueMicrotask=="function"?queueMicrotask:typeof rf<"u"?function(e){return rf.resolve(null).then(e).catch(vv)}:Ip;function vv(e){setTimeout(function(){throw e})}function cn(e){return e==="head"}function sf(e,t){var a=t,n=0;do{var i=a.nextSibling;if(e.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){e.removeChild(i),bi(t);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")tl(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,tl(a);for(var l=a.firstChild;l;){var u=l.nextSibling,c=l.nodeName;l[xl]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&l.rel.toLowerCase()==="stylesheet"||a.removeChild(l),l=u}}else a==="body"&&tl(e.ownerDocument.body);a=i}while(a);bi(t)}function df(e,t){var a=e;e=0;do{var n=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=n}while(a)}function ur(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ur(a),vr(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function bv(e,t,a,n){for(;e.nodeType===1;){var i=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[xl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var l=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=Xt(e.nextSibling),e===null)break}return null}function yv(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Xt(e.nextSibling),e===null))return null;return e}function Pp(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Xt(e.nextSibling),e===null))return null;return e}function cr(e){return e.data==="$?"||e.data==="$~"}function or(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function xv(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function Xt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var rr=null;function ff(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Xt(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function pf(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function em(e,t,a){switch(t=Yu(a),e){case"html":if(e=t.documentElement,!e)throw Error(y(452));return e;case"head":if(e=t.head,!e)throw Error(y(453));return e;case"body":if(e=t.body,!e)throw Error(y(454));return e;default:throw Error(y(451))}}function tl(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);vr(e)}var Gt=new Map,mf=new Set;function ju(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ka=le.d;le.d={f:_v,r:wv,D:Sv,C:Ev,L:Tv,m:zv,X:Mv,S:Nv,M:Av};function _v(){var e=ka.f(),t=ic();return e||t}function wv(e){var t=xi(e);t!==null&&t.tag===5&&t.type==="form"?K0(t):ka.r(e)}var Ei=typeof document>"u"?null:document;function tm(e,t,a){var n=Ei;if(n&&typeof t=="string"&&t){var i=Bt(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),mf.has(i)||(mf.add(i),e={rel:e,crossOrigin:a,href:t},n.querySelector(i)===null&&(t=n.createElement("link"),Pe(t,"link",e),Ve(t),n.head.appendChild(t)))}}function Sv(e){ka.D(e),tm("dns-prefetch",e,null)}function Ev(e,t){ka.C(e,t),tm("preconnect",e,t)}function Tv(e,t,a){ka.L(e,t,a);var n=Ei;if(n&&e&&t){var i='link[rel="preload"][as="'+Bt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+Bt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+Bt(a.imageSizes)+'"]')):i+='[href="'+Bt(e)+'"]';var l=i;switch(t){case"style":l=vi(e);break;case"script":l=Ti(e)}Gt.has(l)||(e=we({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Gt.set(l,e),n.querySelector(i)!==null||t==="style"&&n.querySelector(zl(l))||t==="script"&&n.querySelector(Nl(l))||(t=n.createElement("link"),Pe(t,"link",e),Ve(t),n.head.appendChild(t)))}}function zv(e,t){ka.m(e,t);var a=Ei;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+Bt(n)+'"][href="'+Bt(e)+'"]',l=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=Ti(e)}if(!Gt.has(l)&&(e=we({rel:"modulepreload",href:e},t),Gt.set(l,e),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Nl(l)))return}n=a.createElement("link"),Pe(n,"link",e),Ve(n),a.head.appendChild(n)}}}function Nv(e,t,a){ka.S(e,t,a);var n=Ei;if(n&&e){var i=ti(n).hoistableStyles,l=vi(e);t=t||"default";var u=i.get(l);if(!u){var c={loading:0,preload:null};if(u=n.querySelector(zl(l)))c.loading=5;else{e=we({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Gt.get(l))&&as(e,a);var o=u=n.createElement("link");Ve(o),Pe(o,"link",e),o._p=new Promise(function(r,p){o.onload=r,o.onerror=p}),o.addEventListener("load",function(){c.loading|=1}),o.addEventListener("error",function(){c.loading|=2}),c.loading|=4,pu(u,t,n)}u={type:"stylesheet",instance:u,count:1,state:c},i.set(l,u)}}}function Mv(e,t){ka.X(e,t);var a=Ei;if(a&&e){var n=ti(a).hoistableScripts,i=Ti(e),l=n.get(i);l||(l=a.querySelector(Nl(i)),l||(e=we({src:e,async:!0},t),(t=Gt.get(i))&&ns(e,t),l=a.createElement("script"),Ve(l),Pe(l,"link",e),a.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(i,l))}}function Av(e,t){ka.M(e,t);var a=Ei;if(a&&e){var n=ti(a).hoistableScripts,i=Ti(e),l=n.get(i);l||(l=a.querySelector(Nl(i)),l||(e=we({src:e,async:!0,type:"module"},t),(t=Gt.get(i))&&ns(e,t),l=a.createElement("script"),Ve(l),Pe(l,"link",e),a.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(i,l))}}function gf(e,t,a,n){var i=(i=Va.current)?ju(i):null;if(!i)throw Error(y(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=vi(a.href),a=ti(i).hoistableStyles,n=a.get(t),n||(n={type:"style",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=vi(a.href);var l=ti(i).hoistableStyles,u=l.get(e);if(u||(i=i.ownerDocument||i,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,u),(l=i.querySelector(zl(e)))&&!l._p&&(u.instance=l,u.state.loading=5),Gt.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Gt.set(e,a),l||kv(i,e,a,u.state))),t&&n===null)throw Error(y(528,""));return u}if(t&&n!==null)throw Error(y(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Ti(a),a=ti(i).hoistableScripts,n=a.get(t),n||(n={type:"script",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(y(444,e))}}function vi(e){return'href="'+Bt(e)+'"'}function zl(e){return'link[rel="stylesheet"]['+e+"]"}function am(e){return we({},e,{"data-precedence":e.precedence,precedence:null})}function kv(e,t,a,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),Pe(t,"link",a),Ve(t),e.head.appendChild(t))}function Ti(e){return'[src="'+Bt(e)+'"]'}function Nl(e){return"script[async]"+e}function hf(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+Bt(a.href)+'"]');if(n)return t.instance=n,Ve(n),n;var i=we({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),Ve(n),Pe(n,"style",i),pu(n,a.precedence,e),t.instance=n;case"stylesheet":i=vi(a.href);var l=e.querySelector(zl(i));if(l)return t.state.loading|=4,t.instance=l,Ve(l),l;n=am(a),(i=Gt.get(i))&&as(n,i),l=(e.ownerDocument||e).createElement("link"),Ve(l);var u=l;return u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),Pe(l,"link",n),t.state.loading|=4,pu(l,a.precedence,e),t.instance=l;case"script":return l=Ti(a.src),(i=e.querySelector(Nl(l)))?(t.instance=i,Ve(i),i):(n=a,(i=Gt.get(l))&&(n=we({},a),ns(n,i)),e=e.ownerDocument||e,i=e.createElement("script"),Ve(i),Pe(i,"link",n),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(y(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,pu(n,a.precedence,e));return t.instance}function pu(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,l=i,u=0;u<n.length;u++){var c=n[u];if(c.dataset.precedence===t)l=c;else if(l!==i)break}l?l.parentNode.insertBefore(e,l.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function as(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function ns(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var mu=null;function vf(e,t,a){if(mu===null){var n=new Map,i=mu=new Map;i.set(a,n)}else i=mu,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),i=0;i<a.length;i++){var l=a[i];if(!(l[xl]||l[$e]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var u=l.getAttribute(t)||"";u=e+u;var c=n.get(u);c?c.push(l):n.set(u,[l])}}return n}function bf(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Cv(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function nm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Dv(e,t,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=vi(n.href),l=t.querySelector(zl(i));if(l){t=l._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Xu.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=l,Ve(l);return}l=t.ownerDocument||t,n=am(n),(i=Gt.get(i))&&as(n,i),l=l.createElement("link"),Ve(l);var u=l;u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),Pe(l,"link",n),a.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Xu.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var ho=0;function Ov(e,t){return e.stylesheets&&e.count===0&&gu(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var n=setTimeout(function(){if(e.stylesheets&&gu(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+t);0<e.imgBytes&&ho===0&&(ho=62500*pv());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&gu(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>ho?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function Xu(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)gu(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Gu=null;function gu(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Gu=new Map,t.forEach(Hv,e),Gu=null,Xu.call(e))}function Hv(e,t){if(!(t.state.loading&4)){var a=Gu.get(e);if(a)var n=a.get(null);else{a=new Map,Gu.set(e,a);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<i.length;l++){var u=i[l];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(a.set(u.dataset.precedence,u),n=u)}n&&a.set(null,n)}i=t.instance,u=i.getAttribute("data-precedence"),l=a.get(u)||n,l===n&&a.set(null,i),a.set(u,i),this.count++,n=Xu.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),l?l.parentNode.insertBefore(i,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var pl={$$typeof:ya,Provider:null,Consumer:null,_currentValue:vn,_currentValue2:vn,_threadCount:0};function Rv(e,t,a,n,i,l,u,c,o){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=jc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jc(0),this.hiddenUpdates=jc(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=l,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function im(e,t,a,n,i,l,u,c,o,r,p,h){return e=new Rv(e,t,a,u,o,r,p,h,c),t=1,l===!0&&(t|=24),l=wt(3,null,null,t),e.current=l,l.stateNode=e,t=Ar(),t.refCount++,e.pooledCache=t,t.refCount++,l.memoizedState={element:n,isDehydrated:a,cache:t},Dr(l),e}function lm(e){return e?(e=Fn,e):Fn}function um(e,t,a,n,i,l){i=lm(i),n.context===null?n.context=i:n.pendingContext=i,n=Ja(t),n.payload={element:a},l=l===void 0?null:l,l!==null&&(n.callback=l),a=Wa(e,n,t),a!==null&&(mt(a,e,t),Ki(a,e,t))}function yf(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function is(e,t){yf(e,t),(e=e.alternate)&&yf(e,t)}function cm(e){if(e.tag===13||e.tag===31){var t=kn(e,67108864);t!==null&&mt(t,e,67108864),is(e,67108864)}}function xf(e){if(e.tag===13||e.tag===31){var t=Nt();t=gr(t);var a=kn(e,t);a!==null&&mt(a,e,t),is(e,t)}}var Qu=!0;function Uv(e,t,a,n){var i=Y.T;Y.T=null;var l=le.p;try{le.p=2,ls(e,t,a,n)}finally{le.p=l,Y.T=i}}function Bv(e,t,a,n){var i=Y.T;Y.T=null;var l=le.p;try{le.p=8,ls(e,t,a,n)}finally{le.p=l,Y.T=i}}function ls(e,t,a,n){if(Qu){var i=sr(n);if(i===null)mo(e,t,n,Zu,a),_f(e,n);else if(qv(i,e,t,a,n))n.stopPropagation();else if(_f(e,n),t&4&&-1<Lv.indexOf(e)){for(;i!==null;){var l=xi(i);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var u=mn(l.pendingLanes);if(u!==0){var c=l;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var o=1<<31-zt(u);c.entanglements[1]|=o,u&=~o}oa(l),(ie&6)===0&&(Hu=Et()+500,Tl(0,!1))}}break;case 31:case 13:c=kn(l,2),c!==null&&mt(c,l,2),ic(),is(l,2)}if(l=sr(n),l===null&&mo(e,t,n,Zu,a),l===i)break;i=l}i!==null&&n.stopPropagation()}else mo(e,t,n,null,a)}}function sr(e){return e=yr(e),us(e)}var Zu=null;function us(e){if(Zu=null,e=Zn(e),e!==null){var t=hl(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=Nf(t),e!==null)return e;e=null}else if(a===31){if(e=Mf(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Zu=e,null}function om(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Tg()){case Df:return 2;case Of:return 8;case xu:case zg:return 32;case Hf:return 268435456;default:return 32}default:return 32}}var dr=!1,Ia=null,Pa=null,en=null,ml=new Map,gl=new Map,Ya=[],Lv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function _f(e,t){switch(e){case"focusin":case"focusout":Ia=null;break;case"dragenter":case"dragleave":Pa=null;break;case"mouseover":case"mouseout":en=null;break;case"pointerover":case"pointerout":ml.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":gl.delete(t.pointerId)}}function Ui(e,t,a,n,i,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:l,targetContainers:[i]},t!==null&&(t=xi(t),t!==null&&cm(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function qv(e,t,a,n,i){switch(t){case"focusin":return Ia=Ui(Ia,e,t,a,n,i),!0;case"dragenter":return Pa=Ui(Pa,e,t,a,n,i),!0;case"mouseover":return en=Ui(en,e,t,a,n,i),!0;case"pointerover":var l=i.pointerId;return ml.set(l,Ui(ml.get(l)||null,e,t,a,n,i)),!0;case"gotpointercapture":return l=i.pointerId,gl.set(l,Ui(gl.get(l)||null,e,t,a,n,i)),!0}return!1}function rm(e){var t=Zn(e.target);if(t!==null){var a=hl(t);if(a!==null){if(t=a.tag,t===13){if(t=Nf(a),t!==null){e.blockedOn=t,nd(e.priority,function(){xf(a)});return}}else if(t===31){if(t=Mf(a),t!==null){e.blockedOn=t,nd(e.priority,function(){xf(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function hu(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=sr(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);Ao=n,a.target.dispatchEvent(n),Ao=null}else return t=xi(a),t!==null&&cm(t),e.blockedOn=a,!1;t.shift()}return!0}function wf(e,t,a){hu(e)&&a.delete(t)}function Yv(){dr=!1,Ia!==null&&hu(Ia)&&(Ia=null),Pa!==null&&hu(Pa)&&(Pa=null),en!==null&&hu(en)&&(en=null),ml.forEach(wf),gl.forEach(wf)}function eu(e,t){e.blockedOn===t&&(e.blockedOn=null,dr||(dr=!0,Xe.unstable_scheduleCallback(Xe.unstable_NormalPriority,Yv)))}var tu=null;function Sf(e){tu!==e&&(tu=e,Xe.unstable_scheduleCallback(Xe.unstable_NormalPriority,function(){tu===e&&(tu=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],i=e[t+2];if(typeof n!="function"){if(us(n||a)===null)continue;break}var l=xi(a);l!==null&&(e.splice(t,3),t-=3,Zo(l,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function bi(e){function t(o){return eu(o,e)}Ia!==null&&eu(Ia,e),Pa!==null&&eu(Pa,e),en!==null&&eu(en,e),ml.forEach(t),gl.forEach(t);for(var a=0;a<Ya.length;a++){var n=Ya[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<Ya.length&&(a=Ya[0],a.blockedOn===null);)rm(a),a.blockedOn===null&&Ya.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],l=a[n+1],u=i[gt]||null;if(typeof l=="function")u||Sf(a);else if(u){var c=null;if(l&&l.hasAttribute("formAction")){if(i=l,u=l[gt]||null)c=u.formAction;else if(us(i)!==null)continue}else c=u.action;typeof c=="function"?a[n+1]=c:(a.splice(n,3),n-=3),Sf(a)}}}function sm(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(u){return i=u})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function cs(e){this._internalRoot=e}cc.prototype.render=cs.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(y(409));var a=t.current,n=Nt();um(a,n,e,t,null,null)};cc.prototype.unmount=cs.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;um(e.current,2,null,e,null,null),ic(),t[yi]=null}};function cc(e){this._internalRoot=e}cc.prototype.unstable_scheduleHydration=function(e){if(e){var t=qf();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Ya.length&&t!==0&&t<Ya[a].priority;a++);Ya.splice(a,0,e),a===0&&rm(e)}};var Ef=Tf.version;if(Ef!=="19.2.4")throw Error(y(527,Ef,"19.2.4"));le.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(y(188)):(e=Object.keys(e).join(","),Error(y(268,e)));return e=bg(t),e=e!==null?Af(e):null,e=e===null?null:e.stateNode,e};var jv={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:Y,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Bi=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Bi.isDisabled&&Bi.supportsFiber))try{vl=Bi.inject(jv),Tt=Bi}catch{}var Bi;oc.createRoot=function(e,t){if(!zf(e))throw Error(y(299));var a=!1,n="",i=tp,l=ap,u=np;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=im(e,1,!1,null,null,a,n,null,i,l,u,sm),e[yi]=t.current,ts(e),new cs(t)};oc.hydrateRoot=function(e,t,a){if(!zf(e))throw Error(y(299));var n=!1,i="",l=tp,u=ap,c=np,o=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(l=a.onUncaughtError),a.onCaughtError!==void 0&&(u=a.onCaughtError),a.onRecoverableError!==void 0&&(c=a.onRecoverableError),a.formState!==void 0&&(o=a.formState)),t=im(e,1,!0,t,a??null,n,i,o,l,u,c,sm),t.context=lm(null),a=t.current,n=Nt(),n=gr(n),i=Ja(n),i.callback=null,Wa(a,i,n),a=n,t.current.lanes=a,yl(t,a),oa(t),e[yi]=t.current,ts(e),new cc(t)};oc.version="19.2.4"});var mm=ta((gy,pm)=>{"use strict";function fm(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(fm)}catch(e){console.error(e)}}fm(),pm.exports=dm()});var hm=ta(rc=>{"use strict";var Xv=Symbol.for("react.transitional.element"),Gv=Symbol.for("react.fragment");function gm(e,t,a){var n=null;if(a!==void 0&&(n=""+a),t.key!==void 0&&(n=""+t.key),"key"in t){a={};for(var i in t)i!=="key"&&(a[i]=t[i])}else a=t;return t=a.ref,{$$typeof:Xv,type:e,key:n,ref:t!==void 0?t:null,props:a}}rc.Fragment=Gv;rc.jsx=gm;rc.jsxs=gm});var ue=ta((vy,vm)=>{"use strict";vm.exports=hm()});var Ca=X(at()),Ym=X(mm());var bm=X(at()),vt=X(ue());function sc({tone:e="neutral",size:t="sm",dot:a,live:n,icon:i,count:l,max:u=99,className:c,children:o,...r}){let p=Qv.includes(e)?e:"neutral",h=t==="md"?"md":"sm",m=typeof l=="number"&&Number.isFinite(l),f=m?null:n||a?"dot":i!=null&&i!==!1?"icon":null;return!m&&!f&&(o==null||o===!1||o==="")?null:(0,vt.jsxs)(vt.Fragment,{children:[(0,vt.jsx)("style",{href:"ui-badge-clean",precedence:"default",children:Wv}),(0,vt.jsxs)("span",{className:["ui-bdgc",c].filter(Boolean).join(" "),"data-tone":p,"data-size":h,"data-count":m?"":void 0,"data-lead":f??void 0,...r,children:[f==="dot"&&(0,vt.jsx)("span",{className:"ui-bdgc__dot","data-live":n?"":void 0,"aria-hidden":"true"}),f==="icon"&&(0,vt.jsx)("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:(0,vt.jsx)(Kv,{icon:i})}),m?Zv(l,u):(0,vt.jsx)("span",{className:"ui-bdgc__label",children:o})]})]})}var Qv=["neutral","info","success","warning","danger","purple"],Zv=(e,t)=>{let a=Math.max(0,Math.floor(e)),n=Math.max(0,Math.floor(Number.isFinite(t)?t:99)),i=l=>new Intl.NumberFormat().format(l);return a>n?`${i(n)}+`:i(a)},Vv=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Kv({icon:e}){return Vv(e)?(0,vt.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...n}],i)=>(0,bm.createElement)(t,{...n,key:String(a??i),..."strokeWidth"in n?{strokeWidth:Jv}:null}))}):(0,vt.jsx)(vt.Fragment,{children:e})}var Jv=2,Wv=`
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
`;var Qt=X(at()),bt=X(ue());function yt({variant:e="primary",size:t="md",loading:a=!1,icon:n,iconRight:i,children:l,className:u,disabled:c,onClick:o,onPointerEnter:r,type:p="button",ref:h,...m}){let f=typeof l=="string"?l:void 0,x=l!=null&&l!==!1&&l!=="",S=!x&&!!(n||i),M=$v.includes(e)?e:"primary",d=Fv.includes(t)?t:"md",s=(0,Qt.useRef)(null),g=(0,Qt.useRef)(0),[v,b]=(0,Qt.useState)(!1);(0,Qt.useEffect)(()=>b(!0),[]);let k=f??"label",E=a&&n?"spinner":xm(n),R=xm(i),A=`${k}|${E}|${R}`,D=(0,Qt.useRef)(A);return(0,Qt.useLayoutEffect)(()=>{let B=s.current;if(!B)return;let J=B.getBoundingClientRect().width,ae=g.current,se=D.current!==A;g.current=J,D.current=A,!(!se||!ae||Math.abs(ae-J)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||B.animate([{width:`${ae}px`},{width:`${J}px`}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),(0,bt.jsxs)(bt.Fragment,{children:[(0,bt.jsx)("style",{href:"ui-button-clean",precedence:"default",children:eb}),(0,bt.jsxs)("button",{type:p,className:["ui-buttonc",u].filter(Boolean).join(" "),"data-variant":M,"data-size":d,"data-loading":a||void 0,"data-icon-only":S||void 0,"data-icon-left":!S&&!!n||void 0,"data-icon-right":!S&&!!i||void 0,"data-ready":v||void 0,ref:B=>{s.current=B,typeof h=="function"?h(B):h&&(h.current=B)},disabled:c,"aria-busy":a||void 0,"aria-disabled":a||void 0,onClick:B=>{if(a){B.preventDefault();return}o?.(B)},onPointerEnter:B=>{let J=B.currentTarget.querySelector(".ui-buttonc__label");J&&f&&!m.title&&(J.title=J.scrollWidth>J.clientWidth+1?f:""),r?.(B)},...m,children:[n&&(0,bt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:ym,children:a?(0,bt.jsx)(Iv,{}):n},`icon-${E}`),x&&(0,bt.jsx)("span",{className:"ui-buttonc__label","data-text":f,dir:"auto",children:l},`label-${k}`),i&&(0,bt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:ym,children:i},`icon-right-${R}`)]})]})}var $v=["primary","secondary","ghost","destructive"],Fv=["sm","md","lg"],ym=e=>{e.target instanceof HTMLImageElement&&(e.target.style.visibility="hidden")},Iv=()=>(0,bt.jsxs)("svg",{className:"ui-buttonc__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[(0,bt.jsx)("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),(0,bt.jsx)("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),os=new WeakMap,Pv=1;function xm(e){if(!(0,Qt.isValidElement)(e)||typeof e.type=="string")return 0;let t=e.type;return os.has(t)||os.set(t,Pv++),os.get(t)}var eb=`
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
`;var ct=X(ue());function dc({as:e="div",interactive:t,selected:a,className:n,children:i,...l}){let u=["div","section","article","li"].includes(e)?e:"div";return(0,ct.jsxs)(ct.Fragment,{children:[(0,ct.jsx)("style",{href:"ui-card-clean",precedence:"default",children:tb}),(0,ct.jsx)(u,{className:["ui-crdc",n].filter(Boolean).join(" "),"data-interactive":t?"":void 0,"data-selected":a?"":void 0,...l,children:i})]})}function fc({title:e,description:t,icon:a,action:n,titleAs:i="h3",className:l,children:u,...c}){let o=["h2","h3","h4","p"].includes(i)?i:"h3",r=p=>p!=null&&p!==!1&&p!=="";return(0,ct.jsxs)("div",{className:["ui-crdc__head",l].filter(Boolean).join(" "),...c,children:[r(a)&&(0,ct.jsx)("span",{className:"ui-crdc__icon",children:a}),(0,ct.jsxs)("div",{className:"ui-crdc__titles",children:[r(e)&&(0,ct.jsx)(o,{className:"ui-crdc__title",children:e}),r(t)&&(0,ct.jsx)("p",{className:"ui-crdc__desc",children:t}),u]}),r(n)&&(0,ct.jsx)("div",{className:"ui-crdc__action",children:n})]})}function Ml({className:e,...t}){return(0,ct.jsx)("div",{className:["ui-crdc__body",e].filter(Boolean).join(" "),...t})}function rs({className:e,...t}){return(0,ct.jsx)("div",{className:["ui-crdc__foot",e].filter(Boolean).join(" "),...t})}var tb=`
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
`;var Zt=X(at()),qe=X(ue());function Sm({code:e,language:t,filename:a,showLineNumbers:n=!1,highlightLines:i,wrap:l=!1,maxHeight:u,copyable:c=!0,onCopy:o,className:r,style:p}){let h=typeof e=="string"?e:e==null?"":String(e),m=h.replace(/\r\n?/g,`
`).replace(/\n$/,""),f=ib(t),x=(0,Zt.useMemo)(()=>rb(ob(m,f)),[m,f]),S=(0,Zt.useMemo)(()=>new Set(Array.isArray(i)?i:[]),[i]),M=a||lb(t),d=(0,Zt.useRef)(null),[s,g]=(0,Zt.useState)(!1),[v,b]=(0,Zt.useState)(!1);(0,Zt.useLayoutEffect)(()=>{let A=d.current;if(!A)return;let D=()=>g(A.scrollWidth>A.clientWidth+1||A.scrollHeight>A.clientHeight+1);D();let B=new ResizeObserver(D);return B.observe(A),A.firstElementChild&&B.observe(A.firstElementChild),()=>B.disconnect()},[m,l,u,n]),(0,Zt.useEffect)(()=>{if(!v)return;let A=window.setTimeout(()=>b(!1),1400);return()=>window.clearTimeout(A)},[v]);let k=()=>sb(h).then(A=>{A&&(b(!0),o?.(h))}),E=!!M||c,R=String(x.length).length;return(0,qe.jsxs)("figure",{className:["ui-codec",r].filter(Boolean).join(" "),"data-wrap":l||void 0,"data-numbers":n||void 0,style:{...p,"--ui-codec-digits":R},children:[(0,qe.jsx)("style",{href:"ui-code-block-clean",precedence:"default",children:db}),E&&(0,qe.jsxs)("figcaption",{className:"ui-codec__head",children:[(0,qe.jsx)("span",{className:"ui-codec__label",dir:"auto",title:M||void 0,children:M}),c&&(0,qe.jsxs)("button",{type:"button",className:"ui-codec__copy","data-copied":v||void 0,"aria-label":v?"Copied":"Copy code",title:v?"Copied":"Copy code",onClick:k,children:[(0,qe.jsxs)("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,qe.jsx)("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),(0,qe.jsx)("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),(0,qe.jsx)("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,qe.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),c&&(0,qe.jsx)("span",{className:"ui-codec__sr",role:"status",children:v?"Copied":""}),(0,qe.jsx)("div",{ref:d,className:"ui-codec__scroll",style:u!=null?{maxHeight:u}:void 0,tabIndex:s?0:void 0,role:s?"region":void 0,"aria-label":s?`${M||"Code"}, code`:void 0,children:(0,qe.jsx)("pre",{className:"ui-codec__pre",dir:"ltr",children:(0,qe.jsx)("code",{className:"ui-codec__code",children:x.map((A,D)=>(0,qe.jsxs)("span",{className:"ui-codec__line","data-marked":S.has(D+1)||void 0,children:[n&&(0,qe.jsx)("span",{className:"ui-codec__ln","aria-hidden":"true",children:D+1}),(0,qe.jsx)("span",{className:"ui-codec__text",children:A.map(([B,J],ae)=>B?(0,qe.jsx)("span",{className:`ui-codec__t-${B}`,children:J},ae):J)})]},D))})})})]})}var ab={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},nb={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},ib=e=>e?ab[e.toLowerCase()]??null:null,lb=e=>e?nb[e.toLowerCase()]??e:"",ss="(?![\\s\\S])",_m=`\\/\\*[\\s\\S]*?(?:\\*\\/|${ss})`,ub={js:[["com",`\\/\\/[^\\n]*|${_m}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${_m}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${ss})|'''[\\s\\S]*?(?:'''|${ss})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},wm=new Map;function cb(e){let t=wm.get(e);if(!t){let a=ub[e];t={re:new RegExp(a.map(([,n])=>`(${n})`).join("|"),"gm"),kinds:a.map(([n])=>n)},wm.set(e,t)}return t}function ob(e,t){if(!t||!e)return[[null,e]];let{re:a,kinds:n}=cb(t);a.lastIndex=0;let i=[],l=0,u;for(;u=a.exec(e);){if(!u[0]){a.lastIndex++;continue}u.index>l&&i.push([null,e.slice(l,u.index)]);let c=u.findIndex((o,r)=>r>0&&o!==void 0);i.push([n[c-1]??null,u[0]]),l=u.index+u[0].length}return l<e.length&&i.push([null,e.slice(l)]),i}function rb(e){let t=[[]];for(let[a,n]of e)n.split(`
`).forEach((i,l)=>{l&&t.push([]),i&&t[t.length-1].push([a,i])});return t}async function sb(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(t),t.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return t.remove(),a}}var db=`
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
`;var Te=X(at()),Je=X(ue());function mc({open:e,defaultOpen:t,onOpenChange:a,trigger:n,title:i,description:l,size:u="md",width:c,initialFocus:o,contained:r,children:p,footer:h,closeOnBackdrop:m=!0,closeButton:f=!0,closeLabel:x="Close",...S}){let[M,d,s]=pb(e,t,a);return(0,Je.jsxs)(Je.Fragment,{children:[mb(n,M,d,s),(0,Je.jsx)(fb,{...S,open:M,onDismiss:()=>d(!1),title:i,description:l,size:u,width:c,initialFocus:o,contained:r,closeOnBackdrop:m,opener:s,close:f?{label:x,onClick:()=>d(!1)}:void 0,footer:h,children:p})]})}var fs=200;function fb({open:e,onDismiss:t,title:a,description:n,size:i="md",width:l,initialFocus:u,contained:c,closeOnBackdrop:o,opener:r,alert:p,busy:h,close:m,footer:f,children:x,className:S,style:M,...d}){let s=(0,Te.useId)(),g=`${s}-title`,v=`${s}-desc`,b=(0,Te.useRef)(null),k=(0,Te.useRef)(null),E=(0,Te.useRef)(t);E.current=t;let R=(0,Te.useRef)(h);R.current=h;let A=(0,Te.useRef)(e),[D,B]=(0,Te.useState)(e),[J,ae]=(0,Te.useState)(!1),[se,Ne]=(0,Te.useState)(e);e!==se&&(Ne(e),e?(B(!0),ae(!1)):D&&ae(!0)),(0,Te.useEffect)(()=>{if(!J)return;let z=window.setTimeout(()=>{B(!1),ae(!1)},Em()?0:fs);return()=>window.clearTimeout(z)},[J]),(0,Te.useLayoutEffect)(()=>{let z=b.current;if(!D||!z)return;let U=r.current??document.activeElement;r.current=null;let L=!c;z.open||(L?z.showModal():z.show()),L&&vb(),(L||!A.current)&&(u?.current??z.querySelector("[data-autofocus]")??ds(z.querySelector(".ui-dlgc__body"))??ds(z.querySelector(".ui-dlgc__foot"))??ds(z)??k.current)?.focus({preventScroll:!0}),A.current=!1;let F=!1,pe=0,Me=O=>{let K=O instanceof Element?O.closest('[aria-expanded="true"], :popover-open'):null;return!!K&&K!==z&&z.contains(K)},be=O=>{if(O.preventDefault(),F){F=!1;return}R.current||E.current()},_=()=>{if(!z.open){if(!R.current)return E.current();L?z.showModal():z.show()}},C=O=>{if(O.key==="Escape"){if(Me(O.target)){F=!0,window.clearTimeout(pe),pe=window.setTimeout(()=>F=!1);return}O.stopPropagation(),!L&&!O.defaultPrevented&&be(O)}O.key==="Tab"&&!L&&hb(O,z)};return z.addEventListener("cancel",be),z.addEventListener("close",_),z.addEventListener("keydown",C),()=>{window.clearTimeout(pe),z.removeEventListener("cancel",be),z.removeEventListener("close",_),z.removeEventListener("keydown",C);let O=z.contains(document.activeElement);z.open&&z.close(),L&&bb();let K=document.activeElement;U?.isConnected&&(O||!K||K===document.body)&&U.focus({preventScroll:!0})}},[D]);let H=(0,Te.useRef)(!1),q=z=>{let U=H.current&&z.target===z.currentTarget;if(H.current=!1,!(!U||J)){if(o&&!h)return E.current();Em()||k.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!D)return null;let ne=l!=null?{"--ui-dlgc-w":typeof l=="number"?`${l}px`:l}:void 0;return(0,Je.jsxs)("dialog",{...d,ref:b,className:["ui-dlgc",S].filter(Boolean).join(" "),style:M,role:p?"alertdialog":d.role,"aria-modal":c?!0:void 0,"aria-labelledby":g,"aria-describedby":pc(n)?v:d["aria-describedby"],"aria-busy":h||void 0,"data-contained":c||void 0,"data-leaving":J||void 0,onPointerDown:z=>H.current=z.target===z.currentTarget,onClick:q,children:[(0,Je.jsx)("style",{href:"ui-dialog-clean",precedence:"default",children:yb}),(0,Je.jsxs)("div",{ref:k,className:"ui-dlgc__panel","data-size":i,"data-alert":p||void 0,tabIndex:-1,style:ne,children:[(0,Je.jsxs)("div",{className:"ui-dlgc__head",children:[(0,Je.jsxs)("div",{className:"ui-dlgc__heading",children:[(0,Je.jsx)("h2",{className:"ui-dlgc__title",id:g,children:a}),pc(n)&&(0,Je.jsx)("p",{className:"ui-dlgc__desc",id:v,children:n})]}),m&&(0,Je.jsx)("button",{type:"button",className:"ui-dlgc__close","aria-label":m.label,title:m.label,onClick:m.onClick,children:(0,Je.jsx)("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:(0,Je.jsx)("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),pc(x)&&(0,Je.jsx)("div",{className:"ui-dlgc__body",children:x}),pc(f)&&(0,Je.jsx)("div",{className:"ui-dlgc__foot",children:f})]})]})}function pb(e,t,a){let[n,i]=(0,Te.useState)(t??!1),l=(0,Te.useRef)(null),u=e!==void 0,c=u?e:n;return[c,r=>{r!==c&&(u||i(r),a?.(r))},l]}function mb(e,t,a,n){return(0,Te.isValidElement)(e)?(0,Te.cloneElement)(e,{"aria-haspopup":"dialog","aria-expanded":t,onClick:i=>{e.props.onClick?.(i),!i.defaultPrevented&&(n.current=i.currentTarget,a(!0))}}):null}var pc=e=>e!=null&&typeof e!="boolean"&&e!=="",Em=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,gb="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",Tm=e=>e?[...e.querySelectorAll(gb)].filter(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0):[],ds=e=>Tm(e)[0]??null;function hb(e,t){let a=Tm(t);if(!a.length)return e.preventDefault();let n=a[0],i=a[a.length-1],l=document.activeElement,u=!l||!a.includes(l);e.shiftKey&&(l===n||u)?(e.preventDefault(),i.focus()):!e.shiftKey&&(l===i||u)&&(e.preventDefault(),n.focus())}var ps=0,Al=null;function vb(){if(ps++>0)return;let e=document.documentElement,t=window.innerWidth-e.clientWidth;Al={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",t>0&&(e.style.scrollbarGutter="stable")}function bb(){if(--ps>0||!Al)return;ps=0;let e=document.documentElement;e.style.overflow=Al.overflow,e.style.scrollbarGutter=Al.gutter,Al=null}var yb=`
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
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${fs}ms ease both; }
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
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${fs}ms cubic-bezier(0.4, 0, 1, 1) both; }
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
`;var zm=X(at()),Vt=X(ue());function gc({keys:e,size:t="sm",platform:a,className:n,children:i,...l}){let u=zb(),c=a==="mac"||a==="other"?a:u,r=(e==null?[]:(typeof e=="string"?[e]:[...e]).filter(p=>typeof p=="string"&&p.trim()!=="")).map(p=>Sb(p,c));return!r.length&&(i==null||i===!1||i==="")?null:(0,Vt.jsxs)(Vt.Fragment,{children:[(0,Vt.jsx)("style",{href:"ui-kbd-clean",precedence:"default",children:Nb}),(0,Vt.jsx)("kbd",{className:["ui-kbdc",n].filter(Boolean).join(" "),"data-size":t==="md"?"md":"sm","data-os":c,...l,children:r.length?(0,Vt.jsxs)(Vt.Fragment,{children:[(0,Vt.jsx)("span",{className:"ui-kbdc__keys","aria-hidden":"true",children:r.map((p,h)=>(0,Vt.jsx)("span",{className:"ui-kbdc__key","data-glyph":p.glyph?"":void 0,children:p.label},h))}),(0,Vt.jsx)("span",{className:"ui-kbdc__sr",children:r.map(p=>p.spoken).join(" ")})]}):i})]})}var xb={mod:{mac:"\u2318",other:"Ctrl",spoken:["Command","Control"],glyph:!0},cmd:{mac:"\u2318",other:"\u2318",spoken:["Command","Command"],glyph:!0},ctrl:{mac:"\u2303",other:"Ctrl",spoken:["Control","Control"],glyph:!0},alt:{mac:"\u2325",other:"Alt",spoken:["Option","Alt"],glyph:!0},shift:{mac:"\u21E7",other:"Shift",spoken:["Shift","Shift"],glyph:!0},enter:{mac:"\u21B5",other:"Enter",spoken:["Return","Enter"],glyph:!0},esc:{mac:"Esc",other:"Esc",spoken:["Escape","Escape"]},tab:{mac:"Tab",other:"Tab",spoken:["Tab","Tab"]},space:{mac:"Space",other:"Space",spoken:["Space","Space"]},backspace:{mac:"\u232B",other:"Backspace",spoken:["Delete","Backspace"],glyph:!0},delete:{mac:"\u2326",other:"Del",spoken:["Forward delete","Delete"],glyph:!0},up:{mac:"\u2191",other:"\u2191",spoken:["Up arrow","Up arrow"],glyph:!0},down:{mac:"\u2193",other:"\u2193",spoken:["Down arrow","Down arrow"],glyph:!0},left:{mac:"\u2190",other:"\u2190",spoken:["Left arrow","Left arrow"],glyph:!0},right:{mac:"\u2192",other:"\u2192",spoken:["Right arrow","Right arrow"],glyph:!0},pageup:{mac:"PgUp",other:"PgUp",spoken:["Page up","Page up"]},pagedown:{mac:"PgDn",other:"PgDn",spoken:["Page down","Page down"]},home:{mac:"Home",other:"Home",spoken:["Home","Home"]},end:{mac:"End",other:"End",spoken:["End","End"]}},_b={command:"cmd",meta:"cmd","\u2318":"cmd",control:"ctrl",option:"alt",opt:"alt",return:"enter",escape:"esc",del:"delete",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right",pgup:"pageup",pgdn:"pagedown"},wb={".":"Period",",":"Comma","/":"Slash","\\":"Backslash","?":"Question mark","[":"Left bracket","]":"Right bracket","-":"Minus","+":"Plus","=":"Equals",";":"Semicolon","'":"Quote","`":"Backtick"},Sb=(e,t)=>{let a=e.trim(),n=_b[a.toLowerCase()]??a.toLowerCase(),i=xb[n];if(i){let u=t==="mac",c=u?i.mac:i.other;return{label:c,spoken:i.spoken[u?0:1],glyph:!!i.glyph&&c.length===1}}let l=a.length===1?a.toUpperCase():a;return{label:l,spoken:wb[a]??l,glyph:!1}},Eb=()=>()=>{},Tb=()=>{if(typeof navigator>"u")return!1;let e=navigator;return/mac|iphone|ipad|ipod/i.test(e.userAgentData?.platform||e.platform||e.userAgent||"")},zb=()=>(0,zm.useSyncExternalStore)(Eb,Tb,()=>!1)?"mac":"other",Nb=`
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
`;var ot=X(at()),He=X(ue());function Nm({value:e,defaultValue:t=null,onValueChange:a,min:n,max:i,step:l=1,largeStep:u,unit:c,prefix:o,locale:r,formatOptions:p,label:h,hint:m,error:f,optional:x=!1,size:S="md",className:M,inputClassName:d,id:s,name:g,form:v,disabled:b,readOnly:k,placeholder:E,onKeyDown:R,onBlur:A,ref:D,"aria-describedby":B,...J}){let ae=(0,ot.useId)(),se=s??`${ae}-input`,Ne=`${ae}-message`,H=(0,ot.useRef)(null),[q,ne]=(0,ot.useState)(t),z=e!==void 0,U=z?e:q,L=U!=null&&Number.isFinite(U)?U:null,[F,pe]=(0,ot.useState)(null),Me=l>0&&Number.isFinite(l)?l:1,be=u&&u>0?u:Me*10,_=n??-1/0,C=i??1/0,O=(0,ot.useMemo)(()=>{try{return new Intl.NumberFormat(r,p)}catch{return new Intl.NumberFormat(void 0,p)}},[r,p]),K=p?.style==="percent",G=(0,ot.useMemo)(()=>kb(O),[O]),te=F??(L===null?"":O.format(L)),Qe=!!f||J["aria-invalid"]===!0||J["aria-invalid"]==="true",Pt=hc(f)?f:hc(m)?m:null,Dn=Mb.includes(S)?S:"md",N=h==null&&!J["aria-label"]&&!J["aria-labelledby"]&&typeof E=="string"?E:void 0,Q=j=>Math.min(C,Math.max(_,j)),me=j=>{z||ne(j),j!==L&&a?.(j)},sa=j=>{let ce=j.replace(/[\s  ]/g,"");if(ce==="")return null;G.group&&(ce=ce.split(G.group).join("")),G.decimal!=="."&&(ce=ce.split(G.decimal).join("."));let Ye=/^[-−]|[-−]$|^\(.*\)$/.test(ce);if(ce=ce.replace(/[^\d.]/g,""),ce===""||ce==="."||(ce.match(/\./g)?.length??0)>1)return NaN;let dn=Number(ce)*(Ye?-1:1);return K?dn/100:dn},rn=()=>{if(F===null)return;let j=sa(F);if(pe(null),j===null)return me(null);Number.isFinite(j)&&me(Q(ms(j,Me)))},rt=(j,ce=Me)=>{if(b||k)return;let Ye=F!==null?sa(F):L,dn=Ye!==null&&Number.isFinite(Ye)?Ye:null,Dl=Number.isFinite(_)?_:0,On;if(dn===null)On=Q(Number.isFinite(_)?_:0);else if(ce!==Me)On=Q(ms(Dl+Math.round((dn+j*ce-Dl)/Me)*Me,Me));else{let ws=(dn-Dl)/ce,Qm=j>0?Math.floor(ws+1e-9)+1:Math.ceil(ws-1e-9)-1;On=Q(ms(Dl+Qm*ce,ce))}if(pe(null),On===dn){F!==null&&me(On);return}me(On),gs(H.current,j)},Ct=L!==null&&L<=_,sn=L!==null&&L>=C,ea=(0,ot.useRef)(null),Da=()=>{ea.current&&window.clearTimeout(ea.current.timer),ea.current=null},_c=(0,ot.useRef)(rt);_c.current=rt;let Xm=j=>{Da(),_c.current(j);let ce=Ye=>{ea.current={dir:j,timer:window.setTimeout(()=>{_c.current(j),ce(Ye>=400?120:Math.max(40,Ye*.9))},Ye)}};ce(400)};(0,ot.useEffect)(()=>Da,[]),(0,ot.useEffect)(()=>{ea.current&&(ea.current.dir>0&&sn||ea.current.dir<0&&Ct)&&Da()},[sn,Ct]);let xs=typeof c=="string"?c:"",Gm=L===null?void 0:`${typeof o=="string"?o:""}${O.format(L)}${xs?` ${xs}`:""}`,_s=j=>{let ce=b||k||(j>0?sn:Ct);return(0,He.jsx)("button",{type:"button",className:"ui-nmic__step",tabIndex:-1,"aria-label":j>0?"Increase":"Decrease","aria-controls":se,"aria-disabled":ce||void 0,disabled:b,onPointerDown:Ye=>{Ye.button===0&&(Ye.preventDefault(),ce||Xm(j))},onPointerUp:Da,onPointerLeave:Da,onPointerCancel:Da,onContextMenu:Ye=>Ye.preventDefault(),onClick:Ye=>{Ye.detail===0&&!ce&&rt(j)},children:j>0?(0,He.jsx)(Db,{}):(0,He.jsx)(Cb,{})})};return(0,He.jsxs)("div",{className:["ui-nmic",M].filter(Boolean).join(" "),"data-size":Dn,"data-invalid":Qe||void 0,"data-disabled":b||void 0,"data-readonly":k||void 0,children:[(0,He.jsx)("style",{href:"ui-number-input-clean",precedence:"default",children:Ob}),h!=null&&(0,He.jsxs)("div",{className:"ui-nmic__head",children:[(0,He.jsx)("label",{className:"ui-nmic__label",htmlFor:se,children:h}),x&&(0,He.jsx)("span",{className:"ui-nmic__optional",children:"Optional"})]}),(0,He.jsxs)("div",{className:"ui-nmic__box",onPointerDown:j=>{j.target===H.current||j.target.closest("button")||(j.preventDefault(),H.current?.focus())},children:[o!=null&&(0,He.jsx)("span",{className:"ui-nmic__affix","data-side":"start",children:o}),(0,He.jsx)("input",{...J,ref:j=>{H.current=j,typeof D=="function"?D(j):D&&(D.current=j)},id:se,className:["ui-nmic__input",d].filter(Boolean).join(" "),type:"text",inputMode:_<0?"text":!Number.isInteger(Me)||G.decimals||K?"decimal":"numeric",role:"spinbutton",autoComplete:"off",autoCorrect:"off",spellCheck:!1,value:te,placeholder:E,disabled:b,readOnly:k,form:v,"aria-label":J["aria-label"]??N,"aria-valuenow":L??void 0,"aria-valuemin":Number.isFinite(_)?_:void 0,"aria-valuemax":Number.isFinite(C)?C:void 0,"aria-valuetext":Gm,"aria-invalid":Qe||void 0,"aria-describedby":[B,Pt?Ne:null].filter(Boolean).join(" ")||void 0,style:{width:`calc(${Math.max(2,(te||E||"").length)}ch + 2px)`,...J.style},onChange:j=>pe(j.target.value.replace(Ab,"")),onBlur:j=>{rn(),A?.(j)},onKeyDown:j=>{if(R?.(j),j.defaultPrevented||j.nativeEvent.isComposing)return;let ce={ArrowUp:()=>rt(1),ArrowDown:()=>rt(-1),PageUp:()=>rt(1,be),PageDown:()=>rt(-1,be),Enter:()=>rn(),Escape:()=>pe(null)};Number.isFinite(_)&&(ce.Home=()=>(pe(null),me(_),gs(H.current,-1))),Number.isFinite(C)&&(ce.End=()=>(pe(null),me(C),gs(H.current,1)));let Ye=ce[j.key];!Ye||k||j.key==="Escape"&&F===null||(j.key!=="Enter"&&j.preventDefault(),Ye())}}),c!=null&&(0,He.jsx)("span",{className:"ui-nmic__affix","data-side":"end",children:c}),(0,He.jsxs)("span",{className:"ui-nmic__steps",children:[_s(-1),_s(1)]})]}),g&&(0,He.jsx)("input",{type:"hidden",name:g,form:v,value:L??"",disabled:b}),Pt&&(0,He.jsx)("p",{className:"ui-nmic__message",id:Ne,dir:"auto","aria-live":hc(f)?"polite":void 0,children:Pt},hc(f)?"error":"hint")]})}var Mb=["sm","md","lg"],Ab=/[^\d.,'’\s  \-−%]/g,hc=e=>e!=null&&typeof e!="boolean"&&e!=="";function kb(e){let t=e.formatToParts(-12345.6789);return{group:t.find(a=>a.type==="group")?.value??"",decimal:t.find(a=>a.type==="decimal")?.value??".",decimals:(e.resolvedOptions().minimumFractionDigits??0)>0}}function ms(e,t){let a=Math.max(10,(String(t).split(".")[1]??"").length);return Number(e.toFixed(Math.min(a,15)))}function gs(e,t){!e||typeof e.animate!="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||e.animate([{transform:`translateY(${t*5}px)`,opacity:.35,filter:"blur(1.5px)"},{transform:"none",opacity:1,filter:"none"}],{duration:220,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function Cb(){return(0,He.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,He.jsx)("path",{d:"M20 12H4"})})}function Db(){return(0,He.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,He.jsx)("path",{d:"M12 4v16M20 12H4"})})}var Ob=`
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
`;var et=X(at()),on=X(ue());function Am({orientation:e="vertical",type:t="hover",fade:a=!1,maxHeight:n,viewportRef:i,onScroll:l,className:u,style:c,children:o,"aria-label":r,"aria-labelledby":p,ref:h,...m}){let f=(0,et.useRef)(null),x=(0,et.useRef)(null),S=(0,et.useRef)(null),M=(0,et.useRef)({y:null,x:null}),d=(0,et.useRef)(0),s=(0,et.useRef)(null),[g,v]=(0,et.useState)(!1),b=e!=="horizontal",k=e!=="vertical",E=(0,et.useCallback)(()=>{let H=x.current,q=f.current;if(!H||!q)return;let ne=getComputedStyle(q),z=ne.direction==="rtl",U=parseFloat(ne.getPropertyValue("--ui-sac-fade"))||24,L={y:b&&H.scrollHeight-H.clientHeight>1,x:k&&H.scrollWidth-H.clientWidth>1};for(let F of["y","x"]){q.toggleAttribute(`data-scroll-${F}`,L[F]);let pe=M.current[F],Me=pe?.parentElement;if(!L[F]||!pe||!Me)continue;let be=F==="y"?H.clientHeight:H.clientWidth,_=F==="y"?H.scrollHeight:H.scrollWidth,C=Math.abs(F==="y"?H.scrollTop:H.scrollLeft),O=F==="y"?Me.clientHeight:Me.clientWidth,K=Math.max(Math.min(24,O),Math.round(O*be/_)),G=_-be>0?(O-K)*Math.min(C,_-be)/(_-be):0;F==="y"?(pe.style.height=`${K}px`,pe.style.transform=`translate3d(0, ${G}px, 0)`):(pe.style.width=`${K}px`,pe.style.transform=`translate3d(${z?-G:G}px, 0, 0)`);let te=_-be-C;q.style.setProperty(`--ui-sac-${F}-start`,`${Math.min(C,U)}px`),q.style.setProperty(`--ui-sac-${F}-end`,`${Math.min(Math.max(te,0),U)}px`)}L.y||(q.style.setProperty("--ui-sac-y-start","0px"),q.style.setProperty("--ui-sac-y-end","0px")),L.x||(q.style.setProperty("--ui-sac-x-start","0px"),q.style.setProperty("--ui-sac-x-end","0px")),v(L.x||L.y)},[k,b]);(0,et.useLayoutEffect)(()=>{if(E(),typeof ResizeObserver>"u")return;let H=new ResizeObserver(()=>E());return x.current&&H.observe(x.current),S.current&&H.observe(S.current),()=>H.disconnect()},[E]),(0,et.useEffect)(()=>()=>window.clearTimeout(d.current),[]);let R=H=>{E();let q=f.current;q&&(q.setAttribute("data-scrolling",""),window.clearTimeout(d.current),d.current=window.setTimeout(()=>q.removeAttribute("data-scrolling"),800)),l?.(H)},A=H=>q=>{let ne=x.current,z=M.current[H],U=z?.parentElement;if(q.button!==0||!ne||!z||!U)return;q.preventDefault(),q.stopPropagation();let L=U.getBoundingClientRect(),F=H==="y"?L.height/(U.offsetHeight||1):L.width/(U.offsetWidth||1),pe=H==="y"?U.clientHeight:U.clientWidth,Me=H==="y"?z.offsetHeight:z.offsetWidth,be=H==="y"?ne.scrollHeight-ne.clientHeight:ne.scrollWidth-ne.clientWidth;s.current={axis:H,from:H==="y"?q.clientY:q.clientX,start:H==="y"?ne.scrollTop:ne.scrollLeft,per:be/Math.max(1,pe-Me)/(F||1)},z.setPointerCapture(q.pointerId),f.current?.setAttribute("data-dragging","")},D=H=>{let q=s.current,ne=x.current;if(!q||!ne)return;let z=((q.axis==="y"?H.clientY:H.clientX)-q.from)*q.per;q.axis==="y"?ne.scrollTop=q.start+z:ne.scrollLeft=q.start+z},B=()=>{s.current=null,f.current?.removeAttribute("data-dragging")},J=H=>q=>{let ne=x.current,z=M.current[H];if(q.button!==0||!ne||!z||q.target===z)return;q.preventDefault();let U=z.getBoundingClientRect(),L=H==="y"?q.clientY<U.top:getComputedStyle(ne).direction==="rtl"?q.clientX>U.right:q.clientX<U.left,F=(H==="y"?ne.clientHeight:ne.clientWidth)*.9*(L?-1:1),pe=H==="x"&&getComputedStyle(ne).direction==="rtl"?-1:1,Me=!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;ne.scrollBy({[H==="y"?"top":"left"]:F*pe,behavior:Me?"smooth":"auto"})},ae=(0,et.useCallback)(H=>{x.current=H,Mm(i,H)},[i]),se=(0,et.useCallback)(H=>{f.current=H,Mm(h,H)},[h]),Ne=H=>(0,on.jsx)("div",{className:"ui-sac__bar","data-axis":H,"aria-hidden":"true",onPointerDown:J(H),children:(0,on.jsx)("div",{className:"ui-sac__thumb",ref:q=>{M.current[H]=q},onPointerDown:A(H),onPointerMove:D,onPointerUp:B,onPointerCancel:B,onLostPointerCapture:B})});return(0,on.jsxs)("div",{ref:se,className:["ui-sac",u].filter(Boolean).join(" "),"data-orientation":e,"data-type":t,"data-fade":a?"":void 0,style:n!=null?{maxHeight:n,...c}:c,...m,children:[(0,on.jsx)("style",{href:"ui-scroll-area-clean",precedence:"default",children:Hb}),(0,on.jsx)("div",{ref:ae,className:"ui-sac__viewport",tabIndex:g?0:void 0,role:r||p?"region":void 0,"aria-label":r,"aria-labelledby":p,onScroll:R,children:(0,on.jsx)("div",{ref:S,className:"ui-sac__content",children:o})}),b&&Ne("y"),k&&Ne("x")]})}function Mm(e,t){typeof e=="function"?e(t):e&&(e.current=t)}var Hb=`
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
`;var Ge=X(at()),kt=X(ue());function km({options:e,value:t,defaultValue:a,onChange:n,size:i="md",variant:l="buttons",fullWidth:u=!1,kind:c="radio",disabled:o=!1,"aria-label":r,"aria-labelledby":p,className:h}){let m=(0,Ge.useMemo)(()=>{let _=new Set;return(Array.isArray(e)?e:[]).filter(C=>!C||C.value==null||_.has(String(C.value))?!1:(_.add(String(C.value)),!0))},[e]),f=i==="sm"||i==="lg"?i:"md",x=l==="tray"||l==="underline"?l:"buttons",[S,M]=(0,Ge.useState)(()=>a??m.find(_=>!_.disabled)?.value),d=t!==void 0?t:S,s=(0,Ge.useRef)(null),g=(0,Ge.useRef)(null),v=(0,Ge.useRef)(null),b=(0,Ge.useRef)(null),k=(0,Ge.useRef)(d);k.current=d;let E=(0,Ge.useRef)(!1),R=(0,Ge.useRef)(0),A=(0,Ge.useRef)(void 0),D=(0,Ge.useRef)(null),B=()=>Array.from(v.current?.querySelectorAll(":scope > .ui-segc__opt")??[]),J=m.findIndex(_=>_.value===d),ae=J>=0?J:m.findIndex(_=>!_.disabled),se=_=>{let C=m.find(O=>O.value===_);!C||C.disabled||o||_===k.current||(k.current=_,t===void 0&&M(_),n?.(_))},Ne=()=>{let _=B();if(!_.length||!v.current)return;let C=getComputedStyle(_[0]),O=parseFloat(C.paddingLeft)+parseFloat(C.paddingRight),K=_.map(G=>G.firstElementChild.offsetWidth+O);u?(v.current.style.setProperty("--ui-segc-min",`${Math.max(...K)}px`),_.forEach(G=>G.style.width="")):_.forEach((G,te)=>G.style.width=`${K[te]}px`)},H=_=>{let C=v.current,O=b.current;if(!C||!O)return;let K=C.querySelector(":scope > .ui-segc__opt[data-active]");if(!K||!K.offsetWidth){O.style.opacity="0";return}let G=K.offsetLeft,te=K.offsetWidth;if(x==="underline"){let Dn=K.firstElementChild;G+=Dn.offsetLeft,te=Dn.offsetWidth}let Qe=!O.dataset.ready||!_&&!E.current,Pt=parseFloat(O.style.left)||0;!Qe&&G!==Pt&&(O.dataset.dir=G>Pt?"right":"left"),Qe&&(O.style.transition="none"),O.style.opacity="1",O.style.left=`${G}px`,O.style.right=`${C.clientWidth-G-te}px`,Qe&&(O.dataset.ready="1",O.offsetWidth,O.style.transition="")},q=()=>{let _=g.current;if(!_)return;let C=_.scrollWidth-_.clientWidth;s.current?.toggleAttribute("data-overflow",C>1),_.style.setProperty("--ui-segc-fade-l",_.scrollLeft>1?"24px":"0px"),_.style.setProperty("--ui-segc-fade-r",_.scrollLeft<C-1?"24px":"0px")},ne=_=>{let C=g.current,O=v.current,K=O?.querySelector(":scope > .ui-segc__opt[data-active]");if(!C||!O||!K||C.scrollWidth<=C.clientWidth+1)return;let G=O.offsetLeft+K.offsetLeft-(C.clientWidth-K.offsetWidth)/2;C.scrollTo({left:Math.max(0,G),behavior:_?"smooth":"auto"})};(0,Ge.useLayoutEffect)(()=>{let _=v.current,C=g.current;if(!_||!C)return;let O=()=>{Ne(),H(!1),q()};O();let K=requestAnimationFrame(()=>s.current?.setAttribute("data-ready","")),G=0,te=new ResizeObserver(()=>{cancelAnimationFrame(G),G=requestAnimationFrame(O)});return te.observe(C),te.observe(_),_.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach(Qe=>te.observe(Qe)),()=>{te.disconnect(),cancelAnimationFrame(G),cancelAnimationFrame(K)}},[m.length,u,x,f]),(0,Ge.useLayoutEffect)(()=>{if(A.current===d)return;let _=A.current===void 0;A.current=d,_||(E.current=!0,clearTimeout(R.current),R.current=window.setTimeout(()=>E.current=!1,240)),H(!_),ne(!_);let C=v.current;!_&&C&&C.contains(document.activeElement)&&B()[J]?.focus({preventScroll:!0})},[d]),(0,Ge.useEffect)(()=>()=>clearTimeout(R.current),[]);let z=_=>{let C=m.filter(Qe=>!Qe.disabled);if(!C.length||o)return;let O=c==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],K=c==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],G=C.findIndex(Qe=>Qe.value===k.current),te;O.includes(_.key)?te=C[(G-1+C.length)%C.length]:K.includes(_.key)?te=C[(G+1)%C.length]:_.key==="Home"?te=C[0]:_.key==="End"&&(te=C[C.length-1]),te&&(_.preventDefault(),se(te.value),B()[m.indexOf(te)]?.focus())},U=_=>{let C=-1,O=1/0;return B().forEach((K,G)=>{let te=K.getBoundingClientRect(),Qe=_<te.left?te.left-_:_>te.right?_-te.right:0;Qe<O&&(O=Qe,C=G)}),m[C]},L=()=>{D.current=null,s.current?.removeAttribute("data-pressed")},F=_=>{if(o||_.button!==0)return;let C=U(_.clientX);if(!C||C.disabled)return;let O=_.pointerType==="touch",K=!O||C.value===k.current;if(D.current={id:_.pointerId,touch:O,drag:K,x:_.clientX,moved:!1},K&&s.current?.setAttribute("data-pressed",""),!O){se(C.value);try{_.currentTarget.setPointerCapture(_.pointerId)}catch{}}},pe=_=>{let C=D.current;if(!C||C.id!==_.pointerId||!C.moved&&Math.abs(_.clientX-C.x)<(C.touch?8:3)||(C.moved=!0,!C.drag))return;let O=U(_.clientX);O&&!O.disabled&&se(O.value)},Me=_=>{let C=D.current;if(!(!C||C.id!==_.pointerId)){if(C.touch&&!C.moved){let O=U(_.clientX);O&&se(O.value)}L()}},be=c==="tabs";return(0,kt.jsxs)("div",{ref:s,className:["ui-segc",h].filter(Boolean).join(" "),"data-size":f,"data-variant":x,"data-full":u||void 0,"data-disabled":o||void 0,children:[(0,kt.jsx)("style",{href:"ui-segmented-control-clean",precedence:"default",children:Ub}),(0,kt.jsx)("div",{ref:g,className:"ui-segc__scroller",onScroll:q,children:(0,kt.jsxs)("div",{ref:v,className:"ui-segc__track",role:be?"tablist":"radiogroup","aria-label":r,"aria-labelledby":p,"aria-disabled":o||void 0,"aria-orientation":be?"horizontal":void 0,onKeyDown:z,onPointerDown:F,onPointerMove:pe,onPointerUp:Me,onPointerCancel:L,onLostPointerCapture:L,children:[(0,kt.jsx)("span",{ref:b,className:"ui-segc__pill","aria-hidden":"true"}),m.map((_,C)=>{let O=C===J,K=_.label??(_.icon?null:String(_.value)),G=Rb(_.count);return(0,kt.jsx)("button",{type:"button",className:"ui-segc__opt",role:be?"tab":"radio","aria-checked":be?void 0:O,"aria-selected":be?O:void 0,"aria-controls":be?_.controls:void 0,"aria-label":_.ariaLabel,"data-active":O||void 0,disabled:_.disabled||o,tabIndex:C===ae?0:-1,onClick:()=>se(_.value),children:(0,kt.jsxs)("span",{className:"ui-segc__content",children:[_.icon&&(0,kt.jsx)("span",{className:"ui-segc__icon",onErrorCapture:te=>te.target.style.visibility="hidden",children:_.icon}),K!=null&&(0,kt.jsx)("span",{className:"ui-segc__label",dir:"auto",children:K}),G!=null&&G!==""&&(0,kt.jsx)("span",{className:"ui-segc__count",children:G},String(G)),_.badge!=null&&(0,kt.jsx)("span",{className:"ui-segc__badge",children:_.badge})]})},String(_.value))})]})})]})}var Rb=e=>typeof e=="number"?Number.isFinite(e)?e.toLocaleString("en-US"):null:e,Ub=`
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
`;var tt=X(at()),he=X(ue());function Cm({options:e,value:t,defaultValue:a=null,onChange:n,placeholder:i="Choose\u2026",label:l,hint:u,error:c,optional:o=!1,size:r="md",disabled:p=!1,name:h,required:m,id:f,className:x,"aria-label":S,ref:M}){let d=(0,tt.useId)(),s=f??`${d}-trigger`,g=`${d}-list`,v=`${d}-label`,b=`${d}-message`,k=N=>`${d}-option-${N}`,[E,R]=(0,tt.useState)(a),A=t!==void 0?t:E,D=e.find(N=>N.value===A)??null,[B,J]=(0,tt.useState)(!1),[ae,se]=(0,tt.useState)(-1),[Ne,H]=(0,tt.useState)(null),[q,ne]=(0,tt.useState)(null),z=(0,tt.useRef)(null),U=(0,tt.useRef)(null),L=(0,tt.useRef)({text:"",at:0}),F=!!c,pe=vc(c)?c:vc(u)?u:null,Me=Bb.includes(r)?r:"md",be=N=>N>=0&&N<e.length&&!e[N].disabled,_=()=>e.findIndex(N=>!N.disabled),C=()=>{for(let N=e.length-1;N>=0;N--)if(!e[N].disabled)return N;return-1},O=(N,Q)=>{for(let me=N+Q;me>=0&&me<e.length;me+=Q)if(!e[me].disabled)return me;return N},K=N=>{if(p||!e.length)return;let Q=e.findIndex(me=>me.value===A);se(N??(be(Q)?Q:_())),J(!0)},G=(N=!0)=>{J(!1),ne(null),H(null),N&&z.current?.focus({preventScroll:!0})},te=N=>{if(!be(N))return;let Q=e[N];t===void 0&&R(Q.value),Q.value!==A&&n?.(Q.value,Q),G()},Qe=()=>{let N=z.current;if(!N)return;let Q=N.getBoundingClientRect(),me=4,sa=8,rn=window.innerHeight-Q.bottom-me-sa,rt=Q.top-me-sa,Ct=Math.min(U.current?.scrollHeight??280,288),sn=rn<Math.min(Ct,160)&&rt>rn,ea=Math.max(Q.width,180),Da=Math.min(Math.max(sa,Q.left),window.innerWidth-ea-sa);H({top:sn?Q.top-me:Q.bottom+me,left:Da,width:ea,maxHeight:Math.max(120,Math.min(288,sn?rt:rn)),up:sn})};(0,tt.useLayoutEffect)(()=>{if(!B)return;let N=U.current;N&&"showPopover"in N&&!N.matches(":popover-open")&&N.showPopover(),Qe();let Q=()=>Qe();return window.addEventListener("resize",Q),window.addEventListener("scroll",Q,!0),()=>{window.removeEventListener("resize",Q),window.removeEventListener("scroll",Q,!0),N&&"hidePopover"in N&&N.matches(":popover-open")&&N.hidePopover()}},[B]),(0,tt.useEffect)(()=>{if(!B)return;let N=Q=>{let me=Q.target;z.current?.contains(me)||U.current?.contains(me)||G(!1)};return document.addEventListener("pointerdown",N,!0),()=>document.removeEventListener("pointerdown",N,!0)},[B]),(0,tt.useLayoutEffect)(()=>{if(!B||ae<0)return;let N=U.current?.querySelector(`[data-index="${ae}"]`);N&&(ne({top:N.offsetTop,height:N.offsetHeight}),N.scrollIntoView({block:"nearest"}))},[ae,B,Ne]);let Pt=N=>{let Q=Date.now();L.current.text=Q-L.current.at>700?N:L.current.text+N,L.current.at=Q;let me=L.current.text.toLowerCase(),sa=B?ae:e.findIndex(Ct=>Ct.value===A),rt=[...e.keys()].map(Ct=>(Ct+sa+(me.length===1?1:0)+e.length)%e.length).find(Ct=>be(Ct)&&e[Ct].label.toLowerCase().startsWith(me));rt!==void 0&&(B?se(rt):te(rt))},Dn=N=>{if(!p){if(!B){N.key==="ArrowDown"||N.key==="ArrowUp"||N.key==="Enter"||N.key===" "?(N.preventDefault(),K()):N.key.length===1&&!N.metaKey&&!N.ctrlKey&&!N.altKey&&Pt(N.key);return}switch(N.key){case"ArrowDown":N.preventDefault(),se(Q=>O(Q,1));break;case"ArrowUp":N.preventDefault(),se(Q=>O(Q,-1));break;case"Home":case"PageUp":N.preventDefault(),se(_());break;case"End":case"PageDown":N.preventDefault(),se(C());break;case"Enter":case" ":N.preventDefault(),N.key===" "&&Date.now()-L.current.at<700?Pt(" "):te(ae);break;case"Escape":N.preventDefault(),G();break;case"Tab":G(!1);break;default:N.key.length===1&&!N.metaKey&&!N.ctrlKey&&!N.altKey&&Pt(N.key)}}};return(0,he.jsxs)("div",{className:["ui-selc",x].filter(Boolean).join(" "),"data-size":Me,"data-open":B||void 0,"data-invalid":F||void 0,"data-disabled":p||void 0,children:[(0,he.jsx)("style",{href:"ui-select-clean",precedence:"default",children:Yb}),l!=null&&(0,he.jsxs)("div",{className:"ui-selc__head",children:[(0,he.jsx)("label",{className:"ui-selc__label",id:v,htmlFor:s,children:l}),o&&(0,he.jsx)("span",{className:"ui-selc__optional",children:"Optional"})]}),(0,he.jsxs)("button",{ref:N=>{z.current=N,typeof M=="function"?M(N):M&&(M.current=N)},id:s,type:"button",className:"ui-selc__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":B,"aria-controls":g,"aria-activedescendant":B&&ae>=0?k(ae):void 0,"aria-label":S,"aria-labelledby":S?void 0:l!=null?`${v} ${s}`:void 0,"aria-describedby":pe?b:void 0,"aria-invalid":F||void 0,"aria-required":m||void 0,disabled:p,onClick:()=>B?G():K(),onKeyDown:Dn,children:[D?.icon&&(0,he.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:D.icon}),(0,he.jsx)("span",{className:"ui-selc__value","data-empty":D?void 0:"",title:D?.label,children:D?D.label:i}),(0,he.jsx)("span",{className:"ui-selc__chevron","aria-hidden":"true",children:(0,he.jsx)(Lb,{})})]}),h&&(0,he.jsx)("input",{type:"hidden",name:h,value:A??""}),B&&(0,he.jsxs)("div",{ref:U,id:g,className:"ui-selc__list",role:"listbox","aria-labelledby":l!=null?v:void 0,"aria-label":l==null?S??i:void 0,popover:"manual","data-up":Ne?.up||void 0,style:Ne?{top:Ne.up?void 0:Ne.top,bottom:Ne.up?window.innerHeight-Ne.top:void 0,left:Ne.left,width:Ne.width,maxHeight:Ne.maxHeight}:void 0,onPointerLeave:()=>se(-1),children:[q&&(0,he.jsx)("span",{className:"ui-selc__glow","aria-hidden":"true",style:{transform:`translateY(${q.top}px)`,height:q.height}}),e.map((N,Q)=>(0,he.jsxs)("div",{id:k(Q),className:"ui-selc__option",role:"option","data-index":Q,"aria-selected":N.value===A,"aria-disabled":N.disabled||void 0,"data-active":Q===ae||void 0,onPointerMove:()=>N.disabled||Q===ae||se(Q),onPointerDown:me=>me.preventDefault(),onClick:()=>te(Q),children:[N.icon&&(0,he.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:N.icon}),(0,he.jsxs)("span",{className:"ui-selc__text",children:[(0,he.jsx)("span",{className:"ui-selc__option-label",children:N.label}),N.description&&(0,he.jsx)("span",{className:"ui-selc__option-hint",children:N.description})]}),(0,he.jsx)("span",{className:"ui-selc__check","aria-hidden":"true",children:N.value===A&&(0,he.jsx)(qb,{})})]},N.value))]}),pe&&(0,he.jsx)("p",{className:"ui-selc__message",id:b,"aria-live":vc(c)?"polite":void 0,children:pe},vc(c)?"error":"hint")]})}var Bb=["sm","md","lg"],vc=e=>e!=null&&typeof e!="boolean"&&e!=="";function Lb(){return(0,he.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,he.jsx)("path",{d:"m7 10 5 5 5-5"})})}function qb(){return(0,he.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,he.jsx)("path",{className:"ui-selc__tick",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var Yb=`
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
`;var Kt=X(ue());function kl({orientation:e="horizontal",decorative:t=!0,label:a,className:n,...i}){let l=e==="vertical",u=!l&&a!=null&&a!==!1&&a!=="",c=u&&(typeof a=="string"||typeof a=="number")?String(a):void 0,o=t?u?{}:{role:"none"}:{role:"separator","aria-orientation":l?"vertical":void 0,"aria-label":c};return(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)("style",{href:"ui-separator-clean",precedence:"default",children:jb}),(0,Kt.jsx)("div",{className:["ui-sepc",n].filter(Boolean).join(" "),"data-orientation":l?"vertical":"horizontal","data-label":u?"":void 0,...o,...i,children:u&&(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"}),(0,Kt.jsx)("span",{className:"ui-sepc__label",children:a}),(0,Kt.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"})]})})]})}var jb=`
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
`;var Dm=X(at()),Jt=X(ue());function hs({label:e,description:t,placement:a="start",size:n="md",className:i,id:l,disabled:u,ref:c,"aria-describedby":o,...r}){let p=(0,Dm.useId)(),h=l??`${p}-input`,m=`${p}-desc`;return(0,Jt.jsxs)("div",{className:["ui-swc",i].filter(Boolean).join(" "),"data-placement":a==="end"?"end":"start","data-size":n==="sm"?"sm":"md","data-disabled":u||void 0,children:[(0,Jt.jsx)("style",{href:"ui-switch-clean",precedence:"default",children:Xb}),(0,Jt.jsxs)("label",{className:"ui-swc__row",htmlFor:h,children:[(0,Jt.jsxs)("span",{className:"ui-swc__control",children:[(0,Jt.jsx)("input",{...r,ref:c,id:h,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:u,"aria-describedby":[o,t?m:null].filter(Boolean).join(" ")||void 0}),(0,Jt.jsx)("span",{className:"ui-swc__track","aria-hidden":"true",children:(0,Jt.jsx)("span",{className:"ui-swc__thumb"})})]}),(e!=null||t!=null)&&(0,Jt.jsxs)("span",{className:"ui-swc__text",children:[e!=null&&(0,Jt.jsx)("span",{className:"ui-swc__label",children:e}),t!=null&&(0,Jt.jsx)("span",{className:"ui-swc__desc",id:m,children:t})]})]})]})}var Xb=`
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
`;var ze=X(at()),It=X(ue()),Gb=300,Qb=120,ra={current:null,warmUntil:0};function Om({content:e,shortcut:t,children:a,side:n="top",align:i="center",offset:l=6,delay:u=500,disabled:c,open:o,onOpenChange:r,className:p}){let h=(0,ze.useId)(),m=`${h}-tip`,f=`${h}-keys`,x=(0,ze.useRef)(null),S=(0,ze.useRef)(null),M=(0,ze.useRef)(0),d=(0,ze.useRef)(!1),[s,g]=(0,ze.useState)(!1),[v,b]=(0,ze.useState)(!1),[k,E]=(0,ze.useState)(!1),R=e==null||typeof e=="boolean"||e==="",A=!c&&!R&&(o??s),D=(0,ze.useRef)(()=>{});D.current=z=>{window.clearTimeout(M.current),o===void 0&&g(z),z!==A&&r?.(z)};let B=(0,ze.useRef)({close:()=>D.current(!1)}),J=z=>{window.clearTimeout(M.current);let U=x.current;if(c||R||d.current||!U||U.getAttribute("aria-expanded")==="true")return;let L=ra.current&&ra.current!==B.current||Date.now()<ra.warmUntil;z||L?(b(!!L),D.current(!0)):M.current=window.setTimeout(()=>{b(!1),D.current(!0)},Math.max(0,u))},ae=(z=!1)=>{window.clearTimeout(M.current),z?M.current=window.setTimeout(()=>D.current(!1),Qb):D.current(!1)};if((0,ze.useEffect)(()=>{if(!A)return;let z=B.current;ra.current&&ra.current!==z&&ra.current.close(),ra.current=z;let U=x.current,L=(U?.getAttribute("aria-label")||U?.textContent||"").trim();return E(typeof e=="string"&&e.trim()===L),()=>{ra.current===z&&(ra.current=null,ra.warmUntil=Date.now()+Gb)}},[A]),(0,ze.useEffect)(()=>()=>window.clearTimeout(M.current),[]),(0,ze.useLayoutEffect)(()=>{let z=S.current;if(!A||!z)return;Zb(z);let U=()=>{let F=x.current;F&&Kb(z,F,n,i,l)};U(),window.addEventListener("resize",U),window.addEventListener("scroll",U,!0);let L=typeof ResizeObserver>"u"?null:new ResizeObserver(U);return L?.observe(z),()=>{window.removeEventListener("resize",U),window.removeEventListener("scroll",U,!0),L?.disconnect(),Vb(z)}},[A,n,i,l]),(0,ze.useEffect)(()=>{if(!A)return;let z=U=>{U.key!=="Escape"||U.defaultPrevented||(U.preventDefault(),U.stopPropagation(),d.current=!0,D.current(!1))};return window.addEventListener("keydown",z,!0),()=>window.removeEventListener("keydown",z,!0)},[A]),!(0,ze.isValidElement)(a))return(0,It.jsx)(It.Fragment,{children:a});let se=a.props,Ne=(z,U)=>se[z]?.(U),H=(z,U)=>L=>{Ne(z,L),L.defaultPrevented||U(L)},q=[se["aria-describedby"],A&&(k?t?f:null:m)].filter(Boolean).join(" ")||void 0,ne=(0,ze.cloneElement)(a,{ref:z=>{x.current=z;let U=se.ref;typeof U=="function"?U(z):U&&(U.current=z)},"aria-describedby":q,onPointerEnter:H("onPointerEnter",z=>{z.pointerType!=="touch"&&J(!1)}),onPointerLeave:H("onPointerLeave",z=>{d.current=!1,z.pointerType!=="touch"&&ae(!0)}),onPointerDown:H("onPointerDown",()=>{d.current=!0,ae()}),onClick:H("onClick",()=>{d.current=!0,ae()}),onFocus:H("onFocus",z=>{let U=!0;try{U=z.currentTarget.matches(":focus-visible")}catch{}U&&J(!0)}),onBlur:H("onBlur",()=>{d.current=!1,ae()})});return(0,It.jsxs)(It.Fragment,{children:[ne,A&&(0,It.jsxs)("span",{ref:S,id:m,role:"tooltip",className:["ui-tipc",p].filter(Boolean).join(" "),popover:"manual","data-side":n,"data-instant":v||void 0,onPointerEnter:()=>window.clearTimeout(M.current),onPointerLeave:()=>ae(!0),children:[(0,It.jsx)("style",{href:"ui-tooltip-clean",precedence:"default",children:Jb}),(0,It.jsx)("span",{className:"ui-tipc__text",dir:"auto",children:e}),t&&(0,It.jsx)("kbd",{className:"ui-tipc__keys",id:f,children:t})]})]})}function Zb(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function Vb(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Kb(e,t,a,n,i){let u=t.getBoundingClientRect(),c=document.documentElement.clientWidth||window.innerWidth,o=window.innerHeight,r=e.offsetWidth,p=e.offsetHeight,h={bottom:o-u.bottom-i-8,top:u.top-i-8,right:c-u.right-i-8,left:u.left-i-8},m={top:"bottom",bottom:"top",left:"right",right:"left"},f=a;h[f]<(f==="top"||f==="bottom"?p:r)&&h[m[f]]>h[f]&&(f=m[f]),(f==="left"||f==="right")&&h[f]<r&&(f=h.top>=p||h.top>=h.bottom?"top":"bottom");let x=getComputedStyle(t).direction==="rtl",S=(f==="top"||f==="bottom")&&x&&n!=="center"?n==="start"?"end":"start":n,M,d;f==="top"||f==="bottom"?(M=f==="bottom"?u.bottom+i:u.top-i-p,d=S==="start"?u.left:S==="end"?u.right-r:u.left+u.width/2-r/2,d=Math.min(Math.max(8,d),c-8-r)):(d=f==="right"?u.right+i:u.left-i-r,M=S==="start"?u.top:S==="end"?u.bottom-p:u.top+u.height/2-p/2,M=Math.min(Math.max(8,M),Math.max(8,o-8-p))),e.style.top=`${Math.round(M)}px`,e.style.left=`${Math.round(d)}px`,e.dataset.side=f}var Jb=`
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
`;var Ce=X(at());var bc,yc;function ee(e,t=null){bc.receive(JSON.stringify([e,t,yc?.auv]))}function Hm(e,t){new QWebChannel(qt.webChannelTransport,a=>{bc=a.objects.station,bc.state.connect(n=>{yc={...yc,...JSON.parse(n)},e(yc)}),bc.prompt.connect(n=>t(JSON.parse(n))),ee("ready")})}function zi(e){return[Math.floor(e/6e4),Math.floor(e/1e3)%60].map(t=>String(t).padStart(2,"0")).join(":")+"."+Math.floor(e%1e3/100)}var T=X(ue());function Um(){let e=(0,Ce.useRef)(null),[t,a]=(0,Ce.useState)(!1);return(0,Ce.useEffect)(()=>{if(!t)return;let n=l=>{e.current?.contains(l.target)||a(!1)};function i(l){l.key==="Escape"&&(a(!1),e.current?.querySelector("button")?.focus())}return document.addEventListener("pointerdown",n,!0),document.addEventListener("focusin",n),document.addEventListener("keydown",i),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("focusin",n),document.removeEventListener("keydown",i)}},[t]),{ref:e,open:t,setOpen:a}}var xc=[{id:"6",name:"\u5C0F\u6D77\u9F99\uFF08\u516D\u6868\uFF09",desc:"\u516D\u6868 \xB7 \u5B9A\u70B9\u60AC\u505C",bars:[2,4,0]},{id:"A",name:"\u56DE\u8F6C\u4F53 AUV",desc:"\u5355\u6868 \xB7 \u5B9A\u5411\u5B9A\u6DF1",bars:[1,0,4]}],vs=["\u5E73\u63A8\u6868","\u659C\u6868","\u8235\u9762"],Cl=e=>(0,T.jsx)("svg",{"aria-hidden":!0,width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.85",strokeLinecap:"round",strokeLinejoin:"round",children:(0,T.jsx)("path",{d:e})});function Wb({name:e}){let[t,a]=(0,Ce.useState)(e),n=t!==e;return(0,Ce.useEffect)(()=>{if(!n)return;let i=setTimeout(()=>a(e),matchMedia("(prefers-reduced-motion: reduce)").matches?0:240);return()=>clearTimeout(i)},[e,n]),(0,T.jsx)("span",{className:"name",children:(0,T.jsx)("span",{className:n?"out":"in",onAnimationEnd:i=>{n&&i.animationName==="swap-out"&&a(e)},children:t},t)})}function $b({s:e}){let t=e.camera!=="fixed",a=(0,Ce.useRef)("follow");return(0,Ce.useEffect)(()=>{t&&(a.current=e.camera)},[e.camera,t]),(0,T.jsxs)("div",{className:"prefs",children:[(0,T.jsxs)("button",{className:"toggle",role:"switch","aria-checked":t,onClick:()=>ee("camera",t?"fixed":a.current),children:[Cl("M3 6h12v12H3zM15 10l6-3v10l-6-3"),"\u8DDF\u968F\u822A\u884C\u5668",(0,T.jsx)("span",{className:"mini"})]}),(0,T.jsx)("div",{className:"fold",inert:!t,children:(0,T.jsx)("div",{children:(0,T.jsxs)("div",{className:"effort",children:["\u76F8\u673A\u89C6\u89D2",(0,T.jsxs)("div",{className:"modes",children:[(0,T.jsx)("span",{className:"thumb",style:{transform:e.camera==="chase"?"translateX(100%) translateX(4px)":"translateX(0)"}}),(0,T.jsx)("button",{"aria-pressed":e.camera==="follow",onClick:()=>ee("camera","follow"),children:"\u4F4D\u7F6E\u8DDF\u968F"}),(0,T.jsx)("button",{"aria-pressed":e.camera==="chase",onClick:()=>ee("camera","chase"),children:"\u7B2C\u4E09\u4EBA\u79F0"})]})]})})}),(0,T.jsxs)("button",{className:"toggle",role:"switch","aria-checked":e.seabed,disabled:!!e.seabedError,onClick:()=>ee("seabed",!e.seabed),children:[Cl("M2 7q2-3 5 0t5 0 5 0 5 0M2 12q2-3 5 0t5 0 5 0 5 0M2 17q2-3 5 0t5 0 5 0 5 0"),"\u6D77\u5E95\u573A\u666F",(0,T.jsx)("span",{className:"mini"})]})]})}function Bm({s:e}){let{ref:t,open:a,setOpen:n}=Um(),[i,l]=(0,Ce.useState)(-1),u=Number(e.auv),c=i<0?u:i;function o(p){l(p),requestAnimationFrame(()=>t.current?.querySelectorAll("[role=option]")[p]?.focus())}function r(p){n(!1),t.current?.querySelector("button")?.focus(),p!==u&&ee("vehicle",!!p)}return(0,T.jsx)("div",{className:"picker",ref:t,onKeyDown:p=>{p.target.closest(".prefs")||(["ArrowDown","ArrowUp","Home","End"].includes(p.key)?(p.preventDefault(),n(!0),o(p.key==="Home"?0:p.key==="End"?1:a?1-c:u)):a&&["Enter"," "].includes(p.key)&&(p.preventDefault(),r(c)))},children:(0,T.jsxs)("div",{className:a?"":"closed",children:[(0,T.jsxs)("button",{className:"trigger",id:"vehicle","aria-haspopup":"listbox","aria-controls":"choices","aria-expanded":a,onClick:()=>{l(-1),n(!a)},children:[(0,T.jsx)("span",{className:"mark",children:xc[u].id}),(0,T.jsx)(Wb,{name:xc[u].name}),Cl("m6 10 6 6 6-6")]}),(0,T.jsxs)("div",{className:"menu",inert:!a,children:[(0,T.jsxs)("div",{className:"card",children:[(0,T.jsxs)("div",{className:"head",children:["\u822A\u884C\u5668",(0,T.jsx)("div",{className:"stats",children:vs.map(p=>(0,T.jsx)("b",{children:p},p))})]}),(0,T.jsx)("div",{id:"choices",className:i>=0?"fading":"",role:"listbox","aria-label":"\u822A\u884C\u5668",onPointerLeave:()=>l(-1),children:xc.map((p,h)=>(0,T.jsxs)("div",{role:"option","aria-selected":h===u,tabIndex:h===c?0:-1,className:"option "+(c===h&&a?"compare ":"")+(c===h&&a?"hot":""),onFocus:()=>l(h),onPointerMove:()=>l(h),onClick:()=>r(h),children:[(0,T.jsxs)("span",{className:"id",children:[(0,T.jsx)("span",{className:"mark",children:p.id}),(0,T.jsxs)("span",{children:[(0,T.jsxs)("b",{children:[p.name,Cl("m4 12 5 5L20 6")]}),(0,T.jsx)("small",{children:p.desc})]})]}),(0,T.jsx)("span",{className:"stats",children:p.bars.map((m,f)=>(0,T.jsx)("span",{className:"bar","aria-label":vs[f]+m,children:[0,1,2,3,4].map(x=>(0,T.jsx)("i",{className:x<m?"lit":"",style:{"--i":x}},x))},f))})]},p.id))})]}),(0,T.jsx)($b,{s:e}),(0,T.jsxs)("div",{className:"foot",children:[(0,T.jsx)("span",{children:xc[c].bars.map((p,h)=>(0,T.jsxs)("span",{children:[h>0&&" \xB7 ",vs[h]," ",(0,T.jsx)("b",{children:p})]},h))}),(0,T.jsxs)("span",{className:"tools",children:[(0,T.jsx)("kbd",{children:"\u2191\u2193"}),(0,T.jsx)("kbd",{children:"\u21B5"})]})]})]})]})})}function Lm({s:e,logs:t}){let{ref:a,open:n,setOpen:i}=Um(),[l,u]=(0,Ce.useState)(152),c=e.recording?"\u8BB0\u5F55\u4E2D":e.review?e.playing?"\u56DE\u653E\u4E2D":"\u56DE\u653E\u6682\u505C":"\u5B9E\u65F6",o=e.status.\u5F53\u524D\u52A8\u4F5C,r=c+" \xB7 "+o.split(" \xB7 ")[0],p=e.review||e.recording?zi(e.ms).split(".")[0]:e.speed+"%",h=e.recording||e.playing||!e.review&&e.action!=="STOP",m=(0,Ce.useRef)(!1);(0,Ce.useLayoutEffect)(()=>{let M=a.current,d=()=>u(Math.min(360,M.clientWidth,Math.ceil(M.querySelector(".measure").getBoundingClientRect().width+77))),s=new ResizeObserver(d);return s.observe(M),s.observe(M.querySelector(".measure")),d(),()=>s.disconnect()},[]),(0,Ce.useLayoutEffect)(()=>{m.current&&a.current?.querySelector("button")?.focus({preventScroll:!0}),m.current=!1},[n]);let f=[["\u5F53\u524D\u52A8\u4F5C",o],["\u822A\u901F",e.velocity.toFixed(2)+" \u8247\u957F/s"],["\u6C34\u6D41",e.flow.toFixed(2)+" \u8247\u957F/s \xB7 "+e.heading+"\xB0"]],x=e.review&&e.end?e.ms/e.end:e.speed/100,S=(0,T.jsxs)("button",{className:n?"head":"head pill",style:n?void 0:{width:l},"aria-expanded":n,"aria-controls":n?"steps":void 0,onClick:()=>{m.current=!0,i(!n)},children:[(0,T.jsx)("span",{className:"avatar","aria-hidden":!0,children:Array.from({length:9},(M,d)=>(0,T.jsx)("i",{style:{"--i":Math.floor(d/3)+d%3}},d))}),(0,T.jsx)("span",{className:"title",title:r,children:n?"\u822A\u884C\u72B6\u6001":r}),n&&(0,T.jsx)("span",{className:"status",children:c}),(0,T.jsx)("time",{children:p}),(0,T.jsx)("span",{className:"meter",children:(0,T.jsxs)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.9",children:[(0,T.jsx)("circle",{cx:"8",cy:"8",r:"6",opacity:".2"}),(0,T.jsx)("circle",{pathLength:"100",cx:"8",cy:"8",r:"6",transform:"rotate(-90 8 8)",strokeDasharray:x*100+" 100"})]})})]});return(0,T.jsxs)("div",{className:"island",ref:a,onKeyDown:M=>{n&&M.key==="Escape"&&(m.current=!0)},children:[(0,T.jsx)("div",{className:"wrap",children:(0,T.jsx)("div",{className:"shell "+(n?"open ":"")+(h?"working":""),style:{width:n?340:l,height:n?194:36},children:n?(0,T.jsxs)("div",{className:"panel",id:"steps",children:[S,(0,T.jsx)("div",{className:"rows",children:f.map(([M,d],s)=>(0,T.jsxs)("div",{className:"row",children:[(0,T.jsx)("span",{className:"kind",children:h&&!s?(0,T.jsx)("svg",{width:"16",height:"16",fill:"#a651f0",children:[4,8,12].map(g=>(0,T.jsx)("circle",{cx:g,cy:"8",r:"1.067"},g))}):Cl("m4 12 5 5L20 6")}),(0,T.jsx)("span",{className:h&&!s?"running-label":"",children:M}),(0,T.jsx)("span",{className:"detail",children:d})]},M))}),(0,T.jsxs)("div",{className:"foot",children:[(0,T.jsx)("button",{onClick:()=>{i(!1),t()},children:"\u6307\u4EE4\u65E5\u5FD7"}),(0,T.jsx)("button",{className:"stop",onClick:()=>{ee(e.review?"live":"stop"),i(!1)},children:e.review?"\u8FD4\u56DE\u5B9E\u65F6":"\u505C\u6B62"})]})]}):S})}),(0,T.jsxs)("span",{"aria-hidden":!0,className:"measure",children:[r,(0,T.jsx)("time",{children:p})]})]})}var Rm=["#4fb0fe","#ee3e9e"];function qm({s:e}){let[t,a]=(0,Ce.useState)(null),[n,i]=(0,Ce.useState)(320),l=(0,Ce.useRef)(null);(0,Ce.useLayoutEffect)(()=>{let b=new ResizeObserver(()=>i(l.current.clientWidth));return b.observe(l.current),()=>b.disconnect()},[]);let u=e.series,c=u[0]?.[0]??0,o=u.at(-1)?.[0]??c,r=Math.max(1,o-c),p=!!e.end&&!e.recording,h=Math.max(.6,Math.ceil(Math.max(...u.map(b=>Math.max(b[1],b[2])))*5)/5),m=b=>(b[0]-c)/r,f=t??(e.review?e.ms/r:null),x=(0,Ce.useRef)(0);(0,Ce.useLayoutEffect)(()=>{f!==null&&(x.current=f)},[f]);let S=f??x.current,M=u.reduce((b,k)=>Math.abs(m(b)-S)<Math.abs(m(k)-S)?b:k,u[0]),d=f===null?u.at(-1):M;function s(b,k=!1){k&&b.preventDefault();let E=b.currentTarget.getBoundingClientRect(),R=Math.min(1,Math.max(0,(b.clientX-E.left)/E.width));a(R),p&&(k||b.currentTarget.hasPointerCapture(b.pointerId))&&ee("seek",Math.round(R*e.end))}let g=b=>e.samples?zi(Math.round(b*r)):+((b-1)*r/1e3).toFixed(1)+" s",v=["\u822A\u901F","\u6C34\u6D41"].map((b,k)=>({name:b,color:Rm[k],value:M?.[k+1]??0}));return(0,T.jsx)("div",{className:"kpi",children:(0,T.jsxs)("section",{className:"panel",children:[(0,T.jsxs)("header",{children:[e.samples?"\u822A\u8FF9\u901F\u5EA6":"\u5B9E\u65F6\u822A\u901F"," \xB7 \u8247\u957F/s",(0,T.jsxs)("div",{className:"row",children:[(e.samples?d?.[1]??0:e.velocity).toFixed(2),(0,T.jsxs)("span",{children:["\u6C34\u6D41 ",((e.samples?d?.[2]:null)??e.flow).toFixed(2)]})]})]}),(0,T.jsxs)("div",{className:"area"+(M&&f!==null?" show":""),ref:l,tabIndex:0,role:"slider","aria-label":"\u822A\u8FF9\u56DE\u653E\u65F6\u95F4\u8F74","aria-valuemin":0,"aria-valuemax":r,"aria-valuenow":Math.round(S*r),"aria-valuetext":g(S),onPointerDown:b=>{b.button===0&&(b.currentTarget.setPointerCapture(b.pointerId),s(b,!0))},onPointerMove:b=>s(b),onPointerLeave:()=>a(null),onPointerCancel:()=>a(null),onFocus:b=>{b.target.matches(":focus-visible")&&a(e.ms/r)},onBlur:()=>a(null),onKeyDown:b=>{if(b.key==="Escape"){a(null);return}let k={Home:0,End:r,ArrowLeft:S*r-100,ArrowRight:S*r+100,PageDown:S*r-1e3,PageUp:S*r+1e3}[b.key];if(k==null)return;b.preventDefault();let E=Math.max(0,Math.min(r,Math.round(k)));a(E/r),p&&ee("seek",E)},children:[(0,T.jsx)("div",{className:"grid",children:[h,h/2,0].map((b,k)=>(0,T.jsx)("i",{style:{top:k*50+"%"},children:(0,T.jsx)("span",{children:+b.toFixed(2)})},k))}),(0,T.jsx)("svg",{className:"plot",viewBox:"0 0 600 120",preserveAspectRatio:"none",fill:"none","aria-hidden":!0,children:Rm.map((b,k)=>(0,T.jsx)("polyline",{points:u.map(E=>m(E)*600+","+(120-120*E[k+1]/h)).join(" "),stroke:b,strokeWidth:1.5,strokeLinejoin:"round",vectorEffect:"non-scaling-stroke"},b))}),(0,T.jsxs)("div",{className:"marker",children:[(0,T.jsx)("div",{className:"guide",style:{left:S*100+"%"}}),v.map(b=>(0,T.jsx)("i",{className:"dot",style:{background:b.color,left:S*100+"%",top:100-b.value/h*100+"%"}},b.name))]}),(0,T.jsxs)("div",{className:"tip","aria-hidden":!M||t===null,"data-flip":S*n+174>n&&S>.5||void 0,style:{left:S*100+"%"},children:[(0,T.jsx)("b",{children:g(S)}),v.sort((b,k)=>k.value-b.value).map(b=>(0,T.jsxs)("div",{className:"row",children:[(0,T.jsx)("i",{style:{background:b.color}}),(0,T.jsx)("span",{children:b.name}),b.value.toFixed(2)]},b.name))]})]}),(0,T.jsxs)("div",{className:"dates",children:[(0,T.jsx)("span",{children:g(0)}),(0,T.jsx)("span",{children:g(.5)}),(0,T.jsx)("span",{children:g(1)})]}),(0,T.jsx)("footer",{children:p?"\u62D6\u52A8\u66F2\u7EBF\u5B9A\u4F4D\u56DE\u653E":"\u84DD\u7EBF\u4E3A\u822A\u901F\uFF0C\u7C89\u7EBF\u4E3A\u6C34\u6D41"})]})})}var w=X(ue()),Fb=[{label:"\u4F4D\u7F6E\u8DDF\u968F",value:"follow"},{label:"\u7B2C\u4E09\u4EBA\u79F0",value:"chase"},{label:"\u56FA\u5B9A\u5168\u666F",value:"fixed"}],Ib=[["TURN_L","\u5DE6\u8F6C","A"],["FWD","\u524D\u8FDB","W"],["TURN_R","\u53F3\u8F6C","D"],["UP","\u4E0A\u6D6E","R","\u7A7A\u683C"],["BWD","\u540E\u9000","S"],["DOWN","\u4E0B\u6F5C","F","Shift"]];function Pb({s:e}){let[t,a]=(0,Ca.useState)(innerHeight<=775);(0,Ca.useLayoutEffect)(()=>{let c=matchMedia("(max-height:775px)"),o=()=>a(c.matches);return c.addEventListener("change",o),()=>c.removeEventListener("change",o)},[]);let n=["CRUISE","HOVER"].includes(e.action);function i(c,o){e.auv&&c==="BWD"?ee("stop"):ee("press",[o,c])}function l(c,o){o.button===0&&(o.currentTarget.setPointerCapture(o.pointerId),i(c,"ptr"+o.pointerId))}function u(c,o,r,p,h,m=1){return(0,w.jsxs)("div",{className:"field "+c,children:[(0,w.jsx)("label",{htmlFor:c,children:o}),(0,w.jsx)(Nm,{size:"sm",id:c,"aria-label":o,locale:"zh-CN",min:p,max:h,unit:r,step:m,formatOptions:{minimumFractionDigits:m<1?2:0},disabled:e.review||c==="speed"&&e.action==="HOVER",value:e[c],onValueChange:f=>{f!==null&&ee(c,f)}})]})}return(0,w.jsxs)(dc,{children:[(0,w.jsx)(fc,{title:"\u822A\u884C\u63A7\u5236",action:(0,w.jsx)(hs,{label:e.auv?"\u5DE1\u822A":"\u60AC\u505C",placement:"end",id:"auto",checked:n,disabled:e.review,onChange:c=>ee("auto",c.currentTarget.checked)})}),(0,w.jsxs)(Ml,{children:[(0,w.jsx)("div",{className:"pad",children:Ib.map(([c,o,r,p])=>{let h=e.auv&&c==="BWD",m=h?"\u505C\u6868":o;return(0,w.jsx)(Om,{content:h?"\u505C\u6868\u6ED1\u884C":"\u6309\u4F4F"+m+"\uFF0C\u677E\u5F00\u505C\u6B62",shortcut:p?r+" / "+p:r,children:(0,w.jsxs)(yt,{size:t?"sm":"lg",id:c,variant:e.action.split("+").includes(c)?"primary":"secondary",disabled:e.review,onPointerDown:f=>l(c,f),onLostPointerCapture:f=>ee("release","ptr"+f.pointerId),onKeyDown:f=>{f.key==="Enter"&&!f.repeat&&i(c,"enter")},onKeyUp:f=>{f.key==="Enter"&&ee("release","enter")},onBlur:()=>ee("release","enter"),children:[m," ",(0,w.jsx)(gc,{keys:r})]})},c)})}),(0,w.jsxs)("div",{className:"pair actions",children:[(0,w.jsxs)(yt,{size:t?"sm":"md",variant:"destructive",id:"stop",disabled:e.review,onPointerDown:()=>ee("stop"),onClick:c=>{c.detail||ee("stop")},children:["\u505C\u6B62 ",(0,w.jsx)(gc,{keys:"esc"})]}),(0,w.jsxs)(yt,{size:t?"sm":"md",variant:"ghost",id:"home",disabled:e.review,onClick:()=>ee("home"),children:["\u56DE\u8D77\u70B9 ",(0,w.jsx)(gc,{keys:"home"})]})]})]}),(0,w.jsx)(kl,{}),(0,w.jsxs)(Ml,{className:"settings",children:[u("speed",e.auv?"\u4E3B\u6868\u6CB9\u95E8":"\u6307\u4EE4\u901F\u5EA6","%",10,100),e.auv&&(0,w.jsxs)("div",{className:"pair",children:[u("targetHeading","\u76EE\u6807\u822A\u5411","\xB0",0,359),u("depth","\u76EE\u6807\u6DF1\u5EA6","m",e.minDepth,e.maxDepth,.05)]}),(0,w.jsxs)("div",{className:"pair",children:[u("flow","\u6C34\u6D41\u901F\u5EA6 \xB7 \u8247\u957F/s","",0,.5,.01),u("heading","\u6D41\u5411","\xB0",0,359)]})]})]})}function ey({s:e}){return(0,w.jsxs)("svg",{id:"map",viewBox:"-9 -9 192 126",role:"img","aria-label":"\u4FEF\u89C6\u5C0F\u5730\u56FE\uFF0C\u53F3\u4E3A\u6B63 X\uFF0C\u4E0A\u4E3A\u6B63 Y",children:[(0,w.jsx)("defs",{children:(0,w.jsx)("pattern",{id:"mesh",width:"17.4",height:"18",patternUnits:"userSpaceOnUse",children:(0,w.jsx)("path",{d:"M17.4 0H0V18",fill:"none",stroke:"#dfe5ea"})})}),(0,w.jsx)("rect",{width:"174",height:"108",fill:"#f7f9fb"}),(0,w.jsx)("rect",{width:"174",height:"108",fill:"url(#mesh)",stroke:"#ced6dd"}),["-X","+X","-Y","+Y"].map((t,a)=>e.walls.includes(t)&&(0,w.jsx)("path",{d:["M0 0V108","M174 0V108","M0 108H174","M0 0H174"][a],stroke:"#e79013",strokeWidth:"3"},t)),(0,w.jsx)("circle",{cx:"87",cy:"54",r:"4",fill:"none",stroke:"#93a2b2",strokeWidth:"1.6"}),(0,w.jsx)("path",{id:"position",transform:"translate("+e.x*174+" "+e.y*108+") rotate("+e.yaw+")",d:"M11 0 -7 -7 -4 0 -7 7Z",fill:"#3384f7",stroke:"white",strokeWidth:"1.25"})]})}function ty({s:e,logs:t}){let a=e.status.\u822A\u884C\u8FB9\u754C;return(0,w.jsxs)(dc,{className:"telemetry",children:[(0,w.jsx)(fc,{title:e.review?"\u56DE\u653E\u72B6\u6001":"\u5B9E\u65F6\u72B6\u6001",action:(0,w.jsx)(sc,{tone:a==="\u2014"?"success":"warning",dot:!0,children:a==="\u2014"?"\u822A\u533A\u5185":a})}),(0,w.jsx)(Ml,{children:(0,w.jsx)("dl",{children:Object.entries(e.status).filter(([n])=>!["\u822A\u884C\u8FB9\u754C","\u6E32\u67D3\u5E27\u7387"].includes(n)).map(([n,i])=>(0,w.jsxs)("div",{children:[(0,w.jsx)("dt",{children:n}),(0,w.jsx)("dd",{children:i})]},n))})}),(0,w.jsx)(kl,{}),(0,w.jsx)(rs,{children:(0,w.jsxs)("div",{className:"maprow",children:[(0,w.jsx)(ey,{s:e}),(0,w.jsxs)("div",{className:"maptext",children:[(0,w.jsx)("span",{children:"+X \u2192\u3000+Y \u2191"}),(0,w.jsx)("span",{children:e.auv?"\u5BF9\u6C34 "+e.water.toFixed(2)+" m/s":"\u822A\u901F "+e.velocity.toFixed(2)+" \u8247\u957F/s"}),(0,w.jsx)(yt,{variant:"secondary",id:"log",onClick:t,children:"\u6307\u4EE4\u65E5\u5FD7"})]})]})})]})}function ay({s:e}){return(0,w.jsxs)(dc,{className:"track",children:[(0,w.jsx)(fc,{title:"\u822A\u8FF9",action:(0,w.jsx)(sc,{live:e.recording||e.playing,tone:e.recording?"danger":e.review?"info":"neutral",children:e.recording?"\u8BB0\u5F55\u4E2D":e.review?e.playing?"\u56DE\u653E\u4E2D":"\u5DF2\u6682\u505C":e.dirty?"\u672A\u5BFC\u51FA":e.samples?e.samples+" \u4E2A\u91C7\u6837\u70B9":"\u672A\u8BB0\u5F55"})}),(0,w.jsxs)(Ml,{className:"transport",children:[(0,w.jsxs)("div",{className:"line",children:[(0,w.jsxs)("span",{children:[zi(e.ms)," / ",zi(e.end)]}),(0,w.jsx)("div",{className:"events",children:(0,w.jsx)(Cm,{id:"events",size:"sm","aria-label":"\u822A\u8FF9\u4E8B\u4EF6",options:e.events,value:null,disabled:!e.events.length||e.recording,placeholder:e.events.length?"\u8DF3\u8F6C\u4E8B\u4EF6":"\u65E0\u4E8B\u4EF6",onChange:t=>ee("seek",+t)})})]}),(0,w.jsxs)("div",{className:"playback",children:[(0,w.jsx)(yt,{id:"record",variant:e.recording?"destructive":"primary",disabled:e.review,onClick:()=>ee("record"),children:e.recording?"\u7ED3\u675F\u8BB0\u5F55":"\u5F00\u59CB\u8BB0\u5F55"}),(0,w.jsx)(yt,{id:"play",variant:"secondary",disabled:e.samples<2||e.recording,onClick:()=>ee("play"),children:e.playing?"\u6682\u505C":"\u56DE\u653E"}),(0,w.jsx)(yt,{id:"live",variant:"secondary",disabled:!e.review,onClick:()=>ee("live"),children:"\u8FD4\u56DE\u5B9E\u65F6"})]})]}),(0,w.jsx)(kl,{}),(0,w.jsxs)(rs,{children:[(0,w.jsx)(yt,{id:"open",variant:"ghost",disabled:e.review||e.recording,onClick:()=>ee("open"),children:"\u6253\u5F00 CSV"}),(0,w.jsx)(yt,{id:"export",variant:"ghost",disabled:!e.samples||e.recording,onClick:()=>ee("export"),children:"\u5BFC\u51FA CSV"})]})]})}function ny(){let e=(0,Ca.useRef)(null);return(0,Ca.useLayoutEffect)(()=>{let t=e.current,a=!1,n=()=>{let{x:o,y:r,width:p,height:h}=t.getBoundingClientRect();ee("viewport",[o,r,p,h].map(Math.round))},i=new ResizeObserver(n);i.observe(t),window.addEventListener("resize",n);let l;function u(){if(!!document.querySelector("dialog[open],.island .open,[role=listbox]:not(#choices):popover-open"))window.clearTimeout(l),l=void 0,a||(a=!0,ee("overlay",!0));else if(a&&l===void 0){let r=document.querySelector(".island .shell")?.getAnimations().some(p=>p instanceof CSSTransition&&p.transitionProperty==="height");l=window.setTimeout(()=>{l=void 0,a=!1,ee("overlay",!1)},r?560:0)}}let c=new MutationObserver(u);return c.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["open","class","aria-expanded"]}),document.addEventListener("toggle",u,!0),()=>{window.clearTimeout(l),i.disconnect(),c.disconnect(),window.removeEventListener("resize",n),document.removeEventListener("toggle",u,!0)}},[]),(0,w.jsx)("div",{id:"scene",ref:e})}function iy({s:e,p:t,answer:a}){let[n,i]=(0,Ca.useState)(!1),l=()=>i(!0),u=(0,Ca.useRef)(null);t&&(u.current=t);let c=t??u.current;return e.error?(0,w.jsx)(mc,{open:!0,title:"\u65E0\u6CD5\u8F7D\u5165\u6A21\u578B",description:e.error,closeButton:!1,closeOnBackdrop:!1}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)("div",{className:"top",children:[(0,w.jsxs)("div",{className:"line",children:[(0,w.jsx)(Bm,{s:e}),(0,w.jsx)(sc,{children:"\u4EFF\u771F"})]}),(0,w.jsxs)("div",{className:"bar",children:[(0,w.jsx)(km,{options:Fb,"aria-label":"\u76F8\u673A\u89C6\u89D2",variant:"tray",value:e.camera,onChange:o=>ee("camera",o)}),(0,w.jsx)(kl,{orientation:"vertical"}),(0,w.jsx)(hs,{id:"seabed",label:"\u6D77\u5E95",checked:e.seabed,disabled:!!e.seabedError,onChange:o=>ee("seabed",o.currentTarget.checked)}),(0,w.jsx)(Lm,{s:e,logs:l})]})]}),(0,w.jsxs)("main",{children:[(0,w.jsx)(Am,{className:"sidebar","aria-label":"\u64CD\u63A7\u4E0E\u9065\u6D4B",children:(0,w.jsxs)("div",{className:e.auv?"stack auv":"stack",children:[(0,w.jsx)(Pb,{s:e},String(e.auv)),(0,w.jsx)(ty,{s:e,logs:l})]})}),(0,w.jsxs)("div",{className:"workspace",children:[(0,w.jsx)(ny,{}),(0,w.jsxs)("div",{className:"caption",children:[(0,w.jsx)("span",{children:e.seabedError||(e.camera==="chase"?"\u62D6\u52A8\u73AF\u7ED5 \xB7 \u6EDA\u8F6E\u7F29\u653E":"\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u4E2D\u952E\u5E73\u79FB")}),(0,w.jsx)("span",{className:"legend",children:"\u6A59\u8272\u7BAD\u5934\u4E3A\u4EFF\u771F\u63A8\u529B"}),(0,w.jsxs)("span",{children:[e.triangles," \u4E2A\u4E09\u89D2\u9762\u3000",e.status.\u6E32\u67D3\u5E27\u7387]})]}),(0,w.jsxs)("div",{className:"bottom",children:[(0,w.jsx)(qm,{s:e}),(0,w.jsx)(ay,{s:e})]})]})]}),(0,w.jsx)(mc,{open:n,onOpenChange:i,title:"\u6307\u4EE4\u65E5\u5FD7",description:"\u865A\u62DF\u56DE\u73AF \xB7 \u6700\u8FD1 600 \u6761\uFF0C\u6700\u65B0\u62A5\u6587\u5728\u524D",closeLabel:"\u5173\u95ED",children:(0,w.jsx)(Sm,{filename:"TX / RX",maxHeight:"48vh",wrap:!0,code:e.log.slice().reverse().join(`
`)||"\u64CD\u4F5C\u540E\u663E\u793A\u53D1\u9001\u62A5\u6587\u4E0E\u56DE\u6267"})}),(0,w.jsx)(mc,{open:!!t,title:c?.title,description:c?.text,closeLabel:"\u5173\u95ED",closeOnBackdrop:!1,onOpenChange:o=>{!o&&t&&a("cancel")},footer:(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(yt,{id:"cancel",variant:"secondary",onClick:()=>a("cancel"),children:c?.mode==="notice"?"\u77E5\u9053\u4E86":"\u53D6\u6D88"}),c?.mode==="save"&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(yt,{variant:"ghost",id:"discard",onClick:()=>a("discard"),children:"\u653E\u5F03\u4FDD\u5B58"}),(0,w.jsx)(yt,{id:"save",onClick:()=>a("save"),children:"\u5BFC\u51FA CSV"})]}),c?.mode==="overwrite"&&(0,w.jsx)(yt,{variant:"destructive",id:"overwrite",onClick:()=>a("overwrite"),children:"\u8986\u76D6"})]})})]})}document.addEventListener("focusin",e=>ee("editing",!!e.target.closest("input,[role=slider],[role=radio],[role=option],[role=combobox]")));document.addEventListener("focusout",()=>ee("editing",!1));var ly=(0,Ym.createRoot)(document.getElementById("root")),jm,ys=null;function bs(){ly.render((0,w.jsx)(iy,{s:jm,p:ys,answer:uy}))}function uy(e){ys=null,bs(),ee("answer",e)}Hm(e=>{jm=e,bs()},e=>{ys=e,bs()});})();
/*! For license information please see station.js.LEGAL.txt */
