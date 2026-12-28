(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var pv={exports:{}},_u={},mv={exports:{}},rt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ol=Symbol.for("react.element"),Oy=Symbol.for("react.portal"),ky=Symbol.for("react.fragment"),By=Symbol.for("react.strict_mode"),zy=Symbol.for("react.profiler"),Hy=Symbol.for("react.provider"),Gy=Symbol.for("react.context"),Vy=Symbol.for("react.forward_ref"),Wy=Symbol.for("react.suspense"),Xy=Symbol.for("react.memo"),Yy=Symbol.for("react.lazy"),Cm=Symbol.iterator;function qy(n){return n===null||typeof n!="object"?null:(n=Cm&&n[Cm]||n["@@iterator"],typeof n=="function"?n:null)}var gv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},vv=Object.assign,_v={};function bo(n,e,t){this.props=n,this.context=e,this.refs=_v,this.updater=t||gv}bo.prototype.isReactComponent={};bo.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};bo.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function xv(){}xv.prototype=bo.prototype;function Kd(n,e,t){this.props=n,this.context=e,this.refs=_v,this.updater=t||gv}var Zd=Kd.prototype=new xv;Zd.constructor=Kd;vv(Zd,bo.prototype);Zd.isPureReactComponent=!0;var Pm=Array.isArray,yv=Object.prototype.hasOwnProperty,Jd={current:null},Mv={key:!0,ref:!0,__self:!0,__source:!0};function Sv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)yv.call(e,i)&&!Mv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:ol,type:n,key:s,ref:o,props:r,_owner:Jd.current}}function $y(n,e){return{$$typeof:ol,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Qd(n){return typeof n=="object"&&n!==null&&n.$$typeof===ol}function Ky(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Lm=/\/+/g;function Wu(n,e){return typeof n=="object"&&n!==null&&n.key!=null?Ky(""+n.key):e.toString(36)}function dc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case ol:case Oy:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Wu(o,0):i,Pm(r)?(t="",n!=null&&(t=n.replace(Lm,"$&/")+"/"),dc(r,e,t,"",function(c){return c})):r!=null&&(Qd(r)&&(r=$y(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Lm,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Pm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Wu(s,a);o+=dc(s,e,t,l,r)}else if(l=qy(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Wu(s,a++),o+=dc(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function pl(n,e,t){if(n==null)return n;var i=[],r=0;return dc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function Zy(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Ln={current:null},pc={transition:null},Jy={ReactCurrentDispatcher:Ln,ReactCurrentBatchConfig:pc,ReactCurrentOwner:Jd};function wv(){throw Error("act(...) is not supported in production builds of React.")}rt.Children={map:pl,forEach:function(n,e,t){pl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return pl(n,function(){e++}),e},toArray:function(n){return pl(n,function(e){return e})||[]},only:function(n){if(!Qd(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};rt.Component=bo;rt.Fragment=ky;rt.Profiler=zy;rt.PureComponent=Kd;rt.StrictMode=By;rt.Suspense=Wy;rt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Jy;rt.act=wv;rt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=vv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Jd.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)yv.call(e,l)&&!Mv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:ol,type:n.type,key:r,ref:s,props:i,_owner:o}};rt.createContext=function(n){return n={$$typeof:Gy,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Hy,_context:n},n.Consumer=n};rt.createElement=Sv;rt.createFactory=function(n){var e=Sv.bind(null,n);return e.type=n,e};rt.createRef=function(){return{current:null}};rt.forwardRef=function(n){return{$$typeof:Vy,render:n}};rt.isValidElement=Qd;rt.lazy=function(n){return{$$typeof:Yy,_payload:{_status:-1,_result:n},_init:Zy}};rt.memo=function(n,e){return{$$typeof:Xy,type:n,compare:e===void 0?null:e}};rt.startTransition=function(n){var e=pc.transition;pc.transition={};try{n()}finally{pc.transition=e}};rt.unstable_act=wv;rt.useCallback=function(n,e){return Ln.current.useCallback(n,e)};rt.useContext=function(n){return Ln.current.useContext(n)};rt.useDebugValue=function(){};rt.useDeferredValue=function(n){return Ln.current.useDeferredValue(n)};rt.useEffect=function(n,e){return Ln.current.useEffect(n,e)};rt.useId=function(){return Ln.current.useId()};rt.useImperativeHandle=function(n,e,t){return Ln.current.useImperativeHandle(n,e,t)};rt.useInsertionEffect=function(n,e){return Ln.current.useInsertionEffect(n,e)};rt.useLayoutEffect=function(n,e){return Ln.current.useLayoutEffect(n,e)};rt.useMemo=function(n,e){return Ln.current.useMemo(n,e)};rt.useReducer=function(n,e,t){return Ln.current.useReducer(n,e,t)};rt.useRef=function(n){return Ln.current.useRef(n)};rt.useState=function(n){return Ln.current.useState(n)};rt.useSyncExternalStore=function(n,e,t){return Ln.current.useSyncExternalStore(n,e,t)};rt.useTransition=function(){return Ln.current.useTransition()};rt.version="18.3.1";mv.exports=rt;var pa=mv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qy=pa,jy=Symbol.for("react.element"),eM=Symbol.for("react.fragment"),tM=Object.prototype.hasOwnProperty,nM=Qy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,iM={key:!0,ref:!0,__self:!0,__source:!0};function Ev(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)tM.call(e,i)&&!iM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:jy,type:n,key:s,ref:o,props:r,_owner:nM.current}}_u.Fragment=eM;_u.jsx=Ev;_u.jsxs=Ev;pv.exports=_u;var Tv=pv.exports;const mc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},rM="arcade-sdk",sM="arcade-host",Av=2,sh=/^[a-z][a-z0-9-]{1,23}$/,bv=4096;let gc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:mc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Nm=!1,oh=new Set,ah="",lh=null,ma=!1,ch=null,ia=!1,vc="",ra=null;function os(n){window.parent!==window&&window.parent.postMessage({ns:rM,v:Av,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==sM||e.v!==Av||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(oh=new Set(e.owned.filter(t=>typeof t=="string"&&sh.test(t))),typeof e.saved=="string"&&e.saved.length<=bv&&(ah=e.saved),ia=e.store===!0,vc=typeof e.coin=="string"&&sh.test(e.coin)?e.coin:"",ra==null||ra(),ra=null):e.type==="continue"&&ma&&lh?(ma=!1,lh()):e.type==="pause"&&ch&&ch())});function oM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);ra=()=>{window.clearTimeout(t),e()},os({type:"hello"})})}const fn={ready(){Nm||(Nm=!0,os({type:"ready"}))},gameplayStart(){ma=!1,os({type:"gameplayStart"})},gameOver(n,e){ma=!e,os({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){gc=n},owns(n){return oh.has(n)},setOwnedForPreview(n){oh=new Set(n.filter(e=>sh.test(e)))},onContinue(n){lh=n},onPause(n){ch=n},hasStore(){return ia},hasContinue(){return ia&&vc!==""},openStore(){ia&&os({type:"store"})},offerContinue(){ia&&vc&&ma&&os({type:"store",item:vc})},loadSaved(){return ah},save(n){n.length>bv||(ah=n,os({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...gc,stats:{...gc.stats},camera:[...gc.camera]}),writable:!1,configurable:!1});var Rv={exports:{}},ei={},Cv={exports:{}},Pv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(P,C){var L=P.length;P.push(C);e:for(;0<L;){var H=L-1>>>1,se=P[H];if(0<r(se,C))P[H]=C,P[L]=se,L=H;else break e}}function t(P){return P.length===0?null:P[0]}function i(P){if(P.length===0)return null;var C=P[0],L=P.pop();if(L!==C){P[0]=L;e:for(var H=0,se=P.length,pe=se>>>1;H<pe;){var $=2*(H+1)-1,le=P[$],ve=$+1,Ae=P[ve];if(0>r(le,L))ve<se&&0>r(Ae,le)?(P[H]=Ae,P[ve]=L,H=ve):(P[H]=le,P[$]=L,H=$);else if(ve<se&&0>r(Ae,L))P[H]=Ae,P[ve]=L,H=ve;else break e}}return C}function r(P,C){var L=P.sortIndex-C.sortIndex;return L!==0?L:P.id-C.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,h=null,f=3,d=!1,m=!1,y=!1,g=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M(P){for(var C=t(c);C!==null;){if(C.callback===null)i(c);else if(C.startTime<=P)i(c),C.sortIndex=C.expirationTime,e(l,C);else break;C=t(c)}}function _(P){if(y=!1,M(P),!m)if(t(l)!==null)m=!0,Y(E);else{var C=t(c);C!==null&&I(_,C.startTime-P)}}function E(P,C){m=!1,y&&(y=!1,p(w),w=-1),d=!0;var L=f;try{for(M(C),h=t(l);h!==null&&(!(h.expirationTime>C)||P&&!O());){var H=h.callback;if(typeof H=="function"){h.callback=null,f=h.priorityLevel;var se=H(h.expirationTime<=C);C=n.unstable_now(),typeof se=="function"?h.callback=se:h===t(l)&&i(l),M(C)}else i(l);h=t(l)}if(h!==null)var pe=!0;else{var $=t(c);$!==null&&I(_,$.startTime-C),pe=!1}return pe}finally{h=null,f=L,d=!1}}var A=!1,x=null,w=-1,N=5,R=-1;function O(){return!(n.unstable_now()-R<N)}function U(){if(x!==null){var P=n.unstable_now();R=P;var C=!0;try{C=x(!0,P)}finally{C?k():(A=!1,x=null)}}else A=!1}var k;if(typeof v=="function")k=function(){v(U)};else if(typeof MessageChannel<"u"){var D=new MessageChannel,X=D.port2;D.port1.onmessage=U,k=function(){X.postMessage(null)}}else k=function(){g(U,0)};function Y(P){x=P,A||(A=!0,k())}function I(P,C){w=g(function(){P(n.unstable_now())},C)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(P){P.callback=null},n.unstable_continueExecution=function(){m||d||(m=!0,Y(E))},n.unstable_forceFrameRate=function(P){0>P||125<P?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<P?Math.floor(1e3/P):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(P){switch(f){case 1:case 2:case 3:var C=3;break;default:C=f}var L=f;f=C;try{return P()}finally{f=L}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(P,C){switch(P){case 1:case 2:case 3:case 4:case 5:break;default:P=3}var L=f;f=P;try{return C()}finally{f=L}},n.unstable_scheduleCallback=function(P,C,L){var H=n.unstable_now();switch(typeof L=="object"&&L!==null?(L=L.delay,L=typeof L=="number"&&0<L?H+L:H):L=H,P){case 1:var se=-1;break;case 2:se=250;break;case 5:se=1073741823;break;case 4:se=1e4;break;default:se=5e3}return se=L+se,P={id:u++,callback:C,priorityLevel:P,startTime:L,expirationTime:se,sortIndex:-1},L>H?(P.sortIndex=L,e(c,P),t(l)===null&&P===t(c)&&(y?(p(w),w=-1):y=!0,I(_,L-H))):(P.sortIndex=se,e(l,P),m||d||(m=!0,Y(E))),P},n.unstable_shouldYield=O,n.unstable_wrapCallback=function(P){var C=f;return function(){var L=f;f=C;try{return P.apply(this,arguments)}finally{f=L}}}})(Pv);Cv.exports=Pv;var aM=Cv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lM=pa,jn=aM;function ge(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Lv=new Set,La={};function ws(n,e){uo(n,e),uo(n+"Capture",e)}function uo(n,e){for(La[n]=e,n=0;n<e.length;n++)Lv.add(e[n])}var hr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),uh=Object.prototype.hasOwnProperty,cM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Im={},Dm={};function uM(n){return uh.call(Dm,n)?!0:uh.call(Im,n)?!1:cM.test(n)?Dm[n]=!0:(Im[n]=!0,!1)}function fM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function hM(n,e,t,i){if(e===null||typeof e>"u"||fM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Nn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var ln={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){ln[n]=new Nn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];ln[e]=new Nn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){ln[n]=new Nn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){ln[n]=new Nn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){ln[n]=new Nn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){ln[n]=new Nn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){ln[n]=new Nn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){ln[n]=new Nn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){ln[n]=new Nn(n,5,!1,n.toLowerCase(),null,!1,!1)});var jd=/[\-:]([a-z])/g;function ep(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(jd,ep);ln[e]=new Nn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(jd,ep);ln[e]=new Nn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(jd,ep);ln[e]=new Nn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){ln[n]=new Nn(n,1,!1,n.toLowerCase(),null,!1,!1)});ln.xlinkHref=new Nn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){ln[n]=new Nn(n,1,!1,n.toLowerCase(),null,!0,!0)});function tp(n,e,t,i){var r=ln.hasOwnProperty(e)?ln[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(hM(e,t,r,i)&&(t=null),i||r===null?uM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var gr=lM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ml=Symbol.for("react.element"),Vs=Symbol.for("react.portal"),Ws=Symbol.for("react.fragment"),np=Symbol.for("react.strict_mode"),fh=Symbol.for("react.profiler"),Nv=Symbol.for("react.provider"),Iv=Symbol.for("react.context"),ip=Symbol.for("react.forward_ref"),hh=Symbol.for("react.suspense"),dh=Symbol.for("react.suspense_list"),rp=Symbol.for("react.memo"),Ar=Symbol.for("react.lazy"),Dv=Symbol.for("react.offscreen"),Um=Symbol.iterator;function Bo(n){return n===null||typeof n!="object"?null:(n=Um&&n[Um]||n["@@iterator"],typeof n=="function"?n:null)}var It=Object.assign,Xu;function sa(n){if(Xu===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Xu=e&&e[1]||""}return`
`+Xu+n}var Yu=!1;function qu(n,e){if(!n||Yu)return"";Yu=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Yu=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?sa(n):""}function dM(n){switch(n.tag){case 5:return sa(n.type);case 16:return sa("Lazy");case 13:return sa("Suspense");case 19:return sa("SuspenseList");case 0:case 2:case 15:return n=qu(n.type,!1),n;case 11:return n=qu(n.type.render,!1),n;case 1:return n=qu(n.type,!0),n;default:return""}}function ph(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Ws:return"Fragment";case Vs:return"Portal";case fh:return"Profiler";case np:return"StrictMode";case hh:return"Suspense";case dh:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Iv:return(n.displayName||"Context")+".Consumer";case Nv:return(n._context.displayName||"Context")+".Provider";case ip:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case rp:return e=n.displayName||null,e!==null?e:ph(n.type)||"Memo";case Ar:e=n._payload,n=n._init;try{return ph(n(e))}catch{}}return null}function pM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ph(e);case 8:return e===np?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Yr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Uv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function mM(n){var e=Uv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function gl(n){n._valueTracker||(n._valueTracker=mM(n))}function Fv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Uv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Oc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function mh(n,e){var t=e.checked;return It({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Fm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Yr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Ov(n,e){e=e.checked,e!=null&&tp(n,"checked",e,!1)}function gh(n,e){Ov(n,e);var t=Yr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?vh(n,e.type,t):e.hasOwnProperty("defaultValue")&&vh(n,e.type,Yr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Om(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function vh(n,e,t){(e!=="number"||Oc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var oa=Array.isArray;function to(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Yr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function _h(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ge(91));return It({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function km(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(ge(92));if(oa(t)){if(1<t.length)throw Error(ge(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Yr(t)}}function kv(n,e){var t=Yr(e.value),i=Yr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Bm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Bv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function xh(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Bv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var vl,zv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(vl=vl||document.createElement("div"),vl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=vl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Na(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var ga={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},gM=["Webkit","ms","Moz","O"];Object.keys(ga).forEach(function(n){gM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),ga[e]=ga[n]})});function Hv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||ga.hasOwnProperty(n)&&ga[n]?(""+e).trim():e+"px"}function Gv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Hv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var vM=It({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yh(n,e){if(e){if(vM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ge(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ge(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ge(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ge(62))}}function Mh(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Sh=null;function sp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var wh=null,no=null,io=null;function zm(n){if(n=cl(n)){if(typeof wh!="function")throw Error(ge(280));var e=n.stateNode;e&&(e=wu(e),wh(n.stateNode,n.type,e))}}function Vv(n){no?io?io.push(n):io=[n]:no=n}function Wv(){if(no){var n=no,e=io;if(io=no=null,zm(n),e)for(n=0;n<e.length;n++)zm(e[n])}}function Xv(n,e){return n(e)}function Yv(){}var $u=!1;function qv(n,e,t){if($u)return n(e,t);$u=!0;try{return Xv(n,e,t)}finally{$u=!1,(no!==null||io!==null)&&(Yv(),Wv())}}function Ia(n,e){var t=n.stateNode;if(t===null)return null;var i=wu(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(ge(231,e,typeof t));return t}var Eh=!1;if(hr)try{var zo={};Object.defineProperty(zo,"passive",{get:function(){Eh=!0}}),window.addEventListener("test",zo,zo),window.removeEventListener("test",zo,zo)}catch{Eh=!1}function _M(n,e,t,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var va=!1,kc=null,Bc=!1,Th=null,xM={onError:function(n){va=!0,kc=n}};function yM(n,e,t,i,r,s,o,a,l){va=!1,kc=null,_M.apply(xM,arguments)}function MM(n,e,t,i,r,s,o,a,l){if(yM.apply(this,arguments),va){if(va){var c=kc;va=!1,kc=null}else throw Error(ge(198));Bc||(Bc=!0,Th=c)}}function Es(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function $v(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Hm(n){if(Es(n)!==n)throw Error(ge(188))}function SM(n){var e=n.alternate;if(!e){if(e=Es(n),e===null)throw Error(ge(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Hm(r),n;if(s===i)return Hm(r),e;s=s.sibling}throw Error(ge(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(ge(189))}}if(t.alternate!==i)throw Error(ge(190))}if(t.tag!==3)throw Error(ge(188));return t.stateNode.current===t?n:e}function Kv(n){return n=SM(n),n!==null?Zv(n):null}function Zv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Zv(n);if(e!==null)return e;n=n.sibling}return null}var Jv=jn.unstable_scheduleCallback,Gm=jn.unstable_cancelCallback,wM=jn.unstable_shouldYield,EM=jn.unstable_requestPaint,Ft=jn.unstable_now,TM=jn.unstable_getCurrentPriorityLevel,op=jn.unstable_ImmediatePriority,Qv=jn.unstable_UserBlockingPriority,zc=jn.unstable_NormalPriority,AM=jn.unstable_LowPriority,jv=jn.unstable_IdlePriority,xu=null,Hi=null;function bM(n){if(Hi&&typeof Hi.onCommitFiberRoot=="function")try{Hi.onCommitFiberRoot(xu,n,void 0,(n.current.flags&128)===128)}catch{}}var Ri=Math.clz32?Math.clz32:PM,RM=Math.log,CM=Math.LN2;function PM(n){return n>>>=0,n===0?32:31-(RM(n)/CM|0)|0}var _l=64,xl=4194304;function aa(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Hc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=aa(a):(s&=o,s!==0&&(i=aa(s)))}else o=t&~r,o!==0?i=aa(o):s!==0&&(i=aa(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Ri(e),r=1<<t,i|=n[t],e&=~r;return i}function LM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function NM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Ri(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=LM(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Ah(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function e_(){var n=_l;return _l<<=1,!(_l&4194240)&&(_l=64),n}function Ku(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function al(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Ri(e),n[e]=t}function IM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Ri(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function ap(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Ri(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var gt=0;function t_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var n_,lp,i_,r_,s_,bh=!1,yl=[],Fr=null,Or=null,kr=null,Da=new Map,Ua=new Map,Cr=[],DM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Vm(n,e){switch(n){case"focusin":case"focusout":Fr=null;break;case"dragenter":case"dragleave":Or=null;break;case"mouseover":case"mouseout":kr=null;break;case"pointerover":case"pointerout":Da.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ua.delete(e.pointerId)}}function Ho(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=cl(e),e!==null&&lp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function UM(n,e,t,i,r){switch(e){case"focusin":return Fr=Ho(Fr,n,e,t,i,r),!0;case"dragenter":return Or=Ho(Or,n,e,t,i,r),!0;case"mouseover":return kr=Ho(kr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Da.set(s,Ho(Da.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ua.set(s,Ho(Ua.get(s)||null,n,e,t,i,r)),!0}return!1}function o_(n){var e=cs(n.target);if(e!==null){var t=Es(e);if(t!==null){if(e=t.tag,e===13){if(e=$v(t),e!==null){n.blockedOn=e,s_(n.priority,function(){i_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function _c(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Rh(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Sh=i,t.target.dispatchEvent(i),Sh=null}else return e=cl(t),e!==null&&lp(e),n.blockedOn=t,!1;e.shift()}return!0}function Wm(n,e,t){_c(n)&&t.delete(e)}function FM(){bh=!1,Fr!==null&&_c(Fr)&&(Fr=null),Or!==null&&_c(Or)&&(Or=null),kr!==null&&_c(kr)&&(kr=null),Da.forEach(Wm),Ua.forEach(Wm)}function Go(n,e){n.blockedOn===e&&(n.blockedOn=null,bh||(bh=!0,jn.unstable_scheduleCallback(jn.unstable_NormalPriority,FM)))}function Fa(n){function e(r){return Go(r,n)}if(0<yl.length){Go(yl[0],n);for(var t=1;t<yl.length;t++){var i=yl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Fr!==null&&Go(Fr,n),Or!==null&&Go(Or,n),kr!==null&&Go(kr,n),Da.forEach(e),Ua.forEach(e),t=0;t<Cr.length;t++)i=Cr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Cr.length&&(t=Cr[0],t.blockedOn===null);)o_(t),t.blockedOn===null&&Cr.shift()}var ro=gr.ReactCurrentBatchConfig,Gc=!0;function OM(n,e,t,i){var r=gt,s=ro.transition;ro.transition=null;try{gt=1,cp(n,e,t,i)}finally{gt=r,ro.transition=s}}function kM(n,e,t,i){var r=gt,s=ro.transition;ro.transition=null;try{gt=4,cp(n,e,t,i)}finally{gt=r,ro.transition=s}}function cp(n,e,t,i){if(Gc){var r=Rh(n,e,t,i);if(r===null)of(n,e,i,Vc,t),Vm(n,i);else if(UM(r,n,e,t,i))i.stopPropagation();else if(Vm(n,i),e&4&&-1<DM.indexOf(n)){for(;r!==null;){var s=cl(r);if(s!==null&&n_(s),s=Rh(n,e,t,i),s===null&&of(n,e,i,Vc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else of(n,e,i,null,t)}}var Vc=null;function Rh(n,e,t,i){if(Vc=null,n=sp(i),n=cs(n),n!==null)if(e=Es(n),e===null)n=null;else if(t=e.tag,t===13){if(n=$v(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Vc=n,null}function a_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(TM()){case op:return 1;case Qv:return 4;case zc:case AM:return 16;case jv:return 536870912;default:return 16}default:return 16}}var Nr=null,up=null,xc=null;function l_(){if(xc)return xc;var n,e=up,t=e.length,i,r="value"in Nr?Nr.value:Nr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return xc=r.slice(n,1<i?1-i:void 0)}function yc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Ml(){return!0}function Xm(){return!1}function ti(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Ml:Xm,this.isPropagationStopped=Xm,this}return It(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Ml)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Ml)},persist:function(){},isPersistent:Ml}),e}var Ro={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fp=ti(Ro),ll=It({},Ro,{view:0,detail:0}),BM=ti(ll),Zu,Ju,Vo,yu=It({},ll,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Vo&&(Vo&&n.type==="mousemove"?(Zu=n.screenX-Vo.screenX,Ju=n.screenY-Vo.screenY):Ju=Zu=0,Vo=n),Zu)},movementY:function(n){return"movementY"in n?n.movementY:Ju}}),Ym=ti(yu),zM=It({},yu,{dataTransfer:0}),HM=ti(zM),GM=It({},ll,{relatedTarget:0}),Qu=ti(GM),VM=It({},Ro,{animationName:0,elapsedTime:0,pseudoElement:0}),WM=ti(VM),XM=It({},Ro,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),YM=ti(XM),qM=It({},Ro,{data:0}),qm=ti(qM),$M={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},KM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ZM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function JM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=ZM[n])?!!e[n]:!1}function hp(){return JM}var QM=It({},ll,{key:function(n){if(n.key){var e=$M[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=yc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?KM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hp,charCode:function(n){return n.type==="keypress"?yc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?yc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),jM=ti(QM),eS=It({},yu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),$m=ti(eS),tS=It({},ll,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hp}),nS=ti(tS),iS=It({},Ro,{propertyName:0,elapsedTime:0,pseudoElement:0}),rS=ti(iS),sS=It({},yu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),oS=ti(sS),aS=[9,13,27,32],dp=hr&&"CompositionEvent"in window,_a=null;hr&&"documentMode"in document&&(_a=document.documentMode);var lS=hr&&"TextEvent"in window&&!_a,c_=hr&&(!dp||_a&&8<_a&&11>=_a),Km=" ",Zm=!1;function u_(n,e){switch(n){case"keyup":return aS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function f_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Xs=!1;function cS(n,e){switch(n){case"compositionend":return f_(e);case"keypress":return e.which!==32?null:(Zm=!0,Km);case"textInput":return n=e.data,n===Km&&Zm?null:n;default:return null}}function uS(n,e){if(Xs)return n==="compositionend"||!dp&&u_(n,e)?(n=l_(),xc=up=Nr=null,Xs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return c_&&e.locale!=="ko"?null:e.data;default:return null}}var fS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Jm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!fS[n.type]:e==="textarea"}function h_(n,e,t,i){Vv(i),e=Wc(e,"onChange"),0<e.length&&(t=new fp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var xa=null,Oa=null;function hS(n){w_(n,0)}function Mu(n){var e=$s(n);if(Fv(e))return n}function dS(n,e){if(n==="change")return e}var d_=!1;if(hr){var ju;if(hr){var ef="oninput"in document;if(!ef){var Qm=document.createElement("div");Qm.setAttribute("oninput","return;"),ef=typeof Qm.oninput=="function"}ju=ef}else ju=!1;d_=ju&&(!document.documentMode||9<document.documentMode)}function jm(){xa&&(xa.detachEvent("onpropertychange",p_),Oa=xa=null)}function p_(n){if(n.propertyName==="value"&&Mu(Oa)){var e=[];h_(e,Oa,n,sp(n)),qv(hS,e)}}function pS(n,e,t){n==="focusin"?(jm(),xa=e,Oa=t,xa.attachEvent("onpropertychange",p_)):n==="focusout"&&jm()}function mS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Mu(Oa)}function gS(n,e){if(n==="click")return Mu(e)}function vS(n,e){if(n==="input"||n==="change")return Mu(e)}function _S(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Pi=typeof Object.is=="function"?Object.is:_S;function ka(n,e){if(Pi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!uh.call(e,r)||!Pi(n[r],e[r]))return!1}return!0}function e0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function t0(n,e){var t=e0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=e0(t)}}function m_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?m_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function g_(){for(var n=window,e=Oc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Oc(n.document)}return e}function pp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function xS(n){var e=g_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&m_(t.ownerDocument.documentElement,t)){if(i!==null&&pp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=t0(t,s);var o=t0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var yS=hr&&"documentMode"in document&&11>=document.documentMode,Ys=null,Ch=null,ya=null,Ph=!1;function n0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Ph||Ys==null||Ys!==Oc(i)||(i=Ys,"selectionStart"in i&&pp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ya&&ka(ya,i)||(ya=i,i=Wc(Ch,"onSelect"),0<i.length&&(e=new fp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Ys)))}function Sl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var qs={animationend:Sl("Animation","AnimationEnd"),animationiteration:Sl("Animation","AnimationIteration"),animationstart:Sl("Animation","AnimationStart"),transitionend:Sl("Transition","TransitionEnd")},tf={},v_={};hr&&(v_=document.createElement("div").style,"AnimationEvent"in window||(delete qs.animationend.animation,delete qs.animationiteration.animation,delete qs.animationstart.animation),"TransitionEvent"in window||delete qs.transitionend.transition);function Su(n){if(tf[n])return tf[n];if(!qs[n])return n;var e=qs[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in v_)return tf[n]=e[t];return n}var __=Su("animationend"),x_=Su("animationiteration"),y_=Su("animationstart"),M_=Su("transitionend"),S_=new Map,i0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Kr(n,e){S_.set(n,e),ws(e,[n])}for(var nf=0;nf<i0.length;nf++){var rf=i0[nf],MS=rf.toLowerCase(),SS=rf[0].toUpperCase()+rf.slice(1);Kr(MS,"on"+SS)}Kr(__,"onAnimationEnd");Kr(x_,"onAnimationIteration");Kr(y_,"onAnimationStart");Kr("dblclick","onDoubleClick");Kr("focusin","onFocus");Kr("focusout","onBlur");Kr(M_,"onTransitionEnd");uo("onMouseEnter",["mouseout","mouseover"]);uo("onMouseLeave",["mouseout","mouseover"]);uo("onPointerEnter",["pointerout","pointerover"]);uo("onPointerLeave",["pointerout","pointerover"]);ws("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ws("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ws("onBeforeInput",["compositionend","keypress","textInput","paste"]);ws("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ws("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ws("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var la="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),wS=new Set("cancel close invalid load scroll toggle".split(" ").concat(la));function r0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,MM(i,e,void 0,n),n.currentTarget=null}function w_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;r0(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;r0(r,a,c),s=l}}}if(Bc)throw n=Th,Bc=!1,Th=null,n}function wt(n,e){var t=e[Uh];t===void 0&&(t=e[Uh]=new Set);var i=n+"__bubble";t.has(i)||(E_(e,n,2,!1),t.add(i))}function sf(n,e,t){var i=0;e&&(i|=4),E_(t,n,i,e)}var wl="_reactListening"+Math.random().toString(36).slice(2);function Ba(n){if(!n[wl]){n[wl]=!0,Lv.forEach(function(t){t!=="selectionchange"&&(wS.has(t)||sf(t,!1,n),sf(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[wl]||(e[wl]=!0,sf("selectionchange",!1,e))}}function E_(n,e,t,i){switch(a_(e)){case 1:var r=OM;break;case 4:r=kM;break;default:r=cp}t=r.bind(null,e,t,n),r=void 0,!Eh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function of(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=cs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}qv(function(){var c=s,u=sp(t),h=[];e:{var f=S_.get(n);if(f!==void 0){var d=fp,m=n;switch(n){case"keypress":if(yc(t)===0)break e;case"keydown":case"keyup":d=jM;break;case"focusin":m="focus",d=Qu;break;case"focusout":m="blur",d=Qu;break;case"beforeblur":case"afterblur":d=Qu;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=Ym;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=HM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=nS;break;case __:case x_:case y_:d=WM;break;case M_:d=rS;break;case"scroll":d=BM;break;case"wheel":d=oS;break;case"copy":case"cut":case"paste":d=YM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=$m}var y=(e&4)!==0,g=!y&&n==="scroll",p=y?f!==null?f+"Capture":null:f;y=[];for(var v=c,M;v!==null;){M=v;var _=M.stateNode;if(M.tag===5&&_!==null&&(M=_,p!==null&&(_=Ia(v,p),_!=null&&y.push(za(v,_,M)))),g)break;v=v.return}0<y.length&&(f=new d(f,m,null,t,u),h.push({event:f,listeners:y}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",d=n==="mouseout"||n==="pointerout",f&&t!==Sh&&(m=t.relatedTarget||t.fromElement)&&(cs(m)||m[dr]))break e;if((d||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,d?(m=t.relatedTarget||t.toElement,d=c,m=m?cs(m):null,m!==null&&(g=Es(m),m!==g||m.tag!==5&&m.tag!==6)&&(m=null)):(d=null,m=c),d!==m)){if(y=Ym,_="onMouseLeave",p="onMouseEnter",v="mouse",(n==="pointerout"||n==="pointerover")&&(y=$m,_="onPointerLeave",p="onPointerEnter",v="pointer"),g=d==null?f:$s(d),M=m==null?f:$s(m),f=new y(_,v+"leave",d,t,u),f.target=g,f.relatedTarget=M,_=null,cs(u)===c&&(y=new y(p,v+"enter",m,t,u),y.target=M,y.relatedTarget=g,_=y),g=_,d&&m)t:{for(y=d,p=m,v=0,M=y;M;M=bs(M))v++;for(M=0,_=p;_;_=bs(_))M++;for(;0<v-M;)y=bs(y),v--;for(;0<M-v;)p=bs(p),M--;for(;v--;){if(y===p||p!==null&&y===p.alternate)break t;y=bs(y),p=bs(p)}y=null}else y=null;d!==null&&s0(h,f,d,y,!1),m!==null&&g!==null&&s0(h,g,m,y,!0)}}e:{if(f=c?$s(c):window,d=f.nodeName&&f.nodeName.toLowerCase(),d==="select"||d==="input"&&f.type==="file")var E=dS;else if(Jm(f))if(d_)E=vS;else{E=mS;var A=pS}else(d=f.nodeName)&&d.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(E=gS);if(E&&(E=E(n,c))){h_(h,E,t,u);break e}A&&A(n,f,c),n==="focusout"&&(A=f._wrapperState)&&A.controlled&&f.type==="number"&&vh(f,"number",f.value)}switch(A=c?$s(c):window,n){case"focusin":(Jm(A)||A.contentEditable==="true")&&(Ys=A,Ch=c,ya=null);break;case"focusout":ya=Ch=Ys=null;break;case"mousedown":Ph=!0;break;case"contextmenu":case"mouseup":case"dragend":Ph=!1,n0(h,t,u);break;case"selectionchange":if(yS)break;case"keydown":case"keyup":n0(h,t,u)}var x;if(dp)e:{switch(n){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else Xs?u_(n,t)&&(w="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(w="onCompositionStart");w&&(c_&&t.locale!=="ko"&&(Xs||w!=="onCompositionStart"?w==="onCompositionEnd"&&Xs&&(x=l_()):(Nr=u,up="value"in Nr?Nr.value:Nr.textContent,Xs=!0)),A=Wc(c,w),0<A.length&&(w=new qm(w,n,null,t,u),h.push({event:w,listeners:A}),x?w.data=x:(x=f_(t),x!==null&&(w.data=x)))),(x=lS?cS(n,t):uS(n,t))&&(c=Wc(c,"onBeforeInput"),0<c.length&&(u=new qm("onBeforeInput","beforeinput",null,t,u),h.push({event:u,listeners:c}),u.data=x))}w_(h,e)})}function za(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Wc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ia(n,t),s!=null&&i.unshift(za(n,s,r)),s=Ia(n,e),s!=null&&i.push(za(n,s,r))),n=n.return}return i}function bs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function s0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Ia(t,s),l!=null&&o.unshift(za(t,l,a))):r||(l=Ia(t,s),l!=null&&o.push(za(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var ES=/\r\n?/g,TS=/\u0000|\uFFFD/g;function o0(n){return(typeof n=="string"?n:""+n).replace(ES,`
`).replace(TS,"")}function El(n,e,t){if(e=o0(e),o0(n)!==e&&t)throw Error(ge(425))}function Xc(){}var Lh=null,Nh=null;function Ih(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Dh=typeof setTimeout=="function"?setTimeout:void 0,AS=typeof clearTimeout=="function"?clearTimeout:void 0,a0=typeof Promise=="function"?Promise:void 0,bS=typeof queueMicrotask=="function"?queueMicrotask:typeof a0<"u"?function(n){return a0.resolve(null).then(n).catch(RS)}:Dh;function RS(n){setTimeout(function(){throw n})}function af(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Fa(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Fa(e)}function Br(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function l0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Co=Math.random().toString(36).slice(2),Bi="__reactFiber$"+Co,Ha="__reactProps$"+Co,dr="__reactContainer$"+Co,Uh="__reactEvents$"+Co,CS="__reactListeners$"+Co,PS="__reactHandles$"+Co;function cs(n){var e=n[Bi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[dr]||t[Bi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=l0(n);n!==null;){if(t=n[Bi])return t;n=l0(n)}return e}n=t,t=n.parentNode}return null}function cl(n){return n=n[Bi]||n[dr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function $s(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(ge(33))}function wu(n){return n[Ha]||null}var Fh=[],Ks=-1;function Zr(n){return{current:n}}function Et(n){0>Ks||(n.current=Fh[Ks],Fh[Ks]=null,Ks--)}function St(n,e){Ks++,Fh[Ks]=n.current,n.current=e}var qr={},xn=Zr(qr),Fn=Zr(!1),ms=qr;function fo(n,e){var t=n.type.contextTypes;if(!t)return qr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function On(n){return n=n.childContextTypes,n!=null}function Yc(){Et(Fn),Et(xn)}function c0(n,e,t){if(xn.current!==qr)throw Error(ge(168));St(xn,e),St(Fn,t)}function T_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ge(108,pM(n)||"Unknown",r));return It({},t,i)}function qc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||qr,ms=xn.current,St(xn,n),St(Fn,Fn.current),!0}function u0(n,e,t){var i=n.stateNode;if(!i)throw Error(ge(169));t?(n=T_(n,e,ms),i.__reactInternalMemoizedMergedChildContext=n,Et(Fn),Et(xn),St(xn,n)):Et(Fn),St(Fn,t)}var rr=null,Eu=!1,lf=!1;function A_(n){rr===null?rr=[n]:rr.push(n)}function LS(n){Eu=!0,A_(n)}function Jr(){if(!lf&&rr!==null){lf=!0;var n=0,e=gt;try{var t=rr;for(gt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}rr=null,Eu=!1}catch(r){throw rr!==null&&(rr=rr.slice(n+1)),Jv(op,Jr),r}finally{gt=e,lf=!1}}return null}var Zs=[],Js=0,$c=null,Kc=0,oi=[],ai=0,gs=null,or=1,ar="";function as(n,e){Zs[Js++]=Kc,Zs[Js++]=$c,$c=n,Kc=e}function b_(n,e,t){oi[ai++]=or,oi[ai++]=ar,oi[ai++]=gs,gs=n;var i=or;n=ar;var r=32-Ri(i)-1;i&=~(1<<r),t+=1;var s=32-Ri(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,or=1<<32-Ri(e)+r|t<<r|i,ar=s+n}else or=1<<s|t<<r|i,ar=n}function mp(n){n.return!==null&&(as(n,1),b_(n,1,0))}function gp(n){for(;n===$c;)$c=Zs[--Js],Zs[Js]=null,Kc=Zs[--Js],Zs[Js]=null;for(;n===gs;)gs=oi[--ai],oi[ai]=null,ar=oi[--ai],oi[ai]=null,or=oi[--ai],oi[ai]=null}var Jn=null,Kn=null,At=!1,Ei=null;function R_(n,e){var t=ci(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function f0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Jn=n,Kn=Br(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Jn=n,Kn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=gs!==null?{id:or,overflow:ar}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=ci(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Jn=n,Kn=null,!0):!1;default:return!1}}function Oh(n){return(n.mode&1)!==0&&(n.flags&128)===0}function kh(n){if(At){var e=Kn;if(e){var t=e;if(!f0(n,e)){if(Oh(n))throw Error(ge(418));e=Br(t.nextSibling);var i=Jn;e&&f0(n,e)?R_(i,t):(n.flags=n.flags&-4097|2,At=!1,Jn=n)}}else{if(Oh(n))throw Error(ge(418));n.flags=n.flags&-4097|2,At=!1,Jn=n}}}function h0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Jn=n}function Tl(n){if(n!==Jn)return!1;if(!At)return h0(n),At=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Ih(n.type,n.memoizedProps)),e&&(e=Kn)){if(Oh(n))throw C_(),Error(ge(418));for(;e;)R_(n,e),e=Br(e.nextSibling)}if(h0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(ge(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Kn=Br(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Kn=null}}else Kn=Jn?Br(n.stateNode.nextSibling):null;return!0}function C_(){for(var n=Kn;n;)n=Br(n.nextSibling)}function ho(){Kn=Jn=null,At=!1}function vp(n){Ei===null?Ei=[n]:Ei.push(n)}var NS=gr.ReactCurrentBatchConfig;function Wo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(ge(309));var i=t.stateNode}if(!i)throw Error(ge(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(ge(284));if(!t._owner)throw Error(ge(290,n))}return n}function Al(n,e){throw n=Object.prototype.toString.call(e),Error(ge(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function d0(n){var e=n._init;return e(n._payload)}function P_(n){function e(p,v){if(n){var M=p.deletions;M===null?(p.deletions=[v],p.flags|=16):M.push(v)}}function t(p,v){if(!n)return null;for(;v!==null;)e(p,v),v=v.sibling;return null}function i(p,v){for(p=new Map;v!==null;)v.key!==null?p.set(v.key,v):p.set(v.index,v),v=v.sibling;return p}function r(p,v){return p=Vr(p,v),p.index=0,p.sibling=null,p}function s(p,v,M){return p.index=M,n?(M=p.alternate,M!==null?(M=M.index,M<v?(p.flags|=2,v):M):(p.flags|=2,v)):(p.flags|=1048576,v)}function o(p){return n&&p.alternate===null&&(p.flags|=2),p}function a(p,v,M,_){return v===null||v.tag!==6?(v=mf(M,p.mode,_),v.return=p,v):(v=r(v,M),v.return=p,v)}function l(p,v,M,_){var E=M.type;return E===Ws?u(p,v,M.props.children,_,M.key):v!==null&&(v.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ar&&d0(E)===v.type)?(_=r(v,M.props),_.ref=Wo(p,v,M),_.return=p,_):(_=bc(M.type,M.key,M.props,null,p.mode,_),_.ref=Wo(p,v,M),_.return=p,_)}function c(p,v,M,_){return v===null||v.tag!==4||v.stateNode.containerInfo!==M.containerInfo||v.stateNode.implementation!==M.implementation?(v=gf(M,p.mode,_),v.return=p,v):(v=r(v,M.children||[]),v.return=p,v)}function u(p,v,M,_,E){return v===null||v.tag!==7?(v=ds(M,p.mode,_,E),v.return=p,v):(v=r(v,M),v.return=p,v)}function h(p,v,M){if(typeof v=="string"&&v!==""||typeof v=="number")return v=mf(""+v,p.mode,M),v.return=p,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ml:return M=bc(v.type,v.key,v.props,null,p.mode,M),M.ref=Wo(p,null,v),M.return=p,M;case Vs:return v=gf(v,p.mode,M),v.return=p,v;case Ar:var _=v._init;return h(p,_(v._payload),M)}if(oa(v)||Bo(v))return v=ds(v,p.mode,M,null),v.return=p,v;Al(p,v)}return null}function f(p,v,M,_){var E=v!==null?v.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return E!==null?null:a(p,v,""+M,_);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case ml:return M.key===E?l(p,v,M,_):null;case Vs:return M.key===E?c(p,v,M,_):null;case Ar:return E=M._init,f(p,v,E(M._payload),_)}if(oa(M)||Bo(M))return E!==null?null:u(p,v,M,_,null);Al(p,M)}return null}function d(p,v,M,_,E){if(typeof _=="string"&&_!==""||typeof _=="number")return p=p.get(M)||null,a(v,p,""+_,E);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case ml:return p=p.get(_.key===null?M:_.key)||null,l(v,p,_,E);case Vs:return p=p.get(_.key===null?M:_.key)||null,c(v,p,_,E);case Ar:var A=_._init;return d(p,v,M,A(_._payload),E)}if(oa(_)||Bo(_))return p=p.get(M)||null,u(v,p,_,E,null);Al(v,_)}return null}function m(p,v,M,_){for(var E=null,A=null,x=v,w=v=0,N=null;x!==null&&w<M.length;w++){x.index>w?(N=x,x=null):N=x.sibling;var R=f(p,x,M[w],_);if(R===null){x===null&&(x=N);break}n&&x&&R.alternate===null&&e(p,x),v=s(R,v,w),A===null?E=R:A.sibling=R,A=R,x=N}if(w===M.length)return t(p,x),At&&as(p,w),E;if(x===null){for(;w<M.length;w++)x=h(p,M[w],_),x!==null&&(v=s(x,v,w),A===null?E=x:A.sibling=x,A=x);return At&&as(p,w),E}for(x=i(p,x);w<M.length;w++)N=d(x,p,w,M[w],_),N!==null&&(n&&N.alternate!==null&&x.delete(N.key===null?w:N.key),v=s(N,v,w),A===null?E=N:A.sibling=N,A=N);return n&&x.forEach(function(O){return e(p,O)}),At&&as(p,w),E}function y(p,v,M,_){var E=Bo(M);if(typeof E!="function")throw Error(ge(150));if(M=E.call(M),M==null)throw Error(ge(151));for(var A=E=null,x=v,w=v=0,N=null,R=M.next();x!==null&&!R.done;w++,R=M.next()){x.index>w?(N=x,x=null):N=x.sibling;var O=f(p,x,R.value,_);if(O===null){x===null&&(x=N);break}n&&x&&O.alternate===null&&e(p,x),v=s(O,v,w),A===null?E=O:A.sibling=O,A=O,x=N}if(R.done)return t(p,x),At&&as(p,w),E;if(x===null){for(;!R.done;w++,R=M.next())R=h(p,R.value,_),R!==null&&(v=s(R,v,w),A===null?E=R:A.sibling=R,A=R);return At&&as(p,w),E}for(x=i(p,x);!R.done;w++,R=M.next())R=d(x,p,w,R.value,_),R!==null&&(n&&R.alternate!==null&&x.delete(R.key===null?w:R.key),v=s(R,v,w),A===null?E=R:A.sibling=R,A=R);return n&&x.forEach(function(U){return e(p,U)}),At&&as(p,w),E}function g(p,v,M,_){if(typeof M=="object"&&M!==null&&M.type===Ws&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case ml:e:{for(var E=M.key,A=v;A!==null;){if(A.key===E){if(E=M.type,E===Ws){if(A.tag===7){t(p,A.sibling),v=r(A,M.props.children),v.return=p,p=v;break e}}else if(A.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ar&&d0(E)===A.type){t(p,A.sibling),v=r(A,M.props),v.ref=Wo(p,A,M),v.return=p,p=v;break e}t(p,A);break}else e(p,A);A=A.sibling}M.type===Ws?(v=ds(M.props.children,p.mode,_,M.key),v.return=p,p=v):(_=bc(M.type,M.key,M.props,null,p.mode,_),_.ref=Wo(p,v,M),_.return=p,p=_)}return o(p);case Vs:e:{for(A=M.key;v!==null;){if(v.key===A)if(v.tag===4&&v.stateNode.containerInfo===M.containerInfo&&v.stateNode.implementation===M.implementation){t(p,v.sibling),v=r(v,M.children||[]),v.return=p,p=v;break e}else{t(p,v);break}else e(p,v);v=v.sibling}v=gf(M,p.mode,_),v.return=p,p=v}return o(p);case Ar:return A=M._init,g(p,v,A(M._payload),_)}if(oa(M))return m(p,v,M,_);if(Bo(M))return y(p,v,M,_);Al(p,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,v!==null&&v.tag===6?(t(p,v.sibling),v=r(v,M),v.return=p,p=v):(t(p,v),v=mf(M,p.mode,_),v.return=p,p=v),o(p)):t(p,v)}return g}var po=P_(!0),L_=P_(!1),Zc=Zr(null),Jc=null,Qs=null,_p=null;function xp(){_p=Qs=Jc=null}function yp(n){var e=Zc.current;Et(Zc),n._currentValue=e}function Bh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function so(n,e){Jc=n,_p=Qs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Dn=!0),n.firstContext=null)}function hi(n){var e=n._currentValue;if(_p!==n)if(n={context:n,memoizedValue:e,next:null},Qs===null){if(Jc===null)throw Error(ge(308));Qs=n,Jc.dependencies={lanes:0,firstContext:n}}else Qs=Qs.next=n;return e}var us=null;function Mp(n){us===null?us=[n]:us.push(n)}function N_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Mp(e)):(t.next=r.next,r.next=t),e.interleaved=t,pr(n,i)}function pr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var br=!1;function Sp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function I_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function cr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function zr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,ft&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,pr(n,t)}return r=i.interleaved,r===null?(e.next=e,Mp(i)):(e.next=r.next,r.next=e),i.interleaved=e,pr(n,t)}function Mc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,ap(n,t)}}function p0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Qc(n,e,t,i){var r=n.updateQueue;br=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=n.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,u=c=l=null,a=s;do{var f=a.lane,d=a.eventTime;if((i&f)===f){u!==null&&(u=u.next={eventTime:d,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,y=a;switch(f=e,d=t,y.tag){case 1:if(m=y.payload,typeof m=="function"){h=m.call(d,h,f);break e}h=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=y.payload,f=typeof m=="function"?m.call(d,h,f):m,f==null)break e;h=It({},h,f);break e;case 2:br=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else d={eventTime:d,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=d,l=h):u=u.next=d,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(u===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);_s|=o,n.lanes=o,n.memoizedState=h}}function m0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(ge(191,r));r.call(i)}}}var ul={},Gi=Zr(ul),Ga=Zr(ul),Va=Zr(ul);function fs(n){if(n===ul)throw Error(ge(174));return n}function wp(n,e){switch(St(Va,e),St(Ga,n),St(Gi,ul),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:xh(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=xh(e,n)}Et(Gi),St(Gi,e)}function mo(){Et(Gi),Et(Ga),Et(Va)}function D_(n){fs(Va.current);var e=fs(Gi.current),t=xh(e,n.type);e!==t&&(St(Ga,n),St(Gi,t))}function Ep(n){Ga.current===n&&(Et(Gi),Et(Ga))}var Ct=Zr(0);function jc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var cf=[];function Tp(){for(var n=0;n<cf.length;n++)cf[n]._workInProgressVersionPrimary=null;cf.length=0}var Sc=gr.ReactCurrentDispatcher,uf=gr.ReactCurrentBatchConfig,vs=0,Nt=null,Wt=null,jt=null,eu=!1,Ma=!1,Wa=0,IS=0;function hn(){throw Error(ge(321))}function Ap(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Pi(n[t],e[t]))return!1;return!0}function bp(n,e,t,i,r,s){if(vs=s,Nt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Sc.current=n===null||n.memoizedState===null?OS:kS,n=t(i,r),Ma){s=0;do{if(Ma=!1,Wa=0,25<=s)throw Error(ge(301));s+=1,jt=Wt=null,e.updateQueue=null,Sc.current=BS,n=t(i,r)}while(Ma)}if(Sc.current=tu,e=Wt!==null&&Wt.next!==null,vs=0,jt=Wt=Nt=null,eu=!1,e)throw Error(ge(300));return n}function Rp(){var n=Wa!==0;return Wa=0,n}function Fi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return jt===null?Nt.memoizedState=jt=n:jt=jt.next=n,jt}function di(){if(Wt===null){var n=Nt.alternate;n=n!==null?n.memoizedState:null}else n=Wt.next;var e=jt===null?Nt.memoizedState:jt.next;if(e!==null)jt=e,Wt=n;else{if(n===null)throw Error(ge(310));Wt=n,n={memoizedState:Wt.memoizedState,baseState:Wt.baseState,baseQueue:Wt.baseQueue,queue:Wt.queue,next:null},jt===null?Nt.memoizedState=jt=n:jt=jt.next=n}return jt}function Xa(n,e){return typeof e=="function"?e(n):e}function ff(n){var e=di(),t=e.queue;if(t===null)throw Error(ge(311));t.lastRenderedReducer=n;var i=Wt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((vs&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var h={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Nt.lanes|=u,_s|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,Pi(i,e.memoizedState)||(Dn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Nt.lanes|=s,_s|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function hf(n){var e=di(),t=e.queue;if(t===null)throw Error(ge(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Pi(s,e.memoizedState)||(Dn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function U_(){}function F_(n,e){var t=Nt,i=di(),r=e(),s=!Pi(i.memoizedState,r);if(s&&(i.memoizedState=r,Dn=!0),i=i.queue,Cp(B_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||jt!==null&&jt.memoizedState.tag&1){if(t.flags|=2048,Ya(9,k_.bind(null,t,i,r,e),void 0,null),en===null)throw Error(ge(349));vs&30||O_(t,e,r)}return r}function O_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Nt.updateQueue,e===null?(e={lastEffect:null,stores:null},Nt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function k_(n,e,t,i){e.value=t,e.getSnapshot=i,z_(e)&&H_(n)}function B_(n,e,t){return t(function(){z_(e)&&H_(n)})}function z_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Pi(n,t)}catch{return!0}}function H_(n){var e=pr(n,1);e!==null&&Ci(e,n,1,-1)}function g0(n){var e=Fi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Xa,lastRenderedState:n},e.queue=n,n=n.dispatch=FS.bind(null,Nt,n),[e.memoizedState,n]}function Ya(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Nt.updateQueue,e===null?(e={lastEffect:null,stores:null},Nt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function G_(){return di().memoizedState}function wc(n,e,t,i){var r=Fi();Nt.flags|=n,r.memoizedState=Ya(1|e,t,void 0,i===void 0?null:i)}function Tu(n,e,t,i){var r=di();i=i===void 0?null:i;var s=void 0;if(Wt!==null){var o=Wt.memoizedState;if(s=o.destroy,i!==null&&Ap(i,o.deps)){r.memoizedState=Ya(e,t,s,i);return}}Nt.flags|=n,r.memoizedState=Ya(1|e,t,s,i)}function v0(n,e){return wc(8390656,8,n,e)}function Cp(n,e){return Tu(2048,8,n,e)}function V_(n,e){return Tu(4,2,n,e)}function W_(n,e){return Tu(4,4,n,e)}function X_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Y_(n,e,t){return t=t!=null?t.concat([n]):null,Tu(4,4,X_.bind(null,e,n),t)}function Pp(){}function q_(n,e){var t=di();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Ap(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function $_(n,e){var t=di();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Ap(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function K_(n,e,t){return vs&21?(Pi(t,e)||(t=e_(),Nt.lanes|=t,_s|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Dn=!0),n.memoizedState=t)}function DS(n,e){var t=gt;gt=t!==0&&4>t?t:4,n(!0);var i=uf.transition;uf.transition={};try{n(!1),e()}finally{gt=t,uf.transition=i}}function Z_(){return di().memoizedState}function US(n,e,t){var i=Gr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},J_(n))Q_(e,t);else if(t=N_(n,e,t,i),t!==null){var r=bn();Ci(t,n,i,r),j_(t,e,i)}}function FS(n,e,t){var i=Gr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(J_(n))Q_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Pi(a,o)){var l=e.interleaved;l===null?(r.next=r,Mp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=N_(n,e,r,i),t!==null&&(r=bn(),Ci(t,n,i,r),j_(t,e,i))}}function J_(n){var e=n.alternate;return n===Nt||e!==null&&e===Nt}function Q_(n,e){Ma=eu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function j_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,ap(n,t)}}var tu={readContext:hi,useCallback:hn,useContext:hn,useEffect:hn,useImperativeHandle:hn,useInsertionEffect:hn,useLayoutEffect:hn,useMemo:hn,useReducer:hn,useRef:hn,useState:hn,useDebugValue:hn,useDeferredValue:hn,useTransition:hn,useMutableSource:hn,useSyncExternalStore:hn,useId:hn,unstable_isNewReconciler:!1},OS={readContext:hi,useCallback:function(n,e){return Fi().memoizedState=[n,e===void 0?null:e],n},useContext:hi,useEffect:v0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,wc(4194308,4,X_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return wc(4194308,4,n,e)},useInsertionEffect:function(n,e){return wc(4,2,n,e)},useMemo:function(n,e){var t=Fi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Fi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=US.bind(null,Nt,n),[i.memoizedState,n]},useRef:function(n){var e=Fi();return n={current:n},e.memoizedState=n},useState:g0,useDebugValue:Pp,useDeferredValue:function(n){return Fi().memoizedState=n},useTransition:function(){var n=g0(!1),e=n[0];return n=DS.bind(null,n[1]),Fi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Nt,r=Fi();if(At){if(t===void 0)throw Error(ge(407));t=t()}else{if(t=e(),en===null)throw Error(ge(349));vs&30||O_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,v0(B_.bind(null,i,s,n),[n]),i.flags|=2048,Ya(9,k_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Fi(),e=en.identifierPrefix;if(At){var t=ar,i=or;t=(i&~(1<<32-Ri(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Wa++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=IS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},kS={readContext:hi,useCallback:q_,useContext:hi,useEffect:Cp,useImperativeHandle:Y_,useInsertionEffect:V_,useLayoutEffect:W_,useMemo:$_,useReducer:ff,useRef:G_,useState:function(){return ff(Xa)},useDebugValue:Pp,useDeferredValue:function(n){var e=di();return K_(e,Wt.memoizedState,n)},useTransition:function(){var n=ff(Xa)[0],e=di().memoizedState;return[n,e]},useMutableSource:U_,useSyncExternalStore:F_,useId:Z_,unstable_isNewReconciler:!1},BS={readContext:hi,useCallback:q_,useContext:hi,useEffect:Cp,useImperativeHandle:Y_,useInsertionEffect:V_,useLayoutEffect:W_,useMemo:$_,useReducer:hf,useRef:G_,useState:function(){return hf(Xa)},useDebugValue:Pp,useDeferredValue:function(n){var e=di();return Wt===null?e.memoizedState=n:K_(e,Wt.memoizedState,n)},useTransition:function(){var n=hf(Xa)[0],e=di().memoizedState;return[n,e]},useMutableSource:U_,useSyncExternalStore:F_,useId:Z_,unstable_isNewReconciler:!1};function Si(n,e){if(n&&n.defaultProps){e=It({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function zh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:It({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Au={isMounted:function(n){return(n=n._reactInternals)?Es(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=bn(),r=Gr(n),s=cr(i,r);s.payload=e,t!=null&&(s.callback=t),e=zr(n,s,r),e!==null&&(Ci(e,n,r,i),Mc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=bn(),r=Gr(n),s=cr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=zr(n,s,r),e!==null&&(Ci(e,n,r,i),Mc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=bn(),i=Gr(n),r=cr(t,i);r.tag=2,e!=null&&(r.callback=e),e=zr(n,r,i),e!==null&&(Ci(e,n,i,t),Mc(e,n,i))}};function _0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!ka(t,i)||!ka(r,s):!0}function ex(n,e,t){var i=!1,r=qr,s=e.contextType;return typeof s=="object"&&s!==null?s=hi(s):(r=On(e)?ms:xn.current,i=e.contextTypes,s=(i=i!=null)?fo(n,r):qr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Au,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function x0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Au.enqueueReplaceState(e,e.state,null)}function Hh(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Sp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=hi(s):(s=On(e)?ms:xn.current,r.context=fo(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(zh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Au.enqueueReplaceState(r,r.state,null),Qc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function go(n,e){try{var t="",i=e;do t+=dM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function df(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Gh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var zS=typeof WeakMap=="function"?WeakMap:Map;function tx(n,e,t){t=cr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){iu||(iu=!0,Qh=i),Gh(n,e)},t}function nx(n,e,t){t=cr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Gh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Gh(n,e),typeof i!="function"&&(Hr===null?Hr=new Set([this]):Hr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function y0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new zS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=e1.bind(null,n,e,t),e.then(n,n))}function M0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function S0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=cr(-1,1),e.tag=2,zr(t,e,1))),t.lanes|=1),n)}var HS=gr.ReactCurrentOwner,Dn=!1;function Tn(n,e,t,i){e.child=n===null?L_(e,null,t,i):po(e,n.child,t,i)}function w0(n,e,t,i,r){t=t.render;var s=e.ref;return so(e,r),i=bp(n,e,t,i,s,r),t=Rp(),n!==null&&!Dn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,mr(n,e,r)):(At&&t&&mp(e),e.flags|=1,Tn(n,e,i,r),e.child)}function E0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!kp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,ix(n,e,s,i,r)):(n=bc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:ka,t(o,i)&&n.ref===e.ref)return mr(n,e,r)}return e.flags|=1,n=Vr(s,i),n.ref=e.ref,n.return=e,e.child=n}function ix(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(ka(s,i)&&n.ref===e.ref)if(Dn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Dn=!0);else return e.lanes=n.lanes,mr(n,e,r)}return Vh(n,e,t,i,r)}function rx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},St(eo,Xn),Xn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,St(eo,Xn),Xn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,St(eo,Xn),Xn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,St(eo,Xn),Xn|=i;return Tn(n,e,r,t),e.child}function sx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Vh(n,e,t,i,r){var s=On(t)?ms:xn.current;return s=fo(e,s),so(e,r),t=bp(n,e,t,i,s,r),i=Rp(),n!==null&&!Dn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,mr(n,e,r)):(At&&i&&mp(e),e.flags|=1,Tn(n,e,t,r),e.child)}function T0(n,e,t,i,r){if(On(t)){var s=!0;qc(e)}else s=!1;if(so(e,r),e.stateNode===null)Ec(n,e),ex(e,t,i),Hh(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=hi(c):(c=On(t)?ms:xn.current,c=fo(e,c));var u=t.getDerivedStateFromProps,h=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&x0(e,o,i,c),br=!1;var f=e.memoizedState;o.state=f,Qc(e,i,o,r),l=e.memoizedState,a!==i||f!==l||Fn.current||br?(typeof u=="function"&&(zh(e,t,u,i),l=e.memoizedState),(a=br||_0(e,t,a,i,f,l,c))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,I_(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:Si(e.type,a),o.props=c,h=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=hi(l):(l=On(t)?ms:xn.current,l=fo(e,l));var d=t.getDerivedStateFromProps;(u=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&x0(e,o,i,l),br=!1,f=e.memoizedState,o.state=f,Qc(e,i,o,r);var m=e.memoizedState;a!==h||f!==m||Fn.current||br?(typeof d=="function"&&(zh(e,t,d,i),m=e.memoizedState),(c=br||_0(e,t,c,i,f,m,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return Wh(n,e,t,i,s,r)}function Wh(n,e,t,i,r,s){sx(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&u0(e,t,!1),mr(n,e,s);i=e.stateNode,HS.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=po(e,n.child,null,s),e.child=po(e,null,a,s)):Tn(n,e,a,s),e.memoizedState=i.state,r&&u0(e,t,!0),e.child}function ox(n){var e=n.stateNode;e.pendingContext?c0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&c0(n,e.context,!1),wp(n,e.containerInfo)}function A0(n,e,t,i,r){return ho(),vp(r),e.flags|=256,Tn(n,e,t,i),e.child}var Xh={dehydrated:null,treeContext:null,retryLane:0};function Yh(n){return{baseLanes:n,cachePool:null,transitions:null}}function ax(n,e,t){var i=e.pendingProps,r=Ct.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),St(Ct,r&1),n===null)return kh(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Cu(o,i,0,null),n=ds(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Yh(t),e.memoizedState=Xh,n):Lp(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return GS(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Vr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Vr(a,s):(s=ds(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Yh(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Xh,i}return s=n.child,n=s.sibling,i=Vr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Lp(n,e){return e=Cu({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function bl(n,e,t,i){return i!==null&&vp(i),po(e,n.child,null,t),n=Lp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function GS(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=df(Error(ge(422))),bl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Cu({mode:"visible",children:i.children},r,0,null),s=ds(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&po(e,n.child,null,o),e.child.memoizedState=Yh(o),e.memoizedState=Xh,s);if(!(e.mode&1))return bl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ge(419)),i=df(s,i,void 0),bl(n,e,o,i)}if(a=(o&n.childLanes)!==0,Dn||a){if(i=en,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,pr(n,r),Ci(i,n,r,-1))}return Op(),i=df(Error(ge(421))),bl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=t1.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Kn=Br(r.nextSibling),Jn=e,At=!0,Ei=null,n!==null&&(oi[ai++]=or,oi[ai++]=ar,oi[ai++]=gs,or=n.id,ar=n.overflow,gs=e),e=Lp(e,i.children),e.flags|=4096,e)}function b0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Bh(n.return,e,t)}function pf(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function lx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Tn(n,e,i.children,t),i=Ct.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&b0(n,t,e);else if(n.tag===19)b0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(St(Ct,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&jc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),pf(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&jc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}pf(e,!0,t,null,s);break;case"together":pf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Ec(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function mr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),_s|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(ge(153));if(e.child!==null){for(n=e.child,t=Vr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Vr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function VS(n,e,t){switch(e.tag){case 3:ox(e),ho();break;case 5:D_(e);break;case 1:On(e.type)&&qc(e);break;case 4:wp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;St(Zc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(St(Ct,Ct.current&1),e.flags|=128,null):t&e.child.childLanes?ax(n,e,t):(St(Ct,Ct.current&1),n=mr(n,e,t),n!==null?n.sibling:null);St(Ct,Ct.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return lx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),St(Ct,Ct.current),i)break;return null;case 22:case 23:return e.lanes=0,rx(n,e,t)}return mr(n,e,t)}var cx,qh,ux,fx;cx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};qh=function(){};ux=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,fs(Gi.current);var s=null;switch(t){case"input":r=mh(n,r),i=mh(n,i),s=[];break;case"select":r=It({},r,{value:void 0}),i=It({},i,{value:void 0}),s=[];break;case"textarea":r=_h(n,r),i=_h(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Xc)}yh(t,i);var o;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(La.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(La.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&wt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};fx=function(n,e,t,i){t!==i&&(e.flags|=4)};function Xo(n,e){if(!At)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function dn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function WS(n,e,t){var i=e.pendingProps;switch(gp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return dn(e),null;case 1:return On(e.type)&&Yc(),dn(e),null;case 3:return i=e.stateNode,mo(),Et(Fn),Et(xn),Tp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Tl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ei!==null&&(td(Ei),Ei=null))),qh(n,e),dn(e),null;case 5:Ep(e);var r=fs(Va.current);if(t=e.type,n!==null&&e.stateNode!=null)ux(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ge(166));return dn(e),null}if(n=fs(Gi.current),Tl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Bi]=e,i[Ha]=s,n=(e.mode&1)!==0,t){case"dialog":wt("cancel",i),wt("close",i);break;case"iframe":case"object":case"embed":wt("load",i);break;case"video":case"audio":for(r=0;r<la.length;r++)wt(la[r],i);break;case"source":wt("error",i);break;case"img":case"image":case"link":wt("error",i),wt("load",i);break;case"details":wt("toggle",i);break;case"input":Fm(i,s),wt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},wt("invalid",i);break;case"textarea":km(i,s),wt("invalid",i)}yh(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&El(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&El(i.textContent,a,n),r=["children",""+a]):La.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&wt("scroll",i)}switch(t){case"input":gl(i),Om(i,s,!0);break;case"textarea":gl(i),Bm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Xc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Bv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Bi]=e,n[Ha]=i,cx(n,e,!1,!1),e.stateNode=n;e:{switch(o=Mh(t,i),t){case"dialog":wt("cancel",n),wt("close",n),r=i;break;case"iframe":case"object":case"embed":wt("load",n),r=i;break;case"video":case"audio":for(r=0;r<la.length;r++)wt(la[r],n);r=i;break;case"source":wt("error",n),r=i;break;case"img":case"image":case"link":wt("error",n),wt("load",n),r=i;break;case"details":wt("toggle",n),r=i;break;case"input":Fm(n,i),r=mh(n,i),wt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=It({},i,{value:void 0}),wt("invalid",n);break;case"textarea":km(n,i),r=_h(n,i),wt("invalid",n);break;default:r=i}yh(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Gv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&zv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Na(n,l):typeof l=="number"&&Na(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(La.hasOwnProperty(s)?l!=null&&s==="onScroll"&&wt("scroll",n):l!=null&&tp(n,s,l,o))}switch(t){case"input":gl(n),Om(n,i,!1);break;case"textarea":gl(n),Bm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Yr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?to(n,!!i.multiple,s,!1):i.defaultValue!=null&&to(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Xc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return dn(e),null;case 6:if(n&&e.stateNode!=null)fx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ge(166));if(t=fs(Va.current),fs(Gi.current),Tl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Bi]=e,(s=i.nodeValue!==t)&&(n=Jn,n!==null))switch(n.tag){case 3:El(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&El(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Bi]=e,e.stateNode=i}return dn(e),null;case 13:if(Et(Ct),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(At&&Kn!==null&&e.mode&1&&!(e.flags&128))C_(),ho(),e.flags|=98560,s=!1;else if(s=Tl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(ge(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ge(317));s[Bi]=e}else ho(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;dn(e),s=!1}else Ei!==null&&(td(Ei),Ei=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ct.current&1?Yt===0&&(Yt=3):Op())),e.updateQueue!==null&&(e.flags|=4),dn(e),null);case 4:return mo(),qh(n,e),n===null&&Ba(e.stateNode.containerInfo),dn(e),null;case 10:return yp(e.type._context),dn(e),null;case 17:return On(e.type)&&Yc(),dn(e),null;case 19:if(Et(Ct),s=e.memoizedState,s===null)return dn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Xo(s,!1);else{if(Yt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=jc(n),o!==null){for(e.flags|=128,Xo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return St(Ct,Ct.current&1|2),e.child}n=n.sibling}s.tail!==null&&Ft()>vo&&(e.flags|=128,i=!0,Xo(s,!1),e.lanes=4194304)}else{if(!i)if(n=jc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Xo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!At)return dn(e),null}else 2*Ft()-s.renderingStartTime>vo&&t!==1073741824&&(e.flags|=128,i=!0,Xo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Ft(),e.sibling=null,t=Ct.current,St(Ct,i?t&1|2:t&1),e):(dn(e),null);case 22:case 23:return Fp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Xn&1073741824&&(dn(e),e.subtreeFlags&6&&(e.flags|=8192)):dn(e),null;case 24:return null;case 25:return null}throw Error(ge(156,e.tag))}function XS(n,e){switch(gp(e),e.tag){case 1:return On(e.type)&&Yc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return mo(),Et(Fn),Et(xn),Tp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Ep(e),null;case 13:if(Et(Ct),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(ge(340));ho()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Et(Ct),null;case 4:return mo(),null;case 10:return yp(e.type._context),null;case 22:case 23:return Fp(),null;case 24:return null;default:return null}}var Rl=!1,gn=!1,YS=typeof WeakSet=="function"?WeakSet:Set,De=null;function js(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Dt(n,e,i)}else t.current=null}function $h(n,e,t){try{t()}catch(i){Dt(n,e,i)}}var R0=!1;function qS(n,e){if(Lh=Gc,n=g_(),pp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,u=0,h=n,f=null;t:for(;;){for(var d;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(d=h.firstChild)!==null;)f=h,h=d;for(;;){if(h===n)break t;if(f===t&&++c===r&&(a=o),f===s&&++u===i&&(l=o),(d=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=d}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Nh={focusedElem:n,selectionRange:t},Gc=!1,De=e;De!==null;)if(e=De,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,De=n;else for(;De!==null;){e=De;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var y=m.memoizedProps,g=m.memoizedState,p=e.stateNode,v=p.getSnapshotBeforeUpdate(e.elementType===e.type?y:Si(e.type,y),g);p.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var M=e.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ge(163))}}catch(_){Dt(e,e.return,_)}if(n=e.sibling,n!==null){n.return=e.return,De=n;break}De=e.return}return m=R0,R0=!1,m}function Sa(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&$h(e,t,s)}r=r.next}while(r!==i)}}function bu(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Kh(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function hx(n){var e=n.alternate;e!==null&&(n.alternate=null,hx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Bi],delete e[Ha],delete e[Uh],delete e[CS],delete e[PS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function dx(n){return n.tag===5||n.tag===3||n.tag===4}function C0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||dx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Zh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Xc));else if(i!==4&&(n=n.child,n!==null))for(Zh(n,e,t),n=n.sibling;n!==null;)Zh(n,e,t),n=n.sibling}function Jh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Jh(n,e,t),n=n.sibling;n!==null;)Jh(n,e,t),n=n.sibling}var rn=null,wi=!1;function xr(n,e,t){for(t=t.child;t!==null;)px(n,e,t),t=t.sibling}function px(n,e,t){if(Hi&&typeof Hi.onCommitFiberUnmount=="function")try{Hi.onCommitFiberUnmount(xu,t)}catch{}switch(t.tag){case 5:gn||js(t,e);case 6:var i=rn,r=wi;rn=null,xr(n,e,t),rn=i,wi=r,rn!==null&&(wi?(n=rn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):rn.removeChild(t.stateNode));break;case 18:rn!==null&&(wi?(n=rn,t=t.stateNode,n.nodeType===8?af(n.parentNode,t):n.nodeType===1&&af(n,t),Fa(n)):af(rn,t.stateNode));break;case 4:i=rn,r=wi,rn=t.stateNode.containerInfo,wi=!0,xr(n,e,t),rn=i,wi=r;break;case 0:case 11:case 14:case 15:if(!gn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&$h(t,e,o),r=r.next}while(r!==i)}xr(n,e,t);break;case 1:if(!gn&&(js(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Dt(t,e,a)}xr(n,e,t);break;case 21:xr(n,e,t);break;case 22:t.mode&1?(gn=(i=gn)||t.memoizedState!==null,xr(n,e,t),gn=i):xr(n,e,t);break;default:xr(n,e,t)}}function P0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new YS),e.forEach(function(i){var r=n1.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function vi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:rn=a.stateNode,wi=!1;break e;case 3:rn=a.stateNode.containerInfo,wi=!0;break e;case 4:rn=a.stateNode.containerInfo,wi=!0;break e}a=a.return}if(rn===null)throw Error(ge(160));px(s,o,r),rn=null,wi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Dt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)mx(e,n),e=e.sibling}function mx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(vi(e,n),Ii(n),i&4){try{Sa(3,n,n.return),bu(3,n)}catch(y){Dt(n,n.return,y)}try{Sa(5,n,n.return)}catch(y){Dt(n,n.return,y)}}break;case 1:vi(e,n),Ii(n),i&512&&t!==null&&js(t,t.return);break;case 5:if(vi(e,n),Ii(n),i&512&&t!==null&&js(t,t.return),n.flags&32){var r=n.stateNode;try{Na(r,"")}catch(y){Dt(n,n.return,y)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Ov(r,s),Mh(a,o);var c=Mh(a,s);for(o=0;o<l.length;o+=2){var u=l[o],h=l[o+1];u==="style"?Gv(r,h):u==="dangerouslySetInnerHTML"?zv(r,h):u==="children"?Na(r,h):tp(r,u,h,c)}switch(a){case"input":gh(r,s);break;case"textarea":kv(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var d=s.value;d!=null?to(r,!!s.multiple,d,!1):f!==!!s.multiple&&(s.defaultValue!=null?to(r,!!s.multiple,s.defaultValue,!0):to(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ha]=s}catch(y){Dt(n,n.return,y)}}break;case 6:if(vi(e,n),Ii(n),i&4){if(n.stateNode===null)throw Error(ge(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(y){Dt(n,n.return,y)}}break;case 3:if(vi(e,n),Ii(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Fa(e.containerInfo)}catch(y){Dt(n,n.return,y)}break;case 4:vi(e,n),Ii(n);break;case 13:vi(e,n),Ii(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Dp=Ft())),i&4&&P0(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(gn=(c=gn)||u,vi(e,n),gn=c):vi(e,n),Ii(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(De=n,u=n.child;u!==null;){for(h=De=u;De!==null;){switch(f=De,d=f.child,f.tag){case 0:case 11:case 14:case 15:Sa(4,f,f.return);break;case 1:js(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(y){Dt(i,t,y)}}break;case 5:js(f,f.return);break;case 22:if(f.memoizedState!==null){N0(h);continue}}d!==null?(d.return=f,De=d):N0(h)}u=u.sibling}e:for(u=null,h=n;;){if(h.tag===5){if(u===null){u=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Hv("display",o))}catch(y){Dt(n,n.return,y)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(y){Dt(n,n.return,y)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:vi(e,n),Ii(n),i&4&&P0(n);break;case 21:break;default:vi(e,n),Ii(n)}}function Ii(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(dx(t)){var i=t;break e}t=t.return}throw Error(ge(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Na(r,""),i.flags&=-33);var s=C0(n);Jh(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=C0(n);Zh(n,a,o);break;default:throw Error(ge(161))}}catch(l){Dt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function $S(n,e,t){De=n,gx(n)}function gx(n,e,t){for(var i=(n.mode&1)!==0;De!==null;){var r=De,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Rl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||gn;a=Rl;var c=gn;if(Rl=o,(gn=l)&&!c)for(De=r;De!==null;)o=De,l=o.child,o.tag===22&&o.memoizedState!==null?I0(r):l!==null?(l.return=o,De=l):I0(r);for(;s!==null;)De=s,gx(s),s=s.sibling;De=r,Rl=a,gn=c}L0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,De=s):L0(n)}}function L0(n){for(;De!==null;){var e=De;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:gn||bu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!gn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Si(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&m0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}m0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&Fa(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ge(163))}gn||e.flags&512&&Kh(e)}catch(f){Dt(e,e.return,f)}}if(e===n){De=null;break}if(t=e.sibling,t!==null){t.return=e.return,De=t;break}De=e.return}}function N0(n){for(;De!==null;){var e=De;if(e===n){De=null;break}var t=e.sibling;if(t!==null){t.return=e.return,De=t;break}De=e.return}}function I0(n){for(;De!==null;){var e=De;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{bu(4,e)}catch(l){Dt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Dt(e,r,l)}}var s=e.return;try{Kh(e)}catch(l){Dt(e,s,l)}break;case 5:var o=e.return;try{Kh(e)}catch(l){Dt(e,o,l)}}}catch(l){Dt(e,e.return,l)}if(e===n){De=null;break}var a=e.sibling;if(a!==null){a.return=e.return,De=a;break}De=e.return}}var KS=Math.ceil,nu=gr.ReactCurrentDispatcher,Np=gr.ReactCurrentOwner,fi=gr.ReactCurrentBatchConfig,ft=0,en=null,Gt=null,an=0,Xn=0,eo=Zr(0),Yt=0,qa=null,_s=0,Ru=0,Ip=0,wa=null,In=null,Dp=0,vo=1/0,ir=null,iu=!1,Qh=null,Hr=null,Cl=!1,Ir=null,ru=0,Ea=0,jh=null,Tc=-1,Ac=0;function bn(){return ft&6?Ft():Tc!==-1?Tc:Tc=Ft()}function Gr(n){return n.mode&1?ft&2&&an!==0?an&-an:NS.transition!==null?(Ac===0&&(Ac=e_()),Ac):(n=gt,n!==0||(n=window.event,n=n===void 0?16:a_(n.type)),n):1}function Ci(n,e,t,i){if(50<Ea)throw Ea=0,jh=null,Error(ge(185));al(n,t,i),(!(ft&2)||n!==en)&&(n===en&&(!(ft&2)&&(Ru|=t),Yt===4&&Pr(n,an)),kn(n,i),t===1&&ft===0&&!(e.mode&1)&&(vo=Ft()+500,Eu&&Jr()))}function kn(n,e){var t=n.callbackNode;NM(n,e);var i=Hc(n,n===en?an:0);if(i===0)t!==null&&Gm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Gm(t),e===1)n.tag===0?LS(D0.bind(null,n)):A_(D0.bind(null,n)),bS(function(){!(ft&6)&&Jr()}),t=null;else{switch(t_(i)){case 1:t=op;break;case 4:t=Qv;break;case 16:t=zc;break;case 536870912:t=jv;break;default:t=zc}t=Ex(t,vx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function vx(n,e){if(Tc=-1,Ac=0,ft&6)throw Error(ge(327));var t=n.callbackNode;if(oo()&&n.callbackNode!==t)return null;var i=Hc(n,n===en?an:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=su(n,i);else{e=i;var r=ft;ft|=2;var s=xx();(en!==n||an!==e)&&(ir=null,vo=Ft()+500,hs(n,e));do try{QS();break}catch(a){_x(n,a)}while(!0);xp(),nu.current=s,ft=r,Gt!==null?e=0:(en=null,an=0,e=Yt)}if(e!==0){if(e===2&&(r=Ah(n),r!==0&&(i=r,e=ed(n,r))),e===1)throw t=qa,hs(n,0),Pr(n,i),kn(n,Ft()),t;if(e===6)Pr(n,i);else{if(r=n.current.alternate,!(i&30)&&!ZS(r)&&(e=su(n,i),e===2&&(s=Ah(n),s!==0&&(i=s,e=ed(n,s))),e===1))throw t=qa,hs(n,0),Pr(n,i),kn(n,Ft()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(ge(345));case 2:ls(n,In,ir);break;case 3:if(Pr(n,i),(i&130023424)===i&&(e=Dp+500-Ft(),10<e)){if(Hc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){bn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Dh(ls.bind(null,n,In,ir),e);break}ls(n,In,ir);break;case 4:if(Pr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Ri(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Ft()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*KS(i/1960))-i,10<i){n.timeoutHandle=Dh(ls.bind(null,n,In,ir),i);break}ls(n,In,ir);break;case 5:ls(n,In,ir);break;default:throw Error(ge(329))}}}return kn(n,Ft()),n.callbackNode===t?vx.bind(null,n):null}function ed(n,e){var t=wa;return n.current.memoizedState.isDehydrated&&(hs(n,e).flags|=256),n=su(n,e),n!==2&&(e=In,In=t,e!==null&&td(e)),n}function td(n){In===null?In=n:In.push.apply(In,n)}function ZS(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Pi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Pr(n,e){for(e&=~Ip,e&=~Ru,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Ri(e),i=1<<t;n[t]=-1,e&=~i}}function D0(n){if(ft&6)throw Error(ge(327));oo();var e=Hc(n,0);if(!(e&1))return kn(n,Ft()),null;var t=su(n,e);if(n.tag!==0&&t===2){var i=Ah(n);i!==0&&(e=i,t=ed(n,i))}if(t===1)throw t=qa,hs(n,0),Pr(n,e),kn(n,Ft()),t;if(t===6)throw Error(ge(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ls(n,In,ir),kn(n,Ft()),null}function Up(n,e){var t=ft;ft|=1;try{return n(e)}finally{ft=t,ft===0&&(vo=Ft()+500,Eu&&Jr())}}function xs(n){Ir!==null&&Ir.tag===0&&!(ft&6)&&oo();var e=ft;ft|=1;var t=fi.transition,i=gt;try{if(fi.transition=null,gt=1,n)return n()}finally{gt=i,fi.transition=t,ft=e,!(ft&6)&&Jr()}}function Fp(){Xn=eo.current,Et(eo)}function hs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,AS(t)),Gt!==null)for(t=Gt.return;t!==null;){var i=t;switch(gp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Yc();break;case 3:mo(),Et(Fn),Et(xn),Tp();break;case 5:Ep(i);break;case 4:mo();break;case 13:Et(Ct);break;case 19:Et(Ct);break;case 10:yp(i.type._context);break;case 22:case 23:Fp()}t=t.return}if(en=n,Gt=n=Vr(n.current,null),an=Xn=e,Yt=0,qa=null,Ip=Ru=_s=0,In=wa=null,us!==null){for(e=0;e<us.length;e++)if(t=us[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}us=null}return n}function _x(n,e){do{var t=Gt;try{if(xp(),Sc.current=tu,eu){for(var i=Nt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}eu=!1}if(vs=0,jt=Wt=Nt=null,Ma=!1,Wa=0,Np.current=null,t===null||t.return===null){Yt=1,qa=e,Gt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=an,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var d=M0(o);if(d!==null){d.flags&=-257,S0(d,o,a,s,e),d.mode&1&&y0(s,c,e),e=d,l=c;var m=e.updateQueue;if(m===null){var y=new Set;y.add(l),e.updateQueue=y}else m.add(l);break e}else{if(!(e&1)){y0(s,c,e),Op();break e}l=Error(ge(426))}}else if(At&&a.mode&1){var g=M0(o);if(g!==null){!(g.flags&65536)&&(g.flags|=256),S0(g,o,a,s,e),vp(go(l,a));break e}}s=l=go(l,a),Yt!==4&&(Yt=2),wa===null?wa=[s]:wa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=tx(s,l,e);p0(s,p);break e;case 1:a=l;var v=s.type,M=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(Hr===null||!Hr.has(M)))){s.flags|=65536,e&=-e,s.lanes|=e;var _=nx(s,a,e);p0(s,_);break e}}s=s.return}while(s!==null)}Mx(t)}catch(E){e=E,Gt===t&&t!==null&&(Gt=t=t.return);continue}break}while(!0)}function xx(){var n=nu.current;return nu.current=tu,n===null?tu:n}function Op(){(Yt===0||Yt===3||Yt===2)&&(Yt=4),en===null||!(_s&268435455)&&!(Ru&268435455)||Pr(en,an)}function su(n,e){var t=ft;ft|=2;var i=xx();(en!==n||an!==e)&&(ir=null,hs(n,e));do try{JS();break}catch(r){_x(n,r)}while(!0);if(xp(),ft=t,nu.current=i,Gt!==null)throw Error(ge(261));return en=null,an=0,Yt}function JS(){for(;Gt!==null;)yx(Gt)}function QS(){for(;Gt!==null&&!wM();)yx(Gt)}function yx(n){var e=wx(n.alternate,n,Xn);n.memoizedProps=n.pendingProps,e===null?Mx(n):Gt=e,Np.current=null}function Mx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=XS(t,e),t!==null){t.flags&=32767,Gt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Yt=6,Gt=null;return}}else if(t=WS(t,e,Xn),t!==null){Gt=t;return}if(e=e.sibling,e!==null){Gt=e;return}Gt=e=n}while(e!==null);Yt===0&&(Yt=5)}function ls(n,e,t){var i=gt,r=fi.transition;try{fi.transition=null,gt=1,jS(n,e,t,i)}finally{fi.transition=r,gt=i}return null}function jS(n,e,t,i){do oo();while(Ir!==null);if(ft&6)throw Error(ge(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(ge(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(IM(n,s),n===en&&(Gt=en=null,an=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Cl||(Cl=!0,Ex(zc,function(){return oo(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=fi.transition,fi.transition=null;var o=gt;gt=1;var a=ft;ft|=4,Np.current=null,qS(n,t),mx(t,n),xS(Nh),Gc=!!Lh,Nh=Lh=null,n.current=t,$S(t),EM(),ft=a,gt=o,fi.transition=s}else n.current=t;if(Cl&&(Cl=!1,Ir=n,ru=r),s=n.pendingLanes,s===0&&(Hr=null),bM(t.stateNode),kn(n,Ft()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(iu)throw iu=!1,n=Qh,Qh=null,n;return ru&1&&n.tag!==0&&oo(),s=n.pendingLanes,s&1?n===jh?Ea++:(Ea=0,jh=n):Ea=0,Jr(),null}function oo(){if(Ir!==null){var n=t_(ru),e=fi.transition,t=gt;try{if(fi.transition=null,gt=16>n?16:n,Ir===null)var i=!1;else{if(n=Ir,Ir=null,ru=0,ft&6)throw Error(ge(331));var r=ft;for(ft|=4,De=n.current;De!==null;){var s=De,o=s.child;if(De.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(De=c;De!==null;){var u=De;switch(u.tag){case 0:case 11:case 15:Sa(8,u,s)}var h=u.child;if(h!==null)h.return=u,De=h;else for(;De!==null;){u=De;var f=u.sibling,d=u.return;if(hx(u),u===c){De=null;break}if(f!==null){f.return=d,De=f;break}De=d}}}var m=s.alternate;if(m!==null){var y=m.child;if(y!==null){m.child=null;do{var g=y.sibling;y.sibling=null,y=g}while(y!==null)}}De=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,De=o;else e:for(;De!==null;){if(s=De,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Sa(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,De=p;break e}De=s.return}}var v=n.current;for(De=v;De!==null;){o=De;var M=o.child;if(o.subtreeFlags&2064&&M!==null)M.return=o,De=M;else e:for(o=v;De!==null;){if(a=De,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:bu(9,a)}}catch(E){Dt(a,a.return,E)}if(a===o){De=null;break e}var _=a.sibling;if(_!==null){_.return=a.return,De=_;break e}De=a.return}}if(ft=r,Jr(),Hi&&typeof Hi.onPostCommitFiberRoot=="function")try{Hi.onPostCommitFiberRoot(xu,n)}catch{}i=!0}return i}finally{gt=t,fi.transition=e}}return!1}function U0(n,e,t){e=go(t,e),e=tx(n,e,1),n=zr(n,e,1),e=bn(),n!==null&&(al(n,1,e),kn(n,e))}function Dt(n,e,t){if(n.tag===3)U0(n,n,t);else for(;e!==null;){if(e.tag===3){U0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Hr===null||!Hr.has(i))){n=go(t,n),n=nx(e,n,1),e=zr(e,n,1),n=bn(),e!==null&&(al(e,1,n),kn(e,n));break}}e=e.return}}function e1(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=bn(),n.pingedLanes|=n.suspendedLanes&t,en===n&&(an&t)===t&&(Yt===4||Yt===3&&(an&130023424)===an&&500>Ft()-Dp?hs(n,0):Ip|=t),kn(n,e)}function Sx(n,e){e===0&&(n.mode&1?(e=xl,xl<<=1,!(xl&130023424)&&(xl=4194304)):e=1);var t=bn();n=pr(n,e),n!==null&&(al(n,e,t),kn(n,t))}function t1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Sx(n,t)}function n1(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(ge(314))}i!==null&&i.delete(e),Sx(n,t)}var wx;wx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Fn.current)Dn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Dn=!1,VS(n,e,t);Dn=!!(n.flags&131072)}else Dn=!1,At&&e.flags&1048576&&b_(e,Kc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Ec(n,e),n=e.pendingProps;var r=fo(e,xn.current);so(e,t),r=bp(null,e,i,n,r,t);var s=Rp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,On(i)?(s=!0,qc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Sp(e),r.updater=Au,e.stateNode=r,r._reactInternals=e,Hh(e,i,n,t),e=Wh(null,e,i,!0,s,t)):(e.tag=0,At&&s&&mp(e),Tn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Ec(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=r1(i),n=Si(i,n),r){case 0:e=Vh(null,e,i,n,t);break e;case 1:e=T0(null,e,i,n,t);break e;case 11:e=w0(null,e,i,n,t);break e;case 14:e=E0(null,e,i,Si(i.type,n),t);break e}throw Error(ge(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Si(i,r),Vh(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Si(i,r),T0(n,e,i,r,t);case 3:e:{if(ox(e),n===null)throw Error(ge(387));i=e.pendingProps,s=e.memoizedState,r=s.element,I_(n,e),Qc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=go(Error(ge(423)),e),e=A0(n,e,i,t,r);break e}else if(i!==r){r=go(Error(ge(424)),e),e=A0(n,e,i,t,r);break e}else for(Kn=Br(e.stateNode.containerInfo.firstChild),Jn=e,At=!0,Ei=null,t=L_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(ho(),i===r){e=mr(n,e,t);break e}Tn(n,e,i,t)}e=e.child}return e;case 5:return D_(e),n===null&&kh(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Ih(i,r)?o=null:s!==null&&Ih(i,s)&&(e.flags|=32),sx(n,e),Tn(n,e,o,t),e.child;case 6:return n===null&&kh(e),null;case 13:return ax(n,e,t);case 4:return wp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=po(e,null,i,t):Tn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Si(i,r),w0(n,e,i,r,t);case 7:return Tn(n,e,e.pendingProps,t),e.child;case 8:return Tn(n,e,e.pendingProps.children,t),e.child;case 12:return Tn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,St(Zc,i._currentValue),i._currentValue=o,s!==null)if(Pi(s.value,o)){if(s.children===r.children&&!Fn.current){e=mr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=cr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Bh(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ge(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Bh(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Tn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,so(e,t),r=hi(r),i=i(r),e.flags|=1,Tn(n,e,i,t),e.child;case 14:return i=e.type,r=Si(i,e.pendingProps),r=Si(i.type,r),E0(n,e,i,r,t);case 15:return ix(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Si(i,r),Ec(n,e),e.tag=1,On(i)?(n=!0,qc(e)):n=!1,so(e,t),ex(e,i,r),Hh(e,i,r,t),Wh(null,e,i,!0,n,t);case 19:return lx(n,e,t);case 22:return rx(n,e,t)}throw Error(ge(156,e.tag))};function Ex(n,e){return Jv(n,e)}function i1(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ci(n,e,t,i){return new i1(n,e,t,i)}function kp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function r1(n){if(typeof n=="function")return kp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ip)return 11;if(n===rp)return 14}return 2}function Vr(n,e){var t=n.alternate;return t===null?(t=ci(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function bc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")kp(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Ws:return ds(t.children,r,s,e);case np:o=8,r|=8;break;case fh:return n=ci(12,t,e,r|2),n.elementType=fh,n.lanes=s,n;case hh:return n=ci(13,t,e,r),n.elementType=hh,n.lanes=s,n;case dh:return n=ci(19,t,e,r),n.elementType=dh,n.lanes=s,n;case Dv:return Cu(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Nv:o=10;break e;case Iv:o=9;break e;case ip:o=11;break e;case rp:o=14;break e;case Ar:o=16,i=null;break e}throw Error(ge(130,n==null?n:typeof n,""))}return e=ci(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function ds(n,e,t,i){return n=ci(7,n,i,e),n.lanes=t,n}function Cu(n,e,t,i){return n=ci(22,n,i,e),n.elementType=Dv,n.lanes=t,n.stateNode={isHidden:!1},n}function mf(n,e,t){return n=ci(6,n,null,e),n.lanes=t,n}function gf(n,e,t){return e=ci(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function s1(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ku(0),this.expirationTimes=Ku(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ku(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Bp(n,e,t,i,r,s,o,a,l){return n=new s1(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ci(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Sp(s),n}function o1(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Vs,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Tx(n){if(!n)return qr;n=n._reactInternals;e:{if(Es(n)!==n||n.tag!==1)throw Error(ge(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(On(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ge(171))}if(n.tag===1){var t=n.type;if(On(t))return T_(n,t,e)}return e}function Ax(n,e,t,i,r,s,o,a,l){return n=Bp(t,i,!0,n,r,s,o,a,l),n.context=Tx(null),t=n.current,i=bn(),r=Gr(t),s=cr(i,r),s.callback=e??null,zr(t,s,r),n.current.lanes=r,al(n,r,i),kn(n,i),n}function Pu(n,e,t,i){var r=e.current,s=bn(),o=Gr(r);return t=Tx(t),e.context===null?e.context=t:e.pendingContext=t,e=cr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=zr(r,e,o),n!==null&&(Ci(n,r,o,s),Mc(n,r,o)),o}function ou(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function F0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function zp(n,e){F0(n,e),(n=n.alternate)&&F0(n,e)}function a1(){return null}var bx=typeof reportError=="function"?reportError:function(n){console.error(n)};function Hp(n){this._internalRoot=n}Lu.prototype.render=Hp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(ge(409));Pu(n,e,null,null)};Lu.prototype.unmount=Hp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;xs(function(){Pu(null,n,null,null)}),e[dr]=null}};function Lu(n){this._internalRoot=n}Lu.prototype.unstable_scheduleHydration=function(n){if(n){var e=r_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Cr.length&&e!==0&&e<Cr[t].priority;t++);Cr.splice(t,0,n),t===0&&o_(n)}};function Gp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Nu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function O0(){}function l1(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=ou(o);s.call(c)}}var o=Ax(e,i,n,0,null,!1,!1,"",O0);return n._reactRootContainer=o,n[dr]=o.current,Ba(n.nodeType===8?n.parentNode:n),xs(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=ou(l);a.call(c)}}var l=Bp(n,0,!1,null,null,!1,!1,"",O0);return n._reactRootContainer=l,n[dr]=l.current,Ba(n.nodeType===8?n.parentNode:n),xs(function(){Pu(e,l,t,i)}),l}function Iu(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=ou(o);a.call(l)}}Pu(e,o,n,r)}else o=l1(t,e,n,r,i);return ou(o)}n_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=aa(e.pendingLanes);t!==0&&(ap(e,t|1),kn(e,Ft()),!(ft&6)&&(vo=Ft()+500,Jr()))}break;case 13:xs(function(){var i=pr(n,1);if(i!==null){var r=bn();Ci(i,n,1,r)}}),zp(n,1)}};lp=function(n){if(n.tag===13){var e=pr(n,134217728);if(e!==null){var t=bn();Ci(e,n,134217728,t)}zp(n,134217728)}};i_=function(n){if(n.tag===13){var e=Gr(n),t=pr(n,e);if(t!==null){var i=bn();Ci(t,n,e,i)}zp(n,e)}};r_=function(){return gt};s_=function(n,e){var t=gt;try{return gt=n,e()}finally{gt=t}};wh=function(n,e,t){switch(e){case"input":if(gh(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=wu(i);if(!r)throw Error(ge(90));Fv(i),gh(i,r)}}}break;case"textarea":kv(n,t);break;case"select":e=t.value,e!=null&&to(n,!!t.multiple,e,!1)}};Xv=Up;Yv=xs;var c1={usingClientEntryPoint:!1,Events:[cl,$s,wu,Vv,Wv,Up]},Yo={findFiberByHostInstance:cs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},u1={bundleType:Yo.bundleType,version:Yo.version,rendererPackageName:Yo.rendererPackageName,rendererConfig:Yo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:gr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Kv(n),n===null?null:n.stateNode},findFiberByHostInstance:Yo.findFiberByHostInstance||a1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Pl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Pl.isDisabled&&Pl.supportsFiber)try{xu=Pl.inject(u1),Hi=Pl}catch{}}ei.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=c1;ei.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Gp(e))throw Error(ge(200));return o1(n,e,null,t)};ei.createRoot=function(n,e){if(!Gp(n))throw Error(ge(299));var t=!1,i="",r=bx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Bp(n,1,!1,null,null,t,!1,i,r),n[dr]=e.current,Ba(n.nodeType===8?n.parentNode:n),new Hp(e)};ei.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(ge(188)):(n=Object.keys(n).join(","),Error(ge(268,n)));return n=Kv(e),n=n===null?null:n.stateNode,n};ei.flushSync=function(n){return xs(n)};ei.hydrate=function(n,e,t){if(!Nu(e))throw Error(ge(200));return Iu(null,n,e,!0,t)};ei.hydrateRoot=function(n,e,t){if(!Gp(n))throw Error(ge(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=bx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=Ax(e,null,n,1,t??null,r,!1,s,o),n[dr]=e.current,Ba(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Lu(e)};ei.render=function(n,e,t){if(!Nu(e))throw Error(ge(200));return Iu(null,n,e,!1,t)};ei.unmountComponentAtNode=function(n){if(!Nu(n))throw Error(ge(40));return n._reactRootContainer?(xs(function(){Iu(null,null,n,!1,function(){n._reactRootContainer=null,n[dr]=null})}),!0):!1};ei.unstable_batchedUpdates=Up;ei.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Nu(t))throw Error(ge(200));if(n==null||n._reactInternals===void 0)throw Error(ge(38));return Iu(n,e,t,!1,i)};ei.version="18.3.1-next-f1338f8080-20240426";function Rx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Rx)}catch(n){console.error(n)}}Rx(),Rv.exports=ei;var f1=Rv.exports,Cx,k0=f1;Cx=k0.createRoot,k0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vp="187",h1=0,B0=1,d1=2,Rc=1,Px=2,ca=3,ys=0,Bn=1,li=2,ps=0,Ta=1,_o=2,z0=3,H0=4,p1=5,Gs=100,m1=101,g1=102,v1=103,_1=104,x1=200,y1=201,M1=202,S1=203,Lx=204,Nx=205,w1=206,E1=207,T1=208,A1=209,b1=210,R1=211,C1=212,P1=213,L1=214,nd=0,id=1,rd=2,$a=3,sd=4,od=5,ad=6,ld=7,Du=0,N1=1,I1=2,ur=0,Wp=1,Xp=2,Yp=3,Uu=4,qp=5,$p=6,Kp=7,Ix=300,xo=301,Ka=302,vf=303,_f=304,Za=1e3,ui=1001,cd=1002,on=1003,D1=1004,Ll=1005,Un=1006,xf=1007,Dr=1008,$n=1009,Dx=1010,Ux=1011,Ja=1012,Zp=1013,Xi=1014,Ai=1015,Rn=1016,Jp=1017,Qp=1018,yo=1020,Fx=35902,Ox=35899,kx=1021,Bx=1022,zi=1023,$r=1026,Ur=1027,jp=1028,em=1029,Ms=1030,tm=1031,nm=1033,Cc=33776,Pc=33777,Lc=33778,Nc=33779,ud=35840,fd=35841,hd=35842,dd=35843,pd=36196,md=37492,gd=37496,vd=37488,_d=37489,au=37490,xd=37491,yd=37808,Md=37809,Sd=37810,wd=37811,Ed=37812,Td=37813,Ad=37814,bd=37815,Rd=37816,Cd=37817,Pd=37818,Ld=37819,Nd=37820,Id=37821,Dd=36492,Ud=36494,Fd=36495,Od=36283,kd=36284,lu=36285,Bd=36286,U1=3200,Mo=0,F1=1,Lr="",Yn="srgb",cu="srgb-linear",uu="linear",mt="srgb",yf=7680,O1=519,k1=512,B1=513,z1=514,zx=515,H1=516,G1=517,Hx=518,Gx=519,V1=35044,G0=35048,V0="300 es",bi=2e3,Qa=2001;function W1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function X1(){const n=fu("canvas");return n.style.display="block",n}const W0={};function X0(...n){const e="THREE."+n.shift();console.log(e,...n)}function Vx(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qe(...n){n=Vx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function dt(...n){n=Vx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ic(...n){const e=n.join(" ");e in W0||(W0[e]=!0,qe(...n))}function Y1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const q1={[nd]:nd,[rd]:ad,[sd]:sd,[$a]:od,[id]:id,[ad]:rd,[ld]:ld,[od]:$a};class Ts{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Y0=1234567;const Aa=Math.PI/180,ja=180/Math.PI;function As(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function it(n,e,t){return Math.max(e,Math.min(t,n))}function im(n,e){return(n%e+e)%e}function $1(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function K1(n,e,t){return n!==e?(t-n)/(e-n):0}function ba(n,e,t){return(1-t)*n+t*e}function Z1(n,e,t,i){return ba(n,e,1-Math.exp(-t*i))}function J1(n,e=1){return e-Math.abs(im(n,e*2)-e)}function Q1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function j1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ew(n,e){return n+Math.floor(Math.random()*(e-n+1))}function tw(n,e){return n+Math.random()*(e-n)}function nw(n){return n*(.5-Math.random())}function iw(n){n!==void 0&&(Y0=n);let e=Y0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rw(n){return n*Aa}function sw(n){return n*ja}function ow(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function aw(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function lw(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),f=o((e-i)/2),d=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*u,a*c);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function rm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xx(n,e){if(e.constructor===Float32Array)return n;const t=rm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Yx(n,e){if(e.constructor===Float32Array)return n;const t=rm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const cw={DEG2RAD:Aa,RAD2DEG:ja,generateUUID:As,clamp:it,euclideanModulo:im,mapLinear:$1,inverseLerp:K1,lerp:ba,damp:Z1,pingpong:J1,smoothstep:Q1,smootherstep:j1,randInt:ew,randFloat:tw,randFloatSpread:nw,seededRandom:iw,degToRad:rw,radToDeg:sw,isPowerOfTwo:ow,ceilPowerOfTwo:aw,floorPowerOfTwo:Wx,setQuaternionFromProperEuler:lw,normalize:Yx,denormalize:Xx},xm=class xm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xm.prototype.isVector2=!0;let ue=xm;class Po{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],d=s[o+1],m=s[o+2],y=s[o+3];if(h!==y||l!==f||c!==d||u!==m){let g=l*f+c*d+u*m+h*y;g<0&&(f=-f,d=-d,m=-m,y=-y,g=-g);let p=1-a;if(g<.9995){const v=Math.acos(g),M=Math.sin(v);p=Math.sin(p*v)/M,a=Math.sin(a*v)/M,l=l*p+f*a,c=c*p+d*a,u=u*p+m*a,h=h*p+y*a}else{l=l*p+f*a,c=c*p+d*a,u=u*p+m*a,h=h*p+y*a;const v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+u*h+l*d-c*f,e[t+1]=l*m+u*f+c*h-a*d,e[t+2]=c*m+u*d+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),f=l(i/2),d=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ym=class ym{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(q0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(q0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Mf.copy(this).projectOnVector(e),this.sub(Mf)}reflect(e){return this.sub(Mf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ym.prototype.isVector3=!0;let W=ym;const Mf=new W,q0=new Po,Mm=class Mm{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],y=r[0],g=r[3],p=r[6],v=r[1],M=r[4],_=r[7],E=r[2],A=r[5],x=r[8];return s[0]=o*y+a*v+l*E,s[3]=o*g+a*M+l*A,s[6]=o*p+a*_+l*x,s[1]=c*y+u*v+h*E,s[4]=c*g+u*M+h*A,s[7]=c*p+u*_+h*x,s[2]=f*y+d*v+m*E,s[5]=f*g+d*M+m*A,s[8]=f*p+d*_+m*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,m=t*h+i*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/m;return e[0]=h*y,e[1]=(r*c-u*i)*y,e[2]=(a*i-r*o)*y,e[3]=f*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ic("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sf.makeScale(e,t)),this}rotate(e){return Ic("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sf.makeRotation(-e)),this}translate(e,t){return Ic("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Mm.prototype.isMatrix3=!0;let Ke=Mm;const Sf=new Ke,$0=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),K0=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uw(){const n={enabled:!0,workingColorSpace:cu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===mt&&(r.r=fr(r.r),r.g=fr(r.g),r.b=fr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(r.r=ao(r.r),r.g=ao(r.g),r.b=ao(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Lr?uu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cu]:{primaries:e,whitePoint:i,transfer:uu,toXYZ:$0,fromXYZ:K0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:$0,fromXYZ:K0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),n}const at=uw();function fr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ao(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Rs;class fw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Rs===void 0&&(Rs=fu("canvas")),Rs.width=e.width,Rs.height=e.height;const r=Rs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Rs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=fr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fr(t[i]/255)*255):t[i]=fr(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let hw=0;class sm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hw++}),this.uuid=As(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(wf(r[o].image)):s.push(wf(r[o]))}else s=wf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function wf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}let dw=0;const Ef=new W;class _n extends Ts{constructor(e=_n.DEFAULT_IMAGE,t=_n.DEFAULT_MAPPING,i=ui,r=ui,s=Un,o=Dr,a=zi,l=$n,c=_n.DEFAULT_ANISOTROPY,u=Lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dw++}),this.uuid=As(),this.name="",this.source=new sm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ef).x}get height(){return this.source.getSize(Ef).y}get depth(){return this.source.getSize(Ef).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ix)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Za:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case cd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Za:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case cd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Ix;_n.DEFAULT_ANISOTROPY=1;const Sm=class Sm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,_=(d+1)/2,E=(p+1)/2,A=(u+f)/4,x=(h+y)/4,w=(m+g)/4;return M>_&&M>E?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=A/i,s=x/i):_>E?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=A/r,s=w/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=x/s,r=w/s),this.set(i,r,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-y)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sm.prototype.isVector4=!0;let Pt=Sm;class pw extends Ts{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new _n({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new sm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cn extends pw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class qx extends _n{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class mw extends _n{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const vu=class vu{constructor(e,t,i,r,s,o,a,l,c,u,h,f,d,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,f,d,m,y,g)}set(e,t,i,r,s,o,a,l,c,u,h,f,d,m,y,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Cs.setFromMatrixColumn(e,0).length(),s=1/Cs.setFromMatrixColumn(e,1).length(),o=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*u,d=o*h,m=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,d=l*h,m=c*u,y=c*h;t[0]=f+y*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,d=l*h,m=c*u,y=c*h;t[0]=f-y*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,d=o*h,m=a*u,y=a*h;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*u,t[4]=y-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+m,t[10]=f-y*h}else if(e.order==="XZY"){const f=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gw,e,vw)}lookAt(e,t,i){const r=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),yr.crossVectors(i,Gn),yr.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),yr.crossVectors(i,Gn)),yr.normalize(),Nl.crossVectors(Gn,yr),r[0]=yr.x,r[4]=Nl.x,r[8]=Gn.x,r[1]=yr.y,r[5]=Nl.y,r[9]=Gn.y,r[2]=yr.z,r[6]=Nl.z,r[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],y=i[6],g=i[10],p=i[14],v=i[3],M=i[7],_=i[11],E=i[15],A=r[0],x=r[4],w=r[8],N=r[12],R=r[1],O=r[5],U=r[9],k=r[13],D=r[2],X=r[6],Y=r[10],I=r[14],P=r[3],C=r[7],L=r[11],H=r[15];return s[0]=o*A+a*R+l*D+c*P,s[4]=o*x+a*O+l*X+c*C,s[8]=o*w+a*U+l*Y+c*L,s[12]=o*N+a*k+l*I+c*H,s[1]=u*A+h*R+f*D+d*P,s[5]=u*x+h*O+f*X+d*C,s[9]=u*w+h*U+f*Y+d*L,s[13]=u*N+h*k+f*I+d*H,s[2]=m*A+y*R+g*D+p*P,s[6]=m*x+y*O+g*X+p*C,s[10]=m*w+y*U+g*Y+p*L,s[14]=m*N+y*k+g*I+p*H,s[3]=v*A+M*R+_*D+E*P,s[7]=v*x+M*O+_*X+E*C,s[11]=v*w+M*U+_*Y+E*L,s[15]=v*N+M*k+_*I+E*H,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],y=e[7],g=e[11],p=e[15],v=l*d-c*f,M=a*d-c*h,_=a*f-l*h,E=o*d-c*u,A=o*f-l*u,x=o*h-a*u;return t*(y*v-g*M+p*_)-i*(m*v-g*E+p*A)+r*(m*M-y*E+p*x)-s*(m*_-y*A+g*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],y=e[13],g=e[14],p=e[15],v=t*a-i*o,M=t*l-r*o,_=t*c-s*o,E=i*l-r*a,A=i*c-s*a,x=r*c-s*l,w=u*y-h*m,N=u*g-f*m,R=u*p-d*m,O=h*g-f*y,U=h*p-d*y,k=f*p-d*g,D=v*k-M*U+_*O+E*R-A*N+x*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/D;return e[0]=(a*k-l*U+c*O)*X,e[1]=(r*U-i*k-s*O)*X,e[2]=(y*x-g*A+p*E)*X,e[3]=(f*A-h*x-d*E)*X,e[4]=(l*R-o*k-c*N)*X,e[5]=(t*k-r*R+s*N)*X,e[6]=(g*_-m*x-p*M)*X,e[7]=(u*x-f*_+d*M)*X,e[8]=(o*U-a*R+c*w)*X,e[9]=(i*R-t*U-s*w)*X,e[10]=(m*A-y*_+p*v)*X,e[11]=(h*_-u*A-d*v)*X,e[12]=(a*N-o*O-l*w)*X,e[13]=(t*O-i*N+r*w)*X,e[14]=(y*M-m*E-g*v)*X,e[15]=(u*E-h*M+f*v)*X,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,m=s*h,y=o*u,g=o*h,p=a*h,v=l*c,M=l*u,_=l*h,E=i.x,A=i.y,x=i.z;return r[0]=(1-(y+p))*E,r[1]=(d+_)*E,r[2]=(m-M)*E,r[3]=0,r[4]=(d-_)*A,r[5]=(1-(f+p))*A,r[6]=(g+v)*A,r[7]=0,r[8]=(m+M)*x,r[9]=(g-v)*x,r[10]=(1-(f+y))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Cs.set(r[0],r[1],r[2]).length();const a=Cs.set(r[4],r[5],r[6]).length(),l=Cs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),_i.copy(this);const c=1/o,u=1/a,h=1/l;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=u,_i.elements[5]*=u,_i.elements[6]*=u,_i.elements[8]*=h,_i.elements[9]*=h,_i.elements[10]*=h,t.setFromRotationMatrix(_i),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=bi,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r);let m,y;if(l)m=s/(o-s),y=o*s/(o-s);else if(a===bi)m=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Qa)m=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=bi,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),d=-(i+r)/(i-r);let m,y;if(l)m=1/(o-s),y=o/(o-s);else if(a===bi)m=-2/(o-s),y=-(o+s)/(o-s);else if(a===Qa)m=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};vu.prototype.isMatrix4=!0;let vt=vu;const Cs=new W,_i=new vt,gw=new W(0,0,0),vw=new W(1,1,1),yr=new W,Nl=new W,Gn=new W,Z0=new vt,J0=new Po;class Yi{constructor(e=0,t=0,i=0,r=Yi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Z0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Z0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return J0.setFromEuler(this),this.setFromQuaternion(J0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yi.DEFAULT_ORDER="XYZ";class $x{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let _w=0;const Q0=new W,Ps=new Po,Ji=new vt,Il=new W,qo=new W,xw=new W,yw=new Po,j0=new W(1,0,0),eg=new W(0,1,0),tg=new W(0,0,1),ng={type:"added"},Mw={type:"removed"},Ls={type:"childadded",child:null},Tf={type:"childremoved",child:null};class qt extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_w++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qt.DEFAULT_UP.clone();const e=new W,t=new Yi,i=new Po,r=new W(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new Ke}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $x,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(j0,e)}rotateY(e){return this.rotateOnAxis(eg,e)}rotateZ(e){return this.rotateOnAxis(tg,e)}translateOnAxis(e,t){return Q0.copy(e).applyQuaternion(this.quaternion),this.position.add(Q0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(j0,e)}translateY(e){return this.translateOnAxis(eg,e)}translateZ(e){return this.translateOnAxis(tg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Il.copy(e):Il.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(qo,Il,this.up):Ji.lookAt(Il,qo,this.up),this.quaternion.setFromRotationMatrix(Ji),r&&(Ji.extractRotation(r.matrixWorld),Ps.setFromRotationMatrix(Ji),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ng),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mw),Tf.child=e,this.dispatchEvent(Tf),Tf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ng),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,e,xw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,yw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}qt.DEFAULT_UP=new W(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Xt extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sw={type:"move"};class Af{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const g=t.getJointPose(y,i),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Xt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Kx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},Dl={h:0,s:0,l:0};function bf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ge{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=at.workingColorSpace){if(e=im(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=bf(o,s,e+1/3),this.g=bf(o,s,e),this.b=bf(o,s,e-1/3)}return at.colorSpaceToWorking(this,r),this}setStyle(e,t=Yn){function i(s){s!==void 0&&parseFloat(s)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yn){const i=Kx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yn){return at.workingToColorSpace(mn.copy(this),e),Math.round(it(mn.r*255,0,255))*65536+Math.round(it(mn.g*255,0,255))*256+Math.round(it(mn.b*255,0,255))}getHexString(e=Yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(mn.copy(this),t);const i=mn.r,r=mn.g,s=mn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Yn){at.workingToColorSpace(mn.copy(this),e);const t=mn.r,i=mn.g,r=mn.b;return e!==Yn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+t,Mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mr),e.getHSL(Dl);const i=ba(Mr.h,Dl.h,t),r=ba(Mr.s,Dl.s,t),s=ba(Mr.l,Dl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new Ge;Ge.NAMES=Kx;class om{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=i}clone(){return new om(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class am extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const xi=new W,Qi=new W,Rf=new W,ji=new W,Ns=new W,Is=new W,ig=new W,Cf=new W,Pf=new W,Lf=new W,Nf=new Pt,If=new Pt,Df=new Pt;class Ti{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),xi.subVectors(e,t),r.cross(xi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){xi.subVectors(r,t),Qi.subVectors(i,t),Rf.subVectors(e,t);const o=xi.dot(xi),a=xi.dot(Qi),l=xi.dot(Rf),c=Qi.dot(Qi),u=Qi.dot(Rf),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ji.x),l.addScaledVector(o,ji.y),l.addScaledVector(a,ji.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Nf.setScalar(0),If.setScalar(0),Df.setScalar(0),Nf.fromBufferAttribute(e,t),If.fromBufferAttribute(e,i),Df.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Nf,s.x),o.addScaledVector(If,s.y),o.addScaledVector(Df,s.z),o}static isFrontFacing(e,t,i,r){return xi.subVectors(i,t),Qi.subVectors(e,t),xi.cross(Qi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),xi.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Ti.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ns.subVectors(r,i),Is.subVectors(s,i),Cf.subVectors(e,i);const l=Ns.dot(Cf),c=Is.dot(Cf);if(l<=0&&c<=0)return t.copy(i);Pf.subVectors(e,r);const u=Ns.dot(Pf),h=Is.dot(Pf);if(u>=0&&h<=u)return t.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Ns,o);Lf.subVectors(e,s);const d=Ns.dot(Lf),m=Is.dot(Lf);if(m>=0&&d<=m)return t.copy(s);const y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Is,a);const g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return ig.subVectors(s,r),a=(h-u)/(h-u+(d-m)),t.copy(r).addScaledVector(ig,a);const p=1/(g+y+f);return o=y*p,a=f*p,t.copy(i).addScaledVector(Ns,o).addScaledVector(Is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Qr{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yi):yi.fromBufferAttribute(s,o),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ul.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ul.copy(i.boundingBox)),Ul.applyMatrix4(e.matrixWorld),this.union(Ul)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($o),Fl.subVectors(this.max,$o),Ds.subVectors(e.a,$o),Us.subVectors(e.b,$o),Fs.subVectors(e.c,$o),Sr.subVectors(Us,Ds),wr.subVectors(Fs,Us),ts.subVectors(Ds,Fs);let t=[0,-Sr.z,Sr.y,0,-wr.z,wr.y,0,-ts.z,ts.y,Sr.z,0,-Sr.x,wr.z,0,-wr.x,ts.z,0,-ts.x,-Sr.y,Sr.x,0,-wr.y,wr.x,0,-ts.y,ts.x,0];return!Uf(t,Ds,Us,Fs,Fl)||(t=[1,0,0,0,1,0,0,0,1],!Uf(t,Ds,Us,Fs,Fl))?!1:(Ol.crossVectors(Sr,wr),t=[Ol.x,Ol.y,Ol.z],Uf(t,Ds,Us,Fs,Fl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const er=[new W,new W,new W,new W,new W,new W,new W,new W],yi=new W,Ul=new Qr,Ds=new W,Us=new W,Fs=new W,Sr=new W,wr=new W,ts=new W,$o=new W,Fl=new W,Ol=new W,ns=new W;function Uf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ns.fromArray(n,s);const a=r.x*Math.abs(ns.x)+r.y*Math.abs(ns.y)+r.z*Math.abs(ns.z),l=e.dot(ns),c=t.dot(ns),u=i.dot(ns);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Ht=new W,kl=new ue;let ww=0;class Vi extends Ts{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ww++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=V1,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=e!==void 0?rm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)kl.fromBufferAttribute(this,t),kl.applyMatrix3(e),this.setXY(t,kl.x,kl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xx(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yx(e,this.array)}}class Zx extends Vi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Jx extends Vi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ct extends Vi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Ew=new Qr,Ko=new W,Ff=new W;class Lo{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Ew.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ko.subVectors(e,this.center);const t=Ko.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ko,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ff.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ko.copy(e.center).add(Ff)),this.expandByPoint(Ko.copy(e.center).sub(Ff))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Tw=0;const ii=new vt,Of=new qt,Os=new W,Vn=new Qr,Zo=new Qr,Qt=new W;class Zt extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tw++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(W1(e)?Jx:Zx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return Of.lookAt(e),Of.updateMatrix(),this.applyMatrix4(Of.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Vn.setFromBufferAttribute(s),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const i=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(Vn.min,Zo.min),Vn.expandByPoint(Qt),Qt.addVectors(Vn.max,Zo.max),Vn.expandByPoint(Qt)):(Vn.expandByPoint(Zo.min),Vn.expandByPoint(Zo.max))}Vn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Qt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Qt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Qt.fromBufferAttribute(a,c),l&&(Os.fromBufferAttribute(e,c),Qt.add(Os)),r=Math.max(r,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Vi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)a[N]=new W,l[N]=new W;const u=new W,h=new W,f=new W,d=new ue,m=new ue,y=new ue,g=new W,p=new W;function v(N,R,O){c[N]=c[R]=c[O]=1,u.fromBufferAttribute(i,N),h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,O),d.fromBufferAttribute(s,N),m.fromBufferAttribute(s,R),y.fromBufferAttribute(s,O),h.sub(u),f.sub(u),m.sub(d),y.sub(d);const U=1/(m.x*y.y-y.x*m.y);isFinite(U)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(U),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(U),a[N].add(g),a[R].add(g),a[O].add(g),l[N].add(p),l[R].add(p),l[O].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let N=0,R=M.length;N<R;++N){const O=M[N],U=O.start,k=O.count;for(let D=U,X=U+k;D<X;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const _=new W,E=new W,A=new W,x=new W;function w(N){A.fromBufferAttribute(r,N),x.copy(A);const R=a[N];_.copy(R),_.sub(A.multiplyScalar(A.dot(R))).normalize(),E.crossVectors(x,R);const U=E.dot(l[N])<0?-1:1;o.setXYZW(N,_.x,_.y,_.z,U)}for(let N=0,R=i.count;N<R;++N)c[N]&&w(N);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Vi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new W,s=new W,o=new W,a=new W,l=new W,c=new W,u=new W,h=new W;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let d=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new Vi(f,u,h)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Zt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kf=new W,Aw=new W,bw=new Ke;class Rr{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=kf.subVectors(i,t).cross(Aw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(kf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||bw.getNormalMatrix(e),r=this.coplanarPoint(kf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Rw=0;class vr extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rw++}),this.uuid=As(),this.name="",this.type="Material",this.blending=Ta,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lx,this.blendDst=Nx,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=$a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=O1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yf,this.stencilZFail=yf,this.stencilZPass=yf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Rr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const tr=new W,Bf=new W,Bl=new W,zl=new W;class Qx{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Bf.copy(e).add(t).multiplyScalar(.5),Bl.copy(t).sub(e).normalize(),zl.copy(this.origin).sub(Bf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Bl),a=zl.dot(this.direction),l=-zl.dot(Bl),c=zl.lengthSq(),u=Math.abs(1-o*o);let h,f,d,m;if(u>0)if(h=o*l-a,f=o*a-l,m=s*u,h>=0)if(f>=-m)if(f<=m){const y=1/u;h*=y,f*=y,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Bf).addScaledVector(Bl,f),d}intersectSphere(e,t){if(e.radius<0)return null;tr.subVectors(e.center,this.origin);const i=tr.dot(this.direction),r=tr.dot(tr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,y=t.y-o.y,g=t.z-o.z,p=i.x-o.x,v=i.y-o.y,M=i.z-o.z,_=Math.abs(l),E=Math.abs(c),A=Math.abs(u);let x,w,N,R,O,U,k,D,X,Y,I,P;if(_>=E&&_>=A?(N=l,U=h,X=m,P=p,l>=0?(x=c,w=u,R=f,O=d,k=y,D=g,Y=v,I=M):(x=u,w=c,R=d,O=f,k=g,D=y,Y=M,I=v)):E>=A?(N=c,U=f,X=y,P=v,c>=0?(x=u,w=l,R=d,O=h,k=g,D=m,Y=M,I=p):(x=l,w=u,R=h,O=d,k=m,D=g,Y=p,I=M)):(N=u,U=d,X=g,P=M,u>=0?(x=l,w=c,R=h,O=f,k=m,D=y,Y=p,I=v):(x=c,w=l,R=f,O=h,k=y,D=m,Y=v,I=p)),N===0)return null;const C=x/N,L=w/N,H=1/N,se=R-C*U,pe=O-L*U,$=k-C*X,le=D-L*X,ve=Y-C*P,Ae=I-L*P,Se=ve*le-Ae*$,Oe=se*Ae-pe*ve,ht=$*pe-le*se;if(r){if(Se<0||Oe<0||ht<0)return null}else if((Se<0||Oe<0||ht<0)&&(Se>0||Oe>0||ht>0))return null;const Ve=Se+Oe+ht;if(Ve===0)return null;const $e=H*(Se*U+Oe*X+ht*P);return(Ve>0?$e<0:$e>0)?null:this.at($e/Ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class No extends vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const rg=new vt,is=new Qx,Hl=new Lo,sg=new W,Gl=new W,Vl=new W,Wl=new W,zf=new W,Xl=new W,og=new W,Yl=new W;class Ot extends qt{constructor(e=new Zt,t=new No){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Xl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(zf.fromBufferAttribute(h,e),o?Xl.addScaledVector(zf,u):Xl.addScaledVector(zf.sub(t),u))}t.add(Xl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hl.copy(i.boundingSphere),Hl.applyMatrix4(s),is.copy(e.ray).recast(e.near),!(Hl.containsPoint(is.origin)===!1&&(is.intersectSphere(Hl,sg)===null||is.origin.distanceToSquared(sg)>(e.far-e.near)**2))&&(rg.copy(s).invert(),is.copy(e.ray).applyMatrix4(rg),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){const g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,E=M;_<E;_+=3){const A=a.getX(_),x=a.getX(_+1),w=a.getX(_+2);r=ql(this,p,e,i,c,u,h,A,x,w),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){const v=a.getX(g),M=a.getX(g+1),_=a.getX(g+2);r=ql(this,o,e,i,c,u,h,v,M,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){const g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,E=M;_<E;_+=3){const A=_,x=_+1,w=_+2;r=ql(this,p,e,i,c,u,h,A,x,w),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){const v=g,M=g+1,_=g+2;r=ql(this,o,e,i,c,u,h,v,M,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function Cw(n,e,t,i,r,s,o,a){let l;if(e.side===Bn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ys,a),l===null)return null;Yl.copy(a),Yl.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Yl);return c<t.near||c>t.far?null:{distance:c,point:Yl.clone(),object:n}}function ql(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Gl),n.getVertexPosition(l,Vl),n.getVertexPosition(c,Wl);const u=Cw(n,e,t,i,Gl,Vl,Wl,og);if(u){const h=new W;Ti.getBarycoord(og,Gl,Vl,Wl,h),r&&(u.uv=Ti.getInterpolatedAttribute(r,a,l,c,h,new ue)),s&&(u.uv1=Ti.getInterpolatedAttribute(s,a,l,c,h,new ue)),o&&(u.normal=Ti.getInterpolatedAttribute(o,a,l,c,h,new W),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new W,materialIndex:0};Ti.getNormal(Gl,Vl,Wl,f.normal),u.face=f,u.barycoord=h}return u}class jx extends _n{constructor(e=null,t=1,i=1,r,s,o,a,l,c=on,u=on,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ag extends Vi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ks=new vt,lg=new vt,$l=[],cg=new Qr,Pw=new vt,Jo=new Ot,Qo=new Lo;class ug extends Ot{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ag(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Pw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ks),cg.copy(e.boundingBox).applyMatrix4(ks),this.boundingBox.union(cg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Lo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ks),Qo.copy(e.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Qo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(i),e.ray.intersectsSphere(Qo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ks),lg.multiplyMatrices(i,ks),Jo.matrixWorld=lg,Jo.raycast(e,$l);for(let o=0,a=$l.length;o<a;o++){const l=$l[o];l.instanceId=s,l.object=this,t.push(l)}$l.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ag(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new jx(new Float32Array(r*this.count),r,this.count,jp,Ai));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const rs=new Lo,Lw=new ue(.5,.5),Kl=new W;class el{constructor(e=new Rr,t=new Rr,i=new Rr,r=new Rr,s=new Rr,o=new Rr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=bi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],m=s[8],y=s[9],g=s[10],p=s[11],v=s[12],M=s[13],_=s[14],E=s[15];if(r[0].setComponents(c-o,d-u,p-m,E-v).normalize(),r[1].setComponents(c+o,d+u,p+m,E+v).normalize(),r[2].setComponents(c+a,d+h,p+y,E+M).normalize(),r[3].setComponents(c-a,d-h,p-y,E-M).normalize(),i)r[4].setComponents(l,f,g,_).normalize(),r[5].setComponents(c-l,d-f,p-g,E-_).normalize();else if(r[4].setComponents(c-l,d-f,p-g,E-_).normalize(),t===bi)r[5].setComponents(c+l,d+f,p+g,E+_).normalize();else if(t===Qa)r[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);const t=Lw.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Kl.x=r.normal.x>0?e.max.x:e.min.x,Kl.y=r.normal.y>0?e.max.y:e.min.y,Kl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const fg=new vt;class lm{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];fg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new el),i[r].setFromProjectionMatrix(fg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new el),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new lm().copy(this)}}class ey extends vr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const hg=new vt,zd=new Qx,Zl=new Lo,Jl=new W;class Nw extends qt{constructor(e=new Zt,t=new ey){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zl.copy(i.boundingSphere),Zl.applyMatrix4(r),Zl.radius+=s,e.ray.intersectsSphere(Zl)===!1)return;hg.copy(r).invert(),zd.copy(e.ray).applyMatrix4(hg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,y=d;m<y;m++){const g=c.getX(m);Jl.fromBufferAttribute(h,g),dg(Jl,g,l,r,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,y=d;m<y;m++)Jl.fromBufferAttribute(h,m),dg(Jl,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function dg(n,e,t,i,r,s,o){const a=zd.distanceSqToPoint(n);if(a<t){const l=new W;zd.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class ty extends _n{constructor(e=[],t=xo,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Iw extends _n{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class So extends _n{constructor(e,t,i=Xi,r,s,o,a=on,l=on,c,u=$r,h=1){if(u!==$r&&u!==Ur)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ny extends So{constructor(e,t=Xi,i=xo,r,s,o=on,a=on,l,c=$r){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class iy extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vn extends Zt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2));function m(y,g,p,v,M,_,E,A,x,w,N){const R=_/x,O=E/w,U=_/2,k=E/2,D=A/2,X=x+1,Y=w+1;let I=0,P=0;const C=new W;for(let L=0;L<Y;L++){const H=L*O-k;for(let se=0;se<X;se++){const pe=se*R-U;C[y]=pe*v,C[g]=H*M,C[p]=D,c.push(C.x,C.y,C.z),C[y]=0,C[g]=0,C[p]=A>0?1:-1,u.push(C.x,C.y,C.z),h.push(se/x),h.push(1-L/w),I+=1}}for(let L=0;L<w;L++)for(let H=0;H<x;H++){const se=f+H+X*L,pe=f+H+X*(L+1),$=f+(H+1)+X*(L+1),le=f+(H+1)+X*L;l.push(se,pe,le),l.push(pe,$,le),P+=6}a.addGroup(d,P,N),d+=P,f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class hu extends Zt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,m=i*2+s,y=r+1,g=new W,p=new W;for(let v=0;v<=m;v++){let M=0,_=0,E=0,A=0;if(v<=i){const N=v/i,R=N*Math.PI/2;_=-u-e*Math.cos(R),E=e*Math.sin(R),A=-e*Math.cos(R),M=N*h}else if(v<=i+s){const N=(v-i)/s;_=-u+N*t,E=e,A=0,M=h+N*f}else{const N=(v-i-s)/i,R=N*Math.PI/2;_=u+e*Math.sin(R),E=e*Math.cos(R),A=e*Math.sin(R),M=h+f+N*h}const x=Math.max(0,Math.min(1,M/d));let w=0;v===0?w=.5/r:v===m&&(w=-.5/r);for(let N=0;N<=r;N++){const R=N/r,O=R*Math.PI*2,U=Math.sin(O),k=Math.cos(O);p.x=-E*k,p.y=_,p.z=E*U,a.push(p.x,p.y,p.z),g.set(-E*k,A,E*U),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+w,x)}if(v>0){const N=(v-1)*y;for(let R=0;R<r;R++){const O=N+R,U=N+R+1,k=v*y+R,D=v*y+R+1;o.push(O,U,k),o.push(U,D,k)}}}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Fu extends Zt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new W,u=new ue;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=i+h/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ut extends Zt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],d=[];let m=0;const y=[],g=i/2;let p=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function v(){const _=new W,E=new W;let A=0;const x=(t-e)/i;for(let w=0;w<=s;w++){const N=[],R=w/s,O=R*(t-e)+e;for(let U=0;U<=r;U++){const k=U/r,D=k*l+a,X=Math.sin(D),Y=Math.cos(D);E.x=O*X,E.y=-R*i+g,E.z=O*Y,h.push(E.x,E.y,E.z),_.set(X,x,Y).normalize(),f.push(_.x,_.y,_.z),d.push(k,1-R),N.push(m++)}y.push(N)}for(let w=0;w<r;w++)for(let N=0;N<s;N++){const R=y[N][w],O=y[N+1][w],U=y[N+1][w+1],k=y[N][w+1];(e>0||N!==0)&&(u.push(R,O,k),A+=3),(t>0||N!==s-1)&&(u.push(O,U,k),A+=3)}c.addGroup(p,A,0),p+=A}function M(_){const E=m,A=new ue,x=new W;let w=0;const N=_===!0?e:t,R=_===!0?1:-1;for(let U=1;U<=r;U++)h.push(0,g*R,0),f.push(0,R,0),d.push(.5,.5),m++;const O=m;for(let U=0;U<=r;U++){const D=U/r*l+a,X=Math.cos(D),Y=Math.sin(D);x.x=N*Y,x.y=g*R,x.z=N*X,h.push(x.x,x.y,x.z),f.push(0,R,0),A.x=X*.5+.5,A.y=Y*.5*R+.5,d.push(A.x,A.y),m++}for(let U=0;U<r;U++){const k=E+U,D=O+U;_===!0?u.push(D,D+1,k):u.push(D+1,D,k),w+=3}c.addGroup(p,w,_===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ut(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class cm extends Ut{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new cm(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $i{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],f=i[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ue:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new W,r=[],s=[],o=[],a=new W,l=new vt;for(let d=0;d<=e;d++){const m=d/e;r[d]=this.getTangentAt(m,new W)}s[0]=new W,o[0]=new W;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(it(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(it(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class um extends $i{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ue){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Dw extends um{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function fm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const pg=new W,mg=new W,Hf=new fm,Gf=new fm,Vf=new fm;class Hd extends $i{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new W){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(mg.subVectors(r[0],r[1]).add(r[0]),c=mg);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(pg.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=pg),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Hf.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,y,g),Gf.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,y,g),Vf.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,y,g)}else this.curveType==="catmullrom"&&(Hf.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Gf.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Vf.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Hf.calc(l),Gf.calc(l),Vf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new W().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function gg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function Uw(n,e){const t=1-n;return t*t*e}function Fw(n,e){return 2*(1-n)*n*e}function Ow(n,e){return n*n*e}function Ra(n,e,t,i){return Uw(n,e)+Fw(n,t)+Ow(n,i)}function kw(n,e){const t=1-n;return t*t*t*e}function Bw(n,e){const t=1-n;return 3*t*t*n*e}function zw(n,e){return 3*(1-n)*n*n*e}function Hw(n,e){return n*n*n*e}function Ca(n,e,t,i,r){return kw(n,e)+Bw(n,t)+zw(n,i)+Hw(n,r)}class ry extends $i{constructor(e=new ue,t=new ue,i=new ue,r=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ue){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ca(e,r.x,s.x,o.x,a.x),Ca(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Gw extends $i{constructor(e=new W,t=new W,i=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new W){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ca(e,r.x,s.x,o.x,a.x),Ca(e,r.y,s.y,o.y,a.y),Ca(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class sy extends $i{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vw extends $i{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class oy extends $i{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ra(e,r.x,s.x,o.x),Ra(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ay extends $i{constructor(e=new W,t=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new W){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ra(e,r.x,s.x,o.x),Ra(e,r.y,s.y,o.y),Ra(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ly extends $i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(gg(a,l.x,c.x,u.x,h.x),gg(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new ue().fromArray(r))}return this}}var du=Object.freeze({__proto__:null,ArcCurve:Dw,CatmullRomCurve3:Hd,CubicBezierCurve:ry,CubicBezierCurve3:Gw,EllipseCurve:um,LineCurve:sy,LineCurve3:Vw,QuadraticBezierCurve:oy,QuadraticBezierCurve3:ay,SplineCurve:ly});class Ww extends $i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new du[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new du[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class pu extends Ww{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new sy(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new oy(this.currentPoint.clone(),new ue(e,t),new ue(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new ry(this.currentPoint.clone(),new ue(e,t),new ue(i,r),new ue(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new ly(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new um(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Io extends pu{constructor(e){super(e),this.uuid=As(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new pu().fromJSON(r))}return this}}function Xw(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=cy(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Zw(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,h=l;for(let f=t;f<r;f+=t){const d=n[f],m=n[f+1];d<a&&(a=d),m<l&&(l=m),d>u&&(u=d),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return tl(s,o,t,a,l,c,0),o}function cy(n,e,t,i,r){let s;if(r===aE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=vg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=vg(o/i|0,n[o],n[o+1],s);return s&&wo(s,s.next)&&(il(s),s=s.next),s}function Ss(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(wo(t,t.next)||Lt(t.prev,t,t.next)===0)){if(il(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function tl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&tE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?qw(n,i,r,s):Yw(n)){e.push(l.i,n.i,c.i),il(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=$w(Ss(n),e),tl(n,e,t,i,r,s,2)):o===2&&Kw(n,e,t,i,r,s):tl(Ss(n),e,t,i,r,s,1);break}}}function Yw(n){const e=n.prev,t=n,i=n.next;if(Lt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),h=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c);let m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&ua(r,a,s,l,o,c,m.x,m.y)&&Lt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qw(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Lt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,d=Math.min(a,l,c),m=Math.min(u,h,f),y=Math.max(a,l,c),g=Math.max(u,h,f),p=Gd(d,m,e,t,i),v=Gd(y,g,e,t,i);let M=n.prevZ,_=n.nextZ;for(;M&&M.z>=p&&_&&_.z<=v;){if(M.x>=d&&M.x<=y&&M.y>=m&&M.y<=g&&M!==r&&M!==o&&ua(a,u,l,h,c,f,M.x,M.y)&&Lt(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=y&&_.y>=m&&_.y<=g&&_!==r&&_!==o&&ua(a,u,l,h,c,f,_.x,_.y)&&Lt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=y&&M.y>=m&&M.y<=g&&M!==r&&M!==o&&ua(a,u,l,h,c,f,M.x,M.y)&&Lt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=y&&_.y>=m&&_.y<=g&&_!==r&&_!==o&&ua(a,u,l,h,c,f,_.x,_.y)&&Lt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function $w(n,e){let t=n;do{const i=t.prev,r=t.next.next;!wo(i,r)&&fy(i,t,t.next,r)&&nl(i,r)&&nl(r,i)&&(e.push(i.i,t.i,r.i),il(t),il(t.next),t=n=r),t=t.next}while(t!==n);return Ss(t)}function Kw(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rE(o,a)){let l=hy(o,a);o=Ss(o,o.next),l=Ss(l,l.next),tl(o,e,t,i,r,s,0),tl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Zw(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=cy(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(iE(c))}r.sort(Jw);for(let s=0;s<r.length;s++)t=Qw(r[s],t);return t}function Jw(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Qw(n,e){const t=jw(n,e);if(!t)return e;const i=hy(t,n);return Ss(i,i.next),Ss(t,t.next)}function jw(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(wo(n,t))return t;do{if(wo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&uy(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);nl(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&eE(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function eE(n,e){return Lt(n.prev,n,e.prev)<0&&Lt(e.next,n,n.next)<0}function tE(n,e,t,i){let r=n;do r.z===0&&(r.z=Gd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,nE(r)}function nE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Gd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function iE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function uy(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ua(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&uy(n,e,t,i,r,s,o,a)}function rE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!sE(n,e)&&(nl(n,e)&&nl(e,n)&&oE(n,e)&&(Lt(n.prev,n,e.prev)||Lt(n,e.prev,e))||wo(n,e)&&Lt(n.prev,n,n.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function wo(n,e){return n.x===e.x&&n.y===e.y}function fy(n,e,t,i){const r=jl(Lt(n,e,t)),s=jl(Lt(n,e,i)),o=jl(Lt(t,i,n)),a=jl(Lt(t,i,e));return!!(r!==s&&o!==a||r===0&&Ql(n,t,e)||s===0&&Ql(n,i,e)||o===0&&Ql(t,n,i)||a===0&&Ql(t,e,i))}function Ql(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function jl(n){return n>0?1:n<0?-1:0}function sE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&fy(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function nl(n,e){return Lt(n.prev,n,n.next)<0?Lt(n,e,n.next)>=0&&Lt(n,n.prev,e)>=0:Lt(n,e,n.prev)<0||Lt(n,n.next,e)<0}function oE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function hy(n,e){const t=Vd(n.i,n.x,n.y),i=Vd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function vg(n,e,t,i){const r=Vd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function il(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Vd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function aE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class lE{static triangulate(e,t,i=2){return Xw(e,t,i)}}class lr{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return lr.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];_g(e),xg(i,e);let o=e.length;t.forEach(_g);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,xg(i,t[l]);const a=lE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function _g(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function xg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Eo extends Zt{constructor(e=new Io([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new ct(r,3)),this.setAttribute("uv",new ct(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:cE;let M,_=!1,E,A,x,w;if(p){M=p.getSpacedPoints(u),_=!0,f=!1;const oe=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(u,oe),A=new W,x=new W,w=new W}f||(g=0,d=0,m=0,y=0);const N=a.extractPoints(c);let R=N.shape;const O=N.holes;if(!lr.isClockWise(R)){R=R.reverse();for(let oe=0,ye=O.length;oe<ye;oe++){const Me=O[oe];lr.isClockWise(Me)&&(O[oe]=Me.reverse())}}function k(oe){const Me=10000000000000001e-36;let me=oe[0];for(let we=1;we<=oe.length;we++){const Ye=we%oe.length,Ie=oe[Ye],Ze=Ie.x-me.x,Je=Ie.y-me.y,nt=Ze*Ze+Je*Je,V=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(me.x),Math.abs(me.y)),xt=Me*V*V;if(nt<=xt){oe.splice(Ye,1),we--;continue}me=Ie}}k(R),O.forEach(k);const D=O.length,X=R;for(let oe=0;oe<D;oe++){const ye=O[oe];R=R.concat(ye)}function Y(oe,ye,Me){return ye||dt("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(ye,Me)}const I=R.length;function P(oe,ye,Me){let me,we,Ye;const Ie=oe.x-ye.x,Ze=oe.y-ye.y,Je=Me.x-oe.x,nt=Me.y-oe.y,V=Ie*Ie+Ze*Ze,xt=Ie*nt-Ze*Je;if(Math.abs(xt)>Number.EPSILON){const Xe=Math.sqrt(V),lt=Math.sqrt(Je*Je+nt*nt),Ee=ye.x-Ze/Xe,je=ye.y+Ie/Xe,Ne=Me.x-nt/lt,He=Me.y+Je/lt,T=((Ne-Ee)*nt-(He-je)*Je)/(Ie*nt-Ze*Je);me=Ee+Ie*T-oe.x,we=je+Ze*T-oe.y;const S=me*me+we*we;if(S<=2)return new ue(me,we);Ye=Math.sqrt(S/2)}else{let Xe=!1;Ie>Number.EPSILON?Je>Number.EPSILON&&(Xe=!0):Ie<-Number.EPSILON?Je<-Number.EPSILON&&(Xe=!0):Math.sign(Ze)===Math.sign(nt)&&(Xe=!0),Xe?(me=-Ze,we=Ie,Ye=Math.sqrt(V)):(me=Ie,we=Ze,Ye=Math.sqrt(V/2))}return new ue(me/Ye,we/Ye)}const C=[];for(let oe=0,ye=X.length,Me=ye-1,me=oe+1;oe<ye;oe++,Me++,me++)Me===ye&&(Me=0),me===ye&&(me=0),C[oe]=P(X[oe],X[Me],X[me]);const L=[];let H,se=C.concat();for(let oe=0,ye=D;oe<ye;oe++){const Me=O[oe];H=[];for(let me=0,we=Me.length,Ye=we-1,Ie=me+1;me<we;me++,Ye++,Ie++)Ye===we&&(Ye=0),Ie===we&&(Ie=0),H[me]=P(Me[me],Me[Ye],Me[Ie]);L.push(H),se=se.concat(H)}let pe;if(g===0)pe=lr.triangulateShape(X,O);else{const oe=[],ye=[];for(let Me=0;Me<g;Me++){const me=Me/g,we=d*Math.cos(me*Math.PI/2),Ye=m*Math.sin(me*Math.PI/2)+y;for(let Ie=0,Ze=X.length;Ie<Ze;Ie++){const Je=Y(X[Ie],C[Ie],Ye);Oe(Je.x,Je.y,-we),me===0&&oe.push(Je)}for(let Ie=0,Ze=D;Ie<Ze;Ie++){const Je=O[Ie];H=L[Ie];const nt=[];for(let V=0,xt=Je.length;V<xt;V++){const Xe=Y(Je[V],H[V],Ye);Oe(Xe.x,Xe.y,-we),me===0&&nt.push(Xe)}me===0&&ye.push(nt)}}pe=lr.triangulateShape(oe,ye)}const $=pe.length,le=m+y;for(let oe=0;oe<I;oe++){const ye=f?Y(R[oe],se[oe],le):R[oe];_?(x.copy(E.normals[0]).multiplyScalar(ye.x),A.copy(E.binormals[0]).multiplyScalar(ye.y),w.copy(M[0]).add(x).add(A),Oe(w.x,w.y,w.z)):Oe(ye.x,ye.y,0)}for(let oe=1;oe<=u;oe++)for(let ye=0;ye<I;ye++){const Me=f?Y(R[ye],se[ye],le):R[ye];_?(x.copy(E.normals[oe]).multiplyScalar(Me.x),A.copy(E.binormals[oe]).multiplyScalar(Me.y),w.copy(M[oe]).add(x).add(A),Oe(w.x,w.y,w.z)):Oe(Me.x,Me.y,h/u*oe)}for(let oe=g-1;oe>=0;oe--){const ye=oe/g,Me=d*Math.cos(ye*Math.PI/2),me=m*Math.sin(ye*Math.PI/2)+y;for(let we=0,Ye=X.length;we<Ye;we++){const Ie=Y(X[we],C[we],me);Oe(Ie.x,Ie.y,h+Me)}for(let we=0,Ye=O.length;we<Ye;we++){const Ie=O[we];H=L[we];for(let Ze=0,Je=Ie.length;Ze<Je;Ze++){const nt=Y(Ie[Ze],H[Ze],me);_?Oe(nt.x,nt.y+M[u-1].y,M[u-1].x+Me):Oe(nt.x,nt.y,h+Me)}}}ve(),Ae();function ve(){const oe=r.length/3;if(f){let ye=0,Me=I*ye;for(let me=0;me<$;me++){const we=pe[me];ht(we[2]+Me,we[1]+Me,we[0]+Me)}ye=u+g*2,Me=I*ye;for(let me=0;me<$;me++){const we=pe[me];ht(we[0]+Me,we[1]+Me,we[2]+Me)}}else{for(let ye=0;ye<$;ye++){const Me=pe[ye];ht(Me[2],Me[1],Me[0])}for(let ye=0;ye<$;ye++){const Me=pe[ye];ht(Me[0]+I*u,Me[1]+I*u,Me[2]+I*u)}}i.addGroup(oe,r.length/3-oe,0)}function Ae(){const oe=r.length/3;let ye=0;Se(X,ye),ye+=X.length;for(let Me=0,me=O.length;Me<me;Me++){const we=O[Me];Se(we,ye),ye+=we.length}i.addGroup(oe,r.length/3-oe,1)}function Se(oe,ye){let Me=oe.length;for(;--Me>=0;){const me=Me;let we=Me-1;we<0&&(we=oe.length-1);for(let Ye=0,Ie=u+g*2;Ye<Ie;Ye++){const Ze=I*Ye,Je=I*(Ye+1),nt=ye+me+Ze,V=ye+we+Ze,xt=ye+we+Je,Xe=ye+me+Je;Ve(nt,V,xt,Xe)}}}function Oe(oe,ye,Me){l.push(oe),l.push(ye),l.push(Me)}function ht(oe,ye,Me){$e(oe),$e(ye),$e(Me);const me=r.length/3,we=v.generateTopUV(i,r,me-3,me-2,me-1);We(we[0]),We(we[1]),We(we[2])}function Ve(oe,ye,Me,me){$e(oe),$e(ye),$e(me),$e(ye),$e(Me),$e(me);const we=r.length/3,Ye=v.generateSideWallUV(i,r,we-6,we-3,we-2,we-1);We(Ye[0]),We(Ye[1]),We(Ye[3]),We(Ye[1]),We(Ye[2]),We(Ye[3])}function $e(oe){r.push(l[oe*3+0]),r.push(l[oe*3+1]),r.push(l[oe*3+2])}function We(oe){s.push(oe.x),s.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return uE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new du[r.type]().fromJSON(r)),new Eo(i,e.options)}}const cE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new ue(s,o),new ue(a,l),new ue(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[r*3],d=e[r*3+1],m=e[r*3+2],y=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ue(o,1-l),new ue(c,1-h),new ue(f,1-m),new ue(y,1-p)]:[new ue(a,1-l),new ue(u,1-h),new ue(d,1-m),new ue(g,1-p)]}};function uE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Qn extends Zt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,d=[],m=[],y=[],g=[];for(let p=0;p<u;p++){const v=p*f-o;for(let M=0;M<c;M++){const _=M*h-s;m.push(_,-v,0),y.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){const M=v+c*p,_=v+c*(p+1),E=v+1+c*(p+1),A=v+1+c*p;d.push(M,_,A),d.push(_,E,A)}this.setIndex(d),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(y,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qn(e.width,e.height,e.widthSegments,e.heightSegments)}}class hm extends Zt{constructor(e=new Io([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(s,3)),this.setAttribute("uv",new ct(o,2));function c(u){const h=r.length/3,f=u.extractPoints(t);let d=f.shape;const m=f.holes;lr.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){const v=m[g];lr.isClockWise(v)===!0&&(m[g]=v.reverse())}const y=lr.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){const v=m[g];d=d.concat(v)}for(let g=0,p=d.length;g<p;g++){const v=d[g];r.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let g=0,p=y.length;g<p;g++){const v=y[g],M=v[0]+h,_=v[1]+h,E=v[2]+h;i.push(M,_,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return fE(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new hm(i,e.curveSegments)}}function fE(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class An extends Zt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new W,f=new W,d=[],m=[],y=[],g=[];for(let p=0;p<=i;p++){const v=[],M=p/i,_=o+M*a,E=e*Math.cos(_),A=Math.sqrt(e*e-E*E);let x=0;p===0&&o===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){const N=w/t,R=r+N*s;h.x=-A*Math.cos(R),h.y=E,h.z=A*Math.sin(R),m.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),g.push(N+x,1-M),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){const M=u[p][v+1],_=u[p][v],E=u[p+1][v],A=u[p+1][v+1];(p!==0||o>0)&&d.push(M,_,A),(p!==i-1||l<Math.PI)&&d.push(_,E,A)}this.setIndex(d),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(y,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Wr extends Zt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],h=[],f=new W,d=new W,m=new W;for(let y=0;y<=i;y++){const g=o+y/i*a;for(let p=0;p<=r;p++){const v=p/r*s;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),m.subVectors(d,f).normalize(),u.push(m.x,m.y,m.z),h.push(p/r),h.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=r;g++){const p=(r+1)*y+g-1,v=(r+1)*(y-1)+g-1,M=(r+1)*(y-1)+g,_=(r+1)*y+g;l.push(p,v,_),l.push(v,M,_)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Pa extends Zt{constructor(e=new ay(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new W,l=new W,c=new ue;let u=new W;const h=[],f=[],d=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function y(){for(let M=0;M<t;M++)g(M);g(s===!1?t:0),v(),p()}function g(M){u=e.getPointAt(M/t,u);const _=o.normals[M],E=o.binormals[M];for(let A=0;A<=r;A++){const x=A/r*Math.PI*2,w=Math.sin(x),N=-Math.cos(x);l.x=N*_.x+w*E.x,l.y=N*_.y+w*E.y,l.z=N*_.z+w*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let _=1;_<=r;_++){const E=(r+1)*(M-1)+(_-1),A=(r+1)*M+(_-1),x=(r+1)*M+_,w=(r+1)*(M-1)+_;m.push(E,A,w),m.push(A,x,w)}}function v(){for(let M=0;M<=t;M++)for(let _=0;_<=r;_++)c.x=M/t,c.y=_/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Pa(new du[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function To(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(yg(r))r.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(yg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function En(n){const e={};for(let t=0;t<n.length;t++){const i=To(n[t]);for(const r in i)e[r]=i[r]}return e}function yg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function hE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function dy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const rl={clone:To,merge:En};var dE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zn extends vr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dE,this.fragmentShader=pE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=To(e.uniforms),this.uniformsGroups=hE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(r.value);break;case"v2":this.uniforms[i].value=new ue().fromArray(r.value);break;case"v3":this.uniforms[i].value=new W().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(r.value);break;case"m4":this.uniforms[i].value=new vt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class py extends Zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Pn extends vr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mE extends vr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ge(16777215),this.specular=new Ge(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Du,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Mg extends vr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ge(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class gE extends vr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Du,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class vE extends vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=U1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _E extends vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ou extends qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class my extends Ou{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Wf=new vt,Sg=new W,wg=new W;class gy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new el,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Sg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sg),wg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Wf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Wf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Qa||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Wf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ec=new W,tc=new Po,Di=new W;class vy extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ec,tc,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,tc,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ec,tc,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,tc,Di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Er=new W,Eg=new ue,Tg=new ue;class qn extends vy{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ja*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(Aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Er.x,Er.y).multiplyScalar(-e/Er.z),Er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Er.x,Er.y).multiplyScalar(-e/Er.z)}getViewSize(e,t){return this.getViewBounds(e,Eg,Tg),t.subVectors(Tg,Eg)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Aa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class xE extends gy{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}}class mu extends Ou{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new xE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class dm extends vy{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class yE extends gy{constructor(){super(new dm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gu extends Ou{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new yE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Bs=-90,zs=1;class Wd extends qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new qn(Bs,zs,e,t);r.layers=this.layers,this.add(r);const s=new qn(Bs,zs,e,t);s.layers=this.layers,this.add(s);const o=new qn(Bs,zs,e,t);o.layers=this.layers,this.add(o);const a=new qn(Bs,zs,e,t);a.layers=this.layers,this.add(a);const l=new qn(Bs,zs,e,t);l.layers=this.layers,this.add(l);const c=new qn(Bs,zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class ME extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class SE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=wE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function wE(){this._document.hidden===!1&&this.reset()}function Ag(n,e,t,i){const r=EE(i);switch(t){case kx:return n*e;case jp:return n*e/r.components*r.byteLength;case em:return n*e/r.components*r.byteLength;case Ms:return n*e*2/r.components*r.byteLength;case tm:return n*e*2/r.components*r.byteLength;case Bx:return n*e*3/r.components*r.byteLength;case zi:return n*e*4/r.components*r.byteLength;case nm:return n*e*4/r.components*r.byteLength;case Cc:case Pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lc:case Nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fd:case dd:return Math.max(n,16)*Math.max(e,8)/4;case ud:case hd:return Math.max(n,8)*Math.max(e,8)/2;case pd:case md:case vd:case _d:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gd:case au:case xd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Md:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Sd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case wd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ed:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Td:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ad:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case bd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Rd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Pd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ld:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Nd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Id:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Dd:case Ud:case Fd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Od:case kd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case lu:case Bd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function EE(n){switch(n){case $n:case Dx:return{byteLength:1,components:1};case Ja:case Ux:case Rn:return{byteLength:2,components:1};case Jp:case Qp:return{byteLength:2,components:4};case Xi:case Zp:case Ai:return{byteLength:4,components:1};case Fx:case Ox:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vp}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _y(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function TE(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],y=h[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const y=h[d];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var AE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bE=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,RE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,CE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,PE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,LE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,NE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,IE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,DE=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,UE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,FE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,OE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kE=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,BE=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,zE=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,HE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,GE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,VE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,WE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,XE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,YE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$E=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,KE=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ZE=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,JE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,QE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tT="gl_FragColor = linearToOutputTexel( gl_FragColor );",nT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,rT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sT=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,oT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,aT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,dT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mT=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,vT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,_T=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xT=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,MT=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ST=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,wT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ET=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,TT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,AT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,RT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,CT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,LT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,NT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,IT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,DT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,UT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,FT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,OT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,BT=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,GT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,WT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,XT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$T=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,KT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ZT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,JT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,QT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eA=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,tA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,lA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,uA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,fA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,dA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,mA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_A=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,MA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,SA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,EA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const TA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,AA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,NA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,IA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,DA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,UA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,FA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,BA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,GA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,VA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,WA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,XA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,YA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$A=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ZA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,QA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,eb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ib=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tt={alphahash_fragment:AE,alphahash_pars_fragment:bE,alphamap_fragment:RE,alphamap_pars_fragment:CE,alphatest_fragment:PE,alphatest_pars_fragment:LE,aomap_fragment:NE,aomap_pars_fragment:IE,batching_pars_vertex:DE,batching_vertex:UE,begin_vertex:FE,beginnormal_vertex:OE,bsdfs:kE,iridescence_fragment:BE,bumpmap_pars_fragment:zE,clipping_planes_fragment:HE,clipping_planes_pars_fragment:GE,clipping_planes_pars_vertex:VE,clipping_planes_vertex:WE,color_fragment:XE,color_pars_fragment:YE,color_pars_vertex:qE,color_vertex:$E,common:KE,defaultnormal_vertex:ZE,displacementmap_pars_vertex:JE,displacementmap_vertex:QE,emissivemap_fragment:jE,emissivemap_pars_fragment:eT,colorspace_fragment:tT,colorspace_pars_fragment:nT,envmap_fragment:iT,envmap_common_pars_fragment:rT,envmap_pars_fragment:sT,envmap_pars_vertex:oT,envmap_physical_pars_fragment:vT,envmap_vertex:aT,fog_vertex:lT,fog_pars_vertex:cT,fog_fragment:uT,fog_pars_fragment:fT,gradientmap_pars_fragment:hT,lightmap_pars_fragment:dT,lights_lambert_fragment:pT,lights_lambert_pars_fragment:mT,lights_pars_begin:gT,lights_toon_fragment:_T,lights_toon_pars_fragment:xT,lights_phong_fragment:yT,lights_phong_pars_fragment:MT,lights_physical_fragment:ST,lights_physical_pars_fragment:wT,lights_fragment_begin:ET,lights_fragment_maps:TT,lights_fragment_end:AT,lightprobes_pars_fragment:bT,logdepthbuf_fragment:RT,logdepthbuf_pars_fragment:CT,logdepthbuf_pars_vertex:PT,logdepthbuf_vertex:LT,map_fragment:NT,map_pars_fragment:IT,map_particle_fragment:DT,map_particle_pars_fragment:UT,metalnessmap_fragment:FT,metalnessmap_pars_fragment:OT,morphinstance_vertex:kT,morphcolor_vertex:BT,morphnormal_vertex:zT,morphtarget_pars_vertex:HT,morphtarget_vertex:GT,normal_fragment_begin:VT,normal_fragment_maps:WT,normal_pars_fragment:XT,normal_pars_vertex:YT,normal_vertex:qT,normalmap_pars_fragment:$T,clearcoat_normal_fragment_begin:KT,clearcoat_normal_fragment_maps:ZT,clearcoat_pars_fragment:JT,iridescence_pars_fragment:QT,opaque_fragment:jT,packing:eA,premultiplied_alpha_fragment:tA,project_vertex:nA,dithering_fragment:iA,dithering_pars_fragment:rA,roughnessmap_fragment:sA,roughnessmap_pars_fragment:oA,shadowmap_pars_fragment:aA,shadowmap_pars_vertex:lA,shadowmap_vertex:cA,shadowmask_pars_fragment:uA,skinbase_vertex:fA,skinning_pars_vertex:hA,skinning_vertex:dA,skinnormal_vertex:pA,specularmap_fragment:mA,specularmap_pars_fragment:gA,tonemapping_fragment:vA,tonemapping_pars_fragment:_A,transmission_fragment:xA,transmission_pars_fragment:yA,uv_pars_fragment:MA,uv_pars_vertex:SA,uv_vertex:wA,worldpos_vertex:EA,background_vert:TA,background_frag:AA,backgroundCube_vert:bA,backgroundCube_frag:RA,cube_vert:CA,cube_frag:PA,depth_vert:LA,depth_frag:NA,distance_vert:IA,distance_frag:DA,equirect_vert:UA,equirect_frag:FA,linedashed_vert:OA,linedashed_frag:kA,meshbasic_vert:BA,meshbasic_frag:zA,meshlambert_vert:HA,meshlambert_frag:GA,meshmatcap_vert:VA,meshmatcap_frag:WA,meshnormal_vert:XA,meshnormal_frag:YA,meshphong_vert:qA,meshphong_frag:$A,meshphysical_vert:KA,meshphysical_frag:ZA,meshtoon_vert:JA,meshtoon_frag:QA,points_vert:jA,points_frag:eb,shadow_vert:tb,shadow_frag:nb,sprite_vert:ib,sprite_frag:rb},Pe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Oi={basic:{uniforms:En([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:En([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:En([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:En([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:En([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:En([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:En([Pe.points,Pe.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:En([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:En([Pe.common,Pe.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:En([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:En([Pe.sprite,Pe.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:En([Pe.common,Pe.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:En([Pe.lights,Pe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Oi.physical={uniforms:En([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const nc={r:0,b:0,g:0},sb=new vt,xy=new Ke;xy.set(-1,0,0,0,1,0,0,0,1);function ob(n,e,t,i,r,s){const o=new Ge(0);let a=r===!0?0:1,l,c,u=null,h=0,f=null;function d(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const _=v.backgroundBlurriness>0;M=e.get(M,_)}return M}function m(v){let M=!1;const _=d(v);_===null?g(o,a):_&&_.isColor&&(g(_,1),M=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(v,M){const _=d(M);_&&_.isCubeTexture?(c===void 0&&(c=new Ot(new vn(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:To(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sb.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xy),c.material.toneMapped=at.getTransfer(_.colorSpace)!==mt,(u!==_||h!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ot(new Qn(2,2),new Zn({name:"BackgroundMaterial",uniforms:To(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=at.getTransfer(_.colorSpace)!==mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,M){v.getRGB(nc,dy(n)),t.buffers.color.setClear(nc.r,nc.g,nc.b,M,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:m,addToRenderList:y,dispose:p}}function ab(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(O,U,k,D,X){let Y=!1;const I=h(O,D,k,U);s!==I&&(s=I,c(s.object)),Y=d(O,D,k,X),Y&&m(O,D,k,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,_(O,U,k,D),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function u(O){return n.deleteVertexArray(O)}function h(O,U,k,D){const X=D.wireframe===!0;let Y=i[U.id];Y===void 0&&(Y={},i[U.id]=Y);const I=O.isInstancedMesh===!0?O.id:0;let P=Y[I];P===void 0&&(P={},Y[I]=P);let C=P[k.id];C===void 0&&(C={},P[k.id]=C);let L=C[X];return L===void 0&&(L=f(l()),C[X]=L),L}function f(O){const U=[],k=[],D=[];for(let X=0;X<t;X++)U[X]=0,k[X]=0,D[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:D,object:O,attributes:{},index:null}}function d(O,U,k,D){const X=s.attributes,Y=U.attributes;let I=0;const P=k.getAttributes();for(const C in P)if(P[C].location>=0){const H=X[C];let se=Y[C];if(se===void 0&&(C==="instanceMatrix"&&O.instanceMatrix&&(se=O.instanceMatrix),C==="instanceColor"&&O.instanceColor&&(se=O.instanceColor)),H===void 0||H.attribute!==se||se&&H.data!==se.data)return!0;I++}return s.attributesNum!==I||s.index!==D}function m(O,U,k,D){const X={},Y=U.attributes;let I=0;const P=k.getAttributes();for(const C in P)if(P[C].location>=0){let H=Y[C];H===void 0&&(C==="instanceMatrix"&&O.instanceMatrix&&(H=O.instanceMatrix),C==="instanceColor"&&O.instanceColor&&(H=O.instanceColor));const se={};se.attribute=H,H&&H.data&&(se.data=H.data),X[C]=se,I++}s.attributes=X,s.attributesNum=I,s.index=D}function y(){const O=s.newAttributes;for(let U=0,k=O.length;U<k;U++)O[U]=0}function g(O){p(O,0)}function p(O,U){const k=s.newAttributes,D=s.enabledAttributes,X=s.attributeDivisors;k[O]=1,D[O]===0&&(n.enableVertexAttribArray(O),D[O]=1),X[O]!==U&&(n.vertexAttribDivisor(O,U),X[O]=U)}function v(){const O=s.newAttributes,U=s.enabledAttributes;for(let k=0,D=U.length;k<D;k++)U[k]!==O[k]&&(n.disableVertexAttribArray(k),U[k]=0)}function M(O,U,k,D,X,Y,I){I===!0?n.vertexAttribIPointer(O,U,k,X,Y):n.vertexAttribPointer(O,U,k,D,X,Y)}function _(O,U,k,D){y();const X=D.attributes,Y=k.getAttributes(),I=U.defaultAttributeValues;for(const P in Y){const C=Y[P];if(C.location>=0){let L=X[P];if(L===void 0&&(P==="instanceMatrix"&&O.instanceMatrix&&(L=O.instanceMatrix),P==="instanceColor"&&O.instanceColor&&(L=O.instanceColor)),L!==void 0){const H=L.normalized,se=L.itemSize,pe=e.get(L);if(pe===void 0)continue;const $=pe.buffer,le=pe.type,ve=pe.bytesPerElement,Ae=le===n.INT||le===n.UNSIGNED_INT||L.gpuType===Zp;if(L.isInterleavedBufferAttribute){const Se=L.data,Oe=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,ht=L.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Ve=0;Ve<C.locationSize;Ve++)p(C.location+Ve,Se.meshPerAttribute);O.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ve=0;Ve<C.locationSize;Ve++)g(C.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Ve=0;Ve<C.locationSize;Ve++)M(C.location+Ve,se/C.locationSize,le,H,Oe*ve,(ht+se/C.locationSize*Ve)*ve,Ae)}else{if(L.isInstancedBufferAttribute){for(let Se=0;Se<C.locationSize;Se++)p(C.location+Se,L.meshPerAttribute);O.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let Se=0;Se<C.locationSize;Se++)g(C.location+Se);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Se=0;Se<C.locationSize;Se++)M(C.location+Se,se/C.locationSize,le,H,se*ve,se/C.locationSize*Se*ve,Ae)}}else if(I!==void 0){const H=I[P];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(C.location,H);break;case 3:n.vertexAttrib3fv(C.location,H);break;case 4:n.vertexAttrib4fv(C.location,H);break;default:n.vertexAttrib1fv(C.location,H)}}}}v()}function E(){N();for(const O in i){const U=i[O];for(const k in U){const D=U[k];for(const X in D){const Y=D[X];for(const I in Y)u(Y[I].object),delete Y[I];delete D[X]}}delete i[O]}}function A(O){if(i[O.id]===void 0)return;const U=i[O.id];for(const k in U){const D=U[k];for(const X in D){const Y=D[X];for(const I in Y)u(Y[I].object),delete Y[I];delete D[X]}}delete i[O.id]}function x(O){for(const U in i){const k=i[U];for(const D in k){const X=k[D];if(X[O.id]===void 0)continue;const Y=X[O.id];for(const I in Y)u(Y[I].object),delete Y[I];delete X[O.id]}}}function w(O){for(const U in i){const k=i[U],D=O.isInstancedMesh===!0?O.id:0,X=k[D];if(X!==void 0){for(const Y in X){const I=X[Y];for(const P in I)u(I[P].object),delete I[P];delete X[Y]}delete k[D],Object.keys(k).length===0&&delete i[U]}}}function N(){R(),o=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:N,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function lb(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function cb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==zi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const w=x===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==$n&&x!==Ai&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(qe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:E,samples:A}}function ub(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Rr,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):c();else{const v=s?0:i,M=v*4;let _=p.clippingState||null;l.value=_,_=u(m,f,M,d);for(let E=0;E!==M;++E)_[E]=t[E];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,m){const y=h!==null?h.length:0;let g=null;if(y!==0){if(g=l.value,m!==!0||g===null){const p=d+y*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,_=d;M!==y;++M,_+=4)o.copy(h[M]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}class pm extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ty(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new vn(5,5,5),s=new Zn({name:"CubemapFromEquirect",uniforms:To(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:ps});s.uniforms.tEquirect.value=t;const o=new Ot(r,s),a=t.minFilter;return t.minFilter===Dr&&(t.minFilter=Un),new Wd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const bg=256,fb=3,hb=20,yy=256,My=16,db=3,pb=new W,mb=new Ge;class sl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wd(1,10,null),this._boxMesh=new Ot(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=pb}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(mb));const g=new Wd(i,r,u);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bg,Wx(e))}_fromTexture(e,t){e.mapping===xo||e.mapping===Ka?this._setSize(e.image.length===0?bg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Rg(e,!1,!1),i=Math.log2(e)-fb;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Rg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===xo||e.mapping===Ka?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gb(),this._integrationMaterial=vb());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/My);for(let o=0;o<=i;o++){const a=sl.lodToRoughness(o,i);if(o>i-db)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(yy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_b());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Rg(n,e,t){return new pm(n,{minFilter:Dr,generateMipmaps:e,type:Rn,colorSpace:cu,depthBuffer:t})}function fl(n,e,t){return new Zn({name:n,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:Bn,blending:ps,depthTest:!1,depthWrite:!1})}function gb(){return fl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yy}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vb(){return fl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:My}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _b(){return fl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Cg(){return fl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Pg(){return fl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===vf||d===_f)if(e.has(f)){const m=e.get(f).texture;return a(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const y=new pm(m.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,m=d===vf||d===_f,y=d===xo||d===Ka;if(m||y){let g=t.get(f);const p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new sl(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{const v=f.image;return m&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new sl(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,d){return d===vf?f.mapping=xo:d===_f&&(f.mapping=Ka),f}function l(f){let d=0;const m=6;for(let y=0;y<m;y++)f[y]!==void 0&&d++;return d===m}function c(f){const d=f.target;d.removeEventListener("dispose",c);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(f){const d=f.target;d.removeEventListener("dispose",u);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function yb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ic("WebGLRenderer: "+i+" extension not supported."),r}}}function Mb(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const y=s.get(m);y&&(e.remove(y),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(m){const y=m.attributes;for(const g in y)e.update(y[g],n.ARRAY_BUFFER)}function h(m){const y=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const v=y!==null?y.array.length:g.array.length/3-1,M=g.count>=65535?Jx:Zx,_=new M(Math.ceil(v/3)*6,1),E=_.array;if(y!==null){const x=y.array;p=y.version;for(let w=0,N=0;w<v;w+=3){const R=x[w+0],O=x[w+1],U=x[w+2];E[N++]=R,E[N++]=O,E[N++]=O,E[N++]=U,E[N++]=U,E[N++]=R}}else{p=g.version;for(let x=0,w=0;x<v;x+=3){const N=x+0,R=x+1,O=x+2;E[w++]=N,E[w++]=R,E[w++]=R,E[w++]=O,E[w++]=O,E[w++]=N}}_.version=p;const A=s.get(m);A&&e.remove(A),s.set(m,_)}function f(m){const y=s.get(m);if(y){const g=m.index;g!==null&&y.version<g.version&&h(m)}else h(m);return s.get(m)}function d(){for(const m in r){const y=r[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function Sb(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function c(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,s,h*o,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,d);let y=0;for(let g=0;g<d;g++)y+=f[g];t.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function wb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:dt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Eb(n,e,t){const i=new WeakMap,r=new Pt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let R=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var d=R;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;m===!0&&(_=1),y===!0&&(_=2),g===!0&&(_=3);let E=a.attributes.position.count*_,A=1;E>e.maxTextureSize&&(A=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const x=new Float32Array(E*A*4*h),w=new qx(x,E,A,h);w.type=Ai,w.needsUpdate=!0;const N=_*4;for(let O=0;O<h;O++){const U=p[O],k=v[O],D=M[O],X=E*A*4*O;for(let Y=0;Y<U.count;Y++){const I=Y*N;m===!0&&(r.fromBufferAttribute(U,Y),x[X+I+0]=r.x,x[X+I+1]=r.y,x[X+I+2]=r.z,x[X+I+3]=0),y===!0&&(r.fromBufferAttribute(k,Y),x[X+I+4]=r.x,x[X+I+5]=r.y,x[X+I+6]=r.z,x[X+I+7]=0),g===!0&&(r.fromBufferAttribute(D,Y),x[X+I+8]=r.x,x[X+I+9]=r.y,x[X+I+10]=r.z,x[X+I+11]=D.itemSize===4?r.w:1)}}f={count:h,texture:w,size:new ue(E,A)},i.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const y=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Tb(n,e,t,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const Ab={[Wp]:"LINEAR_TONE_MAPPING",[Xp]:"REINHARD_TONE_MAPPING",[Yp]:"CINEON_TONE_MAPPING",[Uu]:"ACES_FILMIC_TONE_MAPPING",[$p]:"AGX_TONE_MAPPING",[Kp]:"NEUTRAL_TONE_MAPPING",[qp]:"CUSTOM_TONE_MAPPING"};function bb(n,e,t,i,r,s){const o=new Cn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Zt;u.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ct([0,2,0,0,2,0],2));const h=new py({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ot(u,h),d=new dm(-1,1,1,-1,0,1);let m=null,y=null,g=!1,p,v=null,M=[],_=!1;this.setSize=function(E,A){o.setSize(E,A),a!==null&&a.setSize(E,A),l!==null&&l.setSize(E,A);for(let x=0;x<M.length;x++){const w=M[x];w.setSize&&w.setSize(E,A)}},this.setEffects=function(E){M=E,_=M.length>0&&M[0].isRenderPass===!0;const A=o.width,x=o.height;M.length>0&&a===null&&(a=new Cn(A,x,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(A,x,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&M.some(N=>N.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new So(A,x),s===!0&&(c.format=Ur,c.type=yo)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let N=0;N<M.length;N++){const R=M[N];R.setSize&&R.setSize(A,x),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,A){if(g||E.toneMapping===ur&&M.length===0)return!1;if(v=A,A!==null){const x=A.width,w=A.height;(o.width!==x||o.height!==w)&&this.setSize(x,w)}return _===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=ur,!0},this.hasRenderPass=function(){return _},this.end=function(E,A){E.toneMapping=p,g=!0;let x=o,w=a;for(let N=0;N<M.length;N++){const R=M[N];R.enabled!==!1&&(R.render(E,w,x,A),R.needsSwap!==!1&&(x=w,w=w===a?l:a))}if(m!==E.outputColorSpace||y!==E.toneMapping){m=E.outputColorSpace,y=E.toneMapping,h.defines={},at.getTransfer(m)===mt&&(h.defines.SRGB_TRANSFER="");const N=Ab[y];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(v),E.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const Sy=new _n,wy=new So(1,1),Ey=new ny(1),Ty=new qx,Ay=new mw,by=new ty,Lg=[],Ng=[],Ig=new Float32Array(16),Dg=new Float32Array(9),Ug=new Float32Array(4);function Do(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Lg[r];if(s===void 0&&(s=new Float32Array(r),Lg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ku(n,e){let t=Ng[e];t===void 0&&(t=new Int32Array(e),Ng[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Rb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Cb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function Pb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function Lb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function Nb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;Ug.set(i),n.uniformMatrix2fv(this.addr,!1,Ug),Kt(t,i)}}function Ib(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;Dg.set(i),n.uniformMatrix3fv(this.addr,!1,Dg),Kt(t,i)}}function Db(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;Ig.set(i),n.uniformMatrix4fv(this.addr,!1,Ig),Kt(t,i)}}function Ub(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Fb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function Ob(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function kb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function Bb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function zb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function Hb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function Gb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function Bu(n){return n.version===0&&(n.compareFunction=Gx,n.needsUpdate=!0),n}function Vb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Bu(wy):s=Sy,t.setTexture2D(e||s,r)}function Wb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ay,r)}function Xb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Bu(Ey):s=by,t.setTextureCube(e||s,r)}function Yb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ty,r)}function qb(n){switch(n){case 5126:return Rb;case 35664:return Cb;case 35665:return Pb;case 35666:return Lb;case 35674:return Nb;case 35675:return Ib;case 35676:return Db;case 5124:case 35670:return Ub;case 35667:case 35671:return Fb;case 35668:case 35672:return Ob;case 35669:case 35673:return kb;case 5125:return Bb;case 36294:return zb;case 36295:return Hb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return Vb;case 35679:case 36299:case 36307:return Wb;case 35680:case 36300:case 36308:case 36293:return Xb;case 36289:case 36303:case 36311:case 36292:return Yb}}function $b(n,e){n.uniform1fv(this.addr,e)}function Kb(n,e){const t=Do(e,this.size,2);n.uniform2fv(this.addr,t)}function Zb(n,e){const t=Do(e,this.size,3);n.uniform3fv(this.addr,t)}function Jb(n,e){const t=Do(e,this.size,4);n.uniform4fv(this.addr,t)}function Qb(n,e){const t=Do(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function jb(n,e){const t=Do(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function e2(n,e){const t=Do(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function t2(n,e){n.uniform1iv(this.addr,e)}function n2(n,e){n.uniform2iv(this.addr,e)}function i2(n,e){n.uniform3iv(this.addr,e)}function r2(n,e){n.uniform4iv(this.addr,e)}function s2(n,e){n.uniform1uiv(this.addr,e)}function o2(n,e){n.uniform2uiv(this.addr,e)}function a2(n,e){n.uniform3uiv(this.addr,e)}function l2(n,e){n.uniform4uiv(this.addr,e)}function c2(n,e,t){const i=this.cache,r=e.length,s=ku(t,r);$t(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Bu(wy):o=Sy;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function u2(n,e,t){const i=this.cache,r=e.length,s=ku(t,r);$t(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Ay,s[o])}function f2(n,e,t){const i=this.cache,r=e.length,s=ku(t,r);$t(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Bu(Ey):o=by;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function h2(n,e,t){const i=this.cache,r=e.length,s=ku(t,r);$t(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ty,s[o])}function d2(n){switch(n){case 5126:return $b;case 35664:return Kb;case 35665:return Zb;case 35666:return Jb;case 35674:return Qb;case 35675:return jb;case 35676:return e2;case 5124:case 35670:return t2;case 35667:case 35671:return n2;case 35668:case 35672:return i2;case 35669:case 35673:return r2;case 5125:return s2;case 36294:return o2;case 36295:return a2;case 36296:return l2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return u2;case 35680:case 36300:case 36308:case 36293:return f2;case 36289:case 36303:case 36311:case 36292:return h2}}class p2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=qb(t.type)}}class m2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=d2(t.type)}}class g2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Xf=/(\w+)(\])?(\[|\.)?/g;function Fg(n,e){n.seq.push(e),n.map[e.id]=e}function v2(n,e,t){const i=n.name,r=i.length;for(Xf.lastIndex=0;;){const s=Xf.exec(i),o=Xf.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Fg(t,c===void 0?new p2(a,n,e):new m2(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new g2(a),Fg(t,h)),t=h}}}class Dc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);v2(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Og(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const _2=37297;let x2=0;function y2(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const kg=new Ke;function M2(n){at._getMatrix(kg,at.workingColorSpace,n);const e=`mat3( ${kg.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case uu:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Bg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+y2(n.getShaderSource(e),a)}else return s}function S2(n,e){const t=M2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const w2={[Wp]:"Linear",[Xp]:"Reinhard",[Yp]:"Cineon",[Uu]:"ACESFilmic",[$p]:"AgX",[Kp]:"Neutral",[qp]:"Custom"};function E2(n,e){const t=w2[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ic=new W;function T2(){at.getLuminanceCoefficients(ic);const n=ic.x.toFixed(4),e=ic.y.toFixed(4),t=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function b2(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function R2(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function fa(n){return n!==""}function zg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const C2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xd(n){return n.replace(C2,P2)}function P2(n,e){const t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xd(t)}const L2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gg(n){return n.replace(L2,N2)}function N2(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Vg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const I2={[Rc]:"SHADOWMAP_TYPE_PCF",[ca]:"SHADOWMAP_TYPE_VSM"};function D2(n){return I2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const U2={[Ka]:"ENVMAP_MODE_REFRACTION"};function F2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":U2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const O2={[Du]:"ENVMAP_BLENDING_MULTIPLY",[N1]:"ENVMAP_BLENDING_MIX",[I1]:"ENVMAP_BLENDING_ADD"};function k2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":O2[n.combine]||"ENVMAP_BLENDING_NONE"}function B2(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=D2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=F2(t),h=k2(t),f=A2(t),d=b2(s),m=r.createProgram();let y,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(fa).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(fa).join(`
`),g.length>0&&(g+=`
`)):(y=[Vg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),g=[Vg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ur?"#define TONE_MAPPING":"",t.toneMapping!==ur?tt.tonemapping_pars_fragment:"",t.toneMapping!==ur?E2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,S2("linearToOutputTexel",t.outputColorSpace),T2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fa).join(`
`)),o=Xd(o),o=zg(o,t),o=Hg(o,t),a=Xd(a),a=zg(a,t),a=Hg(a,t),o=Gg(o),a=Gg(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===V0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===V0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=p+y+o,M=p+g+a,_=Og(r,r.VERTEX_SHADER,v),E=Og(r,r.FRAGMENT_SHADER,M);r.attachShader(m,_),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function A(R){if(n.debug.checkShaderErrors){const O=r.getProgramInfoLog(m)||"",U=r.getShaderInfoLog(_)||"",k=r.getShaderInfoLog(E)||"",D=O.trim(),X=U.trim(),Y=k.trim();let I=!0,P=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,_,E);else{const C=Bg(r,_,"vertex"),L=Bg(r,E,"fragment");dt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+C+`
`+L)}else D!==""?qe("WebGLProgram: Program Info Log:",D):(X===""||Y==="")&&(P=!1);P&&(R.diagnostics={runnable:I,programLog:D,vertexShader:{log:X,prefix:y},fragmentShader:{log:Y,prefix:g}})}r.deleteShader(_),r.deleteShader(E),x=new Dc(r,m),w=R2(r,m)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(m,_2)),N},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=E,this}let z2=0;class H2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new G2(e),t.set(e,i)),i}}class G2{constructor(e){this.id=z2++,this.code=e,this.usedTimes=0}}function V2(n){return n===Ms||n===au||n===lu}function W2(n,e,t,i,r,s){const o=new $x,a=new H2,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,w,N,R,O,U){const k=R.fog,D=O.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,I=e.get(x.envMap||X,Y),P=f[x.type];let C=i.precision;x.precision!==null&&(C=i.getMaxPrecision(x.precision),C!==x.precision&&qe("WebGLProgram.getParameters:",x.precision,"not supported, using",C,"instead."));const L=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,H=L!==void 0?L.length:0;let se=0;D.morphAttributes.position!==void 0&&(se=1),D.morphAttributes.normal!==void 0&&(se=2),D.morphAttributes.color!==void 0&&(se=3);let pe,$,le,ve;if(P){const _e=Oi[P];pe=_e.vertexShader,$=_e.fragmentShader}else{pe=x.vertexShader,$=x.fragmentShader;const _e=a.getVertexShaderStage(x),et=a.getFragmentShaderStage(x);a.update(x,_e,et),le=_e.id,ve=et.id}const Ae=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Oe=O.isInstancedMesh===!0,ht=O.isBatchedMesh===!0,Ve=!!x.map,$e=!!x.matcap,We=!!I,oe=We&&I.isPMREMTexture===!0,ye=!!x.aoMap,Me=!!x.lightMap,me=!!x.bumpMap&&x.wireframe===!1,we=!!x.normalMap,Ye=!!x.displacementMap,Ie=!!x.emissiveMap,Ze=!!x.metalnessMap,Je=!!x.roughnessMap,nt=x.anisotropy>0,V=x.clearcoat>0,xt=x.diffuseRoughness>0,Xe=x.dispersion>0,lt=x.retroreflectivity>0,Ee=x.iridescence>0,je=x.sheen>0,Ne=x.transmission>0,He=nt&&!!x.anisotropyMap,T=V&&!!x.clearcoatMap,S=V&&!!x.clearcoatNormalMap,z=V&&!!x.clearcoatRoughnessMap,j=xt&&!!x.diffuseRoughnessMap,Q=Ee&&!!x.iridescenceMap,ce=Ee&&!!x.iridescenceThicknessMap,fe=je&&!!x.sheenColorMap,ie=je&&!!x.sheenRoughnessMap,re=!!x.specularMap,de=!!x.specularColorMap,F=!!x.specularIntensityMap,te=Ne&&!!x.transmissionMap,ne=Ne&&!!x.thicknessMap,Te=!!x.gradientMap,xe=!!x.alphaMap,B=x.alphaTest>0,J=!!x.alphaHash,ae=!!x.extensions;let q=ur;x.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(q=n.toneMapping);const he=oe?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Ue={shaderID:P,shaderType:x.type,shaderName:x.name,vertexShader:pe,fragmentShader:$,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:ve,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:C,batching:ht,batchingColor:ht&&O._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&O.instanceColor!==null,instancingMorph:Oe&&O.morphTexture!==null,outputColorSpace:Ae===null?n.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ve,matcap:$e,envMap:We,envMapMode:We&&I.mapping,envMapPMREM:oe,envMapMaxLod:oe?he.length-1:null,envMapSize:oe?he[0].width:null,aoMap:ye,lightMap:Me,bumpMap:me,normalMap:we,displacementMap:Ye,emissiveMap:Ie,normalMapObjectSpace:we&&x.normalMapType===F1,normalMapTangentSpace:we&&x.normalMapType===Mo,packedNormalMap:we&&x.normalMapType===Mo&&V2(x.normalMap.format),metalnessMap:Ze,roughnessMap:Je,anisotropy:nt,anisotropyMap:He,clearcoat:V,clearcoatMap:T,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:xt,diffuseRoughnessMap:j,dispersion:Xe,retroreflection:lt,iridescence:Ee,iridescenceMap:Q,iridescenceThicknessMap:ce,sheen:je,sheenColorMap:fe,sheenRoughnessMap:ie,specularMap:re,specularColorMap:de,specularIntensityMap:F,transmission:Ne,transmissionMap:te,thicknessMap:ne,gradientMap:Te,opaque:x.transparent===!1&&x.blending===Ta&&x.alphaToCoverage===!1,alphaMap:xe,alphaTest:B,alphaHash:J,combine:x.combine,mapUv:Ve&&d(x.map.channel),aoMapUv:ye&&d(x.aoMap.channel),lightMapUv:Me&&d(x.lightMap.channel),bumpMapUv:me&&d(x.bumpMap.channel),normalMapUv:we&&d(x.normalMap.channel),displacementMapUv:Ye&&d(x.displacementMap.channel),emissiveMapUv:Ie&&d(x.emissiveMap.channel),metalnessMapUv:Ze&&d(x.metalnessMap.channel),roughnessMapUv:Je&&d(x.roughnessMap.channel),anisotropyMapUv:He&&d(x.anisotropyMap.channel),clearcoatMapUv:T&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(x.sheenRoughnessMap.channel),specularMapUv:re&&d(x.specularMap.channel),specularColorMapUv:de&&d(x.specularColorMap.channel),specularIntensityMapUv:F&&d(x.specularIntensityMap.channel),transmissionMapUv:te&&d(x.transmissionMap.channel),thicknessMapUv:ne&&d(x.thicknessMap.channel),alphaMapUv:xe&&d(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(we||nt),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!D.attributes.uv&&(Ve||xe),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&we===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Se,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:se,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:U.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:q,decodeVideoTexture:Ve&&x.map.isVideoTexture===!0&&at.getTransfer(x.map.colorSpace)===mt,decodeVideoTextureEmissive:Ie&&x.emissiveMap.isVideoTexture===!0&&at.getTransfer(x.emissiveMap.colorSpace)===mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===li,flipSided:x.side===Bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ae&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&x.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function y(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const N in x.defines)w.push(N),w.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(g(w,x),p(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){const w=f[x.type];let N;if(w){const R=Oi[w];N=rl.clone(R.uniforms)}else N=x.uniforms;return N}function M(x,w){let N=u.get(w);return N!==void 0?++N.usedTimes:(N=new B2(n,w,x,r),c.push(N),u.set(w,N)),N}function _(x){if(--x.usedTimes===0){const w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function A(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:M,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:A}}function X2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Y2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Wg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,y,g,p){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:p},n[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=o(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=g,v.group=p),e++,v}function l(f,d,m,y,g,p,v){v.reversedDepth===!0&&(g=-g);const M=a(f,d,m,y,g,p);m.transmission>0?i.push(M):m.transparent===!0?r.push(M):t.push(M)}function c(f,d,m,y,g,p){const v=a(f,d,m,y,g,p);m.transmission>0?i.unshift(v):m.transparent===!0?r.unshift(v):t.unshift(v)}function u(f,d){t.length>1&&t.sort(f||Y2),i.length>1&&i.sort(d||Wg),r.length>1&&r.sort(d||Wg)}function h(){for(let f=e,d=n.length;f<d;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function q2(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Xg,n.set(i,[o])):r>=s.length?(o=new Xg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function $2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Ge};break;case"SpotLight":t={position:new W,direction:new W,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function K2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Z2=0;function J2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Q2(n){const e=new $2,t=K2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new W);const r=new W,s=new vt,o=new vt;function a(c){let u=0,h=0,f=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let d=0,m=0,y=0,g=0,p=0,v=0,M=0,_=0,E=0,A=0,x=0,w=0,N=0,R=0;c.sort(J2);for(let U=0,k=c.length;U<k;U++){const D=c[U],X=D.color,Y=D.intensity,I=D.distance;let P=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ms?P=D.shadow.map.texture:P=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=X.r*Y,h+=X.g*Y,f+=X.b*Y;else if(D.isLightProbe){for(let C=0;C<9;C++)i.probe[C].addScaledVector(D.sh.coefficients[C],Y);R++}else if(D.isSunLight){const C=e.get(D);if(C.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const L=D.shadow,H=t.get(D);H.shadowIntensity=L.intensity,H.shadowBias=L.bias,H.shadowNormalBias=L.normalBias,H.shadowRadius=L.radius,H.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),i.sunShadow[m]=H,i.sunShadowMap[m]=P;const se=L.getViewportCount();for(let pe=0;pe<se;pe++)i.sunShadowMatrix[y+pe]=L.getMatrix(pe),i.sunShadowCascade[y+pe]=L._cascadeData[pe];y+=se,m++}i.sun[d]=C,d++}else if(D.isDirectionalLight){const C=e.get(D);if(C.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const L=D.shadow,H=t.get(D);H.shadowIntensity=L.intensity,H.shadowBias=L.bias,H.shadowNormalBias=L.normalBias,H.shadowRadius=L.radius,H.shadowMapSize=L.mapSize,i.directionalShadow[g]=H,i.directionalShadowMap[g]=P,i.directionalShadowMatrix[g]=D.shadow.matrix,E++}i.directional[g]=C,g++}else if(D.isSpotLight){const C=e.get(D);C.position.setFromMatrixPosition(D.matrixWorld),C.color.copy(X).multiplyScalar(Y),C.distance=I,C.coneCos=Math.cos(D.angle),C.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),C.decay=D.decay,i.spot[v]=C;const L=D.shadow;if(D.map&&(i.spotLightMap[w]=D.map,w++,L.updateMatrices(D),D.castShadow&&N++),i.spotLightMatrix[v]=L.matrix,D.castShadow){const H=t.get(D);H.shadowIntensity=L.intensity,H.shadowBias=L.bias,H.shadowNormalBias=L.normalBias,H.shadowRadius=L.radius,H.shadowMapSize=L.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=P,x++}v++}else if(D.isRectAreaLight){const C=e.get(D);C.color.copy(X).multiplyScalar(Y),C.halfWidth.set(D.width*.5,0,0),C.halfHeight.set(0,D.height*.5,0),i.rectArea[M]=C,M++}else if(D.isPointLight){const C=e.get(D);if(C.color.copy(D.color).multiplyScalar(D.intensity),C.distance=D.distance,C.decay=D.decay,D.castShadow){const L=D.shadow,H=t.get(D);H.shadowIntensity=L.intensity,H.shadowBias=L.bias,H.shadowNormalBias=L.normalBias,H.shadowRadius=L.radius,H.shadowMapSize=L.mapSize,H.shadowCameraNear=L.camera.near,H.shadowCameraFar=L.camera.far,i.pointShadow[p]=H,i.pointShadowMap[p]=P,i.pointShadowMatrix[p]=D.shadow.matrix,A++}i.point[p]=C,p++}else if(D.isHemisphereLight){const C=e.get(D);C.skyColor.copy(D.color).multiplyScalar(Y),C.groundColor.copy(D.groundColor).multiplyScalar(Y),i.hemi[_]=C,_++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const O=i.hash;(O.sunLength!==d||O.directionalLength!==g||O.pointLength!==p||O.spotLength!==v||O.rectAreaLength!==M||O.hemiLength!==_||O.numSunShadows!==m||O.numDirectionalShadows!==E||O.numPointShadows!==A||O.numSpotShadows!==x||O.numSpotMaps!==w||O.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=g,i.spot.length=v,i.rectArea.length=M,i.point.length=p,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-N,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=R,O.sunLength=d,O.directionalLength=g,O.pointLength=p,O.spotLength=v,O.rectAreaLength=M,O.hemiLength=_,O.numSunShadows=m,O.numDirectionalShadows=E,O.numPointShadows=A,O.numSpotShadows=x,O.numSpotMaps=w,O.numLightProbes=R,i.version=Z2++)}function l(c,u){let h=0,f=0,d=0,m=0,y=0,g=0;const p=u.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){const _=c[v];if(_.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),h++}else if(_.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),f++}else if(_.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),m++}else if(_.isRectAreaLight){const E=i.rectArea[y];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),o.identity(),s.copy(_.matrixWorld),s.premultiply(p),o.extractRotation(s),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){const E=i.point[d];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){const E=i.hemi[g];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:i}}function Yg(n){const e=new Q2(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function j2(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Yg(n),e.set(r,[a])):s>=o.length?(a=new Yg(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const eR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,nR=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],iR=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],qg=new vt,jo=new W,Yf=new W;function rR(n,e,t){let i=new el;const r=new ue,s=new ue,o=new Pt,a=new vE,l=new _E,c={},u=t.maxTextureSize,h={[ys]:Bn,[Bn]:ys,[li]:li},f=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:eR,fragmentShader:tR}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Zt;m.setAttribute("position",new Vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ot(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rc;let p=this.type;this.render=function(A,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Px&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rc);const N=n.getRenderTarget(),R=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),U=n.state;U.setBlending(ps),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const k=p!==this.type;k&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(X=>X.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,X=A.length;D<X;D++){const Y=A[D],I=Y.shadow;if(I===void 0){qe("WebGLShadowMap:",Y,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const P=I.getFrameExtents();r.multiply(P),s.copy(I.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/P.x),r.x=s.x*P.x,I.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/P.y),r.y=s.y*P.y,I.mapSize.y=s.y));const C=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=C,I.map===null||k===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===ca){if(Y.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Cn(r.x,r.y,{format:Ms,type:Rn,minFilter:Un,magFilter:Un,generateMipmaps:!1}),I.map.texture.name=Y.name+".shadowMap",I.map.depthTexture=new So(r.x,r.y,Ai),I.map.depthTexture.name=Y.name+".shadowMapDepth",I.map.depthTexture.format=$r,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=on,I.map.depthTexture.magFilter=on}else Y.isPointLight?(I.map=new pm(r.x),I.map.depthTexture=new ny(r.x,Xi)):(I.map=new Cn(r.x,r.y),I.map.depthTexture=new So(r.x,r.y,Xi)),I.map.depthTexture.name=Y.name+".shadowMap",I.map.depthTexture.format=$r,this.type===Rc?(I.map.depthTexture.compareFunction=C?Hx:zx,I.map.depthTexture.minFilter=Un,I.map.depthTexture.magFilter=Un):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=on,I.map.depthTexture.magFilter=on);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==r.x||I.map.height!==r.y)&&I.map.setSize(r.x,r.y);const L=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();Y.isPointLight!==!0&&I.updateMatrices(Y,w);const H=I.camera.layers.mask&4294967294?I.camera.layers:w.layers;for(let se=0;se<L;se++){const pe=I.getCamera(se);if(Y.isPointLight){const $=I.camera,le=I.matrix,ve=Y.distance||$.far;ve!==$.far&&($.far=ve,$.updateProjectionMatrix()),jo.setFromMatrixPosition(Y.matrixWorld),$.position.copy(jo),Yf.copy($.position),Yf.add(nR[se]),$.up.copy(iR[se]),$.lookAt(Yf),$.updateMatrixWorld(),le.makeTranslation(-jo.x,-jo.y,-jo.z),qg.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),I._frustum.setFromProjectionMatrix(qg,$.coordinateSystem,$.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,se),n.clear();else{se===0&&(n.setRenderTarget(I.map),n.clear());const $=I.getViewport(se);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),U.viewport(o)}i=I.getFrustum(se),_(x,w,pe,Y,H,this.type)}I.isPointLightShadow!==!0&&this.type===ca&&v(I,w),I.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(N,R,O)};function v(A,x){const w=e.update(y);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new Cn(r.x,r.y,{format:Ms,type:Rn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(x,null,w,f,y,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(x,null,w,d,y,null)}function M(A,x,w,N){let R=null;const O=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(O!==void 0)R=O;else if(R=w.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const U=R.uuid,k=x.uuid;let D=c[U];D===void 0&&(D={},c[U]=D);let X=D[k];X===void 0&&(X=R.clone(),D[k]=X,x.addEventListener("dispose",E)),R=X}if(R.visible=x.visible,R.wireframe=x.wireframe,N===ca?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:h[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const U=n.properties.get(R);U.light=w}return R}function _(A,x,w,N,R,O){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&O===ca)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);const D=e.update(A),X=A.material;if(Array.isArray(X)){const Y=D.groups;for(let I=0,P=Y.length;I<P;I++){const C=Y[I],L=X[C.materialIndex];if(L&&L.visible){const H=M(A,L,N,O);A.onBeforeShadow(n,A,x,w,D,H,C),n.renderBufferDirect(w,null,D,H,A,C),A.onAfterShadow(n,A,x,w,D,H,C)}}}else if(X.visible){const Y=M(A,X,N,O);A.onBeforeShadow(n,A,x,w,D,Y,null),n.renderBufferDirect(w,null,D,Y,A,null),A.onAfterShadow(n,A,x,w,D,Y,null)}}const k=A.children;for(let D=0,X=k.length;D<X;D++)_(k[D],x,w,N,R,O)}function E(A){A.target.removeEventListener("dispose",E);for(const w in c){const N=c[w],R=A.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function sR(n,e){function t(){let F=!1;const te=new Pt;let ne=null;const Te=new Pt(0,0,0,0);return{setMask:function(xe){ne!==xe&&!F&&(n.colorMask(xe,xe,xe,xe),ne=xe)},setLocked:function(xe){F=xe},setClear:function(xe,B,J,ae,q){q===!0&&(xe*=ae,B*=ae,J*=ae),te.set(xe,B,J,ae),Te.equals(te)===!1&&(n.clearColor(xe,B,J,ae),Te.copy(te))},reset:function(){F=!1,ne=null,Te.set(-1,0,0,0)}}}function i(){let F=!1,te=!1,ne=null,Te=null,xe=null;return{setReversed:function(B){if(te!==B){const J=e.get("EXT_clip_control");B?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),te=B;const ae=xe;xe=null,this.setClear(ae)}},getReversed:function(){return te},setTest:function(B){B?Se(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(B){ne!==B&&!F&&(n.depthMask(B),ne=B)},setFunc:function(B){if(te&&(B=q1[B]),Te!==B){switch(B){case nd:n.depthFunc(n.NEVER);break;case id:n.depthFunc(n.ALWAYS);break;case rd:n.depthFunc(n.LESS);break;case $a:n.depthFunc(n.LEQUAL);break;case sd:n.depthFunc(n.EQUAL);break;case od:n.depthFunc(n.GEQUAL);break;case ad:n.depthFunc(n.GREATER);break;case ld:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=B}},setLocked:function(B){F=B},setClear:function(B){xe!==B&&(xe=B,te&&(B=1-B),n.clearDepth(B))},reset:function(){F=!1,ne=null,Te=null,xe=null,te=!1}}}function r(){let F=!1,te=null,ne=null,Te=null,xe=null,B=null,J=null,ae=null,q=null;return{setTest:function(he){F||(he?Se(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(he){te!==he&&!F&&(n.stencilMask(he),te=he)},setFunc:function(he,Ue,_e){(ne!==he||Te!==Ue||xe!==_e)&&(n.stencilFunc(he,Ue,_e),ne=he,Te=Ue,xe=_e)},setOp:function(he,Ue,_e){(B!==he||J!==Ue||ae!==_e)&&(n.stencilOp(he,Ue,_e),B=he,J=Ue,ae=_e)},setLocked:function(he){F=he},setClear:function(he){q!==he&&(n.clearStencil(he),q=he)},reset:function(){F=!1,te=null,ne=null,Te=null,xe=null,B=null,J=null,ae=null,q=null}}}const s=new t,o=new i,a=new r;let l={};const c=new WeakMap;let u={},h={},f={},d=new WeakMap,m=[],y=null,g=!1,p=null,v=null,M=null,_=null,E=null,A=null,x=null,w=new Ge(0,0,0),N=0,R=!1,O=null,U=null,k=null,D=null,X=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,P=0;const C=n.getParameter(n.VERSION);C.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(C)[1]),I=P>=1):C.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),I=P>=2);let L=null,H={};const se=n.getParameter(n.SCISSOR_BOX),pe=n.getParameter(n.VIEWPORT),$=new Pt().fromArray(se),le=new Pt().fromArray(pe);function ve(F,te,ne,Te){const xe=new Uint8Array(4),B=n.createTexture();n.bindTexture(F,B),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let J=0;J<ne;J++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(te+J,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return B}const Ae={};Ae[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),Ae[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ae[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Se(n.DEPTH_TEST),o.setFunc($a),me(!1),we(B0),Se(n.CULL_FACE),ye(ps);function Se(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function Oe(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function ht(F,te){return f[F]!==te?(n.bindFramebuffer(F,te),f[F]=te,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=te),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Ve(F,te){let ne=m,Te=!1;if(F){ne=d.get(te),ne===void 0&&(ne=[],d.set(te,ne));const xe=F.textures;if(ne.length!==xe.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let B=0,J=xe.length;B<J;B++)ne[B]=n.COLOR_ATTACHMENT0+B;ne.length=xe.length,Te=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,Te=!0);Te&&n.drawBuffers(ne)}function $e(F){return y!==F?(n.useProgram(F),y=F,!0):!1}const We={[Gs]:n.FUNC_ADD,[m1]:n.FUNC_SUBTRACT,[g1]:n.FUNC_REVERSE_SUBTRACT};We[v1]=n.MIN,We[_1]=n.MAX;const oe={[x1]:n.ZERO,[y1]:n.ONE,[M1]:n.SRC_COLOR,[Lx]:n.SRC_ALPHA,[b1]:n.SRC_ALPHA_SATURATE,[T1]:n.DST_COLOR,[w1]:n.DST_ALPHA,[S1]:n.ONE_MINUS_SRC_COLOR,[Nx]:n.ONE_MINUS_SRC_ALPHA,[A1]:n.ONE_MINUS_DST_COLOR,[E1]:n.ONE_MINUS_DST_ALPHA,[R1]:n.CONSTANT_COLOR,[C1]:n.ONE_MINUS_CONSTANT_COLOR,[P1]:n.CONSTANT_ALPHA,[L1]:n.ONE_MINUS_CONSTANT_ALPHA};function ye(F,te,ne,Te,xe,B,J,ae,q,he){if(F===ps){g===!0&&(Oe(n.BLEND),g=!1);return}if(g===!1&&(Se(n.BLEND),g=!0),F!==p1){if(F!==p||he!==R){if((v!==Gs||E!==Gs)&&(n.blendEquation(n.FUNC_ADD),v=Gs,E=Gs),he)switch(F){case Ta:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _o:n.blendFunc(n.ONE,n.ONE);break;case z0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case H0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:dt("WebGLState: Invalid blending: ",F);break}else switch(F){case Ta:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _o:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case z0:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case H0:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",F);break}M=null,_=null,A=null,x=null,w.set(0,0,0),N=0,p=F,R=he}return}xe=xe||te,B=B||ne,J=J||Te,(te!==v||xe!==E)&&(n.blendEquationSeparate(We[te],We[xe]),v=te,E=xe),(ne!==M||Te!==_||B!==A||J!==x)&&(n.blendFuncSeparate(oe[ne],oe[Te],oe[B],oe[J]),M=ne,_=Te,A=B,x=J),(ae.equals(w)===!1||q!==N)&&(n.blendColor(ae.r,ae.g,ae.b,q),w.copy(ae),N=q),p=F,R=!1}function Me(F,te){F.side===li?Oe(n.CULL_FACE):Se(n.CULL_FACE);let ne=F.side===Bn;te&&(ne=!ne),me(ne),F.blending===Ta&&F.transparent===!1?ye(ps):ye(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const Te=F.stencilWrite;a.setTest(Te),Te&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ie(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Se(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function me(F){O!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),O=F)}function we(F){F!==h1?(Se(n.CULL_FACE),F!==U&&(F===B0?n.cullFace(n.BACK):F===d1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),U=F}function Ye(F){F!==k&&(I&&n.lineWidth(F),k=F)}function Ie(F,te,ne){F?(Se(n.POLYGON_OFFSET_FILL),(D!==te||X!==ne)&&(D=te,X=ne,o.getReversed()&&(te=-te,ne=-ne),n.polygonOffset(te,ne))):Oe(n.POLYGON_OFFSET_FILL)}function Ze(F){F?Se(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function Je(F){F===void 0&&(F=n.TEXTURE0+Y-1),L!==F&&(n.activeTexture(F),L=F)}function nt(F,te,ne){ne===void 0&&(L===null?ne=n.TEXTURE0+Y-1:ne=L);let Te=H[ne];Te===void 0&&(Te={type:void 0,texture:void 0},H[ne]=Te),(Te.type!==F||Te.texture!==te)&&(L!==ne&&(n.activeTexture(ne),L=ne),n.bindTexture(F,te||Ae[F]),Te.type=F,Te.texture=te)}function V(){const F=H[L];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function xt(){try{n.compressedTexImage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function Xe(){try{n.compressedTexImage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function lt(){try{n.texSubImage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function Ee(){try{n.texSubImage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function je(){try{n.compressedTexSubImage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function He(){try{n.texStorage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function T(){try{n.texStorage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function S(){try{n.texImage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function z(){try{n.texImage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function j(F){return h[F]!==void 0?h[F]:n.getParameter(F)}function Q(F,te){h[F]!==te&&(n.pixelStorei(F,te),h[F]=te)}function ce(F){$.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),$.copy(F))}function fe(F){le.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),le.copy(F))}function ie(F,te){let ne=c.get(te);ne===void 0&&(ne=new WeakMap,c.set(te,ne));let Te=ne.get(F);Te===void 0&&(Te=n.getUniformBlockIndex(te,F.name),n.uniformBlockBinding(te,Te,Te),ne.set(F,Te))}function re(F,te,ne){const xe=c.get(te).get(F);l[xe]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,ne),l[xe]=ne)}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},L=null,H={},f={},l={},d=new WeakMap,m=[],y=null,g=!1,p=null,v=null,M=null,_=null,E=null,A=null,x=null,w=new Ge(0,0,0),N=0,R=!1,O=null,U=null,k=null,D=null,X=null,$.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Se,disable:Oe,bindFramebuffer:ht,drawBuffers:Ve,useProgram:$e,setBlending:ye,setMaterial:Me,setFlipSided:me,setCullFace:we,setLineWidth:Ye,setPolygonOffset:Ie,setScissorTest:Ze,activeTexture:Je,bindTexture:nt,unbindTexture:V,compressedTexImage2D:xt,compressedTexImage3D:Xe,texImage2D:S,texImage3D:z,pixelStorei:Q,getParameter:j,updateUBOMapping:ie,uniformBlockBinding:re,texStorage2D:He,texStorage3D:T,texSubImage2D:lt,texSubImage3D:Ee,compressedTexSubImage2D:je,compressedTexSubImage3D:Ne,scissor:ce,viewport:fe,reset:de}}function oR(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,u=new WeakMap,h=new Set;let f;const d=new WeakMap,m=new Set,y=new FinalizationRegistry(T=>m.delete(T));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,S){return g?new OffscreenCanvas(T,S):fu("canvas")}function v(T,S,z){let j=1;const Q=He(T);if((Q.width>z||Q.height>z)&&(j=z/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const ce=Math.floor(j*Q.width),fe=Math.floor(j*Q.height);f===void 0&&(f=p(ce,fe));const ie=S?p(ce,fe):f;return ie.width=ce,ie.height=fe,ie.getContext("2d").drawImage(T,0,0,ce,fe),qe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ce+"x"+fe+")."),ie}else return"data"in T&&qe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function M(T){return T.generateMipmaps}function _(T){n.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(T,S,z,j,Q,ce=!1){if(T!==null){if(n[T]!==void 0)return n[T];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let fe;j&&(fe=e.get("EXT_texture_norm16"),fe||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=S;if(S===n.RED&&(z===n.FLOAT&&(ie=n.R32F),z===n.HALF_FLOAT&&(ie=n.R16F),z===n.UNSIGNED_BYTE&&(ie=n.R8),z===n.UNSIGNED_SHORT&&fe&&(ie=fe.R16_EXT),z===n.SHORT&&fe&&(ie=fe.R16_SNORM_EXT)),S===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(ie=n.R8UI),z===n.UNSIGNED_SHORT&&(ie=n.R16UI),z===n.UNSIGNED_INT&&(ie=n.R32UI),z===n.BYTE&&(ie=n.R8I),z===n.SHORT&&(ie=n.R16I),z===n.INT&&(ie=n.R32I)),S===n.RG&&(z===n.FLOAT&&(ie=n.RG32F),z===n.HALF_FLOAT&&(ie=n.RG16F),z===n.UNSIGNED_BYTE&&(ie=n.RG8),z===n.UNSIGNED_SHORT&&fe&&(ie=fe.RG16_EXT),z===n.SHORT&&fe&&(ie=fe.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(ie=n.RG8UI),z===n.UNSIGNED_SHORT&&(ie=n.RG16UI),z===n.UNSIGNED_INT&&(ie=n.RG32UI),z===n.BYTE&&(ie=n.RG8I),z===n.SHORT&&(ie=n.RG16I),z===n.INT&&(ie=n.RG32I)),S===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),z===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),z===n.UNSIGNED_INT&&(ie=n.RGB32UI),z===n.BYTE&&(ie=n.RGB8I),z===n.SHORT&&(ie=n.RGB16I),z===n.INT&&(ie=n.RGB32I)),S===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),z===n.UNSIGNED_INT&&(ie=n.RGBA32UI),z===n.BYTE&&(ie=n.RGBA8I),z===n.SHORT&&(ie=n.RGBA16I),z===n.INT&&(ie=n.RGBA32I)),S===n.RGB&&(z===n.UNSIGNED_SHORT&&fe&&(ie=fe.RGB16_EXT),z===n.SHORT&&fe&&(ie=fe.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),S===n.RGBA){const re=ce?uu:at.getTransfer(Q);z===n.FLOAT&&(ie=n.RGBA32F),z===n.HALF_FLOAT&&(ie=n.RGBA16F),z===n.UNSIGNED_BYTE&&(ie=re===mt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&fe&&(ie=fe.RGBA16_EXT),z===n.SHORT&&fe&&(ie=fe.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(T,S){let z;return T?S===null||S===Xi||S===yo?z=n.DEPTH24_STENCIL8:S===Ai?z=n.DEPTH32F_STENCIL8:S===Ja&&(z=n.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Xi||S===yo?z=n.DEPTH_COMPONENT24:S===Ai?z=n.DEPTH_COMPONENT32F:S===Ja&&(z=n.DEPTH_COMPONENT16),z}function w(T,S){return M(T)===!0||T.isFramebufferTexture&&T.minFilter!==on&&T.minFilter!==Un?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function N(T){const S=new WeakRef(T);i.get(T).__ref=S,m.add(S),y.register(T,S,S)}function R(T){const S=i.get(T).__ref;S!==void 0&&(m.delete(S),y.unregister(S))}function O(T){k(T.target)}function U(T){D(T.target)}function k(T){T.removeEventListener("dispose",O),R(T),Y(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&h.delete(T)}function D(T){T.removeEventListener("dispose",U),R(T),P(T)}function X(){for(const T of m){const S=T.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):k(S))}m.clear(),h.clear()}function Y(T){const S=i.get(T);if(S.__webglInit===void 0)return;const z=T.source,j=d.get(z);if(j){const Q=j[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&I(T),Object.keys(j).length===0&&d.delete(z)}i.remove(T)}function I(T){const S=i.get(T);n.deleteTexture(S.__webglTexture);const z=T.source,j=d.get(z);delete j[S.__cacheKey],o.memory.textures--}function P(T){const S=i.get(T);S.__depthDisposeCallback&&S.__depthDisposeCallback();const z=T.depthTexture;if(z&&z.renderTarget===T&&k(z),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let ce=0;ce<S.__webglFramebuffer[Q].length;ce++)n.deleteFramebuffer(S.__webglFramebuffer[Q][ce]);else n.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[Q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const j=T.textures;for(let Q=0,ce=j.length;Q<ce;Q++){const fe=i.get(j[Q]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),o.memory.textures--),i.remove(j[Q])}i.remove(T)}let C=0;function L(){C=0}function H(){return C}function se(T){C=T}function pe(){const T=C;return T>=r.maxTextures&&qe("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),C+=1,T}function $(T){const S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.mipmapsAutoUpdate),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function le(T,S){const z=i.get(T);if(T.isVideoTexture&&je(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){const j=T.image;if(j===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(z,T,S);return}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+S)}function ve(T,S){const z=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){Me(z,T,S);return}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+S)}function Ae(T,S){const z=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){Me(z,T,S);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+S)}function Se(T,S){const z=i.get(T);if(T.version>0&&z.__version!==T.version){me(z,T,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+S)}const Oe={[Za]:n.REPEAT,[ui]:n.CLAMP_TO_EDGE,[cd]:n.MIRRORED_REPEAT},ht={[on]:n.NEAREST,[D1]:n.NEAREST_MIPMAP_NEAREST,[Ll]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[xf]:n.LINEAR_MIPMAP_NEAREST,[Dr]:n.LINEAR_MIPMAP_LINEAR},Ve={[k1]:n.NEVER,[Gx]:n.ALWAYS,[B1]:n.LESS,[zx]:n.LEQUAL,[z1]:n.EQUAL,[Hx]:n.GEQUAL,[H1]:n.GREATER,[G1]:n.NOTEQUAL};function $e(T,S){if(S.type===Ai&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Un||S.magFilter===xf||S.magFilter===Ll||S.magFilter===Dr||S.minFilter===Un||S.minFilter===xf||S.minFilter===Ll||S.minFilter===Dr)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,Oe[S.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Oe[S.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Oe[S.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,ht[S.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,ht[S.minFilter]),S.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Ve[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===on||S.minFilter!==Ll&&S.minFilter!==Dr||S.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function We(T,S){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",O),N(S));const j=S.source;let Q=d.get(j);Q===void 0&&(Q={},d.set(j,Q));const ce=$(S);if(ce!==T.__cacheKey){Q[ce]===void 0&&(Q[ce]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Q[ce].usedTimes++;const fe=Q[T.__cacheKey];fe!==void 0&&(Q[T.__cacheKey].usedTimes--,fe.usedTimes===0&&I(S)),T.__cacheKey=ce,T.__webglTexture=Q[ce].texture}return z}function oe(T,S,z){return Math.floor(Math.floor(T/z)/S)}function ye(T,S,z,j){const ce=T.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,z,j,S.data);else{ce.sort((F,te)=>F.start-te.start);let fe=0;for(let F=1;F<ce.length;F++){const te=ce[fe],ne=ce[F],Te=te.start+te.count,xe=oe(ne.start,S.width,4),B=oe(te.start,S.width,4);ne.start<=Te+1&&xe===B&&oe(ne.start+ne.count-1,S.width,4)===xe?te.count=Math.max(te.count,ne.start+ne.count-te.start):(++fe,ce[fe]=ne)}ce.length=fe+1;const ie=t.getParameter(n.UNPACK_ROW_LENGTH),re=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let F=0,te=ce.length;F<te;F++){const ne=ce[F],Te=Math.floor(ne.start/4),xe=Math.ceil(ne.count/4),B=Te%S.width,J=Math.floor(Te/S.width),ae=xe,q=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,B),t.pixelStorei(n.UNPACK_SKIP_ROWS,J),t.texSubImage2D(n.TEXTURE_2D,0,B,J,ae,q,z,j,S.data)}T.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,re),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function Me(T,S,z){let j=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=n.TEXTURE_3D);const Q=We(T,S),ce=S.source;t.bindTexture(j,T.__webglTexture,n.TEXTURE0+z);const fe=i.get(ce);if(ce.version!==fe.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const q=at.getPrimaries(at.workingColorSpace),he=S.colorSpace===Lr?null:at.getPrimaries(S.colorSpace),Ue=S.colorSpace===Lr||q===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let re=v(S.image,!1,r.maxTextureSize);re=Ne(S,re);const de=s.convert(S.format,S.colorSpace),F=s.convert(S.type);let te=A(S.internalFormat,de,F,S.normalized,S.colorSpace,S.isVideoTexture);$e(j,S);let ne;const Te=S.mipmaps,xe=S.isVideoTexture!==!0,B=fe.__version===void 0||Q===!0,J=ce.dataReady,ae=w(S,re);if(S.isDepthTexture)te=x(S.format===Ur,S.type),B&&(xe?t.texStorage2D(n.TEXTURE_2D,1,te,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,te,re.width,re.height,0,de,F,null));else if(S.isDataTexture)if(Te.length>0){xe&&B&&t.texStorage2D(n.TEXTURE_2D,ae,te,Te[0].width,Te[0].height);for(let q=0,he=Te.length;q<he;q++)ne=Te[q],xe?J&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ne.width,ne.height,de,F,ne.data):t.texImage2D(n.TEXTURE_2D,q,te,ne.width,ne.height,0,de,F,ne.data);S.generateMipmaps=!1}else xe?(B&&t.texStorage2D(n.TEXTURE_2D,ae,te,re.width,re.height),J&&ye(S,re,de,F)):t.texImage2D(n.TEXTURE_2D,0,te,re.width,re.height,0,de,F,re.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){xe&&B&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,te,Te[0].width,Te[0].height,re.depth);for(let q=0,he=Te.length;q<he;q++)if(ne=Te[q],S.format!==zi)if(de!==null)if(xe){if(J)if(S.layerUpdates.size>0){const Ue=Ag(ne.width,ne.height,S.format,S.type);for(const _e of S.layerUpdates){const et=ne.data.subarray(_e*Ue/ne.data.BYTES_PER_ELEMENT,(_e+1)*Ue/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,_e,ne.width,ne.height,1,de,et)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ne.width,ne.height,re.depth,de,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,te,ne.width,ne.height,re.depth,0,ne.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?J&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ne.width,ne.height,re.depth,de,F,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,te,ne.width,ne.height,re.depth,0,de,F,ne.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{xe&&B&&t.texStorage2D(n.TEXTURE_2D,ae,te,Te[0].width,Te[0].height);for(let q=0,he=Te.length;q<he;q++)ne=Te[q],S.format!==zi?de!==null?xe?J&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,ne.width,ne.height,de,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,q,te,ne.width,ne.height,0,ne.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?J&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ne.width,ne.height,de,F,ne.data):t.texImage2D(n.TEXTURE_2D,q,te,ne.width,ne.height,0,de,F,ne.data)}else if(S.isDataArrayTexture)if(xe){if(B&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,te,re.width,re.height,re.depth),J)if(S.layerUpdates.size>0){const q=Ag(re.width,re.height,S.format,S.type);for(const he of S.layerUpdates){const Ue=re.data.subarray(he*q/re.data.BYTES_PER_ELEMENT,(he+1)*q/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,re.width,re.height,1,de,F,Ue)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,de,F,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,re.width,re.height,re.depth,0,de,F,re.data);else if(S.isData3DTexture)xe?(B&&t.texStorage3D(n.TEXTURE_3D,ae,te,re.width,re.height,re.depth),J&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,de,F,re.data)):t.texImage3D(n.TEXTURE_3D,0,te,re.width,re.height,re.depth,0,de,F,re.data);else if(S.isFramebufferTexture){if(B)if(xe)t.texStorage2D(n.TEXTURE_2D,ae,te,re.width,re.height);else{let q=re.width,he=re.height;for(let Ue=0;Ue<ae;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,te,q,he,0,de,F,null),q>>=1,he>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){const q=n.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),re.parentNode!==q){q.appendChild(re),h.add(S),q.onpaint=he=>{const Ue=he.changedElements;for(const _e of h)Ue.includes(_e.image)&&(_e.needsUpdate=!0)},q.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,re);else{const Ue=n.RGBA,_e=n.RGBA,et=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ue,_e,et,re)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Te.length>0){if(xe&&B){const q=He(Te[0]);t.texStorage2D(n.TEXTURE_2D,ae,te,q.width,q.height)}for(let q=0,he=Te.length;q<he;q++)ne=Te[q],xe?J&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,de,F,ne):t.texImage2D(n.TEXTURE_2D,q,te,de,F,ne);S.generateMipmaps=!1}else if(xe){if(B){const q=He(re);t.texStorage2D(n.TEXTURE_2D,ae,te,q.width,q.height)}J&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,F,re)}else t.texImage2D(n.TEXTURE_2D,0,te,de,F,re);M(S)&&S.mipmapsAutoUpdate===!0&&_(j),fe.__version=ce.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function me(T,S,z){if(S.image.length!==6)return;const j=We(T,S),Q=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+z);const ce=i.get(Q);if(Q.version!==ce.__version||j===!0){t.activeTexture(n.TEXTURE0+z);const fe=at.getPrimaries(at.workingColorSpace),ie=S.colorSpace===Lr?null:at.getPrimaries(S.colorSpace),re=S.colorSpace===Lr||fe===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const de=S.isCompressedTexture||S.image[0].isCompressedTexture,F=S.image[0]&&S.image[0].isDataTexture,te=[];for(let _e=0;_e<6;_e++)!de&&!F?te[_e]=v(S.image[_e],!0,r.maxCubemapSize):te[_e]=F?S.image[_e].image:S.image[_e],te[_e]=Ne(S,te[_e]);const ne=te[0],Te=s.convert(S.format,S.colorSpace),xe=s.convert(S.type);let B=A(S.internalFormat,Te,xe,S.normalized,S.colorSpace);const J=S.isVideoTexture!==!0,ae=ce.__version===void 0||j===!0,q=Q.dataReady;let he=w(S,ne);$e(n.TEXTURE_CUBE_MAP,S);let Ue;if(S.isDepthTexture){if(B=x(S.format===Ur,S.type),ae)if(J)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,B,ne.width,ne.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,B,ne.width,ne.height,0,Te,xe,null)}else if(de){J&&ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,he,B,ne.width,ne.height);for(let _e=0;_e<6;_e++){Ue=te[_e].mipmaps;for(let et=0;et<Ue.length;et++){const yt=Ue[et];S.format!==zi?Te!==null?J?q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et,0,0,yt.width,yt.height,Te,yt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et,B,yt.width,yt.height,0,yt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et,0,0,yt.width,yt.height,Te,xe,yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et,B,yt.width,yt.height,0,Te,xe,yt.data)}}}else{if(Ue=S.mipmaps,J&&ae){Ue.length>0&&he++;const _e=He(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,he,B,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(F){J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,te[_e].width,te[_e].height,Te,xe,te[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,B,te[_e].width,te[_e].height,0,Te,xe,te[_e].data);for(let et=0;et<Ue.length;et++){const Tt=Ue[et].image[_e].image;J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et+1,0,0,Tt.width,Tt.height,Te,xe,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et+1,B,Tt.width,Tt.height,0,Te,xe,Tt.data)}}else{J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Te,xe,te[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,B,Te,xe,te[_e]);for(let et=0;et<Ue.length;et++){const yt=Ue[et];J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et+1,0,0,Te,xe,yt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et+1,B,Te,xe,yt.image[_e])}}}M(S)&&S.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),ce.__version=Q.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function we(T,S,z,j,Q,ce){const fe=s.convert(z.format,z.colorSpace),ie=s.convert(z.type),re=A(z.internalFormat,fe,ie,z.normalized,z.colorSpace),de=i.get(S),F=i.get(z);if(F.__renderTarget=S,!de.__hasExternalTextures){const te=Math.max(1,S.width>>ce),ne=Math.max(1,S.height>>ce);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,ce,re,te,ne,S.depth,0,fe,ie,null):t.texImage2D(Q,ce,re,te,ne,0,fe,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Ee(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,Q,F.__webglTexture,0,lt(S)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,Q,F.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(T,S,z){if(n.bindRenderbuffer(n.RENDERBUFFER,T),S.depthBuffer){const j=S.depthTexture,Q=j&&j.isDepthTexture?j.type:null,ce=x(S.stencilBuffer,Q),fe=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ee(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt(S),ce,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt(S),ce,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ce,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,T)}else{const j=S.textures;for(let Q=0;Q<j.length;Q++){const ce=j[Q],fe=s.convert(ce.format,ce.colorSpace),ie=s.convert(ce.type),re=A(ce.internalFormat,fe,ie,ce.normalized,ce.colorSpace);Ee(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt(S),re,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt(S),re,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,re,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(T,S,z){const j=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=i.get(S.depthTexture);Q.__renderTarget=S;const ce=j?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||ce.width!==S.width||ce.height!==S.height)&&(ce.width=S.width,ce.height=S.height,S.depthTexture.needsUpdate=!0),j?Se(S.depthTexture,0):le(S.depthTexture,0);const fe=Q.__webglTexture,ie=lt(S),re=j?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,de=S.depthTexture.format===Ur?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===$r)Ee(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,re,fe,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,de,re,fe,0);else if(S.depthTexture.format===Ur)Ee(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,re,fe,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,de,re,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(T){const S=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){const j=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){const Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=j}if(T.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let j=0;j<6;j++)Ie(S.__webglFramebuffer[j],T,j);else T.texture.mipmaps.length>0?Ie(S.__webglFramebuffer[0],T,0):Ie(S.__webglFramebuffer,T,0);else if(z){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=n.createRenderbuffer(),Ye(S.__webglDepthbuffer[j],T,!1);else{const Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ce)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Ye(S.__webglDepthbuffer,T,!1);else{const Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(T,S,z){const j=i.get(T);S!==void 0&&we(j.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Ze(T)}function nt(T){const S=T.texture,z=i.get(T),j=i.get(S);T.addEventListener("dispose",U),N(T);const Q=T.textures,ce=T.isWebGLCubeRenderTarget===!0,fe=Q.length>1;if(fe||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=S.version,o.memory.textures++),ce){z.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(S.mipmaps.length>0){z.__webglFramebuffer[ie]=[];for(let re=0;re<S.mipmaps.length;re++)z.__webglFramebuffer[ie][re]=n.createFramebuffer()}else z.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let ie=0;ie<S.mipmaps.length;ie++)z.__webglFramebuffer[ie]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(fe)for(let ie=0,re=Q.length;ie<re;ie++){const de=i.get(Q[ie]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&Ee(T)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ie=0;ie<Q.length;ie++){const re=Q[ie];z.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ie]);const de=s.convert(re.format,re.colorSpace),F=s.convert(re.type),te=A(re.internalFormat,de,F,re.normalized,re.colorSpace,T.isXRRenderTarget===!0),ne=lt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,te,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,z.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Ye(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),$e(n.TEXTURE_CUBE_MAP,S);for(let ie=0;ie<6;ie++)if(S.mipmaps.length>0)for(let re=0;re<S.mipmaps.length;re++)we(z.__webglFramebuffer[ie][re],T,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re);else we(z.__webglFramebuffer[ie],T,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);M(S)?_(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let ie=0,re=Q.length;ie<re;ie++){const de=Q[ie],F=i.get(de);let te=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(te=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,F.__webglTexture),$e(te,de),we(z.__webglFramebuffer,T,de,n.COLOR_ATTACHMENT0+ie,te,0),M(de)&&_(te)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ie=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,j.__webglTexture),$e(ie,S),S.mipmaps.length>0)for(let re=0;re<S.mipmaps.length;re++)we(z.__webglFramebuffer[re],T,S,n.COLOR_ATTACHMENT0,ie,re);else we(z.__webglFramebuffer,T,S,n.COLOR_ATTACHMENT0,ie,0);M(S)?_(ie):S.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Ze(T)}function V(T){const S=T.textures;for(let z=0,j=S.length;z<j;z++){const Q=S[z];if(M(Q)&&Q.mipmapsAutoUpdate===!0){const ce=E(T),fe=i.get(Q).__webglTexture;t.bindTexture(ce,fe),_(ce),t.unbindTexture()}}}const xt=[];function Xe(T){if(T.samples>0){if(Ee(T)===!1){const S=T.textures,z=T.width,j=T.height;let Q=n.COLOR_BUFFER_BIT;const ce=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(T),ie=S.length>1;if(ie)for(let de=0;de<S.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let de=0;de<S.length;de++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[de]);const F=i.get(S[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,z,j,0,0,z,j,Q,n.NEAREST),l===!0&&(xt.length=0,xt.push(n.COLOR_ATTACHMENT0+de),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&xt.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let de=0;de<S.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,fe.__webglColorRenderbuffer[de]);const F=i.get(S[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,F,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){const S=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function lt(T){return Math.min(r.maxSamples,T.samples)}function Ee(T){const S=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function je(T){const S=o.render.frame;u.get(T)!==S&&(u.set(T,S),T.update())}function Ne(T,S){const z=T.colorSpace,j=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==cu&&z!==Lr&&(at.getTransfer(z)===mt?(j!==zi||Q!==$n)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",z)),S}function He(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=pe,this.resetTextureUnits=L,this.getTextureUnits=H,this.setTextureUnits=se,this.setTexture2D=le,this.setTexture2DArray=ve,this.setTexture3D=Ae,this.setTextureCube=Se,this.rebindTextures=Je,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Ee,this.dispose=X}function aR(n,e){function t(i,r=Lr){let s;const o=at.getTransfer(r);if(i===$n)return n.UNSIGNED_BYTE;if(i===Jp)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qp)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fx)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ox)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dx)return n.BYTE;if(i===Ux)return n.SHORT;if(i===Ja)return n.UNSIGNED_SHORT;if(i===Zp)return n.INT;if(i===Xi)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===Rn)return n.HALF_FLOAT;if(i===kx)return n.ALPHA;if(i===Bx)return n.RGB;if(i===zi)return n.RGBA;if(i===$r)return n.DEPTH_COMPONENT;if(i===Ur)return n.DEPTH_STENCIL;if(i===jp)return n.RED;if(i===em)return n.RED_INTEGER;if(i===Ms)return n.RG;if(i===tm)return n.RG_INTEGER;if(i===nm)return n.RGBA_INTEGER;if(i===Cc||i===Pc||i===Lc||i===Nc)if(o===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Cc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Cc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ud||i===fd||i===hd||i===dd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ud)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pd||i===md||i===gd||i===vd||i===_d||i===au||i===xd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===pd||i===md)return o===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===gd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===vd)return s.COMPRESSED_R11_EAC;if(i===_d)return s.COMPRESSED_SIGNED_R11_EAC;if(i===au)return s.COMPRESSED_RG11_EAC;if(i===xd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yd||i===Md||i===Sd||i===wd||i===Ed||i===Td||i===Ad||i===bd||i===Rd||i===Cd||i===Pd||i===Ld||i===Nd||i===Id)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===yd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Md)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ed)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Td)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ad)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ld)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Id)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dd||i===Ud||i===Fd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Dd)return o===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ud)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Od||i===kd||i===lu||i===Bd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Od)return s.COMPRESSED_RED_RGTC1_EXT;if(i===kd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===yo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const lR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class uR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new iy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Zn({vertexShader:lR,fragmentShader:cR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new Qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fR extends Ts{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null;const y=typeof XRWebGLBinding<"u",g=new uR,p={},v=t.getContextAttributes();let M=null,_=null;const E=[],A=[],x=new ue;let w=null,N=null;const R=new qn;R.viewport=new Pt;const O=new qn;O.viewport=new Pt;const U=[R,O],k=new ME;let D=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let le=E[$];return le===void 0&&(le=new Af,E[$]=le),le.getTargetRaySpace()},this.getControllerGrip=function($){let le=E[$];return le===void 0&&(le=new Af,E[$]=le),le.getGripSpace()},this.getHand=function($){let le=E[$];return le===void 0&&(le=new Af,E[$]=le),le.getHandSpace()};function Y($){const le=A.indexOf($.inputSource);if(le===-1)return;const ve=E[le];ve!==void 0&&(ve.update($.inputSource,$.frame,c||o),ve.dispatchEvent({type:$.type,data:$.inputSource}))}function I(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",P);for(let $=0;$<E.length;$++){const le=A[$];le!==null&&(A[$]=null,E[$].disconnect(le))}D=null,X=null,g.reset();for(const $ in p)delete p[$];if(e.setRenderTarget(M),d=null,f=null,h=null,r=null,_=null,pe.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),N!==null){const $=N.camera;$.fov=N.fov,$.zoom=N.zoom,$.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",I),r.addEventListener("inputsourceschange",P),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Ae=null,Se=null;v.depth&&(Se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=v.stencil?Ur:$r,Ae=v.stencil?yo:Xi);const Oe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Oe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Cn(f.textureWidth,f.textureHeight,{format:zi,type:$n,depthTexture:new So(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Cn(d.framebufferWidth,d.framebufferHeight,{format:zi,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),pe.setContext(r),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function P($){for(let le=0;le<$.removed.length;le++){const ve=$.removed[le],Ae=A.indexOf(ve);Ae>=0&&(A[Ae]=null,E[Ae].disconnect(ve))}for(let le=0;le<$.added.length;le++){const ve=$.added[le];let Ae=A.indexOf(ve);if(Ae===-1){for(let Oe=0;Oe<E.length;Oe++)if(Oe>=A.length){A.push(ve),Ae=Oe;break}else if(A[Oe]===null){A[Oe]=ve,Ae=Oe;break}if(Ae===-1)break}const Se=E[Ae];Se&&Se.connect(ve)}}function C($,le){le===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(le.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let le=$.near,ve=$.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),k.near=O.near=R.near=le,k.far=O.far=R.far=ve,(D!==k.near||X!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),D=k.near,X=k.far),k.layers.mask=$.layers.mask|6,R.layers.mask=k.layers.mask&-5,O.layers.mask=k.layers.mask&-3;const Ae=$.parent,Se=k.cameras;C(k,Ae);for(let Oe=0;Oe<Se.length;Oe++)C(Se[Oe],Ae);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&$.isPerspectiveCamera&&(N={camera:$,fov:$.fov,zoom:$.zoom}),L($,k,Ae)};function L($,le,ve){ve===null?$.matrix.copy(le.matrixWorld):($.matrix.copy(ve.matrixWorld),$.matrix.invert(),$.matrix.multiply(le.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(le.projectionMatrix),$.projectionMatrixInverse.copy(le.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ja*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function($){return p[$]};let H=null;function se($,le){if(u=le.getViewerPose(c||o),m=le,u!==null){const ve=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Ae=!1;ve.length!==k.cameras.length&&(k.cameras.length=0,Ae=!0);for(let Ve=0;Ve<ve.length;Ve++){const $e=ve[Ve];let We=null;if(d!==null)We=d.getViewport($e);else{const ye=h.getViewSubImage(f,$e);We=ye.viewport,Ve===0&&(e.setRenderTargetTextures(_,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(_))}let oe=U[Ve];oe===void 0&&(oe=new qn,oe.layers.enable(Ve),oe.viewport=new Pt,U[Ve]=oe),oe.matrix.fromArray($e.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray($e.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(We.x,We.y,We.width,We.height),Ve===0&&(k.matrix.copy(oe.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ae===!0&&k.cameras.push(oe)}const Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=i.getBinding();const Ve=h.getDepthInformation(ve[0]);Ve&&Ve.isValid&&Ve.texture&&g.init(Ve,r.renderState)}if(Se&&Se.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let Ve=0;Ve<ve.length;Ve++){const $e=ve[Ve].camera;if($e){let We=p[$e];We||(We=new iy,p[$e]=We);const oe=h.getCameraImage($e);We.sourceTexture=oe}}}}for(let ve=0;ve<E.length;ve++){const Ae=A[ve],Se=E[ve];Ae!==null&&Se!==void 0&&Se.update(Ae,le,c||o)}H&&H($,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),m=null}const pe=new _y;pe.setAnimationLoop(se),this.setAnimationLoop=function($){H=$},this.dispose=function(){}}}const hR=new vt,Ry=new Ke;Ry.set(-1,0,0,0,1,0,0,0,1);function dR(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,dy(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,v,M,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(g,p):p.isMeshLambertMaterial?(s(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),y(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,v,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Bn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Bn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=e.get(p),M=v.envMap,_=v.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(hR.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ry),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){const v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function pR(n,e,t,i){let r={},s={};function o(v,M){const _=M.program;i.uniformBlockBinding(v,_,r[v.id])}function a(v,M){let _=r[v.id];_===void 0&&(m(v),_=l(v),r[v.id]=_,v.addEventListener("dispose",g));const E=M.program;i.updateUBOMapping(v,E);const A=e.render.frame;s[v.id]!==A&&(c(v),s[v.id]=A)}function l(v){const M=n.createBuffer(),_=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,_,E),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(v){const M=r[v.id],_=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,x=_.length;A<x;A++){const w=_[A];if(Array.isArray(w))for(let N=0,R=w.length;N<R;N++)u(w[N],A,N,E);else u(w,A,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,M,_,E){if(f(v,M,_,E)===!0){const A=v.__offset,x=v.value;if(Array.isArray(x)){let w=0;for(let N=0;N<x.length;N++){const R=x[N],O=y(R,!0);h(R,v.__data,w),w+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,v.__data)}}function h(v,M,_){typeof v=="number"||typeof v=="boolean"?M[_]=v:v.isMatrix3?(M[_]=v.elements[0],M[_+1]=v.elements[1],M[_+2]=v.elements[2],M[_+3]=0,M[_+4]=v.elements[3],M[_+5]=v.elements[4],M[_+6]=v.elements[5],M[_+7]=0,M[_+8]=v.elements[6],M[_+9]=v.elements[7],M[_+10]=v.elements[8],M[_+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-_),_):v.toArray(M,_)}function f(v,M,_,E){const A=v.value,x=M+"_"+_;if(Array.isArray(A)){E[x]===void 0&&(E[x]=[]);const w=E[x];let N=!1;for(let R=0;R<A.length;R++)d(A[R],w,R)===!0&&(N=!0);return N}return d(A,E,x)}function d(v,M,_){if(M[_]===void 0)return typeof v=="number"||typeof v=="boolean"?M[_]=v:ArrayBuffer.isView(v)?M[_]=v.slice():M[_]=v.clone(),!0;{const E=M[_];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return M[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){const M=v.uniforms;let _=0;const E=16;for(let x=0,w=M.length;x<w;x++){const N=Array.isArray(M[x])?M[x]:[M[x]];for(let R=0,O=N.length;R<O;R++){const U=N[R],k=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(M[x])||Array.isArray(U.value);let X=_;for(let I=0,P=k.length;I<P;I++){const C=k[I],L=y(C,D),H=_%E,se=H%L.boundary,pe=H+se;_+=se,pe!==0&&E-pe<L.storage&&(_+=E-pe),I===0&&(X=_),_+=L.storage}const Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((_-X)/Float32Array.BYTES_PER_ELEMENT),U.__offset=X}}const A=_%E;return A>0&&(_+=E-A),v.__size=_,v.__cache={},this}function y(v,M){const _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){const M=v.target;M.removeEventListener("dispose",g),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(const v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:p}}const mR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ui=null;function gR(){return Ui===null&&(Ui=new jx(mR,16,16,Ms,Rn),Ui.name="DFG_LUT",Ui.minFilter=Un,Ui.magFilter=Un,Ui.wrapS=ui,Ui.wrapT=ui,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}class vR{constructor(e={}){const{canvas:t=X1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=$n}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const y=d,g=new Set([nm,tm,em]),p=new Set([$n,Xi,Ja,yo,Jp,Qp]),v=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let E=null,A=null;const x=[],w=[];let N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let O=!1,U=null,k=null,D=null,X=null;this._outputColorSpace=Yn;let Y=0,I=0,P=null,C=-1,L=null;const H=new Pt,se=new Pt;let pe=null;const $=new Ge(0);let le=0,ve=t.width,Ae=t.height,Se=1,Oe=null,ht=null;const Ve=new Pt(0,0,ve,Ae),$e=new Pt(0,0,ve,Ae);let We=!1;const oe=new el,ye=new lm;let Me=!1,me=!1;const we=new vt,Ye=new W,Ie=new Pt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Je=!1;function nt(){return P===null?Se:1}let V=i;function xt(b,G){return t.getContext(b,G)}let Xe,lt,Ee,je,Ne,He,T,S,z,j,Q,ce,fe,ie,re,de,F,te,ne,Te,xe,B,J;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Vp}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",_e,!1),V===null){const G="webgl2";if(V=xt(G,b),V===null)throw xt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(b){throw t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),dt("WebGLRenderer: "+b.message),b}function ae(){Xe=new yb(V),Xe.init(),xe=new aR(V,Xe),lt=new cb(V,Xe,e,xe),Ee=new sR(V,Xe),lt.reversedDepthBuffer&&f&&Ee.buffers.depth.setReversed(!0),k=V.createFramebuffer(),D=V.createFramebuffer(),X=V.createFramebuffer(),je=new wb(V),Ne=new X2,He=new oR(V,Xe,Ee,Ne,lt,xe,je),T=new xb(R),S=new TE(V),B=new ab(V,S),z=new Mb(V,S,je,B),j=new Tb(V,z,S,B,je),te=new Eb(V,lt,He),re=new ub(Ne),Q=new W2(R,T,Xe,lt,B,re),ce=new dR(R,Ne),fe=new q2,ie=new j2(Xe),F=new ob(R,T,Ee,j,m,l),de=new rR(R,j,lt),J=new pR(V,je,lt,Ee),ne=new lb(V,Xe,je),Te=new Sb(V,Xe,je),je.programs=Q.programs,R.capabilities=lt,R.extensions=Xe,R.properties=Ne,R.renderLists=fe,R.shadowMap=de,R.state=Ee,R.info=je}y!==$n&&(N=new bb(y,t.width,t.height,a,r,s));const q=new fR(R,V);this.xr=q,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const b=Xe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Xe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(b){b!==void 0&&(Se=b,this.setSize(ve,Ae,!1))},this.getSize=function(b){return b.set(ve,Ae)},this.setSize=function(b,G,ee=!0){if(q.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=b,Ae=G,t.width=Math.floor(b*Se),t.height=Math.floor(G*Se),ee===!0&&(t.style.width=b+"px",t.style.height=G+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(ve*Se,Ae*Se).floor()},this.setDrawingBufferSize=function(b,G,ee){ve=b,Ae=G,Se=ee,t.width=Math.floor(b*ee),t.height=Math.floor(G*ee),this.setViewport(0,0,b,G)},this.setEffects=function(b){if(y===$n){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let G=0;G<b.length;G++)if(b[G].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(H)},this.getViewport=function(b){return b.copy(Ve)},this.setViewport=function(b,G,ee,K){b.isVector4?Ve.set(b.x,b.y,b.z,b.w):Ve.set(b,G,ee,K),Ee.viewport(H.copy(Ve).multiplyScalar(nt()).round())},this.getScissor=function(b){return b.copy($e)},this.setScissor=function(b,G,ee,K){b.isVector4?$e.set(b.x,b.y,b.z,b.w):$e.set(b,G,ee,K),Ee.scissor(se.copy($e).multiplyScalar(nt()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(b){Ee.setScissorTest(We=b)},this.setOpaqueSort=function(b){Oe=b},this.setTransparentSort=function(b){ht=b},this.getClearColor=function(b){return b.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(b=!0,G=!0,ee=!0){let K=0;if(b){let Z=!1;if(P!==null){const Re=P.texture.format;Z=g.has(Re)}if(Z){const Re=P.texture.type,Fe=p.has(Re),be=F.getClearColor(),Le=F.getClearAlpha(),ze=be.r,Qe=be.g,st=be.b;Fe?(v[0]=ze,v[1]=Qe,v[2]=st,v[3]=Le,V.clearBufferuiv(V.COLOR,0,v)):(M[0]=ze,M[1]=Qe,M[2]=st,M[3]=Le,V.clearBufferiv(V.COLOR,0,M))}else K|=V.COLOR_BUFFER_BIT}G&&(K|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(K|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&V.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),U=b},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),F.dispose(),fe.dispose(),ie.dispose(),He.dispose(),Ne.dispose(),T.dispose(),j.dispose(),z.dispose(),B.dispose(),J.dispose(),Q.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ki),q.removeEventListener("sessionend",Ni),Bt.stop()};function he(b){b.preventDefault(),X0("WebGLRenderer: Context Lost."),O=!0}function Ue(){X0("WebGLRenderer: Context Restored."),O=!1;const b=je.autoReset,G=de.enabled,ee=de.autoUpdate,K=de.needsUpdate,Z=de.type;ae(),je.autoReset=b,de.enabled=G,de.autoUpdate=ee,de.needsUpdate=K,de.type=Z}function _e(b){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function et(b){const G=b.target;G.removeEventListener("dispose",et),yt(G)}function yt(b){Tt(b),Ne.remove(b)}function Tt(b){const G=Ne.get(b).programs;G!==void 0&&(G.forEach(function(ee){Q.releaseProgram(ee)}),b.isShaderMaterial&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,ee,K,Z,Re){G===null&&(G=Ze);const Fe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,be=Dy(b,G,ee,K,Z);Ee.setMaterial(K,Fe);let Le=ee.index,ze=1;if(K.wireframe===!0){if(Le=z.getWireframeAttribute(ee),Le===void 0)return;ze=2}const Qe=ee.drawRange,st=ee.attributes.position;let ke=Qe.start*ze,ot=(Qe.start+Qe.count)*ze;Re!==null&&(ke=Math.max(ke,Re.start*ze),ot=Math.min(ot,(Re.start+Re.count)*ze)),Le!==null?(ke=Math.max(ke,0),ot=Math.min(ot,Le.count)):st!=null&&(ke=Math.max(ke,0),ot=Math.min(ot,st.count));const zt=ot-ke;if(zt<0||zt===1/0)return;B.setup(Z,K,be,ee,Le);let Mt,_t=ne;if(Le!==null&&(Mt=S.get(Le),_t=Te,_t.setIndex(Mt)),Z.isMesh)K.wireframe===!0?(Ee.setLineWidth(K.wireframeLinewidth*nt()),_t.setMode(V.LINES)):_t.setMode(V.TRIANGLES);else if(Z.isLine){let cn=K.linewidth;cn===void 0&&(cn=1),Ee.setLineWidth(cn*nt()),Z.isLineSegments?_t.setMode(V.LINES):Z.isLineLoop?_t.setMode(V.LINE_LOOP):_t.setMode(V.LINE_STRIP)}else Z.isPoints?_t.setMode(V.POINTS):Z.isSprite&&_t.setMode(V.TRIANGLES);if(Z.isBatchedMesh)if(Xe.get("WEBGL_multi_draw"))_t.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const cn=Z._multiDrawStarts,Be=Z._multiDrawCounts,Mn=Z._multiDrawCount,pt=Le?S.get(Le).bytesPerElement:1,jr=Ne.get(K).currentProgram.getUniforms();for(let un=0;un<Mn;un++)jr.setValue(V,"_gl_DrawID",un),_t.render(cn[un]/pt,Be[un])}else if(Z.isInstancedMesh)_t.renderInstances(ke,zt,Z.count);else if(ee.isInstancedBufferGeometry){const cn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Be=Math.min(ee.instanceCount,cn);_t.renderInstances(ke,zt,Be)}else _t.render(ke,zt)};function kt(b,G,ee,K){U!==null&&b.isNodeMaterial&&U.setObject(K,b),Me===!0&&re.setState(b,ee,!1),b.transparent===!0&&b.side===li&&b.forceSinglePass===!1?(b.side=Bn,b.needsUpdate=!0,ko(b,G,K),b.side=ys,b.needsUpdate=!0,ko(b,G,K),b.side=li):ko(b,G,K)}this.compile=function(b,G,ee=null){ee===null&&(ee=b),U!==null&&U.renderStart(b,G,ee),A=ie.get(ee),A.init(G),w.push(A),ee.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(A.pushLight(Z),Z.castShadow&&A.pushShadow(Z))}),b!==ee&&b.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(A.pushLight(Z),Z.castShadow&&A.pushShadow(Z))}),A.setupLights(),U!==null&&U.updateLights(A.state.lightsArray),me=this.localClippingEnabled,Me=re.init(this.clippingPlanes,me),Me===!0&&re.setGlobalState(this.clippingPlanes,G),U!==null&&de.render(A.state.shadowsArray,ee,G);const K=new Set;return b.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Re=Z.material;if(Re)if(Array.isArray(Re))for(let Fe=0;Fe<Re.length;Fe++){const be=Re[Fe];kt(be,ee,G,Z),K.add(be)}else kt(Re,ee,G,Z),K.add(Re)}),A=w.pop(),U!==null&&U.renderEnd(),K},this.compileAsync=function(b,G,ee=null){const K=this.compile(b,G,ee);return new Promise(Z=>{function Re(){if(K.forEach(function(Fe){const Le=Ne.get(Fe).currentProgram;(Le===void 0||Le.isReady())&&K.delete(Fe)}),K.size===0){Z(b);return}setTimeout(Re,10)}Xe.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let yn=null;function zn(b){yn&&yn(b)}function Ki(){Bt.stop()}function Ni(){Bt.start()}const Bt=new _y;Bt.setAnimationLoop(zn),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(b){yn=b,q.setAnimationLoop(b),b===null?Bt.stop():Bt.start()},q.addEventListener("sessionstart",Ki),q.addEventListener("sessionend",Ni),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;U!==null&&U.renderStart(b,G);const ee=q.enabled===!0&&q.isPresenting===!0,K=N!==null&&(P===null||ee)&&N.begin(R,P);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(G),G=q.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,G,P),A=ie.get(b,w.length),A.init(G),A.state.textureUnits=He.getTextureUnits(),w.push(A),we.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?ye.setFromArrayCamera(G):oe.setFromProjectionMatrix(we,bi,G.reversedDepth),me=this.localClippingEnabled,Me=re.init(this.clippingPlanes,me),E=fe.get(b,x.length),E.init(),x.push(E),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){const Fe=R.xr.getDepthSensingMesh();Fe!==null&&Hn(Fe,G,-1/0,R.sortObjects)}Hn(b,G,0,R.sortObjects),E.finish(),U!==null&&U.updateLights(A.state.lightsArray),R.sortObjects===!0&&E.sort(Oe,ht),Je=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Je&&F.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),Me===!0&&re.beginShadows();const Z=A.state.shadowsArray;if(de.render(Z,b,G),Me===!0&&re.endShadows(),(K&&N.hasRenderPass())===!1){const Fe=E.opaque,be=E.transmissive;if(A.setupLights(),G.isArrayCamera){const Le=G.cameras;if(be.length>0)for(let ze=0,Qe=Le.length;ze<Qe;ze++){const st=Le[ze];ni(Fe,be,b,st)}Je&&F.render(b);for(let ze=0,Qe=Le.length;ze<Qe;ze++){const st=Le[ze];pi(E,b,st,st.viewport)}}else be.length>0&&ni(Fe,be,b,G),Je&&F.render(b),pi(E,b,G)}P!==null&&I===0&&(He.updateMultisampleRenderTarget(P),He.updateRenderTargetMipmap(P)),K&&N.end(R),b.isScene===!0&&b.onAfterRender(R,b,G),B.resetDefaultState(),C=-1,L=null,w.pop(),w.length>0?(A=w[w.length-1],He.setTextureUnits(A.state.textureUnits),Me===!0&&re.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,U!==null&&U.renderEnd()};function Hn(b,G,ee,K){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)ee=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){const Fe=G.isArrayCamera?ye:oe;if(!b.frustumCulled||b.intersectsFrustum(Fe)){K&&Ie.setFromMatrixPosition(b.matrixWorld).applyMatrix4(we);const be=j.update(b),Le=b.material;Le.visible&&E.push(b,be,Le,ee,Ie.z,null,G)}}else if(b.isMesh||b.isLine||b.isPoints){const Fe=G.isArrayCamera?ye:oe;if(!b.frustumCulled||b.intersectsFrustum(Fe)){const be=j.update(b),Le=b.material;if(K&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ie.copy(b.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ie.copy(be.boundingSphere.center)),Ie.applyMatrix4(b.matrixWorld).applyMatrix4(we)),Array.isArray(Le)){const ze=be.groups;for(let Qe=0,st=ze.length;Qe<st;Qe++){const ke=ze[Qe],ot=Le[ke.materialIndex];ot&&ot.visible&&E.push(b,be,ot,ee,Ie.z,ke,G)}}else Le.visible&&E.push(b,be,Le,ee,Ie.z,null,G)}}}const Re=b.children;for(let Fe=0,be=Re.length;Fe<be;Fe++)Hn(Re[Fe],G,ee,K)}function pi(b,G,ee,K){const{opaque:Z,transmissive:Re,transparent:Fe}=b;A.setupLightsView(ee),Me===!0&&re.setGlobalState(R.clippingPlanes,ee),K&&Ee.viewport(H.copy(K)),Z.length>0&&mi(Z,G,ee),Re.length>0&&mi(Re,G,ee),Fe.length>0&&mi(Fe,G,ee),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function ni(b,G,ee,K){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[K.id]===void 0){const ke=Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[K.id]=new Cn(1,1,{generateMipmaps:!0,type:ke?Rn:$n,minFilter:Dr,samples:Math.max(4,lt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}const Re=A.state.transmissionRenderTarget[K.id],Fe=K.viewport||H;Re.setSize(Fe.z*R.transmissionResolutionScale,Fe.w*R.transmissionResolutionScale);const be=R.getRenderTarget(),Le=R.getActiveCubeFace(),ze=R.getActiveMipmapLevel();R.setRenderTarget(Re),R.getClearColor($),le=R.getClearAlpha(),le<1&&R.setClearColor(16777215,.5),R.clear(),Je&&F.render(ee);const Qe=R.toneMapping;R.toneMapping=ur;const st=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),A.setupLightsView(K),Me===!0&&re.setGlobalState(R.clippingPlanes,K),mi(b,ee,K),He.updateMultisampleRenderTarget(Re),He.updateRenderTargetMipmap(Re),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ot=0,zt=G.length;ot<zt;ot++){const Mt=G[ot],{object:_t,geometry:cn,material:Be,group:Mn}=Mt;if(Be.side===li&&_t.layers.test(K.layers)){const pt=Be.side;Be.side=Bn,Be.needsUpdate=!0,wm(_t,ee,K,cn,Be,Mn),Be.side=pt,Be.needsUpdate=!0,ke=!0}}ke===!0&&(He.updateMultisampleRenderTarget(Re),He.updateRenderTargetMipmap(Re))}R.setRenderTarget(be,Le,ze),R.setClearColor($,le),st!==void 0&&(K.viewport=st),R.toneMapping=Qe}function mi(b,G,ee){const K=G.isScene===!0?G.overrideMaterial:null;for(let Z=0,Re=b.length;Z<Re;Z++){const Fe=b[Z],{object:be,geometry:Le,group:ze}=Fe;let Qe=Fe.material;Qe.allowOverride===!0&&K!==null&&(Qe=K),be.layers.test(ee.layers)&&wm(be,G,ee,Le,Qe,ze)}}function wm(b,G,ee,K,Z,Re){U!==null&&Z.isNodeMaterial&&U.setObject(b,Z),b.onBeforeRender(R,G,ee,K,Z,Re),b.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Z.onBeforeRender(R,G,ee,K,b,Re),Z.transparent===!0&&Z.side===li&&Z.forceSinglePass===!1?(Z.side=Bn,Z.needsUpdate=!0,R.renderBufferDirect(ee,G,K,Z,b,Re),Z.side=ys,Z.needsUpdate=!0,R.renderBufferDirect(ee,G,K,Z,b,Re),Z.side=li):R.renderBufferDirect(ee,G,K,Z,b,Re),b.onAfterRender(R,G,ee,K,Z,Re)}function Em(b){let G=0;for(const ee of b)ee.texture!==null&&G++;return G}function ko(b,G,ee){G.isScene!==!0&&(G=Ze);const K=Ne.get(b),Z=A.state.lights,Re=A.state.shadowsArray,Fe=Z.state.version,be=Q.getParameters(b,Z.state,Re,G,ee,A.state.lightProbeGridArray),Le=Q.getProgramCacheKey(be);let ze=K.programs;K.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?G.environment:null,K.fog=G.fog;const Qe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;K.envMap=T.get(b.envMap||K.environment,Qe),K.envMapRotation=K.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,ze===void 0&&(b.addEventListener("dispose",et),ze=new Map,K.programs=ze,K.programVariants=new Map);let st=ze.get(Le);if(st!==void 0){if(K.currentProgram===st&&K.lightsStateVersion===Fe)return Am(b,be),st}else be.uniforms=Q.getUniforms(b),U!==null&&b.isNodeMaterial&&U.build(b,ee,be),b.onBeforeCompile(be,R),st=Q.acquireProgram(be,Le),ze.set(Le,st),K.uniforms=be.uniforms;const ke=K.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ke.clippingPlanes=re.uniform),Am(b,be),K.needsLights=Fy(b),K.lightsStateVersion=Fe,K.needsLights&&(ke.ambientLightColor.value=Z.state.ambient,ke.lightProbe.value=Z.state.probe,ke.sunLights.value=Z.state.sun,ke.sunLightShadows.value=Z.state.sunShadow,ke.directionalLights.value=Z.state.directional,ke.directionalLightShadows.value=Z.state.directionalShadow,ke.spotLights.value=Z.state.spot,ke.spotLightShadows.value=Z.state.spotShadow,ke.rectAreaLights.value=Z.state.rectArea,ke.ltc_1.value=Z.state.rectAreaLTC1,ke.ltc_2.value=Z.state.rectAreaLTC2,ke.pointLights.value=Z.state.point,ke.pointLightShadows.value=Z.state.pointShadow,ke.hemisphereLights.value=Z.state.hemi,ke.sunShadowMatrix.value=Z.state.sunShadowMatrix,ke.sunShadowCascade.value=Z.state.sunShadowCascade,ke.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,ke.spotLightMatrix.value=Z.state.spotLightMatrix,ke.spotLightMap.value=Z.state.spotLightMap,ke.pointShadowMatrix.value=Z.state.pointShadowMatrix),K.numLightProbeGrids=Em(A.state.lightProbeGridArray),K.currentProgram=st,K.uniformsList=null,st}function Iy(b,G,ee,K,Z){const Re=Ne.get(b),Fe=Re.currentProgram.id+","+K+","+Z;let be=Re.programVariants.get(Fe);return be===void 0?(be=ko(b,G,ee),Re.programVariants.set(Fe,be)):(Re.currentProgram=be,Re.uniformsList=null,Re.outputColorSpace=K,Re.toneMapping=Z),be}function Tm(b){if(b.uniformsList===null){const G=b.currentProgram.getUniforms();b.uniformsList=Dc.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function Am(b,G){const ee=Ne.get(b);ee.outputColorSpace=G.outputColorSpace,ee.batching=G.batching,ee.batchingColor=G.batchingColor,ee.instancing=G.instancing,ee.instancingColor=G.instancingColor,ee.instancingMorph=G.instancingMorph,ee.skinning=G.skinning,ee.morphTargets=G.morphTargets,ee.morphNormals=G.morphNormals,ee.morphColors=G.morphColors,ee.morphTargetsCount=G.morphTargetsCount,ee.numClippingPlanes=G.numClippingPlanes,ee.numIntersection=G.numClipIntersection,ee.vertexAlphas=G.vertexAlphas,ee.vertexTangents=G.vertexTangents,ee.toneMapping=G.toneMapping}function Dy(b,G,ee,K,Z){G.isScene!==!0&&(G=Ze),He.resetTextureUnits();const Re=G.fog,Fe=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?G.environment:null,be=P===null?R.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:at.workingColorSpace,Le=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,ze=T.get(K.envMap||Fe,Le),Qe=K.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,st=!!ee.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ke=!!ee.morphAttributes.position,ot=!!ee.morphAttributes.normal,zt=!!ee.morphAttributes.color;let Mt=ur;K.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Mt=R.toneMapping);const _t=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,cn=_t!==void 0?_t.length:0,Be=Ne.get(K),Mn=A.state.lights;if(Me===!0&&(me===!0||b!==L)){const bt=b===L&&K.id===C;re.setState(K,b,bt)}let pt=!1,jr=!1;K.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Mn.state.version||Z.isBatchedMesh&&Be.batching===!1||!Z.isBatchedMesh&&Be.batching===!0||Z.isBatchedMesh&&Be.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Be.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Be.instancing===!1||!Z.isInstancedMesh&&Be.instancing===!0||Z.isSkinnedMesh&&Be.skinning===!1||!Z.isSkinnedMesh&&Be.skinning===!0||Z.isInstancedMesh&&Be.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Be.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Be.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Be.instancingMorph===!1&&Z.morphTexture!==null||Be.envMap!==ze||K.fog===!0&&Be.fog!==Re||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==re.numPlanes||Be.numIntersection!==re.numIntersection)||Be.vertexAlphas!==Qe||Be.vertexTangents!==st||Be.morphTargets!==ke||Be.morphNormals!==ot||Be.morphColors!==zt||Be.morphTargetsCount!==cn||Be.numLightProbeGrids!==Em(A.state.lightProbeGridArray)?pt=!0:(Be.outputColorSpace!==be||Be.toneMapping!==Mt)&&(jr=!0):(pt=!0,Be.__version=K.version);let un=Be.currentProgram;(pt===!0||jr===!0)&&(un=jr===!0?Iy(K,G,Z,be,Mt):ko(K,G,Z),U&&K.isNodeMaterial&&U.onUpdateProgram(K,un,Be));let dl=!1,_r=!1,es=!1;const ut=un.getUniforms(),tn=Be.uniforms;if(Ee.useProgram(un.program)&&(dl=!0,_r=!0,es=!0),K.id!==C&&(C=K.id,_r=!0),dl||L!==b){Ee.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ut.setValue(V,"projectionMatrix",b.projectionMatrix),ut.setValue(V,"viewMatrix",b.matrixWorldInverse);const Jt=ut.map.cameraPosition;Jt!==void 0&&Jt.setValue(V,Ye.setFromMatrixPosition(b.matrixWorld)),lt.logarithmicDepthBuffer&&ut.setValue(V,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ut.setValue(V,"isOrthographic",b.isOrthographicCamera===!0),L!==b&&(L=b,_r=!0,es=!0)}if(Be.needsLights&&(Mn.state.sunShadowMap.length>0&&ut.setValue(V,"sunShadowMap",Mn.state.sunShadowMap,He),Mn.state.directionalShadowMap.length>0&&ut.setValue(V,"directionalShadowMap",Mn.state.directionalShadowMap,He),Mn.state.spotShadowMap.length>0&&ut.setValue(V,"spotShadowMap",Mn.state.spotShadowMap,He),Mn.state.pointShadowMap.length>0&&ut.setValue(V,"pointShadowMap",Mn.state.pointShadowMap,He)),Z.isSkinnedMesh){ut.setOptional(V,Z,"bindMatrix"),ut.setOptional(V,Z,"bindMatrixInverse");const bt=Z.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),ut.setValue(V,"boneTexture",bt.boneTexture,He))}Z.isBatchedMesh&&(ut.setOptional(V,Z,"batchingTexture"),ut.setValue(V,"batchingTexture",Z._matricesTexture,He),ut.setOptional(V,Z,"batchingIdTexture"),ut.setValue(V,"batchingIdTexture",Z._indirectTexture,He),ut.setOptional(V,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ut.setValue(V,"batchingColorTexture",Z._colorsTexture,He));const gi=ee.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&te.update(Z,ee,un),(_r||Be.receiveShadow!==Z.receiveShadow)&&(Be.receiveShadow=Z.receiveShadow,ut.setValue(V,"receiveShadow",Z.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&G.environment!==null&&(tn.envMapIntensity.value=G.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=gR()),_r){if(ut.setValue(V,"toneMappingExposure",R.toneMappingExposure),Be.needsLights&&Uy(tn,es),Re&&K.fog===!0&&ce.refreshFogUniforms(tn,Re),ce.refreshMaterialUniforms(tn,K,Se,Ae,A.state.transmissionRenderTarget[b.id]),Be.needsLights&&Be.numLightProbeGrids>0){const bt=_;let Jt=0;for(const Zi of A.state.lightProbeGridArray)Zi.texture!==null&&(bt.textures[Jt]=Zi.texture,bt.min[Jt]=Zi.boundingBox.min,bt.max[Jt]=Zi.boundingBox.max,bt.resolution[Jt]=Zi.resolution,Jt++);for(const Zi in bt)bt[Zi].length=Jt;tn.probesSH.value=bt.textures,tn.probesMin.value=bt.min,tn.probesMax.value=bt.max,tn.probesResolution.value=bt.resolution}Dc.upload(V,Tm(Be),tn,He)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Dc.upload(V,Tm(Be),tn,He),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ut.setValue(V,"center",Z.center),ut.setValue(V,"modelViewMatrix",Z.modelViewMatrix),ut.setValue(V,"normalMatrix",Z.normalMatrix),ut.setValue(V,"modelMatrix",Z.matrixWorld),K.uniformsGroups!==void 0){const bt=K.uniformsGroups;for(let Jt=0,Zi=bt.length;Jt<Zi;Jt++){const Rm=bt[Jt];J.update(Rm,un),J.bind(Rm,un)}}return un}function Uy(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.sunLights.needsUpdate=G,b.sunLightShadows.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function Fy(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,G,ee){const K=Ne.get(b);K.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ne.get(b.texture).__webglTexture=G,Ne.get(b.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ee,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,G){const ee=Ne.get(b);ee.__webglFramebuffer=G,ee.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(b,G=0,ee=0){P=b,Y=G,I=ee;let K=null,Z=!1,Re=!1;if(b){const be=Ne.get(b);if(be.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(V.FRAMEBUFFER,be.__webglFramebuffer),H.copy(b.viewport),se.copy(b.scissor),pe=b.scissorTest,Ee.viewport(H),Ee.scissor(se),Ee.setScissorTest(pe),C=-1;return}else if(be.__webglFramebuffer===void 0)He.setupRenderTarget(b);else if(be.__hasExternalTextures)He.rebindTextures(b,Ne.get(b.texture).__webglTexture,Ne.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Qe=b.depthTexture;if(be.__boundDepthTexture!==Qe){if(Qe!==null&&Ne.has(Qe)&&(b.width!==Qe.image.width||b.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(b)}}const Le=b.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Re=!0);const ze=Ne.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ze[G])?K=ze[G][ee]:K=ze[G],Z=!0):b.samples>0&&He.useMultisampledRTT(b)===!1?K=Ne.get(b).__webglMultisampledFramebuffer:Array.isArray(ze)?K=ze[ee]:K=ze,H.copy(b.viewport),se.copy(b.scissor),pe=b.scissorTest}else H.copy(Ve).multiplyScalar(Se).floor(),se.copy($e).multiplyScalar(Se).floor(),pe=We;if(ee!==0&&(K=k),Ee.bindFramebuffer(V.FRAMEBUFFER,K)&&Ee.drawBuffers(b,K),Ee.viewport(H),Ee.scissor(se),Ee.setScissorTest(pe),Z){const be=Ne.get(b.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,be.__webglTexture,ee)}else if(Re){const be=G;for(let Le=0;Le<b.textures.length;Le++){const ze=Ne.get(b.textures[Le]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Le,ze.__webglTexture,ee,be)}}else if(b!==null&&ee!==0){const be=Ne.get(b.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,be.__webglTexture,ee)}C=-1};function bm(b){const G=Ne.get(b);return(G.__readFormat!==b.format||G.__readType!==b.type)&&(G.__readFormat=b.format,G.__readType=b.type,G.__formatReadable=lt.textureFormatReadable(b.format),G.__typeReadable=lt.textureTypeReadable(b.type)),G}this.readRenderTargetPixels=function(b,G,ee,K,Z,Re,Fe,be=0){if(!(b&&b.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ne.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Le=Le[Fe],Array.isArray(Le)&&(Le=Le[0])),Le){Ee.bindFramebuffer(V.FRAMEBUFFER,Le);try{const ze=b.textures[be],Qe=ze.format,st=ze.type;b.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+be);const ke=bm(ze);if(ke.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-K&&ee>=0&&ee<=b.height-Z&&V.readPixels(G,ee,K,Z,xe.convert(Qe),xe.convert(st),Re)}finally{const ze=P!==null?Ne.get(P).__webglFramebuffer:null;Ee.bindFramebuffer(V.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(b,G,ee,K,Z,Re,Fe,be=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Ne.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Le=Le[Fe],Array.isArray(Le)&&(Le=Le[0])),Le)if(G>=0&&G<=b.width-K&&ee>=0&&ee<=b.height-Z){Ee.bindFramebuffer(V.FRAMEBUFFER,Le);const ze=b.textures[be],Qe=ze.format,st=ze.type;b.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+be);const ke=bm(ze);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ot),V.bufferData(V.PIXEL_PACK_BUFFER,Re.byteLength,V.STREAM_READ),V.readPixels(G,ee,K,Z,xe.convert(Qe),xe.convert(st),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);const zt=P!==null?Ne.get(P).__webglFramebuffer:null;Ee.bindFramebuffer(V.FRAMEBUFFER,zt);const Mt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Y1(V,Mt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ot),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Re),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(ot),V.deleteSync(Mt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,G=null,ee=0){const K=Math.pow(2,-ee),Z=Math.floor(b.image.width*K),Re=Math.floor(b.image.height*K),Fe=G!==null?G.x:0,be=G!==null?G.y:0;He.setTexture2D(b,0),V.copyTexSubImage2D(V.TEXTURE_2D,ee,0,0,Fe,be,Z,Re),Ee.unbindTexture()},this.copyTextureToTexture=function(b,G,ee=null,K=null,Z=0,Re=0){let Fe,be,Le,ze,Qe,st,ke,ot,zt;const Mt=b.isCompressedTexture?b.mipmaps[Re]:b.image;if(ee!==null)Fe=ee.max.x-ee.min.x,be=ee.max.y-ee.min.y,Le=ee.isBox3?ee.max.z-ee.min.z:1,ze=ee.min.x,Qe=ee.min.y,st=ee.isBox3?ee.min.z:0;else{const ut=Math.pow(2,-Z);Fe=Math.floor(Mt.width*ut),be=Math.floor(Mt.height*ut),b.isDataArrayTexture?Le=Mt.depth:b.isData3DTexture?Le=Math.floor(Mt.depth*ut):Le=1,ze=0,Qe=0,st=0}K!==null?(ke=K.x,ot=K.y,zt=K.z):(ke=0,ot=0,zt=0);const _t=xe.convert(G.format),cn=xe.convert(G.type);let Be;G.isData3DTexture?(He.setTexture3D(G,0),Be=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(He.setTexture2DArray(G,0),Be=V.TEXTURE_2D_ARRAY):(He.setTexture2D(G,0),Be=V.TEXTURE_2D),Ee.activeTexture(V.TEXTURE0),Ee.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),Ee.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Ee.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);const Mn=Ee.getParameter(V.UNPACK_ROW_LENGTH),pt=Ee.getParameter(V.UNPACK_IMAGE_HEIGHT),jr=Ee.getParameter(V.UNPACK_SKIP_PIXELS),un=Ee.getParameter(V.UNPACK_SKIP_ROWS),dl=Ee.getParameter(V.UNPACK_SKIP_IMAGES);Ee.pixelStorei(V.UNPACK_ROW_LENGTH,Mt.width),Ee.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Mt.height),Ee.pixelStorei(V.UNPACK_SKIP_PIXELS,ze),Ee.pixelStorei(V.UNPACK_SKIP_ROWS,Qe),Ee.pixelStorei(V.UNPACK_SKIP_IMAGES,st);const _r=b.isDataArrayTexture||b.isData3DTexture,es=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){const ut=Ne.get(b),tn=Ne.get(G),gi=Ne.get(ut.__renderTarget),bt=Ne.get(tn.__renderTarget);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,gi.__webglFramebuffer),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Jt=0;Jt<Le;Jt++)_r&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ne.get(b).__webglTexture,Z,st+Jt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ne.get(G).__webglTexture,Re,zt+Jt)),V.blitFramebuffer(ze,Qe,ze+Fe,Qe+be,ke,ot,ke+Fe,ot+be,V.DEPTH_BUFFER_BIT,V.NEAREST);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Z!==0||b.isRenderTargetTexture||Ne.has(b)){const ut=Ne.get(b),tn=Ne.get(G);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,D),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,X);for(let gi=0;gi<Le;gi++)_r?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ut.__webglTexture,Z,st+gi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ut.__webglTexture,Z),es?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,tn.__webglTexture,Re,zt+gi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,tn.__webglTexture,Re),Z!==0?V.blitFramebuffer(ze,Qe,ze+Fe,Qe+be,ke,ot,ke+Fe,ot+be,V.COLOR_BUFFER_BIT,V.NEAREST):es?V.copyTexSubImage3D(Be,Re,ke,ot,zt+gi,ze,Qe,Fe,be):V.copyTexSubImage2D(Be,Re,ke,ot,ze,Qe,Fe,be);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else es?b.isDataTexture||b.isData3DTexture?V.texSubImage3D(Be,Re,ke,ot,zt,Fe,be,Le,_t,cn,Mt.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(Be,Re,ke,ot,zt,Fe,be,Le,_t,Mt.data):V.texSubImage3D(Be,Re,ke,ot,zt,Fe,be,Le,_t,cn,Mt):b.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Re,ke,ot,Fe,be,_t,cn,Mt.data):b.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Re,ke,ot,Mt.width,Mt.height,_t,Mt.data):V.texSubImage2D(V.TEXTURE_2D,Re,ke,ot,Fe,be,_t,cn,Mt);Ee.pixelStorei(V.UNPACK_ROW_LENGTH,Mn),Ee.pixelStorei(V.UNPACK_IMAGE_HEIGHT,pt),Ee.pixelStorei(V.UNPACK_SKIP_PIXELS,jr),Ee.pixelStorei(V.UNPACK_SKIP_ROWS,un),Ee.pixelStorei(V.UNPACK_SKIP_IMAGES,dl),Re===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&V.generateMipmap(Be),Ee.unbindTexture()},this.initRenderTarget=function(b){Ne.get(b).__webglFramebuffer===void 0&&He.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?He.setTextureCube(b,0):b.isData3DTexture?He.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?He.setTexture2DArray(b,0):He.setTexture2D(b,0),Ee.unbindTexture()},this.resetState=function(){Y=0,I=0,P=null,Ee.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}const Uc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Uo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const _R=new dm(-1,1,1,-1,0,1);class xR extends Zt{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}}const yR=new xR;class mm{constructor(e){this._mesh=new Ot(yR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_R)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class MR extends Uo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Zn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=rl.clone(e.uniforms),this.material=new Zn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new mm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class $g extends Uo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class SR extends Uo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class wR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ue);this._width=i.width,this._height=i.height,t=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new MR(Uc),this.copyPass.material.blending=ps,this.timer=new SE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}$g!==void 0&&(o instanceof $g?i=!0:o instanceof SR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const rc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class ER extends Uo{constructor(){super(),this.isOutputPass=!0,this.uniforms=rl.clone(rc.uniforms),this.material=new py({name:rc.name,uniforms:this.uniforms,vertexShader:rc.vertexShader,fragmentShader:rc.fragmentShader}),this._fsQuad=new mm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Yp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Uu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$p?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Kp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===qp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class TR extends Uo{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ge}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const AR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ao extends Uo{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new Ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(s,o,{type:Rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new Cn(s,o,{type:Rn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new Cn(s,o,{type:Rn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=AR;this.highPassUniforms=rl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Zn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ue(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=rl.clone(Uc.uniforms),this.blendMaterial=new Zn({uniforms:this.copyUniforms,vertexShader:Uc.vertexShader,fragmentShader:Uc.fragmentShader,premultipliedAlpha:!0,blending:_o,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ge,this._oldClearAlpha=1,this._basic=new No,this._fsQuad=new mm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ue(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ao.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ao.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new Zn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Zn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Ao.BlurDirectionX=new ue(1,0);Ao.BlurDirectionY=new ue(0,1);const Yd=[0,2,4,7,9,12,14,16,19,21,24],nr=n=>220*Math.pow(2,Yd[Math.min(Yd.length-1,Math.max(0,n))]/12),sc=[[0,7,12,16],[-3,4,9,16],[-7,5,9,14],[-5,2,7,14]],Kg=[[5,-1,7,-1,8,-1,-1,7,4,-1,7,-1,5,-1,-1,-1,6,-1,4,-1,9,-1,8,-1,6,-1,-1,3,6,-1,-1,-1],[-1,-1,8,7,5,-1,-1,-1,-1,-1,9,8,7,-1,-1,-1,-1,4,6,-1,9,-1,-1,8,6,-1,-1,-1,3,-1,6,-1],[10,-1,8,-1,7,-1,5,-1,9,-1,7,-1,4,-1,-1,-1,-1,-1,9,-1,6,-1,4,-1,3,-1,6,-1,8,-1,-1,-1],[-1,-1,-1,-1,5,-1,-1,-1,4,-1,-1,-1,-1,-1,7,-1,6,-1,-1,-1,-1,-1,4,-1,3,-1,-1,-1,-1,-1,-1,-1]],bR=32,Zg=.5;function RR(n){const{ctx:e,out:t}=n.audio,r=e.createBuffer(2,Math.floor(e.sampleRate*2.6),e.sampleRate);for(let I=0;I<2;I+=1){const P=r.getChannelData(I);let C=0;for(let L=0;L<P.length;L+=1){const H=1-L/P.length;C+=(Math.random()*2-1-C)*(.2+H*.7),P[L]=C*Math.pow(H,3)}}const s=e.createConvolver();s.buffer=r;const o=e.createGain();o.gain.value=.34;const a=e.createDynamicsCompressor();a.threshold.value=-12,a.ratio.value=5,a.attack.value=.004,a.release.value=.2,a.connect(t),s.connect(o).connect(a);const l=e.createGain();l.gain.value=.9,l.connect(a),l.connect(s);const c=e.createBuffer(1,e.sampleRate*2,e.sampleRate),u=c.getChannelData(0);for(let I=0;I<u.length;I+=1)u[I]=Math.random()*2-1;const h=(I,P,C,L,H)=>{const se=e.createBufferSource();se.buffer=c,se.loop=!0,se.playbackRate.value=H;const pe=e.createBiquadFilter();pe.type=I,pe.frequency.value=P,pe.Q.value=C;const $=e.createGain();return $.gain.value=L,se.connect(pe).connect($).connect(l),se.start(),{filter:pe,gain:$}},f=(I,P,C)=>{const L=e.createOscillator();L.frequency.value=P;const H=e.createGain();H.gain.value=C,L.connect(H).connect(I),L.start()},d=h("lowpass",360,.4,.075,1);f(d.filter.frequency,.07,110);const m=h("bandpass",900,2.2,.012,.8);f(m.gain.gain,.19,.009);const y=h("bandpass",520,.9,0,1.1),g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=700;const p=e.createGain();p.gain.value=.034,g.connect(p).connect(l);const v=sc[0].map((I,P)=>{const C=[-1,1].map(H=>{const se=e.createOscillator();return se.type=P===0?"triangle":"sawtooth",se.frequency.value=110*Math.pow(2,I/12),se.detune.value=H*(4+P),se}),L=e.createGain();L.gain.value=P===0?.6:.28,f(L.gain,.05+P*.017,.14);for(const H of C)H.connect(L),H.start();return L.connect(g),C}),M=e.createOscillator();M.type="triangle",M.frequency.value=74;const _=e.createGain();_.gain.value=.5;const E=e.createOscillator();E.type="square",E.frequency.value=8;const A=e.createGain();A.gain.value=.5,E.connect(A).connect(_.gain);const x=e.createGain();x.gain.value=0,M.connect(_).connect(x).connect(l),M.start(),E.start();const w=(I,P,C,L,H,se,pe=.008)=>{const $=e.currentTime+L,le=e.createOscillator();le.type=I,le.frequency.setValueAtTime(P,$),le.frequency.exponentialRampToValueAtTime(Math.max(20,C),$+H);const ve=e.createGain();ve.gain.setValueAtTime(1e-4,$),ve.gain.exponentialRampToValueAtTime(se,$+pe),ve.gain.exponentialRampToValueAtTime(1e-4,$+H),le.connect(ve).connect(l),le.start($),le.stop($+H+.05)},N=(I,P,C,L,H,se)=>{const pe=e.currentTime+C,$=e.createBufferSource();$.buffer=c;const le=e.createBiquadFilter();le.type="bandpass",le.Q.value=se,le.frequency.setValueAtTime(I,pe),le.frequency.exponentialRampToValueAtTime(P,pe+L);const ve=e.createGain();ve.gain.setValueAtTime(1e-4,pe),ve.gain.exponentialRampToValueAtTime(H,pe+Math.min(.05,L*.3)),ve.gain.exponentialRampToValueAtTime(1e-4,pe+L),$.connect(le).connect(ve).connect(l),$.start(pe,Math.random()),$.stop(pe+L+.05)},R=(I,P,C)=>{[1,2.01,2.76,5.4].forEach((L,H)=>w("sine",I*L,I*L*.999,P,2.4/(H+1),C/(H+1)))},O=(I,P,C)=>{const L=nr(I);w("sine",L,L,P,1.5,C,.004),w("sine",L*3.01,L*3,P,.35,C*.3,.003),w("triangle",L*2,L*2,P,.12,C*.18,.003)};let U=0,k=-1,D=0,X=0;const Y=()=>{if(k+=1,k>=bR&&(k=0,D+=1),k%2===0){const L=k%4===2;N(L?2300:3e3,L?1700:2400,0,.05,.08,5)}const I=Math.floor(k/8);if(k%8===0){v.forEach((H,se)=>{for(const pe of H)pe.frequency.setTargetAtTime(110*Math.pow(2,sc[I][se]/12),e.currentTime,.35)}),g.frequency.setTargetAtTime(560+X*45,e.currentTime,1.5);const L=55*Math.pow(2,sc[I][0]/12);w("sine",L*2,L*2,0,3,.07,.06)}const C=Kg[(D+Math.floor(D/4))%Kg.length][k];if(D%4!==3&&C>=0&&O(C,0,.042),X>=2&&k%4===2){const L=220*Math.pow(2,sc[I][1+Math.floor(k/4)%3]/12);w("sine",L,L,0,.9,.018+Math.min(6,X)*.0022,.006)}};return{update(I,P,C){U+=I,U>=Zg&&(U%=Zg,Y());const L=e.currentTime;y.gain.gain.setTargetAtTime(P*.2,L,.06),y.filter.frequency.setTargetAtTime(380+P*700,L,.1),x.gain.setTargetAtTime(C*.09,L,.1),E.frequency.setTargetAtTime(6+C*6,L,.1)},setHour(I){X=I},pick(){w("triangle",900,700,0,.05,.07),N(2600,1900,0,.03,.05,4)},pour(I,P){for(let C=0;C<4;C+=1)N(1500-C*160,900,C*.055,.045,.16,3);w("sawtooth",92,128,0,.16,.025),N(320,950,.05,.6+P*.15,.2,1.3),w("sine",nr(I)*.99,nr(I),.12,.7,.13),w("triangle",nr(I)*2,nr(I)*2,.12,.3,.03),P>1&&w("sine",nr(Math.max(0,I-2)),nr(Math.max(0,I-2)),.05,.5,.08)},blocked(){w("square",120,70,0,.12,.06),w("triangle",240,180,.02,.1,.06),N(500,200,0,.12,.2,1)},gate(){N(260,700,0,.35,.14,2),N(1900,1500,.02,.05,.12,4),w("sine",659.26,659.26,.05,.5,.08),w("sine",880,880,.16,.7,.08)},drip(){[0,.13,.24].forEach((I,P)=>w("sine",1250-P*190,2100-P*260,.18+I,.09,.12)),N(900,500,.2,.4,.13,2)},bell(I){const P=I>0?659.26:987.77;R(P,0,.1),R(P,.2,.08)},sail(){N(500,1300,0,.9,.18,.8),w("triangle",554.37,560,0,.32,.05,.04),w("triangle",659.26,665,0,.32,.05,.04),N(3200,2800,0,.3,.03,1)},undo(){for(let I=0;I<3;I+=1)N(900+I*200,1300,I*.05,.04,.1,3);N(1e3,350,0,.35,.18,1.3),w("sine",440,294,0,.22,.09)},restart(){N(1300,220,0,.8,.28,1.1),w("sine",440,147,0,.55,.1)},chime(I){[5,7,8].forEach((P,C)=>w("triangle",nr(P),nr(P),C*.11,.9,.09));for(let P=0;P<I;P+=1)R(220,.45+P*.55,.17)},finale(){for(let I=0;I<Yd.length;I+=1)O(I,.5+I*.16,.08);[0,4,7,12].forEach(I=>w("triangle",220*Math.pow(2,I/12),220*Math.pow(2,I/12),2.4,3.6,.05,.3))}}}const ea=new W;function ri(n,e,t,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;ea.copy(e),ea[i]=0,ea.normalize();const c=.5*o/(o+a),u=1-ea.angleTo(n)/l;return Math.sign(ea[t])===1?u*c:a/(o+a)+c+c*(1-u)}class lo extends vn{constructor(e=1,t=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new W,c=new W,u=new W(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,y=new W,g=.5/o;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*s,h[p+1]=u.y*Math.sign(l.y)+c.y*s,h[p+2]=u.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:y.set(1,0,0),d[v+0]=ri(y,c,"z","y",s,i),d[v+1]=1-ri(y,c,"y","z",s,t);break;case 1:y.set(-1,0,0),d[v+0]=1-ri(y,c,"z","y",s,i),d[v+1]=1-ri(y,c,"y","z",s,t);break;case 2:y.set(0,1,0),d[v+0]=1-ri(y,c,"x","z",s,e),d[v+1]=ri(y,c,"z","x",s,i);break;case 3:y.set(0,-1,0),d[v+0]=1-ri(y,c,"x","z",s,e),d[v+1]=1-ri(y,c,"z","x",s,i);break;case 4:y.set(0,0,1),d[v+0]=1-ri(y,c,"x","y",s,e),d[v+1]=1-ri(y,c,"y","x",s,t);break;case 5:y.set(0,0,-1),d[v+0]=ri(y,c,"x","y",s,e),d[v+1]=1-ri(y,c,"y","x",s,t);break}}static fromJSON(e){return new lo(e.width,e.height,e.depth,e.segments,e.radius)}}function CR(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Zt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0;const h=[];for(let f=0;f<n.length;++f){const d=n[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(const u in s){const h=Jg(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let y=0;y<o[u].length;++y)d.push(o[u][y][f]);const m=Jg(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Jg(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new Vi(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){const y=u.getComponent(f,m);a.setComponent(f+h,m,y)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function zu(n,e,t){n.computeBoundingBox();const i=new W;n.boundingBox&&n.boundingBox.getSize(i);const r=n.getAttribute("position"),s=n.getAttribute("normal"),o=n.getAttribute("uv");for(let a=0;a<o.count;a+=1){const l=r.getX(a),c=r.getY(a),u=r.getZ(a),h=Math.abs(s.getX(a)),f=Math.abs(s.getY(a)),d=Math.abs(s.getZ(a));let m=l,y=c,g=i.y>i.x;h>f&&h>d?(m=u,g=i.y>i.z):f>d&&(y=u,g=i.z>i.x),o.setXY(a,(g?y:m)*e,(g?m:y)*t)}return n}class co{constructor(){this.piles=new Map}add(e,t,i=!0,r=0){const s=`${e.uuid} ${i?1:0} ${r}`;let o=this.piles.get(s);o||(o={material:e,shadow:i,order:r,parts:[]},this.piles.set(s,o)),o.parts.push(t.index?t.toNonIndexed():t)}bar(e,t,i,r,s,o,a,l=.31,c=.83,u=!0){const h=i-t,f=s-r,d=a-o,m=Math.min(.03,Math.min(h,f,d)*.3),y=u?new lo(h,f,d,1,m):new vn(h,f,d);y.translate((t+i)/2,(r+s)/2,(o+a)/2),this.add(e,zu(y,l,c))}pane(e,t,i,r,s,o,a,l){const c=new vn(i-t,s-r,a-o);c.translate((t+i)/2,(r+s)/2,(o+a)/2);const u=c.getAttribute("position"),h=c.getAttribute("uv");for(let f=0;f<h.count;f+=1)h.setXY(f,u.getX(f)*.24,u.getY(f)*.24);this.add(e,c,!1,l)}build(e,t=!0){const i=[];for(const{material:r,shadow:s,order:o,parts:a}of this.piles.values()){const l=CR(a),c=new Ot(l,r);c.castShadow=s&&t,c.receiveShadow=s,c.renderOrder=o,e.add(c),i.push(l)}return this.piles.clear(),i}}function Hu(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function qi(n,e,t,i,r){const s=new Float32Array(n*n),o=Hu(r);let a=.5,l=0,c=e,u=t;for(let h=0;h<i;h+=1){const f=new Float32Array(c*u);for(let d=0;d<f.length;d+=1)f[d]=o();for(let d=0;d<n;d+=1){const m=d/n*u,y=Math.floor(m)%u,g=(y+1)%u,p=m-Math.floor(m),v=p*p*(3-2*p);for(let M=0;M<n;M+=1){const _=M/n*c,E=Math.floor(_)%c,A=(E+1)%c,x=_-Math.floor(_),w=x*x*(3-2*x),N=f[y*c+E],R=f[y*c+A],O=f[g*c+E],U=f[g*c+A];s[d*n+M]+=a*(N+(R-N)*w+(O-N)*v+(N-R-O+U)*w*v)}}l+=a,a*=.5,c*=2,u*=2}for(let h=0;h<s.length;h+=1)s[h]/=l;return s}function Fo(n){return n.getContext("2d")}function hl(n,e,t=!0){const i=new Iw(n);return t&&(i.wrapS=Za,i.wrapT=Za),e&&(i.colorSpace=Yn),i.anisotropy=8,i}function Li(n,e,t,i){const r=n.canvas2d(e,e),s=Fo(r),o=s.createImageData(e,e);for(let a=0;a<e*e;a+=1){const[l,c,u]=i(a,a%e,Math.floor(a/e));o.data[a*4]=l,o.data[a*4+1]=c,o.data[a*4+2]=u,o.data[a*4+3]=255}return s.putImageData(o,0,0),hl(r,t)}const Xr=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t],Oo=n=>[n*255,n*255,n*255];function PR(n){const t=qi(256,4,64,2,5),i=qi(256,3,3,4,9);return{map:Li(n,256,!0,r=>Xr([250,246,238],[150,138,118],Math.min(1,Math.max(0,i[r]*1.7-.6))*.6+(t[r]-.5)*.13)),relief:Li(n,256,!1,r=>Oo(t[r]*.28+i[r]*.72))}}function LR(n){const t=qi(512,2,48,3,21),i=qi(512,2,5,3,33),r=(s,o)=>.5+.5*Math.sin(o/512*Math.PI*2*9+i[s]*16);return{map:Li(n,512,!0,(s,o,a)=>Xr([136,97,62],[66,44,28],r(s,a)*.55+t[s]*.45)),relief:Li(n,512,!1,(s,o,a)=>Oo(.4+r(s,a)*.2+t[s]*.4))}}function NR(n){const r=qi(512,5,5,5,41),s=qi(512,48,48,2,43),o=Hu(47),a=Array.from({length:6*4},()=>o()),l=(c,u,h)=>{const f=Math.floor(h/512*6),d=(u/512*4+f%2*.5+4)%4,m=d-Math.floor(d),y=h/512*6-f,g=Math.min(m*1.5,(1-m)*1.5,y,1-y)+(r[c]-.5)*.05;return[Math.min(1,Math.max(0,(g-.02)/.06)),f*4+Math.floor(d)]};return{map:Li(n,512,!0,(c,u,h)=>{const[f,d]=l(c,u,h),m=Xr([104,98,92],[160,148,132],r[c]*.7+a[d]*.3);return Xr([42,38,36],Xr(m,[80,74,68],s[c]*.5),f)}),relief:Li(n,512,!1,(c,u,h)=>Oo(l(c,u,h)[0]*.7+r[c]*.2+s[c]*.1))}}function IR(n){const t=qi(256,5,5,3,61),i=(r,s)=>t[(s+256)%256*256+(r+256)%256];return Li(n,256,!1,(r,s,o)=>{const a=(i(s-1,o)-i(s+1,o))*7,l=(i(s,o-1)-i(s,o+1))*7,c=Math.hypot(a,l,1);return[(a/c*.5+.5)*255,(l/c*.5+.5)*255,(1/c*.5+.5)*255]})}function DR(n,e){const r=n.canvas2d(256,96*e),s=Fo(r),o=s.createLinearGradient(0,0,256,0);o.addColorStop(0,"#13242a"),o.addColorStop(.5,"#1d343a"),o.addColorStop(1,"#13242a"),s.fillStyle=o,s.fillRect(0,0,256,r.height),s.font="700 38px Georgia, serif",s.textBaseline="middle";for(let a=0;a<=e;a+=1){const l=r.height-a*96;s.fillStyle="rgba(226, 190, 122, 0.78)",s.fillRect(0,l-2,256,4),a!==e&&(s.fillStyle="rgba(226, 190, 122, 0.4)",s.fillRect(0,l-96/2-1,30,2),s.fillRect(226,l-96/2-1,30,2),a>0&&(s.fillStyle="rgba(240, 214, 160, 0.92)",s.fillText(String(a),12,l-24)))}return hl(r,!0,!1)}const UR=["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"];function FR(n){const i=n.canvas2d(1024,1024),r=Fo(i),s=r.createRadialGradient(512,512*1.1,40,512,512,512);s.addColorStop(0,"#fff0c9"),s.addColorStop(.65,"#efcf8e"),s.addColorStop(1,"#a97a3c"),r.fillStyle=s,r.fillRect(0,0,1024,1024),r.strokeStyle="#2a1c10",r.fillStyle="#2a1c10",r.lineWidth=6;for(const o of[.95,.86,.55])r.beginPath(),r.arc(512,512,512*o,0,Math.PI*2),r.stroke();for(let o=0;o<60;o+=1){const a=o/60*Math.PI*2;r.lineWidth=o%5===0?14:5,r.beginPath(),r.moveTo(512+Math.sin(a)*512*.86,512-Math.cos(a)*512*.86),r.lineTo(512+Math.sin(a)*512*.95,512-Math.cos(a)*512*.95),r.stroke()}return r.font="700 104px Georgia, serif",r.textAlign="center",r.textBaseline="middle",UR.forEach((o,a)=>{const l=a/12*Math.PI*2;r.save(),r.translate(512+Math.sin(l)*512*.7,512-Math.cos(l)*512*.7),r.rotate(l),r.fillText(o,0,0),r.restore()}),hl(i,!0,!1)}function OR(n){const t=n.canvas2d(256,256),i=Fo(t),r=i.createImageData(256,256),s=qi(256,4,4,3,71);for(let o=0;o<256*256;o+=1){const a=o%256,l=Math.floor(o/256),c=(a+l)/256%1,u=Math.max(0,1-Math.abs(c-.3)/.09)*.75+Math.max(0,1-Math.abs(c-.46)/.025)*.5;r.data[o*4]=214,r.data[o*4+1]=240,r.data[o*4+2]=238,r.data[o*4+3]=12+s[o]*12+u*26}return i.putImageData(r,0,0),hl(t,!0)}function kR(n){const t=qi(256,3,6,5,83);return Li(n,256,!0,(i,r,s)=>{const o=1-s/256,a=Xr([255,226,170],[58,92,122],Math.min(1,o*1.25)),l=Math.min(1,Math.max(0,t[i]*3.2-1.45))*(.35+.65*Math.min(1,o*1.6));return Xr(a,Xr([255,214,160],[172,128,112],o),l*.85)})}function BR(n){const i=n.canvas2d(256,400),r=Fo(i);r.clearRect(0,0,256,400);const s=Hu(91);for(let o=-10;o<256;){const a=24+s()*34,l=60+s()*90,c=400-l;r.fillStyle="#0a0806",r.fillRect(o,c,a,l),r.beginPath(),r.moveTo(o-3,c),r.lineTo(o+a/2,c-12-s()*26),r.lineTo(o+a+3,c),r.fill(),r.fillRect(o+a*.7,c-22,6,24),r.fillStyle="#ffffff";for(let u=0;u<5;u+=1)for(let h=0;h<3;h+=1)s()>.62&&r.fillRect(o+6+h*(a/3.4),c+12+u*18,4,7);o+=a-1}return hl(i,!0,!1)}function gm(n){return Li(n,64,!1,(t,i,r)=>{const s=Math.min(1,Math.hypot(i-31.5,r-31.5)/31);return Oo(Math.pow(1-s,1.7))})}function zR(n){const t=qi(128,9,1,3,97),i=Li(n,128,!0,(r,s,o)=>{const a=Math.pow(Math.sin(s/127*Math.PI),1.6),l=o/127;return Oo(a*Math.pow(1-l,1.5)*Math.min(1,l*7)*(.45+t[r]*.7))});return i.wrapS=ui,i.wrapT=ui,i}function HR(n){const t=Li(n,64,!1,(i,r,s)=>{const o=1-s/63;return Oo(o*o*(3-2*o))});return t.wrapT=ui,t}const GR=`
uniform float uTime;
uniform float uRock;
uniform float uLean;
uniform float uSeed;
varying vec2 vPool;
varying float vUnder;
float lift(float x) {
  float s = x + uSeed;
  return (0.011 + 0.045 * uRock) * (sin(s * 4.1 + uTime * 2.1) * 0.6 + sin(s * 7.7 - uTime * 2.9) * 0.4) + x * uLean;
}
`,VR=`
uniform float uTime;
varying vec2 vPool;
varying float vUnder;
float weave(vec2 at) {
  vec2 p = mod(at * 6.2832, 6.2832) - 250.0;
  vec2 i = p;
  float c = 1.0;
  for (int n = 0; n < 3; n++) {
    float t = uTime * 0.55 * (1.0 - 3.5 / float(n + 1));
    i = p + vec2(cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + t) / 0.005), p.y / (cos(i.y + t) / 0.005)));
  }
  c = 1.17 - pow(c / 3.0, 1.4);
  return clamp(pow(abs(c), 8.0), 0.0, 1.4);
}
`;function qf(n,e,t,i){return n.onBeforeCompile=r=>{r.uniforms.uTime=e.time,r.uniforms.uRock=e.rock,r.uniforms.uLean=e.lean,r.uniforms.uSeed=e.seed,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
${GR}`).replace("#include <begin_vertex>",`
        vec3 transformed = vec3(position);
        float tall = length(modelMatrix[1].xyz);
        float crest = ${t?"step(0.5, position.y)":"1.0"};
        transformed.y += crest * lift(position.x) / tall;
        vUnder = ${t?"(1.0 - position.y) * tall":"0.0"};
        vPool = vec2(position.x + uSeed, position.y * tall + position.z * 0.6);`),i&&(r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
${VR}`).replace("#include <color_fragment>",`
        #include <color_fragment>
        float deep = clamp(vUnder / 3.6, 0.0, 1.0);
        diffuseColor.rgb *= mix(vec3(1.35, 1.2, 1.1), vec3(0.34, 0.5, 0.66), deep);
        diffuseColor.a = mix(diffuseColor.a - 0.14, diffuseColor.a + 0.14, deep);`).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        float net = weave(vPool * vec2(0.34, 0.27)) * 0.75 + weave(vPool * vec2(0.21, 0.4) + 0.37) * 0.45;
        totalEmissiveRadiance *= mix(1.5, 0.45, deep);
        totalEmissiveRadiance += vec3(0.3, 0.86, 0.76) * net * ${t?"0.34 * exp(-vUnder * 0.62)":"0.42"};
        totalEmissiveRadiance += vec3(0.32, 0.8, 0.74) * exp(-vUnder * 9.0) * ${t?"0.55":"0.0"};`))},n.customProgramCacheKey=()=>`tide ${t?1:0} ${i?1:0}`,n}class WR{constructor(e,t){this.rigs=[],this.time={value:0};for(let i=0;i<e;i+=1){const r={time:this.time,rock:{value:0},lean:{value:0},seed:{value:i*5.3}};this.rigs.push({rock:r.rock,lean:r.lean,body:qf(new Pn({color:2073517,emissive:740696,emissiveIntensity:.8,transparent:!0,opacity:.7,roughness:.12,normalMap:t,normalScale:new ue(.55,.55),depthWrite:!1}),r,!0,!0),skin:qf(new Pn({color:6475984,emissive:1139564,emissiveIntensity:.6,transparent:!0,opacity:.84,roughness:.06,normalMap:t,depthWrite:!1}),r,!1,!0),brim:qf(new Pn({color:13237236,emissive:9105638,emissiveIntensity:.75,roughness:.3,normalMap:t}),r,!1,!1)})}}tick(e){this.time.value=e}}const vm=6,XR=8;function YR(n){const e=new am;e.background=new Ge(1182985);const t=(s,o,a,l,c,u,h)=>{const f=new No({color:u,side:li});f.color.multiplyScalar(h);const d=new Ot(new Qn(l,c),f);d.position.set(s,o,a),d.lookAt(0,0,0),e.add(d)};t(-7,7,6,4,4,16761208,11),t(8,6,5,3,5,16756322,8),t(0,10,2,12,3,16767392,3.2),t(-5,3,12,2.6,7,16769716,3.4),t(5,3,12,2.6,7,9422040,2.6),t(0,0,13,22,3,5916212,1.6),t(0,-7,4,20,8,5911576,1.3);const i=new sl(n.renderer),r=i.fromScene(e,.04).texture;return i.dispose(),r}function qR(n){const e=PR(n),t=LR(n),i=NR(n),r=i.map.clone(),s=i.relief.clone();r.repeat.set(9,9),s.repeat.set(9,9);const o=IR(n);o.repeat.set(1.2,.8);const a=l=>new Pn(l);return{brass:a({color:14920021,map:e.map,bumpMap:e.relief,bumpScale:.35,metalness:.92,roughness:.36}),iron:a({color:5988452,map:e.map,bumpMap:e.relief,bumpScale:.45,metalness:.75,roughness:.5}),paint:a({color:10236708,map:e.map,bumpMap:e.relief,bumpScale:.4,metalness:.15,roughness:.45}),enamel:a({color:16773330,map:e.map,bumpMap:e.relief,bumpScale:.3,roughness:.4}),wood:a({color:16777215,map:t.map,bumpMap:t.relief,bumpScale:1.2,roughness:.62}),wall:a({color:9075308,map:r,bumpMap:s,bumpScale:2,roughness:.94}),stone:a({color:12167831,map:i.map,bumpMap:i.relief,bumpScale:1.2,roughness:.9}),gauge:a({color:16777215,map:DR(n,vm),roughness:.55,metalness:.1}),glass:a({color:16777215,map:OR(n),emissive:10475732,emissiveIntensity:.12,transparent:!0,roughness:.05,metalness:.1,depthWrite:!1}),pipe:a({color:2073517,emissive:742752,emissiveIntensity:.9,transparent:!0,opacity:.72,roughness:.12,normalMap:o,depthWrite:!1}),water:new WR(XR,o),drop:a({color:12450546,normalMap:o,emissive:7071968,emissiveIntensity:1.3,roughness:.2}),ghost:a({color:16766346,emissive:16754226,emissiveIntensity:1.1,roughness:.4}),under:a({color:328450,alphaMap:gm(n),transparent:!0,opacity:.8,roughness:1,envMapIntensity:0,depthWrite:!1}),ripples:o}}const Gu=1,$R=[-1];function Qg(n){return{water:n.chambers.map(e=>e.water),boats:n.boats??$R,drip:0}}function Wi(n,e,t){return t<0?n.entry:t>=n.chambers.length?n.exit:e.water[t]}const sr=n=>({next:null,block:n,dripped:!1});function Vu(n,e){const{leak:t}=n;if(!t)return!1;const i=t.chamber+t.to;return e[t.chamber]>t.crack&&e[i]<n.chambers[i].rim}function Cy(n,e,t,i){const{leak:r}=n;if(!r)return{next:{water:e,boats:t,drip:0},block:null,dripped:!1};if(i+1<r.every)return{next:{water:e,boats:t,drip:i+1},block:null,dripped:!1};if(!Vu(n,e))return{next:{water:e,boats:t,drip:0},block:null,dripped:!1};const s=r.chamber+r.to;return{next:{water:e.map((a,l)=>l===r.chamber?a-1:l===s?a+1:a),boats:t,drip:0},block:null,dripped:!0}}function Fc(n,e,t,i){const r=n.pipes[t];if(r.only!==void 0&&r.only!==i)return sr("oneway");const s=i>0?t:t+1,o=i>0?t+1:t,a=e.water[s]-r.bore,l=e.water[o]+r.bore;if(a<n.chambers[s].floor)return sr("dry");if(l>n.chambers[o].rim)return sr("full");if(e.boats.includes(s)&&a-n.chambers[s].floor<Gu)return sr("aground");const c=e.water.map((u,h)=>h===s?a:h===o?l:u);return Cy(n,c,e.boats,e.drip)}function ki(n,e,t){const i=e.boats[t],r=i+1,s=n.chambers.length;return i>=s?sr("gone"):i<0&&t>0&&e.boats[t-1]<0?sr("behind"):r<s&&e.boats.includes(r)?sr("taken"):Wi(n,e,i)!==Wi(n,e,r)?sr("uneven"):r<s&&e.water[r]-n.chambers[r].floor<Gu?sr("aground"):Cy(n,e.water,e.boats.map((o,a)=>a===t?r:o),e.drip)}function Py(n,e){return e.boats.every(t=>t>=n.chambers.length)}class jg{constructor(e){this.level=e,this.moves=0,this.past=[],this.state=Qg(e)}apply(e){this.past.push({state:this.state,moves:this.moves}),this.state=e,this.moves+=1}get canUndo(){return this.past.length>0}before(e){return e<1?this.state:e>this.past.length?null:this.past[this.past.length-e].state}undo(){const e=this.past.pop();return e?(this.state=e.state,this.moves=e.moves,!0):!1}restart(){return this.moves===0?!1:(this.past.push({state:this.state,moves:this.moves}),this.state=Qg(this.level),this.moves=0,!0)}}const sn=.7,ss=2.1,nn=.36,ta=1.75,$f=1.9,ev=34,Rt=1.5,wn=vm*sn,Wn=-.95,si=.5,Vt=-1.75,oc=Vt-.05,ac=wn+1.05,tv=n=>{const e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};class nv{constructor(e,t){this.level=e,this.materials=t,this.group=new Xt,this.waters=[],this.gates=[],this.valves=[],this.drops=[],this.ghosts=[],this.nozzle=null,this.made=[],this.fixed=new co,this.flow=0,this.count=e.chambers.length;const i=(e.boats??[-1]).filter(r=>r<0).length;this.mooring=ta+Math.max(0,i-1)*$f,this.width=this.mooring+ta+nn+this.count*(ss+nn),this.left=-this.width/2,this.box=this.keep(new vn(1,1,1)),this.canal(-1),e.chambers.forEach((r,s)=>this.chamber(s)),this.canal(this.count);for(let r=0;r<=this.count;r+=1)this.gate(r);e.pipes.forEach((r,s)=>this.valve(s,r)),this.spout=e.leak?this.leak(e.leak):null,this.buildDrops(),this.buildGhosts(),this.made.push(...this.fixed.build(this.group))}centre(e){return e<0?this.left+this.mooring-ta/2:e>=this.count?-this.left-ta/2:this.left+this.mooring+nn+e*(ss+nn)+ss/2}wallX(e){return this.left+this.mooring+nn/2+e*(ss+nn)}berth(e,t){const i=e.boats[t];return i<0?this.centre(i)-$f*e.boats.filter((r,s)=>s<t&&r<0).length:i>=this.count?this.centre(i)+$f*e.boats.filter((r,s)=>s>t&&r>=this.count).length:this.centre(i)}surfaceAt(e){for(let t=0;t<=this.count;t+=1){const i=this.wallX(t);if(e<i-.4)return this.waters[t].level;if(e<i+.4){const r=tv((e-i+.4)/.8);return this.waters[t].level*(1-r)+this.waters[t+1].level*r}}return this.waters[this.count+1].level}snap(e){this.waters.forEach((t,i)=>{t.level=Wi(this.level,e,i-1)*sn,t.rock=0,t.flash=0,t.alarm=0})}pour(e,t){const i=this.valves[e];i.aim+=t*Math.PI*-.75;for(const r of i.arrows)r.way===t&&(r.press=1);for(const r of[this.waters[e+1],this.waters[e+2]])r.rock=1;this.waters[t>0?e+2:e+1].flash=1,this.waters[t>0?e+1:e+2].flash=.35,this.drops.forEach((r,s)=>{r.valve=e,r.way=t,r.age=-s*.045})}knock(e,t){this.valves[e].jolt=1,this.waters[t+1].alarm=1}bar(e){this.gates[e].alarm=1,this.waters[e].alarm=1,this.waters[e+1].alarm=1}dripped(e){const t=this.waters[e+1];t.flash=1,t.rock=Math.max(t.rock,.7)}stir(e,t){for(let i=0;i<this.waters.length;i+=1)if(!(i<=this.count&&e>this.wallX(i))){this.waters[i].rock=Math.max(this.waters[i].rock,t);return}}ripple(){for(const e of this.waters)e.rock=Math.max(e.rock,.5),e.flash=Math.max(e.flash,.5)}update(e,t,i){const{state:r,valve:s,way:o,preview:a,boats:l,still:c}=i;let u=0;this.materials.water.tick(c?0:t),this.waters.forEach((d,m)=>{const y=Wi(this.level,r,m-1)*sn;u=Math.max(u,Math.abs(y-d.level)),d.level+=(y-d.level)*(1-Math.exp(-e*6)),d.rock*=Math.exp(-e*1.7),d.rig.rock.value=c?0:d.rock,d.rig.lean.value=c||d.still?0:Math.sin(t*7+m)*.045*d.rock;const g=d.level-d.bed>.03;d.body.visible=g,d.skin.visible=g,d.brim.visible=g,d.body.scale.y=Math.max(.001,d.level-d.bed),d.skin.position.y=d.level,d.brim.position.y=d.level-.012,d.flash*=Math.exp(-e*3.4),d.alarm*=Math.exp(-e*2.6);const p=Math.min(1,d.alarm*1.4),{brim:v}=d.rig;v.emissive.setRGB(.25+p*.75,.87-p*.75,.79-p*.72),v.emissiveIntensity=.75+(c?.5:2.2)*Math.max(d.flash,d.alarm),d.brim.scale.y=1+(c?0:1.6)*Math.max(d.flash,d.alarm)}),this.flow=Math.min(1,u/sn),this.gates.forEach((d,m)=>{const y=r.boats.some((v,M)=>v+1===m&&ki(this.level,r,M).next!==null),g=l.some(v=>Math.abs(v-d.x)<1.05),p=y||g?1:0;d.open+=(p-d.open)*(1-Math.exp(-e*7)),d.leaf.rotation.y=d.open*Math.PI*.49,d.arm.rotation.z=d.open*.95,d.lamp.emissive.setRGB(.75-d.open*.7,.03+d.open*.87,.015+d.open*.4),d.alarm*=Math.exp(-e*2.6),d.lamp.emissiveIntensity=.8+d.open*1.2+d.alarm*(c?.8:4)}),this.valves.forEach((d,m)=>{d.turn+=(d.aim-d.turn)*(1-Math.exp(-e*7)),d.jolt=Math.max(0,d.jolt-e*3.2),d.wheel.rotation.z=d.turn+(c?0:Math.sin(d.jolt*22)*d.jolt*.16),d.arrows.forEach(y=>{const g=m===s&&y.way===o;y.press*=Math.exp(-e*6),y.glow+=((g?1:0)-y.glow)*(1-Math.exp(-e*16));const p=g&&a!==null&&a.next===null;y.material.color.set(p?11022879:15250790),y.material.emissive.setRGB(1,p?.12:.4,p?.06:.05),y.material.emissiveIntensity=.12+y.glow*(p?.4:.85+(c?0:Math.sin(t*5)*.18))+y.press*(c?.4:2.4),y.group.scale.setScalar(1+y.glow*.28),y.group.position.z=si+.42+y.glow*.08,y.group.position.x=d.wheel.position.x+y.way*(.68+(c?0:y.press*.14))})});const h=a===null?null:a.next;this.ghosts.forEach((d,m)=>{d.visible=h!==null&&h.water[m]!==r.water[m],h!==null&&(d.position.y=h.water[m]*sn)});const f=Vu(this.level,r.water);this.nozzle&&(this.nozzle.emissiveIntensity=f?.5+r.drip*.45:.05);for(const d of this.drops){if(d.age>1){d.mesh.visible=!1;continue}d.age+=e*1.7,d.mesh.visible=d.age>0&&d.age<1,d.mesh.visible&&this.valves[d.valve].curve.getPoint(tv(d.way>0?d.age:1-d.age),d.mesh.position)}}dispose(){this.group.removeFromParent();for(const e of this.made)e.dispose()}keep(e){return this.made.push(e),e}add(e,t,i,r,s,o=this.group,a=!0){const l=new Ot(e,t);return l.position.set(i,r,s),l.castShadow=a,l.receiveShadow=a,o.add(l),l}fix(e,t,i,r,s,o=0,a=!0,l=0){const c=e.clone();o!==0&&c.rotateZ(o),this.fixed.add(t,c.translate(i,r,s),a,l)}patch(e,t,i,r){this.fix(new Qn(i,r).rotateX(-Math.PI/2),this.materials.under,e,Vt+.012,t,0,!1,1)}masonry(e,t,i,r,s,o){const a=new vn(t-e,r-i,o-s);a.translate((e+t)/2,(i+r)/2,(s+o)/2);const l=a.getAttribute("position"),c=a.getAttribute("uv"),u=a.getAttribute("normal");for(let h=0;h<c.count;h+=1){const f=Math.abs(u.getX(h))>.5,d=Math.abs(u.getY(h))>.5;c.setXY(h,(f?l.getZ(h):l.getX(h))*.32,(d?l.getZ(h):l.getY(h))*.32)}this.fixed.add(this.materials.stone,a)}water(e,t,i,r,s){const o=t-e,a=(e+t)/2,l=Math.ceil(o/.13),c=this.materials.water.rigs[this.waters.length],u=this.keep(new vn(o,1,Rt-.08,l,1,1).translate(0,.5,0)),h=u.getAttribute("uv");for(let g=0;g<h.count;g+=1)h.setX(g,h.getX(g)*o*.4);const f=this.add(u,c.body,a,i,0,this.group,!1);f.renderOrder=2;const d=this.keep(new Qn(o,Rt-.08,l,1).rotateX(-Math.PI/2)),m=this.add(d,c.skin,a,r,0,this.group,!1);m.renderOrder=3;const y=this.add(this.keep(new vn(o,.035,.03,l,1,1)),c.brim,a,r,Rt/2-.03,this.group,!1);for(const g of[f,m,y])g.frustumCulled=!1;this.waters.push({body:f,skin:m,brim:y,rig:c,still:s,bed:i,level:r,rock:0,flash:0,alarm:0})}canal(e){const{brass:t,glass:i,iron:r}=this.materials,s=e<0,o=s?this.left+this.mooring:-this.left-ta,a=s?o-ev:o+ev,l=Math.min(o,a),c=Math.max(o,a),u=(s?this.level.entry:this.level.exit)*sn,h=u-1.15,f=Math.max(Vt+.02,h-.42);this.masonry(l,c,f,h,-Rt/2-.12,Rt/2+.12),this.water(l,c,h,u,!0),this.fixed.pane(i,l,c,h,u,Rt/2,Rt/2+.04,4),this.fixed.bar(t,l,c,u+.28,u+.38,-Rt/2-.1,-Rt/2+.03),this.fixed.bar(t,l,c,f-.06,f+.05,Rt/2+.06,Rt/2+.2);const d=s?-3.4:3.4;for(let m=0;m<10;m+=1){const y=o+d*(m+.42);f>Vt+.3&&(this.patch(y,.05,1.5,2.3),this.fixed.bar(r,y-.16,y+.16,Vt,f,-.5,.5),this.fixed.bar(t,y-.26,y+.26,Vt,Vt+.14,-.6,.6),this.fixed.bar(t,y-.26,y+.26,f-.2,f-.06,-.6,.6)),this.fixed.bar(t,y-.05,y+.05,h,u-.06,Rt/2,Rt/2+.1),this.fixed.bar(t,y-.05,y+.05,h,u+.32,-Rt/2-.1,-Rt/2)}}chamber(e){const{brass:t,glass:i,gauge:r}=this.materials,{floor:s,rim:o,water:a}=this.level.chambers[e],l=this.centre(e)-ss/2,c=l+ss,u=s*sn,h=o*sn,f=-Rt/2,d=Rt/2;s>0&&this.masonry(l-nn/2,c+nn/2,0,u,f,d);const m=new Qn(ss+nn,h-u),y=m.getAttribute("uv");for(let g=0;g<y.count;g+=1)y.setY(g,(s+y.getY(g)*(o-s))/vm);this.fix(m,r,this.centre(e),(u+h)/2,f-.02),this.fixed.bar(t,l-nn/2,c+nn/2,u,h,f-.12,f-.04),this.water(l-nn/2,c+nn/2,u,a*sn,!1),this.fixed.pane(i,l,c,u,h,d,d+.04,4);for(const g of[d+.03,f-.08])this.fixed.bar(t,l,c,h,h+.13,g-.07,g+.07),this.fixed.bar(t,l,c,u-.05,u+.05,g-.06,g+.08);this.fixed.bar(t,l-nn/2,c+nn/2,-.24,0,f-.16,d+.18),this.fixed.bar(t,l-nn/2,c+nn/2,-.32,-.24,f-.22,d+.24)}gate(e){const{brass:t,iron:i,glass:r,paint:s}=this.materials,o=this.wallX(e),a=-Rt/2,l=Rt/2,c=zu(new lo(.2,wn+.45,.2,2,.04),.31,.83),u=new An(.14,18,12);for(const v of[l+.07,a-.1])this.fix(c,t,o,wn/2+.1,v),this.fix(u,t,o,wn+.42,v);this.patch(o,-.3,1.2,1.9),this.fixed.bar(i,o-.13,o+.13,Vt,-.3,-.62,.02),this.fixed.bar(t,o-.24,o+.24,Vt,Vt+.12,-.75,.15);const h=new Xt;h.position.set(o,0,a+.02),this.group.add(h);const f=Rt-.12;this.add(this.box,r,0,wn/2,f/2,h,!1).scale.set(.05,wn,f);const m=new co;for(const[v,M,_,E]of[[wn/2,.04,wn,.08],[wn/2,f-.05,wn,.1],[.05,f/2,.1,f],[wn-.05,f/2,.1,f],[wn/2,f/2,.08,f]])m.bar(i,-.045,.045,v-_/2,v+_/2,M-E/2,M+E/2);this.made.push(...m.build(h));const y=this.keep(new Pn({color:1708560,emissive:16722452,roughness:.25}));this.add(this.keep(new Ut(.115,.115,.09,20).rotateX(Math.PI/2)),y,o,wn+.14,l+.2),this.fix(new Wr(.125,.026,8,24),t,o,wn+.14,l+.24);const g=new Xt;g.position.set(o,wn+.42,l+.17),this.group.add(g),this.add(this.box,s,.34,0,0,g).scale.set(.5,.13,.035),this.gates.push({leaf:h,arm:g,lamp:y,x:o,open:0,alarm:0})}valve(e,t){const{bore:i}=t,{brass:r,glass:s,paint:o,iron:a}=this.materials,l=this.wallX(e+1),c=this.centre(e)+.48,u=this.centre(e+1)-.48,h=i>1?.19:.12,f=(v,M)=>new W(v,M,si),d=new Hd([f(c,-.2),f(c,-.55),f(c+.1,Wn+.1),f(c+.32,Wn),f(l,Wn),f(u-.32,Wn),f(u-.1,Wn+.1),f(u,-.55),f(u,-.2)],!1,"catmullrom",.4);this.fix(new Pa(d,56,h,14),s,0,0,0,0,!1,4),this.fix(new Pa(d,56,h*.8,12),this.materials.pipe,0,0,0,0,!1,2);const m=new Ut(h+.06,h+.06,.13,22);for(const v of[c,u])this.fix(m,r,v,-.38,si);for(const v of[c+.34,u-.34])this.fix(m,r,v,Wn,si,Math.PI/2);this.fix(new Ut(h+.13,h+.13,.42,24),r,l,Wn,si,Math.PI/2),this.patch(l,si,1.7,.9);const y=new Xt;y.position.set(l,Wn,si+.5),this.group.add(y);const g=new co;g.add(a,new Ut(.05,.05,.5,12).rotateX(Math.PI/2).translate(0,0,-.2)),g.add(o,new Wr(.34,.052,12,40)),g.add(r,new An(.1,16,12).translate(0,0,.02));for(let v=0;v<5;v+=1)g.add(o,new lo(.34,.06,.05,1,.015).translate(.17,0,0).rotateZ(v/5*Math.PI*2));this.made.push(...g.build(y));const p=[];t.only!==1&&p.push(this.arrow(l,-1,i)),t.only!==-1&&p.push(this.arrow(l,1,i)),t.only!==void 0&&this.oneWay(l,t.only,h),this.valves.push({wheel:y,turn:0,aim:0,jolt:0,arrows:p,curve:d})}arrow(e,t,i){const r=new Xt;r.position.set(e+t*.68,Wn,si+.42),t<0&&(r.rotation.z=Math.PI),this.group.add(r);const s=this.keep(this.materials.brass.clone());s.color.set(15250790),s.metalness=.5;const o=new Io([new ue(-.16,-.24),new ue(.2,0),new ue(-.16,.24),new ue(-.07,0)]),a=this.keep(new Eo(o,{depth:.06,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:2}));for(let l=0;l<i;l+=1)this.add(a,s,(l-(i-1)/2)*.23,0,0,r);return{group:r,material:s,way:t,glow:0,press:0}}oneWay(e,t,i){const{brass:r,paint:s,enamel:o}=this.materials,a=e-t*.68;this.fix(new lo(.34,i*2+.3,i*2+.24,2,.05),r,a,Wn,si),this.fix(new Ut(.25,.25,.07,30).rotateX(Math.PI/2),s,a,Wn,si+.42),this.fix(new Wr(.255,.028,8,32),r,a,Wn,si+.45),this.fix(new vn(.32,.1,.03),o,a,Wn,si+.47)}leak(e){const{brass:t,iron:i}=this.materials,r=this.wallX(e.to>0?e.chamber+1:e.chamber),s=e.crack*sn+.07,o=Rt/2+.23,a=(u,h,f=0)=>new W(r+e.to*u,s+h,o+f),l=new Hd([a(-.52,0,-.3),a(-.5,0,-.1),a(-.36,.01),a(0,.02),a(.36,.02),a(.5,-.04),a(.53,-.2)],!1,"catmullrom",.4);this.fix(new Pa(l,40,.062,12),t,0,0,0),this.fix(new Ut(.17,.17,.05,24).rotateX(Math.PI/2),i,r-e.to*.52,s,Rt/2+.06),this.fix(new Ut(.095,.075,.1,18),t,r+e.to*.53,s-.2,o);const c=this.keep(new Pn({color:1858146,emissive:7071968,emissiveIntensity:.1,roughness:.25}));return this.add(this.keep(new An(.062,14,10)),c,r+e.to*.53,s-.25,o),this.nozzle=c,{x:r+e.to*.53,y:s-.3,into:e.chamber+e.to}}buildDrops(){const e=this.keep(new An(.065,10,8));for(let t=0;t<12;t+=1){const i=this.add(e,this.materials.drop,0,0,0,this.group,!1);i.visible=!1,this.drops.push({mesh:i,valve:0,way:1,age:2})}}buildGhosts(){for(let e=0;e<this.count;e+=1){const t=new Xt;for(let i=0;i<6;i+=1)this.add(this.box,this.materials.ghost,(i-2.5)*.31,0,0,t,!1).scale.set(.17,.05,.03);t.position.set(this.centre(e),0,Rt/2+.1),t.visible=!1,this.group.add(t),this.ghosts.push(t)}}}const KR=.09;function ZR(n,e){const t=new Xt,i=new Xt;i.scale.setScalar(1.22),t.add(i);const r=(U,k,D,X,Y,I=i)=>{const P=new Ot(U,k);return P.position.set(D,X,Y),P.castShadow=!0,P.receiveShadow=!0,I.add(P),P},s=new co,o=(U,k,D,X,Y)=>s.add(k,U.translate(D,X,Y)),a=(U,k,D)=>{const X=new vn(U,k,D,20,4,6),Y=X.getAttribute("position");for(let I=0;I<Y.count;I+=1){const P=Y.getX(I)/(U/2),C=Math.max(0,Y.getY(I)/k+.5),L=P>0?1-Math.pow(P,2.6)*.94:1-Math.pow(-P,4)*.35;Y.setZ(I,Y.getZ(I)*L*(.55+.45*Math.sqrt(C))),Y.setX(I,Y.getX(I)*(.84+.16*C)),Y.setY(I,Y.getY(I)+P*P*.09*C+(P>0?Math.pow(P,3)*.05*C:0))}return X.computeVertexNormals(),X},l=U=>new Pn({color:U,map:n.brass.map,bumpMap:n.brass.bumpMap,bumpScale:.3,roughness:.45}),c=l(e.hull),u=l(e.trim);o(a(1.36,.38,.72),c,0,.03,0),o(a(1.38,.1,.66),l(e.keel),0,-.1,0),o(a(1.4,.07,.78),u,0,.23,0),o(new vn(.5,.26,.42),c,-.2,.38,0),o(new vn(.6,.05,.52),u,-.2,.53,0);for(const U of[-.32,-.08])o(new Ut(.065,.065,.44,16).rotateX(Math.PI/2),n.brass,U,.4,0);o(new Ut(.05,.06,.3,14),n.brass,-.22,.7,0),o(new Ut(.018,.022,.86,10),n.brass,.2,.64,0);const h=new Pn({color:2759176,emissive:16757066,emissiveIntensity:2.4,roughness:.4});r(new An(.075,16,12),h,.5,.45,0),o(new Ut(.06,.08,.05,12),n.brass,.5,.36,0),o(new cm(.09,.07,12),n.brass,.5,.55,0);const f=new mu(16758118,2.2,3.6,1.8);f.position.set(.5,.5,.35),t.add(f);const d=new Qn(.4,.2,10,1),m=d.getAttribute("position");for(let U=0;U<m.count;U+=1)m.setY(U,m.getY(U)*(.5-m.getX(U)/.4));d.translate(.2,0,0);const y=u.clone();y.side=li;const g=r(d,y,.2,.98,0);g.rotation.y=Math.PI;const p=new Xt;p.position.set(-.56,.26,0),p.scale.setScalar(1.35),i.add(p);const v=l(e.coat),M=l(14260844);r(new hu(.085,.13,6,14),v,0,.13,0,p),r(new Wr(.062,.026,8,18).rotateX(Math.PI/2),u,0,.245,0,p);const _=new Xt;_.position.set(0,.27,0),p.add(_),r(new An(.075,18,14),M,0,.055,0,_),r(new An(.018,8,6),M,.075,.05,0,_),r(new Ut(.084,.076,.06,18),v,-.006,.12,0,_),r(new Ut(.055,.055,.014,16).scale(1.3,1,1),l(1447962),.05,.094,0,_);const E=[1,-1].map(U=>{const k=new Xt;return k.position.set(0,.2,U*.09),p.add(k),r(new hu(.03,.13,4,10),v,0,-.075,0,k),r(new An(.032,10,8),M,0,-.17,0,k),k});o(new Ut(.013,.016,.3,8).rotateZ(1.1),n.brass,-.6,.33,.1),s.build(i);let A=0,x=0,w=0,N=0,R=1,O=!0;return{group:t,show(U){O=U,i.visible=U,U||(f.intensity=0)},hop(){w=1},cheer(){A=1},nudge(){N=1},update(U,k,D,X,Y){if(!O)return;w=Math.max(0,w-U*1.7),N=Math.max(0,N-U*2.6),R+=((X?1:.35)-R)*(1-Math.exp(-U*9));const I=Y?w*.5:w*w*2;h.emissiveIntensity=.6+R*1.8+I,f.intensity=R*2.2+I*2,x+=(D*.035-x)*(1-Math.exp(-U*5));const P=Y?0:Math.abs(Math.sin(w*Math.PI*2))*w*.16;i.position.x=Y?0:Math.sin(N*Math.PI)*.22,i.rotation.z=Y?0:x+Math.sin(k*1.5)*.018-Math.sin(N*Math.PI*2)*.07,i.rotation.x=Y?0:Math.sin(k*1.1+1)*.03+Math.sin(w*14)*w*.08,i.position.y=KR+P+(Y?0:Math.sin(k*1.9)*.012),A=Math.max(0,A-U*.42);const C=Math.min(1,A*4),L=Math.min(1,w*3),H=Y?0:Math.sin(k*13)*.28;if(E[0].rotation.z=.35+Math.max(C,L)*(2.35+H),E[1].rotation.z=.35+C*(2.5-H),_.rotation.y=Y?0:Math.sin(k*.6+e.coat)*.35*(1-L)-L*.9,_.rotation.z=-Math.min(1,N*2)*.3,p.position.y=.26+(Y?0:Math.abs(Math.sin(k*8))*C*.07+Math.sin(k*2.2)*.004),!Y){for(let se=0;se<m.count;se+=1)m.setZ(se,Math.sin(k*6-m.getX(se)*14)*.13*m.getX(se));m.needsUpdate=!0,f.intensity+=R*(Math.sin(k*9)*.12+Math.sin(k*23)*.08)}}}}const iv=.5,JR=.34,QR=.16,jR=.24;class eC{constructor(){this.index=0,this.picks=[{valve:0,way:-1}],this.leaning=0,this.wait=0,this.dragged=0}reset(e){this.picks=[],e.forEach((t,i)=>{t.only!==1&&this.picks.push({valve:i,way:-1}),t.only!==-1&&this.picks.push({valve:i,way:1})}),this.index=0,this.leaning=0,this.dragged=0}get valve(){return this.picks[this.index].valve}get way(){return this.picks[this.index].way}update(e,t){let i=0;const r=t.move.x>iv?1:t.move.x<-iv?-1:0;r!==this.leaning?(this.leaning=r,this.wait=JR,i+=r):r!==0&&(this.wait-=e,this.wait<=0&&(this.wait=QR,i+=r)),this.dragged=this.dragged*Math.exp(-e*2.5)+t.look.x,Math.abs(this.dragged)>jR&&(i+=Math.sign(this.dragged),this.dragged=0);const s=this.index;return this.index=Math.min(this.picks.length-1,Math.max(0,this.index+i)),this.index!==s}}const lc=110,Kf=160,Zf=7.5;class tC{constructor(e,t,i){this.kit=e,this.glows=[],this.tint=new Ge,this.nextGlow=0,this.lit=!0,this.drops=[],this.lamp=new mu(16777215,0,6,1.6),this.dummy=new qt,this.next=0,this.power=0,this.busy=!0,this.mesh=new ug(new An(1,8,6),i.drop,lc),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(G0);for(let s=0;s<lc;s+=1)this.drops.push({x:0,y:0,z:0,vx:0,vy:0,age:1,life:1,size:0});const r=new No({map:gm(e),transparent:!0,blending:_o,depthWrite:!1,fog:!1});this.haze=new ug(new Qn(1,1),r,Kf),this.haze.frustumCulled=!1,this.haze.renderOrder=6,this.haze.instanceMatrix.setUsage(G0);for(let s=0;s<Kf;s+=1)this.glows.push({x:0,y:0,z:0,vx:0,vy:0,fall:0,age:1,life:1,from:0,to:0,r:0,g:0,b:0}),this.haze.setColorAt(s,this.tint.setRGB(0,0,0));t.add(this.mesh,this.haze,this.lamp)}splash(e,t,i,r,s){if(this.kit.reducedMotion)return;const o=this.kit.quality==="low"?Math.ceil(i/2):i;for(let a=0;a<o;a+=1){const l=this.drops[this.next];this.next=(this.next+1)%lc;const c=Math.random()*2-1;l.x=e+c*r,l.y=t,l.z=.2+Math.random()*.55,l.vx=c*.8,l.vy=s*(.55+Math.random()*.6),l.age=-Math.random()*.08,l.life=2*l.vy/Zf,l.size=.022+Math.random()*.034}this.busy=!0}drip(e,t,i){if(this.kit.reducedMotion||t-i<.05)return;const r=this.drops[this.next];this.next=(this.next+1)%lc,r.x=e,r.y=t,r.z=.98,r.vx=0,r.vy=0,r.age=0,r.life=Math.sqrt(2*(t-i)/Zf),r.size=.05,this.busy=!0}glow(e,t,i,r,s,o,a,l,c,u,h,f,d=0){const m=this.glows[this.nextGlow];this.nextGlow=(this.nextGlow+1)%Kf,Object.assign(m,{x:e,y:t,z:i,vx:r,vy:s,fall:o,age:-d,life:a,from:l,to:c,r:u,g:h,b:f}),this.lit=!0}few(e){return this.kit.reducedMotion?0:this.kit.quality==="low"?Math.ceil(e/2):e}steam(e,t,i,r,s=0){for(let o=this.few(r);o>0;o-=1)this.glow(e,t,i,s+(Math.random()-.5)*.3,.5+Math.random()*.5,-.12,1.1+Math.random()*.8,.12,.6+Math.random()*.4,.17,.155,.135,o*.06)}bubbles(e,t,i,r){const s=i-t;if(!(s<.1))for(let o=this.few(r);o>0;o-=1){const a=1.2+Math.random()*1.1,l=.05+Math.random()*.07;this.glow(e+(Math.random()-.5)*.3,t,.62,(Math.random()-.5)*.35,a,0,s/a,l,l*1.4,.3,.6,.56,o*.05)}}sparks(e,t,i,r=0){for(let s=this.few(i);s>0;s-=1){const o=Math.random()*Math.PI*2,a=1.2+Math.random()*2.6;this.glow(e,t,.5,Math.cos(o)*a,Math.sin(o)*a+1.3,2.8,.9+Math.random()*.8,.17,.05,2.4,1.35,.45,r+Math.random()*.08)}}flash(e,t,i,r){this.kit.reducedMotion||(this.lamp.position.set(e,t,1.9),this.lamp.color.set(i),this.power=r)}update(e){this.power*=Math.exp(-e*5),this.lamp.intensity=this.power<.02?0:this.power,this.drift(e),this.busy&&(this.busy=!1,this.drops.forEach((t,i)=>{const r=t.age<t.life;r&&(this.busy=!0,t.age+=e,t.age>0&&(t.vy-=Zf*e,t.x+=t.vx*e,t.y+=t.vy*e)),this.dummy.position.set(t.x,t.y,t.z),this.dummy.scale.setScalar(r&&t.age>0?t.size:0),this.dummy.updateMatrix(),this.mesh.setMatrixAt(i,this.dummy.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0)}drift(e){this.lit&&(this.lit=!1,this.glows.forEach((t,i)=>{let r=0,s=0;if(t.age<t.life&&(this.lit=!0,t.age+=e,t.age>0)){t.vy-=t.fall*e,t.x+=t.vx*e,t.y+=t.vy*e;const o=Math.min(1,t.age/t.life);r=t.from+(t.to-t.from)*o,s=Math.min(1,o*8)*(1-o)}this.dummy.position.set(t.x,t.y,t.z),this.dummy.scale.setScalar(r),this.dummy.updateMatrix(),this.haze.setMatrixAt(i,this.dummy.matrix),this.haze.setColorAt(i,this.tint.setRGB(t.r*s,t.g*s,t.b*s))}),this.haze.instanceMatrix.needsUpdate=!0,this.haze.instanceColor&&(this.haze.instanceColor.needsUpdate=!0))}}const Mi=[{name:"First Water",lesson:"Raise the left chamber to 4, level with the canal, and the gate opens.",entry:4,exit:5,chambers:[{floor:0,rim:6,water:2},{floor:0,rim:6,water:4}],pipes:[{bore:1}],par:8},{name:"The High Shelf",lesson:"The wide pipe moves two marks a turn. The boat needs one mark of water under it.",entry:5,exit:5,chambers:[{floor:0,rim:6,water:2},{floor:2,rim:4,water:4},{floor:1,rim:6,water:3}],pipes:[{bore:1},{bore:2}],par:13},{name:"No Way Back",lesson:"The red sign is a one-way gate. Water you take from the last chamber can never go back.",entry:5,exit:5,chambers:[{floor:0,rim:6,water:0},{floor:0,rim:6,water:5},{floor:0,rim:6,water:6}],pipes:[{bore:1},{bore:1,only:-1}],par:14},{name:"Dead Level",lesson:"Two one-way gates, and both run into the shelf. Look at the exit before you turn a valve.",entry:5,exit:3,chambers:[{floor:0,rim:6,water:0},{floor:0,rim:6,water:6},{floor:1,rim:5,water:1},{floor:0,rim:6,water:3}],pipes:[{bore:1},{bore:2,only:1},{bore:1,only:-1}],par:15},{name:"The Slow Leak",lesson:"The last chamber leaks. After every third move, one mark runs left through the spout.",entry:3,exit:4,chambers:[{floor:0,rim:6,water:0},{floor:0,rim:6,water:0},{floor:0,rim:6,water:4}],pipes:[{bore:1},{bore:2}],leak:{chamber:2,to:-1,every:3,crack:1},par:17},{name:"Against the Gate",lesson:"The last pipe only runs left. The leak runs right, from the shelf, and stops at 2.",entry:4,exit:4,chambers:[{floor:0,rim:6,water:2},{floor:0,rim:6,water:0},{floor:1,rim:5,water:1},{floor:0,rim:6,water:3}],pipes:[{bore:1},{bore:2},{bore:1,only:-1}],leak:{chamber:2,to:1,every:3,crack:2},par:19},{name:"Two Lanterns",lesson:"Two boats, and both must get out. Press Call to change which one you sail.",entry:4,exit:5,chambers:[{floor:0,rim:6,water:0},{floor:0,rim:6,water:4},{floor:0,rim:6,water:2},{floor:0,rim:6,water:5}],pipes:[{bore:1},{bore:1,only:-1},{bore:1}],boats:[2,-1],par:22},{name:"Full Tide",lesson:"Both boats start in the canal. Every piece you have met is here.",entry:5,exit:4,chambers:[{floor:0,rim:6,water:1},{floor:1,rim:6,water:5},{floor:0,rim:6,water:3},{floor:2,rim:6,water:2}],pipes:[{bore:1},{bore:1,only:-1},{bore:2}],leak:{chamber:1,to:1,every:3,crack:2},boats:[-1,-1],par:27}],Ly=40,rv=30,Jf=.085,Qf=.8;class nC{constructor(){this.camera=new qn(rv,16/9,1,160),this.frame={scale:60,x:0,y:0},this.settled=!1,this.point=new W,this.width=1,this.height=1}jump(){this.settled=!1}get across(){return this.width/this.frame.scale}heightOf(e,t){const i=this.distance(),r=(i+(Qf-t))/i,s=(ac+oc)/2+Math.sin(Jf)*i,o=(ac+oc)/2+(this.frame.y-e)/this.frame.scale;return s+(o-s)*r}distance(){return this.height/2/Math.tan(cw.degToRad(rv/2))/this.frame.scale}update(e,t,i,r,s){this.width=t.width,this.height=t.height;const o=t.shape==="upright"?8:20,a=t.touch?8:Ly,l=Math.max(40,i.right-i.left-o*2),c=Math.max(40,i.bottom-i.top-a-12),h={scale:Math.min(l/r,c/(ac-oc),120),x:(i.left+i.right)/2,y:i.top+6+c/2},f=this.settled?1-Math.exp(-e*4):1;this.settled=!0;const d=this.frame;this.frame={scale:d.scale+(h.scale-d.scale)*f,x:d.x+(h.x-d.x)*f,y:d.y+(h.y-d.y)*f};const m=this.distance(),y=(ac+oc)/2;this.camera.position.set(0,y+Math.sin(Jf)*m,Qf+Math.cos(Jf)*m),this.camera.lookAt(0,y,Qf),this.camera.setViewOffset(this.width,this.height,this.width/2-this.frame.x,this.height/2-this.frame.y,this.width,this.height),this.camera.updateMatrixWorld(),s.near=m+1,s.far=m+26}project(e,t,i){return this.point.set(e,t,i).project(this.camera),{x:(this.point.x*.5+.5)*this.width,y:(.5-this.point.y*.5)*this.height}}}const ha="#f6ead2",da="#efb64f",qd="#11181a",Hs="#8ff0c4",sv="#8fe6f0",cc="rgba(12, 17, 19, 0.9)",iC="rgba(239, 182, 79, 0.55)",na='ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';function rC(n){const e=n.device==="gamepad";return[{keys:e?"Stick":"A D",text:"Pick arrow",tone:"plain"},{keys:e?"RT":"F",text:"Turn valve",tone:"plain"},{keys:e?"A":"Space",text:"Sail",tone:n.open?"bright":"faint"},{keys:e?"LT":"G",text:"Call boat",tone:"plain"},{keys:e?"B":"Shift",text:"Undo",tone:n.canUndo?"plain":"faint"},{keys:e?"X":"E",text:"Restart",tone:n.canRestart?"plain":"faint"}]}class sC{constructor(e){this.canvas=e,this.ctx=Fo(e)}clear(){this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height)}draw(e,t,i,r){if(this.clear(),!r.live)return;const{ctx:s}=this,{free:o}=e;s.save(),s.beginPath(),s.rect(o.left,o.top,o.right-o.left,o.bottom-o.top),s.clip(),s.textAlign="center",s.textBaseline="middle",this.heights(t,i,r),this.leak(t,i,r),this.pointer(e,t,i,r),e.touch||this.prompts(e,rC(r)),s.restore()}plate(e,t,i,r,s,o){const{ctx:a}=this;a.beginPath(),a.roundRect(e-i/2,t-r/2,i,r,6),a.fillStyle=s,a.fill(),a.lineWidth=1.5,a.strokeStyle=o,a.stroke()}heights(e,t,i){const{ctx:r}=this,{level:s,state:o,chosen:a}=i,l=e.project(1,0,.8).x-e.project(0,0,.8).x,c=Math.max(20,Math.min(34,l*.52)),u=c*1.12,h=s.chambers.length,f=o.boats[a],d=ki(s,o,a).next!==null;for(let m=-1;m<=h;m+=1){const y=e.project(t.centre(m),.34,.8),g=f<h&&(m===f||m===f+1),p=g?d?Hs:da:ha;this.plate(y.x,y.y,u,c,cc,g?p:"rgba(246, 234, 210, 0.28)"),r.fillStyle=p,r.font=`700 ${Math.round(c*.68)}px ${na}`,r.fillText(String(Wi(s,o,m)),y.x,y.y+1)}o.boats.forEach((m,y)=>{y!==a&&this.sign(e,t,i,y,c*.4,!1)}),this.sign(e,t,i,a,c*.4,!0)}sign(e,t,i,r,s,o){const{ctx:a}=this,{level:l,state:c}=i,u=c.boats[r];if(u>=l.chambers.length)return;const h=ki(l,c,r);if(h.block==="behind")return;const f=h.next!==null,d=e.project(t.wallX(u+1),.34,.8);a.beginPath(),a.arc(d.x,d.y,s,0,Math.PI*2),a.fillStyle=f?Hs:cc,a.fill(),a.lineWidth=1.5,a.strokeStyle=f?Hs:o?iC:"rgba(246, 234, 210, 0.45)",a.stroke(),a.strokeStyle=f?qd:o?da:ha,a.lineWidth=Math.max(1.5,s*.2),a.beginPath();for(const m of[-.22,.22])a.moveTo(d.x-s*.48,d.y+s*m),a.lineTo(d.x+s*.48,d.y+s*m);f||(a.moveTo(d.x-s*.3,d.y+s*.6),a.lineTo(d.x+s*.3,d.y-s*.6)),a.stroke()}leak(e,t,i){const{ctx:r}=this,{level:s,state:o}=i;if(!s.leak)return;const{chamber:a,every:l}=s.leak,c=e.project(1,0,.8).x-e.project(0,0,.8).x,u=Math.max(3.4,Math.min(6,c*.1)),h=u*2.9,f=e.project(t.centre(a),.34,.8).y+Math.max(20,Math.min(34,c*.52))/2,d=e.project(t.centre(a),-.52,.8),m={x:d.x,y:Math.max(d.y,f+u*2+3)};r.globalAlpha=Vu(s,o.water)?1:.55,this.plate(m.x,m.y,h*l+u*1.4,u*4,cc,"rgba(143, 230, 240, 0.5)");for(let y=0;y<l;y+=1){const g=m.x+(y-(l-1)/2)*h;r.beginPath(),r.moveTo(g,m.y-u*1.35),r.bezierCurveTo(g+u*.5,m.y-u*.6,g+u,m.y-u*.1,g+u,m.y+u*.35),r.arc(g,m.y+u*.35,u,0,Math.PI),r.bezierCurveTo(g-u,m.y-u*.1,g-u*.5,m.y-u*.6,g,m.y-u*1.35),y<o.drip&&(r.fillStyle=sv,r.fill()),r.lineWidth=1.4,r.strokeStyle=sv,r.stroke()}r.globalAlpha=1}pointer(e,t,i,r){const{ctx:s}=this,{state:o,chosen:a}=r;if(o.boats.length<2||o.boats[a]>=r.level.chambers.length)return;const l=t.project(r.boatX,i.surfaceAt(r.boatX)+1.62,.12),c=Math.max(e.free.top+14,l.y);this.plate(l.x,c,26,20,cc,da),s.beginPath(),s.moveTo(l.x-7,c-4),s.lineTo(l.x+7,c-4),s.lineTo(l.x,c+5),s.closePath(),s.fillStyle=da,s.fill()}prompts(e,t){const{ctx:i}=this,{free:r}=e,s=r.right-r.left-24,o=h=>h.map(f=>{i.font=`700 13px ${na}`;const d=Math.max(24,i.measureText(f.keys).width+14);return i.font=`600 14px ${na}`,{chip:f,key:d,text:i.measureText(f.text).width}}),a=h=>h.reduce((f,d)=>f+d.key+d.text+7,0)+(h.length-1)*20;let l=o(t);a(l)>s&&(l=o(t.filter(h=>h.tone!=="faint"))),a(l)>s&&(l=o(t.filter(h=>h.tone==="bright").concat(t.slice(0,2)))),a(l)>s&&(l=l.slice(0,1));let c=(r.left+r.right)/2-a(l)/2;const u=r.bottom-Ly/2;this.plate((r.left+r.right)/2,u,a(l)+24,34,"rgba(12, 17, 19, 0.82)","rgba(246, 234, 210, 0.16)");for(const{chip:h,key:f,text:d}of l){i.globalAlpha=h.tone==="faint"?.55:1;const m=h.tone==="bright";this.plate(c+f/2,u,f,22,m?Hs:"rgba(246, 234, 210, 0.12)",m?Hs:"rgba(246, 234, 210, 0.5)"),i.font=`700 13px ${na}`,i.fillStyle=m?qd:ha,i.fillText(h.keys,c+f/2,u+1),i.textAlign="left",i.font=`600 14px ${na}`,i.fillStyle=m?Hs:ha,i.fillText(h.text,c+f+7,u+1),i.textAlign="center",c+=f+d+27}i.globalAlpha=1}}function oC(n,e,t,i){if(i==="taken")return"The other boat is in the next chamber. Let it out first.";if(i==="behind")return"The other boat is in front. Sail that one first.";if(i==="aground")return`The next chamber is too shallow. The boat needs ${Gu} mark of water under it.`;const r=Wi(n,e,e.boats[t]),s=Wi(n,e,e.boats[t]+1);return`The gate opens when both sides stand level. Here it is ${r}, ahead it is ${s}.`}const aC=[-1,1];function lC(n,e){const t=[],i=r=>{r.next&&t.push(r.next)};return n.pipes.forEach((r,s)=>{for(const o of aC)i(Fc(n,e,s,o))}),e.boats.forEach((r,s)=>i(ki(n,e,s))),t}function ov(n){let e=n.drip;for(const t of n.water)e=e*8+t;for(const t of n.boats)e=e*8+t+1;return e}class av{constructor(e,t){this.level=e,this.seen=new Set,this.nextRing=[],this.at=0,this.depth=0,this.ring=[t],this.seen.add(ov(t))}step(e){for(let t=0;t<e;t+=1){if(this.at>=this.ring.length){if(this.nextRing.length===0)return-1;this.ring=this.nextRing,this.nextRing=[],this.at=0,this.depth+=1}const i=this.ring[this.at];if(this.at+=1,Py(this.level,i))return this.depth;for(const r of lC(this.level,i)){const s=ov(r);this.seen.has(s)||(this.seen.add(s),this.nextRing.push(r))}}return null}}class cC{constructor(){this.search=null,this.play=null,this.asked=null,this.back=0}ask(e){this.play=e,this.asked=e.state,this.back=0,this.search=new av(e.level,e.state)}think(e=300){const{play:t,search:i}=this;if(!t||!i)return null;if(t.state!==this.asked)return this.search=null,null;const r=i.step(e);if(r===null)return null;if(r>=0)return this.search=null,{back:this.back,moves:r};this.back+=1;const s=t.before(this.back);return this.search=s?new av(t.level,s):null,null}}const lv=150;function jf(n,e){const t=n/2,i=new Io;return i.moveTo(-t,0),i.lineTo(t,0),i.lineTo(t,e-t),i.absarc(0,e-t,t,0,Math.PI,!1),i.lineTo(-t,0),i}function uC(n,e,t,i){const r=kR(n),s=BR(n),o=new Pn({color:0,emissive:16777215,emissiveMap:r,roughness:1,fog:!1}),a=new Pn({color:790548,map:s,emissive:16757854,emissiveMap:s,transparent:!0,roughness:1,fog:!1}),l=new co,c=3.3,u=5.2,h=new hm(jf(c,u),24),f=h.getAttribute("uv");for(let U=0;U<f.count;U+=1)f.setXY(U,f.getX(U)/c+.5,f.getY(U)/u);const d=jf(c+.7,u+.35);d.holes.push(new pu(jf(c,u).getPoints(24)));for(const[U,k]of[[-9.6,1.9],[9.6,1.9],[-15.6,1.9],[15.6,1.9],[-4.9,11.4],[4.9,11.4]]){const D=new Ot(h,o);D.position.set(U,k,i+.03);const X=new Ot(h,a);X.position.set(U,k,i+.06),e.add(D,X);const Y=new Eo(d,{depth:.34,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1,curveSegments:14});Y.translate(U,k-.02,i),l.add(t.stone,zu(Y,.3,.3)),l.bar(t.stone,U-c/2-.55,U+c/2+.55,k-.26,k,i,i+.62,.3,.3);for(const I of[-c/6,c/6])l.bar(t.iron,U+I-.045,U+I+.045,k,k+u-.2,i+.08,i+.18);for(const I of[1.2,2.4,u-c/2])l.bar(t.iron,U-c/2,U+c/2,k+I-.04,k+I+.04,i+.08,i+.17)}l.build(e,!1);const m=zR(n),y=[],g=new Qn(1,1).translate(0,-.5,0);for(const[U,k,D,X,Y,I,P]of[[-9.4,7,2.6,13,.72,-3.9,.34],[-8.6,6,1.2,12,.66,-3.4,.26],[9.4,7,2.6,13,-.72,-3.9,.2],[-5,16.5,2.6,17,.34,-3.7,.3],[5,16.5,2.2,16,-.3,-3.8,.2]]){const C=new No({color:16777215,map:m,transparent:!0,blending:_o,depthWrite:!1,fog:!1}),L=new Ot(g,C);L.position.set(U,k,I),L.rotation.z=Y,L.scale.set(D,X,1),L.renderOrder=1,e.add(L),y.push({material:C,power:P,phase:U})}const p=Hu(77),v=n.quality==="low"?lv/3:lv,M=new Float32Array(v*3);for(let U=0;U<v;U+=1)M[U*3]=(p()-.5)*24,M[U*3+1]=-1.2+p()*16,M[U*3+2]=-4.2+p()*6;const _=new Zt,E=new Vi(M.slice(),3);_.setAttribute("position",E);const A=new ey({color:16767392,map:gm(n),size:.075,transparent:!0,opacity:.55,blending:_o,depthWrite:!1}),x=new Nw(_,A);x.frustumCulled=!1,x.renderOrder=1,e.add(x);const w=new Ge(.95,.84,.66),N=new Ge(.5,.3,.52),R=new Ge(16765066),O=new Ge(16742986);return{update(U,k,D,X){o.emissive.copy(w).lerp(N,D),o.emissiveIntensity=.62-D*.12,a.emissiveIntensity=.1+D*1.5,r.offset.x=X?0:k*.0022;for(const{material:Y,power:I,phase:P}of y){const C=X?1:.88+Math.sin(k*.31+P)*.12;Y.color.copy(R).lerp(O,D).multiplyScalar(I*C*(1-D*.45))}if(!X){for(let Y=0;Y<v;Y+=1){const I=M[Y*3],C=(M[Y*3+1]+1.2+k*(.05+Y%7*.012))%16;E.setXYZ(Y,I+Math.sin(k*.17+Y)*.7,C-1.2,M[Y*3+2]+Math.cos(k*.13+Y*2)*.4)}E.needsUpdate=!0}}}}const Tr=-5,Ny=-2,cv=2.95;function fC(n,e,t){const i=new Io,r=.2;for(let a=0;a<n;a+=1){const l=Math.PI*2/n,c=a*l;[[c,e],[c+l*.22,e+r],[c+l*.5,e+r],[c+l*.72,e]].forEach(([h,f],d)=>{a===0&&d===0?i.moveTo(Math.cos(h)*f,Math.sin(h)*f):i.lineTo(Math.cos(h)*f,Math.sin(h)*f)})}i.closePath();const s=e*.8,o=e*.24;for(let a=0;a<t;a+=1){const l=(a+.14)/t*Math.PI*2,c=(a+.86)/t*Math.PI*2,u=new pu;u.absarc(0,0,s,l,c,!1),u.absarc(0,0,o,c,l,!0),u.closePath(),i.holes.push(u)}return i}function hC(n,e,t){const i=(P,C,L,H,se,pe=e)=>{const $=new Ot(P,C);return $.position.set(L,H,se),$.castShadow=!0,$.receiveShadow=!0,pe.add($),$},r=i(new Qn(76,76),t.wall,0,8,Tr);r.castShadow=!1;const s=new co,o=t.wood.clone();o.color.set(8679519);const a=t.wood.clone();a.color.set(11047807);const l=(P,C,L,H,se,pe,$)=>s.bar(P,C,L,H,se,pe,$,.16,.3,!1);l(t.wood,-36,36,Vt-.42,Vt,-5.3,2.9),l(o,-36,36,Vt-24,Vt-.42,2,2.4),s.bar(t.brass,-36,36,Vt-.55,Vt-.45,2.42,2.52);for(let P=0;P<3;P+=1){const C=Vt-.9-P*4.9;s.bar(t.brass,-36,36,C-4.72,C-4.63,2.4,2.49,.31,.83,!1);for(let L=-7;L<=7;L+=1){const H=L*4.4;s.bar(t.brass,H+2.12,H+2.28,C-4.55,C+.22,2.38,2.5,.31,.83,!1),l(o,H-1.95,H+1.95,C-1.25,C,2.38,2.52),l(a,H-1.72,H+1.72,C-1.06,C-.19,2.5,2.58),l(o,H-1.95,H+1.95,C-4.42,C-1.45,2.38,2.52),l(a,H-1.66,H+1.66,C-4.12,C-1.75,2.5,2.58),s.add(t.brass,new An(.13,12,8).translate(H,C-.62,2.68)),s.add(t.brass,new An(.11,12,8).translate(H+1.44,C-2.9,2.68))}}for(const[P,C]of[[-.9,.12],[-.45,.07]]){s.add(t.iron,zu(new Ut(C,C,72,12).rotateZ(Math.PI/2),.31,.83).translate(0,P,Tr+.35));for(let L=-12;L<=12;L+=1)s.add(t.brass,new Ut(C+.04,C+.04,.14,14).rotateZ(Math.PI/2).translate(L*2.9+1,P,Tr+.35))}s.bar(t.stone,-36,36,Vt,Vt+.32,Tr,Tr+.5,.3,.3),s.build(e,!1);const c=new Xt;c.position.set(0,5,Tr+.35),e.add(c);const u=FR(n),h=new Pn({color:10126688,map:u,emissive:16768160,emissiveMap:u,emissiveIntensity:.62,roughness:.4});i(new Fu(2.5,72),h,0,0,0,c),i(new Wr(2.56,.17,16,88),t.brass,0,0,.05,c),i(new Wr(2.84,.07,12,88),t.brass,0,0,-.05,c);const f=(P,C,L)=>{const H=new Xt;H.position.z=L,c.add(H);const se=new Io([new ue(-C/2,-P*.18),new ue(C/2,-P*.18),new ue(C*.8,P*.6),new ue(0,P),new ue(-C*.8,P*.6)]);return i(new Eo(se,{depth:.04,bevelEnabled:!1}),t.iron,0,0,0,H),H},d=f(1.35,.17,.12),m=f(2.05,.1,.2);i(new An(.15,18,12),t.brass,0,0,.24,c);const y=new mu(16766358,30,14,1.7);y.position.set(0,.6,3.6),c.add(y);const g=[],p=(P,C,L,H,se,pe,$)=>{const le=H*.068,ve=i(new Eo(fC(H,le,se),{depth:.16,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1,curveSegments:8}),$,P,C,Tr+L);g.push({mesh:ve,rate:pe})};p(-5.3,5.1,.35,24,5,.2,t.brass),p(-7.55,6.75,.5,14,4,-.343,t.iron),p(-7.9,3.1,.5,24,6,-.2,t.iron),p(5.4,5.4,.35,28,6,-.17,t.brass),p(8,3.75,.5,14,4,.34,t.brass),p(8.4,6.7,.5,18,5,.264,t.iron),p(-2.4,13.4,.35,32,6,.15,t.brass),p(1.5,14.9,.35,24,5,-.2,t.iron),p(3.4,12,.3,14,4,.343,t.brass);const v=new Pn({color:3350540,emissive:16761971,emissiveIntensity:2.2,roughness:.4}),M=new Ut(.12,.62,.42,28,1,!0),_=t.paint.clone();_.color.set(2050628),_.side=li;for(const P of[-7.4,7.4]){i(new Ut(.03,.03,20,8),t.iron,P,18,-2.2),i(M,_,P,7.9,-2.2),i(new An(.17,16,12),v,P,7.68,-2.2);const C=new mu(16757865,15,16,1.7);C.position.set(P,5.9,.2),e.add(C)}const E=new gu(16769720,2.1);E.position.set(-6,11,11),E.target.position.set(0,1,-1),E.castShadow=n.quality!=="low";const A=n.quality==="high"?2048:1024;E.shadow.mapSize.set(A,A),E.shadow.camera.left=-14,E.shadow.camera.right=14,E.shadow.camera.top=11,E.shadow.camera.bottom=-11,E.shadow.camera.near=2,E.shadow.camera.far=34,E.shadow.bias=-6e-4,E.shadow.normalBias=.03,e.add(E,E.target);const x=new gu(8369868,.7);x.position.set(8,3,10),e.add(x,new my(11047806,2891284,.75));const w=new Ot(new Qn(76,3.4).translate(0,-1.7,0),new Pn({color:722950,alphaMap:HR(n),transparent:!0,opacity:.86,roughness:1,envMapIntensity:0,depthWrite:!1,fog:!1}));w.position.z=Ny,w.renderOrder=1,e.add(w);const N=new Ge(16769720),R=new Ge(16757636);let O=0,U=0,k=0,D=0;const X=uC(n,e,t,Tr),Y=new Ge(3022869),I=new Ge(1906466);return{hang(P,C){c.position.y=P,c.scale.setScalar(C)},shade(P){w.position.y=P+.05},strike(P){O=P,k=1},setHour(P){O=P,U=P,k=0},update(P,C,L){U+=(O-U)*(1-Math.exp(-P*1.6)),d.rotation.z=-U/12*Math.PI*2,m.rotation.z=-U*Math.PI*2,k*=Math.exp(-P*.9);const H=Math.min(1,U/8);if(E.color.copy(N).lerp(R,H),E.intensity=2.5-H*.45,x.intensity=.7+H*.45,h.emissiveIntensity=.62+H*.12+(L?0:k*.5),e.fog&&e.fog.color.copy(Y).lerp(I,H),X.update(P,C,H,L),L)return;D+=P*k*k*9;const se=Math.floor(C)+Math.min(1,C%1*5);for(const{mesh:pe,rate:$}of g)pe.rotation.z=(se+D)*$}}}const uc=1.3,eh=2.6,dC=4.8,pC=1e3,mC=40,gC=400,th=[-1,-1,0,1,0,1,1,0],nh=2.1;function vC(n){const{width:e,height:t,inset:i}=n,r=e-i.right,s=t-i.bottom;if(n.shape==="upright")return{left:i.left,top:t>700?t*.76:i.top,right:r,bottom:s};const o=n.shape==="short"?Math.min(440,e*.62)+48:540;return{left:r-o>260?o:i.left,top:i.top,right:r,bottom:s}}const _C=n=>{const e=Math.min(1,Math.max(0,n));return e*e*e*(e*(e*6-15)+10)};function xC(n){const e=new am;e.background=new Ge(1708556);const t=new om(3022869,20,50);e.fog=t,e.environment=YR(n),e.environmentIntensity=.8,n.renderer.toneMappingExposure=1.08;const i=qR(n),r=hC(n,e,i),s=[{hull:16773330,keel:2054741,trim:10236708,coat:15776060},{hull:4165526,keel:5909020,trim:15779178,coat:14178106}].map(T=>({boat:ZR(i,T),x:0,speed:0}));for(const T of s)e.add(T.boat.group);const o=new tC(n,e,i),a=new cC,l=new nC,c=new sC(n.hud.canvas),u=RR(n),h=new eC;let f=0,d=!1,m=0,y=nh,g=-1,p=0,v="play",M=0,_=new jg(Mi[0]),E=new nv(Mi[0],i);e.add(E.group);let A=0,x=0,w=!1,N=0,R=0,O=0,U=!1,k="keyboard",D=0,X=0,Y=0,I=0,P=0,C=0;const L=()=>Mi[M],H=T=>s[_.state.boats.length-1-T],se=T=>_.state.boats[T]>=L().chambers.length,pe=T=>_.state.boats.forEach((S,z)=>T(H(z),z)),$=()=>_.state.boats.map((T,S)=>H(S).x),le=T=>{M=T,_=new jg(L()),E.dispose(),E=new nv(L(),i),E.snap(_.state),e.add(E.group),h.reset(L().pipes),s.forEach((S,z)=>S.boat.show(z<_.state.boats.length)),pe((S,z)=>{S.x=E.berth(_.state,z),S.speed=0}),A=0,R=0,O=0},ve=()=>{const{boats:T}=_.state;n.hud.objective(`Lock ${M+1} of ${Mi.length}: float ${T.length>1?"both boats":"the boat"} out on the right`),n.hud.counter("moves","Moves",String(_.moves)),n.hud.counter("fewest","Fewest",String(L().par)),n.hud.counter("score","Score",String(X));const S=T.reduce((z,j)=>z+j+1,0)/(T.length*(L().chambers.length+1));n.hud.meter("gates","Gates passed",n.hud.layout().shape==="short"?null:S)},Ae=()=>{ve(),n.hud.say(`${L().name}. ${L().lesson}`,11)},Se=T=>{const S=h.way>0?"left":"right",z=h.way>0?"right":"left";return T==="aground"?`A boat needs ${Gu} mark of water under it. Take water from somewhere else.`:T==="full"?`The chamber on the ${z} is full. Send water the other way first.`:`The chamber on the ${S} has no more to give. Fill it first.`},Oe=()=>{D+=1,_.moves<=L().par&&(Y+=1),X+=Math.max(gC,pC-mC*Math.max(0,_.moves-L().par)),I+=_.moves,ve(),r.strike(D),u.setHour(D),u.chime(D),D===Mi.length&&u.finale();const T=E.centre(L().chambers.length);o.splash(T,L().exit*sn,40,.9,3.4),o.flash(T,L().exit*sn+1.2,16766346,26),o.sparks(T,L().exit*sn+.7,26,.35),s.forEach(S=>S.boat.cheer()),x=0,w=!1,v=D===Mi.length?"done":"leaving",n.hud.say(_.moves<=L().par?`Through in ${_.moves} moves. No one could do it in fewer.`:`Through in ${_.moves} moves. It can be done in ${L().par}.`,4)},ht=T=>T==="touch"?"Drag right":T==="gamepad"?"Push the stick right":"Press D",Ve=T=>{if(!T.next)return;_.apply(T.next);const{leak:S}=L();if(!T.dripped||!S||!E.spout)return;const{x:z,y:j,into:Q}=E.spout;E.dripped(Q),u.drip();for(let ce=0;ce<5;ce+=1)o.drip(z+ce%2*.04,j-ce*.07,T.next.water[Q]*sn);o.flash(z,j,8382965,12),U||(U=!0,n.hud.say(`The leak has run: one mark to the ${S.to>0?"right":"left"}. The drops under the chamber count the moves to the next.`,8))},$e=()=>{se(A)&&(A=Math.max(0,_.state.boats.findIndex((T,S)=>!se(S))))},We=(T,S)=>{const{bore:z}=L().pipes[T],j=S>0?T+1:T,Q=(_.state.water[j]+z)*sn;E.pour(T,S),o.splash(E.centre(j),Q,9*z,.7,1.7),o.bubbles(E.centre(j)+(S>0?-.48:.48),L().chambers[j].floor*sn+.1,Q,9*z),o.steam(E.wallX(T+1),-.62,.95,5),o.flash(E.wallX(T+1),-.6,16758364,9)},oe=()=>{const{valve:T,way:S}=h,z=Fc(L(),_.state,T,S),j=S>0?T+1:T,Q=S>0?T:T+1;if(z.next){const{bore:ce}=L().pipes[T];u.pour(_.state.water[j]+ce,ce),We(T,S),Ve(z)}else z.block&&(E.knock(T,z.block==="full"?j:Q),z.block==="aground"&&pe((ce,fe)=>{_.state.boats[fe]===Q&&ce.boat.hop()}),u.blocked(),o.flash(E.wallX(T+1),-.6,16726556,9),n.hud.say(Se(z.block),4))},ye=T=>{const S=E.wallX(T+1),z=Wi(L(),_.state,T)*sn;o.splash(S-.7,z,16,.5,1.9),o.flash(S,z+.9,9433284,14)},Me=()=>{let T=ki(L(),_.state,A);if(!T.next){const z=_.state.boats.findIndex((j,Q)=>ki(L(),_.state,Q).next!==null);z>=0&&(A=z,T=ki(L(),_.state,z))}const S=_.state.boats[A];T.next?(u.sail(),ye(S),Ve(T),Py(L(),_.state)?Oe():M===0&&_.state.boats[0]===0?n.hud.say(`Now level the next gate. ${ht(k)} to pick the other arrow.`,7):se(A)&&n.hud.say("One boat is out. Now the other: neither may be left behind.",5),$e()):(E.bar(S+1),H(A).boat.nudge(),u.blocked(),o.flash(E.wallX(S+1),2.4,16726556,10),n.hud.say(oC(L(),_.state,A,T.block),4))},me=()=>{const T=_.state.boats.findIndex((z,j)=>j!==A&&!se(j));T>=0&&(A=T);const S=H(A);S.boat.hop(),u.bell(_.state.boats.length-1-A),o.flash(S.x,E.surfaceAt(S.x)+1,16761971,12),a.ask(_)},we=()=>{const T=a.think();if(!T)return;const S=z=>`${z} ${z===1?"move":"moves"}`;n.hud.say(T.back===0?`The skipper sees a way out from here in ${S(T.moves)}.`:`The skipper sees no way out from here. Undo ${S(T.back)} and there is one.`,6)},Ye=(T,S)=>{h.update(T,S)&&u.pick(),S.pressed("dash")?_.undo()?(P+=1,$e(),E.ripple(),u.undo()):(u.blocked(),n.hud.say("This is how the lock began. There is nothing to undo.",3)):S.pressed("use")?_.restart()?(C+=1,A=0,E.ripple(),u.restart(),n.hud.say("The lock is back as it began. Undo brings your moves back.",4)):(u.blocked(),n.hud.say("The lock already stands as it began.",3)):S.pressed("primary")?oe():S.pressed("jump")?Me():S.pressed("secondary")&&me()},Ie=T=>pe((S,z)=>{const j=E.berth(_.state,z),Q=j-S.x,ce=Math.sign(Q)*Math.min(3.4,Math.abs(Q)*3.2);S.speed+=(ce-S.speed)*(1-Math.exp(-T*7));const fe=S.speed*T;S.x=Math.abs(fe)>=Math.abs(Q)?j:S.x+fe}),Ze=T=>{p-=T,!(p>0)&&(p=.13,pe((S,z)=>{const j=Math.min(1,Math.abs(S.speed)/2.4);if(j<.12){!se(z)&&Math.random()<.05&&o.steam(S.x-.27+N,E.surfaceAt(S.x)+1.15,.12,1);return}const Q=E.surfaceAt(S.x);o.steam(S.x-.27+N,Q+1.15,.12,1,-S.speed*.25),o.splash(S.x+Math.sign(S.speed)*.78+N,Q+.02,1,.08,.7+j*.5),N===0&&E.stir(S.x,j*.45)}))},Je=T=>{!E.spout||!Vu(L(),_.state.water)||(O-=T,!(O>0)&&(O=1.5-_.state.drip*.5,o.drip(E.spout.x,E.spout.y,E.surfaceAt(E.centre(E.spout.into)))))},nt=T=>{if(x+=T,x<uc){N=0,Ie(T);return}const S=_C((x-uc)/eh);(n.reducedMotion||S>=.5)&&(w||(w=!0,le(M+1),n.reducedMotion&&(x=uc+eh)));const z=l.across/2+E.width/2+1.5;N=n.reducedMotion?0:w?z*(1-S)*2:-z*S*2;const j=Math.abs(S*2-1);pe((Q,ce)=>{const fe=E.berth(_.state,ce),ie=w&&_.state.boats[ce]>=0;if(Q.speed=ie?0:2.4*Math.sin(Math.PI*S),n.reducedMotion||ie){Q.x=fe;return}const re=((_.state.boats.length-1)/2-ce)*1.9;Q.x=fe*j+re*(1-j)-N}),x>=uc+eh&&(N=0,v="play",Ae())},V=T=>{if(Ie(T),d||n.reducedMotion||(y-=T,y>0))return;if(y=nh,m>=th.length){m=0,_.restart(),E.ripple();return}const S=th[m];m+=1;const z=S===0?ki(L(),_.state,0):Fc(L(),_.state,0,S);z.next&&(S===0?ye(_.state.boats[0]):(g=S,We(0,S)),_.apply(z.next),m===th.length&&(y=nh*2,H(0).boat.cheer()))},xt=(T,S)=>{const z=n.reducedMotion,j=n.hud.layout();l.update(T,j,S?j.free:vC(j),E.width,t),r.shade(l.heightOf(0,Ny));const Q=l.heightOf(S?j.free.top:j.inset.top,-4.6),ce=Q-4.8>5.4;if(!S&&j.shape==="upright")r.hang(Q-5.4,1.6);else if(ce)r.hang(Math.min(4.9+(Q-4.8)/2,9.4),Math.min(1.25,(Q-5.2)/6));else{const F=j.objective!==null&&j.objective.right>l.project(-cv,4.7,-4.6).x,te=F?.8:1;r.hang(F?Math.min(4.7,Q-cv*te):4.7,te)}const fe=S&&v==="play",ie=fe?Fc(L(),_.state,h.valve,h.way):null;E.group.position.x=N;const re=$();if(E.update(T,f,{state:_.state,valve:fe?h.valve:S||d?-1:0,way:fe?h.way:g,preview:ie,boats:re,still:z}),pe((F,te)=>{F.boat.group.position.set(F.x+N,E.surfaceAt(F.x),.12),F.boat.update(T,f,F.speed,te===A||!fe,z)}),fe&&Je(T),Ze(T),o.update(T),r.update(T,f,z),z||i.ripples.offset.set(f*.018,f*.011),!S){c.clear();return}const de=fe?_.state.boats.filter((F,te)=>ki(L(),_.state,te).next!==null).length:0;de>R&&(u.gate(),pe((F,te)=>{ki(L(),_.state,te).next&&o.flash(E.wallX(_.state.boats[te]+1),4.2,7208884,14)})),R=de,c.draw(j,l,E,{level:L(),state:_.state,chosen:A,boatX:re[A],canUndo:_.canUndo,canRestart:_.moves>0,open:de>0,device:k,live:fe})},Xe=T=>{const S=Math.max(...s.map(z=>Math.abs(z.speed)));u.update(T,E.flow,Math.min(1,S/3))};let lt=0;const Ee=T=>{lt-=T,!(lt>0)&&(lt=.42,o.sparks((Math.random()-.5)*E.width*.8,3.4+Math.random()*2.2,16))},je=new ue,Ne=new ue;let He=null;return le(0),{scene:e,camera:l.camera,start(){d=!0,u.setHour(0),D=0,X=0,Y=0,U=!1,I=0,P=0,C=0,v="play",N=0,r.setHour(0),le(0),n.reducedMotion&&l.jump(),Ae()},update(T,S){if(f+=T,k=S.device,Xe(T),v==="play"?(Ye(T,S),we(),Ie(T),ve()):v==="leaving"?nt(T):(x+=T,Ie(T),Ee(T)),xt(T,!0),v==="done"&&x>=dC){const z=Mi.reduce((j,Q)=>j+Q.par,0);n.end({won:!0,title:"Out on the open water",reason:"Every lock is behind you, and both boats float out of the clock tower on the evening tide.",results:[{label:"Locks opened",value:`${D} of ${Mi.length}`},{label:"Moves",value:String(I)},{label:"Fewest possible",value:String(z)},{label:"Opened in the fewest",value:`${Y} of ${Mi.length}`},{label:"Moves undone",value:String(P)}]})}},idle(T){f+=T,Xe(T),V(T),xt(T,!1)},resize(){l.jump()},snapshot(){return{score:X,progress:D/Mi.length,health:1,stats:{level:M+1,levels:Mi.length,levelsSolved:D,moves:_.moves,totalMoves:I+(v==="play"?_.moves:0),undos:P,restarts:C,boats:_.state.boats.length,boatsOut:_.state.boats.filter((T,S)=>se(S)).length,boat:A+1,boatAt:_.state.boats[A]+1,waterHere:Wi(L(),_.state,_.state.boats[A]),waterAhead:Wi(L(),_.state,_.state.boats[A]+1),leakCount:_.state.drip,valve:h.valve+1,way:h.way}}},render(T){if(n.quality==="low"){T.render(e,l.camera);return}if(T.getDrawingBufferSize(je),!He){const S=n.quality==="high"&&je.x*je.y<1e6?4:2;He=new wR(T,new Cn(je.x,je.y,{type:Rn,samples:S})),He.addPass(new TR(e,l.camera)),He.addPass(new Ao(new ue(je.x/2,je.y/2),.36,.65,.95)),He.addPass(new ER)}Ne.equals(je)||(Ne.copy(je),He.setPixelRatio(1),He.setSize(je.x,je.y)),He.render()}}}const yC={title:"Tide Clock",tagline:"Eight locks in a brass clock tower.",briefing:"Turn valves to move water between the chambers: what one gains, the other loses. When both sides of a gate stand level it opens, and the boat can sail on. Nothing is timed, and any move can be undone.",theme:{accent:da,ink:ha,surface:qd},actions:{primary:"Turn valve",secondary:"Call",jump:"Sail",dash:"Undo",use:"Restart"},setup:xC},MC=["primary","secondary","jump","dash","use"],uv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],fv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},fc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},SC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},ih=56,wC=.16;class EC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,ih);this.stickVector={x:s/a*(l/ih),y:-o/a*(l/ih)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,d;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)fc[m]&&a.add(fc[m]);for(const m of this.tapped)fc[m]&&a.add(fc[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const m of l){if(!m||!m.connected)continue;const y=E=>Math.abs(m.axes[E]??0)>wC?m.axes[E]:0,g=y(0),p=y(1),v=y(2),M=y(3);let _=g!==0||p!==0||v!==0||M!==0;i+=g,r-=p,s+=v*2.6*e,o-=M*1.8*e;for(const[E,A]of Object.entries(SC))(f=m.buttons[Number(E)])!=null&&f.pressed&&(a.add(A),_=!0);(d=m.buttons[9])!=null&&d.pressed&&(c=!0),_&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const TC=[],rh={items:TC},hv=rh==null?void 0:rh.items,_m=(Array.isArray(hv)?hv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),AC=new Set(_m.map(n=>n.id)),dv=_m.some(n=>n.kind==="coin"),hc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},bC={low:1,medium:1.5,high:2},RC={low:1e6,medium:16e5,high:16e5},$d=new Set,Sn=n=>(n&&$d.size<4e3&&$d.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...$d],writable:!1,configurable:!1});function Ce(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function CC(n,e){var xe;await oM();let t={...hc},i={},r=0;try{const B=JSON.parse(fn.loadSaved()||"{}");if(B&&typeof B=="object"){const J=B.settings||{};t={volume:typeof J.volume=="number"?Math.min(1,Math.max(0,J.volume)):hc.volume,sensitivity:typeof J.sensitivity=="number"?Math.min(3,Math.max(.2,J.sensitivity)):hc.sensitivity,invertY:J.invertY===!0,quality:["low","medium","high"].includes(J.quality)?J.quality:hc.quality,reducedMotion:typeof J.reducedMotion=="boolean"?J.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},B.store&&typeof B.store=="object"&&(i=B.store),typeof B.best=="number"&&Number.isFinite(B.best)&&(r=Math.max(0,Math.floor(B.best)))}}catch{}const s=()=>fn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=Ce("canvas",{id:"toki-view",tabindex:0}),u=Ce("canvas",{id:"toki-hud-canvas"}),h=Ce("div",{class:"toki-objective"}),f=Ce("div",{class:"toki-meters"}),d=Ce("div",{class:"toki-counters"}),m=Ce("div",{class:"toki-say",role:"status"}),y=Ce("div",{class:"toki-crosshair",hidden:!0}),g=Ce("div",{class:"toki-say-room"},[m]),p=Ce("div",{id:"toki-hud"},[h,f,d,g,y]),v=Ce("div",{class:"toki-safe"}),M=Ce("div",{class:"toki-stick",hidden:!0},[Ce("div",{class:"toki-knob"})]),_=Ce("div",{class:"toki-touch-buttons",hidden:!0}),E=Ce("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Je()}),A=Ce("div",{id:"toki-screen",hidden:!0}),x=Ce("div",{id:"toki-shell"},[c,u,p,M,_,E,A,v]);x.style.setProperty("--accent",n.theme.accent),x.style.setProperty("--ink",n.theme.ink),x.style.setProperty("--surface",n.theme.surface),e.replaceChildren(x),document.title=n.title;const w=new vR({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});w.shadowMap.enabled=t.quality!=="low",w.shadowMap.type=Px,w.toneMapping=Uu,w.info.autoReset=!1;let N=1,R=0,O=!1;const U=()=>{const B=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),J=Math.sqrt(RC[t.quality]/B),ae=Math.min(window.devicePixelRatio||1,bC[t.quality],J)*N;Math.abs(ae-w.getPixelRatio())>.01&&w.setPixelRatio(ae)};U();const k=new AudioContext,D=k.createGain(),X=k.createAnalyser();X.fftSize=512,D.gain.value=t.volume,D.connect(X),X.connect(k.destination);const Y=new Float32Array(X.fftSize);let I=0;const P=new Map,C=new Map;let L=0,H=null,se=!1;const pe=[],$=()=>{const B=x.getBoundingClientRect(),J=e.clientWidth||1,ae=e.clientHeight||1,q=ni=>{const mi=ni.getBoundingClientRect();return mi.width<1||mi.height<1?null:Object.freeze({left:Math.floor(mi.left-B.left),top:Math.floor(mi.top-B.top),right:Math.ceil(mi.right-B.left),bottom:Math.ceil(mi.bottom-B.top)})},he=window.getComputedStyle(v),Ue=ni=>Math.max(0,Math.round(parseFloat(ni)||0)),_e=Object.freeze({top:Ue(he.paddingTop),right:Ue(he.paddingRight),bottom:Ue(he.paddingBottom),left:Ue(he.paddingLeft)}),et=window.getComputedStyle(x).getPropertyValue("--toki-shape").trim(),yt=q(h),Tt=q(f),kt=q(d),yn=q(g),zn=q(_),Ki=q(E);let Ni=_e.left,Bt=_e.top,Hn=J-_e.right,pi=ae-_e.bottom;for(const ni of[yt,Ki,kt,Tt,yn])ni&&(ni.top+ni.bottom<ae?Bt=Math.max(Bt,ni.bottom):pi=Math.min(pi,ni.top));return zn&&zn.top<pi&&zn.bottom>Bt&&((zn.left-Ni)*(pi-Bt)>=(Hn-Ni)*(zn.top-Bt)?Hn=Math.min(Hn,zn.left):pi=zn.top),Hn=Math.max(Ni,Hn),pi=Math.max(Bt,pi),Object.freeze({width:J,height:ae,shape:et==="upright"||et==="short"?et:"wide",touch:!E.hidden,inset:_e,objective:yt,meters:Tt,counters:kt,say:yn,actions:zn,pause:Ki,free:Object.freeze({left:Ni,top:Bt,right:Hn,bottom:pi})})},le={layout(){return H??(H=$())},onLayout(B){typeof B=="function"&&pe.length<8&&pe.push(B)},objective(B){h.textContent!==B&&(H=null),h.textContent=Sn(B),h.hidden=!B},meter(B,J,ae){let q=P.get(B);if(ae===null){q==null||q.row.remove(),P.delete(B),H=null;return}if(!q){H=null;const he=Ce("div",{class:"toki-meter-fill"}),Ue=Ce("div",{class:"toki-meter"},[Ce("span",{text:Sn(J)}),Ce("div",{class:"toki-meter-track"},[he])]);f.append(Ue),q={row:Ue,fill:he},P.set(B,q)}q.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ae))*100)}%`},counter(B,J,ae){let q=C.get(B);if(ae===null){q==null||q.row.remove(),C.delete(B),H=null;return}if(!q){H=null;const he=Ce("strong"),Ue=Ce("div",{class:"toki-counter"},[Ce("span",{text:Sn(J)}),he]);d.append(Ue),q={row:Ue,value:he},C.set(B,q)}q.value.textContent!==ae&&((q.value.textContent||"").length!==ae.length&&(H=null),q.value.textContent=Sn(ae))},say(B,J=4){m.textContent=Sn(B),m.hidden=!B,H=null,window.clearTimeout(L),B&&(L=window.setTimeout(()=>{m.hidden=!0,H=null},J*1e3))},crosshair(B){y.hidden=!B},canvas:u},ve=()=>{var B;le.objective("");for(const J of[...P.keys()])le.meter(J,"",null);for(const J of[...C.keys()])le.counter(J,"",null);le.say(""),le.crosshair(!1),(B=u.getContext("2d"))==null||B.clearRect(0,0,u.width,u.height)};let Ae=a?"preview":"title",Se=!1,Oe={title:"",reason:"",results:[],newBest:!1};const ht=(B,J)=>typeof B=="string"||typeof B=="number"?String(B).replace(/\s+/g," ").trim().slice(0,J):"",Ve={renderer:w,audio:{ctx:k,out:D},hud:le,owns:B=>AC.has(B)&&fn.owns(B),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(B,J){const ae=document.createElement("canvas");return ae.width=Math.max(1,Math.min(4096,Math.floor(B))),ae.height=Math.max(1,Math.min(4096,Math.floor(J))),ae},end(B){if(Ae!=="playing")return;Ae="ended",Se=!!(B!=null&&B.won),We.releaseAll(),Me();const J=Math.max(0,Math.floor(me.snapshot().score||0)),ae=(Array.isArray(B==null?void 0:B.results)?B.results:[]).slice(0,6).map(he=>({label:ht(he==null?void 0:he.label,24),value:ht(he==null?void 0:he.value,24)})).filter(he=>he.label&&he.value),q=J>r;q&&(r=J,s()),Oe={title:ht(B==null?void 0:B.title,40),reason:ht(B==null?void 0:B.reason,160),results:ae,newBest:q},fn.gameOver(J,Se),j("ended")},store:{get:B=>i[B],set(B,J){B.length>32||Object.keys(i).length>=16&&!(B in i)||(i[B]=typeof J=="string"?J.slice(0,120):J,s())}}};if(a){const B=(o.get("preview")||"").split(",").filter(Boolean);fn.setOwnedForPreview(B),p.hidden=!0;const J=new am;J.background=new Ge(1645345),J.add(new my(14673663,2105898,1.1));const ae=new gu(16777215,2.4);ae.position.set(3,5,4),ae.castShadow=!0,J.add(ae);const q=new gu(10467327,1.2);q.position.set(-4,2,-3),J.add(q);const he=new Ot(new Fu(1.6,48),new Pn({color:2369070,roughness:.9}));he.rotation.x=-Math.PI/2,he.receiveShadow=!0,J.add(he);const Ue=n.preview?n.preview(Ve,B):new Xt,_e=new Qr().setFromObject(Ue),et=_e.getSize(new W),yt=_e.getCenter(new W),Tt=1.5/Math.max(et.x,et.y,et.z,.001),kt=new Xt;Ue.position.sub(yt),kt.add(Ue),kt.scale.setScalar(Tt),kt.position.y=et.y*Tt/2+.02,J.add(kt);const yn=new qn(38,1,.1,50);yn.position.set(2.1,1.5,2.6),yn.lookAt(0,.7,0);const zn=()=>{const Bt=e.clientWidth||1,Hn=e.clientHeight||1;w.setSize(Bt,Hn,!1),yn.aspect=Bt/Hn,yn.updateProjectionMatrix()};new ResizeObserver(zn).observe(e),zn();let Ki=0;const Ni=Bt=>{l||(kt.rotation.y=Bt*6e-4),w.info.reset(),w.render(J,yn),Ki+=1,fn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Ki,runSeconds:0,fps:0,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:!0,look:mc,audioPeak:0,camera:[yn.position.x,yn.position.y,yn.position.z],yaw:0,pitch:0,device:"keyboard"}),Ki===3&&fn.ready(),window.requestAnimationFrame(Ni)};window.requestAnimationFrame(Ni);return}const $e=MC.filter(B=>typeof n.actions[B]=="string"),We=new EC({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{Ae==="playing"?Je():Ae==="paused"&&Xe==="pause"&&nt()},onTouch:()=>{lt=!0,Ee()},onStick:B=>{M.hidden=!B,B&&(M.style.left=`${B.x}px`,M.style.top=`${B.y}px`,M.firstElementChild.style.transform=`translate(${B.dx}px, ${B.dy}px)`)}});for(const B of $e){const J=Ce("button",{type:"button",class:`toki-touch toki-touch-${B}`,text:Sn(n.actions[B])}),ae=q=>he=>{he.preventDefault(),We.setTouchAction(B,q)};J.addEventListener("pointerdown",ae(!0));for(const q of["pointerup","pointercancel","pointerleave"])J.addEventListener(q,ae(!1));_.append(J)}let oe=!1;const ye=()=>{var B;if(We.device==="keyboard")try{const J=c.requestPointerLock();(B=J==null?void 0:J.catch)==null||B.call(J,()=>{})}catch{}},Me=()=>{document.pointerLockElement&&document.exitPointerLock(),oe=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?oe=!0:oe&&Ae==="playing"&&(oe=!1,Je())}),document.addEventListener("visibilitychange",()=>{document.hidden&&Ae==="playing"&&Je()}),c.addEventListener("pointerdown",B=>{window.focus(),Ae==="playing"&&B.pointerType==="mouse"&&ye()});const me=n.setup(Ve),we={};for(const B of n.options||[])we[B.id]=((xe=B.choices[0])==null?void 0:xe.id)??"";let Ye=0,Ie=0;const Ze=()=>{ve(),We.releaseAll(),me.start({...we}),Ye=0,Ie=0,I=0,Ae="playing",j(null),k.resume(),fn.gameplayStart(),ye(),O=!1,R=0},Je=()=>{Ae==="playing"&&(Ae="paused",We.releaseAll(),Me(),k.suspend(),j("pause"))},nt=()=>{Ae==="paused"&&(Ae="playing",j(null),k.resume(),ye())},V=()=>{ve(),Ae="title",k.resume(),j("title")};fn.onPause(()=>Je()),fn.onContinue(()=>{Ae!=="ended"||Se||!dv||!me.resume||(We.releaseAll(),me.resume(),Ae="playing",j(null),k.resume())}),window.addEventListener("keydown",B=>{B.code!=="Enter"||B.repeat||Xe!=="title"&&Xe!=="ended"&&Xe!=="pause"||(B.preventDefault(),Xe==="pause"?nt():Ze())});const xt=B=>{var J;B&&(window.parent===window||(J=navigator.userActivation)!=null&&J.hasBeenActive)&&B.focus({preventScroll:!0})};let Xe=null,lt=!1;function Ee(){const B=lt&&Xe===null;_.hidden===B&&(H=null,se=!0),_.hidden=!B,E.hidden=!B}let je="title";const Ne=(B,J,ae,q=!1)=>Ce("button",{id:B,type:"button",class:q?"toki-button toki-primary":"toki-button",text:J,onclick:ae}),He=(B,J,ae,q)=>Ce("div",{class:"toki-field"},[Ce("span",{class:"toki-label",text:B}),Ce("div",{class:"toki-segmented",role:"group","aria-label":B},J.map(he=>Ce("button",{type:"button",class:"toki-segment","aria-pressed":String(ae()===he.id),text:he.label,onclick:()=>{q(he.id),j(Xe)}})))]),T=(B,J,ae,q,he,Ue)=>{const _e=Ce("input",{type:"range",min:J,max:ae,step:q,value:he,"aria-label":B,oninput:()=>{Ue(Number(_e.value)),s()}});return Ce("label",{class:"toki-field"},[Ce("span",{class:"toki-label",text:B}),_e])},S=(B,J,ae)=>{const q=Ce("input",{type:"checkbox","aria-label":B,oninput:()=>{ae(q.checked),s()}});return q.checked=J,Ce("label",{class:"toki-field toki-toggle"},[Ce("span",{class:"toki-label",text:B}),q])},z=()=>_m.length>0&&fn.hasStore()?Ne("toki-store","Store",()=>fn.openStore()):null;function j(B){if(Xe=B,Ee(),A.hidden=B===null,A.dataset.screen=B??"",p.hidden=Ae!=="playing"&&Ae!=="paused",H=null,B===null){A.replaceChildren(),xt(c);return}let J;if(B==="title")J=Ce("div",{class:"toki-panel toki-title"},[Ce("h1",{text:Sn(n.title)}),Ce("p",{class:"toki-tagline",text:Sn(n.tagline)}),Ce("p",{class:"toki-briefing",text:Sn(n.briefing)}),...(n.options||[]).map(ae=>He(Sn(ae.label),ae.choices.map(q=>({id:q.id,label:Sn(q.label)})),()=>we[ae.id],q=>{we[ae.id]=q})),Ce("div",{class:"toki-row"},[Ne("toki-play","Play",Ze,!0),z(),Ne("toki-settings","Settings",()=>{je="title",j("settings")}),Ne("toki-controls","Controls",()=>{je="title",j("controls")})])]);else if(B==="pause")J=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Paused"}),Ce("div",{class:"toki-column"},[Ne("toki-resume","Resume",nt,!0),z(),Ne("toki-settings","Settings",()=>{je="pause",j("settings")}),Ne("toki-controls","Controls",()=>{je="pause",j("controls")}),Ne("toki-restart","Restart",Ze),Ne("toki-title","Quit to title",V)])]);else if(B==="ended"){const ae=Math.max(0,Math.floor(me.snapshot().score||0)),q=he=>he.toLocaleString("en-US");J=Ce("div",{class:`toki-panel toki-ended ${Se?"toki-won":"toki-lost"}`},[Ce("p",{class:"toki-tagline",text:Se?"Run complete":"Run over"}),Ce("h2",{text:Sn(Oe.title)||(Se?"You made it":"Not this time")}),Oe.reason?Ce("p",{class:"toki-briefing",text:Sn(Oe.reason)}):null,Ce("div",{class:"toki-scoreline"},[Ce("div",{class:"toki-score"},[Ce("span",{class:"toki-label",text:"Score"}),Ce("strong",{text:q(ae)})]),Ce("div",{class:"toki-score toki-best"},[Ce("span",{class:"toki-label",text:Oe.newBest?"New best":"Best"}),Ce("strong",{text:q(Math.max(r,ae))})])]),Oe.results.length?Ce("dl",{class:"toki-results"},Oe.results.flatMap(he=>[Ce("dt",{text:Sn(he.label)}),Ce("dd",{text:Sn(he.value)})])):null,Ce("div",{class:"toki-row"},[Ne("toki-again","Play again",Ze,!0),!Se&&dv&&me.resume&&fn.hasContinue()?Ne("toki-continue","Continue",()=>fn.offerContinue()):null,z(),Ne("toki-title","Title",V)])])}else if(B==="settings")J=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Settings"}),T("Volume",0,1,.05,t.volume,ae=>{t.volume=ae,D.gain.value=ae}),T("Look sensitivity",.2,3,.1,t.sensitivity,ae=>{t.sensitivity=ae}),S("Invert look up and down",t.invertY,ae=>{t.invertY=ae}),He("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,ae=>{t.quality=ae,w.shadowMap.enabled=ae!=="low",N=1,O=!1,R=0,U(),s()}),S("Reduce motion",t.reducedMotion,ae=>{t.reducedMotion=ae}),Ce("div",{class:"toki-row"},[Ne("toki-back","Back",()=>j(je),!0)])]);else{const ae=[["Move",uv[0][1],"Left stick"],["Look",uv[1][1],"Right stick"],...$e.map(q=>[n.actions[q],fv[q].keyboard,fv[q].controller]),["Pause","Esc or P","Start"]];J=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Controls"}),Ce("table",{class:"toki-table"},[Ce("thead",{},[Ce("tr",{},[Ce("th",{text:""}),Ce("th",{text:"Keyboard and mouse"}),Ce("th",{text:"Controller"})])]),Ce("tbody",{},ae.map(([q,he,Ue])=>Ce("tr",{},[Ce("th",{text:q}),Ce("td",{text:he}),Ce("td",{text:Ue})])))]),Ce("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ce("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ce("div",{class:"toki-row"},[Ne("toki-back","Back",()=>j(je),!0)])])}A.replaceChildren(J),A.scrollTop=0,xt(J.querySelector(".toki-primary"))}const Q=()=>{var ae;const B=e.clientWidth||1,J=e.clientHeight||1;U(),w.setSize(B,J,!1),me.camera.aspect=B/J,me.camera.updateProjectionMatrix(),u.width=B,u.height=J,H=null,se=!0,(ae=me.resize)==null||ae.call(me,B,J)};new ResizeObserver(Q).observe(e),Q();const ce=new W,fe=new W;let ie=mc;const re=()=>{const B=me.scene,J={...mc,environment:B.environment!==null,fog:B.fog!==null,post:typeof me.render=="function"};return B.traverseVisible(ae=>{if(ae instanceof Ou){J.lights+=1,ae.castShadow&&(J.shadowLights+=1);return}if(!(ae instanceof Ot))return;J.meshes+=1,ae.castShadow&&(J.casters+=1);const q=Array.isArray(ae.material)?ae.material[0]:ae.material;q&&(q instanceof Pn?(J.lit+=1,(q.map||q.bumpMap||q.normalMap||q.roughnessMap)&&(J.textured+=1),(q.bumpMap||q.normalMap)&&(J.relief+=1),(J.environment||q.envMap)&&(J.reflecting+=1)):q instanceof gE||q instanceof mE||q instanceof Mg?(J.lit+=1,(q.map||q.bumpMap||q.normalMap)&&(J.textured+=1),(q.bumpMap||q.normalMap)&&(J.relief+=1),!(q instanceof Mg)&&q.envMap&&(J.reflecting+=1)):q instanceof No?J.unlit+=1:J.custom+=1)}),J},de=[];let F=performance.now(),te=0,ne=0;const Te=B=>{var yt;const J=(B-F)/1e3;F=B;const ae=Math.min(Math.max(J,0),1/20);if(ne+=1,se){se=!1;const Tt=le.layout();for(const kt of pe)kt(Tt)}Ae==="playing"?(We.beginFrame(ae),me.update(ae,We),Ye+=1,Ie+=ae):(Ae==="title"||Ae==="ended")&&((yt=me.idle)==null||yt.call(me,ae)),w.info.reset(),me.render?me.render(w):w.render(me.scene,me.camera);const q=J>.25;Ae!=="paused"&&!q&&(de.push(J),de.length>90&&de.shift());const he=de.reduce((Tt,kt)=>Tt+kt,0)/Math.max(1,de.length),Ue=he>0?1/he:0;if(ne%6===0&&k.state==="running"){X.getFloatTimeDomainData(Y);let Tt=0;for(let kt=0;kt<Y.length;kt+=1)Tt+=Y[kt]*Y[kt];I=Math.max(I,Math.sqrt(Tt/Y.length))}if(q)te=0;else if(Ae!=="paused"&&de.length>=45&&!O){if(R>0)Ue<R*1.1&&(O=!0,N=1,U(),de.length=0),R=0,te=0;else if(te=Ue<50?te+J:0,te>1.5&&N>.5){const Tt=N===1;Tt&&(R=Ue),N=Math.max(.5,N*(Tt?.7:.85)),U(),te=0,de.length=0}}(ne===2||ne%60===0)&&(ie=re());const _e=me.snapshot();me.camera.getWorldPosition(fe),me.camera.getWorldDirection(ce);const et={phase:Ae,score:Math.max(0,Math.floor(_e.score||0)),progress:Math.min(1,Math.max(0,_e.progress||0)),health:Math.min(1,Math.max(0,_e.health??1)),stats:_e.stats||{},tick:Ye,runSeconds:Ie,fps:Ue,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:w.shadowMap.enabled,look:ie,audioPeak:I,camera:[fe.x,fe.y,fe.z],yaw:Math.atan2(ce.x,ce.z),pitch:Math.asin(Math.max(-1,Math.min(1,ce.y))),device:We.device};fn.report(et),ne===2&&fn.ready(),window.requestAnimationFrame(Te)};j("title"),window.requestAnimationFrame(Te)}function PC(){const n=pa.useRef(null),e=pa.useRef(!1);return pa.useEffect(()=>{e.current||!n.current||(e.current=!0,CC(yC,n.current))},[]),Tv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}Cx(document.getElementById("root")).render(Tv.jsx(PC,{}));
