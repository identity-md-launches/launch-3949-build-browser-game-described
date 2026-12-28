(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var xv={exports:{}},_u={},yv={exports:{}},ot={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ll=Symbol.for("react.element"),Vy=Symbol.for("react.portal"),Wy=Symbol.for("react.fragment"),Xy=Symbol.for("react.strict_mode"),Yy=Symbol.for("react.profiler"),$y=Symbol.for("react.provider"),qy=Symbol.for("react.context"),Ky=Symbol.for("react.forward_ref"),Zy=Symbol.for("react.suspense"),Jy=Symbol.for("react.memo"),Qy=Symbol.for("react.lazy"),Lm=Symbol.iterator;function jy(n){return n===null||typeof n!="object"?null:(n=Lm&&n[Lm]||n["@@iterator"],typeof n=="function"?n:null)}var Sv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Mv=Object.assign,wv={};function Ro(n,e,t){this.props=n,this.context=e,this.refs=wv,this.updater=t||Sv}Ro.prototype.isReactComponent={};Ro.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Ro.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Ev(){}Ev.prototype=Ro.prototype;function Jd(n,e,t){this.props=n,this.context=e,this.refs=wv,this.updater=t||Sv}var Qd=Jd.prototype=new Ev;Qd.constructor=Jd;Mv(Qd,Ro.prototype);Qd.isPureReactComponent=!0;var Nm=Array.isArray,Tv=Object.prototype.hasOwnProperty,jd={current:null},Av={key:!0,ref:!0,__self:!0,__source:!0};function bv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Tv.call(e,i)&&!Av.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:ll,type:n,key:s,ref:o,props:r,_owner:jd.current}}function eS(n,e){return{$$typeof:ll,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function ep(n){return typeof n=="object"&&n!==null&&n.$$typeof===ll}function tS(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Im=/\/+/g;function Wu(n,e){return typeof n=="object"&&n!==null&&n.key!=null?tS(""+n.key):e.toString(36)}function pc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case ll:case Vy:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Wu(o,0):i,Nm(r)?(t="",n!=null&&(t=n.replace(Im,"$&/")+"/"),pc(r,e,t,"",function(c){return c})):r!=null&&(ep(r)&&(r=eS(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Im,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Nm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Wu(s,a);o+=pc(s,e,t,l,r)}else if(l=jy(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Wu(s,a++),o+=pc(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function gl(n,e,t){if(n==null)return n;var i=[],r=0;return pc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function nS(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Dn={current:null},mc={transition:null},iS={ReactCurrentDispatcher:Dn,ReactCurrentBatchConfig:mc,ReactCurrentOwner:jd};function Rv(){throw Error("act(...) is not supported in production builds of React.")}ot.Children={map:gl,forEach:function(n,e,t){gl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return gl(n,function(){e++}),e},toArray:function(n){return gl(n,function(e){return e})||[]},only:function(n){if(!ep(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};ot.Component=Ro;ot.Fragment=Wy;ot.Profiler=Yy;ot.PureComponent=Jd;ot.StrictMode=Xy;ot.Suspense=Zy;ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=iS;ot.act=Rv;ot.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Mv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=jd.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)Tv.call(e,l)&&!Av.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:ll,type:n.type,key:r,ref:s,props:i,_owner:o}};ot.createContext=function(n){return n={$$typeof:qy,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:$y,_context:n},n.Consumer=n};ot.createElement=bv;ot.createFactory=function(n){var e=bv.bind(null,n);return e.type=n,e};ot.createRef=function(){return{current:null}};ot.forwardRef=function(n){return{$$typeof:Ky,render:n}};ot.isValidElement=ep;ot.lazy=function(n){return{$$typeof:Qy,_payload:{_status:-1,_result:n},_init:nS}};ot.memo=function(n,e){return{$$typeof:Jy,type:n,compare:e===void 0?null:e}};ot.startTransition=function(n){var e=mc.transition;mc.transition={};try{n()}finally{mc.transition=e}};ot.unstable_act=Rv;ot.useCallback=function(n,e){return Dn.current.useCallback(n,e)};ot.useContext=function(n){return Dn.current.useContext(n)};ot.useDebugValue=function(){};ot.useDeferredValue=function(n){return Dn.current.useDeferredValue(n)};ot.useEffect=function(n,e){return Dn.current.useEffect(n,e)};ot.useId=function(){return Dn.current.useId()};ot.useImperativeHandle=function(n,e,t){return Dn.current.useImperativeHandle(n,e,t)};ot.useInsertionEffect=function(n,e){return Dn.current.useInsertionEffect(n,e)};ot.useLayoutEffect=function(n,e){return Dn.current.useLayoutEffect(n,e)};ot.useMemo=function(n,e){return Dn.current.useMemo(n,e)};ot.useReducer=function(n,e,t){return Dn.current.useReducer(n,e,t)};ot.useRef=function(n){return Dn.current.useRef(n)};ot.useState=function(n){return Dn.current.useState(n)};ot.useSyncExternalStore=function(n,e,t){return Dn.current.useSyncExternalStore(n,e,t)};ot.useTransition=function(){return Dn.current.useTransition()};ot.version="18.3.1";yv.exports=ot;var ma=yv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rS=ma,sS=Symbol.for("react.element"),oS=Symbol.for("react.fragment"),aS=Object.prototype.hasOwnProperty,lS=rS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,cS={key:!0,ref:!0,__self:!0,__source:!0};function Cv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)aS.call(e,i)&&!cS.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:sS,type:n,key:s,ref:o,props:r,_owner:lS.current}}_u.Fragment=oS;_u.jsx=Cv;_u.jsxs=Cv;xv.exports=_u;var Pv=xv.exports;const gc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},uS="arcade-sdk",fS="arcade-host",Lv=2,oh=/^[a-z][a-z0-9-]{1,23}$/,Nv=4096;let vc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:gc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Dm=!1,ah=new Set,lh="",ch=null,ga=!1,uh=null,ra=!1,_c="",sa=null;function os(n){window.parent!==window&&window.parent.postMessage({ns:uS,v:Lv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==fS||e.v!==Lv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(ah=new Set(e.owned.filter(t=>typeof t=="string"&&oh.test(t))),typeof e.saved=="string"&&e.saved.length<=Nv&&(lh=e.saved),ra=e.store===!0,_c=typeof e.coin=="string"&&oh.test(e.coin)?e.coin:"",sa==null||sa(),sa=null):e.type==="continue"&&ga&&ch?(ga=!1,ch()):e.type==="pause"&&uh&&uh())});function hS(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);sa=()=>{window.clearTimeout(t),e()},os({type:"hello"})})}const mn={ready(){Dm||(Dm=!0,os({type:"ready"}))},gameplayStart(){ga=!1,os({type:"gameplayStart"})},gameOver(n,e){ga=!e,os({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){vc=n},owns(n){return ah.has(n)},setOwnedForPreview(n){ah=new Set(n.filter(e=>oh.test(e)))},onContinue(n){ch=n},onPause(n){uh=n},hasStore(){return ra},hasContinue(){return ra&&_c!==""},openStore(){ra&&os({type:"store"})},offerContinue(){ra&&_c&&ga&&os({type:"store",item:_c})},loadSaved(){return lh},save(n){n.length>Nv||(lh=n,os({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...vc,stats:{...vc.stats},camera:[...vc.camera]}),writable:!1,configurable:!1});var Iv={exports:{}},ii={},Dv={exports:{}},Uv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(D,I){var k=D.length;D.push(I);e:for(;0<k;){var B=k-1>>>1,J=D[B];if(0<r(J,I))D[B]=I,D[k]=J,k=B;else break e}}function t(D){return D.length===0?null:D[0]}function i(D){if(D.length===0)return null;var I=D[0],k=D.pop();if(k!==I){D[0]=k;e:for(var B=0,J=D.length,fe=J>>>1;B<fe;){var q=2*(B+1)-1,ce=D[q],ge=q+1,he=D[ge];if(0>r(ce,k))ge<J&&0>r(he,ce)?(D[B]=he,D[ge]=k,B=ge):(D[B]=ce,D[q]=k,B=q);else if(ge<J&&0>r(he,k))D[B]=he,D[ge]=k,B=ge;else break e}}return I}function r(D,I){var k=D.sortIndex-I.sortIndex;return k!==0?k:D.id-I.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,h=null,f=3,d=!1,m=!1,x=!1,g=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(D){for(var I=t(c);I!==null;){if(I.callback===null)i(c);else if(I.startTime<=D)i(c),I.sortIndex=I.expirationTime,e(l,I);else break;I=t(c)}}function S(D){if(x=!1,y(D),!m)if(t(l)!==null)m=!0,W(w);else{var I=t(c);I!==null&&C(S,I.startTime-D)}}function w(D,I){m=!1,x&&(x=!1,p(M),M=-1),d=!0;var k=f;try{for(y(I),h=t(l);h!==null&&(!(h.expirationTime>I)||D&&!U());){var B=h.callback;if(typeof B=="function"){h.callback=null,f=h.priorityLevel;var J=B(h.expirationTime<=I);I=n.unstable_now(),typeof J=="function"?h.callback=J:h===t(l)&&i(l),y(I)}else i(l);h=t(l)}if(h!==null)var fe=!0;else{var q=t(c);q!==null&&C(S,q.startTime-I),fe=!1}return fe}finally{h=null,f=k,d=!1}}var E=!1,_=null,M=-1,P=5,b=-1;function U(){return!(n.unstable_now()-b<P)}function N(){if(_!==null){var D=n.unstable_now();b=D;var I=!0;try{I=_(!0,D)}finally{I?z():(E=!1,_=null)}}else E=!1}var z;if(typeof v=="function")z=function(){v(N)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,$=L.port2;L.port1.onmessage=N,z=function(){$.postMessage(null)}}else z=function(){g(N,0)};function W(D){_=D,E||(E=!0,z())}function C(D,I){M=g(function(){D(n.unstable_now())},I)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(D){D.callback=null},n.unstable_continueExecution=function(){m||d||(m=!0,W(w))},n.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<D?Math.floor(1e3/D):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(D){switch(f){case 1:case 2:case 3:var I=3;break;default:I=f}var k=f;f=I;try{return D()}finally{f=k}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(D,I){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var k=f;f=D;try{return I()}finally{f=k}},n.unstable_scheduleCallback=function(D,I,k){var B=n.unstable_now();switch(typeof k=="object"&&k!==null?(k=k.delay,k=typeof k=="number"&&0<k?B+k:B):k=B,D){case 1:var J=-1;break;case 2:J=250;break;case 5:J=1073741823;break;case 4:J=1e4;break;default:J=5e3}return J=k+J,D={id:u++,callback:I,priorityLevel:D,startTime:k,expirationTime:J,sortIndex:-1},k>B?(D.sortIndex=k,e(c,D),t(l)===null&&D===t(c)&&(x?(p(M),M=-1):x=!0,C(S,k-B))):(D.sortIndex=J,e(l,D),m||d||(m=!0,W(w))),D},n.unstable_shouldYield=U,n.unstable_wrapCallback=function(D){var I=f;return function(){var k=f;f=I;try{return D.apply(this,arguments)}finally{f=k}}}})(Uv);Dv.exports=Uv;var dS=Dv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pS=ma,ni=dS;function Se(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Fv=new Set,Ia={};function ws(n,e){fo(n,e),fo(n+"Capture",e)}function fo(n,e){for(Ia[n]=e,n=0;n<e.length;n++)Fv.add(e[n])}var hr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),fh=Object.prototype.hasOwnProperty,mS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Um={},Fm={};function gS(n){return fh.call(Fm,n)?!0:fh.call(Um,n)?!1:mS.test(n)?Fm[n]=!0:(Um[n]=!0,!1)}function vS(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function _S(n,e,t,i){if(e===null||typeof e>"u"||vS(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Un(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var hn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){hn[n]=new Un(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];hn[e]=new Un(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){hn[n]=new Un(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){hn[n]=new Un(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){hn[n]=new Un(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){hn[n]=new Un(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){hn[n]=new Un(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){hn[n]=new Un(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){hn[n]=new Un(n,5,!1,n.toLowerCase(),null,!1,!1)});var tp=/[\-:]([a-z])/g;function np(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(tp,np);hn[e]=new Un(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(tp,np);hn[e]=new Un(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(tp,np);hn[e]=new Un(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){hn[n]=new Un(n,1,!1,n.toLowerCase(),null,!1,!1)});hn.xlinkHref=new Un("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){hn[n]=new Un(n,1,!1,n.toLowerCase(),null,!0,!0)});function ip(n,e,t,i){var r=hn.hasOwnProperty(e)?hn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(_S(e,t,r,i)&&(t=null),i||r===null?gS(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var gr=pS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,vl=Symbol.for("react.element"),Ws=Symbol.for("react.portal"),Xs=Symbol.for("react.fragment"),rp=Symbol.for("react.strict_mode"),hh=Symbol.for("react.profiler"),Ov=Symbol.for("react.provider"),kv=Symbol.for("react.context"),sp=Symbol.for("react.forward_ref"),dh=Symbol.for("react.suspense"),ph=Symbol.for("react.suspense_list"),op=Symbol.for("react.memo"),Ar=Symbol.for("react.lazy"),Bv=Symbol.for("react.offscreen"),Om=Symbol.iterator;function zo(n){return n===null||typeof n!="object"?null:(n=Om&&n[Om]||n["@@iterator"],typeof n=="function"?n:null)}var Ot=Object.assign,Xu;function oa(n){if(Xu===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Xu=e&&e[1]||""}return`
`+Xu+n}var Yu=!1;function $u(n,e){if(!n||Yu)return"";Yu=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Yu=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?oa(n):""}function xS(n){switch(n.tag){case 5:return oa(n.type);case 16:return oa("Lazy");case 13:return oa("Suspense");case 19:return oa("SuspenseList");case 0:case 2:case 15:return n=$u(n.type,!1),n;case 11:return n=$u(n.type.render,!1),n;case 1:return n=$u(n.type,!0),n;default:return""}}function mh(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Xs:return"Fragment";case Ws:return"Portal";case hh:return"Profiler";case rp:return"StrictMode";case dh:return"Suspense";case ph:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case kv:return(n.displayName||"Context")+".Consumer";case Ov:return(n._context.displayName||"Context")+".Provider";case sp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case op:return e=n.displayName||null,e!==null?e:mh(n.type)||"Memo";case Ar:e=n._payload,n=n._init;try{return mh(n(e))}catch{}}return null}function yS(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return mh(e);case 8:return e===rp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Yr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function zv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function SS(n){var e=zv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function _l(n){n._valueTracker||(n._valueTracker=SS(n))}function Hv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=zv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Oc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function gh(n,e){var t=e.checked;return Ot({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function km(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Yr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Gv(n,e){e=e.checked,e!=null&&ip(n,"checked",e,!1)}function vh(n,e){Gv(n,e);var t=Yr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?_h(n,e.type,t):e.hasOwnProperty("defaultValue")&&_h(n,e.type,Yr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Bm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function _h(n,e,t){(e!=="number"||Oc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var aa=Array.isArray;function no(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Yr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function xh(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Se(91));return Ot({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function zm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Se(92));if(aa(t)){if(1<t.length)throw Error(Se(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Yr(t)}}function Vv(n,e){var t=Yr(e.value),i=Yr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Hm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Wv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function yh(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Wv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var xl,Xv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(xl=xl||document.createElement("div"),xl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=xl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Da(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var va={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},MS=["Webkit","ms","Moz","O"];Object.keys(va).forEach(function(n){MS.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),va[e]=va[n]})});function Yv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||va.hasOwnProperty(n)&&va[n]?(""+e).trim():e+"px"}function $v(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Yv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var wS=Ot({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Sh(n,e){if(e){if(wS[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Se(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Se(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Se(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Se(62))}}function Mh(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wh=null;function ap(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Eh=null,io=null,ro=null;function Gm(n){if(n=fl(n)){if(typeof Eh!="function")throw Error(Se(280));var e=n.stateNode;e&&(e=wu(e),Eh(n.stateNode,n.type,e))}}function qv(n){io?ro?ro.push(n):ro=[n]:io=n}function Kv(){if(io){var n=io,e=ro;if(ro=io=null,Gm(n),e)for(n=0;n<e.length;n++)Gm(e[n])}}function Zv(n,e){return n(e)}function Jv(){}var qu=!1;function Qv(n,e,t){if(qu)return n(e,t);qu=!0;try{return Zv(n,e,t)}finally{qu=!1,(io!==null||ro!==null)&&(Jv(),Kv())}}function Ua(n,e){var t=n.stateNode;if(t===null)return null;var i=wu(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Se(231,e,typeof t));return t}var Th=!1;if(hr)try{var Ho={};Object.defineProperty(Ho,"passive",{get:function(){Th=!0}}),window.addEventListener("test",Ho,Ho),window.removeEventListener("test",Ho,Ho)}catch{Th=!1}function ES(n,e,t,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var _a=!1,kc=null,Bc=!1,Ah=null,TS={onError:function(n){_a=!0,kc=n}};function AS(n,e,t,i,r,s,o,a,l){_a=!1,kc=null,ES.apply(TS,arguments)}function bS(n,e,t,i,r,s,o,a,l){if(AS.apply(this,arguments),_a){if(_a){var c=kc;_a=!1,kc=null}else throw Error(Se(198));Bc||(Bc=!0,Ah=c)}}function Es(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function jv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Vm(n){if(Es(n)!==n)throw Error(Se(188))}function RS(n){var e=n.alternate;if(!e){if(e=Es(n),e===null)throw Error(Se(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Vm(r),n;if(s===i)return Vm(r),e;s=s.sibling}throw Error(Se(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Se(189))}}if(t.alternate!==i)throw Error(Se(190))}if(t.tag!==3)throw Error(Se(188));return t.stateNode.current===t?n:e}function e_(n){return n=RS(n),n!==null?t_(n):null}function t_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=t_(n);if(e!==null)return e;n=n.sibling}return null}var n_=ni.unstable_scheduleCallback,Wm=ni.unstable_cancelCallback,CS=ni.unstable_shouldYield,PS=ni.unstable_requestPaint,Ht=ni.unstable_now,LS=ni.unstable_getCurrentPriorityLevel,lp=ni.unstable_ImmediatePriority,i_=ni.unstable_UserBlockingPriority,zc=ni.unstable_NormalPriority,NS=ni.unstable_LowPriority,r_=ni.unstable_IdlePriority,xu=null,Vi=null;function IS(n){if(Vi&&typeof Vi.onCommitFiberRoot=="function")try{Vi.onCommitFiberRoot(xu,n,void 0,(n.current.flags&128)===128)}catch{}}var Li=Math.clz32?Math.clz32:FS,DS=Math.log,US=Math.LN2;function FS(n){return n>>>=0,n===0?32:31-(DS(n)/US|0)|0}var yl=64,Sl=4194304;function la(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Hc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=la(a):(s&=o,s!==0&&(i=la(s)))}else o=t&~r,o!==0?i=la(o):s!==0&&(i=la(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Li(e),r=1<<t,i|=n[t],e&=~r;return i}function OS(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function kS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Li(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=OS(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function bh(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function s_(){var n=yl;return yl<<=1,!(yl&4194240)&&(yl=64),n}function Ku(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function cl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Li(e),n[e]=t}function BS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Li(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function cp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Li(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var yt=0;function o_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var a_,up,l_,c_,u_,Rh=!1,Ml=[],Fr=null,Or=null,kr=null,Fa=new Map,Oa=new Map,Cr=[],zS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Xm(n,e){switch(n){case"focusin":case"focusout":Fr=null;break;case"dragenter":case"dragleave":Or=null;break;case"mouseover":case"mouseout":kr=null;break;case"pointerover":case"pointerout":Fa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Oa.delete(e.pointerId)}}function Go(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=fl(e),e!==null&&up(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function HS(n,e,t,i,r){switch(e){case"focusin":return Fr=Go(Fr,n,e,t,i,r),!0;case"dragenter":return Or=Go(Or,n,e,t,i,r),!0;case"mouseover":return kr=Go(kr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Fa.set(s,Go(Fa.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Oa.set(s,Go(Oa.get(s)||null,n,e,t,i,r)),!0}return!1}function f_(n){var e=cs(n.target);if(e!==null){var t=Es(e);if(t!==null){if(e=t.tag,e===13){if(e=jv(t),e!==null){n.blockedOn=e,u_(n.priority,function(){l_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function xc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Ch(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);wh=i,t.target.dispatchEvent(i),wh=null}else return e=fl(t),e!==null&&up(e),n.blockedOn=t,!1;e.shift()}return!0}function Ym(n,e,t){xc(n)&&t.delete(e)}function GS(){Rh=!1,Fr!==null&&xc(Fr)&&(Fr=null),Or!==null&&xc(Or)&&(Or=null),kr!==null&&xc(kr)&&(kr=null),Fa.forEach(Ym),Oa.forEach(Ym)}function Vo(n,e){n.blockedOn===e&&(n.blockedOn=null,Rh||(Rh=!0,ni.unstable_scheduleCallback(ni.unstable_NormalPriority,GS)))}function ka(n){function e(r){return Vo(r,n)}if(0<Ml.length){Vo(Ml[0],n);for(var t=1;t<Ml.length;t++){var i=Ml[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Fr!==null&&Vo(Fr,n),Or!==null&&Vo(Or,n),kr!==null&&Vo(kr,n),Fa.forEach(e),Oa.forEach(e),t=0;t<Cr.length;t++)i=Cr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Cr.length&&(t=Cr[0],t.blockedOn===null);)f_(t),t.blockedOn===null&&Cr.shift()}var so=gr.ReactCurrentBatchConfig,Gc=!0;function VS(n,e,t,i){var r=yt,s=so.transition;so.transition=null;try{yt=1,fp(n,e,t,i)}finally{yt=r,so.transition=s}}function WS(n,e,t,i){var r=yt,s=so.transition;so.transition=null;try{yt=4,fp(n,e,t,i)}finally{yt=r,so.transition=s}}function fp(n,e,t,i){if(Gc){var r=Ch(n,e,t,i);if(r===null)of(n,e,i,Vc,t),Xm(n,i);else if(HS(r,n,e,t,i))i.stopPropagation();else if(Xm(n,i),e&4&&-1<zS.indexOf(n)){for(;r!==null;){var s=fl(r);if(s!==null&&a_(s),s=Ch(n,e,t,i),s===null&&of(n,e,i,Vc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else of(n,e,i,null,t)}}var Vc=null;function Ch(n,e,t,i){if(Vc=null,n=ap(i),n=cs(n),n!==null)if(e=Es(n),e===null)n=null;else if(t=e.tag,t===13){if(n=jv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Vc=n,null}function h_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(LS()){case lp:return 1;case i_:return 4;case zc:case NS:return 16;case r_:return 536870912;default:return 16}default:return 16}}var Nr=null,hp=null,yc=null;function d_(){if(yc)return yc;var n,e=hp,t=e.length,i,r="value"in Nr?Nr.value:Nr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return yc=r.slice(n,1<i?1-i:void 0)}function Sc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function wl(){return!0}function $m(){return!1}function ri(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?wl:$m,this.isPropagationStopped=$m,this}return Ot(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=wl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=wl)},persist:function(){},isPersistent:wl}),e}var Co={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},dp=ri(Co),ul=Ot({},Co,{view:0,detail:0}),XS=ri(ul),Zu,Ju,Wo,yu=Ot({},ul,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Wo&&(Wo&&n.type==="mousemove"?(Zu=n.screenX-Wo.screenX,Ju=n.screenY-Wo.screenY):Ju=Zu=0,Wo=n),Zu)},movementY:function(n){return"movementY"in n?n.movementY:Ju}}),qm=ri(yu),YS=Ot({},yu,{dataTransfer:0}),$S=ri(YS),qS=Ot({},ul,{relatedTarget:0}),Qu=ri(qS),KS=Ot({},Co,{animationName:0,elapsedTime:0,pseudoElement:0}),ZS=ri(KS),JS=Ot({},Co,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),QS=ri(JS),jS=Ot({},Co,{data:0}),Km=ri(jS),eM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},tM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},nM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function iM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=nM[n])?!!e[n]:!1}function pp(){return iM}var rM=Ot({},ul,{key:function(n){if(n.key){var e=eM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Sc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?tM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pp,charCode:function(n){return n.type==="keypress"?Sc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Sc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),sM=ri(rM),oM=Ot({},yu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Zm=ri(oM),aM=Ot({},ul,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pp}),lM=ri(aM),cM=Ot({},Co,{propertyName:0,elapsedTime:0,pseudoElement:0}),uM=ri(cM),fM=Ot({},yu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),hM=ri(fM),dM=[9,13,27,32],mp=hr&&"CompositionEvent"in window,xa=null;hr&&"documentMode"in document&&(xa=document.documentMode);var pM=hr&&"TextEvent"in window&&!xa,p_=hr&&(!mp||xa&&8<xa&&11>=xa),Jm=" ",Qm=!1;function m_(n,e){switch(n){case"keyup":return dM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function g_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ys=!1;function mM(n,e){switch(n){case"compositionend":return g_(e);case"keypress":return e.which!==32?null:(Qm=!0,Jm);case"textInput":return n=e.data,n===Jm&&Qm?null:n;default:return null}}function gM(n,e){if(Ys)return n==="compositionend"||!mp&&m_(n,e)?(n=d_(),yc=hp=Nr=null,Ys=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return p_&&e.locale!=="ko"?null:e.data;default:return null}}var vM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!vM[n.type]:e==="textarea"}function v_(n,e,t,i){qv(i),e=Wc(e,"onChange"),0<e.length&&(t=new dp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var ya=null,Ba=null;function _M(n){R_(n,0)}function Su(n){var e=Ks(n);if(Hv(e))return n}function xM(n,e){if(n==="change")return e}var __=!1;if(hr){var ju;if(hr){var ef="oninput"in document;if(!ef){var e0=document.createElement("div");e0.setAttribute("oninput","return;"),ef=typeof e0.oninput=="function"}ju=ef}else ju=!1;__=ju&&(!document.documentMode||9<document.documentMode)}function t0(){ya&&(ya.detachEvent("onpropertychange",x_),Ba=ya=null)}function x_(n){if(n.propertyName==="value"&&Su(Ba)){var e=[];v_(e,Ba,n,ap(n)),Qv(_M,e)}}function yM(n,e,t){n==="focusin"?(t0(),ya=e,Ba=t,ya.attachEvent("onpropertychange",x_)):n==="focusout"&&t0()}function SM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Su(Ba)}function MM(n,e){if(n==="click")return Su(e)}function wM(n,e){if(n==="input"||n==="change")return Su(e)}function EM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Di=typeof Object.is=="function"?Object.is:EM;function za(n,e){if(Di(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!fh.call(e,r)||!Di(n[r],e[r]))return!1}return!0}function n0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function i0(n,e){var t=n0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=n0(t)}}function y_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?y_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function S_(){for(var n=window,e=Oc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Oc(n.document)}return e}function gp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function TM(n){var e=S_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&y_(t.ownerDocument.documentElement,t)){if(i!==null&&gp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=i0(t,s);var o=i0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var AM=hr&&"documentMode"in document&&11>=document.documentMode,$s=null,Ph=null,Sa=null,Lh=!1;function r0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Lh||$s==null||$s!==Oc(i)||(i=$s,"selectionStart"in i&&gp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Sa&&za(Sa,i)||(Sa=i,i=Wc(Ph,"onSelect"),0<i.length&&(e=new dp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=$s)))}function El(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var qs={animationend:El("Animation","AnimationEnd"),animationiteration:El("Animation","AnimationIteration"),animationstart:El("Animation","AnimationStart"),transitionend:El("Transition","TransitionEnd")},tf={},M_={};hr&&(M_=document.createElement("div").style,"AnimationEvent"in window||(delete qs.animationend.animation,delete qs.animationiteration.animation,delete qs.animationstart.animation),"TransitionEvent"in window||delete qs.transitionend.transition);function Mu(n){if(tf[n])return tf[n];if(!qs[n])return n;var e=qs[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in M_)return tf[n]=e[t];return n}var w_=Mu("animationend"),E_=Mu("animationiteration"),T_=Mu("animationstart"),A_=Mu("transitionend"),b_=new Map,s0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Kr(n,e){b_.set(n,e),ws(e,[n])}for(var nf=0;nf<s0.length;nf++){var rf=s0[nf],bM=rf.toLowerCase(),RM=rf[0].toUpperCase()+rf.slice(1);Kr(bM,"on"+RM)}Kr(w_,"onAnimationEnd");Kr(E_,"onAnimationIteration");Kr(T_,"onAnimationStart");Kr("dblclick","onDoubleClick");Kr("focusin","onFocus");Kr("focusout","onBlur");Kr(A_,"onTransitionEnd");fo("onMouseEnter",["mouseout","mouseover"]);fo("onMouseLeave",["mouseout","mouseover"]);fo("onPointerEnter",["pointerout","pointerover"]);fo("onPointerLeave",["pointerout","pointerover"]);ws("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ws("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ws("onBeforeInput",["compositionend","keypress","textInput","paste"]);ws("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ws("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ws("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ca="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),CM=new Set("cancel close invalid load scroll toggle".split(" ").concat(ca));function o0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,bS(i,e,void 0,n),n.currentTarget=null}function R_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;o0(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;o0(r,a,c),s=l}}}if(Bc)throw n=Ah,Bc=!1,Ah=null,n}function At(n,e){var t=e[Fh];t===void 0&&(t=e[Fh]=new Set);var i=n+"__bubble";t.has(i)||(C_(e,n,2,!1),t.add(i))}function sf(n,e,t){var i=0;e&&(i|=4),C_(t,n,i,e)}var Tl="_reactListening"+Math.random().toString(36).slice(2);function Ha(n){if(!n[Tl]){n[Tl]=!0,Fv.forEach(function(t){t!=="selectionchange"&&(CM.has(t)||sf(t,!1,n),sf(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Tl]||(e[Tl]=!0,sf("selectionchange",!1,e))}}function C_(n,e,t,i){switch(h_(e)){case 1:var r=VS;break;case 4:r=WS;break;default:r=fp}t=r.bind(null,e,t,n),r=void 0,!Th||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function of(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=cs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Qv(function(){var c=s,u=ap(t),h=[];e:{var f=b_.get(n);if(f!==void 0){var d=dp,m=n;switch(n){case"keypress":if(Sc(t)===0)break e;case"keydown":case"keyup":d=sM;break;case"focusin":m="focus",d=Qu;break;case"focusout":m="blur",d=Qu;break;case"beforeblur":case"afterblur":d=Qu;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=qm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=$S;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=lM;break;case w_:case E_:case T_:d=ZS;break;case A_:d=uM;break;case"scroll":d=XS;break;case"wheel":d=hM;break;case"copy":case"cut":case"paste":d=QS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=Zm}var x=(e&4)!==0,g=!x&&n==="scroll",p=x?f!==null?f+"Capture":null:f;x=[];for(var v=c,y;v!==null;){y=v;var S=y.stateNode;if(y.tag===5&&S!==null&&(y=S,p!==null&&(S=Ua(v,p),S!=null&&x.push(Ga(v,S,y)))),g)break;v=v.return}0<x.length&&(f=new d(f,m,null,t,u),h.push({event:f,listeners:x}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",d=n==="mouseout"||n==="pointerout",f&&t!==wh&&(m=t.relatedTarget||t.fromElement)&&(cs(m)||m[dr]))break e;if((d||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,d?(m=t.relatedTarget||t.toElement,d=c,m=m?cs(m):null,m!==null&&(g=Es(m),m!==g||m.tag!==5&&m.tag!==6)&&(m=null)):(d=null,m=c),d!==m)){if(x=qm,S="onMouseLeave",p="onMouseEnter",v="mouse",(n==="pointerout"||n==="pointerover")&&(x=Zm,S="onPointerLeave",p="onPointerEnter",v="pointer"),g=d==null?f:Ks(d),y=m==null?f:Ks(m),f=new x(S,v+"leave",d,t,u),f.target=g,f.relatedTarget=y,S=null,cs(u)===c&&(x=new x(p,v+"enter",m,t,u),x.target=y,x.relatedTarget=g,S=x),g=S,d&&m)t:{for(x=d,p=m,v=0,y=x;y;y=bs(y))v++;for(y=0,S=p;S;S=bs(S))y++;for(;0<v-y;)x=bs(x),v--;for(;0<y-v;)p=bs(p),y--;for(;v--;){if(x===p||p!==null&&x===p.alternate)break t;x=bs(x),p=bs(p)}x=null}else x=null;d!==null&&a0(h,f,d,x,!1),m!==null&&g!==null&&a0(h,g,m,x,!0)}}e:{if(f=c?Ks(c):window,d=f.nodeName&&f.nodeName.toLowerCase(),d==="select"||d==="input"&&f.type==="file")var w=xM;else if(jm(f))if(__)w=wM;else{w=SM;var E=yM}else(d=f.nodeName)&&d.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(w=MM);if(w&&(w=w(n,c))){v_(h,w,t,u);break e}E&&E(n,f,c),n==="focusout"&&(E=f._wrapperState)&&E.controlled&&f.type==="number"&&_h(f,"number",f.value)}switch(E=c?Ks(c):window,n){case"focusin":(jm(E)||E.contentEditable==="true")&&($s=E,Ph=c,Sa=null);break;case"focusout":Sa=Ph=$s=null;break;case"mousedown":Lh=!0;break;case"contextmenu":case"mouseup":case"dragend":Lh=!1,r0(h,t,u);break;case"selectionchange":if(AM)break;case"keydown":case"keyup":r0(h,t,u)}var _;if(mp)e:{switch(n){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Ys?m_(n,t)&&(M="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(M="onCompositionStart");M&&(p_&&t.locale!=="ko"&&(Ys||M!=="onCompositionStart"?M==="onCompositionEnd"&&Ys&&(_=d_()):(Nr=u,hp="value"in Nr?Nr.value:Nr.textContent,Ys=!0)),E=Wc(c,M),0<E.length&&(M=new Km(M,n,null,t,u),h.push({event:M,listeners:E}),_?M.data=_:(_=g_(t),_!==null&&(M.data=_)))),(_=pM?mM(n,t):gM(n,t))&&(c=Wc(c,"onBeforeInput"),0<c.length&&(u=new Km("onBeforeInput","beforeinput",null,t,u),h.push({event:u,listeners:c}),u.data=_))}R_(h,e)})}function Ga(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Wc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ua(n,t),s!=null&&i.unshift(Ga(n,s,r)),s=Ua(n,e),s!=null&&i.push(Ga(n,s,r))),n=n.return}return i}function bs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function a0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Ua(t,s),l!=null&&o.unshift(Ga(t,l,a))):r||(l=Ua(t,s),l!=null&&o.push(Ga(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var PM=/\r\n?/g,LM=/\u0000|\uFFFD/g;function l0(n){return(typeof n=="string"?n:""+n).replace(PM,`
`).replace(LM,"")}function Al(n,e,t){if(e=l0(e),l0(n)!==e&&t)throw Error(Se(425))}function Xc(){}var Nh=null,Ih=null;function Dh(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Uh=typeof setTimeout=="function"?setTimeout:void 0,NM=typeof clearTimeout=="function"?clearTimeout:void 0,c0=typeof Promise=="function"?Promise:void 0,IM=typeof queueMicrotask=="function"?queueMicrotask:typeof c0<"u"?function(n){return c0.resolve(null).then(n).catch(DM)}:Uh;function DM(n){setTimeout(function(){throw n})}function af(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),ka(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);ka(e)}function Br(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function u0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Po=Math.random().toString(36).slice(2),Hi="__reactFiber$"+Po,Va="__reactProps$"+Po,dr="__reactContainer$"+Po,Fh="__reactEvents$"+Po,UM="__reactListeners$"+Po,FM="__reactHandles$"+Po;function cs(n){var e=n[Hi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[dr]||t[Hi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=u0(n);n!==null;){if(t=n[Hi])return t;n=u0(n)}return e}n=t,t=n.parentNode}return null}function fl(n){return n=n[Hi]||n[dr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ks(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Se(33))}function wu(n){return n[Va]||null}var Oh=[],Zs=-1;function Zr(n){return{current:n}}function bt(n){0>Zs||(n.current=Oh[Zs],Oh[Zs]=null,Zs--)}function Tt(n,e){Zs++,Oh[Zs]=n.current,n.current=e}var $r={},wn=Zr($r),Hn=Zr(!1),ms=$r;function ho(n,e){var t=n.type.contextTypes;if(!t)return $r;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Gn(n){return n=n.childContextTypes,n!=null}function Yc(){bt(Hn),bt(wn)}function f0(n,e,t){if(wn.current!==$r)throw Error(Se(168));Tt(wn,e),Tt(Hn,t)}function P_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Se(108,yS(n)||"Unknown",r));return Ot({},t,i)}function $c(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||$r,ms=wn.current,Tt(wn,n),Tt(Hn,Hn.current),!0}function h0(n,e,t){var i=n.stateNode;if(!i)throw Error(Se(169));t?(n=P_(n,e,ms),i.__reactInternalMemoizedMergedChildContext=n,bt(Hn),bt(wn),Tt(wn,n)):bt(Hn),Tt(Hn,t)}var rr=null,Eu=!1,lf=!1;function L_(n){rr===null?rr=[n]:rr.push(n)}function OM(n){Eu=!0,L_(n)}function Jr(){if(!lf&&rr!==null){lf=!0;var n=0,e=yt;try{var t=rr;for(yt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}rr=null,Eu=!1}catch(r){throw rr!==null&&(rr=rr.slice(n+1)),n_(lp,Jr),r}finally{yt=e,lf=!1}}return null}var Js=[],Qs=0,qc=null,Kc=0,ui=[],fi=0,gs=null,or=1,ar="";function as(n,e){Js[Qs++]=Kc,Js[Qs++]=qc,qc=n,Kc=e}function N_(n,e,t){ui[fi++]=or,ui[fi++]=ar,ui[fi++]=gs,gs=n;var i=or;n=ar;var r=32-Li(i)-1;i&=~(1<<r),t+=1;var s=32-Li(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,or=1<<32-Li(e)+r|t<<r|i,ar=s+n}else or=1<<s|t<<r|i,ar=n}function vp(n){n.return!==null&&(as(n,1),N_(n,1,0))}function _p(n){for(;n===qc;)qc=Js[--Qs],Js[Qs]=null,Kc=Js[--Qs],Js[Qs]=null;for(;n===gs;)gs=ui[--fi],ui[fi]=null,ar=ui[--fi],ui[fi]=null,or=ui[--fi],ui[fi]=null}var ei=null,Qn=null,Ct=!1,bi=null;function I_(n,e){var t=pi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function d0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,ei=n,Qn=Br(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,ei=n,Qn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=gs!==null?{id:or,overflow:ar}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=pi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,ei=n,Qn=null,!0):!1;default:return!1}}function kh(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Bh(n){if(Ct){var e=Qn;if(e){var t=e;if(!d0(n,e)){if(kh(n))throw Error(Se(418));e=Br(t.nextSibling);var i=ei;e&&d0(n,e)?I_(i,t):(n.flags=n.flags&-4097|2,Ct=!1,ei=n)}}else{if(kh(n))throw Error(Se(418));n.flags=n.flags&-4097|2,Ct=!1,ei=n}}}function p0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ei=n}function bl(n){if(n!==ei)return!1;if(!Ct)return p0(n),Ct=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Dh(n.type,n.memoizedProps)),e&&(e=Qn)){if(kh(n))throw D_(),Error(Se(418));for(;e;)I_(n,e),e=Br(e.nextSibling)}if(p0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Se(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Qn=Br(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Qn=null}}else Qn=ei?Br(n.stateNode.nextSibling):null;return!0}function D_(){for(var n=Qn;n;)n=Br(n.nextSibling)}function po(){Qn=ei=null,Ct=!1}function xp(n){bi===null?bi=[n]:bi.push(n)}var kM=gr.ReactCurrentBatchConfig;function Xo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Se(309));var i=t.stateNode}if(!i)throw Error(Se(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Se(284));if(!t._owner)throw Error(Se(290,n))}return n}function Rl(n,e){throw n=Object.prototype.toString.call(e),Error(Se(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function m0(n){var e=n._init;return e(n._payload)}function U_(n){function e(p,v){if(n){var y=p.deletions;y===null?(p.deletions=[v],p.flags|=16):y.push(v)}}function t(p,v){if(!n)return null;for(;v!==null;)e(p,v),v=v.sibling;return null}function i(p,v){for(p=new Map;v!==null;)v.key!==null?p.set(v.key,v):p.set(v.index,v),v=v.sibling;return p}function r(p,v){return p=Vr(p,v),p.index=0,p.sibling=null,p}function s(p,v,y){return p.index=y,n?(y=p.alternate,y!==null?(y=y.index,y<v?(p.flags|=2,v):y):(p.flags|=2,v)):(p.flags|=1048576,v)}function o(p){return n&&p.alternate===null&&(p.flags|=2),p}function a(p,v,y,S){return v===null||v.tag!==6?(v=mf(y,p.mode,S),v.return=p,v):(v=r(v,y),v.return=p,v)}function l(p,v,y,S){var w=y.type;return w===Xs?u(p,v,y.props.children,S,y.key):v!==null&&(v.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Ar&&m0(w)===v.type)?(S=r(v,y.props),S.ref=Xo(p,v,y),S.return=p,S):(S=Rc(y.type,y.key,y.props,null,p.mode,S),S.ref=Xo(p,v,y),S.return=p,S)}function c(p,v,y,S){return v===null||v.tag!==4||v.stateNode.containerInfo!==y.containerInfo||v.stateNode.implementation!==y.implementation?(v=gf(y,p.mode,S),v.return=p,v):(v=r(v,y.children||[]),v.return=p,v)}function u(p,v,y,S,w){return v===null||v.tag!==7?(v=ds(y,p.mode,S,w),v.return=p,v):(v=r(v,y),v.return=p,v)}function h(p,v,y){if(typeof v=="string"&&v!==""||typeof v=="number")return v=mf(""+v,p.mode,y),v.return=p,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case vl:return y=Rc(v.type,v.key,v.props,null,p.mode,y),y.ref=Xo(p,null,v),y.return=p,y;case Ws:return v=gf(v,p.mode,y),v.return=p,v;case Ar:var S=v._init;return h(p,S(v._payload),y)}if(aa(v)||zo(v))return v=ds(v,p.mode,y,null),v.return=p,v;Rl(p,v)}return null}function f(p,v,y,S){var w=v!==null?v.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return w!==null?null:a(p,v,""+y,S);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case vl:return y.key===w?l(p,v,y,S):null;case Ws:return y.key===w?c(p,v,y,S):null;case Ar:return w=y._init,f(p,v,w(y._payload),S)}if(aa(y)||zo(y))return w!==null?null:u(p,v,y,S,null);Rl(p,y)}return null}function d(p,v,y,S,w){if(typeof S=="string"&&S!==""||typeof S=="number")return p=p.get(y)||null,a(v,p,""+S,w);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case vl:return p=p.get(S.key===null?y:S.key)||null,l(v,p,S,w);case Ws:return p=p.get(S.key===null?y:S.key)||null,c(v,p,S,w);case Ar:var E=S._init;return d(p,v,y,E(S._payload),w)}if(aa(S)||zo(S))return p=p.get(y)||null,u(v,p,S,w,null);Rl(v,S)}return null}function m(p,v,y,S){for(var w=null,E=null,_=v,M=v=0,P=null;_!==null&&M<y.length;M++){_.index>M?(P=_,_=null):P=_.sibling;var b=f(p,_,y[M],S);if(b===null){_===null&&(_=P);break}n&&_&&b.alternate===null&&e(p,_),v=s(b,v,M),E===null?w=b:E.sibling=b,E=b,_=P}if(M===y.length)return t(p,_),Ct&&as(p,M),w;if(_===null){for(;M<y.length;M++)_=h(p,y[M],S),_!==null&&(v=s(_,v,M),E===null?w=_:E.sibling=_,E=_);return Ct&&as(p,M),w}for(_=i(p,_);M<y.length;M++)P=d(_,p,M,y[M],S),P!==null&&(n&&P.alternate!==null&&_.delete(P.key===null?M:P.key),v=s(P,v,M),E===null?w=P:E.sibling=P,E=P);return n&&_.forEach(function(U){return e(p,U)}),Ct&&as(p,M),w}function x(p,v,y,S){var w=zo(y);if(typeof w!="function")throw Error(Se(150));if(y=w.call(y),y==null)throw Error(Se(151));for(var E=w=null,_=v,M=v=0,P=null,b=y.next();_!==null&&!b.done;M++,b=y.next()){_.index>M?(P=_,_=null):P=_.sibling;var U=f(p,_,b.value,S);if(U===null){_===null&&(_=P);break}n&&_&&U.alternate===null&&e(p,_),v=s(U,v,M),E===null?w=U:E.sibling=U,E=U,_=P}if(b.done)return t(p,_),Ct&&as(p,M),w;if(_===null){for(;!b.done;M++,b=y.next())b=h(p,b.value,S),b!==null&&(v=s(b,v,M),E===null?w=b:E.sibling=b,E=b);return Ct&&as(p,M),w}for(_=i(p,_);!b.done;M++,b=y.next())b=d(_,p,M,b.value,S),b!==null&&(n&&b.alternate!==null&&_.delete(b.key===null?M:b.key),v=s(b,v,M),E===null?w=b:E.sibling=b,E=b);return n&&_.forEach(function(N){return e(p,N)}),Ct&&as(p,M),w}function g(p,v,y,S){if(typeof y=="object"&&y!==null&&y.type===Xs&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case vl:e:{for(var w=y.key,E=v;E!==null;){if(E.key===w){if(w=y.type,w===Xs){if(E.tag===7){t(p,E.sibling),v=r(E,y.props.children),v.return=p,p=v;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Ar&&m0(w)===E.type){t(p,E.sibling),v=r(E,y.props),v.ref=Xo(p,E,y),v.return=p,p=v;break e}t(p,E);break}else e(p,E);E=E.sibling}y.type===Xs?(v=ds(y.props.children,p.mode,S,y.key),v.return=p,p=v):(S=Rc(y.type,y.key,y.props,null,p.mode,S),S.ref=Xo(p,v,y),S.return=p,p=S)}return o(p);case Ws:e:{for(E=y.key;v!==null;){if(v.key===E)if(v.tag===4&&v.stateNode.containerInfo===y.containerInfo&&v.stateNode.implementation===y.implementation){t(p,v.sibling),v=r(v,y.children||[]),v.return=p,p=v;break e}else{t(p,v);break}else e(p,v);v=v.sibling}v=gf(y,p.mode,S),v.return=p,p=v}return o(p);case Ar:return E=y._init,g(p,v,E(y._payload),S)}if(aa(y))return m(p,v,y,S);if(zo(y))return x(p,v,y,S);Rl(p,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,v!==null&&v.tag===6?(t(p,v.sibling),v=r(v,y),v.return=p,p=v):(t(p,v),v=mf(y,p.mode,S),v.return=p,p=v),o(p)):t(p,v)}return g}var mo=U_(!0),F_=U_(!1),Zc=Zr(null),Jc=null,js=null,yp=null;function Sp(){yp=js=Jc=null}function Mp(n){var e=Zc.current;bt(Zc),n._currentValue=e}function zh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function oo(n,e){Jc=n,yp=js=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Bn=!0),n.firstContext=null)}function vi(n){var e=n._currentValue;if(yp!==n)if(n={context:n,memoizedValue:e,next:null},js===null){if(Jc===null)throw Error(Se(308));js=n,Jc.dependencies={lanes:0,firstContext:n}}else js=js.next=n;return e}var us=null;function wp(n){us===null?us=[n]:us.push(n)}function O_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,wp(e)):(t.next=r.next,r.next=t),e.interleaved=t,pr(n,i)}function pr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var br=!1;function Ep(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function k_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function cr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function zr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,pt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,pr(n,t)}return r=i.interleaved,r===null?(e.next=e,wp(i)):(e.next=r.next,r.next=e),i.interleaved=e,pr(n,t)}function Mc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,cp(n,t)}}function g0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Qc(n,e,t,i){var r=n.updateQueue;br=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=n.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,u=c=l=null,a=s;do{var f=a.lane,d=a.eventTime;if((i&f)===f){u!==null&&(u=u.next={eventTime:d,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,x=a;switch(f=e,d=t,x.tag){case 1:if(m=x.payload,typeof m=="function"){h=m.call(d,h,f);break e}h=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=x.payload,f=typeof m=="function"?m.call(d,h,f):m,f==null)break e;h=Ot({},h,f);break e;case 2:br=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else d={eventTime:d,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=d,l=h):u=u.next=d,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(u===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);_s|=o,n.lanes=o,n.memoizedState=h}}function v0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Se(191,r));r.call(i)}}}var hl={},Wi=Zr(hl),Wa=Zr(hl),Xa=Zr(hl);function fs(n){if(n===hl)throw Error(Se(174));return n}function Tp(n,e){switch(Tt(Xa,e),Tt(Wa,n),Tt(Wi,hl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:yh(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=yh(e,n)}bt(Wi),Tt(Wi,e)}function go(){bt(Wi),bt(Wa),bt(Xa)}function B_(n){fs(Xa.current);var e=fs(Wi.current),t=yh(e,n.type);e!==t&&(Tt(Wa,n),Tt(Wi,t))}function Ap(n){Wa.current===n&&(bt(Wi),bt(Wa))}var It=Zr(0);function jc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var cf=[];function bp(){for(var n=0;n<cf.length;n++)cf[n]._workInProgressVersionPrimary=null;cf.length=0}var wc=gr.ReactCurrentDispatcher,uf=gr.ReactCurrentBatchConfig,vs=0,Ft=null,$t=null,rn=null,eu=!1,Ma=!1,Ya=0,BM=0;function gn(){throw Error(Se(321))}function Rp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Di(n[t],e[t]))return!1;return!0}function Cp(n,e,t,i,r,s){if(vs=s,Ft=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,wc.current=n===null||n.memoizedState===null?VM:WM,n=t(i,r),Ma){s=0;do{if(Ma=!1,Ya=0,25<=s)throw Error(Se(301));s+=1,rn=$t=null,e.updateQueue=null,wc.current=XM,n=t(i,r)}while(Ma)}if(wc.current=tu,e=$t!==null&&$t.next!==null,vs=0,rn=$t=Ft=null,eu=!1,e)throw Error(Se(300));return n}function Pp(){var n=Ya!==0;return Ya=0,n}function Bi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?Ft.memoizedState=rn=n:rn=rn.next=n,rn}function _i(){if($t===null){var n=Ft.alternate;n=n!==null?n.memoizedState:null}else n=$t.next;var e=rn===null?Ft.memoizedState:rn.next;if(e!==null)rn=e,$t=n;else{if(n===null)throw Error(Se(310));$t=n,n={memoizedState:$t.memoizedState,baseState:$t.baseState,baseQueue:$t.baseQueue,queue:$t.queue,next:null},rn===null?Ft.memoizedState=rn=n:rn=rn.next=n}return rn}function $a(n,e){return typeof e=="function"?e(n):e}function ff(n){var e=_i(),t=e.queue;if(t===null)throw Error(Se(311));t.lastRenderedReducer=n;var i=$t,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((vs&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var h={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Ft.lanes|=u,_s|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,Di(i,e.memoizedState)||(Bn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Ft.lanes|=s,_s|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function hf(n){var e=_i(),t=e.queue;if(t===null)throw Error(Se(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Di(s,e.memoizedState)||(Bn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function z_(){}function H_(n,e){var t=Ft,i=_i(),r=e(),s=!Di(i.memoizedState,r);if(s&&(i.memoizedState=r,Bn=!0),i=i.queue,Lp(W_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||rn!==null&&rn.memoizedState.tag&1){if(t.flags|=2048,qa(9,V_.bind(null,t,i,r,e),void 0,null),sn===null)throw Error(Se(349));vs&30||G_(t,e,r)}return r}function G_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Ft.updateQueue,e===null?(e={lastEffect:null,stores:null},Ft.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function V_(n,e,t,i){e.value=t,e.getSnapshot=i,X_(e)&&Y_(n)}function W_(n,e,t){return t(function(){X_(e)&&Y_(n)})}function X_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Di(n,t)}catch{return!0}}function Y_(n){var e=pr(n,1);e!==null&&Ni(e,n,1,-1)}function _0(n){var e=Bi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:$a,lastRenderedState:n},e.queue=n,n=n.dispatch=GM.bind(null,Ft,n),[e.memoizedState,n]}function qa(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Ft.updateQueue,e===null?(e={lastEffect:null,stores:null},Ft.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function $_(){return _i().memoizedState}function Ec(n,e,t,i){var r=Bi();Ft.flags|=n,r.memoizedState=qa(1|e,t,void 0,i===void 0?null:i)}function Tu(n,e,t,i){var r=_i();i=i===void 0?null:i;var s=void 0;if($t!==null){var o=$t.memoizedState;if(s=o.destroy,i!==null&&Rp(i,o.deps)){r.memoizedState=qa(e,t,s,i);return}}Ft.flags|=n,r.memoizedState=qa(1|e,t,s,i)}function x0(n,e){return Ec(8390656,8,n,e)}function Lp(n,e){return Tu(2048,8,n,e)}function q_(n,e){return Tu(4,2,n,e)}function K_(n,e){return Tu(4,4,n,e)}function Z_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function J_(n,e,t){return t=t!=null?t.concat([n]):null,Tu(4,4,Z_.bind(null,e,n),t)}function Np(){}function Q_(n,e){var t=_i();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Rp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function j_(n,e){var t=_i();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Rp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function ex(n,e,t){return vs&21?(Di(t,e)||(t=s_(),Ft.lanes|=t,_s|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Bn=!0),n.memoizedState=t)}function zM(n,e){var t=yt;yt=t!==0&&4>t?t:4,n(!0);var i=uf.transition;uf.transition={};try{n(!1),e()}finally{yt=t,uf.transition=i}}function tx(){return _i().memoizedState}function HM(n,e,t){var i=Gr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},nx(n))ix(e,t);else if(t=O_(n,e,t,i),t!==null){var r=Pn();Ni(t,n,i,r),rx(t,e,i)}}function GM(n,e,t){var i=Gr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(nx(n))ix(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Di(a,o)){var l=e.interleaved;l===null?(r.next=r,wp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=O_(n,e,r,i),t!==null&&(r=Pn(),Ni(t,n,i,r),rx(t,e,i))}}function nx(n){var e=n.alternate;return n===Ft||e!==null&&e===Ft}function ix(n,e){Ma=eu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function rx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,cp(n,t)}}var tu={readContext:vi,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useInsertionEffect:gn,useLayoutEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useMutableSource:gn,useSyncExternalStore:gn,useId:gn,unstable_isNewReconciler:!1},VM={readContext:vi,useCallback:function(n,e){return Bi().memoizedState=[n,e===void 0?null:e],n},useContext:vi,useEffect:x0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Ec(4194308,4,Z_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Ec(4194308,4,n,e)},useInsertionEffect:function(n,e){return Ec(4,2,n,e)},useMemo:function(n,e){var t=Bi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Bi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=HM.bind(null,Ft,n),[i.memoizedState,n]},useRef:function(n){var e=Bi();return n={current:n},e.memoizedState=n},useState:_0,useDebugValue:Np,useDeferredValue:function(n){return Bi().memoizedState=n},useTransition:function(){var n=_0(!1),e=n[0];return n=zM.bind(null,n[1]),Bi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Ft,r=Bi();if(Ct){if(t===void 0)throw Error(Se(407));t=t()}else{if(t=e(),sn===null)throw Error(Se(349));vs&30||G_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,x0(W_.bind(null,i,s,n),[n]),i.flags|=2048,qa(9,V_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Bi(),e=sn.identifierPrefix;if(Ct){var t=ar,i=or;t=(i&~(1<<32-Li(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Ya++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=BM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},WM={readContext:vi,useCallback:Q_,useContext:vi,useEffect:Lp,useImperativeHandle:J_,useInsertionEffect:q_,useLayoutEffect:K_,useMemo:j_,useReducer:ff,useRef:$_,useState:function(){return ff($a)},useDebugValue:Np,useDeferredValue:function(n){var e=_i();return ex(e,$t.memoizedState,n)},useTransition:function(){var n=ff($a)[0],e=_i().memoizedState;return[n,e]},useMutableSource:z_,useSyncExternalStore:H_,useId:tx,unstable_isNewReconciler:!1},XM={readContext:vi,useCallback:Q_,useContext:vi,useEffect:Lp,useImperativeHandle:J_,useInsertionEffect:q_,useLayoutEffect:K_,useMemo:j_,useReducer:hf,useRef:$_,useState:function(){return hf($a)},useDebugValue:Np,useDeferredValue:function(n){var e=_i();return $t===null?e.memoizedState=n:ex(e,$t.memoizedState,n)},useTransition:function(){var n=hf($a)[0],e=_i().memoizedState;return[n,e]},useMutableSource:z_,useSyncExternalStore:H_,useId:tx,unstable_isNewReconciler:!1};function Ti(n,e){if(n&&n.defaultProps){e=Ot({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Hh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Ot({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Au={isMounted:function(n){return(n=n._reactInternals)?Es(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Pn(),r=Gr(n),s=cr(i,r);s.payload=e,t!=null&&(s.callback=t),e=zr(n,s,r),e!==null&&(Ni(e,n,r,i),Mc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Pn(),r=Gr(n),s=cr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=zr(n,s,r),e!==null&&(Ni(e,n,r,i),Mc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Pn(),i=Gr(n),r=cr(t,i);r.tag=2,e!=null&&(r.callback=e),e=zr(n,r,i),e!==null&&(Ni(e,n,i,t),Mc(e,n,i))}};function y0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!za(t,i)||!za(r,s):!0}function sx(n,e,t){var i=!1,r=$r,s=e.contextType;return typeof s=="object"&&s!==null?s=vi(s):(r=Gn(e)?ms:wn.current,i=e.contextTypes,s=(i=i!=null)?ho(n,r):$r),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Au,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function S0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Au.enqueueReplaceState(e,e.state,null)}function Gh(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Ep(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=vi(s):(s=Gn(e)?ms:wn.current,r.context=ho(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Hh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Au.enqueueReplaceState(r,r.state,null),Qc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function vo(n,e){try{var t="",i=e;do t+=xS(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function df(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Vh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var YM=typeof WeakMap=="function"?WeakMap:Map;function ox(n,e,t){t=cr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){iu||(iu=!0,jh=i),Vh(n,e)},t}function ax(n,e,t){t=cr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Vh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Vh(n,e),typeof i!="function"&&(Hr===null?Hr=new Set([this]):Hr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function M0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new YM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=o1.bind(null,n,e,t),e.then(n,n))}function w0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function E0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=cr(-1,1),e.tag=2,zr(t,e,1))),t.lanes|=1),n)}var $M=gr.ReactCurrentOwner,Bn=!1;function Rn(n,e,t,i){e.child=n===null?F_(e,null,t,i):mo(e,n.child,t,i)}function T0(n,e,t,i,r){t=t.render;var s=e.ref;return oo(e,r),i=Cp(n,e,t,i,s,r),t=Pp(),n!==null&&!Bn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,mr(n,e,r)):(Ct&&t&&vp(e),e.flags|=1,Rn(n,e,i,r),e.child)}function A0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!zp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,lx(n,e,s,i,r)):(n=Rc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:za,t(o,i)&&n.ref===e.ref)return mr(n,e,r)}return e.flags|=1,n=Vr(s,i),n.ref=e.ref,n.return=e,e.child=n}function lx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(za(s,i)&&n.ref===e.ref)if(Bn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Bn=!0);else return e.lanes=n.lanes,mr(n,e,r)}return Wh(n,e,t,i,r)}function cx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Tt(to,qn),qn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Tt(to,qn),qn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Tt(to,qn),qn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Tt(to,qn),qn|=i;return Rn(n,e,r,t),e.child}function ux(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Wh(n,e,t,i,r){var s=Gn(t)?ms:wn.current;return s=ho(e,s),oo(e,r),t=Cp(n,e,t,i,s,r),i=Pp(),n!==null&&!Bn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,mr(n,e,r)):(Ct&&i&&vp(e),e.flags|=1,Rn(n,e,t,r),e.child)}function b0(n,e,t,i,r){if(Gn(t)){var s=!0;$c(e)}else s=!1;if(oo(e,r),e.stateNode===null)Tc(n,e),sx(e,t,i),Gh(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=vi(c):(c=Gn(t)?ms:wn.current,c=ho(e,c));var u=t.getDerivedStateFromProps,h=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&S0(e,o,i,c),br=!1;var f=e.memoizedState;o.state=f,Qc(e,i,o,r),l=e.memoizedState,a!==i||f!==l||Hn.current||br?(typeof u=="function"&&(Hh(e,t,u,i),l=e.memoizedState),(a=br||y0(e,t,a,i,f,l,c))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,k_(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:Ti(e.type,a),o.props=c,h=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=vi(l):(l=Gn(t)?ms:wn.current,l=ho(e,l));var d=t.getDerivedStateFromProps;(u=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&S0(e,o,i,l),br=!1,f=e.memoizedState,o.state=f,Qc(e,i,o,r);var m=e.memoizedState;a!==h||f!==m||Hn.current||br?(typeof d=="function"&&(Hh(e,t,d,i),m=e.memoizedState),(c=br||y0(e,t,c,i,f,m,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return Xh(n,e,t,i,s,r)}function Xh(n,e,t,i,r,s){ux(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&h0(e,t,!1),mr(n,e,s);i=e.stateNode,$M.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=mo(e,n.child,null,s),e.child=mo(e,null,a,s)):Rn(n,e,a,s),e.memoizedState=i.state,r&&h0(e,t,!0),e.child}function fx(n){var e=n.stateNode;e.pendingContext?f0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&f0(n,e.context,!1),Tp(n,e.containerInfo)}function R0(n,e,t,i,r){return po(),xp(r),e.flags|=256,Rn(n,e,t,i),e.child}var Yh={dehydrated:null,treeContext:null,retryLane:0};function $h(n){return{baseLanes:n,cachePool:null,transitions:null}}function hx(n,e,t){var i=e.pendingProps,r=It.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Tt(It,r&1),n===null)return Bh(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Cu(o,i,0,null),n=ds(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=$h(t),e.memoizedState=Yh,n):Ip(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return qM(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Vr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Vr(a,s):(s=ds(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?$h(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Yh,i}return s=n.child,n=s.sibling,i=Vr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Ip(n,e){return e=Cu({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Cl(n,e,t,i){return i!==null&&xp(i),mo(e,n.child,null,t),n=Ip(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function qM(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=df(Error(Se(422))),Cl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Cu({mode:"visible",children:i.children},r,0,null),s=ds(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&mo(e,n.child,null,o),e.child.memoizedState=$h(o),e.memoizedState=Yh,s);if(!(e.mode&1))return Cl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Se(419)),i=df(s,i,void 0),Cl(n,e,o,i)}if(a=(o&n.childLanes)!==0,Bn||a){if(i=sn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,pr(n,r),Ni(i,n,r,-1))}return Bp(),i=df(Error(Se(421))),Cl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=a1.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Qn=Br(r.nextSibling),ei=e,Ct=!0,bi=null,n!==null&&(ui[fi++]=or,ui[fi++]=ar,ui[fi++]=gs,or=n.id,ar=n.overflow,gs=e),e=Ip(e,i.children),e.flags|=4096,e)}function C0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),zh(n.return,e,t)}function pf(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function dx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Rn(n,e,i.children,t),i=It.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&C0(n,t,e);else if(n.tag===19)C0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Tt(It,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&jc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),pf(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&jc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}pf(e,!0,t,null,s);break;case"together":pf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Tc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function mr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),_s|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Se(153));if(e.child!==null){for(n=e.child,t=Vr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Vr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function KM(n,e,t){switch(e.tag){case 3:fx(e),po();break;case 5:B_(e);break;case 1:Gn(e.type)&&$c(e);break;case 4:Tp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Tt(Zc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Tt(It,It.current&1),e.flags|=128,null):t&e.child.childLanes?hx(n,e,t):(Tt(It,It.current&1),n=mr(n,e,t),n!==null?n.sibling:null);Tt(It,It.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return dx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Tt(It,It.current),i)break;return null;case 22:case 23:return e.lanes=0,cx(n,e,t)}return mr(n,e,t)}var px,qh,mx,gx;px=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};qh=function(){};mx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,fs(Wi.current);var s=null;switch(t){case"input":r=gh(n,r),i=gh(n,i),s=[];break;case"select":r=Ot({},r,{value:void 0}),i=Ot({},i,{value:void 0}),s=[];break;case"textarea":r=xh(n,r),i=xh(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Xc)}Sh(t,i);var o;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Ia.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Ia.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&At("scroll",n),s||a===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};gx=function(n,e,t,i){t!==i&&(e.flags|=4)};function Yo(n,e){if(!Ct)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function vn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function ZM(n,e,t){var i=e.pendingProps;switch(_p(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return vn(e),null;case 1:return Gn(e.type)&&Yc(),vn(e),null;case 3:return i=e.stateNode,go(),bt(Hn),bt(wn),bp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(bl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,bi!==null&&(nd(bi),bi=null))),qh(n,e),vn(e),null;case 5:Ap(e);var r=fs(Xa.current);if(t=e.type,n!==null&&e.stateNode!=null)mx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Se(166));return vn(e),null}if(n=fs(Wi.current),bl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Hi]=e,i[Va]=s,n=(e.mode&1)!==0,t){case"dialog":At("cancel",i),At("close",i);break;case"iframe":case"object":case"embed":At("load",i);break;case"video":case"audio":for(r=0;r<ca.length;r++)At(ca[r],i);break;case"source":At("error",i);break;case"img":case"image":case"link":At("error",i),At("load",i);break;case"details":At("toggle",i);break;case"input":km(i,s),At("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},At("invalid",i);break;case"textarea":zm(i,s),At("invalid",i)}Sh(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Al(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Al(i.textContent,a,n),r=["children",""+a]):Ia.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&At("scroll",i)}switch(t){case"input":_l(i),Bm(i,s,!0);break;case"textarea":_l(i),Hm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Xc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Wv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Hi]=e,n[Va]=i,px(n,e,!1,!1),e.stateNode=n;e:{switch(o=Mh(t,i),t){case"dialog":At("cancel",n),At("close",n),r=i;break;case"iframe":case"object":case"embed":At("load",n),r=i;break;case"video":case"audio":for(r=0;r<ca.length;r++)At(ca[r],n);r=i;break;case"source":At("error",n),r=i;break;case"img":case"image":case"link":At("error",n),At("load",n),r=i;break;case"details":At("toggle",n),r=i;break;case"input":km(n,i),r=gh(n,i),At("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Ot({},i,{value:void 0}),At("invalid",n);break;case"textarea":zm(n,i),r=xh(n,i),At("invalid",n);break;default:r=i}Sh(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?$v(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Xv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Da(n,l):typeof l=="number"&&Da(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ia.hasOwnProperty(s)?l!=null&&s==="onScroll"&&At("scroll",n):l!=null&&ip(n,s,l,o))}switch(t){case"input":_l(n),Bm(n,i,!1);break;case"textarea":_l(n),Hm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Yr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?no(n,!!i.multiple,s,!1):i.defaultValue!=null&&no(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Xc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return vn(e),null;case 6:if(n&&e.stateNode!=null)gx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Se(166));if(t=fs(Xa.current),fs(Wi.current),bl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Hi]=e,(s=i.nodeValue!==t)&&(n=ei,n!==null))switch(n.tag){case 3:Al(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Al(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Hi]=e,e.stateNode=i}return vn(e),null;case 13:if(bt(It),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ct&&Qn!==null&&e.mode&1&&!(e.flags&128))D_(),po(),e.flags|=98560,s=!1;else if(s=bl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Se(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Se(317));s[Hi]=e}else po(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;vn(e),s=!1}else bi!==null&&(nd(bi),bi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||It.current&1?Kt===0&&(Kt=3):Bp())),e.updateQueue!==null&&(e.flags|=4),vn(e),null);case 4:return go(),qh(n,e),n===null&&Ha(e.stateNode.containerInfo),vn(e),null;case 10:return Mp(e.type._context),vn(e),null;case 17:return Gn(e.type)&&Yc(),vn(e),null;case 19:if(bt(It),s=e.memoizedState,s===null)return vn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Yo(s,!1);else{if(Kt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=jc(n),o!==null){for(e.flags|=128,Yo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Tt(It,It.current&1|2),e.child}n=n.sibling}s.tail!==null&&Ht()>_o&&(e.flags|=128,i=!0,Yo(s,!1),e.lanes=4194304)}else{if(!i)if(n=jc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Yo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Ct)return vn(e),null}else 2*Ht()-s.renderingStartTime>_o&&t!==1073741824&&(e.flags|=128,i=!0,Yo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Ht(),e.sibling=null,t=It.current,Tt(It,i?t&1|2:t&1),e):(vn(e),null);case 22:case 23:return kp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?qn&1073741824&&(vn(e),e.subtreeFlags&6&&(e.flags|=8192)):vn(e),null;case 24:return null;case 25:return null}throw Error(Se(156,e.tag))}function JM(n,e){switch(_p(e),e.tag){case 1:return Gn(e.type)&&Yc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return go(),bt(Hn),bt(wn),bp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Ap(e),null;case 13:if(bt(It),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Se(340));po()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return bt(It),null;case 4:return go(),null;case 10:return Mp(e.type._context),null;case 22:case 23:return kp(),null;case 24:return null;default:return null}}var Pl=!1,yn=!1,QM=typeof WeakSet=="function"?WeakSet:Set,ke=null;function eo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){kt(n,e,i)}else t.current=null}function Kh(n,e,t){try{t()}catch(i){kt(n,e,i)}}var P0=!1;function jM(n,e){if(Nh=Gc,n=S_(),gp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,u=0,h=n,f=null;t:for(;;){for(var d;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(d=h.firstChild)!==null;)f=h,h=d;for(;;){if(h===n)break t;if(f===t&&++c===r&&(a=o),f===s&&++u===i&&(l=o),(d=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=d}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Ih={focusedElem:n,selectionRange:t},Gc=!1,ke=e;ke!==null;)if(e=ke,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,ke=n;else for(;ke!==null;){e=ke;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var x=m.memoizedProps,g=m.memoizedState,p=e.stateNode,v=p.getSnapshotBeforeUpdate(e.elementType===e.type?x:Ti(e.type,x),g);p.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Se(163))}}catch(S){kt(e,e.return,S)}if(n=e.sibling,n!==null){n.return=e.return,ke=n;break}ke=e.return}return m=P0,P0=!1,m}function wa(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Kh(e,t,s)}r=r.next}while(r!==i)}}function bu(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Zh(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function vx(n){var e=n.alternate;e!==null&&(n.alternate=null,vx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Hi],delete e[Va],delete e[Fh],delete e[UM],delete e[FM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function _x(n){return n.tag===5||n.tag===3||n.tag===4}function L0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||_x(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Jh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Xc));else if(i!==4&&(n=n.child,n!==null))for(Jh(n,e,t),n=n.sibling;n!==null;)Jh(n,e,t),n=n.sibling}function Qh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Qh(n,e,t),n=n.sibling;n!==null;)Qh(n,e,t),n=n.sibling}var ln=null,Ai=!1;function xr(n,e,t){for(t=t.child;t!==null;)xx(n,e,t),t=t.sibling}function xx(n,e,t){if(Vi&&typeof Vi.onCommitFiberUnmount=="function")try{Vi.onCommitFiberUnmount(xu,t)}catch{}switch(t.tag){case 5:yn||eo(t,e);case 6:var i=ln,r=Ai;ln=null,xr(n,e,t),ln=i,Ai=r,ln!==null&&(Ai?(n=ln,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):ln.removeChild(t.stateNode));break;case 18:ln!==null&&(Ai?(n=ln,t=t.stateNode,n.nodeType===8?af(n.parentNode,t):n.nodeType===1&&af(n,t),ka(n)):af(ln,t.stateNode));break;case 4:i=ln,r=Ai,ln=t.stateNode.containerInfo,Ai=!0,xr(n,e,t),ln=i,Ai=r;break;case 0:case 11:case 14:case 15:if(!yn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Kh(t,e,o),r=r.next}while(r!==i)}xr(n,e,t);break;case 1:if(!yn&&(eo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){kt(t,e,a)}xr(n,e,t);break;case 21:xr(n,e,t);break;case 22:t.mode&1?(yn=(i=yn)||t.memoizedState!==null,xr(n,e,t),yn=i):xr(n,e,t);break;default:xr(n,e,t)}}function N0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new QM),e.forEach(function(i){var r=l1.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Si(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:ln=a.stateNode,Ai=!1;break e;case 3:ln=a.stateNode.containerInfo,Ai=!0;break e;case 4:ln=a.stateNode.containerInfo,Ai=!0;break e}a=a.return}if(ln===null)throw Error(Se(160));xx(s,o,r),ln=null,Ai=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){kt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)yx(e,n),e=e.sibling}function yx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Si(e,n),Fi(n),i&4){try{wa(3,n,n.return),bu(3,n)}catch(x){kt(n,n.return,x)}try{wa(5,n,n.return)}catch(x){kt(n,n.return,x)}}break;case 1:Si(e,n),Fi(n),i&512&&t!==null&&eo(t,t.return);break;case 5:if(Si(e,n),Fi(n),i&512&&t!==null&&eo(t,t.return),n.flags&32){var r=n.stateNode;try{Da(r,"")}catch(x){kt(n,n.return,x)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Gv(r,s),Mh(a,o);var c=Mh(a,s);for(o=0;o<l.length;o+=2){var u=l[o],h=l[o+1];u==="style"?$v(r,h):u==="dangerouslySetInnerHTML"?Xv(r,h):u==="children"?Da(r,h):ip(r,u,h,c)}switch(a){case"input":vh(r,s);break;case"textarea":Vv(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var d=s.value;d!=null?no(r,!!s.multiple,d,!1):f!==!!s.multiple&&(s.defaultValue!=null?no(r,!!s.multiple,s.defaultValue,!0):no(r,!!s.multiple,s.multiple?[]:"",!1))}r[Va]=s}catch(x){kt(n,n.return,x)}}break;case 6:if(Si(e,n),Fi(n),i&4){if(n.stateNode===null)throw Error(Se(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(x){kt(n,n.return,x)}}break;case 3:if(Si(e,n),Fi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{ka(e.containerInfo)}catch(x){kt(n,n.return,x)}break;case 4:Si(e,n),Fi(n);break;case 13:Si(e,n),Fi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Fp=Ht())),i&4&&N0(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(yn=(c=yn)||u,Si(e,n),yn=c):Si(e,n),Fi(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(ke=n,u=n.child;u!==null;){for(h=ke=u;ke!==null;){switch(f=ke,d=f.child,f.tag){case 0:case 11:case 14:case 15:wa(4,f,f.return);break;case 1:eo(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(x){kt(i,t,x)}}break;case 5:eo(f,f.return);break;case 22:if(f.memoizedState!==null){D0(h);continue}}d!==null?(d.return=f,ke=d):D0(h)}u=u.sibling}e:for(u=null,h=n;;){if(h.tag===5){if(u===null){u=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Yv("display",o))}catch(x){kt(n,n.return,x)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(x){kt(n,n.return,x)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Si(e,n),Fi(n),i&4&&N0(n);break;case 21:break;default:Si(e,n),Fi(n)}}function Fi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(_x(t)){var i=t;break e}t=t.return}throw Error(Se(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Da(r,""),i.flags&=-33);var s=L0(n);Qh(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=L0(n);Jh(n,a,o);break;default:throw Error(Se(161))}}catch(l){kt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function e1(n,e,t){ke=n,Sx(n)}function Sx(n,e,t){for(var i=(n.mode&1)!==0;ke!==null;){var r=ke,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Pl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||yn;a=Pl;var c=yn;if(Pl=o,(yn=l)&&!c)for(ke=r;ke!==null;)o=ke,l=o.child,o.tag===22&&o.memoizedState!==null?U0(r):l!==null?(l.return=o,ke=l):U0(r);for(;s!==null;)ke=s,Sx(s),s=s.sibling;ke=r,Pl=a,yn=c}I0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,ke=s):I0(n)}}function I0(n){for(;ke!==null;){var e=ke;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:yn||bu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!yn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ti(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&v0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}v0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&ka(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Se(163))}yn||e.flags&512&&Zh(e)}catch(f){kt(e,e.return,f)}}if(e===n){ke=null;break}if(t=e.sibling,t!==null){t.return=e.return,ke=t;break}ke=e.return}}function D0(n){for(;ke!==null;){var e=ke;if(e===n){ke=null;break}var t=e.sibling;if(t!==null){t.return=e.return,ke=t;break}ke=e.return}}function U0(n){for(;ke!==null;){var e=ke;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{bu(4,e)}catch(l){kt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){kt(e,r,l)}}var s=e.return;try{Zh(e)}catch(l){kt(e,s,l)}break;case 5:var o=e.return;try{Zh(e)}catch(l){kt(e,o,l)}}}catch(l){kt(e,e.return,l)}if(e===n){ke=null;break}var a=e.sibling;if(a!==null){a.return=e.return,ke=a;break}ke=e.return}}var t1=Math.ceil,nu=gr.ReactCurrentDispatcher,Dp=gr.ReactCurrentOwner,gi=gr.ReactCurrentBatchConfig,pt=0,sn=null,Xt=null,fn=0,qn=0,to=Zr(0),Kt=0,Ka=null,_s=0,Ru=0,Up=0,Ea=null,kn=null,Fp=0,_o=1/0,ir=null,iu=!1,jh=null,Hr=null,Ll=!1,Ir=null,ru=0,Ta=0,ed=null,Ac=-1,bc=0;function Pn(){return pt&6?Ht():Ac!==-1?Ac:Ac=Ht()}function Gr(n){return n.mode&1?pt&2&&fn!==0?fn&-fn:kM.transition!==null?(bc===0&&(bc=s_()),bc):(n=yt,n!==0||(n=window.event,n=n===void 0?16:h_(n.type)),n):1}function Ni(n,e,t,i){if(50<Ta)throw Ta=0,ed=null,Error(Se(185));cl(n,t,i),(!(pt&2)||n!==sn)&&(n===sn&&(!(pt&2)&&(Ru|=t),Kt===4&&Pr(n,fn)),Vn(n,i),t===1&&pt===0&&!(e.mode&1)&&(_o=Ht()+500,Eu&&Jr()))}function Vn(n,e){var t=n.callbackNode;kS(n,e);var i=Hc(n,n===sn?fn:0);if(i===0)t!==null&&Wm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Wm(t),e===1)n.tag===0?OM(F0.bind(null,n)):L_(F0.bind(null,n)),IM(function(){!(pt&6)&&Jr()}),t=null;else{switch(o_(i)){case 1:t=lp;break;case 4:t=i_;break;case 16:t=zc;break;case 536870912:t=r_;break;default:t=zc}t=Cx(t,Mx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Mx(n,e){if(Ac=-1,bc=0,pt&6)throw Error(Se(327));var t=n.callbackNode;if(ao()&&n.callbackNode!==t)return null;var i=Hc(n,n===sn?fn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=su(n,i);else{e=i;var r=pt;pt|=2;var s=Ex();(sn!==n||fn!==e)&&(ir=null,_o=Ht()+500,hs(n,e));do try{r1();break}catch(a){wx(n,a)}while(!0);Sp(),nu.current=s,pt=r,Xt!==null?e=0:(sn=null,fn=0,e=Kt)}if(e!==0){if(e===2&&(r=bh(n),r!==0&&(i=r,e=td(n,r))),e===1)throw t=Ka,hs(n,0),Pr(n,i),Vn(n,Ht()),t;if(e===6)Pr(n,i);else{if(r=n.current.alternate,!(i&30)&&!n1(r)&&(e=su(n,i),e===2&&(s=bh(n),s!==0&&(i=s,e=td(n,s))),e===1))throw t=Ka,hs(n,0),Pr(n,i),Vn(n,Ht()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Se(345));case 2:ls(n,kn,ir);break;case 3:if(Pr(n,i),(i&130023424)===i&&(e=Fp+500-Ht(),10<e)){if(Hc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Pn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Uh(ls.bind(null,n,kn,ir),e);break}ls(n,kn,ir);break;case 4:if(Pr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Li(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Ht()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*t1(i/1960))-i,10<i){n.timeoutHandle=Uh(ls.bind(null,n,kn,ir),i);break}ls(n,kn,ir);break;case 5:ls(n,kn,ir);break;default:throw Error(Se(329))}}}return Vn(n,Ht()),n.callbackNode===t?Mx.bind(null,n):null}function td(n,e){var t=Ea;return n.current.memoizedState.isDehydrated&&(hs(n,e).flags|=256),n=su(n,e),n!==2&&(e=kn,kn=t,e!==null&&nd(e)),n}function nd(n){kn===null?kn=n:kn.push.apply(kn,n)}function n1(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Di(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Pr(n,e){for(e&=~Up,e&=~Ru,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Li(e),i=1<<t;n[t]=-1,e&=~i}}function F0(n){if(pt&6)throw Error(Se(327));ao();var e=Hc(n,0);if(!(e&1))return Vn(n,Ht()),null;var t=su(n,e);if(n.tag!==0&&t===2){var i=bh(n);i!==0&&(e=i,t=td(n,i))}if(t===1)throw t=Ka,hs(n,0),Pr(n,e),Vn(n,Ht()),t;if(t===6)throw Error(Se(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ls(n,kn,ir),Vn(n,Ht()),null}function Op(n,e){var t=pt;pt|=1;try{return n(e)}finally{pt=t,pt===0&&(_o=Ht()+500,Eu&&Jr())}}function xs(n){Ir!==null&&Ir.tag===0&&!(pt&6)&&ao();var e=pt;pt|=1;var t=gi.transition,i=yt;try{if(gi.transition=null,yt=1,n)return n()}finally{yt=i,gi.transition=t,pt=e,!(pt&6)&&Jr()}}function kp(){qn=to.current,bt(to)}function hs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,NM(t)),Xt!==null)for(t=Xt.return;t!==null;){var i=t;switch(_p(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Yc();break;case 3:go(),bt(Hn),bt(wn),bp();break;case 5:Ap(i);break;case 4:go();break;case 13:bt(It);break;case 19:bt(It);break;case 10:Mp(i.type._context);break;case 22:case 23:kp()}t=t.return}if(sn=n,Xt=n=Vr(n.current,null),fn=qn=e,Kt=0,Ka=null,Up=Ru=_s=0,kn=Ea=null,us!==null){for(e=0;e<us.length;e++)if(t=us[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}us=null}return n}function wx(n,e){do{var t=Xt;try{if(Sp(),wc.current=tu,eu){for(var i=Ft.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}eu=!1}if(vs=0,rn=$t=Ft=null,Ma=!1,Ya=0,Dp.current=null,t===null||t.return===null){Kt=1,Ka=e,Xt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=fn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var d=w0(o);if(d!==null){d.flags&=-257,E0(d,o,a,s,e),d.mode&1&&M0(s,c,e),e=d,l=c;var m=e.updateQueue;if(m===null){var x=new Set;x.add(l),e.updateQueue=x}else m.add(l);break e}else{if(!(e&1)){M0(s,c,e),Bp();break e}l=Error(Se(426))}}else if(Ct&&a.mode&1){var g=w0(o);if(g!==null){!(g.flags&65536)&&(g.flags|=256),E0(g,o,a,s,e),xp(vo(l,a));break e}}s=l=vo(l,a),Kt!==4&&(Kt=2),Ea===null?Ea=[s]:Ea.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=ox(s,l,e);g0(s,p);break e;case 1:a=l;var v=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Hr===null||!Hr.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=ax(s,a,e);g0(s,S);break e}}s=s.return}while(s!==null)}Ax(t)}catch(w){e=w,Xt===t&&t!==null&&(Xt=t=t.return);continue}break}while(!0)}function Ex(){var n=nu.current;return nu.current=tu,n===null?tu:n}function Bp(){(Kt===0||Kt===3||Kt===2)&&(Kt=4),sn===null||!(_s&268435455)&&!(Ru&268435455)||Pr(sn,fn)}function su(n,e){var t=pt;pt|=2;var i=Ex();(sn!==n||fn!==e)&&(ir=null,hs(n,e));do try{i1();break}catch(r){wx(n,r)}while(!0);if(Sp(),pt=t,nu.current=i,Xt!==null)throw Error(Se(261));return sn=null,fn=0,Kt}function i1(){for(;Xt!==null;)Tx(Xt)}function r1(){for(;Xt!==null&&!CS();)Tx(Xt)}function Tx(n){var e=Rx(n.alternate,n,qn);n.memoizedProps=n.pendingProps,e===null?Ax(n):Xt=e,Dp.current=null}function Ax(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=JM(t,e),t!==null){t.flags&=32767,Xt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Kt=6,Xt=null;return}}else if(t=ZM(t,e,qn),t!==null){Xt=t;return}if(e=e.sibling,e!==null){Xt=e;return}Xt=e=n}while(e!==null);Kt===0&&(Kt=5)}function ls(n,e,t){var i=yt,r=gi.transition;try{gi.transition=null,yt=1,s1(n,e,t,i)}finally{gi.transition=r,yt=i}return null}function s1(n,e,t,i){do ao();while(Ir!==null);if(pt&6)throw Error(Se(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Se(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(BS(n,s),n===sn&&(Xt=sn=null,fn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Ll||(Ll=!0,Cx(zc,function(){return ao(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=gi.transition,gi.transition=null;var o=yt;yt=1;var a=pt;pt|=4,Dp.current=null,jM(n,t),yx(t,n),TM(Ih),Gc=!!Nh,Ih=Nh=null,n.current=t,e1(t),PS(),pt=a,yt=o,gi.transition=s}else n.current=t;if(Ll&&(Ll=!1,Ir=n,ru=r),s=n.pendingLanes,s===0&&(Hr=null),IS(t.stateNode),Vn(n,Ht()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(iu)throw iu=!1,n=jh,jh=null,n;return ru&1&&n.tag!==0&&ao(),s=n.pendingLanes,s&1?n===ed?Ta++:(Ta=0,ed=n):Ta=0,Jr(),null}function ao(){if(Ir!==null){var n=o_(ru),e=gi.transition,t=yt;try{if(gi.transition=null,yt=16>n?16:n,Ir===null)var i=!1;else{if(n=Ir,Ir=null,ru=0,pt&6)throw Error(Se(331));var r=pt;for(pt|=4,ke=n.current;ke!==null;){var s=ke,o=s.child;if(ke.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(ke=c;ke!==null;){var u=ke;switch(u.tag){case 0:case 11:case 15:wa(8,u,s)}var h=u.child;if(h!==null)h.return=u,ke=h;else for(;ke!==null;){u=ke;var f=u.sibling,d=u.return;if(vx(u),u===c){ke=null;break}if(f!==null){f.return=d,ke=f;break}ke=d}}}var m=s.alternate;if(m!==null){var x=m.child;if(x!==null){m.child=null;do{var g=x.sibling;x.sibling=null,x=g}while(x!==null)}}ke=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,ke=o;else e:for(;ke!==null;){if(s=ke,s.flags&2048)switch(s.tag){case 0:case 11:case 15:wa(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,ke=p;break e}ke=s.return}}var v=n.current;for(ke=v;ke!==null;){o=ke;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,ke=y;else e:for(o=v;ke!==null;){if(a=ke,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:bu(9,a)}}catch(w){kt(a,a.return,w)}if(a===o){ke=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,ke=S;break e}ke=a.return}}if(pt=r,Jr(),Vi&&typeof Vi.onPostCommitFiberRoot=="function")try{Vi.onPostCommitFiberRoot(xu,n)}catch{}i=!0}return i}finally{yt=t,gi.transition=e}}return!1}function O0(n,e,t){e=vo(t,e),e=ox(n,e,1),n=zr(n,e,1),e=Pn(),n!==null&&(cl(n,1,e),Vn(n,e))}function kt(n,e,t){if(n.tag===3)O0(n,n,t);else for(;e!==null;){if(e.tag===3){O0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Hr===null||!Hr.has(i))){n=vo(t,n),n=ax(e,n,1),e=zr(e,n,1),n=Pn(),e!==null&&(cl(e,1,n),Vn(e,n));break}}e=e.return}}function o1(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Pn(),n.pingedLanes|=n.suspendedLanes&t,sn===n&&(fn&t)===t&&(Kt===4||Kt===3&&(fn&130023424)===fn&&500>Ht()-Fp?hs(n,0):Up|=t),Vn(n,e)}function bx(n,e){e===0&&(n.mode&1?(e=Sl,Sl<<=1,!(Sl&130023424)&&(Sl=4194304)):e=1);var t=Pn();n=pr(n,e),n!==null&&(cl(n,e,t),Vn(n,t))}function a1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),bx(n,t)}function l1(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Se(314))}i!==null&&i.delete(e),bx(n,t)}var Rx;Rx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Hn.current)Bn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Bn=!1,KM(n,e,t);Bn=!!(n.flags&131072)}else Bn=!1,Ct&&e.flags&1048576&&N_(e,Kc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Tc(n,e),n=e.pendingProps;var r=ho(e,wn.current);oo(e,t),r=Cp(null,e,i,n,r,t);var s=Pp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Gn(i)?(s=!0,$c(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Ep(e),r.updater=Au,e.stateNode=r,r._reactInternals=e,Gh(e,i,n,t),e=Xh(null,e,i,!0,s,t)):(e.tag=0,Ct&&s&&vp(e),Rn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Tc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=u1(i),n=Ti(i,n),r){case 0:e=Wh(null,e,i,n,t);break e;case 1:e=b0(null,e,i,n,t);break e;case 11:e=T0(null,e,i,n,t);break e;case 14:e=A0(null,e,i,Ti(i.type,n),t);break e}throw Error(Se(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),Wh(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),b0(n,e,i,r,t);case 3:e:{if(fx(e),n===null)throw Error(Se(387));i=e.pendingProps,s=e.memoizedState,r=s.element,k_(n,e),Qc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=vo(Error(Se(423)),e),e=R0(n,e,i,t,r);break e}else if(i!==r){r=vo(Error(Se(424)),e),e=R0(n,e,i,t,r);break e}else for(Qn=Br(e.stateNode.containerInfo.firstChild),ei=e,Ct=!0,bi=null,t=F_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(po(),i===r){e=mr(n,e,t);break e}Rn(n,e,i,t)}e=e.child}return e;case 5:return B_(e),n===null&&Bh(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Dh(i,r)?o=null:s!==null&&Dh(i,s)&&(e.flags|=32),ux(n,e),Rn(n,e,o,t),e.child;case 6:return n===null&&Bh(e),null;case 13:return hx(n,e,t);case 4:return Tp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=mo(e,null,i,t):Rn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),T0(n,e,i,r,t);case 7:return Rn(n,e,e.pendingProps,t),e.child;case 8:return Rn(n,e,e.pendingProps.children,t),e.child;case 12:return Rn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Tt(Zc,i._currentValue),i._currentValue=o,s!==null)if(Di(s.value,o)){if(s.children===r.children&&!Hn.current){e=mr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=cr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),zh(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Se(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),zh(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Rn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,oo(e,t),r=vi(r),i=i(r),e.flags|=1,Rn(n,e,i,t),e.child;case 14:return i=e.type,r=Ti(i,e.pendingProps),r=Ti(i.type,r),A0(n,e,i,r,t);case 15:return lx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),Tc(n,e),e.tag=1,Gn(i)?(n=!0,$c(e)):n=!1,oo(e,t),sx(e,i,r),Gh(e,i,r,t),Xh(null,e,i,!0,n,t);case 19:return dx(n,e,t);case 22:return cx(n,e,t)}throw Error(Se(156,e.tag))};function Cx(n,e){return n_(n,e)}function c1(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pi(n,e,t,i){return new c1(n,e,t,i)}function zp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function u1(n){if(typeof n=="function")return zp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===sp)return 11;if(n===op)return 14}return 2}function Vr(n,e){var t=n.alternate;return t===null?(t=pi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Rc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")zp(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Xs:return ds(t.children,r,s,e);case rp:o=8,r|=8;break;case hh:return n=pi(12,t,e,r|2),n.elementType=hh,n.lanes=s,n;case dh:return n=pi(13,t,e,r),n.elementType=dh,n.lanes=s,n;case ph:return n=pi(19,t,e,r),n.elementType=ph,n.lanes=s,n;case Bv:return Cu(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Ov:o=10;break e;case kv:o=9;break e;case sp:o=11;break e;case op:o=14;break e;case Ar:o=16,i=null;break e}throw Error(Se(130,n==null?n:typeof n,""))}return e=pi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function ds(n,e,t,i){return n=pi(7,n,i,e),n.lanes=t,n}function Cu(n,e,t,i){return n=pi(22,n,i,e),n.elementType=Bv,n.lanes=t,n.stateNode={isHidden:!1},n}function mf(n,e,t){return n=pi(6,n,null,e),n.lanes=t,n}function gf(n,e,t){return e=pi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function f1(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ku(0),this.expirationTimes=Ku(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ku(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Hp(n,e,t,i,r,s,o,a,l){return n=new f1(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=pi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ep(s),n}function h1(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ws,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Px(n){if(!n)return $r;n=n._reactInternals;e:{if(Es(n)!==n||n.tag!==1)throw Error(Se(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Gn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Se(171))}if(n.tag===1){var t=n.type;if(Gn(t))return P_(n,t,e)}return e}function Lx(n,e,t,i,r,s,o,a,l){return n=Hp(t,i,!0,n,r,s,o,a,l),n.context=Px(null),t=n.current,i=Pn(),r=Gr(t),s=cr(i,r),s.callback=e??null,zr(t,s,r),n.current.lanes=r,cl(n,r,i),Vn(n,i),n}function Pu(n,e,t,i){var r=e.current,s=Pn(),o=Gr(r);return t=Px(t),e.context===null?e.context=t:e.pendingContext=t,e=cr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=zr(r,e,o),n!==null&&(Ni(n,r,o,s),Mc(n,r,o)),o}function ou(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function k0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Gp(n,e){k0(n,e),(n=n.alternate)&&k0(n,e)}function d1(){return null}var Nx=typeof reportError=="function"?reportError:function(n){console.error(n)};function Vp(n){this._internalRoot=n}Lu.prototype.render=Vp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Se(409));Pu(n,e,null,null)};Lu.prototype.unmount=Vp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;xs(function(){Pu(null,n,null,null)}),e[dr]=null}};function Lu(n){this._internalRoot=n}Lu.prototype.unstable_scheduleHydration=function(n){if(n){var e=c_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Cr.length&&e!==0&&e<Cr[t].priority;t++);Cr.splice(t,0,n),t===0&&f_(n)}};function Wp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Nu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function B0(){}function p1(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=ou(o);s.call(c)}}var o=Lx(e,i,n,0,null,!1,!1,"",B0);return n._reactRootContainer=o,n[dr]=o.current,Ha(n.nodeType===8?n.parentNode:n),xs(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=ou(l);a.call(c)}}var l=Hp(n,0,!1,null,null,!1,!1,"",B0);return n._reactRootContainer=l,n[dr]=l.current,Ha(n.nodeType===8?n.parentNode:n),xs(function(){Pu(e,l,t,i)}),l}function Iu(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=ou(o);a.call(l)}}Pu(e,o,n,r)}else o=p1(t,e,n,r,i);return ou(o)}a_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=la(e.pendingLanes);t!==0&&(cp(e,t|1),Vn(e,Ht()),!(pt&6)&&(_o=Ht()+500,Jr()))}break;case 13:xs(function(){var i=pr(n,1);if(i!==null){var r=Pn();Ni(i,n,1,r)}}),Gp(n,1)}};up=function(n){if(n.tag===13){var e=pr(n,134217728);if(e!==null){var t=Pn();Ni(e,n,134217728,t)}Gp(n,134217728)}};l_=function(n){if(n.tag===13){var e=Gr(n),t=pr(n,e);if(t!==null){var i=Pn();Ni(t,n,e,i)}Gp(n,e)}};c_=function(){return yt};u_=function(n,e){var t=yt;try{return yt=n,e()}finally{yt=t}};Eh=function(n,e,t){switch(e){case"input":if(vh(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=wu(i);if(!r)throw Error(Se(90));Hv(i),vh(i,r)}}}break;case"textarea":Vv(n,t);break;case"select":e=t.value,e!=null&&no(n,!!t.multiple,e,!1)}};Zv=Op;Jv=xs;var m1={usingClientEntryPoint:!1,Events:[fl,Ks,wu,qv,Kv,Op]},$o={findFiberByHostInstance:cs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},g1={bundleType:$o.bundleType,version:$o.version,rendererPackageName:$o.rendererPackageName,rendererConfig:$o.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:gr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=e_(n),n===null?null:n.stateNode},findFiberByHostInstance:$o.findFiberByHostInstance||d1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Nl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Nl.isDisabled&&Nl.supportsFiber)try{xu=Nl.inject(g1),Vi=Nl}catch{}}ii.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=m1;ii.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Wp(e))throw Error(Se(200));return h1(n,e,null,t)};ii.createRoot=function(n,e){if(!Wp(n))throw Error(Se(299));var t=!1,i="",r=Nx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Hp(n,1,!1,null,null,t,!1,i,r),n[dr]=e.current,Ha(n.nodeType===8?n.parentNode:n),new Vp(e)};ii.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Se(188)):(n=Object.keys(n).join(","),Error(Se(268,n)));return n=e_(e),n=n===null?null:n.stateNode,n};ii.flushSync=function(n){return xs(n)};ii.hydrate=function(n,e,t){if(!Nu(e))throw Error(Se(200));return Iu(null,n,e,!0,t)};ii.hydrateRoot=function(n,e,t){if(!Wp(n))throw Error(Se(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=Nx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=Lx(e,null,n,1,t??null,r,!1,s,o),n[dr]=e.current,Ha(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Lu(e)};ii.render=function(n,e,t){if(!Nu(e))throw Error(Se(200));return Iu(null,n,e,!1,t)};ii.unmountComponentAtNode=function(n){if(!Nu(n))throw Error(Se(40));return n._reactRootContainer?(xs(function(){Iu(null,null,n,!1,function(){n._reactRootContainer=null,n[dr]=null})}),!0):!1};ii.unstable_batchedUpdates=Op;ii.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Nu(t))throw Error(Se(200));if(n==null||n._reactInternals===void 0)throw Error(Se(38));return Iu(n,e,t,!1,i)};ii.version="18.3.1-next-f1338f8080-20240426";function Ix(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ix)}catch(n){console.error(n)}}Ix(),Iv.exports=ii;var v1=Iv.exports,Dx,z0=v1;Dx=z0.createRoot,z0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Xp="187",_1=0,H0=1,x1=2,Cc=1,Ux=2,ua=3,ys=0,Wn=1,di=2,ps=0,Aa=1,xo=2,G0=3,V0=4,y1=5,Vs=100,S1=101,M1=102,w1=103,E1=104,T1=200,A1=201,b1=202,R1=203,Fx=204,Ox=205,C1=206,P1=207,L1=208,N1=209,I1=210,D1=211,U1=212,F1=213,O1=214,id=0,rd=1,sd=2,Za=3,od=4,ad=5,ld=6,cd=7,Du=0,k1=1,B1=2,ur=0,Yp=1,$p=2,qp=3,Uu=4,Kp=5,Zp=6,Jp=7,kx=300,yo=301,Ja=302,vf=303,_f=304,Qa=1e3,mi=1001,ud=1002,un=1003,z1=1004,Il=1005,zn=1006,xf=1007,Dr=1008,Jn=1009,Bx=1010,zx=1011,ja=1012,Qp=1013,Yi=1014,Ci=1015,Ln=1016,jp=1017,em=1018,So=1020,Hx=35902,Gx=35899,Vx=1021,Wx=1022,Gi=1023,qr=1026,Ur=1027,tm=1028,nm=1029,Ss=1030,im=1031,rm=1033,Pc=33776,Lc=33777,Nc=33778,Ic=33779,fd=35840,hd=35841,dd=35842,pd=35843,md=36196,gd=37492,vd=37496,_d=37488,xd=37489,au=37490,yd=37491,Sd=37808,Md=37809,wd=37810,Ed=37811,Td=37812,Ad=37813,bd=37814,Rd=37815,Cd=37816,Pd=37817,Ld=37818,Nd=37819,Id=37820,Dd=37821,Ud=36492,Fd=36494,Od=36495,kd=36283,Bd=36284,lu=36285,zd=36286,H1=3200,Mo=0,G1=1,Lr="",Kn="srgb",cu="srgb-linear",uu="linear",xt="srgb",yf=7680,V1=519,W1=512,X1=513,Y1=514,Xx=515,$1=516,q1=517,Yx=518,$x=519,K1=35044,W0=35048,X0="300 es",Pi=2e3,el=2001;function Z1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function J1(){const n=fu("canvas");return n.style.display="block",n}const Y0={};function $0(...n){const e="THREE."+n.shift();console.log(e,...n)}function qx(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=qx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function gt(...n){n=qx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Dc(...n){const e=n.join(" ");e in Y0||(Y0[e]=!0,Je(...n))}function Q1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const j1={[id]:id,[sd]:ld,[od]:od,[Za]:ad,[rd]:rd,[ld]:sd,[cd]:cd,[ad]:Za};class Ts{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let q0=1234567;const ba=Math.PI/180,tl=180/Math.PI;function As(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function sm(n,e){return(n%e+e)%e}function ew(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function tw(n,e,t){return n!==e?(t-n)/(e-n):0}function Ra(n,e,t){return(1-t)*n+t*e}function nw(n,e,t,i){return Ra(n,e,1-Math.exp(-t*i))}function iw(n,e=1){return e-Math.abs(sm(n,e*2)-e)}function rw(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function sw(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ow(n,e){return n+Math.floor(Math.random()*(e-n+1))}function aw(n,e){return n+Math.random()*(e-n)}function lw(n){return n*(.5-Math.random())}function cw(n){n!==void 0&&(q0=n);let e=q0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function uw(n){return n*ba}function fw(n){return n*tl}function hw(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function dw(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Kx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function pw(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),f=o((e-i)/2),d=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*u,a*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function om(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zx(n,e){if(e.constructor===Float32Array)return n;const t=om(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Jx(n,e){if(e.constructor===Float32Array)return n;const t=om(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const mw={DEG2RAD:ba,RAD2DEG:tl,generateUUID:As,clamp:rt,euclideanModulo:sm,mapLinear:ew,inverseLerp:tw,lerp:Ra,damp:nw,pingpong:iw,smoothstep:rw,smootherstep:sw,randInt:ow,randFloat:aw,randFloatSpread:lw,seededRandom:cw,degToRad:uw,radToDeg:fw,isPowerOfTwo:hw,ceilPowerOfTwo:dw,floorPowerOfTwo:Kx,setQuaternionFromProperEuler:pw,normalize:Jx,denormalize:Zx},Sm=class Sm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sm.prototype.isVector2=!0;let de=Sm;class Lo{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],d=s[o+1],m=s[o+2],x=s[o+3];if(h!==x||l!==f||c!==d||u!==m){let g=l*f+c*d+u*m+h*x;g<0&&(f=-f,d=-d,m=-m,x=-x,g=-g);let p=1-a;if(g<.9995){const v=Math.acos(g),y=Math.sin(v);p=Math.sin(p*v)/y,a=Math.sin(a*v)/y,l=l*p+f*a,c=c*p+d*a,u=u*p+m*a,h=h*p+x*a}else{l=l*p+f*a,c=c*p+d*a,u=u*p+m*a,h=h*p+x*a;const v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+u*h+l*d-c*f,e[t+1]=l*m+u*f+c*h-a*d,e[t+2]=c*m+u*d+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),f=l(i/2),d=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Mm=class Mm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(K0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(K0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sf.copy(this).projectOnVector(e),this.sub(Sf)}reflect(e){return this.sub(Sf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mm.prototype.isVector3=!0;let X=Mm;const Sf=new X,K0=new Lo,wm=class wm{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],x=r[0],g=r[3],p=r[6],v=r[1],y=r[4],S=r[7],w=r[2],E=r[5],_=r[8];return s[0]=o*x+a*v+l*w,s[3]=o*g+a*y+l*E,s[6]=o*p+a*S+l*_,s[1]=c*x+u*v+h*w,s[4]=c*g+u*y+h*E,s[7]=c*p+u*S+h*_,s[2]=f*x+d*v+m*w,s[5]=f*g+d*y+m*E,s[8]=f*p+d*S+m*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,m=t*h+i*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=h*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Dc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mf.makeScale(e,t)),this}rotate(e){return Dc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mf.makeRotation(-e)),this}translate(e,t){return Dc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wm.prototype.isMatrix3=!0;let Qe=wm;const Mf=new Qe,Z0=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),J0=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gw(){const n={enabled:!0,workingColorSpace:cu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===xt&&(r.r=fr(r.r),r.g=fr(r.g),r.b=fr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(r.r=lo(r.r),r.g=lo(r.g),r.b=lo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Lr?uu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cu]:{primaries:e,whitePoint:i,transfer:uu,toXYZ:Z0,fromXYZ:J0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:Z0,fromXYZ:J0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),n}const ut=gw();function fr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Rs;class vw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Rs===void 0&&(Rs=fu("canvas")),Rs.width=e.width,Rs.height=e.height;const r=Rs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Rs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=fr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fr(t[i]/255)*255):t[i]=fr(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _w=0;class am{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_w++}),this.uuid=As(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(wf(r[o].image)):s.push(wf(r[o]))}else s=wf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function wf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let xw=0;const Ef=new X;class Mn extends Ts{constructor(e=Mn.DEFAULT_IMAGE,t=Mn.DEFAULT_MAPPING,i=mi,r=mi,s=zn,o=Dr,a=Gi,l=Jn,c=Mn.DEFAULT_ANISOTROPY,u=Lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xw++}),this.uuid=As(),this.name="",this.source=new am(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ef).x}get height(){return this.source.getSize(Ef).y}get depth(){return this.source.getSize(Ef).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qa:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case ud:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qa:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case ud:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=kx;Mn.DEFAULT_ANISOTROPY=1;const Em=class Em{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,S=(d+1)/2,w=(p+1)/2,E=(u+f)/4,_=(h+x)/4,M=(m+g)/4;return y>S&&y>w?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=E/i,s=_/i):S>w?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=E/r,s=M/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=_/s,r=M/s),this.set(i,r,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Em.prototype.isVector4=!0;let Dt=Em;class yw extends Ts{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Mn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new am(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nn extends yw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Qx extends Mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sw extends Mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const vu=class vu{constructor(e,t,i,r,s,o,a,l,c,u,h,f,d,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,f,d,m,x,g)}set(e,t,i,r,s,o,a,l,c,u,h,f,d,m,x,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Cs.setFromMatrixColumn(e,0).length(),s=1/Cs.setFromMatrixColumn(e,1).length(),o=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*u,d=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,d=l*h,m=c*u,x=c*h;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,d=l*h,m=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,d=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+m,t[10]=f-x*h}else if(e.order==="XZY"){const f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mw,e,ww)}lookAt(e,t,i){const r=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),yr.crossVectors(i,Xn),yr.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),yr.crossVectors(i,Xn)),yr.normalize(),Dl.crossVectors(Xn,yr),r[0]=yr.x,r[4]=Dl.x,r[8]=Xn.x,r[1]=yr.y,r[5]=Dl.y,r[9]=Xn.y,r[2]=yr.z,r[6]=Dl.z,r[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],v=i[3],y=i[7],S=i[11],w=i[15],E=r[0],_=r[4],M=r[8],P=r[12],b=r[1],U=r[5],N=r[9],z=r[13],L=r[2],$=r[6],W=r[10],C=r[14],D=r[3],I=r[7],k=r[11],B=r[15];return s[0]=o*E+a*b+l*L+c*D,s[4]=o*_+a*U+l*$+c*I,s[8]=o*M+a*N+l*W+c*k,s[12]=o*P+a*z+l*C+c*B,s[1]=u*E+h*b+f*L+d*D,s[5]=u*_+h*U+f*$+d*I,s[9]=u*M+h*N+f*W+d*k,s[13]=u*P+h*z+f*C+d*B,s[2]=m*E+x*b+g*L+p*D,s[6]=m*_+x*U+g*$+p*I,s[10]=m*M+x*N+g*W+p*k,s[14]=m*P+x*z+g*C+p*B,s[3]=v*E+y*b+S*L+w*D,s[7]=v*_+y*U+S*$+w*I,s[11]=v*M+y*N+S*W+w*k,s[15]=v*P+y*z+S*C+w*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15],v=l*d-c*f,y=a*d-c*h,S=a*f-l*h,w=o*d-c*u,E=o*f-l*u,_=o*h-a*u;return t*(x*v-g*y+p*S)-i*(m*v-g*w+p*E)+r*(m*y-x*w+p*_)-s*(m*S-x*E+g*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=t*a-i*o,y=t*l-r*o,S=t*c-s*o,w=i*l-r*a,E=i*c-s*a,_=r*c-s*l,M=u*x-h*m,P=u*g-f*m,b=u*p-d*m,U=h*g-f*x,N=h*p-d*x,z=f*p-d*g,L=v*z-y*N+S*U+w*b-E*P+_*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const $=1/L;return e[0]=(a*z-l*N+c*U)*$,e[1]=(r*N-i*z-s*U)*$,e[2]=(x*_-g*E+p*w)*$,e[3]=(f*E-h*_-d*w)*$,e[4]=(l*b-o*z-c*P)*$,e[5]=(t*z-r*b+s*P)*$,e[6]=(g*S-m*_-p*y)*$,e[7]=(u*_-f*S+d*y)*$,e[8]=(o*N-a*b+c*M)*$,e[9]=(i*b-t*N-s*M)*$,e[10]=(m*E-x*S+p*v)*$,e[11]=(h*S-u*E-d*v)*$,e[12]=(a*P-o*U-l*M)*$,e[13]=(t*U-i*P+r*M)*$,e[14]=(x*y-m*w-g*v)*$,e[15]=(u*w-h*y+f*v)*$,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,m=s*h,x=o*u,g=o*h,p=a*h,v=l*c,y=l*u,S=l*h,w=i.x,E=i.y,_=i.z;return r[0]=(1-(x+p))*w,r[1]=(d+S)*w,r[2]=(m-y)*w,r[3]=0,r[4]=(d-S)*E,r[5]=(1-(f+p))*E,r[6]=(g+v)*E,r[7]=0,r[8]=(m+y)*_,r[9]=(g-v)*_,r[10]=(1-(f+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Cs.set(r[0],r[1],r[2]).length();const a=Cs.set(r[4],r[5],r[6]).length(),l=Cs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Mi.copy(this);const c=1/o,u=1/a,h=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=u,Mi.elements[5]*=u,Mi.elements[6]*=u,Mi.elements[8]*=h,Mi.elements[9]*=h,Mi.elements[10]*=h,t.setFromRotationMatrix(Mi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Pi,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r);let m,x;if(l)m=s/(o-s),x=o*s/(o-s);else if(a===Pi)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===el)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Pi,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),d=-(i+r)/(i-r);let m,x;if(l)m=1/(o-s),x=o/(o-s);else if(a===Pi)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===el)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};vu.prototype.isMatrix4=!0;let St=vu;const Cs=new X,Mi=new St,Mw=new X(0,0,0),ww=new X(1,1,1),yr=new X,Dl=new X,Xn=new X,Q0=new St,j0=new Lo;class $i{constructor(e=0,t=0,i=0,r=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Q0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Q0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return j0.setFromEuler(this),this.setFromQuaternion(j0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class jx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ew=0;const eg=new X,Ps=new Lo,Ji=new St,Ul=new X,qo=new X,Tw=new X,Aw=new Lo,tg=new X(1,0,0),ng=new X(0,1,0),ig=new X(0,0,1),rg={type:"added"},bw={type:"removed"},Ls={type:"childadded",child:null},Tf={type:"childremoved",child:null};class Zt extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ew++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();const e=new X,t=new $i,i=new Lo,r=new X(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new Qe}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=Zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(tg,e)}rotateY(e){return this.rotateOnAxis(ng,e)}rotateZ(e){return this.rotateOnAxis(ig,e)}translateOnAxis(e,t){return eg.copy(e).applyQuaternion(this.quaternion),this.position.add(eg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tg,e)}translateY(e){return this.translateOnAxis(ng,e)}translateZ(e){return this.translateOnAxis(ig,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ul.copy(e):Ul.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(qo,Ul,this.up):Ji.lookAt(Ul,qo,this.up),this.quaternion.setFromRotationMatrix(Ji),r&&(Ji.extractRotation(r.matrixWorld),Ps.setFromRotationMatrix(Ji),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rg),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bw),Tf.child=e,this.dispatchEvent(Tf),Tf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rg),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,e,Tw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,Aw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Zt.DEFAULT_UP=new X(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class qt extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Rw={type:"move"};class Af{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ey={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},Fl={h:0,s:0,l:0};function bf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class We{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ut.workingColorSpace){if(e=sm(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=bf(o,s,e+1/3),this.g=bf(o,s,e),this.b=bf(o,s,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,t=Kn){function i(s){s!==void 0&&parseFloat(s)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kn){const i=ey[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kn){return ut.workingToColorSpace(xn.copy(this),e),Math.round(rt(xn.r*255,0,255))*65536+Math.round(rt(xn.g*255,0,255))*256+Math.round(rt(xn.b*255,0,255))}getHexString(e=Kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(xn.copy(this),t);const i=xn.r,r=xn.g,s=xn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Kn){ut.workingToColorSpace(xn.copy(this),e);const t=xn.r,i=xn.g,r=xn.b;return e!==Kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(Fl);const i=Ra(Sr.h,Fl.h,t),r=Ra(Sr.s,Fl.s,t),s=Ra(Sr.l,Fl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new We;We.NAMES=ey;class lm{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=i}clone(){return new lm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class cm extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const wi=new X,Qi=new X,Rf=new X,ji=new X,Ns=new X,Is=new X,sg=new X,Cf=new X,Pf=new X,Lf=new X,Nf=new Dt,If=new Dt,Df=new Dt;class Ri{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),wi.subVectors(e,t),r.cross(wi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){wi.subVectors(r,t),Qi.subVectors(i,t),Rf.subVectors(e,t);const o=wi.dot(wi),a=wi.dot(Qi),l=wi.dot(Rf),c=Qi.dot(Qi),u=Qi.dot(Rf),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ji.x),l.addScaledVector(o,ji.y),l.addScaledVector(a,ji.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Nf.setScalar(0),If.setScalar(0),Df.setScalar(0),Nf.fromBufferAttribute(e,t),If.fromBufferAttribute(e,i),Df.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Nf,s.x),o.addScaledVector(If,s.y),o.addScaledVector(Df,s.z),o}static isFrontFacing(e,t,i,r){return wi.subVectors(i,t),Qi.subVectors(e,t),wi.cross(Qi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),wi.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Ri.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ns.subVectors(r,i),Is.subVectors(s,i),Cf.subVectors(e,i);const l=Ns.dot(Cf),c=Is.dot(Cf);if(l<=0&&c<=0)return t.copy(i);Pf.subVectors(e,r);const u=Ns.dot(Pf),h=Is.dot(Pf);if(u>=0&&h<=u)return t.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Ns,o);Lf.subVectors(e,s);const d=Ns.dot(Lf),m=Is.dot(Lf);if(m>=0&&d<=m)return t.copy(s);const x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Is,a);const g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return sg.subVectors(s,r),a=(h-u)/(h-u+(d-m)),t.copy(r).addScaledVector(sg,a);const p=1/(g+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(Ns,o).addScaledVector(Is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Qr{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ei):Ei.fromBufferAttribute(s,o),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ol.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ol.copy(i.boundingBox)),Ol.applyMatrix4(e.matrixWorld),this.union(Ol)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ko),kl.subVectors(this.max,Ko),Ds.subVectors(e.a,Ko),Us.subVectors(e.b,Ko),Fs.subVectors(e.c,Ko),Mr.subVectors(Us,Ds),wr.subVectors(Fs,Us),ts.subVectors(Ds,Fs);let t=[0,-Mr.z,Mr.y,0,-wr.z,wr.y,0,-ts.z,ts.y,Mr.z,0,-Mr.x,wr.z,0,-wr.x,ts.z,0,-ts.x,-Mr.y,Mr.x,0,-wr.y,wr.x,0,-ts.y,ts.x,0];return!Uf(t,Ds,Us,Fs,kl)||(t=[1,0,0,0,1,0,0,0,1],!Uf(t,Ds,Us,Fs,kl))?!1:(Bl.crossVectors(Mr,wr),t=[Bl.x,Bl.y,Bl.z],Uf(t,Ds,Us,Fs,kl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const er=[new X,new X,new X,new X,new X,new X,new X,new X],Ei=new X,Ol=new Qr,Ds=new X,Us=new X,Fs=new X,Mr=new X,wr=new X,ts=new X,Ko=new X,kl=new X,Bl=new X,ns=new X;function Uf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ns.fromArray(n,s);const a=r.x*Math.abs(ns.x)+r.y*Math.abs(ns.y)+r.z*Math.abs(ns.z),l=e.dot(ns),c=t.dot(ns),u=i.dot(ns);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Wt=new X,zl=new de;let Cw=0;class Xi extends Ts{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=K1,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=e!==void 0?om(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zl.fromBufferAttribute(this,t),zl.applyMatrix3(e),this.setXY(t,zl.x,zl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zx(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jx(e,this.array)}}class ty extends Xi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ny extends Xi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ht extends Xi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Pw=new Qr,Zo=new X,Ff=new X;class No{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Pw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zo.subVectors(e,this.center);const t=Zo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Zo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ff.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zo.copy(e.center).add(Ff)),this.expandByPoint(Zo.copy(e.center).sub(Ff))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Lw=0;const oi=new St,Of=new Zt,Os=new X,Yn=new Qr,Jo=new Qr,nn=new X;class jt extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lw++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Z1(e)?ny:ty)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return Of.lookAt(e),Of.updateMatrix(),this.applyMatrix4(Of.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Yn.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new No);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Jo.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Yn.min,Jo.min),Yn.expandByPoint(nn),nn.addVectors(Yn.max,Jo.max),Yn.expandByPoint(nn)):(Yn.expandByPoint(Jo.min),Yn.expandByPoint(Jo.max))}Yn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)nn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(nn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)nn.fromBufferAttribute(a,c),l&&(Os.fromBufferAttribute(e,c),nn.add(Os)),r=Math.max(r,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Xi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new X,l[P]=new X;const u=new X,h=new X,f=new X,d=new de,m=new de,x=new de,g=new X,p=new X;function v(P,b,U){c[P]=c[b]=c[U]=1,u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,U),d.fromBufferAttribute(s,P),m.fromBufferAttribute(s,b),x.fromBufferAttribute(s,U),h.sub(u),f.sub(u),m.sub(d),x.sub(d);const N=1/(m.x*x.y-x.x*m.y);isFinite(N)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(N),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(N),a[P].add(g),a[b].add(g),a[U].add(g),l[P].add(p),l[b].add(p),l[U].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,b=y.length;P<b;++P){const U=y[P],N=U.start,z=U.count;for(let L=N,$=N+z;L<$;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const S=new X,w=new X,E=new X,_=new X;function M(P){E.fromBufferAttribute(r,P),_.copy(E);const b=a[P];S.copy(b),S.sub(E.multiplyScalar(E.dot(b))).normalize(),w.crossVectors(_,b);const N=w.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,N)}for(let P=0,b=i.count;P<b;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Xi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new X,s=new X,o=new X,a=new X,l=new X,c=new X,u=new X,h=new X;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new Xi(f,u,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new jt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kf=new X,Nw=new X,Iw=new Qe;class Rr{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=kf.subVectors(i,t).cross(Nw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(kf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Iw.getNormalMatrix(e),r=this.coplanarPoint(kf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Dw=0;class vr extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dw++}),this.uuid=As(),this.name="",this.type="Material",this.blending=Aa,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fx,this.blendDst=Ox,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=V1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yf,this.stencilZFail=yf,this.stencilZPass=yf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Rr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new de().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const tr=new X,Bf=new X,Hl=new X,Gl=new X;class iy{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Bf.copy(e).add(t).multiplyScalar(.5),Hl.copy(t).sub(e).normalize(),Gl.copy(this.origin).sub(Bf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Hl),a=Gl.dot(this.direction),l=-Gl.dot(Hl),c=Gl.lengthSq(),u=Math.abs(1-o*o);let h,f,d,m;if(u>0)if(h=o*l-a,f=o*a-l,m=s*u,h>=0)if(f>=-m)if(f<=m){const x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Bf).addScaledVector(Hl,f),d}intersectSphere(e,t){if(e.radius<0)return null;tr.subVectors(e.center,this.origin);const i=tr.dot(this.direction),r=tr.dot(tr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,x=t.y-o.y,g=t.z-o.z,p=i.x-o.x,v=i.y-o.y,y=i.z-o.z,S=Math.abs(l),w=Math.abs(c),E=Math.abs(u);let _,M,P,b,U,N,z,L,$,W,C,D;if(S>=w&&S>=E?(P=l,N=h,$=m,D=p,l>=0?(_=c,M=u,b=f,U=d,z=x,L=g,W=v,C=y):(_=u,M=c,b=d,U=f,z=g,L=x,W=y,C=v)):w>=E?(P=c,N=f,$=x,D=v,c>=0?(_=u,M=l,b=d,U=h,z=g,L=m,W=y,C=p):(_=l,M=u,b=h,U=d,z=m,L=g,W=p,C=y)):(P=u,N=d,$=g,D=y,u>=0?(_=l,M=c,b=h,U=f,z=m,L=x,W=p,C=v):(_=c,M=l,b=f,U=h,z=x,L=m,W=v,C=p)),P===0)return null;const I=_/P,k=M/P,B=1/P,J=b-I*N,fe=U-k*N,q=z-I*$,ce=L-k*$,ge=W-I*D,he=C-k*D,Ae=ge*ce-he*q,Be=J*he-fe*ge,ft=q*fe-ce*J;if(r){if(Ae<0||Be<0||ft<0)return null}else if((Ae<0||Be<0||ft<0)&&(Ae>0||Be>0||ft>0))return null;const Xe=Ae+Be+ft;if(Xe===0)return null;const Ce=B*(Ae*N+Be*$+ft*D);return(Xe>0?Ce<0:Ce>0)?null:this.at(Ce/Xe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Io extends vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const og=new St,is=new iy,Vl=new No,ag=new X,Wl=new X,Xl=new X,Yl=new X,zf=new X,$l=new X,lg=new X,ql=new X;class Gt extends Zt{constructor(e=new jt,t=new Io){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){$l.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(zf.fromBufferAttribute(h,e),o?$l.addScaledVector(zf,u):$l.addScaledVector(zf.sub(t),u))}t.add($l)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vl.copy(i.boundingSphere),Vl.applyMatrix4(s),is.copy(e.ray).recast(e.near),!(Vl.containsPoint(is.origin)===!1&&(is.intersectSphere(Vl,ag)===null||is.origin.distanceToSquared(ag)>(e.far-e.near)**2))&&(og.copy(s).invert(),is.copy(e.ray).applyMatrix4(og),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let S=v,w=y;S<w;S+=3){const E=a.getX(S),_=a.getX(S+1),M=a.getX(S+2);r=Kl(this,p,e,i,c,u,h,E,_,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const v=a.getX(g),y=a.getX(g+1),S=a.getX(g+2);r=Kl(this,o,e,i,c,u,h,v,y,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=v,w=y;S<w;S+=3){const E=S,_=S+1,M=S+2;r=Kl(this,p,e,i,c,u,h,E,_,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const v=g,y=g+1,S=g+2;r=Kl(this,o,e,i,c,u,h,v,y,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function Uw(n,e,t,i,r,s,o,a){let l;if(e.side===Wn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ys,a),l===null)return null;ql.copy(a),ql.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ql);return c<t.near||c>t.far?null:{distance:c,point:ql.clone(),object:n}}function Kl(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Wl),n.getVertexPosition(l,Xl),n.getVertexPosition(c,Yl);const u=Uw(n,e,t,i,Wl,Xl,Yl,lg);if(u){const h=new X;Ri.getBarycoord(lg,Wl,Xl,Yl,h),r&&(u.uv=Ri.getInterpolatedAttribute(r,a,l,c,h,new de)),s&&(u.uv1=Ri.getInterpolatedAttribute(s,a,l,c,h,new de)),o&&(u.normal=Ri.getInterpolatedAttribute(o,a,l,c,h,new X),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new X,materialIndex:0};Ri.getNormal(Wl,Xl,Yl,f.normal),u.face=f,u.barycoord=h}return u}class ry extends Mn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=un,u=un,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cg extends Xi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ks=new St,ug=new St,Zl=[],fg=new Qr,Fw=new St,Qo=new Gt,jo=new No;class hg extends Gt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Fw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ks),fg.copy(e.boundingBox).applyMatrix4(ks),this.boundingBox.union(fg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new No),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ks),jo.copy(e.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(i),e.ray.intersectsSphere(jo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ks),ug.multiplyMatrices(i,ks),Qo.matrixWorld=ug,Qo.raycast(e,Zl);for(let o=0,a=Zl.length;o<a;o++){const l=Zl[o];l.instanceId=s,l.object=this,t.push(l)}Zl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ry(new Float32Array(r*this.count),r,this.count,tm,Ci));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const rs=new No,Ow=new de(.5,.5),Jl=new X;class nl{constructor(e=new Rr,t=new Rr,i=new Rr,r=new Rr,s=new Rr,o=new Rr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],m=s[8],x=s[9],g=s[10],p=s[11],v=s[12],y=s[13],S=s[14],w=s[15];if(r[0].setComponents(c-o,d-u,p-m,w-v).normalize(),r[1].setComponents(c+o,d+u,p+m,w+v).normalize(),r[2].setComponents(c+a,d+h,p+x,w+y).normalize(),r[3].setComponents(c-a,d-h,p-x,w-y).normalize(),i)r[4].setComponents(l,f,g,S).normalize(),r[5].setComponents(c-l,d-f,p-g,w-S).normalize();else if(r[4].setComponents(c-l,d-f,p-g,w-S).normalize(),t===Pi)r[5].setComponents(c+l,d+f,p+g,w+S).normalize();else if(t===el)r[5].setComponents(l,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);const t=Ow.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Jl.x=r.normal.x>0?e.max.x:e.min.x,Jl.y=r.normal.y>0?e.max.y:e.min.y,Jl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const dg=new St;class um{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];dg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new nl),i[r].setFromProjectionMatrix(dg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new nl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new um().copy(this)}}class sy extends vr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const pg=new St,Hd=new iy,Ql=new No,jl=new X;class kw extends Zt{constructor(e=new jt,t=new sy){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(r),Ql.radius+=s,e.ray.intersectsSphere(Ql)===!1)return;pg.copy(r).invert(),Hd.copy(e.ray).applyMatrix4(pg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){const g=c.getX(m);jl.fromBufferAttribute(h,g),mg(jl,g,l,r,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,x=d;m<x;m++)jl.fromBufferAttribute(h,m),mg(jl,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function mg(n,e,t,i,r,s,o){const a=Hd.distanceSqToPoint(n);if(a<t){const l=new X;Hd.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class oy extends Mn{constructor(e=[],t=yo,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bw extends Mn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wo extends Mn{constructor(e,t,i=Yi,r,s,o,a=un,l=un,c,u=qr,h=1){if(u!==qr&&u!==Ur)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new am(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ay extends wo{constructor(e,t=Yi,i=yo,r,s,o=un,a=un,l,c=qr){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ly extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Sn extends jt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(h,2));function m(x,g,p,v,y,S,w,E,_,M,P){const b=S/_,U=w/M,N=S/2,z=w/2,L=E/2,$=_+1,W=M+1;let C=0,D=0;const I=new X;for(let k=0;k<W;k++){const B=k*U-z;for(let J=0;J<$;J++){const fe=J*b-N;I[x]=fe*v,I[g]=B*y,I[p]=L,c.push(I.x,I.y,I.z),I[x]=0,I[g]=0,I[p]=E>0?1:-1,u.push(I.x,I.y,I.z),h.push(J/_),h.push(1-k/M),C+=1}}for(let k=0;k<M;k++)for(let B=0;B<_;B++){const J=f+B+$*k,fe=f+B+$*(k+1),q=f+(B+1)+$*(k+1),ce=f+(B+1)+$*k;l.push(J,fe,ce),l.push(fe,q,ce),D+=6}a.addGroup(d,D,P),d+=D,f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class hu extends jt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,m=i*2+s,x=r+1,g=new X,p=new X;for(let v=0;v<=m;v++){let y=0,S=0,w=0,E=0;if(v<=i){const P=v/i,b=P*Math.PI/2;S=-u-e*Math.cos(b),w=e*Math.sin(b),E=-e*Math.cos(b),y=P*h}else if(v<=i+s){const P=(v-i)/s;S=-u+P*t,w=e,E=0,y=h+P*f}else{const P=(v-i-s)/i,b=P*Math.PI/2;S=u+e*Math.sin(b),w=e*Math.cos(b),E=e*Math.sin(b),y=h+f+P*h}const _=Math.max(0,Math.min(1,y/d));let M=0;v===0?M=.5/r:v===m&&(M=-.5/r);for(let P=0;P<=r;P++){const b=P/r,U=b*Math.PI*2,N=Math.sin(U),z=Math.cos(U);p.x=-w*z,p.y=S,p.z=w*N,a.push(p.x,p.y,p.z),g.set(-w*z,E,w*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(b+M,_)}if(v>0){const P=(v-1)*x;for(let b=0;b<r;b++){const U=P+b,N=P+b+1,z=v*x+b,L=v*x+b+1;o.push(U,N,z),o.push(N,L,z)}}}this.setIndex(o),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Fu extends jt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new X,u=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=i+h/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class zt extends jt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],d=[];let m=0;const x=[],g=i/2;let p=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(d,2));function v(){const S=new X,w=new X;let E=0;const _=(t-e)/i;for(let M=0;M<=s;M++){const P=[],b=M/s,U=b*(t-e)+e;for(let N=0;N<=r;N++){const z=N/r,L=z*l+a,$=Math.sin(L),W=Math.cos(L);w.x=U*$,w.y=-b*i+g,w.z=U*W,h.push(w.x,w.y,w.z),S.set($,_,W).normalize(),f.push(S.x,S.y,S.z),d.push(z,1-b),P.push(m++)}x.push(P)}for(let M=0;M<r;M++)for(let P=0;P<s;P++){const b=x[P][M],U=x[P+1][M],N=x[P+1][M+1],z=x[P][M+1];(e>0||P!==0)&&(u.push(b,U,z),E+=3),(t>0||P!==s-1)&&(u.push(U,N,z),E+=3)}c.addGroup(p,E,0),p+=E}function y(S){const w=m,E=new de,_=new X;let M=0;const P=S===!0?e:t,b=S===!0?1:-1;for(let N=1;N<=r;N++)h.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),m++;const U=m;for(let N=0;N<=r;N++){const L=N/r*l+a,$=Math.cos(L),W=Math.sin(L);_.x=P*W,_.y=g*b,_.z=P*$,h.push(_.x,_.y,_.z),f.push(0,b,0),E.x=$*.5+.5,E.y=W*.5*b+.5,d.push(E.x,E.y),m++}for(let N=0;N<r;N++){const z=w+N,L=U+N;S===!0?u.push(L,L+1,z):u.push(L+1,L,z),M+=3}c.addGroup(p,M,S===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class fm extends zt{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new fm(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ki{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],f=i[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new de:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new X,r=[],s=[],o=[],a=new X,l=new St;for(let d=0;d<=e;d++){const m=d/e;r[d]=this.getTangentAt(m,new X)}s[0]=new X,o[0]=new X;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(rt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(rt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class hm extends Ki{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class zw extends hm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function dm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const gg=new X,vg=new X,Hf=new dm,Gf=new dm,Vf=new dm;class Gd extends Ki{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new X){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(vg.subVectors(r[0],r[1]).add(r[0]),c=vg);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(gg.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=gg),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Hf.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,x,g),Gf.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,x,g),Vf.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(Hf.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Gf.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Vf.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Hf.calc(l),Gf.calc(l),Vf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new X().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function _g(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function Hw(n,e){const t=1-n;return t*t*e}function Gw(n,e){return 2*(1-n)*n*e}function Vw(n,e){return n*n*e}function Ca(n,e,t,i){return Hw(n,e)+Gw(n,t)+Vw(n,i)}function Ww(n,e){const t=1-n;return t*t*t*e}function Xw(n,e){const t=1-n;return 3*t*t*n*e}function Yw(n,e){return 3*(1-n)*n*n*e}function $w(n,e){return n*n*n*e}function Pa(n,e,t,i,r){return Ww(n,e)+Xw(n,t)+Yw(n,i)+$w(n,r)}class cy extends Ki{constructor(e=new de,t=new de,i=new de,r=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new de){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Pa(e,r.x,s.x,o.x,a.x),Pa(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class qw extends Ki{constructor(e=new X,t=new X,i=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new X){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Pa(e,r.x,s.x,o.x,a.x),Pa(e,r.y,s.y,o.y,a.y),Pa(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class uy extends Ki{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kw extends Ki{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fy extends Ki{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ca(e,r.x,s.x,o.x),Ca(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hy extends Ki{constructor(e=new X,t=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new X){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ca(e,r.x,s.x,o.x),Ca(e,r.y,s.y,o.y),Ca(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dy extends Ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(_g(a,l.x,c.x,u.x,h.x),_g(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new de().fromArray(r))}return this}}var du=Object.freeze({__proto__:null,ArcCurve:zw,CatmullRomCurve3:Gd,CubicBezierCurve:cy,CubicBezierCurve3:qw,EllipseCurve:hm,LineCurve:uy,LineCurve3:Kw,QuadraticBezierCurve:fy,QuadraticBezierCurve3:hy,SplineCurve:dy});class Zw extends Ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new du[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new du[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class pu extends Zw{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new uy(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new fy(this.currentPoint.clone(),new de(e,t),new de(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new cy(this.currentPoint.clone(),new de(e,t),new de(i,r),new de(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new dy(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new hm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Do extends pu{constructor(e){super(e),this.uuid=As(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new pu().fromJSON(r))}return this}}function Jw(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=py(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=nE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,h=l;for(let f=t;f<r;f+=t){const d=n[f],m=n[f+1];d<a&&(a=d),m<l&&(l=m),d>u&&(u=d),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return il(s,o,t,a,l,c,0),o}function py(n,e,t,i,r){let s;if(r===dE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=xg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=xg(o/i|0,n[o],n[o+1],s);return s&&Eo(s,s.next)&&(sl(s),s=s.next),s}function Ms(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Eo(t,t.next)||Ut(t.prev,t,t.next)===0)){if(sl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function il(n,e,t,i,r,s,o){if(!n)return;!o&&s&&aE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?jw(n,i,r,s):Qw(n)){e.push(l.i,n.i,c.i),sl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=eE(Ms(n),e),il(n,e,t,i,r,s,2)):o===2&&tE(n,e,t,i,r,s):il(Ms(n),e,t,i,r,s,1);break}}}function Qw(n){const e=n.prev,t=n,i=n.next;if(Ut(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),h=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c);let m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&fa(r,a,s,l,o,c,m.x,m.y)&&Ut(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function jw(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Ut(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,d=Math.min(a,l,c),m=Math.min(u,h,f),x=Math.max(a,l,c),g=Math.max(u,h,f),p=Vd(d,m,e,t,i),v=Vd(x,g,e,t,i);let y=n.prevZ,S=n.nextZ;for(;y&&y.z>=p&&S&&S.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&fa(a,u,l,h,c,f,y.x,y.y)&&Ut(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=d&&S.x<=x&&S.y>=m&&S.y<=g&&S!==r&&S!==o&&fa(a,u,l,h,c,f,S.x,S.y)&&Ut(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&fa(a,u,l,h,c,f,y.x,y.y)&&Ut(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=v;){if(S.x>=d&&S.x<=x&&S.y>=m&&S.y<=g&&S!==r&&S!==o&&fa(a,u,l,h,c,f,S.x,S.y)&&Ut(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function eE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Eo(i,r)&&gy(i,t,t.next,r)&&rl(i,r)&&rl(r,i)&&(e.push(i.i,t.i,r.i),sl(t),sl(t.next),t=n=r),t=t.next}while(t!==n);return Ms(t)}function tE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&uE(o,a)){let l=vy(o,a);o=Ms(o,o.next),l=Ms(l,l.next),il(o,e,t,i,r,s,0),il(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function nE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=py(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(cE(c))}r.sort(iE);for(let s=0;s<r.length;s++)t=rE(r[s],t);return t}function iE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function rE(n,e){const t=sE(n,e);if(!t)return e;const i=vy(t,n);return Ms(i,i.next),Ms(t,t.next)}function sE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Eo(n,t))return t;do{if(Eo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&my(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);rl(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&oE(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function oE(n,e){return Ut(n.prev,n,e.prev)<0&&Ut(e.next,n,n.next)<0}function aE(n,e,t,i){let r=n;do r.z===0&&(r.z=Vd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,lE(r)}function lE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Vd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function cE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function my(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function fa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&my(n,e,t,i,r,s,o,a)}function uE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!fE(n,e)&&(rl(n,e)&&rl(e,n)&&hE(n,e)&&(Ut(n.prev,n,e.prev)||Ut(n,e.prev,e))||Eo(n,e)&&Ut(n.prev,n,n.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Eo(n,e){return n.x===e.x&&n.y===e.y}function gy(n,e,t,i){const r=tc(Ut(n,e,t)),s=tc(Ut(n,e,i)),o=tc(Ut(t,i,n)),a=tc(Ut(t,i,e));return!!(r!==s&&o!==a||r===0&&ec(n,t,e)||s===0&&ec(n,i,e)||o===0&&ec(t,n,i)||a===0&&ec(t,e,i))}function ec(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function tc(n){return n>0?1:n<0?-1:0}function fE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&gy(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function rl(n,e){return Ut(n.prev,n,n.next)<0?Ut(n,e,n.next)>=0&&Ut(n,n.prev,e)>=0:Ut(n,e,n.prev)<0||Ut(n,n.next,e)<0}function hE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function vy(n,e){const t=Wd(n.i,n.x,n.y),i=Wd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function xg(n,e,t,i){const r=Wd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function sl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Wd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class pE{static triangulate(e,t,i=2){return Jw(e,t,i)}}class lr{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return lr.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];yg(e),Sg(i,e);let o=e.length;t.forEach(yg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Sg(i,t[l]);const a=pE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function yg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Sg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class To extends jt{constructor(e=new Do([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new ht(r,3)),this.setAttribute("uv",new ht(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:mE;let y,S=!1,w,E,_,M;if(p){y=p.getSpacedPoints(u),S=!0,f=!1;const oe=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(u,oe),E=new X,_=new X,M=new X}f||(g=0,d=0,m=0,x=0);const P=a.extractPoints(c);let b=P.shape;const U=P.holes;if(!lr.isClockWise(b)){b=b.reverse();for(let oe=0,_e=U.length;oe<_e;oe++){const Ee=U[oe];lr.isClockWise(Ee)&&(U[oe]=Ee.reverse())}}function z(oe){const Ee=10000000000000001e-36;let me=oe[0];for(let we=1;we<=oe.length;we++){const Ke=we%oe.length,Oe=oe[Ke],je=Oe.x-me.x,et=Oe.y-me.y,it=je*je+et*et,H=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(me.x),Math.abs(me.y)),Mt=Ee*H*H;if(it<=Mt){oe.splice(Ke,1),we--;continue}me=Oe}}z(b),U.forEach(z);const L=U.length,$=b;for(let oe=0;oe<L;oe++){const _e=U[oe];b=b.concat(_e)}function W(oe,_e,Ee){return _e||gt("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(_e,Ee)}const C=b.length;function D(oe,_e,Ee){let me,we,Ke;const Oe=oe.x-_e.x,je=oe.y-_e.y,et=Ee.x-oe.x,it=Ee.y-oe.y,H=Oe*Oe+je*je,Mt=Oe*it-je*et;if(Math.abs(Mt)>Number.EPSILON){const Ze=Math.sqrt(H),mt=Math.sqrt(et*et+it*it),Re=_e.x-je/Ze,vt=_e.y+Oe/Ze,Fe=Ee.x-it/mt,qe=Ee.y+et/mt,R=((Fe-Re)*it-(qe-vt)*et)/(Oe*it-je*et);me=Re+Oe*R-oe.x,we=vt+je*R-oe.y;const T=me*me+we*we;if(T<=2)return new de(me,we);Ke=Math.sqrt(T/2)}else{let Ze=!1;Oe>Number.EPSILON?et>Number.EPSILON&&(Ze=!0):Oe<-Number.EPSILON?et<-Number.EPSILON&&(Ze=!0):Math.sign(je)===Math.sign(it)&&(Ze=!0),Ze?(me=-je,we=Oe,Ke=Math.sqrt(H)):(me=Oe,we=je,Ke=Math.sqrt(H/2))}return new de(me/Ke,we/Ke)}const I=[];for(let oe=0,_e=$.length,Ee=_e-1,me=oe+1;oe<_e;oe++,Ee++,me++)Ee===_e&&(Ee=0),me===_e&&(me=0),I[oe]=D($[oe],$[Ee],$[me]);const k=[];let B,J=I.concat();for(let oe=0,_e=L;oe<_e;oe++){const Ee=U[oe];B=[];for(let me=0,we=Ee.length,Ke=we-1,Oe=me+1;me<we;me++,Ke++,Oe++)Ke===we&&(Ke=0),Oe===we&&(Oe=0),B[me]=D(Ee[me],Ee[Ke],Ee[Oe]);k.push(B),J=J.concat(B)}let fe;if(g===0)fe=lr.triangulateShape($,U);else{const oe=[],_e=[];for(let Ee=0;Ee<g;Ee++){const me=Ee/g,we=d*Math.cos(me*Math.PI/2),Ke=m*Math.sin(me*Math.PI/2)+x;for(let Oe=0,je=$.length;Oe<je;Oe++){const et=W($[Oe],I[Oe],Ke);Be(et.x,et.y,-we),me===0&&oe.push(et)}for(let Oe=0,je=L;Oe<je;Oe++){const et=U[Oe];B=k[Oe];const it=[];for(let H=0,Mt=et.length;H<Mt;H++){const Ze=W(et[H],B[H],Ke);Be(Ze.x,Ze.y,-we),me===0&&it.push(Ze)}me===0&&_e.push(it)}}fe=lr.triangulateShape(oe,_e)}const q=fe.length,ce=m+x;for(let oe=0;oe<C;oe++){const _e=f?W(b[oe],J[oe],ce):b[oe];S?(_.copy(w.normals[0]).multiplyScalar(_e.x),E.copy(w.binormals[0]).multiplyScalar(_e.y),M.copy(y[0]).add(_).add(E),Be(M.x,M.y,M.z)):Be(_e.x,_e.y,0)}for(let oe=1;oe<=u;oe++)for(let _e=0;_e<C;_e++){const Ee=f?W(b[_e],J[_e],ce):b[_e];S?(_.copy(w.normals[oe]).multiplyScalar(Ee.x),E.copy(w.binormals[oe]).multiplyScalar(Ee.y),M.copy(y[oe]).add(_).add(E),Be(M.x,M.y,M.z)):Be(Ee.x,Ee.y,h/u*oe)}for(let oe=g-1;oe>=0;oe--){const _e=oe/g,Ee=d*Math.cos(_e*Math.PI/2),me=m*Math.sin(_e*Math.PI/2)+x;for(let we=0,Ke=$.length;we<Ke;we++){const Oe=W($[we],I[we],me);Be(Oe.x,Oe.y,h+Ee)}for(let we=0,Ke=U.length;we<Ke;we++){const Oe=U[we];B=k[we];for(let je=0,et=Oe.length;je<et;je++){const it=W(Oe[je],B[je],me);S?Be(it.x,it.y+y[u-1].y,y[u-1].x+Ee):Be(it.x,it.y,h+Ee)}}}ge(),he();function ge(){const oe=r.length/3;if(f){let _e=0,Ee=C*_e;for(let me=0;me<q;me++){const we=fe[me];ft(we[2]+Ee,we[1]+Ee,we[0]+Ee)}_e=u+g*2,Ee=C*_e;for(let me=0;me<q;me++){const we=fe[me];ft(we[0]+Ee,we[1]+Ee,we[2]+Ee)}}else{for(let _e=0;_e<q;_e++){const Ee=fe[_e];ft(Ee[2],Ee[1],Ee[0])}for(let _e=0;_e<q;_e++){const Ee=fe[_e];ft(Ee[0]+C*u,Ee[1]+C*u,Ee[2]+C*u)}}i.addGroup(oe,r.length/3-oe,0)}function he(){const oe=r.length/3;let _e=0;Ae($,_e),_e+=$.length;for(let Ee=0,me=U.length;Ee<me;Ee++){const we=U[Ee];Ae(we,_e),_e+=we.length}i.addGroup(oe,r.length/3-oe,1)}function Ae(oe,_e){let Ee=oe.length;for(;--Ee>=0;){const me=Ee;let we=Ee-1;we<0&&(we=oe.length-1);for(let Ke=0,Oe=u+g*2;Ke<Oe;Ke++){const je=C*Ke,et=C*(Ke+1),it=_e+me+je,H=_e+we+je,Mt=_e+we+et,Ze=_e+me+et;Xe(it,H,Mt,Ze)}}}function Be(oe,_e,Ee){l.push(oe),l.push(_e),l.push(Ee)}function ft(oe,_e,Ee){Ce(oe),Ce(_e),Ce(Ee);const me=r.length/3,we=v.generateTopUV(i,r,me-3,me-2,me-1);$e(we[0]),$e(we[1]),$e(we[2])}function Xe(oe,_e,Ee,me){Ce(oe),Ce(_e),Ce(me),Ce(_e),Ce(Ee),Ce(me);const we=r.length/3,Ke=v.generateSideWallUV(i,r,we-6,we-3,we-2,we-1);$e(Ke[0]),$e(Ke[1]),$e(Ke[3]),$e(Ke[1]),$e(Ke[2]),$e(Ke[3])}function Ce(oe){r.push(l[oe*3+0]),r.push(l[oe*3+1]),r.push(l[oe*3+2])}function $e(oe){s.push(oe.x),s.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return gE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new du[r.type]().fromJSON(r)),new To(i,e.options)}}const mE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new de(s,o),new de(a,l),new de(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[r*3],d=e[r*3+1],m=e[r*3+2],x=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new de(o,1-l),new de(c,1-h),new de(f,1-m),new de(x,1-p)]:[new de(a,1-l),new de(u,1-h),new de(d,1-m),new de(g,1-p)]}};function gE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ti extends jt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<u;p++){const v=p*f-o;for(let y=0;y<c;y++){const S=y*h-s;m.push(S,-v,0),x.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){const y=v+c*p,S=v+c*(p+1),w=v+1+c*(p+1),E=v+1+c*p;d.push(y,S,E),d.push(S,w,E)}this.setIndex(d),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ti(e.width,e.height,e.widthSegments,e.heightSegments)}}class pm extends jt{constructor(e=new Do([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(s,3)),this.setAttribute("uv",new ht(o,2));function c(u){const h=r.length/3,f=u.extractPoints(t);let d=f.shape;const m=f.holes;lr.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){const v=m[g];lr.isClockWise(v)===!0&&(m[g]=v.reverse())}const x=lr.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){const v=m[g];d=d.concat(v)}for(let g=0,p=d.length;g<p;g++){const v=d[g];r.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let g=0,p=x.length;g<p;g++){const v=x[g],y=v[0]+h,S=v[1]+h,w=v[2]+h;i.push(y,S,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return vE(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new pm(i,e.curveSegments)}}function vE(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class Cn extends jt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new X,f=new X,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){const v=[],y=p/i,S=o+y*a,w=e*Math.cos(S),E=Math.sqrt(e*e-w*w);let _=0;p===0&&o===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){const P=M/t,b=r+P*s;h.x=-E*Math.cos(b),h.y=w,h.z=E*Math.sin(b),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(P+_,1-y),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){const y=u[p][v+1],S=u[p][v],w=u[p+1][v],E=u[p+1][v+1];(p!==0||o>0)&&d.push(y,S,E),(p!==i-1||l<Math.PI)&&d.push(S,w,E)}this.setIndex(d),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Wr extends jt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],h=[],f=new X,d=new X,m=new X;for(let x=0;x<=i;x++){const g=o+x/i*a;for(let p=0;p<=r;p++){const v=p/r*s;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),m.subVectors(d,f).normalize(),u.push(m.x,m.y,m.z),h.push(p/r),h.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=r;g++){const p=(r+1)*x+g-1,v=(r+1)*(x-1)+g-1,y=(r+1)*(x-1)+g,S=(r+1)*x+g;l.push(p,v,S),l.push(v,y,S)}this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class La extends jt{constructor(e=new hy(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new X,l=new X,c=new de;let u=new X;const h=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(d,2));function x(){for(let y=0;y<t;y++)g(y);g(s===!1?t:0),v(),p()}function g(y){u=e.getPointAt(y/t,u);const S=o.normals[y],w=o.binormals[y];for(let E=0;E<=r;E++){const _=E/r*Math.PI*2,M=Math.sin(_),P=-Math.cos(_);l.x=P*S.x+M*w.x,l.y=P*S.y+M*w.y,l.z=P*S.z+M*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let S=1;S<=r;S++){const w=(r+1)*(y-1)+(S-1),E=(r+1)*y+(S-1),_=(r+1)*y+S,M=(r+1)*(y-1)+S;m.push(w,E,M),m.push(E,_,M)}}function v(){for(let y=0;y<=t;y++)for(let S=0;S<=r;S++)c.x=y/t,c.y=S/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new La(new du[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ao(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Mg(r))r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Mg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function bn(n){const e={};for(let t=0;t<n.length;t++){const i=Ao(n[t]);for(const r in i)e[r]=i[r]}return e}function Mg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function _E(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function _y(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const ol={clone:Ao,merge:bn};var xE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class jn extends vr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xE,this.fragmentShader=yE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ao(e.uniforms),this.uniformsGroups=_E(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(r.value);break;case"v2":this.uniforms[i].value=new de().fromArray(r.value);break;case"v3":this.uniforms[i].value=new X().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Dt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new St().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class xy extends jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class In extends vr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class SE extends vr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new We(16777215),this.specular=new We(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Du,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wg extends vr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new We(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class ME extends vr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Du,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wE extends vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=H1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class EE extends vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ou extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class yy extends Ou{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Wf=new St,Eg=new X,Tg=new X;class Sy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nl,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Eg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eg),Tg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Wf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Wf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===el||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Wf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const nc=new X,ic=new Lo,Oi=new X;class My extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nc,ic,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,Oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(nc,ic,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,Oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Er=new X,Ag=new de,bg=new de;class Zn extends My{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=tl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tl*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Er.x,Er.y).multiplyScalar(-e/Er.z),Er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Er.x,Er.y).multiplyScalar(-e/Er.z)}getViewSize(e,t){return this.getViewBounds(e,Ag,bg),t.subVectors(bg,Ag)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ba*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class TE extends Sy{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0}}class mu extends Ou{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new TE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class mm extends My{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class AE extends Sy{constructor(){super(new mm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gu extends Ou{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new AE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Bs=-90,zs=1;class Xd extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Zn(Bs,zs,e,t);r.layers=this.layers,this.add(r);const s=new Zn(Bs,zs,e,t);s.layers=this.layers,this.add(s);const o=new Zn(Bs,zs,e,t);o.layers=this.layers,this.add(o);const a=new Zn(Bs,zs,e,t);a.layers=this.layers,this.add(a);const l=new Zn(Bs,zs,e,t);l.layers=this.layers,this.add(l);const c=new Zn(Bs,zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===el)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class bE extends Zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class RE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=CE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function CE(){this._document.hidden===!1&&this.reset()}function Rg(n,e,t,i){const r=PE(i);switch(t){case Vx:return n*e;case tm:return n*e/r.components*r.byteLength;case nm:return n*e/r.components*r.byteLength;case Ss:return n*e*2/r.components*r.byteLength;case im:return n*e*2/r.components*r.byteLength;case Wx:return n*e*3/r.components*r.byteLength;case Gi:return n*e*4/r.components*r.byteLength;case rm:return n*e*4/r.components*r.byteLength;case Pc:case Lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nc:case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hd:case pd:return Math.max(n,16)*Math.max(e,8)/4;case fd:case dd:return Math.max(n,8)*Math.max(e,8)/2;case md:case gd:case _d:case xd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vd:case au:case yd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Md:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ed:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Td:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ad:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case bd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Rd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Cd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Pd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ld:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Nd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Id:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Dd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ud:case Fd:case Od:return Math.ceil(n/4)*Math.ceil(e/4)*16;case kd:case Bd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case lu:case zd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function PE(n){switch(n){case Jn:case Bx:return{byteLength:1,components:1};case ja:case zx:case Ln:return{byteLength:2,components:1};case jp:case em:return{byteLength:2,components:4};case Yi:case Qp:case Ci:return{byteLength:4,components:1};case Hx:case Gx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xp}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function LE(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],x=h[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const x=h[d];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var NE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,IE=`#ifdef USE_ALPHAHASH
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
#endif`,DE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,UE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,FE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,OE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kE=`#ifdef USE_AOMAP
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
#endif`,BE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zE=`#ifdef USE_BATCHING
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
#endif`,HE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,GE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,VE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,WE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,XE=`#ifdef USE_IRIDESCENCE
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
#endif`,YE=`#ifdef USE_BUMPMAP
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
#endif`,$E=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,KE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ZE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,JE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,QE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tT=`#define PI 3.141592653589793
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
} // validated`,nT=`vec3 transformedNormal = objectNormal;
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
#endif`,iT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,aT="gl_FragColor = linearToOutputTexel( gl_FragColor );",lT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cT=`#ifdef USE_ENVMAP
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
#endif`,uT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fT=`#ifdef USE_ENVMAP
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
#endif`,hT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dT=`#ifdef USE_ENVMAP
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
#endif`,pT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_T=`#ifdef USE_GRADIENTMAP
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
}`,xT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ST=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,MT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wT=`#ifdef USE_ENVMAP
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
#endif`,ET=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,TT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,AT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,RT=`PhysicalMaterial material;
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
#endif`,CT=`uniform sampler2D dfgLUT;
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
}`,PT=`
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
#endif`,LT=`#if defined( RE_IndirectDiffuse )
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
#endif`,NT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,IT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,DT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,UT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,BT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,HT=`#if defined( USE_POINTS_UV )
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
#endif`,GT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,VT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,WT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,XT=`#if defined( USE_MORPHCOLORS )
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
#endif`,YT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$T=`#ifdef USE_MORPHTARGETS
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
#endif`,qT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ZT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,JT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eA=`#ifdef USE_NORMALMAP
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
#endif`,tA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,aA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gA=`float getShadowMask() {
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
}`,vA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_A=`#ifdef USE_SKINNING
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
#endif`,xA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yA=`#ifdef USE_SKINNING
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
#endif`,SA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,MA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,EA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,TA=`#ifdef USE_TRANSMISSION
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
#endif`,AA=`#ifdef USE_TRANSMISSION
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
#endif`,bA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const LA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,NA=`uniform sampler2D t2D;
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
}`,IA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DA=`uniform float backgroundBlurriness;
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
}`,UA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OA=`#include <common>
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
}`,kA=`#if DEPTH_PACKING == 3200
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
}`,BA=`#define DISTANCE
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
}`,zA=`#define DISTANCE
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
}`,HA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VA=`uniform float scale;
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
}`,WA=`uniform vec3 diffuse;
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
}`,XA=`#include <common>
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
}`,YA=`uniform vec3 diffuse;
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
}`,$A=`#define LAMBERT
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
}`,qA=`#define LAMBERT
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
}`,KA=`#define MATCAP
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
}`,ZA=`#define MATCAP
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
}`,JA=`#define NORMAL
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
}`,QA=`#define NORMAL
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
}`,jA=`#define PHONG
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
}`,eb=`#define PHONG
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
}`,tb=`#define STANDARD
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
}`,nb=`#define STANDARD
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
}`,ib=`#define TOON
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
}`,rb=`#define TOON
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
}`,sb=`uniform float size;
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
}`,ob=`uniform vec3 diffuse;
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
}`,ab=`#include <common>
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
}`,lb=`uniform vec3 color;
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
}`,cb=`uniform float rotation;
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
}`,ub=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:NE,alphahash_pars_fragment:IE,alphamap_fragment:DE,alphamap_pars_fragment:UE,alphatest_fragment:FE,alphatest_pars_fragment:OE,aomap_fragment:kE,aomap_pars_fragment:BE,batching_pars_vertex:zE,batching_vertex:HE,begin_vertex:GE,beginnormal_vertex:VE,bsdfs:WE,iridescence_fragment:XE,bumpmap_pars_fragment:YE,clipping_planes_fragment:$E,clipping_planes_pars_fragment:qE,clipping_planes_pars_vertex:KE,clipping_planes_vertex:ZE,color_fragment:JE,color_pars_fragment:QE,color_pars_vertex:jE,color_vertex:eT,common:tT,defaultnormal_vertex:nT,displacementmap_pars_vertex:iT,displacementmap_vertex:rT,emissivemap_fragment:sT,emissivemap_pars_fragment:oT,colorspace_fragment:aT,colorspace_pars_fragment:lT,envmap_fragment:cT,envmap_common_pars_fragment:uT,envmap_pars_fragment:fT,envmap_pars_vertex:hT,envmap_physical_pars_fragment:wT,envmap_vertex:dT,fog_vertex:pT,fog_pars_vertex:mT,fog_fragment:gT,fog_pars_fragment:vT,gradientmap_pars_fragment:_T,lightmap_pars_fragment:xT,lights_lambert_fragment:yT,lights_lambert_pars_fragment:ST,lights_pars_begin:MT,lights_toon_fragment:ET,lights_toon_pars_fragment:TT,lights_phong_fragment:AT,lights_phong_pars_fragment:bT,lights_physical_fragment:RT,lights_physical_pars_fragment:CT,lights_fragment_begin:PT,lights_fragment_maps:LT,lights_fragment_end:NT,lightprobes_pars_fragment:IT,logdepthbuf_fragment:DT,logdepthbuf_pars_fragment:UT,logdepthbuf_pars_vertex:FT,logdepthbuf_vertex:OT,map_fragment:kT,map_pars_fragment:BT,map_particle_fragment:zT,map_particle_pars_fragment:HT,metalnessmap_fragment:GT,metalnessmap_pars_fragment:VT,morphinstance_vertex:WT,morphcolor_vertex:XT,morphnormal_vertex:YT,morphtarget_pars_vertex:$T,morphtarget_vertex:qT,normal_fragment_begin:KT,normal_fragment_maps:ZT,normal_pars_fragment:JT,normal_pars_vertex:QT,normal_vertex:jT,normalmap_pars_fragment:eA,clearcoat_normal_fragment_begin:tA,clearcoat_normal_fragment_maps:nA,clearcoat_pars_fragment:iA,iridescence_pars_fragment:rA,opaque_fragment:sA,packing:oA,premultiplied_alpha_fragment:aA,project_vertex:lA,dithering_fragment:cA,dithering_pars_fragment:uA,roughnessmap_fragment:fA,roughnessmap_pars_fragment:hA,shadowmap_pars_fragment:dA,shadowmap_pars_vertex:pA,shadowmap_vertex:mA,shadowmask_pars_fragment:gA,skinbase_vertex:vA,skinning_pars_vertex:_A,skinning_vertex:xA,skinnormal_vertex:yA,specularmap_fragment:SA,specularmap_pars_fragment:MA,tonemapping_fragment:wA,tonemapping_pars_fragment:EA,transmission_fragment:TA,transmission_pars_fragment:AA,uv_pars_fragment:bA,uv_pars_vertex:RA,uv_vertex:CA,worldpos_vertex:PA,background_vert:LA,background_frag:NA,backgroundCube_vert:IA,backgroundCube_frag:DA,cube_vert:UA,cube_frag:FA,depth_vert:OA,depth_frag:kA,distance_vert:BA,distance_frag:zA,equirect_vert:HA,equirect_frag:GA,linedashed_vert:VA,linedashed_frag:WA,meshbasic_vert:XA,meshbasic_frag:YA,meshlambert_vert:$A,meshlambert_frag:qA,meshmatcap_vert:KA,meshmatcap_frag:ZA,meshnormal_vert:JA,meshnormal_frag:QA,meshphong_vert:jA,meshphong_frag:eb,meshphysical_vert:tb,meshphysical_frag:nb,meshtoon_vert:ib,meshtoon_frag:rb,points_vert:sb,points_frag:ob,shadow_vert:ab,shadow_frag:lb,sprite_vert:cb,sprite_frag:ub},Ie={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},zi={basic:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:bn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:bn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new We(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:bn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:bn([Ie.points,Ie.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:bn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:bn([Ie.common,Ie.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:bn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:bn([Ie.sprite,Ie.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:bn([Ie.common,Ie.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:bn([Ie.lights,Ie.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};zi.physical={uniforms:bn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const rc={r:0,b:0,g:0},fb=new St,Ey=new Qe;Ey.set(-1,0,0,0,1,0,0,0,1);function hb(n,e,t,i,r,s){const o=new We(0);let a=r===!0?0:1,l,c,u=null,h=0,f=null;function d(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){const S=v.backgroundBlurriness>0;y=e.get(y,S)}return y}function m(v){let y=!1;const S=d(v);S===null?g(o,a):S&&S.isColor&&(g(S,1),y=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,y){const S=d(y);S&&S.isCubeTexture?(c===void 0&&(c=new Gt(new Sn(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Ao(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fb.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ey),c.material.toneMapped=ut.getTransfer(S.colorSpace)!==xt,(u!==S||h!==S.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,h=S.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Gt(new ti(2,2),new jn({name:"BackgroundMaterial",uniforms:Ao(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ut.getTransfer(S.colorSpace)!==xt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||h!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,h=S.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,y){v.getRGB(rc,_y(n)),t.buffers.color.setClear(rc.r,rc.g,rc.b,y,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:m,addToRenderList:x,dispose:p}}function db(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(U,N,z,L,$){let W=!1;const C=h(U,L,z,N);s!==C&&(s=C,c(s.object)),W=d(U,L,z,$),W&&m(U,L,z,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,S(U,N,z,L),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function h(U,N,z,L){const $=L.wireframe===!0;let W=i[N.id];W===void 0&&(W={},i[N.id]=W);const C=U.isInstancedMesh===!0?U.id:0;let D=W[C];D===void 0&&(D={},W[C]=D);let I=D[z.id];I===void 0&&(I={},D[z.id]=I);let k=I[$];return k===void 0&&(k=f(l()),I[$]=k),k}function f(U){const N=[],z=[],L=[];for(let $=0;$<t;$++)N[$]=0,z[$]=0,L[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:L,object:U,attributes:{},index:null}}function d(U,N,z,L){const $=s.attributes,W=N.attributes;let C=0;const D=z.getAttributes();for(const I in D)if(D[I].location>=0){const B=$[I];let J=W[I];if(J===void 0&&(I==="instanceMatrix"&&U.instanceMatrix&&(J=U.instanceMatrix),I==="instanceColor"&&U.instanceColor&&(J=U.instanceColor)),B===void 0||B.attribute!==J||J&&B.data!==J.data)return!0;C++}return s.attributesNum!==C||s.index!==L}function m(U,N,z,L){const $={},W=N.attributes;let C=0;const D=z.getAttributes();for(const I in D)if(D[I].location>=0){let B=W[I];B===void 0&&(I==="instanceMatrix"&&U.instanceMatrix&&(B=U.instanceMatrix),I==="instanceColor"&&U.instanceColor&&(B=U.instanceColor));const J={};J.attribute=B,B&&B.data&&(J.data=B.data),$[I]=J,C++}s.attributes=$,s.attributesNum=C,s.index=L}function x(){const U=s.newAttributes;for(let N=0,z=U.length;N<z;N++)U[N]=0}function g(U){p(U,0)}function p(U,N){const z=s.newAttributes,L=s.enabledAttributes,$=s.attributeDivisors;z[U]=1,L[U]===0&&(n.enableVertexAttribArray(U),L[U]=1),$[U]!==N&&(n.vertexAttribDivisor(U,N),$[U]=N)}function v(){const U=s.newAttributes,N=s.enabledAttributes;for(let z=0,L=N.length;z<L;z++)N[z]!==U[z]&&(n.disableVertexAttribArray(z),N[z]=0)}function y(U,N,z,L,$,W,C){C===!0?n.vertexAttribIPointer(U,N,z,$,W):n.vertexAttribPointer(U,N,z,L,$,W)}function S(U,N,z,L){x();const $=L.attributes,W=z.getAttributes(),C=N.defaultAttributeValues;for(const D in W){const I=W[D];if(I.location>=0){let k=$[D];if(k===void 0&&(D==="instanceMatrix"&&U.instanceMatrix&&(k=U.instanceMatrix),D==="instanceColor"&&U.instanceColor&&(k=U.instanceColor)),k!==void 0){const B=k.normalized,J=k.itemSize,fe=e.get(k);if(fe===void 0)continue;const q=fe.buffer,ce=fe.type,ge=fe.bytesPerElement,he=ce===n.INT||ce===n.UNSIGNED_INT||k.gpuType===Qp;if(k.isInterleavedBufferAttribute){const Ae=k.data,Be=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,ft=k.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let Xe=0;Xe<I.locationSize;Xe++)p(I.location+Xe,Ae.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Xe=0;Xe<I.locationSize;Xe++)g(I.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Xe=0;Xe<I.locationSize;Xe++)y(I.location+Xe,J/I.locationSize,ce,B,Be*ge,(ft+J/I.locationSize*Xe)*ge,he)}else{if(k.isInstancedBufferAttribute){for(let Ae=0;Ae<I.locationSize;Ae++)p(I.location+Ae,k.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Ae=0;Ae<I.locationSize;Ae++)g(I.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Ae=0;Ae<I.locationSize;Ae++)y(I.location+Ae,J/I.locationSize,ce,B,J*ge,J/I.locationSize*Ae*ge,he)}}else if(C!==void 0){const B=C[D];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(I.location,B);break;case 3:n.vertexAttrib3fv(I.location,B);break;case 4:n.vertexAttrib4fv(I.location,B);break;default:n.vertexAttrib1fv(I.location,B)}}}}v()}function w(){P();for(const U in i){const N=i[U];for(const z in N){const L=N[z];for(const $ in L){const W=L[$];for(const C in W)u(W[C].object),delete W[C];delete L[$]}}delete i[U]}}function E(U){if(i[U.id]===void 0)return;const N=i[U.id];for(const z in N){const L=N[z];for(const $ in L){const W=L[$];for(const C in W)u(W[C].object),delete W[C];delete L[$]}}delete i[U.id]}function _(U){for(const N in i){const z=i[N];for(const L in z){const $=z[L];if($[U.id]===void 0)continue;const W=$[U.id];for(const C in W)u(W[C].object),delete W[C];delete $[U.id]}}}function M(U){for(const N in i){const z=i[N],L=U.isInstancedMesh===!0?U.id:0,$=z[L];if($!==void 0){for(const W in $){const C=$[W];for(const D in C)u(C[D].object),delete C[D];delete $[W]}delete z[L],Object.keys(z).length===0&&delete i[N]}}}function P(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function pb(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function mb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Gi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const M=_===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Jn&&_!==Ci&&!M&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:S,maxSamples:w,samples:E}}function gb(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Rr,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):c();else{const v=s?0:i,y=v*4;let S=p.clippingState||null;l.value=S,S=u(m,f,y,d);for(let w=0;w!==y;++w)S[w]=t[w];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,m){const x=h!==null?h.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,S=d;y!==x;++y,S+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}class gm extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new oy(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Sn(5,5,5),s=new jn({name:"CubemapFromEquirect",uniforms:Ao(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wn,blending:ps});s.uniforms.tEquirect.value=t;const o=new Gt(r,s),a=t.minFilter;return t.minFilter===Dr&&(t.minFilter=zn),new Xd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Cg=256,vb=3,_b=20,Ty=256,Ay=16,xb=3,yb=new X,Sb=new We;class al{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xd(1,10,null),this._boxMesh=new Gt(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=yb}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Sb));const g=new Xd(i,r,u);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ng(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cg,Kx(e))}_fromTexture(e,t){e.mapping===yo||e.mapping===Ja?this._setSize(e.image.length===0?Cg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Pg(e,!1,!1),i=Math.log2(e)-vb;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Pg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===yo||e.mapping===Ja?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ng()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Mb(),this._integrationMaterial=wb());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Ay);for(let o=0;o<=i;o++){const a=al.lodToRoughness(o,i);if(o>i-xb)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Ty*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Eb());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Pg(n,e,t){return new gm(n,{minFilter:Dr,generateMipmaps:e,type:Ln,colorSpace:cu,depthBuffer:t})}function dl(n,e,t){return new jn({name:n,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Wn,blending:ps,depthTest:!1,depthWrite:!1})}function Mb(){return dl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ty}u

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
	`)}function wb(){return dl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ay}},`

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
	`)}function Eb(){return dl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_b}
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
	`)}function Lg(){return dl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ng(){return dl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Tb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===vf||d===_f)if(e.has(f)){const m=e.get(f).texture;return a(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const x=new gm(m.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,m=d===vf||d===_f,x=d===yo||d===Ja;if(m||x){let g=t.get(f);const p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new al(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{const v=f.image;return m&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new al(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,d){return d===vf?f.mapping=yo:d===_f&&(f.mapping=Ja),f}function l(f){let d=0;const m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function c(f){const d=f.target;d.removeEventListener("dispose",c);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(f){const d=f.target;d.removeEventListener("dispose",u);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function Ab(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Dc("WebGLRenderer: "+i+" extension not supported."),r}}}function bb(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const x=s.get(m);x&&(e.remove(x),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(m){const x=m.attributes;for(const g in x)e.update(x[g],n.ARRAY_BUFFER)}function h(m){const x=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const v=x!==null?x.array.length:g.array.length/3-1,y=g.count>=65535?ny:ty,S=new y(Math.ceil(v/3)*6,1),w=S.array;if(x!==null){const _=x.array;p=x.version;for(let M=0,P=0;M<v;M+=3){const b=_[M+0],U=_[M+1],N=_[M+2];w[P++]=b,w[P++]=U,w[P++]=U,w[P++]=N,w[P++]=N,w[P++]=b}}else{p=g.version;for(let _=0,M=0;_<v;_+=3){const P=_+0,b=_+1,U=_+2;w[M++]=P,w[M++]=b,w[M++]=b,w[M++]=U,w[M++]=U,w[M++]=P}}S.version=p;const E=s.get(m);E&&e.remove(E),s.set(m,S)}function f(m){const x=s.get(m);if(x){const g=m.index;g!==null&&x.version<g.version&&h(m)}else h(m);return s.get(m)}function d(){for(const m in r){const x=r[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function Rb(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function c(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,s,h*o,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Cb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:gt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Pb(n,e,t){const i=new WeakMap,r=new Dt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let b=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var d=b;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let S=0;m===!0&&(S=1),x===!0&&(S=2),g===!0&&(S=3);let w=a.attributes.position.count*S,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const _=new Float32Array(w*E*4*h),M=new Qx(_,w,E,h);M.type=Ci,M.needsUpdate=!0;const P=S*4;for(let U=0;U<h;U++){const N=p[U],z=v[U],L=y[U],$=w*E*4*U;for(let W=0;W<N.count;W++){const C=W*P;m===!0&&(r.fromBufferAttribute(N,W),_[$+C+0]=r.x,_[$+C+1]=r.y,_[$+C+2]=r.z,_[$+C+3]=0),x===!0&&(r.fromBufferAttribute(z,W),_[$+C+4]=r.x,_[$+C+5]=r.y,_[$+C+6]=r.z,_[$+C+7]=0),g===!0&&(r.fromBufferAttribute(L,W),_[$+C+8]=r.x,_[$+C+9]=r.y,_[$+C+10]=r.z,_[$+C+11]=L.itemSize===4?r.w:1)}}f={count:h,texture:M,size:new de(w,E)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Lb(n,e,t,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const Nb={[Yp]:"LINEAR_TONE_MAPPING",[$p]:"REINHARD_TONE_MAPPING",[qp]:"CINEON_TONE_MAPPING",[Uu]:"ACES_FILMIC_TONE_MAPPING",[Zp]:"AGX_TONE_MAPPING",[Jp]:"NEUTRAL_TONE_MAPPING",[Kp]:"CUSTOM_TONE_MAPPING"};function Ib(n,e,t,i,r,s){const o=new Nn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new jt;u.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ht([0,2,0,0,2,0],2));const h=new xy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Gt(u,h),d=new mm(-1,1,1,-1,0,1);let m=null,x=null,g=!1,p,v=null,y=[],S=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let _=0;_<y.length;_++){const M=y[_];M.setSize&&M.setSize(w,E)}},this.setEffects=function(w){y=w,S=y.length>0&&y[0].isRenderPass===!0;const E=o.width,_=o.height;y.length>0&&a===null&&(a=new Nn(E,_,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(E,_,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&y.some(P=>P.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new wo(E,_),s===!0&&(c.format=Ur,c.type=So)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let P=0;P<y.length;P++){const b=y[P];b.setSize&&b.setSize(E,_),M&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(w,E){if(g||w.toneMapping===ur&&y.length===0)return!1;if(v=E,E!==null){const _=E.width,M=E.height;(o.width!==_||o.height!==M)&&this.setSize(_,M)}return S===!1&&w.setRenderTarget(o),p=w.toneMapping,w.toneMapping=ur,!0},this.hasRenderPass=function(){return S},this.end=function(w,E){w.toneMapping=p,g=!0;let _=o,M=a;for(let P=0;P<y.length;P++){const b=y[P];b.enabled!==!1&&(b.render(w,M,_,E),b.needsSwap!==!1&&(_=M,M=M===a?l:a))}if(m!==w.outputColorSpace||x!==w.toneMapping){m=w.outputColorSpace,x=w.toneMapping,h.defines={},ut.getTransfer(m)===xt&&(h.defines.SRGB_TRANSFER="");const P=Nb[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(v),w.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const by=new Mn,Ry=new wo(1,1),Cy=new ay(1),Py=new Qx,Ly=new Sw,Ny=new oy,Ig=[],Dg=[],Ug=new Float32Array(16),Fg=new Float32Array(9),Og=new Float32Array(4);function Uo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Ig[r];if(s===void 0&&(s=new Float32Array(r),Ig[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ku(n,e){let t=Dg[e];t===void 0&&(t=new Int32Array(e),Dg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Db(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ub(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function Fb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function Ob(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function kb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;Og.set(i),n.uniformMatrix2fv(this.addr,!1,Og),Qt(t,i)}}function Bb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;Fg.set(i),n.uniformMatrix3fv(this.addr,!1,Fg),Qt(t,i)}}function zb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;Ug.set(i),n.uniformMatrix4fv(this.addr,!1,Ug),Qt(t,i)}}function Hb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Gb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function Vb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function Wb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function Xb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Yb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function $b(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function qb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function Bu(n){return n.version===0&&(n.compareFunction=$x,n.needsUpdate=!0),n}function Kb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Bu(Ry):s=by,t.setTexture2D(e||s,r)}function Zb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ly,r)}function Jb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Bu(Cy):s=Ny,t.setTextureCube(e||s,r)}function Qb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Py,r)}function jb(n){switch(n){case 5126:return Db;case 35664:return Ub;case 35665:return Fb;case 35666:return Ob;case 35674:return kb;case 35675:return Bb;case 35676:return zb;case 5124:case 35670:return Hb;case 35667:case 35671:return Gb;case 35668:case 35672:return Vb;case 35669:case 35673:return Wb;case 5125:return Xb;case 36294:return Yb;case 36295:return $b;case 36296:return qb;case 35678:case 36198:case 36298:case 36306:case 35682:return Kb;case 35679:case 36299:case 36307:return Zb;case 35680:case 36300:case 36308:case 36293:return Jb;case 36289:case 36303:case 36311:case 36292:return Qb}}function e2(n,e){n.uniform1fv(this.addr,e)}function t2(n,e){const t=Uo(e,this.size,2);n.uniform2fv(this.addr,t)}function n2(n,e){const t=Uo(e,this.size,3);n.uniform3fv(this.addr,t)}function i2(n,e){const t=Uo(e,this.size,4);n.uniform4fv(this.addr,t)}function r2(n,e){const t=Uo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function s2(n,e){const t=Uo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function o2(n,e){const t=Uo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function a2(n,e){n.uniform1iv(this.addr,e)}function l2(n,e){n.uniform2iv(this.addr,e)}function c2(n,e){n.uniform3iv(this.addr,e)}function u2(n,e){n.uniform4iv(this.addr,e)}function f2(n,e){n.uniform1uiv(this.addr,e)}function h2(n,e){n.uniform2uiv(this.addr,e)}function d2(n,e){n.uniform3uiv(this.addr,e)}function p2(n,e){n.uniform4uiv(this.addr,e)}function m2(n,e,t){const i=this.cache,r=e.length,s=ku(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Bu(Ry):o=by;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function g2(n,e,t){const i=this.cache,r=e.length,s=ku(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Ly,s[o])}function v2(n,e,t){const i=this.cache,r=e.length,s=ku(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Bu(Cy):o=Ny;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function _2(n,e,t){const i=this.cache,r=e.length,s=ku(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Py,s[o])}function x2(n){switch(n){case 5126:return e2;case 35664:return t2;case 35665:return n2;case 35666:return i2;case 35674:return r2;case 35675:return s2;case 35676:return o2;case 5124:case 35670:return a2;case 35667:case 35671:return l2;case 35668:case 35672:return c2;case 35669:case 35673:return u2;case 5125:return f2;case 36294:return h2;case 36295:return d2;case 36296:return p2;case 35678:case 36198:case 36298:case 36306:case 35682:return m2;case 35679:case 36299:case 36307:return g2;case 35680:case 36300:case 36308:case 36293:return v2;case 36289:case 36303:case 36311:case 36292:return _2}}class y2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=jb(t.type)}}class S2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x2(t.type)}}class M2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Xf=/(\w+)(\])?(\[|\.)?/g;function kg(n,e){n.seq.push(e),n.map[e.id]=e}function w2(n,e,t){const i=n.name,r=i.length;for(Xf.lastIndex=0;;){const s=Xf.exec(i),o=Xf.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){kg(t,c===void 0?new y2(a,n,e):new S2(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new M2(a),kg(t,h)),t=h}}}class Uc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);w2(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Bg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const E2=37297;let T2=0;function A2(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const zg=new Qe;function b2(n){ut._getMatrix(zg,ut.workingColorSpace,n);const e=`mat3( ${zg.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case uu:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Hg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+A2(n.getShaderSource(e),a)}else return s}function R2(n,e){const t=b2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const C2={[Yp]:"Linear",[$p]:"Reinhard",[qp]:"Cineon",[Uu]:"ACESFilmic",[Zp]:"AgX",[Jp]:"Neutral",[Kp]:"Custom"};function P2(n,e){const t=C2[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const sc=new X;function L2(){ut.getLuminanceCoefficients(sc);const n=sc.x.toFixed(4),e=sc.y.toFixed(4),t=sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function I2(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function D2(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ha(n){return n!==""}function Gg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const U2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yd(n){return n.replace(U2,F2)}function F2(n,e){const t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yd(t)}const O2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wg(n){return n.replace(O2,k2)}function k2(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const B2={[Cc]:"SHADOWMAP_TYPE_PCF",[ua]:"SHADOWMAP_TYPE_VSM"};function z2(n){return B2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const H2={[Ja]:"ENVMAP_MODE_REFRACTION"};function G2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":H2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const V2={[Du]:"ENVMAP_BLENDING_MULTIPLY",[k1]:"ENVMAP_BLENDING_MIX",[B1]:"ENVMAP_BLENDING_ADD"};function W2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":V2[n.combine]||"ENVMAP_BLENDING_NONE"}function X2(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=z2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=G2(t),h=W2(t),f=N2(t),d=I2(s),m=r.createProgram();let x,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ha).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ha).join(`
`),g.length>0&&(g+=`
`)):(x=[Xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),g=[Xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ur?"#define TONE_MAPPING":"",t.toneMapping!==ur?nt.tonemapping_pars_fragment:"",t.toneMapping!==ur?P2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,R2("linearToOutputTexel",t.outputColorSpace),L2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),o=Yd(o),o=Gg(o,t),o=Vg(o,t),a=Yd(a),a=Gg(a,t),a=Vg(a,t),o=Wg(o),a=Wg(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===X0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===X0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=p+x+o,y=p+g+a,S=Bg(r,r.VERTEX_SHADER,v),w=Bg(r,r.FRAGMENT_SHADER,y);r.attachShader(m,S),r.attachShader(m,w),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function E(b){if(n.debug.checkShaderErrors){const U=r.getProgramInfoLog(m)||"",N=r.getShaderInfoLog(S)||"",z=r.getShaderInfoLog(w)||"",L=U.trim(),$=N.trim(),W=z.trim();let C=!0,D=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(C=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,S,w);else{const I=Hg(r,S,"vertex"),k=Hg(r,w,"fragment");gt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+L+`
`+I+`
`+k)}else L!==""?Je("WebGLProgram: Program Info Log:",L):($===""||W==="")&&(D=!1);D&&(b.diagnostics={runnable:C,programLog:L,vertexShader:{log:$,prefix:x},fragmentShader:{log:W,prefix:g}})}r.deleteShader(S),r.deleteShader(w),_=new Uc(r,m),M=D2(r,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(m,E2)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=w,this}let Y2=0;class $2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new q2(e),t.set(e,i)),i}}class q2{constructor(e){this.id=Y2++,this.code=e,this.usedTimes=0}}function K2(n){return n===Ss||n===au||n===lu}function Z2(n,e,t,i,r,s){const o=new jx,a=new $2,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,P,b,U,N){const z=b.fog,L=U.geometry,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,C=e.get(_.envMap||$,W),D=f[_.type];let I=i.precision;_.precision!==null&&(I=i.getMaxPrecision(_.precision),I!==_.precision&&Je("WebGLProgram.getParameters:",_.precision,"not supported, using",I,"instead."));const k=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,B=k!==void 0?k.length:0;let J=0;L.morphAttributes.position!==void 0&&(J=1),L.morphAttributes.normal!==void 0&&(J=2),L.morphAttributes.color!==void 0&&(J=3);let fe,q,ce,ge;if(D){const Y=zi[D];fe=Y.vertexShader,q=Y.fragmentShader}else{fe=_.vertexShader,q=_.fragmentShader;const Y=a.getVertexShaderStage(_),ve=a.getFragmentShaderStage(_);a.update(_,Y,ve),ce=Y.id,ge=ve.id}const he=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),Be=U.isInstancedMesh===!0,ft=U.isBatchedMesh===!0,Xe=!!_.map,Ce=!!_.matcap,$e=!!C,oe=$e&&C.isPMREMTexture===!0,_e=!!_.aoMap,Ee=!!_.lightMap,me=!!_.bumpMap&&_.wireframe===!1,we=!!_.normalMap,Ke=!!_.displacementMap,Oe=!!_.emissiveMap,je=!!_.metalnessMap,et=!!_.roughnessMap,it=_.anisotropy>0,H=_.clearcoat>0,Mt=_.diffuseRoughness>0,Ze=_.dispersion>0,mt=_.retroreflectivity>0,Re=_.iridescence>0,vt=_.sheen>0,Fe=_.transmission>0,qe=it&&!!_.anisotropyMap,R=H&&!!_.clearcoatMap,T=H&&!!_.clearcoatNormalMap,Z=H&&!!_.clearcoatRoughnessMap,ue=Mt&&!!_.diffuseRoughnessMap,le=Re&&!!_.iridescenceMap,Me=Re&&!!_.iridescenceThicknessMap,be=vt&&!!_.sheenColorMap,ie=vt&&!!_.sheenRoughnessMap,se=!!_.specularMap,xe=!!_.specularColorMap,F=!!_.specularIntensityMap,re=Fe&&!!_.transmissionMap,ne=Fe&&!!_.thicknessMap,Te=!!_.gradientMap,ye=!!_.alphaMap,O=_.alphaTest>0,j=!!_.alphaHash,ae=!!_.extensions;let K=ur;_.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(K=n.toneMapping);const pe=oe?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,G={shaderID:D,shaderType:_.type,shaderName:_.name,vertexShader:fe,fragmentShader:q,defines:_.defines,customVertexShaderID:ce,customFragmentShaderID:ge,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:I,batching:ft,batchingColor:ft&&U._colorsTexture!==null,instancing:Be,instancingColor:Be&&U.instanceColor!==null,instancingMorph:Be&&U.morphTexture!==null,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Xe,matcap:Ce,envMap:$e,envMapMode:$e&&C.mapping,envMapPMREM:oe,envMapMaxLod:oe?pe.length-1:null,envMapSize:oe?pe[0].width:null,aoMap:_e,lightMap:Ee,bumpMap:me,normalMap:we,displacementMap:Ke,emissiveMap:Oe,normalMapObjectSpace:we&&_.normalMapType===G1,normalMapTangentSpace:we&&_.normalMapType===Mo,packedNormalMap:we&&_.normalMapType===Mo&&K2(_.normalMap.format),metalnessMap:je,roughnessMap:et,anisotropy:it,anisotropyMap:qe,clearcoat:H,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:Mt,diffuseRoughnessMap:ue,dispersion:Ze,retroreflection:mt,iridescence:Re,iridescenceMap:le,iridescenceThicknessMap:Me,sheen:vt,sheenColorMap:be,sheenRoughnessMap:ie,specularMap:se,specularColorMap:xe,specularIntensityMap:F,transmission:Fe,transmissionMap:re,thicknessMap:ne,gradientMap:Te,opaque:_.transparent===!1&&_.blending===Aa&&_.alphaToCoverage===!1,alphaMap:ye,alphaTest:O,alphaHash:j,combine:_.combine,mapUv:Xe&&d(_.map.channel),aoMapUv:_e&&d(_.aoMap.channel),lightMapUv:Ee&&d(_.lightMap.channel),bumpMapUv:me&&d(_.bumpMap.channel),normalMapUv:we&&d(_.normalMap.channel),displacementMapUv:Ke&&d(_.displacementMap.channel),emissiveMapUv:Oe&&d(_.emissiveMap.channel),metalnessMapUv:je&&d(_.metalnessMap.channel),roughnessMapUv:et&&d(_.roughnessMap.channel),anisotropyMapUv:qe&&d(_.anisotropyMap.channel),clearcoatMapUv:R&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:be&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(_.sheenRoughnessMap.channel),specularMapUv:se&&d(_.specularMap.channel),specularColorMapUv:xe&&d(_.specularColorMap.channel),specularIntensityMapUv:F&&d(_.specularIntensityMap.channel),transmissionMapUv:re&&d(_.transmissionMap.channel),thicknessMapUv:ne&&d(_.thicknessMap.channel),alphaMapUv:ye&&d(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(we||it),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!L.attributes.uv&&(Xe||ye),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&we===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ae,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:J,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:N.filter(Y=>Y.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:K,decodeVideoTexture:Xe&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===xt,decodeVideoTextureEmissive:Oe&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===xt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===di,flipSided:_.side===Wn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ae&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&_.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return G.vertexUv1s=l.has(1),G.vertexUv2s=l.has(2),G.vertexUv3s=l.has(3),l.clear(),G}function x(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)M.push(P),M.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(g(M,_),p(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function g(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function p(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){const M=f[_.type];let P;if(M){const b=zi[M];P=ol.clone(b.uniforms)}else P=_.uniforms;return P}function y(_,M){let P=u.get(M);return P!==void 0?++P.usedTimes:(P=new X2(n,M,_,r),c.push(P),u.set(M,P)),P}function S(_){if(--_.usedTimes===0){const M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:E}}function J2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Q2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Yg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $g(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,x,g,p){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:p},n[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=g,v.group=p),e++,v}function l(f,d,m,x,g,p,v){v.reversedDepth===!0&&(g=-g);const y=a(f,d,m,x,g,p);m.transmission>0?i.push(y):m.transparent===!0?r.push(y):t.push(y)}function c(f,d,m,x,g,p){const v=a(f,d,m,x,g,p);m.transmission>0?i.unshift(v):m.transparent===!0?r.unshift(v):t.unshift(v)}function u(f,d){t.length>1&&t.sort(f||Q2),i.length>1&&i.sort(d||Yg),r.length>1&&r.sort(d||Yg)}function h(){for(let f=e,d=n.length;f<d;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function j2(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new $g,n.set(i,[o])):r>=s.length?(o=new $g,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function eR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new We};break;case"SpotLight":t={position:new X,direction:new X,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function tR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let nR=0;function iR(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function rR(n){const e=new eR,t=tR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);const r=new X,s=new St,o=new St;function a(c){let u=0,h=0,f=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,v=0,y=0,S=0,w=0,E=0,_=0,M=0,P=0,b=0;c.sort(iR);for(let N=0,z=c.length;N<z;N++){const L=c[N],$=L.color,W=L.intensity,C=L.distance;let D=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ss?D=L.shadow.map.texture:D=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=$.r*W,h+=$.g*W,f+=$.b*W;else if(L.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(L.sh.coefficients[I],W);b++}else if(L.isSunLight){const I=e.get(L);if(I.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const k=L.shadow,B=t.get(L);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[m]=B,i.sunShadowMap[m]=D;const J=k.getViewportCount();for(let fe=0;fe<J;fe++)i.sunShadowMatrix[x+fe]=k.getMatrix(fe),i.sunShadowCascade[x+fe]=k._cascadeData[fe];x+=J,m++}i.sun[d]=I,d++}else if(L.isDirectionalLight){const I=e.get(L);if(I.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const k=L.shadow,B=t.get(L);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,i.directionalShadow[g]=B,i.directionalShadowMap[g]=D,i.directionalShadowMatrix[g]=L.shadow.matrix,w++}i.directional[g]=I,g++}else if(L.isSpotLight){const I=e.get(L);I.position.setFromMatrixPosition(L.matrixWorld),I.color.copy($).multiplyScalar(W),I.distance=C,I.coneCos=Math.cos(L.angle),I.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),I.decay=L.decay,i.spot[v]=I;const k=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,k.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[v]=k.matrix,L.castShadow){const B=t.get(L);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,i.spotShadow[v]=B,i.spotShadowMap[v]=D,_++}v++}else if(L.isRectAreaLight){const I=e.get(L);I.color.copy($).multiplyScalar(W),I.halfWidth.set(L.width*.5,0,0),I.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=I,y++}else if(L.isPointLight){const I=e.get(L);if(I.color.copy(L.color).multiplyScalar(L.intensity),I.distance=L.distance,I.decay=L.decay,L.castShadow){const k=L.shadow,B=t.get(L);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,B.shadowCameraNear=k.camera.near,B.shadowCameraFar=k.camera.far,i.pointShadow[p]=B,i.pointShadowMap[p]=D,i.pointShadowMatrix[p]=L.shadow.matrix,E++}i.point[p]=I,p++}else if(L.isHemisphereLight){const I=e.get(L);I.skyColor.copy(L.color).multiplyScalar(W),I.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[S]=I,S++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const U=i.hash;(U.sunLength!==d||U.directionalLength!==g||U.pointLength!==p||U.spotLength!==v||U.rectAreaLength!==y||U.hemiLength!==S||U.numSunShadows!==m||U.numDirectionalShadows!==w||U.numPointShadows!==E||U.numSpotShadows!==_||U.numSpotMaps!==M||U.numLightProbes!==b)&&(i.sun.length=d,i.directional.length=g,i.spot.length=v,i.rectArea.length=y,i.point.length=p,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=b,U.sunLength=d,U.directionalLength=g,U.pointLength=p,U.spotLength=v,U.rectAreaLength=y,U.hemiLength=S,U.numSunShadows=m,U.numDirectionalShadows=w,U.numPointShadows=E,U.numSpotShadows=_,U.numSpotMaps=M,U.numLightProbes=b,i.version=nR++)}function l(c,u){let h=0,f=0,d=0,m=0,x=0,g=0;const p=u.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){const S=c[v];if(S.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),h++}else if(S.isDirectionalLight){const w=i.directional[f];w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),f++}else if(S.isSpotLight){const w=i.spot[m];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),m++}else if(S.isRectAreaLight){const w=i.rectArea[x];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),o.identity(),s.copy(S.matrixWorld),s.premultiply(p),o.extractRotation(s),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){const w=i.point[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){const w=i.hemi[g];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:i}}function qg(n){const e=new rR(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function sR(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new qg(n),e.set(r,[a])):s>=o.length?(a=new qg(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const oR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aR=`uniform sampler2D shadow_pass;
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
}`,lR=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],cR=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Kg=new St,ea=new X,Yf=new X;function uR(n,e,t){let i=new nl;const r=new de,s=new de,o=new Dt,a=new wE,l=new EE,c={},u=t.maxTextureSize,h={[ys]:Wn,[Wn]:ys,[di]:di},f=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:oR,fragmentShader:aR}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new jt;m.setAttribute("position",new Xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Gt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cc;let p=this.type;this.render=function(E,_,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Ux&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cc);const P=n.getRenderTarget(),b=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),N=n.state;N.setBlending(ps),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const z=p!==this.type;z&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach($=>$.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,$=E.length;L<$;L++){const W=E[L],C=W.shadow;if(C===void 0){Je("WebGLShadowMap:",W,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;r.copy(C.mapSize);const D=C.getFrameExtents();r.multiply(D),s.copy(C.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/D.x),r.x=s.x*D.x,C.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/D.y),r.y=s.y*D.y,C.mapSize.y=s.y));const I=n.state.buffers.depth.getReversed();if(C.camera._reversedDepth=I,C.map===null||z===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===ua){if(W.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new Nn(r.x,r.y,{format:Ss,type:Ln,minFilter:zn,magFilter:zn,generateMipmaps:!1}),C.map.texture.name=W.name+".shadowMap",C.map.depthTexture=new wo(r.x,r.y,Ci),C.map.depthTexture.name=W.name+".shadowMapDepth",C.map.depthTexture.format=qr,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=un,C.map.depthTexture.magFilter=un}else W.isPointLight?(C.map=new gm(r.x),C.map.depthTexture=new ay(r.x,Yi)):(C.map=new Nn(r.x,r.y),C.map.depthTexture=new wo(r.x,r.y,Yi)),C.map.depthTexture.name=W.name+".shadowMap",C.map.depthTexture.format=qr,this.type===Cc?(C.map.depthTexture.compareFunction=I?Yx:Xx,C.map.depthTexture.minFilter=zn,C.map.depthTexture.magFilter=zn):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=un,C.map.depthTexture.magFilter=un);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==r.x||C.map.height!==r.y)&&C.map.setSize(r.x,r.y);const k=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();W.isPointLight!==!0&&C.updateMatrices(W,M);const B=C.camera.layers.mask&4294967294?C.camera.layers:M.layers;for(let J=0;J<k;J++){const fe=C.getCamera(J);if(W.isPointLight){const q=C.camera,ce=C.matrix,ge=W.distance||q.far;ge!==q.far&&(q.far=ge,q.updateProjectionMatrix()),ea.setFromMatrixPosition(W.matrixWorld),q.position.copy(ea),Yf.copy(q.position),Yf.add(lR[J]),q.up.copy(cR[J]),q.lookAt(Yf),q.updateMatrixWorld(),ce.makeTranslation(-ea.x,-ea.y,-ea.z),Kg.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),C._frustum.setFromProjectionMatrix(Kg,q.coordinateSystem,q.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)n.setRenderTarget(C.map,J),n.clear();else{J===0&&(n.setRenderTarget(C.map),n.clear());const q=C.getViewport(J);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),N.viewport(o)}i=C.getFrustum(J),S(_,M,fe,W,B,this.type)}C.isPointLightShadow!==!0&&this.type===ua&&v(C,M),C.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(P,b,U)};function v(E,_){const M=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Nn(r.x,r.y,{format:Ss,type:Ln}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,M,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,M,d,x,null)}function y(E,_,M,P){let b=null;const U=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)b=U;else if(b=M.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const N=b.uuid,z=_.uuid;let L=c[N];L===void 0&&(L={},c[N]=L);let $=L[z];$===void 0&&($=b.clone(),L[z]=$,_.addEventListener("dispose",w)),b=$}if(b.visible=_.visible,b.wireframe=_.wireframe,P===ua?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:h[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const N=n.properties.get(b);N.light=M}return b}function S(E,_,M,P,b,U){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===ua)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);const L=e.update(E),$=E.material;if(Array.isArray($)){const W=L.groups;for(let C=0,D=W.length;C<D;C++){const I=W[C],k=$[I.materialIndex];if(k&&k.visible){const B=y(E,k,P,U);E.onBeforeShadow(n,E,_,M,L,B,I),n.renderBufferDirect(M,null,L,B,E,I),E.onAfterShadow(n,E,_,M,L,B,I)}}}else if($.visible){const W=y(E,$,P,U);E.onBeforeShadow(n,E,_,M,L,W,null),n.renderBufferDirect(M,null,L,W,E,null),E.onAfterShadow(n,E,_,M,L,W,null)}}const z=E.children;for(let L=0,$=z.length;L<$;L++)S(z[L],_,M,P,b,U)}function w(E){E.target.removeEventListener("dispose",w);for(const M in c){const P=c[M],b=E.target.uuid;b in P&&(P[b].dispose(),delete P[b])}}}function fR(n,e){function t(){let F=!1;const re=new Dt;let ne=null;const Te=new Dt(0,0,0,0);return{setMask:function(ye){ne!==ye&&!F&&(n.colorMask(ye,ye,ye,ye),ne=ye)},setLocked:function(ye){F=ye},setClear:function(ye,O,j,ae,K){K===!0&&(ye*=ae,O*=ae,j*=ae),re.set(ye,O,j,ae),Te.equals(re)===!1&&(n.clearColor(ye,O,j,ae),Te.copy(re))},reset:function(){F=!1,ne=null,Te.set(-1,0,0,0)}}}function i(){let F=!1,re=!1,ne=null,Te=null,ye=null;return{setReversed:function(O){if(re!==O){const j=e.get("EXT_clip_control");O?j.clipControlEXT(j.LOWER_LEFT_EXT,j.ZERO_TO_ONE_EXT):j.clipControlEXT(j.LOWER_LEFT_EXT,j.NEGATIVE_ONE_TO_ONE_EXT),re=O;const ae=ye;ye=null,this.setClear(ae)}},getReversed:function(){return re},setTest:function(O){O?Ae(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(O){ne!==O&&!F&&(n.depthMask(O),ne=O)},setFunc:function(O){if(re&&(O=j1[O]),Te!==O){switch(O){case id:n.depthFunc(n.NEVER);break;case rd:n.depthFunc(n.ALWAYS);break;case sd:n.depthFunc(n.LESS);break;case Za:n.depthFunc(n.LEQUAL);break;case od:n.depthFunc(n.EQUAL);break;case ad:n.depthFunc(n.GEQUAL);break;case ld:n.depthFunc(n.GREATER);break;case cd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=O}},setLocked:function(O){F=O},setClear:function(O){ye!==O&&(ye=O,re&&(O=1-O),n.clearDepth(O))},reset:function(){F=!1,ne=null,Te=null,ye=null,re=!1}}}function r(){let F=!1,re=null,ne=null,Te=null,ye=null,O=null,j=null,ae=null,K=null;return{setTest:function(pe){F||(pe?Ae(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(pe){re!==pe&&!F&&(n.stencilMask(pe),re=pe)},setFunc:function(pe,G,Y){(ne!==pe||Te!==G||ye!==Y)&&(n.stencilFunc(pe,G,Y),ne=pe,Te=G,ye=Y)},setOp:function(pe,G,Y){(O!==pe||j!==G||ae!==Y)&&(n.stencilOp(pe,G,Y),O=pe,j=G,ae=Y)},setLocked:function(pe){F=pe},setClear:function(pe){K!==pe&&(n.clearStencil(pe),K=pe)},reset:function(){F=!1,re=null,ne=null,Te=null,ye=null,O=null,j=null,ae=null,K=null}}}const s=new t,o=new i,a=new r;let l={};const c=new WeakMap;let u={},h={},f={},d=new WeakMap,m=[],x=null,g=!1,p=null,v=null,y=null,S=null,w=null,E=null,_=null,M=new We(0,0,0),P=0,b=!1,U=null,N=null,z=null,L=null,$=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let C=!1,D=0;const I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(I)[1]),C=D>=1):I.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),C=D>=2);let k=null,B={};const J=n.getParameter(n.SCISSOR_BOX),fe=n.getParameter(n.VIEWPORT),q=new Dt().fromArray(J),ce=new Dt().fromArray(fe);function ge(F,re,ne,Te){const ye=new Uint8Array(4),O=n.createTexture();n.bindTexture(F,O),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let j=0;j<ne;j++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(re+j,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return O}const he={};he[n.TEXTURE_2D]=ge(n.TEXTURE_2D,n.TEXTURE_2D,1),he[n.TEXTURE_CUBE_MAP]=ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[n.TEXTURE_2D_ARRAY]=ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),he[n.TEXTURE_3D]=ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ae(n.DEPTH_TEST),o.setFunc(Za),me(!1),we(H0),Ae(n.CULL_FACE),_e(ps);function Ae(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function Be(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function ft(F,re){return f[F]!==re?(n.bindFramebuffer(F,re),f[F]=re,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=re),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=re),!0):!1}function Xe(F,re){let ne=m,Te=!1;if(F){ne=d.get(re),ne===void 0&&(ne=[],d.set(re,ne));const ye=F.textures;if(ne.length!==ye.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let O=0,j=ye.length;O<j;O++)ne[O]=n.COLOR_ATTACHMENT0+O;ne.length=ye.length,Te=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,Te=!0);Te&&n.drawBuffers(ne)}function Ce(F){return x!==F?(n.useProgram(F),x=F,!0):!1}const $e={[Vs]:n.FUNC_ADD,[S1]:n.FUNC_SUBTRACT,[M1]:n.FUNC_REVERSE_SUBTRACT};$e[w1]=n.MIN,$e[E1]=n.MAX;const oe={[T1]:n.ZERO,[A1]:n.ONE,[b1]:n.SRC_COLOR,[Fx]:n.SRC_ALPHA,[I1]:n.SRC_ALPHA_SATURATE,[L1]:n.DST_COLOR,[C1]:n.DST_ALPHA,[R1]:n.ONE_MINUS_SRC_COLOR,[Ox]:n.ONE_MINUS_SRC_ALPHA,[N1]:n.ONE_MINUS_DST_COLOR,[P1]:n.ONE_MINUS_DST_ALPHA,[D1]:n.CONSTANT_COLOR,[U1]:n.ONE_MINUS_CONSTANT_COLOR,[F1]:n.CONSTANT_ALPHA,[O1]:n.ONE_MINUS_CONSTANT_ALPHA};function _e(F,re,ne,Te,ye,O,j,ae,K,pe){if(F===ps){g===!0&&(Be(n.BLEND),g=!1);return}if(g===!1&&(Ae(n.BLEND),g=!0),F!==y1){if(F!==p||pe!==b){if((v!==Vs||w!==Vs)&&(n.blendEquation(n.FUNC_ADD),v=Vs,w=Vs),pe)switch(F){case Aa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xo:n.blendFunc(n.ONE,n.ONE);break;case G0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case V0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:gt("WebGLState: Invalid blending: ",F);break}else switch(F){case Aa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case G0:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case V0:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",F);break}y=null,S=null,E=null,_=null,M.set(0,0,0),P=0,p=F,b=pe}return}ye=ye||re,O=O||ne,j=j||Te,(re!==v||ye!==w)&&(n.blendEquationSeparate($e[re],$e[ye]),v=re,w=ye),(ne!==y||Te!==S||O!==E||j!==_)&&(n.blendFuncSeparate(oe[ne],oe[Te],oe[O],oe[j]),y=ne,S=Te,E=O,_=j),(ae.equals(M)===!1||K!==P)&&(n.blendColor(ae.r,ae.g,ae.b,K),M.copy(ae),P=K),p=F,b=!1}function Ee(F,re){F.side===di?Be(n.CULL_FACE):Ae(n.CULL_FACE);let ne=F.side===Wn;re&&(ne=!ne),me(ne),F.blending===Aa&&F.transparent===!1?_e(ps):_e(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const Te=F.stencilWrite;a.setTest(Te),Te&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Oe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Ae(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function me(F){U!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),U=F)}function we(F){F!==_1?(Ae(n.CULL_FACE),F!==N&&(F===H0?n.cullFace(n.BACK):F===x1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),N=F}function Ke(F){F!==z&&(C&&n.lineWidth(F),z=F)}function Oe(F,re,ne){F?(Ae(n.POLYGON_OFFSET_FILL),(L!==re||$!==ne)&&(L=re,$=ne,o.getReversed()&&(re=-re,ne=-ne),n.polygonOffset(re,ne))):Be(n.POLYGON_OFFSET_FILL)}function je(F){F?Ae(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function et(F){F===void 0&&(F=n.TEXTURE0+W-1),k!==F&&(n.activeTexture(F),k=F)}function it(F,re,ne){ne===void 0&&(k===null?ne=n.TEXTURE0+W-1:ne=k);let Te=B[ne];Te===void 0&&(Te={type:void 0,texture:void 0},B[ne]=Te),(Te.type!==F||Te.texture!==re)&&(k!==ne&&(n.activeTexture(ne),k=ne),n.bindTexture(F,re||he[F]),Te.type=F,Te.texture=re)}function H(){const F=B[k];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Mt(){try{n.compressedTexImage2D(...arguments)}catch(F){gt("WebGLState:",F)}}function Ze(){try{n.compressedTexImage3D(...arguments)}catch(F){gt("WebGLState:",F)}}function mt(){try{n.texSubImage2D(...arguments)}catch(F){gt("WebGLState:",F)}}function Re(){try{n.texSubImage3D(...arguments)}catch(F){gt("WebGLState:",F)}}function vt(){try{n.compressedTexSubImage2D(...arguments)}catch(F){gt("WebGLState:",F)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(F){gt("WebGLState:",F)}}function qe(){try{n.texStorage2D(...arguments)}catch(F){gt("WebGLState:",F)}}function R(){try{n.texStorage3D(...arguments)}catch(F){gt("WebGLState:",F)}}function T(){try{n.texImage2D(...arguments)}catch(F){gt("WebGLState:",F)}}function Z(){try{n.texImage3D(...arguments)}catch(F){gt("WebGLState:",F)}}function ue(F){return h[F]!==void 0?h[F]:n.getParameter(F)}function le(F,re){h[F]!==re&&(n.pixelStorei(F,re),h[F]=re)}function Me(F){q.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),q.copy(F))}function be(F){ce.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ce.copy(F))}function ie(F,re){let ne=c.get(re);ne===void 0&&(ne=new WeakMap,c.set(re,ne));let Te=ne.get(F);Te===void 0&&(Te=n.getUniformBlockIndex(re,F.name),n.uniformBlockBinding(re,Te,Te),ne.set(F,Te))}function se(F,re,ne){const ye=c.get(re).get(F);l[ye]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,ye,ne),l[ye]=ne)}function xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},k=null,B={},f={},l={},d=new WeakMap,m=[],x=null,g=!1,p=null,v=null,y=null,S=null,w=null,E=null,_=null,M=new We(0,0,0),P=0,b=!1,U=null,N=null,z=null,L=null,$=null,q.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Ae,disable:Be,bindFramebuffer:ft,drawBuffers:Xe,useProgram:Ce,setBlending:_e,setMaterial:Ee,setFlipSided:me,setCullFace:we,setLineWidth:Ke,setPolygonOffset:Oe,setScissorTest:je,activeTexture:et,bindTexture:it,unbindTexture:H,compressedTexImage2D:Mt,compressedTexImage3D:Ze,texImage2D:T,texImage3D:Z,pixelStorei:le,getParameter:ue,updateUBOMapping:ie,uniformBlockBinding:se,texStorage2D:qe,texStorage3D:R,texSubImage2D:mt,texSubImage3D:Re,compressedTexSubImage2D:vt,compressedTexSubImage3D:Fe,scissor:Me,viewport:be,reset:xe}}function hR(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,u=new WeakMap,h=new Set;let f;const d=new WeakMap,m=new Set,x=new FinalizationRegistry(R=>m.delete(R));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,T){return g?new OffscreenCanvas(R,T):fu("canvas")}function v(R,T,Z){let ue=1;const le=qe(R);if((le.width>Z||le.height>Z)&&(ue=Z/Math.max(le.width,le.height)),ue<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Me=Math.floor(ue*le.width),be=Math.floor(ue*le.height);f===void 0&&(f=p(Me,be));const ie=T?p(Me,be):f;return ie.width=Me,ie.height=be,ie.getContext("2d").drawImage(R,0,0,Me,be),Je("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Me+"x"+be+")."),ie}else return"data"in R&&Je("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),R;return R}function y(R){return R.generateMipmaps}function S(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,T,Z,ue,le,Me=!1){if(R!==null){if(n[R]!==void 0)return n[R];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let be;ue&&(be=e.get("EXT_texture_norm16"),be||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=T;if(T===n.RED&&(Z===n.FLOAT&&(ie=n.R32F),Z===n.HALF_FLOAT&&(ie=n.R16F),Z===n.UNSIGNED_BYTE&&(ie=n.R8),Z===n.UNSIGNED_SHORT&&be&&(ie=be.R16_EXT),Z===n.SHORT&&be&&(ie=be.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ie=n.R8UI),Z===n.UNSIGNED_SHORT&&(ie=n.R16UI),Z===n.UNSIGNED_INT&&(ie=n.R32UI),Z===n.BYTE&&(ie=n.R8I),Z===n.SHORT&&(ie=n.R16I),Z===n.INT&&(ie=n.R32I)),T===n.RG&&(Z===n.FLOAT&&(ie=n.RG32F),Z===n.HALF_FLOAT&&(ie=n.RG16F),Z===n.UNSIGNED_BYTE&&(ie=n.RG8),Z===n.UNSIGNED_SHORT&&be&&(ie=be.RG16_EXT),Z===n.SHORT&&be&&(ie=be.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ie=n.RG8UI),Z===n.UNSIGNED_SHORT&&(ie=n.RG16UI),Z===n.UNSIGNED_INT&&(ie=n.RG32UI),Z===n.BYTE&&(ie=n.RG8I),Z===n.SHORT&&(ie=n.RG16I),Z===n.INT&&(ie=n.RG32I)),T===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),Z===n.UNSIGNED_INT&&(ie=n.RGB32UI),Z===n.BYTE&&(ie=n.RGB8I),Z===n.SHORT&&(ie=n.RGB16I),Z===n.INT&&(ie=n.RGB32I)),T===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),Z===n.UNSIGNED_INT&&(ie=n.RGBA32UI),Z===n.BYTE&&(ie=n.RGBA8I),Z===n.SHORT&&(ie=n.RGBA16I),Z===n.INT&&(ie=n.RGBA32I)),T===n.RGB&&(Z===n.UNSIGNED_SHORT&&be&&(ie=be.RGB16_EXT),Z===n.SHORT&&be&&(ie=be.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),T===n.RGBA){const se=Me?uu:ut.getTransfer(le);Z===n.FLOAT&&(ie=n.RGBA32F),Z===n.HALF_FLOAT&&(ie=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ie=se===xt?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&be&&(ie=be.RGBA16_EXT),Z===n.SHORT&&be&&(ie=be.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(R,T){let Z;return R?T===null||T===Yi||T===So?Z=n.DEPTH24_STENCIL8:T===Ci?Z=n.DEPTH32F_STENCIL8:T===ja&&(Z=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Yi||T===So?Z=n.DEPTH_COMPONENT24:T===Ci?Z=n.DEPTH_COMPONENT32F:T===ja&&(Z=n.DEPTH_COMPONENT16),Z}function M(R,T){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==un&&R.minFilter!==zn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function P(R){const T=new WeakRef(R);i.get(R).__ref=T,m.add(T),x.register(R,T,T)}function b(R){const T=i.get(R).__ref;T!==void 0&&(m.delete(T),x.unregister(T))}function U(R){z(R.target)}function N(R){L(R.target)}function z(R){R.removeEventListener("dispose",U),b(R),W(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function L(R){R.removeEventListener("dispose",N),b(R),D(R)}function $(){for(const R of m){const T=R.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):z(T))}m.clear(),h.clear()}function W(R){const T=i.get(R);if(T.__webglInit===void 0)return;const Z=R.source,ue=d.get(Z);if(ue){const le=ue[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&C(R),Object.keys(ue).length===0&&d.delete(Z)}i.remove(R)}function C(R){const T=i.get(R);n.deleteTexture(T.__webglTexture);const Z=R.source,ue=d.get(Z);delete ue[T.__cacheKey],o.memory.textures--}function D(R){const T=i.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Z=R.depthTexture;if(Z&&Z.renderTarget===R&&z(Z),R.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let Me=0;Me<T.__webglFramebuffer[le].length;Me++)n.deleteFramebuffer(T.__webglFramebuffer[le][Me]);else n.deleteFramebuffer(T.__webglFramebuffer[le]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)n.deleteFramebuffer(T.__webglFramebuffer[le]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let le=0;le<T.__webglColorRenderbuffer.length;le++)T.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[le]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ue=R.textures;for(let le=0,Me=ue.length;le<Me;le++){const be=i.get(ue[le]);be.__webglTexture&&(n.deleteTexture(be.__webglTexture),o.memory.textures--),i.remove(ue[le])}i.remove(R)}let I=0;function k(){I=0}function B(){return I}function J(R){I=R}function fe(){const R=I;return R>=r.maxTextures&&Je("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),I+=1,R}function q(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function ce(R,T){const Z=i.get(R);if(R.isVideoTexture&&vt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Z.__version!==R.version){const ue=R.image;if(ue===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(Z,R,T);return}}else R.isExternalTexture&&(Z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+T)}function ge(R,T){const Z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){Ee(Z,R,T);return}else R.isExternalTexture&&(Z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+T)}function he(R,T){const Z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){Ee(Z,R,T);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+T)}function Ae(R,T){const Z=i.get(R);if(R.version>0&&Z.__version!==R.version){me(Z,R,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+T)}const Be={[Qa]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[ud]:n.MIRRORED_REPEAT},ft={[un]:n.NEAREST,[z1]:n.NEAREST_MIPMAP_NEAREST,[Il]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[xf]:n.LINEAR_MIPMAP_NEAREST,[Dr]:n.LINEAR_MIPMAP_LINEAR},Xe={[W1]:n.NEVER,[$x]:n.ALWAYS,[X1]:n.LESS,[Xx]:n.LEQUAL,[Y1]:n.EQUAL,[Yx]:n.GEQUAL,[$1]:n.GREATER,[q1]:n.NOTEQUAL};function Ce(R,T){if(T.type===Ci&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===zn||T.magFilter===xf||T.magFilter===Il||T.magFilter===Dr||T.minFilter===zn||T.minFilter===xf||T.minFilter===Il||T.minFilter===Dr)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Be[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Be[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Be[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ft[T.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ft[T.minFilter]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Xe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===un||T.minFilter!==Il&&T.minFilter!==Dr||T.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function $e(R,T){let Z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",U),P(T));const ue=T.source;let le=d.get(ue);le===void 0&&(le={},d.set(ue,le));const Me=q(T);if(Me!==R.__cacheKey){le[Me]===void 0&&(le[Me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),le[Me].usedTimes++;const be=le[R.__cacheKey];be!==void 0&&(le[R.__cacheKey].usedTimes--,be.usedTimes===0&&C(T)),R.__cacheKey=Me,R.__webglTexture=le[Me].texture}return Z}function oe(R,T,Z){return Math.floor(Math.floor(R/Z)/T)}function _e(R,T,Z,ue){const Me=R.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Z,ue,T.data);else{Me.sort((F,re)=>F.start-re.start);let be=0;for(let F=1;F<Me.length;F++){const re=Me[be],ne=Me[F],Te=re.start+re.count,ye=oe(ne.start,T.width,4),O=oe(re.start,T.width,4);ne.start<=Te+1&&ye===O&&oe(ne.start+ne.count-1,T.width,4)===ye?re.count=Math.max(re.count,ne.start+ne.count-re.start):(++be,Me[be]=ne)}Me.length=be+1;const ie=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),xe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let F=0,re=Me.length;F<re;F++){const ne=Me[F],Te=Math.floor(ne.start/4),ye=Math.ceil(ne.count/4),O=Te%T.width,j=Math.floor(Te/T.width),ae=ye,K=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,O),t.pixelStorei(n.UNPACK_SKIP_ROWS,j),t.texSubImage2D(n.TEXTURE_2D,0,O,j,ae,K,Z,ue,T.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe)}}function Ee(R,T,Z){let ue=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ue=n.TEXTURE_3D);const le=$e(R,T),Me=T.source;t.bindTexture(ue,R.__webglTexture,n.TEXTURE0+Z);const be=i.get(Me);if(Me.version!==be.__version||le===!0){if(t.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const K=ut.getPrimaries(ut.workingColorSpace),pe=T.colorSpace===Lr?null:ut.getPrimaries(T.colorSpace),G=T.colorSpace===Lr||K===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,G)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let se=v(T.image,!1,r.maxTextureSize);se=Fe(T,se);const xe=s.convert(T.format,T.colorSpace),F=s.convert(T.type);let re=E(T.internalFormat,xe,F,T.normalized,T.colorSpace,T.isVideoTexture);Ce(ue,T);let ne;const Te=T.mipmaps,ye=T.isVideoTexture!==!0,O=be.__version===void 0||le===!0,j=Me.dataReady,ae=M(T,se);if(T.isDepthTexture)re=_(T.format===Ur,T.type),O&&(ye?t.texStorage2D(n.TEXTURE_2D,1,re,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,re,se.width,se.height,0,xe,F,null));else if(T.isDataTexture)if(Te.length>0){ye&&O&&t.texStorage2D(n.TEXTURE_2D,ae,re,Te[0].width,Te[0].height);for(let K=0,pe=Te.length;K<pe;K++)ne=Te[K],ye?j&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,ne.width,ne.height,xe,F,ne.data):t.texImage2D(n.TEXTURE_2D,K,re,ne.width,ne.height,0,xe,F,ne.data);T.generateMipmaps=!1}else ye?(O&&t.texStorage2D(n.TEXTURE_2D,ae,re,se.width,se.height),j&&_e(T,se,xe,F)):t.texImage2D(n.TEXTURE_2D,0,re,se.width,se.height,0,xe,F,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ye&&O&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,re,Te[0].width,Te[0].height,se.depth);for(let K=0,pe=Te.length;K<pe;K++)if(ne=Te[K],T.format!==Gi)if(xe!==null)if(ye){if(j)if(T.layerUpdates.size>0){const G=Rg(ne.width,ne.height,T.format,T.type);for(const Y of T.layerUpdates){const ve=ne.data.subarray(Y*G/ne.data.BYTES_PER_ELEMENT,(Y+1)*G/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,Y,ne.width,ne.height,1,xe,ve)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,ne.width,ne.height,se.depth,xe,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,re,ne.width,ne.height,se.depth,0,ne.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?j&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,ne.width,ne.height,se.depth,xe,F,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,re,ne.width,ne.height,se.depth,0,xe,F,ne.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ye&&O&&t.texStorage2D(n.TEXTURE_2D,ae,re,Te[0].width,Te[0].height);for(let K=0,pe=Te.length;K<pe;K++)ne=Te[K],T.format!==Gi?xe!==null?ye?j&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,ne.width,ne.height,xe,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,K,re,ne.width,ne.height,0,ne.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?j&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,ne.width,ne.height,xe,F,ne.data):t.texImage2D(n.TEXTURE_2D,K,re,ne.width,ne.height,0,xe,F,ne.data)}else if(T.isDataArrayTexture)if(ye){if(O&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,re,se.width,se.height,se.depth),j)if(T.layerUpdates.size>0){const K=Rg(se.width,se.height,T.format,T.type);for(const pe of T.layerUpdates){const G=se.data.subarray(pe*K/se.data.BYTES_PER_ELEMENT,(pe+1)*K/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,se.width,se.height,1,xe,F,G)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,xe,F,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,re,se.width,se.height,se.depth,0,xe,F,se.data);else if(T.isData3DTexture)ye?(O&&t.texStorage3D(n.TEXTURE_3D,ae,re,se.width,se.height,se.depth),j&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,xe,F,se.data)):t.texImage3D(n.TEXTURE_3D,0,re,se.width,se.height,se.depth,0,xe,F,se.data);else if(T.isFramebufferTexture){if(O)if(ye)t.texStorage2D(n.TEXTURE_2D,ae,re,se.width,se.height);else{let K=se.width,pe=se.height;for(let G=0;G<ae;G++)t.texImage2D(n.TEXTURE_2D,G,re,K,pe,0,xe,F,null),K>>=1,pe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const K=n.canvas;if(K.hasAttribute("layoutsubtree")||K.setAttribute("layoutsubtree","true"),se.parentNode!==K){K.appendChild(se),h.add(T),K.onpaint=pe=>{const G=pe.changedElements;for(const Y of h)G.includes(Y.image)&&(Y.needsUpdate=!0)},K.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,se);else{const G=n.RGBA,Y=n.RGBA,ve=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,G,Y,ve,se)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Te.length>0){if(ye&&O){const K=qe(Te[0]);t.texStorage2D(n.TEXTURE_2D,ae,re,K.width,K.height)}for(let K=0,pe=Te.length;K<pe;K++)ne=Te[K],ye?j&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,xe,F,ne):t.texImage2D(n.TEXTURE_2D,K,re,xe,F,ne);T.generateMipmaps=!1}else if(ye){if(O){const K=qe(se);t.texStorage2D(n.TEXTURE_2D,ae,re,K.width,K.height)}j&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,F,se)}else t.texImage2D(n.TEXTURE_2D,0,re,xe,F,se);y(T)&&T.mipmapsAutoUpdate===!0&&S(ue),be.__version=Me.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function me(R,T,Z){if(T.image.length!==6)return;const ue=$e(R,T),le=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+Z);const Me=i.get(le);if(le.version!==Me.__version||ue===!0){t.activeTexture(n.TEXTURE0+Z);const be=ut.getPrimaries(ut.workingColorSpace),ie=T.colorSpace===Lr?null:ut.getPrimaries(T.colorSpace),se=T.colorSpace===Lr||be===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const xe=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,re=[];for(let Y=0;Y<6;Y++)!xe&&!F?re[Y]=v(T.image[Y],!0,r.maxCubemapSize):re[Y]=F?T.image[Y].image:T.image[Y],re[Y]=Fe(T,re[Y]);const ne=re[0],Te=s.convert(T.format,T.colorSpace),ye=s.convert(T.type);let O=E(T.internalFormat,Te,ye,T.normalized,T.colorSpace);const j=T.isVideoTexture!==!0,ae=Me.__version===void 0||ue===!0,K=le.dataReady;let pe=M(T,ne);Ce(n.TEXTURE_CUBE_MAP,T);let G;if(T.isDepthTexture){if(O=_(T.format===Ur,T.type),ae)if(j)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,O,ne.width,ne.height);else for(let Y=0;Y<6;Y++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,O,ne.width,ne.height,0,Te,ye,null)}else if(xe){j&&ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,O,ne.width,ne.height);for(let Y=0;Y<6;Y++){G=re[Y].mipmaps;for(let ve=0;ve<G.length;ve++){const De=G[ve];T.format!==Gi?Te!==null?j?K&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve,0,0,De.width,De.height,Te,De.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve,O,De.width,De.height,0,De.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve,0,0,De.width,De.height,Te,ye,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve,O,De.width,De.height,0,Te,ye,De.data)}}}else{if(G=T.mipmaps,j&&ae){G.length>0&&pe++;const Y=qe(re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,O,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(F){j?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,re[Y].width,re[Y].height,Te,ye,re[Y].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,O,re[Y].width,re[Y].height,0,Te,ye,re[Y].data);for(let ve=0;ve<G.length;ve++){const Ye=G[ve].image[Y].image;j?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve+1,0,0,Ye.width,Ye.height,Te,ye,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve+1,O,Ye.width,Ye.height,0,Te,ye,Ye.data)}}else{j?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Te,ye,re[Y]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,O,Te,ye,re[Y]);for(let ve=0;ve<G.length;ve++){const De=G[ve];j?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve+1,0,0,Te,ye,De.image[Y]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ve+1,O,Te,ye,De.image[Y])}}}y(T)&&T.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Me.__version=le.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function we(R,T,Z,ue,le,Me){const be=s.convert(Z.format,Z.colorSpace),ie=s.convert(Z.type),se=E(Z.internalFormat,be,ie,Z.normalized,Z.colorSpace),xe=i.get(T),F=i.get(Z);if(F.__renderTarget=T,!xe.__hasExternalTextures){const re=Math.max(1,T.width>>Me),ne=Math.max(1,T.height>>Me);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,Me,se,re,ne,T.depth,0,be,ie,null):t.texImage2D(le,Me,se,re,ne,0,be,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,le,F.__webglTexture,0,mt(T)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,le,F.__webglTexture,Me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(R,T,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){const ue=T.depthTexture,le=ue&&ue.isDepthTexture?ue.type:null,Me=_(T.stencilBuffer,le),be=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Re(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt(T),Me,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt(T),Me,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Me,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,R)}else{const ue=T.textures;for(let le=0;le<ue.length;le++){const Me=ue[le],be=s.convert(Me.format,Me.colorSpace),ie=s.convert(Me.type),se=E(Me.internalFormat,be,ie,Me.normalized,Me.colorSpace);Re(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt(T),se,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt(T),se,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,se,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(R,T,Z){const ue=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=i.get(T.depthTexture);le.__renderTarget=T;const Me=ue?T.depthTexture.image[0]:T.depthTexture.image;(!le.__webglTexture||Me.width!==T.width||Me.height!==T.height)&&(Me.width=T.width,Me.height=T.height,T.depthTexture.needsUpdate=!0),ue?Ae(T.depthTexture,0):ce(T.depthTexture,0);const be=le.__webglTexture,ie=mt(T),se=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,xe=T.depthTexture.format===Ur?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===qr)Re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,se,be,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,xe,se,be,0);else if(T.depthTexture.format===Ur)Re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,se,be,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,xe,se,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(R){const T=i.get(R),Z=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const ue=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ue){const le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ue.removeEventListener("dispose",le)};ue.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=ue}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let ue=0;ue<6;ue++)Oe(T.__webglFramebuffer[ue],R,ue);else R.texture.mipmaps.length>0?Oe(T.__webglFramebuffer[0],R,0):Oe(T.__webglFramebuffer,R,0);else if(Z){T.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ue]),T.__webglDepthbuffer[ue]===void 0)T.__webglDepthbuffer[ue]=n.createRenderbuffer(),Ke(T.__webglDepthbuffer[ue],R,!1);else{const le=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,Me)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ke(T.__webglDepthbuffer,R,!1);else{const le=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,Me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function et(R,T,Z){const ue=i.get(R);T!==void 0&&we(ue.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&je(R)}function it(R){const T=R.texture,Z=i.get(R),ue=i.get(T);R.addEventListener("dispose",N),P(R);const le=R.textures,Me=R.isWebGLCubeRenderTarget===!0,be=le.length>1;if(be||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=T.version,o.memory.textures++),Me){Z.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0){Z.__webglFramebuffer[ie]=[];for(let se=0;se<T.mipmaps.length;se++)Z.__webglFramebuffer[ie][se]=n.createFramebuffer()}else Z.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ie=0;ie<T.mipmaps.length;ie++)Z.__webglFramebuffer[ie]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(be)for(let ie=0,se=le.length;ie<se;ie++){const xe=i.get(le[ie]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Re(R)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ie=0;ie<le.length;ie++){const se=le[ie];Z.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[ie]);const xe=s.convert(se.format,se.colorSpace),F=s.convert(se.type),re=E(se.internalFormat,xe,F,se.normalized,se.colorSpace,R.isXRRenderTarget===!0),ne=mt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,re,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,Z.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),Ke(Z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),Ce(n.TEXTURE_CUBE_MAP,T);for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)we(Z.__webglFramebuffer[ie][se],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else we(Z.__webglFramebuffer[ie],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);y(T)?S(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(be){for(let ie=0,se=le.length;ie<se;ie++){const xe=le[ie],F=i.get(xe);let re=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,F.__webglTexture),Ce(re,xe),we(Z.__webglFramebuffer,R,xe,n.COLOR_ATTACHMENT0+ie,re,0),y(xe)&&S(re)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ie=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,ue.__webglTexture),Ce(ie,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)we(Z.__webglFramebuffer[se],R,T,n.COLOR_ATTACHMENT0,ie,se);else we(Z.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,ie,0);y(T)?S(ie):T.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&je(R)}function H(R){const T=R.textures;for(let Z=0,ue=T.length;Z<ue;Z++){const le=T[Z];if(y(le)&&le.mipmapsAutoUpdate===!0){const Me=w(R),be=i.get(le).__webglTexture;t.bindTexture(Me,be),S(Me),t.unbindTexture()}}}const Mt=[];function Ze(R){if(R.samples>0){if(Re(R)===!1){const T=R.textures,Z=R.width,ue=R.height;let le=n.COLOR_BUFFER_BIT;const Me=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(R),ie=T.length>1;if(ie)for(let xe=0;xe<T.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let xe=0;xe<T.length;xe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);const F=i.get(T[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,Z,ue,0,0,Z,ue,le,n.NEAREST),l===!0&&(Mt.length=0,Mt.push(n.COLOR_ATTACHMENT0+xe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Mt.push(Me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let xe=0;xe<T.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);const F=i.get(T[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,F,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function mt(R){return Math.min(r.maxSamples,R.samples)}function Re(R){const T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function vt(R){const T=o.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function Fe(R,T){const Z=R.colorSpace,ue=R.format,le=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Z!==cu&&Z!==Lr&&(ut.getTransfer(Z)===xt?(ue!==Gi||le!==Jn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",Z)),T}function qe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=fe,this.resetTextureUnits=k,this.getTextureUnits=B,this.setTextureUnits=J,this.setTexture2D=ce,this.setTexture2DArray=ge,this.setTexture3D=he,this.setTextureCube=Ae,this.rebindTextures=et,this.setupRenderTarget=it,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Re,this.dispose=$}function dR(n,e){function t(i,r=Lr){let s;const o=ut.getTransfer(r);if(i===Jn)return n.UNSIGNED_BYTE;if(i===jp)return n.UNSIGNED_SHORT_4_4_4_4;if(i===em)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hx)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gx)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bx)return n.BYTE;if(i===zx)return n.SHORT;if(i===ja)return n.UNSIGNED_SHORT;if(i===Qp)return n.INT;if(i===Yi)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===Ln)return n.HALF_FLOAT;if(i===Vx)return n.ALPHA;if(i===Wx)return n.RGB;if(i===Gi)return n.RGBA;if(i===qr)return n.DEPTH_COMPONENT;if(i===Ur)return n.DEPTH_STENCIL;if(i===tm)return n.RED;if(i===nm)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===im)return n.RG_INTEGER;if(i===rm)return n.RGBA_INTEGER;if(i===Pc||i===Lc||i===Nc||i===Ic)if(o===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Pc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Nc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Pc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Lc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Nc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ic)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fd||i===hd||i===dd||i===pd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===fd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===md||i===gd||i===vd||i===_d||i===xd||i===au||i===yd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===md||i===gd)return o===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===vd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===_d)return s.COMPRESSED_R11_EAC;if(i===xd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===au)return s.COMPRESSED_RG11_EAC;if(i===yd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Sd||i===Md||i===wd||i===Ed||i===Td||i===Ad||i===bd||i===Rd||i===Cd||i===Pd||i===Ld||i===Nd||i===Id||i===Dd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Sd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Md)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ed)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Td)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ad)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ld)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Id)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ud||i===Fd||i===Od)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ud)return o===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Od)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kd||i===Bd||i===lu||i===zd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===kd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Bd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===So?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const pR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mR=`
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

}`;class gR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ly(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new jn({vertexShader:pR,fragmentShader:mR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vR extends Ts{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null;const x=typeof XRWebGLBinding<"u",g=new gR,p={},v=t.getContextAttributes();let y=null,S=null;const w=[],E=[],_=new de;let M=null,P=null;const b=new Zn;b.viewport=new Dt;const U=new Zn;U.viewport=new Dt;const N=[b,U],z=new bE;let L=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ce=w[q];return ce===void 0&&(ce=new Af,w[q]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(q){let ce=w[q];return ce===void 0&&(ce=new Af,w[q]=ce),ce.getGripSpace()},this.getHand=function(q){let ce=w[q];return ce===void 0&&(ce=new Af,w[q]=ce),ce.getHandSpace()};function W(q){const ce=E.indexOf(q.inputSource);if(ce===-1)return;const ge=w[ce];ge!==void 0&&(ge.update(q.inputSource,q.frame,c||o),ge.dispatchEvent({type:q.type,data:q.inputSource}))}function C(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",C),r.removeEventListener("inputsourceschange",D);for(let q=0;q<w.length;q++){const ce=E[q];ce!==null&&(E[q]=null,w[q].disconnect(ce))}L=null,$=null,g.reset();for(const q in p)delete p[q];if(e.setRenderTarget(y),d=null,f=null,h=null,r=null,S=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),P!==null){const q=P.camera;q.fov=P.fov,q.zoom=P.zoom,q.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",C),r.addEventListener("inputsourceschange",D),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,he=null,Ae=null;v.depth&&(Ae=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=v.stencil?Ur:qr,he=v.stencil?So:Yi);const Be={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Be),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Nn(f.textureWidth,f.textureHeight,{format:Gi,type:Jn,depthTexture:new wo(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ge={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Nn(d.framebufferWidth,d.framebufferHeight,{format:Gi,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),fe.setContext(r),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function D(q){for(let ce=0;ce<q.removed.length;ce++){const ge=q.removed[ce],he=E.indexOf(ge);he>=0&&(E[he]=null,w[he].disconnect(ge))}for(let ce=0;ce<q.added.length;ce++){const ge=q.added[ce];let he=E.indexOf(ge);if(he===-1){for(let Be=0;Be<w.length;Be++)if(Be>=E.length){E.push(ge),he=Be;break}else if(E[Be]===null){E[Be]=ge,he=Be;break}if(he===-1)break}const Ae=w[he];Ae&&Ae.connect(ge)}}function I(q,ce){ce===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ce.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ce=q.near,ge=q.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(ge=g.depthFar)),z.near=U.near=b.near=ce,z.far=U.far=b.far=ge,(L!==z.near||$!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,$=z.far),z.layers.mask=q.layers.mask|6,b.layers.mask=z.layers.mask&-5,U.layers.mask=z.layers.mask&-3;const he=q.parent,Ae=z.cameras;I(z,he);for(let Be=0;Be<Ae.length;Be++)I(Ae[Be],he);z.projectionMatrix.copy(b.projectionMatrix),z.projectionMatrixInverse.copy(b.projectionMatrixInverse),P===null&&q.isPerspectiveCamera&&(P={camera:q,fov:q.fov,zoom:q.zoom}),k(q,z,he)};function k(q,ce,ge){ge===null?q.matrix.copy(ce.matrixWorld):(q.matrix.copy(ge.matrixWorld),q.matrix.invert(),q.matrix.multiply(ce.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ce.projectionMatrix),q.projectionMatrixInverse.copy(ce.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=tl*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(q){return p[q]};let B=null;function J(q,ce){if(u=ce.getViewerPose(c||o),m=ce,u!==null){const ge=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let he=!1;ge.length!==z.cameras.length&&(z.cameras.length=0,he=!0);for(let Xe=0;Xe<ge.length;Xe++){const Ce=ge[Xe];let $e=null;if(d!==null)$e=d.getViewport(Ce);else{const _e=h.getViewSubImage(f,Ce);$e=_e.viewport,Xe===0&&(e.setRenderTargetTextures(S,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(S))}let oe=N[Xe];oe===void 0&&(oe=new Zn,oe.layers.enable(Xe),oe.viewport=new Dt,N[Xe]=oe),oe.matrix.fromArray(Ce.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Ce.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set($e.x,$e.y,$e.width,$e.height),Xe===0&&(z.matrix.copy(oe.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),he===!0&&z.cameras.push(oe)}const Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const Xe=h.getDepthInformation(ge[0]);Xe&&Xe.isValid&&Xe.texture&&g.init(Xe,r.renderState)}if(Ae&&Ae.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Xe=0;Xe<ge.length;Xe++){const Ce=ge[Xe].camera;if(Ce){let $e=p[Ce];$e||($e=new ly,p[Ce]=$e);const oe=h.getCameraImage(Ce);$e.sourceTexture=oe}}}}for(let ge=0;ge<w.length;ge++){const he=E[ge],Ae=w[ge];he!==null&&Ae!==void 0&&Ae.update(he,ce,c||o)}B&&B(q,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),m=null}const fe=new wy;fe.setAnimationLoop(J),this.setAnimationLoop=function(q){B=q},this.dispose=function(){}}}const _R=new St,Iy=new Qe;Iy.set(-1,0,0,0,1,0,0,0,1);function xR(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,_y(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,v,y,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(g,p):p.isMeshLambertMaterial?(s(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,S)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,v,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Wn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Wn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=e.get(p),y=v.envMap,S=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(_R.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Iy),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function yR(n,e,t,i){let r={},s={};function o(v,y){const S=y.program;i.uniformBlockBinding(v,S,r[v.id])}function a(v,y){let S=r[v.id];S===void 0&&(m(v),S=l(v),r[v.id]=S,v.addEventListener("dispose",g));const w=y.program;i.updateUBOMapping(v,w);const E=e.render.frame;s[v.id]!==E&&(c(v),s[v.id]=E)}function l(v){const y=n.createBuffer(),S=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(v){const y=r[v.id],S=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,_=S.length;E<_;E++){const M=S[E];if(Array.isArray(M))for(let P=0,b=M.length;P<b;P++)u(M[P],E,P,w);else u(M,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,y,S,w){if(f(v,y,S,w)===!0){const E=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let P=0;P<_.length;P++){const b=_[P],U=x(b,!0);h(b,v.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}function h(v,y,S){typeof v=="number"||typeof v=="boolean"?y[S]=v:v.isMatrix3?(y[S]=v.elements[0],y[S+1]=v.elements[1],y[S+2]=v.elements[2],y[S+3]=0,y[S+4]=v.elements[3],y[S+5]=v.elements[4],y[S+6]=v.elements[5],y[S+7]=0,y[S+8]=v.elements[6],y[S+9]=v.elements[7],y[S+10]=v.elements[8],y[S+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-S),S):v.toArray(y,S)}function f(v,y,S,w){const E=v.value,_=y+"_"+S;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);const M=w[_];let P=!1;for(let b=0;b<E.length;b++)d(E[b],M,b)===!0&&(P=!0);return P}return d(E,w,_)}function d(v,y,S){if(y[S]===void 0)return typeof v=="number"||typeof v=="boolean"?y[S]=v:ArrayBuffer.isView(v)?y[S]=v.slice():y[S]=v.clone(),!0;{const w=y[S];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return y[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){const y=v.uniforms;let S=0;const w=16;for(let _=0,M=y.length;_<M;_++){const P=Array.isArray(y[_])?y[_]:[y[_]];for(let b=0,U=P.length;b<U;b++){const N=P[b],z=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(y[_])||Array.isArray(N.value);let $=S;for(let C=0,D=z.length;C<D;C++){const I=z[C],k=x(I,L),B=S%w,J=B%k.boundary,fe=B+J;S+=J,fe!==0&&w-fe<k.storage&&(S+=w-fe),C===0&&($=S),S+=k.storage}const W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((S-$)/Float32Array.BYTES_PER_ELEMENT),N.__offset=$}}const E=S%w;return E>0&&(S+=w-E),v.__size=S,v.__cache={},this}function x(v,y){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){const y=v.target;y.removeEventListener("dispose",g),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(const v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:p}}const SR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ki=null;function MR(){return ki===null&&(ki=new ry(SR,16,16,Ss,Ln),ki.name="DFG_LUT",ki.minFilter=zn,ki.magFilter=zn,ki.wrapS=mi,ki.wrapT=mi,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}class wR{constructor(e={}){const{canvas:t=J1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Jn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const x=d,g=new Set([rm,im,nm]),p=new Set([Jn,Yi,ja,So,jp,em]),v=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const _=[],M=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let U=!1,N=null,z=null,L=null,$=null;this._outputColorSpace=Kn;let W=0,C=0,D=null,I=-1,k=null;const B=new Dt,J=new Dt;let fe=null;const q=new We(0);let ce=0,ge=t.width,he=t.height,Ae=1,Be=null,ft=null;const Xe=new Dt(0,0,ge,he),Ce=new Dt(0,0,ge,he);let $e=!1;const oe=new nl,_e=new um;let Ee=!1,me=!1;const we=new St,Ke=new X,Oe=new Dt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function it(){return D===null?Ae:1}let H=i;function Mt(A,V){return t.getContext(A,V)}let Ze,mt,Re,vt,Fe,qe,R,T,Z,ue,le,Me,be,ie,se,xe,F,re,ne,Te,ye,O,j;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xp}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",G,!1),t.addEventListener("webglcontextcreationerror",Y,!1),H===null){const V="webgl2";if(H=Mt(V,A),H===null)throw Mt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(A){throw t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",G,!1),t.removeEventListener("webglcontextcreationerror",Y,!1),gt("WebGLRenderer: "+A.message),A}function ae(){Ze=new Ab(H),Ze.init(),ye=new dR(H,Ze),mt=new mb(H,Ze,e,ye),Re=new fR(H,Ze),mt.reversedDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),z=H.createFramebuffer(),L=H.createFramebuffer(),$=H.createFramebuffer(),vt=new Cb(H),Fe=new J2,qe=new hR(H,Ze,Re,Fe,mt,ye,vt),R=new Tb(b),T=new LE(H),O=new db(H,T),Z=new bb(H,T,vt,O),ue=new Lb(H,Z,T,O,vt),re=new Pb(H,mt,qe),se=new gb(Fe),le=new Z2(b,R,Ze,mt,O,se),Me=new xR(b,Fe),be=new j2,ie=new sR(Ze),F=new hb(b,R,Re,ue,m,l),xe=new uR(b,ue,mt),j=new yR(H,vt,mt,Re),ne=new pb(H,Ze,vt),Te=new Rb(H,Ze,vt),vt.programs=le.programs,b.capabilities=mt,b.extensions=Ze,b.properties=Fe,b.renderLists=be,b.shadowMap=xe,b.state=Re,b.info=vt}x!==Jn&&(P=new Ib(x,t.width,t.height,a,r,s));const K=new vR(b,H);this.xr=K,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const A=Ze.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ze.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(A){A!==void 0&&(Ae=A,this.setSize(ge,he,!1))},this.getSize=function(A){return A.set(ge,he)},this.setSize=function(A,V,te=!0){if(K.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=A,he=V,t.width=Math.floor(A*Ae),t.height=Math.floor(V*Ae),te===!0&&(t.style.width=A+"px",t.style.height=V+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(ge*Ae,he*Ae).floor()},this.setDrawingBufferSize=function(A,V,te){ge=A,he=V,Ae=te,t.width=Math.floor(A*te),t.height=Math.floor(V*te),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(x===Jn){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(B)},this.getViewport=function(A){return A.copy(Xe)},this.setViewport=function(A,V,te,Q){A.isVector4?Xe.set(A.x,A.y,A.z,A.w):Xe.set(A,V,te,Q),Re.viewport(B.copy(Xe).multiplyScalar(it()).round())},this.getScissor=function(A){return A.copy(Ce)},this.setScissor=function(A,V,te,Q){A.isVector4?Ce.set(A.x,A.y,A.z,A.w):Ce.set(A,V,te,Q),Re.scissor(J.copy(Ce).multiplyScalar(it()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(A){Re.setScissorTest($e=A)},this.setOpaqueSort=function(A){Be=A},this.setTransparentSort=function(A){ft=A},this.getClearColor=function(A){return A.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,te=!0){let Q=0;if(A){let ee=!1;if(D!==null){const Le=D.texture.format;ee=g.has(Le)}if(ee){const Le=D.texture.type,ze=p.has(Le),Pe=F.getClearColor(),Ue=F.getClearAlpha(),Ve=Pe.r,tt=Pe.g,lt=Pe.b;ze?(v[0]=Ve,v[1]=tt,v[2]=lt,v[3]=Ue,H.clearBufferuiv(H.COLOR,0,v)):(y[0]=Ve,y[1]=tt,y[2]=lt,y[3]=Ue,H.clearBufferiv(H.COLOR,0,y))}else Q|=H.COLOR_BUFFER_BIT}V&&(Q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&H.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",G,!1),t.removeEventListener("webglcontextcreationerror",Y,!1),F.dispose(),be.dispose(),ie.dispose(),qe.dispose(),Fe.dispose(),R.dispose(),ue.dispose(),Z.dispose(),O.dispose(),j.dispose(),le.dispose(),K.dispose(),K.removeEventListener("sessionstart",Fn),K.removeEventListener("sessionend",On),Pt.stop()};function pe(A){A.preventDefault(),$0("WebGLRenderer: Context Lost."),U=!0}function G(){$0("WebGLRenderer: Context Restored."),U=!1;const A=vt.autoReset,V=xe.enabled,te=xe.autoUpdate,Q=xe.needsUpdate,ee=xe.type;ae(),vt.autoReset=A,xe.enabled=V,xe.autoUpdate=te,xe.needsUpdate=Q,xe.type=ee}function Y(A){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ve(A){const V=A.target;V.removeEventListener("dispose",ve),De(V)}function De(A){Ye(A),Fe.remove(A)}function Ye(A){const V=Fe.get(A).programs;V!==void 0&&(V.forEach(function(te){le.releaseProgram(te)}),A.isShaderMaterial&&le.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,te,Q,ee,Le){V===null&&(V=je);const ze=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Pe=zy(A,V,te,Q,ee);Re.setMaterial(Q,ze);let Ue=te.index,Ve=1;if(Q.wireframe===!0){if(Ue=Z.getWireframeAttribute(te),Ue===void 0)return;Ve=2}const tt=te.drawRange,lt=te.attributes.position;let He=tt.start*Ve,ct=(tt.start+tt.count)*Ve;Le!==null&&(He=Math.max(He,Le.start*Ve),ct=Math.min(ct,(Le.start+Le.count)*Ve)),Ue!==null?(He=Math.max(He,0),ct=Math.min(ct,Ue.count)):lt!=null&&(He=Math.max(He,0),ct=Math.min(ct,lt.count));const Vt=ct-He;if(Vt<0||Vt===1/0)return;O.setup(ee,Q,Pe,te,Ue);let Et,wt=ne;if(Ue!==null&&(Et=T.get(Ue),wt=Te,wt.setIndex(Et)),ee.isMesh)Q.wireframe===!0?(Re.setLineWidth(Q.wireframeLinewidth*it()),wt.setMode(H.LINES)):wt.setMode(H.TRIANGLES);else if(ee.isLine){let dn=Q.linewidth;dn===void 0&&(dn=1),Re.setLineWidth(dn*it()),ee.isLineSegments?wt.setMode(H.LINES):ee.isLineLoop?wt.setMode(H.LINE_LOOP):wt.setMode(H.LINE_STRIP)}else ee.isPoints?wt.setMode(H.POINTS):ee.isSprite&&wt.setMode(H.TRIANGLES);if(ee.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))wt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const dn=ee._multiDrawStarts,Ge=ee._multiDrawCounts,En=ee._multiDrawCount,_t=Ue?T.get(Ue).bytesPerElement:1,jr=Fe.get(Q).currentProgram.getUniforms();for(let pn=0;pn<En;pn++)jr.setValue(H,"_gl_DrawID",pn),wt.render(dn[pn]/_t,Ge[pn])}else if(ee.isInstancedMesh)wt.renderInstances(He,Vt,ee.count);else if(te.isInstancedBufferGeometry){const dn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ge=Math.min(te.instanceCount,dn);wt.renderInstances(He,Vt,Ge)}else wt.render(He,Vt)};function at(A,V,te,Q){N!==null&&A.isNodeMaterial&&N.setObject(Q,A),Ee===!0&&se.setState(A,te,!1),A.transparent===!0&&A.side===di&&A.forceSinglePass===!1?(A.side=Wn,A.needsUpdate=!0,Bo(A,V,Q),A.side=ys,A.needsUpdate=!0,Bo(A,V,Q),A.side=di):Bo(A,V,Q)}this.compile=function(A,V,te=null){te===null&&(te=A),N!==null&&N.renderStart(A,V,te),E=ie.get(te),E.init(V),M.push(E),te.traverseVisible(function(ee){ee.isLight&&ee.layers.test(V.layers)&&(E.pushLight(ee),ee.castShadow&&E.pushShadow(ee))}),A!==te&&A.traverseVisible(function(ee){ee.isLight&&ee.layers.test(V.layers)&&(E.pushLight(ee),ee.castShadow&&E.pushShadow(ee))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),me=this.localClippingEnabled,Ee=se.init(this.clippingPlanes,me),Ee===!0&&se.setGlobalState(this.clippingPlanes,V),N!==null&&xe.render(E.state.shadowsArray,te,V);const Q=new Set;return A.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Le=ee.material;if(Le)if(Array.isArray(Le))for(let ze=0;ze<Le.length;ze++){const Pe=Le[ze];at(Pe,te,V,ee),Q.add(Pe)}else at(Le,te,V,ee),Q.add(Le)}),E=M.pop(),N!==null&&N.renderEnd(),Q},this.compileAsync=function(A,V,te=null){const Q=this.compile(A,V,te);return new Promise(ee=>{function Le(){if(Q.forEach(function(ze){const Ue=Fe.get(ze).currentProgram;(Ue===void 0||Ue.isReady())&&Q.delete(ze)}),Q.size===0){ee(A);return}setTimeout(Le,10)}Ze.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let st=null;function en(A){st&&st(A)}function Fn(){Pt.stop()}function On(){Pt.start()}const Pt=new wy;Pt.setAnimationLoop(en),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(A){st=A,K.setAnimationLoop(A),A===null?Pt.stop():Pt.start()},K.addEventListener("sessionstart",Fn),K.addEventListener("sessionend",On),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;N!==null&&N.renderStart(A,V);const te=K.enabled===!0&&K.isPresenting===!0,Q=P!==null&&(D===null||te)&&P.begin(b,D);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(V),V=K.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,V,D),E=ie.get(A,M.length),E.init(V),E.state.textureUnits=qe.getTextureUnits(),M.push(E),we.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?_e.setFromArrayCamera(V):oe.setFromProjectionMatrix(we,Pi,V.reversedDepth),me=this.localClippingEnabled,Ee=se.init(this.clippingPlanes,me),w=be.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){const ze=b.xr.getDepthSensingMesh();ze!==null&&Rt(ze,V,-1/0,b.sortObjects)}Rt(A,V,0,b.sortObjects),w.finish(),N!==null&&N.updateLights(E.state.lightsArray),b.sortObjects===!0&&w.sort(Be,ft),et=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,et&&F.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&se.beginShadows();const ee=E.state.shadowsArray;if(xe.render(ee,A,V),Ee===!0&&se.endShadows(),(Q&&P.hasRenderPass())===!1){const ze=w.opaque,Pe=w.transmissive;if(E.setupLights(),V.isArrayCamera){const Ue=V.cameras;if(Pe.length>0)for(let Ve=0,tt=Ue.length;Ve<tt;Ve++){const lt=Ue[Ve];si(ze,Pe,A,lt)}et&&F.render(A);for(let Ve=0,tt=Ue.length;Ve<tt;Ve++){const lt=Ue[Ve];Bt(w,A,lt,lt.viewport)}}else Pe.length>0&&si(ze,Pe,A,V),et&&F.render(A),Bt(w,A,V)}D!==null&&C===0&&(qe.updateMultisampleRenderTarget(D),qe.updateRenderTargetMipmap(D)),Q&&P.end(b),A.isScene===!0&&A.onAfterRender(b,A,V),O.resetDefaultState(),I=-1,k=null,M.pop(),M.length>0?(E=M[M.length-1],qe.setTextureUnits(E.state.textureUnits),Ee===!0&&se.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,N!==null&&N.renderEnd()};function Rt(A,V,te,Q){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const ze=V.isArrayCamera?_e:oe;if(!A.frustumCulled||A.intersectsFrustum(ze)){Q&&Oe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(we);const Pe=ue.update(A),Ue=A.material;Ue.visible&&w.push(A,Pe,Ue,te,Oe.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){const ze=V.isArrayCamera?_e:oe;if(!A.frustumCulled||A.intersectsFrustum(ze)){const Pe=ue.update(A),Ue=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Oe.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Oe.copy(Pe.boundingSphere.center)),Oe.applyMatrix4(A.matrixWorld).applyMatrix4(we)),Array.isArray(Ue)){const Ve=Pe.groups;for(let tt=0,lt=Ve.length;tt<lt;tt++){const He=Ve[tt],ct=Ue[He.materialIndex];ct&&ct.visible&&w.push(A,Pe,ct,te,Oe.z,He,V)}}else Ue.visible&&w.push(A,Pe,Ue,te,Oe.z,null,V)}}}const Le=A.children;for(let ze=0,Pe=Le.length;ze<Pe;ze++)Rt(Le[ze],V,te,Q)}function Bt(A,V,te,Q){const{opaque:ee,transmissive:Le,transparent:ze}=A;E.setupLightsView(te),Ee===!0&&se.setGlobalState(b.clippingPlanes,te),Q&&Re.viewport(B.copy(Q)),ee.length>0&&xi(ee,V,te),Le.length>0&&xi(Le,V,te),ze.length>0&&xi(ze,V,te),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function si(A,V,te,Q){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Q.id]===void 0){const He=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Q.id]=new Nn(1,1,{generateMipmaps:!0,type:He?Ln:Jn,minFilter:Dr,samples:Math.max(4,mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const Le=E.state.transmissionRenderTarget[Q.id],ze=Q.viewport||B;Le.setSize(ze.z*b.transmissionResolutionScale,ze.w*b.transmissionResolutionScale);const Pe=b.getRenderTarget(),Ue=b.getActiveCubeFace(),Ve=b.getActiveMipmapLevel();b.setRenderTarget(Le),b.getClearColor(q),ce=b.getClearAlpha(),ce<1&&b.setClearColor(16777215,.5),b.clear(),et&&F.render(te);const tt=b.toneMapping;b.toneMapping=ur;const lt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),E.setupLightsView(Q),Ee===!0&&se.setGlobalState(b.clippingPlanes,Q),xi(A,te,Q),qe.updateMultisampleRenderTarget(Le),qe.updateRenderTargetMipmap(Le),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let ct=0,Vt=V.length;ct<Vt;ct++){const Et=V[ct],{object:wt,geometry:dn,material:Ge,group:En}=Et;if(Ge.side===di&&wt.layers.test(Q.layers)){const _t=Ge.side;Ge.side=Wn,Ge.needsUpdate=!0,Tm(wt,te,Q,dn,Ge,En),Ge.side=_t,Ge.needsUpdate=!0,He=!0}}He===!0&&(qe.updateMultisampleRenderTarget(Le),qe.updateRenderTargetMipmap(Le))}b.setRenderTarget(Pe,Ue,Ve),b.setClearColor(q,ce),lt!==void 0&&(Q.viewport=lt),b.toneMapping=tt}function xi(A,V,te){const Q=V.isScene===!0?V.overrideMaterial:null;for(let ee=0,Le=A.length;ee<Le;ee++){const ze=A[ee],{object:Pe,geometry:Ue,group:Ve}=ze;let tt=ze.material;tt.allowOverride===!0&&Q!==null&&(tt=Q),Pe.layers.test(te.layers)&&Tm(Pe,V,te,Ue,tt,Ve)}}function Tm(A,V,te,Q,ee,Le){N!==null&&ee.isNodeMaterial&&N.setObject(A,ee),A.onBeforeRender(b,V,te,Q,ee,Le),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(b,V,te,Q,A,Le),ee.transparent===!0&&ee.side===di&&ee.forceSinglePass===!1?(ee.side=Wn,ee.needsUpdate=!0,b.renderBufferDirect(te,V,Q,ee,A,Le),ee.side=ys,ee.needsUpdate=!0,b.renderBufferDirect(te,V,Q,ee,A,Le),ee.side=di):b.renderBufferDirect(te,V,Q,ee,A,Le),A.onAfterRender(b,V,te,Q,ee,Le)}function Am(A){let V=0;for(const te of A)te.texture!==null&&V++;return V}function Bo(A,V,te){V.isScene!==!0&&(V=je);const Q=Fe.get(A),ee=E.state.lights,Le=E.state.shadowsArray,ze=ee.state.version,Pe=le.getParameters(A,ee.state,Le,V,te,E.state.lightProbeGridArray),Ue=le.getProgramCacheKey(Pe);let Ve=Q.programs;Q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,Q.fog=V.fog;const tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Q.envMap=R.get(A.envMap||Q.environment,tt),Q.envMapRotation=Q.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Ve===void 0&&(A.addEventListener("dispose",ve),Ve=new Map,Q.programs=Ve,Q.programVariants=new Map);let lt=Ve.get(Ue);if(lt!==void 0){if(Q.currentProgram===lt&&Q.lightsStateVersion===ze)return Rm(A,Pe),lt}else Pe.uniforms=le.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,te,Pe),A.onBeforeCompile(Pe,b),lt=le.acquireProgram(Pe,Ue),Ve.set(Ue,lt),Q.uniforms=Pe.uniforms;const He=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(He.clippingPlanes=se.uniform),Rm(A,Pe),Q.needsLights=Gy(A),Q.lightsStateVersion=ze,Q.needsLights&&(He.ambientLightColor.value=ee.state.ambient,He.lightProbe.value=ee.state.probe,He.sunLights.value=ee.state.sun,He.sunLightShadows.value=ee.state.sunShadow,He.directionalLights.value=ee.state.directional,He.directionalLightShadows.value=ee.state.directionalShadow,He.spotLights.value=ee.state.spot,He.spotLightShadows.value=ee.state.spotShadow,He.rectAreaLights.value=ee.state.rectArea,He.ltc_1.value=ee.state.rectAreaLTC1,He.ltc_2.value=ee.state.rectAreaLTC2,He.pointLights.value=ee.state.point,He.pointLightShadows.value=ee.state.pointShadow,He.hemisphereLights.value=ee.state.hemi,He.sunShadowMatrix.value=ee.state.sunShadowMatrix,He.sunShadowCascade.value=ee.state.sunShadowCascade,He.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,He.spotLightMatrix.value=ee.state.spotLightMatrix,He.spotLightMap.value=ee.state.spotLightMap,He.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.numLightProbeGrids=Am(E.state.lightProbeGridArray),Q.currentProgram=lt,Q.uniformsList=null,lt}function By(A,V,te,Q,ee){const Le=Fe.get(A),ze=Le.currentProgram.id+","+Q+","+ee;let Pe=Le.programVariants.get(ze);return Pe===void 0?(Pe=Bo(A,V,te),Le.programVariants.set(ze,Pe)):(Le.currentProgram=Pe,Le.uniformsList=null,Le.outputColorSpace=Q,Le.toneMapping=ee),Pe}function bm(A){if(A.uniformsList===null){const V=A.currentProgram.getUniforms();A.uniformsList=Uc.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Rm(A,V){const te=Fe.get(A);te.outputColorSpace=V.outputColorSpace,te.batching=V.batching,te.batchingColor=V.batchingColor,te.instancing=V.instancing,te.instancingColor=V.instancingColor,te.instancingMorph=V.instancingMorph,te.skinning=V.skinning,te.morphTargets=V.morphTargets,te.morphNormals=V.morphNormals,te.morphColors=V.morphColors,te.morphTargetsCount=V.morphTargetsCount,te.numClippingPlanes=V.numClippingPlanes,te.numIntersection=V.numClipIntersection,te.vertexAlphas=V.vertexAlphas,te.vertexTangents=V.vertexTangents,te.toneMapping=V.toneMapping}function zy(A,V,te,Q,ee){V.isScene!==!0&&(V=je),qe.resetTextureUnits();const Le=V.fog,ze=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?V.environment:null,Pe=D===null?b.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ut.workingColorSpace,Ue=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ve=R.get(Q.envMap||ze,Ue),tt=Q.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,lt=!!te.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),He=!!te.morphAttributes.position,ct=!!te.morphAttributes.normal,Vt=!!te.morphAttributes.color;let Et=ur;Q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Et=b.toneMapping);const wt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,dn=wt!==void 0?wt.length:0,Ge=Fe.get(Q),En=E.state.lights;if(Ee===!0&&(me===!0||A!==k)){const Lt=A===k&&Q.id===I;se.setState(Q,A,Lt)}let _t=!1,jr=!1;Q.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==En.state.version||ee.isBatchedMesh&&Ge.batching===!1||!ee.isBatchedMesh&&Ge.batching===!0||ee.isBatchedMesh&&Ge.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ge.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ge.instancing===!1||!ee.isInstancedMesh&&Ge.instancing===!0||ee.isSkinnedMesh&&Ge.skinning===!1||!ee.isSkinnedMesh&&Ge.skinning===!0||ee.isInstancedMesh&&Ge.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ge.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ge.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ge.instancingMorph===!1&&ee.morphTexture!==null||Ge.envMap!==Ve||Q.fog===!0&&Ge.fog!==Le||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==se.numPlanes||Ge.numIntersection!==se.numIntersection)||Ge.vertexAlphas!==tt||Ge.vertexTangents!==lt||Ge.morphTargets!==He||Ge.morphNormals!==ct||Ge.morphColors!==Vt||Ge.morphTargetsCount!==dn||Ge.numLightProbeGrids!==Am(E.state.lightProbeGridArray)?_t=!0:(Ge.outputColorSpace!==Pe||Ge.toneMapping!==Et)&&(jr=!0):(_t=!0,Ge.__version=Q.version);let pn=Ge.currentProgram;(_t===!0||jr===!0)&&(pn=jr===!0?By(Q,V,ee,Pe,Et):Bo(Q,V,ee),N&&Q.isNodeMaterial&&N.onUpdateProgram(Q,pn,Ge));let ml=!1,_r=!1,es=!1;const dt=pn.getUniforms(),on=Ge.uniforms;if(Re.useProgram(pn.program)&&(ml=!0,_r=!0,es=!0),Q.id!==I&&(I=Q.id,_r=!0),ml||k!==A){Re.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),dt.setValue(H,"projectionMatrix",A.projectionMatrix),dt.setValue(H,"viewMatrix",A.matrixWorldInverse);const tn=dt.map.cameraPosition;tn!==void 0&&tn.setValue(H,Ke.setFromMatrixPosition(A.matrixWorld)),mt.logarithmicDepthBuffer&&dt.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&dt.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),k!==A&&(k=A,_r=!0,es=!0)}if(Ge.needsLights&&(En.state.sunShadowMap.length>0&&dt.setValue(H,"sunShadowMap",En.state.sunShadowMap,qe),En.state.directionalShadowMap.length>0&&dt.setValue(H,"directionalShadowMap",En.state.directionalShadowMap,qe),En.state.spotShadowMap.length>0&&dt.setValue(H,"spotShadowMap",En.state.spotShadowMap,qe),En.state.pointShadowMap.length>0&&dt.setValue(H,"pointShadowMap",En.state.pointShadowMap,qe)),ee.isSkinnedMesh){dt.setOptional(H,ee,"bindMatrix"),dt.setOptional(H,ee,"bindMatrixInverse");const Lt=ee.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),dt.setValue(H,"boneTexture",Lt.boneTexture,qe))}ee.isBatchedMesh&&(dt.setOptional(H,ee,"batchingTexture"),dt.setValue(H,"batchingTexture",ee._matricesTexture,qe),dt.setOptional(H,ee,"batchingIdTexture"),dt.setValue(H,"batchingIdTexture",ee._indirectTexture,qe),dt.setOptional(H,ee,"batchingColorTexture"),ee._colorsTexture!==null&&dt.setValue(H,"batchingColorTexture",ee._colorsTexture,qe));const yi=te.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&re.update(ee,te,pn),(_r||Ge.receiveShadow!==ee.receiveShadow)&&(Ge.receiveShadow=ee.receiveShadow,dt.setValue(H,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&V.environment!==null&&(on.envMapIntensity.value=V.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=MR()),_r){if(dt.setValue(H,"toneMappingExposure",b.toneMappingExposure),Ge.needsLights&&Hy(on,es),Le&&Q.fog===!0&&Me.refreshFogUniforms(on,Le),Me.refreshMaterialUniforms(on,Q,Ae,he,E.state.transmissionRenderTarget[A.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){const Lt=S;let tn=0;for(const Zi of E.state.lightProbeGridArray)Zi.texture!==null&&(Lt.textures[tn]=Zi.texture,Lt.min[tn]=Zi.boundingBox.min,Lt.max[tn]=Zi.boundingBox.max,Lt.resolution[tn]=Zi.resolution,tn++);for(const Zi in Lt)Lt[Zi].length=tn;on.probesSH.value=Lt.textures,on.probesMin.value=Lt.min,on.probesMax.value=Lt.max,on.probesResolution.value=Lt.resolution}Uc.upload(H,bm(Ge),on,qe)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Uc.upload(H,bm(Ge),on,qe),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&dt.setValue(H,"center",ee.center),dt.setValue(H,"modelViewMatrix",ee.modelViewMatrix),dt.setValue(H,"normalMatrix",ee.normalMatrix),dt.setValue(H,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){const Lt=Q.uniformsGroups;for(let tn=0,Zi=Lt.length;tn<Zi;tn++){const Pm=Lt[tn];j.update(Pm,pn),j.bind(Pm,pn)}}return pn}function Hy(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Gy(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,V,te){const Q=Fe.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Fe.get(A.texture).__webglTexture=V,Fe.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:te,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){const te=Fe.get(A);te.__webglFramebuffer=V,te.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,te=0){D=A,W=V,C=te;let Q=null,ee=!1,Le=!1;if(A){const Pe=Fe.get(A);if(Pe.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(H.FRAMEBUFFER,Pe.__webglFramebuffer),B.copy(A.viewport),J.copy(A.scissor),fe=A.scissorTest,Re.viewport(B),Re.scissor(J),Re.setScissorTest(fe),I=-1;return}else if(Pe.__webglFramebuffer===void 0)qe.setupRenderTarget(A);else if(Pe.__hasExternalTextures)qe.rebindTextures(A,Fe.get(A.texture).__webglTexture,Fe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const tt=A.depthTexture;if(Pe.__boundDepthTexture!==tt){if(tt!==null&&Fe.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(A)}}const Ue=A.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Le=!0);const Ve=Fe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[V])?Q=Ve[V][te]:Q=Ve[V],ee=!0):A.samples>0&&qe.useMultisampledRTT(A)===!1?Q=Fe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?Q=Ve[te]:Q=Ve,B.copy(A.viewport),J.copy(A.scissor),fe=A.scissorTest}else B.copy(Xe).multiplyScalar(Ae).floor(),J.copy(Ce).multiplyScalar(Ae).floor(),fe=$e;if(te!==0&&(Q=z),Re.bindFramebuffer(H.FRAMEBUFFER,Q)&&Re.drawBuffers(A,Q),Re.viewport(B),Re.scissor(J),Re.setScissorTest(fe),ee){const Pe=Fe.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,Pe.__webglTexture,te)}else if(Le){const Pe=V;for(let Ue=0;Ue<A.textures.length;Ue++){const Ve=Fe.get(A.textures[Ue]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ue,Ve.__webglTexture,te,Pe)}}else if(A!==null&&te!==0){const Pe=Fe.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Pe.__webglTexture,te)}I=-1};function Cm(A){const V=Fe.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=mt.textureFormatReadable(A.format),V.__typeReadable=mt.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,te,Q,ee,Le,ze,Pe=0){if(!(A&&A.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ze!==void 0&&(Ue=Ue[ze],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Re.bindFramebuffer(H.FRAMEBUFFER,Ue);try{const Ve=A.textures[Pe],tt=Ve.format,lt=Ve.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Pe);const He=Cm(Ve);if(He.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-Q&&te>=0&&te<=A.height-ee&&H.readPixels(V,te,Q,ee,ye.convert(tt),ye.convert(lt),Le)}finally{const Ve=D!==null?Fe.get(D).__webglFramebuffer:null;Re.bindFramebuffer(H.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,V,te,Q,ee,Le,ze,Pe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ze!==void 0&&(Ue=Ue[ze],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(V>=0&&V<=A.width-Q&&te>=0&&te<=A.height-ee){Re.bindFramebuffer(H.FRAMEBUFFER,Ue);const Ve=A.textures[Pe],tt=Ve.format,lt=Ve.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Pe);const He=Cm(Ve);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ct),H.bufferData(H.PIXEL_PACK_BUFFER,Le.byteLength,H.STREAM_READ),H.readPixels(V,te,Q,ee,ye.convert(tt),ye.convert(lt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const Vt=D!==null?Fe.get(D).__webglFramebuffer:null;Re.bindFramebuffer(H.FRAMEBUFFER,Vt);const Et=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Q1(H,Et,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ct),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Le),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ct),H.deleteSync(Et),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,te=0){const Q=Math.pow(2,-te),ee=Math.floor(A.image.width*Q),Le=Math.floor(A.image.height*Q),ze=V!==null?V.x:0,Pe=V!==null?V.y:0;qe.setTexture2D(A,0),H.copyTexSubImage2D(H.TEXTURE_2D,te,0,0,ze,Pe,ee,Le),Re.unbindTexture()},this.copyTextureToTexture=function(A,V,te=null,Q=null,ee=0,Le=0){let ze,Pe,Ue,Ve,tt,lt,He,ct,Vt;const Et=A.isCompressedTexture?A.mipmaps[Le]:A.image;if(te!==null)ze=te.max.x-te.min.x,Pe=te.max.y-te.min.y,Ue=te.isBox3?te.max.z-te.min.z:1,Ve=te.min.x,tt=te.min.y,lt=te.isBox3?te.min.z:0;else{const dt=Math.pow(2,-ee);ze=Math.floor(Et.width*dt),Pe=Math.floor(Et.height*dt),A.isDataArrayTexture?Ue=Et.depth:A.isData3DTexture?Ue=Math.floor(Et.depth*dt):Ue=1,Ve=0,tt=0,lt=0}Q!==null?(He=Q.x,ct=Q.y,Vt=Q.z):(He=0,ct=0,Vt=0);const wt=ye.convert(V.format),dn=ye.convert(V.type);let Ge;V.isData3DTexture?(qe.setTexture3D(V,0),Ge=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(qe.setTexture2DArray(V,0),Ge=H.TEXTURE_2D_ARRAY):(qe.setTexture2D(V,0),Ge=H.TEXTURE_2D),Re.activeTexture(H.TEXTURE0),Re.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),Re.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Re.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);const En=Re.getParameter(H.UNPACK_ROW_LENGTH),_t=Re.getParameter(H.UNPACK_IMAGE_HEIGHT),jr=Re.getParameter(H.UNPACK_SKIP_PIXELS),pn=Re.getParameter(H.UNPACK_SKIP_ROWS),ml=Re.getParameter(H.UNPACK_SKIP_IMAGES);Re.pixelStorei(H.UNPACK_ROW_LENGTH,Et.width),Re.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Et.height),Re.pixelStorei(H.UNPACK_SKIP_PIXELS,Ve),Re.pixelStorei(H.UNPACK_SKIP_ROWS,tt),Re.pixelStorei(H.UNPACK_SKIP_IMAGES,lt);const _r=A.isDataArrayTexture||A.isData3DTexture,es=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){const dt=Fe.get(A),on=Fe.get(V),yi=Fe.get(dt.__renderTarget),Lt=Fe.get(on.__renderTarget);Re.bindFramebuffer(H.READ_FRAMEBUFFER,yi.__webglFramebuffer),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let tn=0;tn<Ue;tn++)_r&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Fe.get(A).__webglTexture,ee,lt+tn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Fe.get(V).__webglTexture,Le,Vt+tn)),H.blitFramebuffer(Ve,tt,Ve+ze,tt+Pe,He,ct,He+ze,ct+Pe,H.DEPTH_BUFFER_BIT,H.NEAREST);Re.bindFramebuffer(H.READ_FRAMEBUFFER,null),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ee!==0||A.isRenderTargetTexture||Fe.has(A)){const dt=Fe.get(A),on=Fe.get(V);Re.bindFramebuffer(H.READ_FRAMEBUFFER,L),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,$);for(let yi=0;yi<Ue;yi++)_r?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,dt.__webglTexture,ee,lt+yi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,dt.__webglTexture,ee),es?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,on.__webglTexture,Le,Vt+yi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,on.__webglTexture,Le),ee!==0?H.blitFramebuffer(Ve,tt,Ve+ze,tt+Pe,He,ct,He+ze,ct+Pe,H.COLOR_BUFFER_BIT,H.NEAREST):es?H.copyTexSubImage3D(Ge,Le,He,ct,Vt+yi,Ve,tt,ze,Pe):H.copyTexSubImage2D(Ge,Le,He,ct,Ve,tt,ze,Pe);Re.bindFramebuffer(H.READ_FRAMEBUFFER,null),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else es?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(Ge,Le,He,ct,Vt,ze,Pe,Ue,wt,dn,Et.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Ge,Le,He,ct,Vt,ze,Pe,Ue,wt,Et.data):H.texSubImage3D(Ge,Le,He,ct,Vt,ze,Pe,Ue,wt,dn,Et):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Le,He,ct,ze,Pe,wt,dn,Et.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Le,He,ct,Et.width,Et.height,wt,Et.data):H.texSubImage2D(H.TEXTURE_2D,Le,He,ct,ze,Pe,wt,dn,Et);Re.pixelStorei(H.UNPACK_ROW_LENGTH,En),Re.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_t),Re.pixelStorei(H.UNPACK_SKIP_PIXELS,jr),Re.pixelStorei(H.UNPACK_SKIP_ROWS,pn),Re.pixelStorei(H.UNPACK_SKIP_IMAGES,ml),Le===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(Ge),Re.unbindTexture()},this.initRenderTarget=function(A){Fe.get(A).__webglFramebuffer===void 0&&qe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?qe.setTextureCube(A,0):A.isData3DTexture?qe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?qe.setTexture2DArray(A,0):qe.setTexture2D(A,0),Re.unbindTexture()},this.resetState=function(){W=0,C=0,D=null,Re.reset(),O.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}const Fc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Fo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ER=new mm(-1,1,1,-1,0,1);class TR extends jt{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}}const AR=new TR;class vm{constructor(e){this._mesh=new Gt(AR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ER)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class bR extends Fo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof jn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ol.clone(e.uniforms),this.material=new jn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new vm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Zg extends Fo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class RR extends Fo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class CR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new de);this._width=i.width,this._height=i.height,t=new Nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ln}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bR(Fc),this.copyPass.material.blending=ps,this.timer=new RE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Zg!==void 0&&(o instanceof Zg?i=!0:o instanceof RR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const oc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class PR extends Fo{constructor(){super(),this.isOutputPass=!0,this.uniforms=ol.clone(oc.uniforms),this.material=new xy({name:oc.name,uniforms:this.uniforms,vertexShader:oc.vertexShader,fragmentShader:oc.fragmentShader}),this._fsQuad=new vm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===xt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Yp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===$p?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===qp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Uu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Zp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Jp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Kp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class LR extends Fo{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new We}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const NR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new We(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class bo extends Fo{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new We(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Nn(s,o,{type:Ln,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new Nn(s,o,{type:Ln,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new Nn(s,o,{type:Ln,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=NR;this.highPassUniforms=ol.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new jn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new de(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ol.clone(Fc.uniforms),this.blendMaterial=new jn({uniforms:this.copyUniforms,vertexShader:Fc.vertexShader,fragmentShader:Fc.fragmentShader,premultipliedAlpha:!0,blending:xo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new We,this._oldClearAlpha=1,this._basic=new Io,this._fsQuad=new vm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new de(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=bo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=bo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new jn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new jn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}bo.BlurDirectionX=new de(1,0);bo.BlurDirectionY=new de(0,1);const $d=[0,2,4,7,9,12,14,16,19,21,24],nr=n=>220*Math.pow(2,$d[Math.min($d.length-1,Math.max(0,n))]/12),ac=[[0,7,12,16],[-3,4,9,16],[-7,5,9,14],[-5,2,7,14]],Jg=[[5,-1,7,-1,8,-1,-1,7,4,-1,7,-1,5,-1,-1,-1,6,-1,4,-1,9,-1,8,-1,6,-1,-1,3,6,-1,-1,-1],[-1,-1,8,7,5,-1,-1,-1,-1,-1,9,8,7,-1,-1,-1,-1,4,6,-1,9,-1,-1,8,6,-1,-1,-1,3,-1,6,-1],[10,-1,8,-1,7,-1,5,-1,9,-1,7,-1,4,-1,-1,-1,-1,-1,9,-1,6,-1,4,-1,3,-1,6,-1,8,-1,-1,-1],[-1,-1,-1,-1,5,-1,-1,-1,4,-1,-1,-1,-1,-1,7,-1,6,-1,-1,-1,-1,-1,4,-1,3,-1,-1,-1,-1,-1,-1,-1]],IR=32,Qg=.5;function DR(n){const{ctx:e,out:t}=n.audio,r=e.createBuffer(2,Math.floor(e.sampleRate*2.6),e.sampleRate);for(let C=0;C<2;C+=1){const D=r.getChannelData(C);let I=0;for(let k=0;k<D.length;k+=1){const B=1-k/D.length;I+=(Math.random()*2-1-I)*(.2+B*.7),D[k]=I*Math.pow(B,3)}}const s=e.createConvolver();s.buffer=r;const o=e.createGain();o.gain.value=.34;const a=e.createDynamicsCompressor();a.threshold.value=-12,a.ratio.value=5,a.attack.value=.004,a.release.value=.2,a.connect(t),s.connect(o).connect(a);const l=e.createGain();l.gain.value=.9,l.connect(a),l.connect(s);const c=e.createBuffer(1,e.sampleRate*2,e.sampleRate),u=c.getChannelData(0);for(let C=0;C<u.length;C+=1)u[C]=Math.random()*2-1;const h=(C,D,I,k,B)=>{const J=e.createBufferSource();J.buffer=c,J.loop=!0,J.playbackRate.value=B;const fe=e.createBiquadFilter();fe.type=C,fe.frequency.value=D,fe.Q.value=I;const q=e.createGain();return q.gain.value=k,J.connect(fe).connect(q).connect(l),J.start(),{filter:fe,gain:q}},f=(C,D,I)=>{const k=e.createOscillator();k.frequency.value=D;const B=e.createGain();B.gain.value=I,k.connect(B).connect(C),k.start()},d=h("lowpass",360,.4,.075,1);f(d.filter.frequency,.07,110);const m=h("bandpass",900,2.2,.012,.8);f(m.gain.gain,.19,.009);const x=h("bandpass",520,.9,0,1.1),g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=700;const p=e.createGain();p.gain.value=.034,g.connect(p).connect(l);const v=ac[0].map((C,D)=>{const I=[-1,1].map(B=>{const J=e.createOscillator();return J.type=D===0?"triangle":"sawtooth",J.frequency.value=110*Math.pow(2,C/12),J.detune.value=B*(4+D),J}),k=e.createGain();k.gain.value=D===0?.6:.28,f(k.gain,.05+D*.017,.14);for(const B of I)B.connect(k),B.start();return k.connect(g),I}),y=e.createOscillator();y.type="triangle",y.frequency.value=74;const S=e.createGain();S.gain.value=.5;const w=e.createOscillator();w.type="square",w.frequency.value=8;const E=e.createGain();E.gain.value=.5,w.connect(E).connect(S.gain);const _=e.createGain();_.gain.value=0,y.connect(S).connect(_).connect(l),y.start(),w.start();const M=(C,D,I,k,B,J,fe=.008)=>{const q=e.currentTime+k,ce=e.createOscillator();ce.type=C,ce.frequency.setValueAtTime(D,q),ce.frequency.exponentialRampToValueAtTime(Math.max(20,I),q+B);const ge=e.createGain();ge.gain.setValueAtTime(1e-4,q),ge.gain.exponentialRampToValueAtTime(J,q+fe),ge.gain.exponentialRampToValueAtTime(1e-4,q+B),ce.connect(ge).connect(l),ce.start(q),ce.stop(q+B+.05)},P=(C,D,I,k,B,J)=>{const fe=e.currentTime+I,q=e.createBufferSource();q.buffer=c;const ce=e.createBiquadFilter();ce.type="bandpass",ce.Q.value=J,ce.frequency.setValueAtTime(C,fe),ce.frequency.exponentialRampToValueAtTime(D,fe+k);const ge=e.createGain();ge.gain.setValueAtTime(1e-4,fe),ge.gain.exponentialRampToValueAtTime(B,fe+Math.min(.05,k*.3)),ge.gain.exponentialRampToValueAtTime(1e-4,fe+k),q.connect(ce).connect(ge).connect(l),q.start(fe,Math.random()),q.stop(fe+k+.05)},b=(C,D,I)=>{[1,2.01,2.76,5.4].forEach((k,B)=>M("sine",C*k,C*k*.999,D,2.4/(B+1),I/(B+1)))},U=(C,D,I)=>{const k=nr(C);M("sine",k,k,D,1.5,I,.004),M("sine",k*3.01,k*3,D,.35,I*.3,.003),M("triangle",k*2,k*2,D,.12,I*.18,.003)};let N=0,z=-1,L=0,$=0;const W=()=>{if(z+=1,z>=IR&&(z=0,L+=1),z%2===0){const k=z%4===2;P(k?2300:3e3,k?1700:2400,0,.05,.08,5)}const C=Math.floor(z/8);if(z%8===0){v.forEach((B,J)=>{for(const fe of B)fe.frequency.setTargetAtTime(110*Math.pow(2,ac[C][J]/12),e.currentTime,.35)}),g.frequency.setTargetAtTime(560+$*45,e.currentTime,1.5);const k=55*Math.pow(2,ac[C][0]/12);M("sine",k*2,k*2,0,3,.07,.06)}const I=Jg[(L+Math.floor(L/4))%Jg.length][z];if(L%4!==3&&I>=0&&U(I,0,.042),$>=2&&z%4===2){const k=220*Math.pow(2,ac[C][1+Math.floor(z/4)%3]/12);M("sine",k,k,0,.9,.018+Math.min(6,$)*.0022,.006)}};return{update(C,D,I){N+=C,N>=Qg&&(N%=Qg,W());const k=e.currentTime;x.gain.gain.setTargetAtTime(D*.2,k,.06),x.filter.frequency.setTargetAtTime(380+D*700,k,.1),_.gain.setTargetAtTime(I*.09,k,.1),w.frequency.setTargetAtTime(6+I*6,k,.1)},setHour(C){$=C},pick(){M("triangle",900,700,0,.05,.07),P(2600,1900,0,.03,.05,4)},pour(C,D){for(let I=0;I<4;I+=1)P(1500-I*160,900,I*.055,.045,.16,3);M("sawtooth",92,128,0,.16,.025),P(320,950,.05,.6+D*.15,.2,1.3),M("sine",nr(C)*.99,nr(C),.12,.7,.13),M("triangle",nr(C)*2,nr(C)*2,.12,.3,.03),D>1&&M("sine",nr(Math.max(0,C-2)),nr(Math.max(0,C-2)),.05,.5,.08)},blocked(){M("square",120,70,0,.12,.06),M("triangle",240,180,.02,.1,.06),P(500,200,0,.12,.2,1)},gate(){P(260,700,0,.35,.14,2),P(1900,1500,.02,.05,.12,4),M("sine",659.26,659.26,.05,.5,.08),M("sine",880,880,.16,.7,.08)},drip(){[0,.13,.24].forEach((C,D)=>M("sine",1250-D*190,2100-D*260,.18+C,.09,.12)),P(900,500,.2,.4,.13,2)},bell(C){const D=C>0?659.26:987.77;b(D,0,.1),b(D,.2,.08)},sail(){P(500,1300,0,.9,.18,.8),M("triangle",554.37,560,0,.32,.05,.04),M("triangle",659.26,665,0,.32,.05,.04),P(3200,2800,0,.3,.03,1)},undo(){for(let C=0;C<3;C+=1)P(900+C*200,1300,C*.05,.04,.1,3);P(1e3,350,0,.35,.18,1.3),M("sine",440,294,0,.22,.09)},restart(){P(1300,220,0,.8,.28,1.1),M("sine",440,147,0,.55,.1)},chime(C){[5,7,8].forEach((D,I)=>M("triangle",nr(D),nr(D),I*.11,.9,.09));for(let D=0;D<C;D+=1)b(220,.45+D*.55,.17)},finale(){for(let C=0;C<$d.length;C+=1)U(C,.5+C*.16,.08);[0,4,7,12].forEach(C=>M("triangle",220*Math.pow(2,C/12),220*Math.pow(2,C/12),2.4,3.6,.05,.3))}}}const ta=new X;function ai(n,e,t,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;ta.copy(e),ta[i]=0,ta.normalize();const c=.5*o/(o+a),u=1-ta.angleTo(n)/l;return Math.sign(ta[t])===1?u*c:a/(o+a)+c+c*(1-u)}class co extends Sn{constructor(e=1,t=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new X,c=new X,u=new X(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,x=new X,g=.5/o;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*s,h[p+1]=u.y*Math.sign(l.y)+c.y*s,h[p+2]=u.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[v+0]=ai(x,c,"z","y",s,i),d[v+1]=1-ai(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),d[v+0]=1-ai(x,c,"z","y",s,i),d[v+1]=1-ai(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),d[v+0]=1-ai(x,c,"x","z",s,e),d[v+1]=ai(x,c,"z","x",s,i);break;case 3:x.set(0,-1,0),d[v+0]=1-ai(x,c,"x","z",s,e),d[v+1]=1-ai(x,c,"z","x",s,i);break;case 4:x.set(0,0,1),d[v+0]=1-ai(x,c,"x","y",s,e),d[v+1]=1-ai(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),d[v+0]=ai(x,c,"x","y",s,e),d[v+1]=1-ai(x,c,"y","x",s,t);break}}static fromJSON(e){return new co(e.width,e.height,e.depth,e.segments,e.radius)}}function UR(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new jt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0;const h=[];for(let f=0;f<n.length;++f){const d=n[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(const u in s){const h=jg(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);const m=jg(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function jg(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new Xi(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){const x=u.getComponent(f,m);a.setComponent(f+h,m,x)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function zu(n,e,t){n.computeBoundingBox();const i=new X;n.boundingBox&&n.boundingBox.getSize(i);const r=n.getAttribute("position"),s=n.getAttribute("normal"),o=n.getAttribute("uv");for(let a=0;a<o.count;a+=1){const l=r.getX(a),c=r.getY(a),u=r.getZ(a),h=Math.abs(s.getX(a)),f=Math.abs(s.getY(a)),d=Math.abs(s.getZ(a));let m=l,x=c,g=i.y>i.x;h>f&&h>d?(m=u,g=i.y>i.z):f>d&&(x=u,g=i.z>i.x),o.setXY(a,(g?x:m)*e,(g?m:x)*t)}return n}class uo{constructor(){this.piles=new Map}add(e,t,i=!0,r=0){const s=`${e.uuid} ${i?1:0} ${r}`;let o=this.piles.get(s);o||(o={material:e,shadow:i,order:r,parts:[]},this.piles.set(s,o)),o.parts.push(t.index?t.toNonIndexed():t)}bar(e,t,i,r,s,o,a,l=.31,c=.83,u=!0){const h=i-t,f=s-r,d=a-o,m=Math.min(.03,Math.min(h,f,d)*.3),x=u?new co(h,f,d,1,m):new Sn(h,f,d);x.translate((t+i)/2,(r+s)/2,(o+a)/2),this.add(e,zu(x,l,c))}pane(e,t,i,r,s,o,a,l){const c=new Sn(i-t,s-r,a-o);c.translate((t+i)/2,(r+s)/2,(o+a)/2);const u=c.getAttribute("position"),h=c.getAttribute("uv");for(let f=0;f<h.count;f+=1)h.setXY(f,u.getX(f)*.24,u.getY(f)*.24);this.add(e,c,!1,l)}build(e,t=!0){const i=[];for(const{material:r,shadow:s,order:o,parts:a}of this.piles.values()){const l=UR(a),c=new Gt(l,r);c.castShadow=s&&t,c.receiveShadow=s,c.renderOrder=o,e.add(c),i.push(l)}return this.piles.clear(),i}}function Hu(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function qi(n,e,t,i,r){const s=new Float32Array(n*n),o=Hu(r);let a=.5,l=0,c=e,u=t;for(let h=0;h<i;h+=1){const f=new Float32Array(c*u);for(let d=0;d<f.length;d+=1)f[d]=o();for(let d=0;d<n;d+=1){const m=d/n*u,x=Math.floor(m)%u,g=(x+1)%u,p=m-Math.floor(m),v=p*p*(3-2*p);for(let y=0;y<n;y+=1){const S=y/n*c,w=Math.floor(S)%c,E=(w+1)%c,_=S-Math.floor(S),M=_*_*(3-2*_),P=f[x*c+w],b=f[x*c+E],U=f[g*c+w],N=f[g*c+E];s[d*n+y]+=a*(P+(b-P)*M+(U-P)*v+(P-b-U+N)*M*v)}}l+=a,a*=.5,c*=2,u*=2}for(let h=0;h<s.length;h+=1)s[h]/=l;return s}function Oo(n){return n.getContext("2d")}function pl(n,e,t=!0){const i=new Bw(n);return t&&(i.wrapS=Qa,i.wrapT=Qa),e&&(i.colorSpace=Kn),i.anisotropy=8,i}function Ui(n,e,t,i){const r=n.canvas2d(e,e),s=Oo(r),o=s.createImageData(e,e);for(let a=0;a<e*e;a+=1){const[l,c,u]=i(a,a%e,Math.floor(a/e));o.data[a*4]=l,o.data[a*4+1]=c,o.data[a*4+2]=u,o.data[a*4+3]=255}return s.putImageData(o,0,0),pl(r,t)}const Xr=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t],ko=n=>[n*255,n*255,n*255];function FR(n){const t=qi(256,4,64,2,5),i=qi(256,3,3,4,9);return{map:Ui(n,256,!0,r=>Xr([250,246,238],[150,138,118],Math.min(1,Math.max(0,i[r]*1.7-.6))*.6+(t[r]-.5)*.13)),relief:Ui(n,256,!1,r=>ko(t[r]*.28+i[r]*.72))}}function OR(n){const t=qi(512,2,48,3,21),i=qi(512,2,5,3,33),r=(s,o)=>.5+.5*Math.sin(o/512*Math.PI*2*9+i[s]*16);return{map:Ui(n,512,!0,(s,o,a)=>Xr([136,97,62],[66,44,28],r(s,a)*.55+t[s]*.45)),relief:Ui(n,512,!1,(s,o,a)=>ko(.4+r(s,a)*.2+t[s]*.4))}}function kR(n){const r=qi(512,5,5,5,41),s=qi(512,48,48,2,43),o=Hu(47),a=Array.from({length:6*4},()=>o()),l=(c,u,h)=>{const f=Math.floor(h/512*6),d=(u/512*4+f%2*.5+4)%4,m=d-Math.floor(d),x=h/512*6-f,g=Math.min(m*1.5,(1-m)*1.5,x,1-x)+(r[c]-.5)*.05;return[Math.min(1,Math.max(0,(g-.02)/.06)),f*4+Math.floor(d)]};return{map:Ui(n,512,!0,(c,u,h)=>{const[f,d]=l(c,u,h),m=Xr([104,98,92],[160,148,132],r[c]*.7+a[d]*.3);return Xr([42,38,36],Xr(m,[80,74,68],s[c]*.5),f)}),relief:Ui(n,512,!1,(c,u,h)=>ko(l(c,u,h)[0]*.7+r[c]*.2+s[c]*.1))}}function BR(n){const t=qi(256,5,5,3,61),i=(r,s)=>t[(s+256)%256*256+(r+256)%256];return Ui(n,256,!1,(r,s,o)=>{const a=(i(s-1,o)-i(s+1,o))*7,l=(i(s,o-1)-i(s,o+1))*7,c=Math.hypot(a,l,1);return[(a/c*.5+.5)*255,(l/c*.5+.5)*255,(1/c*.5+.5)*255]})}function zR(n,e){const r=n.canvas2d(256,96*e),s=Oo(r),o=s.createLinearGradient(0,0,256,0);o.addColorStop(0,"#13242a"),o.addColorStop(.5,"#1d343a"),o.addColorStop(1,"#13242a"),s.fillStyle=o,s.fillRect(0,0,256,r.height),s.font="700 38px Georgia, serif",s.textBaseline="middle";for(let a=0;a<=e;a+=1){const l=r.height-a*96;s.fillStyle="rgba(226, 190, 122, 0.78)",s.fillRect(0,l-2,256,4),a!==e&&(s.fillStyle="rgba(226, 190, 122, 0.4)",s.fillRect(0,l-96/2-1,30,2),s.fillRect(226,l-96/2-1,30,2),a>0&&(s.fillStyle="rgba(240, 214, 160, 0.92)",s.fillText(String(a),12,l-24)))}return pl(r,!0,!1)}const HR=["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"];function GR(n){const i=n.canvas2d(1024,1024),r=Oo(i),s=r.createRadialGradient(512,512*1.1,40,512,512,512);s.addColorStop(0,"#fff0c9"),s.addColorStop(.65,"#efcf8e"),s.addColorStop(1,"#a97a3c"),r.fillStyle=s,r.fillRect(0,0,1024,1024),r.strokeStyle="#2a1c10",r.fillStyle="#2a1c10",r.lineWidth=6;for(const o of[.95,.86,.55])r.beginPath(),r.arc(512,512,512*o,0,Math.PI*2),r.stroke();for(let o=0;o<60;o+=1){const a=o/60*Math.PI*2;r.lineWidth=o%5===0?14:5,r.beginPath(),r.moveTo(512+Math.sin(a)*512*.86,512-Math.cos(a)*512*.86),r.lineTo(512+Math.sin(a)*512*.95,512-Math.cos(a)*512*.95),r.stroke()}return r.font="700 104px Georgia, serif",r.textAlign="center",r.textBaseline="middle",HR.forEach((o,a)=>{const l=a/12*Math.PI*2;r.save(),r.translate(512+Math.sin(l)*512*.7,512-Math.cos(l)*512*.7),r.rotate(l),r.fillText(o,0,0),r.restore()}),pl(i,!0,!1)}function VR(n){const t=n.canvas2d(256,256),i=Oo(t),r=i.createImageData(256,256),s=qi(256,4,4,3,71);for(let o=0;o<256*256;o+=1){const a=o%256,l=Math.floor(o/256),c=(a+l)/256%1,u=Math.max(0,1-Math.abs(c-.3)/.09)*.75+Math.max(0,1-Math.abs(c-.46)/.025)*.5;r.data[o*4]=214,r.data[o*4+1]=240,r.data[o*4+2]=238,r.data[o*4+3]=12+s[o]*12+u*26}return i.putImageData(r,0,0),pl(t,!0)}function WR(n){const t=qi(256,3,6,5,83);return Ui(n,256,!0,(i,r,s)=>{const o=1-s/256,a=Xr([255,226,170],[58,92,122],Math.min(1,o*1.25)),l=Math.min(1,Math.max(0,t[i]*3.2-1.45))*(.35+.65*Math.min(1,o*1.6));return Xr(a,Xr([255,214,160],[172,128,112],o),l*.85)})}function XR(n){const i=n.canvas2d(256,400),r=Oo(i);r.clearRect(0,0,256,400);const s=Hu(91);for(let o=-10;o<256;){const a=24+s()*34,l=60+s()*90,c=400-l;r.fillStyle="#0a0806",r.fillRect(o,c,a,l),r.beginPath(),r.moveTo(o-3,c),r.lineTo(o+a/2,c-12-s()*26),r.lineTo(o+a+3,c),r.fill(),r.fillRect(o+a*.7,c-22,6,24),r.fillStyle="#ffffff";for(let u=0;u<5;u+=1)for(let h=0;h<3;h+=1)s()>.62&&r.fillRect(o+6+h*(a/3.4),c+12+u*18,4,7);o+=a-1}return pl(i,!0,!1)}function _m(n){return Ui(n,64,!1,(t,i,r)=>{const s=Math.min(1,Math.hypot(i-31.5,r-31.5)/31);return ko(Math.pow(1-s,1.7))})}function YR(n){const t=qi(128,9,1,3,97),i=Ui(n,128,!0,(r,s,o)=>{const a=Math.pow(Math.sin(s/127*Math.PI),1.6),l=o/127;return ko(a*Math.pow(1-l,1.5)*Math.min(1,l*7)*(.45+t[r]*.7))});return i.wrapS=mi,i.wrapT=mi,i}function $R(n){const t=Ui(n,64,!1,(i,r,s)=>{const o=1-s/63;return ko(o*o*(3-2*o))});return t.wrapT=mi,t}const qR=`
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
`,KR=`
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
`;function $f(n,e,t,i){return n.onBeforeCompile=r=>{r.uniforms.uTime=e.time,r.uniforms.uRock=e.rock,r.uniforms.uLean=e.lean,r.uniforms.uSeed=e.seed,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
${qR}`).replace("#include <begin_vertex>",`
        vec3 transformed = vec3(position);
        float tall = length(modelMatrix[1].xyz);
        float crest = ${t?"step(0.5, position.y)":"1.0"};
        transformed.y += crest * lift(position.x) / tall;
        vUnder = ${t?"(1.0 - position.y) * tall":"0.0"};
        vPool = vec2(position.x + uSeed, position.y * tall + position.z * 0.6);`),i&&(r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
${KR}`).replace("#include <color_fragment>",`
        #include <color_fragment>
        float deep = clamp(vUnder / 3.6, 0.0, 1.0);
        diffuseColor.rgb *= mix(vec3(1.35, 1.2, 1.1), vec3(0.34, 0.5, 0.66), deep);
        diffuseColor.a = mix(diffuseColor.a - 0.14, diffuseColor.a + 0.14, deep);`).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        float net = weave(vPool * vec2(0.34, 0.27)) * 0.75 + weave(vPool * vec2(0.21, 0.4) + 0.37) * 0.45;
        totalEmissiveRadiance *= mix(1.5, 0.45, deep);
        totalEmissiveRadiance += vec3(0.3, 0.86, 0.76) * net * ${t?"0.34 * exp(-vUnder * 0.62)":"0.42"};
        totalEmissiveRadiance += vec3(0.32, 0.8, 0.74) * exp(-vUnder * 9.0) * ${t?"0.55":"0.0"};`))},n.customProgramCacheKey=()=>`tide ${t?1:0} ${i?1:0}`,n}class ZR{constructor(e,t){this.rigs=[],this.time={value:0};for(let i=0;i<e;i+=1){const r={time:this.time,rock:{value:0},lean:{value:0},seed:{value:i*5.3}};this.rigs.push({rock:r.rock,lean:r.lean,body:$f(new In({color:2073517,emissive:740696,emissiveIntensity:.8,transparent:!0,opacity:.7,roughness:.12,normalMap:t,normalScale:new de(.55,.55),depthWrite:!1}),r,!0,!0),skin:$f(new In({color:6475984,emissive:1139564,emissiveIntensity:.6,transparent:!0,opacity:.84,roughness:.06,normalMap:t,depthWrite:!1}),r,!1,!0),brim:$f(new In({color:13237236,emissive:9105638,emissiveIntensity:.75,roughness:.3,normalMap:t}),r,!1,!1)})}}tick(e){this.time.value=e}}const xm=6,JR=8;function QR(n){const e=new cm;e.background=new We(1182985);const t=(s,o,a,l,c,u,h)=>{const f=new Io({color:u,side:di});f.color.multiplyScalar(h);const d=new Gt(new ti(l,c),f);d.position.set(s,o,a),d.lookAt(0,0,0),e.add(d)};t(-7,7,6,4,4,16761208,11),t(8,6,5,3,5,16756322,8),t(0,10,2,12,3,16767392,3.2),t(-5,3,12,2.6,7,16769716,3.4),t(5,3,12,2.6,7,9422040,2.6),t(0,0,13,22,3,5916212,1.6),t(0,-7,4,20,8,5911576,1.3);const i=new al(n.renderer),r=i.fromScene(e,.04).texture;return i.dispose(),r}function jR(n){const e=FR(n),t=OR(n),i=kR(n),r=i.map.clone(),s=i.relief.clone();r.repeat.set(9,9),s.repeat.set(9,9);const o=BR(n);o.repeat.set(1.2,.8);const a=l=>new In(l);return{brass:a({color:14920021,map:e.map,bumpMap:e.relief,bumpScale:.35,metalness:.92,roughness:.36}),iron:a({color:5988452,map:e.map,bumpMap:e.relief,bumpScale:.45,metalness:.75,roughness:.5}),paint:a({color:10236708,map:e.map,bumpMap:e.relief,bumpScale:.4,metalness:.15,roughness:.45}),enamel:a({color:16773330,map:e.map,bumpMap:e.relief,bumpScale:.3,roughness:.4}),wood:a({color:16777215,map:t.map,bumpMap:t.relief,bumpScale:1.2,roughness:.62}),wall:a({color:9075308,map:r,bumpMap:s,bumpScale:2,roughness:.94}),stone:a({color:12167831,map:i.map,bumpMap:i.relief,bumpScale:1.2,roughness:.9}),gauge:a({color:16777215,map:zR(n,xm),roughness:.55,metalness:.1}),glass:a({color:16777215,map:VR(n),emissive:10475732,emissiveIntensity:.12,transparent:!0,roughness:.05,metalness:.1,depthWrite:!1}),pipe:a({color:2073517,emissive:742752,emissiveIntensity:.9,transparent:!0,opacity:.72,roughness:.12,normalMap:o,depthWrite:!1}),water:new ZR(JR,o),drop:a({color:12450546,normalMap:o,emissive:7071968,emissiveIntensity:1.3,roughness:.2}),ghost:a({color:16766346,emissive:16754226,emissiveIntensity:1.1,roughness:.4}),under:a({color:328450,alphaMap:_m(n),transparent:!0,opacity:.8,roughness:1,envMapIntensity:0,depthWrite:!1}),ripples:o}}const Gu=1,eC=[-1];function ev(n){return{water:n.chambers.map(e=>e.water),boats:n.boats??eC,drip:0}}function Ii(n,e,t){return t<0?n.entry:t>=n.chambers.length?n.exit:e.water[t]}const sr=n=>({next:null,block:n,dripped:!1});function Vu(n,e){const{leak:t}=n;if(!t)return!1;const i=t.chamber+t.to;return e[t.chamber]>t.crack&&e[i]<n.chambers[i].rim}function Dy(n,e,t,i){const{leak:r}=n;if(!r)return{next:{water:e,boats:t,drip:0},block:null,dripped:!1};if(i+1<r.every)return{next:{water:e,boats:t,drip:i+1},block:null,dripped:!1};if(!Vu(n,e))return{next:{water:e,boats:t,drip:0},block:null,dripped:!1};const s=r.chamber+r.to;return{next:{water:e.map((a,l)=>l===r.chamber?a-1:l===s?a+1:a),boats:t,drip:0},block:null,dripped:!0}}function Na(n,e,t,i){const r=n.pipes[t];if(r.only!==void 0&&r.only!==i)return sr("oneway");const s=i>0?t:t+1,o=i>0?t+1:t,a=e.water[s]-r.bore,l=e.water[o]+r.bore;if(a<n.chambers[s].floor)return sr("dry");if(l>n.chambers[o].rim)return sr("full");if(e.boats.includes(s)&&a-n.chambers[s].floor<Gu)return sr("aground");const c=e.water.map((u,h)=>h===s?a:h===o?l:u);return Dy(n,c,e.boats,e.drip)}function hi(n,e,t){const i=e.boats[t],r=i+1,s=n.chambers.length;return i>=s?sr("gone"):i<0&&t>0&&e.boats[t-1]<0?sr("behind"):r<s&&e.boats.includes(r)?sr("taken"):Ii(n,e,i)!==Ii(n,e,r)?sr("uneven"):r<s&&e.water[r]-n.chambers[r].floor<Gu?sr("aground"):Dy(n,e.water,e.boats.map((o,a)=>a===t?r:o),e.drip)}function Uy(n,e){return e.boats.every(t=>t>=n.chambers.length)}class tv{constructor(e){this.level=e,this.moves=0,this.past=[],this.state=ev(e)}apply(e){this.past.push({state:this.state,moves:this.moves}),this.state=e,this.moves+=1}get canUndo(){return this.past.length>0}before(e){return e<1?this.state:e>this.past.length?null:this.past[this.past.length-e].state}undo(){const e=this.past.pop();return e?(this.state=e.state,this.moves=e.moves,!0):!1}restart(){return this.moves===0?!1:(this.past.push({state:this.state,moves:this.moves}),this.state=ev(this.level),this.moves=0,!0)}}const cn=.7,ss=2.1,an=.36,na=1.75,qf=1.9,nv=34,Nt=1.5,An=xm*cn,$n=-.95,li=.5,Yt=-1.75,lc=Yt-.05,cc=An+1.05,iv=n=>{const e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};class rv{constructor(e,t){this.level=e,this.materials=t,this.group=new qt,this.waters=[],this.gates=[],this.valves=[],this.drops=[],this.ghosts=[],this.nozzle=null,this.made=[],this.fixed=new uo,this.flow=0,this.count=e.chambers.length;const i=(e.boats??[-1]).filter(r=>r<0).length;this.mooring=na+Math.max(0,i-1)*qf,this.width=this.mooring+na+an+this.count*(ss+an),this.left=-this.width/2,this.box=this.keep(new Sn(1,1,1)),this.canal(-1),e.chambers.forEach((r,s)=>this.chamber(s)),this.canal(this.count);for(let r=0;r<=this.count;r+=1)this.gate(r);e.pipes.forEach((r,s)=>this.valve(s,r)),this.spout=e.leak?this.leak(e.leak):null,this.buildDrops(),this.buildGhosts(),this.made.push(...this.fixed.build(this.group))}centre(e){return e<0?this.left+this.mooring-na/2:e>=this.count?-this.left-na/2:this.left+this.mooring+an+e*(ss+an)+ss/2}wallX(e){return this.left+this.mooring+an/2+e*(ss+an)}berth(e,t){const i=e.boats[t];return i<0?this.centre(i)-qf*e.boats.filter((r,s)=>s<t&&r<0).length:i>=this.count?this.centre(i)+qf*e.boats.filter((r,s)=>s>t&&r>=this.count).length:this.centre(i)}surfaceAt(e){for(let t=0;t<=this.count;t+=1){const i=this.wallX(t);if(e<i-.4)return this.waters[t].level;if(e<i+.4){const r=iv((e-i+.4)/.8);return this.waters[t].level*(1-r)+this.waters[t+1].level*r}}return this.waters[this.count+1].level}snap(e){this.waters.forEach((t,i)=>{t.level=Ii(this.level,e,i-1)*cn,t.rock=0,t.flash=0,t.alarm=0})}pour(e,t){const i=this.valves[e];i.aim+=t*Math.PI*-.75;for(const r of i.arrows)r.way===t&&(r.press=1);for(const r of[this.waters[e+1],this.waters[e+2]])r.rock=1;this.waters[t>0?e+2:e+1].flash=1,this.waters[t>0?e+1:e+2].flash=.35,this.drops.forEach((r,s)=>{r.valve=e,r.way=t,r.age=-s*.045})}knock(e,t){this.valves[e].jolt=1,this.waters[t+1].alarm=1}jolt(e){this.valves[e].jolt=1}bar(e){this.gates[e].alarm=1,this.waters[e].alarm=1,this.waters[e+1].alarm=1}dripped(e){const t=this.waters[e+1];t.flash=1,t.rock=Math.max(t.rock,.7)}stir(e,t){for(let i=0;i<this.waters.length;i+=1)if(!(i<=this.count&&e>this.wallX(i))){this.waters[i].rock=Math.max(this.waters[i].rock,t);return}}ripple(){for(const e of this.waters)e.rock=Math.max(e.rock,.5),e.flash=Math.max(e.flash,.5)}update(e,t,i){const{state:r,valve:s,way:o,preview:a,boats:l,still:c}=i;let u=0;this.materials.water.tick(c?0:t),this.waters.forEach((d,m)=>{const x=Ii(this.level,r,m-1)*cn;u=Math.max(u,Math.abs(x-d.level)),d.level+=(x-d.level)*(1-Math.exp(-e*6)),d.rock*=Math.exp(-e*1.7),d.rig.rock.value=c?0:d.rock,d.rig.lean.value=c||d.still?0:Math.sin(t*7+m)*.045*d.rock;const g=d.level-d.bed>.03;d.body.visible=g,d.skin.visible=g,d.brim.visible=g,d.body.scale.y=Math.max(.001,d.level-d.bed),d.skin.position.y=d.level,d.brim.position.y=d.level-.012,d.flash*=Math.exp(-e*3.4),d.alarm*=Math.exp(-e*2.6);const p=Math.min(1,d.alarm*1.4),{brim:v}=d.rig;v.emissive.setRGB(.25+p*.75,.87-p*.75,.79-p*.72),v.emissiveIntensity=.75+(c?.5:2.2)*Math.max(d.flash,d.alarm),d.brim.scale.y=1+(c?0:1.6)*Math.max(d.flash,d.alarm)}),this.flow=Math.min(1,u/cn),this.gates.forEach((d,m)=>{const x=r.boats.some((v,y)=>v+1===m&&hi(this.level,r,y).next!==null),g=l.some(v=>Math.abs(v-d.x)<1.05),p=x||g?1:0;d.open+=(p-d.open)*(1-Math.exp(-e*7)),d.leaf.rotation.y=d.open*Math.PI*.49,d.arm.rotation.z=d.open*.95,d.lamp.emissive.setRGB(.75-d.open*.7,.03+d.open*.87,.015+d.open*.4),d.alarm*=Math.exp(-e*2.6),d.lamp.emissiveIntensity=.8+d.open*1.2+d.alarm*(c?.8:4)}),this.valves.forEach((d,m)=>{d.turn+=(d.aim-d.turn)*(1-Math.exp(-e*7)),d.jolt=Math.max(0,d.jolt-e*3.2),d.wheel.rotation.z=d.turn+(c?0:Math.sin(d.jolt*22)*d.jolt*.16),d.arrows.forEach(x=>{const g=m===s&&x.way===o;x.press*=Math.exp(-e*6),x.glow+=((g?1:0)-x.glow)*(1-Math.exp(-e*16));const p=g&&a!==null&&a.next===null;x.material.color.set(p?11022879:15250790),x.material.emissive.setRGB(1,p?.12:.4,p?.06:.05),x.material.emissiveIntensity=.12+x.glow*(p?.4:.85+(c?0:Math.sin(t*5)*.18))+x.press*(c?.4:2.4),x.group.scale.setScalar(1+x.glow*.28),x.group.position.z=li+.42+x.glow*.08,x.group.position.x=d.wheel.position.x+x.way*(.68+(c?0:x.press*.14))})});const h=a===null?null:a.next;this.ghosts.forEach((d,m)=>{d.visible=h!==null&&h.water[m]!==r.water[m],h!==null&&(d.position.y=h.water[m]*cn)});const f=Vu(this.level,r.water);this.nozzle&&(this.nozzle.emissiveIntensity=f?.5+r.drip*.45:.05);for(const d of this.drops){if(d.age>1){d.mesh.visible=!1;continue}d.age+=e*1.7,d.mesh.visible=d.age>0&&d.age<1,d.mesh.visible&&this.valves[d.valve].curve.getPoint(iv(d.way>0?d.age:1-d.age),d.mesh.position)}}dispose(){this.group.removeFromParent();for(const e of this.made)e.dispose()}keep(e){return this.made.push(e),e}add(e,t,i,r,s,o=this.group,a=!0){const l=new Gt(e,t);return l.position.set(i,r,s),l.castShadow=a,l.receiveShadow=a,o.add(l),l}fix(e,t,i,r,s,o=0,a=!0,l=0){const c=e.clone();o!==0&&c.rotateZ(o),this.fixed.add(t,c.translate(i,r,s),a,l)}patch(e,t,i,r){this.fix(new ti(i,r).rotateX(-Math.PI/2),this.materials.under,e,Yt+.012,t,0,!1,1)}masonry(e,t,i,r,s,o){const a=new Sn(t-e,r-i,o-s);a.translate((e+t)/2,(i+r)/2,(s+o)/2);const l=a.getAttribute("position"),c=a.getAttribute("uv"),u=a.getAttribute("normal");for(let h=0;h<c.count;h+=1){const f=Math.abs(u.getX(h))>.5,d=Math.abs(u.getY(h))>.5;c.setXY(h,(f?l.getZ(h):l.getX(h))*.32,(d?l.getZ(h):l.getY(h))*.32)}this.fixed.add(this.materials.stone,a)}water(e,t,i,r,s){const o=t-e,a=(e+t)/2,l=Math.ceil(o/.13),c=this.materials.water.rigs[this.waters.length],u=this.keep(new Sn(o,1,Nt-.08,l,1,1).translate(0,.5,0)),h=u.getAttribute("uv");for(let g=0;g<h.count;g+=1)h.setX(g,h.getX(g)*o*.4);const f=this.add(u,c.body,a,i,0,this.group,!1);f.renderOrder=2;const d=this.keep(new ti(o,Nt-.08,l,1).rotateX(-Math.PI/2)),m=this.add(d,c.skin,a,r,0,this.group,!1);m.renderOrder=3;const x=this.add(this.keep(new Sn(o,.035,.03,l,1,1)),c.brim,a,r,Nt/2-.03,this.group,!1);for(const g of[f,m,x])g.frustumCulled=!1;this.waters.push({body:f,skin:m,brim:x,rig:c,still:s,bed:i,level:r,rock:0,flash:0,alarm:0})}canal(e){const{brass:t,glass:i,iron:r}=this.materials,s=e<0,o=s?this.left+this.mooring:-this.left-na,a=s?o-nv:o+nv,l=Math.min(o,a),c=Math.max(o,a),u=(s?this.level.entry:this.level.exit)*cn,h=u-1.15,f=Math.max(Yt+.02,h-.42);this.masonry(l,c,f,h,-Nt/2-.12,Nt/2+.12),this.water(l,c,h,u,!0),this.fixed.pane(i,l,c,h,u,Nt/2,Nt/2+.04,4),this.fixed.bar(t,l,c,u+.28,u+.38,-Nt/2-.1,-Nt/2+.03),this.fixed.bar(t,l,c,f-.06,f+.05,Nt/2+.06,Nt/2+.2);const d=s?-3.4:3.4;for(let m=0;m<10;m+=1){const x=o+d*(m+.42);f>Yt+.3&&(this.patch(x,.05,1.5,2.3),this.fixed.bar(r,x-.16,x+.16,Yt,f,-.5,.5),this.fixed.bar(t,x-.26,x+.26,Yt,Yt+.14,-.6,.6),this.fixed.bar(t,x-.26,x+.26,f-.2,f-.06,-.6,.6)),this.fixed.bar(t,x-.05,x+.05,h,u-.06,Nt/2,Nt/2+.1),this.fixed.bar(t,x-.05,x+.05,h,u+.32,-Nt/2-.1,-Nt/2)}}chamber(e){const{brass:t,glass:i,gauge:r}=this.materials,{floor:s,rim:o,water:a}=this.level.chambers[e],l=this.centre(e)-ss/2,c=l+ss,u=s*cn,h=o*cn,f=-Nt/2,d=Nt/2;s>0&&this.masonry(l-an/2,c+an/2,0,u,f,d);const m=new ti(ss+an,h-u),x=m.getAttribute("uv");for(let g=0;g<x.count;g+=1)x.setY(g,(s+x.getY(g)*(o-s))/xm);this.fix(m,r,this.centre(e),(u+h)/2,f-.02),this.fixed.bar(t,l-an/2,c+an/2,u,h,f-.12,f-.04),this.water(l-an/2,c+an/2,u,a*cn,!1),this.fixed.pane(i,l,c,u,h,d,d+.04,4);for(const g of[d+.03,f-.08])this.fixed.bar(t,l,c,h,h+.13,g-.07,g+.07),this.fixed.bar(t,l,c,u-.05,u+.05,g-.06,g+.08);this.fixed.bar(t,l-an/2,c+an/2,-.24,0,f-.16,d+.18),this.fixed.bar(t,l-an/2,c+an/2,-.32,-.24,f-.22,d+.24)}gate(e){const{brass:t,iron:i,glass:r,paint:s}=this.materials,o=this.wallX(e),a=-Nt/2,l=Nt/2,c=zu(new co(.2,An+.45,.2,2,.04),.31,.83),u=new Cn(.14,18,12);for(const v of[l+.07,a-.1])this.fix(c,t,o,An/2+.1,v),this.fix(u,t,o,An+.42,v);this.patch(o,-.3,1.2,1.9),this.fixed.bar(i,o-.13,o+.13,Yt,-.3,-.62,.02),this.fixed.bar(t,o-.24,o+.24,Yt,Yt+.12,-.75,.15);const h=new qt;h.position.set(o,0,a+.02),this.group.add(h);const f=Nt-.12;this.add(this.box,r,0,An/2,f/2,h,!1).scale.set(.05,An,f);const m=new uo;for(const[v,y,S,w]of[[An/2,.04,An,.08],[An/2,f-.05,An,.1],[.05,f/2,.1,f],[An-.05,f/2,.1,f],[An/2,f/2,.08,f]])m.bar(i,-.045,.045,v-S/2,v+S/2,y-w/2,y+w/2);this.made.push(...m.build(h));const x=this.keep(new In({color:1708560,emissive:16722452,roughness:.25}));this.add(this.keep(new zt(.115,.115,.09,20).rotateX(Math.PI/2)),x,o,An+.14,l+.2),this.fix(new Wr(.125,.026,8,24),t,o,An+.14,l+.24);const g=new qt;g.position.set(o,An+.42,l+.17),this.group.add(g),this.add(this.box,s,.34,0,0,g).scale.set(.5,.13,.035),this.gates.push({leaf:h,arm:g,lamp:x,x:o,open:0,alarm:0})}valve(e,t){const{bore:i}=t,{brass:r,glass:s,paint:o,iron:a}=this.materials,l=this.wallX(e+1),c=this.centre(e)+.48,u=this.centre(e+1)-.48,h=i>1?.19:.12,f=(v,y)=>new X(v,y,li),d=new Gd([f(c,-.2),f(c,-.55),f(c+.1,$n+.1),f(c+.32,$n),f(l,$n),f(u-.32,$n),f(u-.1,$n+.1),f(u,-.55),f(u,-.2)],!1,"catmullrom",.4);this.fix(new La(d,56,h,14),s,0,0,0,0,!1,4),this.fix(new La(d,56,h*.8,12),this.materials.pipe,0,0,0,0,!1,2);const m=new zt(h+.06,h+.06,.13,22);for(const v of[c,u])this.fix(m,r,v,-.38,li);for(const v of[c+.34,u-.34])this.fix(m,r,v,$n,li,Math.PI/2);this.fix(new zt(h+.13,h+.13,.42,24),r,l,$n,li,Math.PI/2),this.patch(l,li,1.7,.9);const x=new qt;x.position.set(l,$n,li+.5),this.group.add(x);const g=new uo;g.add(a,new zt(.05,.05,.5,12).rotateX(Math.PI/2).translate(0,0,-.2)),g.add(o,new Wr(.34,.052,12,40)),g.add(r,new Cn(.1,16,12).translate(0,0,.02));for(let v=0;v<5;v+=1)g.add(o,new co(.34,.06,.05,1,.015).translate(.17,0,0).rotateZ(v/5*Math.PI*2));this.made.push(...g.build(x));const p=[];t.only!==1&&p.push(this.arrow(l,-1,i)),t.only!==-1&&p.push(this.arrow(l,1,i)),t.only!==void 0&&this.oneWay(l,t.only,h),this.valves.push({wheel:x,turn:0,aim:0,jolt:0,arrows:p,curve:d})}arrow(e,t,i){const r=new qt;r.position.set(e+t*.68,$n,li+.42),t<0&&(r.rotation.z=Math.PI),this.group.add(r);const s=this.keep(this.materials.brass.clone());s.color.set(15250790),s.metalness=.5;const o=new Do([new de(-.16,-.24),new de(.2,0),new de(-.16,.24),new de(-.07,0)]),a=this.keep(new To(o,{depth:.06,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:2}));for(let l=0;l<i;l+=1)this.add(a,s,(l-(i-1)/2)*.23,0,0,r);return{group:r,material:s,way:t,glow:0,press:0}}oneWay(e,t,i){const{brass:r,paint:s,enamel:o}=this.materials,a=e-t*.68;this.fix(new co(.34,i*2+.3,i*2+.24,2,.05),r,a,$n,li),this.fix(new zt(.25,.25,.07,30).rotateX(Math.PI/2),s,a,$n,li+.42),this.fix(new Wr(.255,.028,8,32),r,a,$n,li+.45),this.fix(new Sn(.32,.1,.03),o,a,$n,li+.47)}leak(e){const{brass:t,iron:i}=this.materials,r=this.wallX(e.to>0?e.chamber+1:e.chamber),s=e.crack*cn+.07,o=Nt/2+.23,a=(u,h,f=0)=>new X(r+e.to*u,s+h,o+f),l=new Gd([a(-.52,0,-.3),a(-.5,0,-.1),a(-.36,.01),a(0,.02),a(.36,.02),a(.5,-.04),a(.53,-.2)],!1,"catmullrom",.4);this.fix(new La(l,40,.062,12),t,0,0,0),this.fix(new zt(.17,.17,.05,24).rotateX(Math.PI/2),i,r-e.to*.52,s,Nt/2+.06),this.fix(new zt(.095,.075,.1,18),t,r+e.to*.53,s-.2,o);const c=this.keep(new In({color:1858146,emissive:7071968,emissiveIntensity:.1,roughness:.25}));return this.add(this.keep(new Cn(.062,14,10)),c,r+e.to*.53,s-.25,o),this.nozzle=c,{x:r+e.to*.53,y:s-.3,into:e.chamber+e.to}}buildDrops(){const e=this.keep(new Cn(.065,10,8));for(let t=0;t<12;t+=1){const i=this.add(e,this.materials.drop,0,0,0,this.group,!1);i.visible=!1,this.drops.push({mesh:i,valve:0,way:1,age:2})}}buildGhosts(){for(let e=0;e<this.count;e+=1){const t=new qt;for(let i=0;i<6;i+=1)this.add(this.box,this.materials.ghost,(i-2.5)*.31,0,0,t,!1).scale.set(.17,.05,.03);t.position.set(this.centre(e),0,Nt/2+.1),t.visible=!1,this.group.add(t),this.ghosts.push(t)}}}const tC=.09;function nC(n,e){const t=new qt,i=new qt;i.scale.setScalar(1.22),t.add(i);const r=(N,z,L,$,W,C=i)=>{const D=new Gt(N,z);return D.position.set(L,$,W),D.castShadow=!0,D.receiveShadow=!0,C.add(D),D},s=new uo,o=(N,z,L,$,W)=>s.add(z,N.translate(L,$,W)),a=(N,z,L)=>{const $=new Sn(N,z,L,20,4,6),W=$.getAttribute("position");for(let C=0;C<W.count;C+=1){const D=W.getX(C)/(N/2),I=Math.max(0,W.getY(C)/z+.5),k=D>0?1-Math.pow(D,2.6)*.94:1-Math.pow(-D,4)*.35;W.setZ(C,W.getZ(C)*k*(.55+.45*Math.sqrt(I))),W.setX(C,W.getX(C)*(.84+.16*I)),W.setY(C,W.getY(C)+D*D*.09*I+(D>0?Math.pow(D,3)*.05*I:0))}return $.computeVertexNormals(),$},l=N=>new In({color:N,map:n.brass.map,bumpMap:n.brass.bumpMap,bumpScale:.3,roughness:.45}),c=l(e.hull),u=l(e.trim);o(a(1.36,.38,.72),c,0,.03,0),o(a(1.38,.1,.66),l(e.keel),0,-.1,0),o(a(1.4,.07,.78),u,0,.23,0),o(new Sn(.5,.26,.42),c,-.2,.38,0),o(new Sn(.6,.05,.52),u,-.2,.53,0);for(const N of[-.32,-.08])o(new zt(.065,.065,.44,16).rotateX(Math.PI/2),n.brass,N,.4,0);o(new zt(.05,.06,.3,14),n.brass,-.22,.7,0),o(new zt(.018,.022,.86,10),n.brass,.2,.64,0);const h=new In({color:2759176,emissive:16757066,emissiveIntensity:2.4,roughness:.4});r(new Cn(.075,16,12),h,.5,.45,0),o(new zt(.06,.08,.05,12),n.brass,.5,.36,0),o(new fm(.09,.07,12),n.brass,.5,.55,0);const f=new mu(16758118,2.2,3.6,1.8);f.position.set(.5,.5,.35),t.add(f);const d=new ti(.4,.2,10,1),m=d.getAttribute("position");for(let N=0;N<m.count;N+=1)m.setY(N,m.getY(N)*(.5-m.getX(N)/.4));d.translate(.2,0,0);const x=u.clone();x.side=di;const g=r(d,x,.2,.98,0);g.rotation.y=Math.PI;const p=new qt;p.position.set(-.56,.26,0),p.scale.setScalar(1.35),i.add(p);const v=l(e.coat),y=l(14260844);r(new hu(.085,.13,6,14),v,0,.13,0,p),r(new Wr(.062,.026,8,18).rotateX(Math.PI/2),u,0,.245,0,p);const S=new qt;S.position.set(0,.27,0),p.add(S),r(new Cn(.075,18,14),y,0,.055,0,S),r(new Cn(.018,8,6),y,.075,.05,0,S),r(new zt(.084,.076,.06,18),v,-.006,.12,0,S),r(new zt(.055,.055,.014,16).scale(1.3,1,1),l(1447962),.05,.094,0,S);const w=[1,-1].map(N=>{const z=new qt;return z.position.set(0,.2,N*.09),p.add(z),r(new hu(.03,.13,4,10),v,0,-.075,0,z),r(new Cn(.032,10,8),y,0,-.17,0,z),z});o(new zt(.013,.016,.3,8).rotateZ(1.1),n.brass,-.6,.33,.1),s.build(i);let E=0,_=0,M=0,P=0,b=1,U=!0;return{group:t,show(N){U=N,i.visible=N,N||(f.intensity=0)},hop(){M=1},cheer(){E=1},nudge(){P=1},update(N,z,L,$,W){if(!U)return;M=Math.max(0,M-N*1.7),P=Math.max(0,P-N*2.6),b+=(($?1:.35)-b)*(1-Math.exp(-N*9));const C=W?M*.5:M*M*2;h.emissiveIntensity=.6+b*1.8+C,f.intensity=b*2.2+C*2,_+=(L*.035-_)*(1-Math.exp(-N*5));const D=W?0:Math.abs(Math.sin(M*Math.PI*2))*M*.16;i.position.x=W?0:Math.sin(P*Math.PI)*.22,i.rotation.z=W?0:_+Math.sin(z*1.5)*.018-Math.sin(P*Math.PI*2)*.07,i.rotation.x=W?0:Math.sin(z*1.1+1)*.03+Math.sin(M*14)*M*.08,i.position.y=tC+D+(W?0:Math.sin(z*1.9)*.012),E=Math.max(0,E-N*.42);const I=Math.min(1,E*4),k=Math.min(1,M*3),B=W?0:Math.sin(z*13)*.28;if(w[0].rotation.z=.35+Math.max(I,k)*(2.35+B),w[1].rotation.z=.35+I*(2.5-B),S.rotation.y=W?0:Math.sin(z*.6+e.coat)*.35*(1-k)-k*.9,S.rotation.z=-Math.min(1,P*2)*.3,p.position.y=.26+(W?0:Math.abs(Math.sin(z*8))*I*.07+Math.sin(z*2.2)*.004),!W){for(let J=0;J<m.count;J+=1)m.setZ(J,Math.sin(z*6-m.getX(J)*14)*.13*m.getX(J));m.needsUpdate=!0,f.intensity+=b*(Math.sin(z*9)*.12+Math.sin(z*23)*.08)}}}}const sv=.5,iC=.34,rC=.16,sC=.24,oC=.2;class aC{constructor(){this.index=0,this.picks=[{valve:0,way:-1}],this.leaning=0,this.wait=0,this.dragged=0}reset(e){this.picks=[],e.forEach((t,i)=>{t.only!==1&&this.picks.push({valve:i,way:-1}),t.only!==-1&&this.picks.push({valve:i,way:1})}),this.index=0,this.leaning=0,this.dragged=0}get valve(){return this.picks[this.index].valve}get way(){return this.picks[this.index].way}update(e,t,i){let r=0;const s=t.move.x>sv?1:t.move.x<-sv?-1:0;s!==this.leaning?(this.leaning=s,this.wait=iC,r+=s):s!==0&&(this.wait-=e,this.wait<=0&&(this.wait=rC,r+=s)),this.dragged=this.dragged*(i?1:Math.exp(-e*2.5))+t.look.x,Math.abs(this.dragged)>(i?oC:sC)&&(r+=Math.sign(this.dragged),this.dragged=0);const o=this.index;return this.index=Math.min(this.picks.length-1,Math.max(0,this.index+r)),this.index!==o}}const uc=110,Kf=160,Zf=7.5;class lC{constructor(e,t,i){this.kit=e,this.glows=[],this.tint=new We,this.nextGlow=0,this.lit=!0,this.drops=[],this.lamp=new mu(16777215,0,6,1.6),this.dummy=new Zt,this.next=0,this.power=0,this.busy=!0,this.mesh=new hg(new Cn(1,8,6),i.drop,uc),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(W0);for(let s=0;s<uc;s+=1)this.drops.push({x:0,y:0,z:0,vx:0,vy:0,age:1,life:1,size:0});const r=new Io({map:_m(e),transparent:!0,blending:xo,depthWrite:!1,fog:!1});this.haze=new hg(new ti(1,1),r,Kf),this.haze.frustumCulled=!1,this.haze.renderOrder=6,this.haze.instanceMatrix.setUsage(W0);for(let s=0;s<Kf;s+=1)this.glows.push({x:0,y:0,z:0,vx:0,vy:0,fall:0,age:1,life:1,from:0,to:0,r:0,g:0,b:0}),this.haze.setColorAt(s,this.tint.setRGB(0,0,0));t.add(this.mesh,this.haze,this.lamp)}splash(e,t,i,r,s){if(this.kit.reducedMotion)return;const o=this.kit.quality==="low"?Math.ceil(i/2):i;for(let a=0;a<o;a+=1){const l=this.drops[this.next];this.next=(this.next+1)%uc;const c=Math.random()*2-1;l.x=e+c*r,l.y=t,l.z=.2+Math.random()*.55,l.vx=c*.8,l.vy=s*(.55+Math.random()*.6),l.age=-Math.random()*.08,l.life=2*l.vy/Zf,l.size=.022+Math.random()*.034}this.busy=!0}drip(e,t,i){if(this.kit.reducedMotion||t-i<.05)return;const r=this.drops[this.next];this.next=(this.next+1)%uc,r.x=e,r.y=t,r.z=.98,r.vx=0,r.vy=0,r.age=0,r.life=Math.sqrt(2*(t-i)/Zf),r.size=.05,this.busy=!0}glow(e,t,i,r,s,o,a,l,c,u,h,f,d=0){const m=this.glows[this.nextGlow];this.nextGlow=(this.nextGlow+1)%Kf,Object.assign(m,{x:e,y:t,z:i,vx:r,vy:s,fall:o,age:-d,life:a,from:l,to:c,r:u,g:h,b:f}),this.lit=!0}few(e){return this.kit.reducedMotion?0:this.kit.quality==="low"?Math.ceil(e/2):e}steam(e,t,i,r,s=0){for(let o=this.few(r);o>0;o-=1)this.glow(e,t,i,s+(Math.random()-.5)*.3,.5+Math.random()*.5,-.12,1.1+Math.random()*.8,.12,.6+Math.random()*.4,.17,.155,.135,o*.06)}bubbles(e,t,i,r){const s=i-t;if(!(s<.1))for(let o=this.few(r);o>0;o-=1){const a=1.2+Math.random()*1.1,l=.05+Math.random()*.07;this.glow(e+(Math.random()-.5)*.3,t,.62,(Math.random()-.5)*.35,a,0,s/a,l,l*1.4,.3,.6,.56,o*.05)}}sparks(e,t,i,r=0){for(let s=this.few(i);s>0;s-=1){const o=Math.random()*Math.PI*2,a=1.2+Math.random()*2.6;this.glow(e,t,.5,Math.cos(o)*a,Math.sin(o)*a+1.3,2.8,.9+Math.random()*.8,.17,.05,2.4,1.35,.45,r+Math.random()*.08)}}flash(e,t,i,r){this.kit.reducedMotion||(this.lamp.position.set(e,t,1.9),this.lamp.color.set(i),this.power=r)}update(e){this.power*=Math.exp(-e*5),this.lamp.intensity=this.power<.02?0:this.power,this.drift(e),this.busy&&(this.busy=!1,this.drops.forEach((t,i)=>{const r=t.age<t.life;r&&(this.busy=!0,t.age+=e,t.age>0&&(t.vy-=Zf*e,t.x+=t.vx*e,t.y+=t.vy*e)),this.dummy.position.set(t.x,t.y,t.z),this.dummy.scale.setScalar(r&&t.age>0?t.size:0),this.dummy.updateMatrix(),this.mesh.setMatrixAt(i,this.dummy.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0)}drift(e){this.lit&&(this.lit=!1,this.glows.forEach((t,i)=>{let r=0,s=0;if(t.age<t.life&&(this.lit=!0,t.age+=e,t.age>0)){t.vy-=t.fall*e,t.x+=t.vx*e,t.y+=t.vy*e;const o=Math.min(1,t.age/t.life);r=t.from+(t.to-t.from)*o,s=Math.min(1,o*8)*(1-o)}this.dummy.position.set(t.x,t.y,t.z),this.dummy.scale.setScalar(r),this.dummy.updateMatrix(),this.haze.setMatrixAt(i,this.dummy.matrix),this.haze.setColorAt(i,this.tint.setRGB(t.r*s,t.g*s,t.b*s))}),this.haze.instanceMatrix.needsUpdate=!0,this.haze.instanceColor&&(this.haze.instanceColor.needsUpdate=!0))}}const ci=[{name:"First Water",lesson:"Raise the left chamber to 4, level with the canal, and the gate opens.",entry:4,exit:5,chambers:[{floor:0,rim:6,water:2},{floor:0,rim:6,water:4}],pipes:[{bore:1}],par:8},{name:"The High Shelf",lesson:"The wide pipe moves two marks a turn. The boat needs one mark of water under it.",entry:5,exit:5,chambers:[{floor:0,rim:6,water:2},{floor:2,rim:4,water:4},{floor:1,rim:6,water:3}],pipes:[{bore:1},{bore:2}],par:13},{name:"No Way Back",lesson:"The red sign is a one-way gate. Water you take from the last chamber can never go back.",entry:5,exit:5,chambers:[{floor:0,rim:6,water:0},{floor:0,rim:6,water:5},{floor:0,rim:6,water:6}],pipes:[{bore:1},{bore:1,only:-1}],par:14},{name:"Dead Level",lesson:"Two one-way gates, and both run into the shelf. Look at the exit before you turn a valve.",entry:5,exit:3,chambers:[{floor:0,rim:6,water:0},{floor:0,rim:6,water:6},{floor:1,rim:5,water:1},{floor:0,rim:6,water:3}],pipes:[{bore:1},{bore:2,only:1},{bore:1,only:-1}],par:15},{name:"The Slow Leak",lesson:"The last chamber leaks. After every third move, one mark runs left through the spout.",entry:3,exit:4,chambers:[{floor:0,rim:6,water:0},{floor:0,rim:6,water:0},{floor:0,rim:6,water:4}],pipes:[{bore:1},{bore:2}],leak:{chamber:2,to:-1,every:3,crack:1},par:17},{name:"Against the Gate",lesson:"The last pipe only runs left. The leak runs right, from the shelf, and stops at 2.",entry:4,exit:4,chambers:[{floor:0,rim:6,water:2},{floor:0,rim:6,water:0},{floor:1,rim:5,water:1},{floor:0,rim:6,water:3}],pipes:[{bore:1},{bore:2},{bore:1,only:-1}],leak:{chamber:2,to:1,every:3,crack:2},par:19},{name:"Two Lanterns",lesson:"Two boats, and both must get out. Press Call to change which one you sail.",entry:4,exit:5,chambers:[{floor:0,rim:6,water:0},{floor:0,rim:6,water:4},{floor:0,rim:6,water:2},{floor:0,rim:6,water:5}],pipes:[{bore:1},{bore:1,only:-1},{bore:1}],boats:[2,-1],par:22},{name:"Full Tide",lesson:"Both boats start in the canal. Every piece you have met is here.",entry:5,exit:4,chambers:[{floor:0,rim:6,water:1},{floor:1,rim:6,water:5},{floor:0,rim:6,water:3},{floor:2,rim:6,water:2}],pipes:[{bore:1},{bore:1,only:-1},{bore:2}],leak:{chamber:1,to:1,every:3,crack:2},boats:[-1,-1],par:27}],Fy=40,ov=30,Jf=.085,Qf=.8;class cC{constructor(){this.camera=new Zn(ov,16/9,1,160),this.frame={scale:60,x:0,y:0},this.settled=!1,this.point=new X,this.width=1,this.height=1}jump(){this.settled=!1}get across(){return this.width/this.frame.scale}heightOf(e,t){const i=this.distance(),r=(i+(Qf-t))/i,s=(cc+lc)/2+Math.sin(Jf)*i,o=(cc+lc)/2+(this.frame.y-e)/this.frame.scale;return s+(o-s)*r}distance(){return this.height/2/Math.tan(mw.degToRad(ov/2))/this.frame.scale}update(e,t,i,r,s,o){this.width=t.width,this.height=t.height;const a=t.shape==="upright"?8:20,l=o?t.touch?8:Fy:0,c=Math.max(40,i.right-i.left-a*2),u=Math.max(40,i.bottom-i.top-l-(o?12:0)),f={scale:Math.min(c/r,u/(cc-lc),120),x:(i.left+i.right)/2,y:i.top+(o?6:0)+u/2},d=this.settled?1-Math.exp(-e*4):1;this.settled=!0;const m=this.frame;this.frame={scale:m.scale+(f.scale-m.scale)*d,x:m.x+(f.x-m.x)*d,y:m.y+(f.y-m.y)*d};const x=this.distance(),g=(cc+lc)/2;this.camera.position.set(0,g+Math.sin(Jf)*x,Qf+Math.cos(Jf)*x),this.camera.lookAt(0,g,Qf),this.camera.setViewOffset(this.width,this.height,this.width/2-this.frame.x,this.height/2-this.frame.y,this.width,this.height),this.camera.updateMatrixWorld(),s.near=x+1,s.far=x+26}project(e,t,i){return this.point.set(e,t,i).project(this.camera),{x:(this.point.x*.5+.5)*this.width,y:(.5-this.point.y*.5)*this.height}}}const da="#f6ead2",pa="#efb64f",qd="#11181a",Hs="#8ff0c4",av="#8fe6f0",fc="rgba(12, 17, 19, 0.9)",uC="rgba(239, 182, 79, 0.55)",ia='ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';function fC(n){const e=n.device==="gamepad";return[{keys:e?"Stick":"A D",text:"Pick arrow",tone:"plain"},{keys:e?"RT":"F",text:"Turn valve",tone:"plain"},{keys:e?"A":"Space",text:"Sail",tone:n.open?"bright":"faint"},{keys:e?"LT":"G",text:"Call boat",tone:n.otherOpen?"bright":"plain"},{keys:e?"B":"Shift",text:"Undo",tone:n.canUndo?"plain":"faint"},{keys:e?"X":"E",text:"Restart",tone:n.canRestart?"plain":"faint"}]}class hC{constructor(e){this.canvas=e,this.ctx=Oo(e)}clear(){this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height)}draw(e,t,i,r){if(this.clear(),!r.live)return;const{ctx:s}=this,{free:o}=e;s.save(),s.beginPath(),s.rect(o.left,o.top,o.right-o.left,o.bottom-o.top),s.clip(),s.textAlign="center",s.textBaseline="middle",this.heights(t,i,r),this.leak(t,i,r),this.pointer(e,t,i,r),e.touch||this.prompts(e,fC(r)),s.restore()}plate(e,t,i,r,s,o){const{ctx:a}=this;a.beginPath(),a.roundRect(e-i/2,t-r/2,i,r,6),a.fillStyle=s,a.fill(),a.lineWidth=1.5,a.strokeStyle=o,a.stroke()}heights(e,t,i){const{ctx:r}=this,{level:s,state:o,chosen:a}=i,l=e.project(1,0,.8).x-e.project(0,0,.8).x,c=Math.max(20,Math.min(34,l*.52)),u=c*1.12,h=s.chambers.length,f=o.boats[a],d=hi(s,o,a).next!==null;for(let m=-1;m<=h;m+=1){const x=e.project(t.centre(m),.34,.8),g=f<h&&(m===f||m===f+1),p=g?d?Hs:pa:da;this.plate(x.x,x.y,u,c,fc,g?p:"rgba(246, 234, 210, 0.28)"),r.fillStyle=p,r.font=`700 ${Math.round(c*.68)}px ${ia}`,r.fillText(String(Ii(s,o,m)),x.x,x.y+1)}o.boats.forEach((m,x)=>{x!==a&&this.sign(e,t,i,x,c*.4,!1)}),this.sign(e,t,i,a,c*.4,!0)}sign(e,t,i,r,s,o){const{ctx:a}=this,{level:l,state:c}=i,u=c.boats[r];if(u>=l.chambers.length)return;const h=hi(l,c,r);if(h.block==="behind")return;const f=h.next!==null,d=e.project(t.wallX(u+1),.34,.8);a.beginPath(),a.arc(d.x,d.y,s,0,Math.PI*2),a.fillStyle=f?Hs:fc,a.fill(),a.lineWidth=1.5,a.strokeStyle=f?Hs:o?uC:"rgba(246, 234, 210, 0.45)",a.stroke(),a.strokeStyle=f?qd:o?pa:da,a.lineWidth=Math.max(1.5,s*.2),a.beginPath();for(const m of[-.22,.22])a.moveTo(d.x-s*.48,d.y+s*m),a.lineTo(d.x+s*.48,d.y+s*m);f||(a.moveTo(d.x-s*.3,d.y+s*.6),a.lineTo(d.x+s*.3,d.y-s*.6)),a.stroke()}leak(e,t,i){const{ctx:r}=this,{level:s,state:o}=i;if(!s.leak)return;const{chamber:a,every:l}=s.leak,c=e.project(1,0,.8).x-e.project(0,0,.8).x,u=Math.max(3.4,Math.min(6,c*.1)),h=u*2.9,f=e.project(t.centre(a),.34,.8).y+Math.max(20,Math.min(34,c*.52))/2,d=e.project(t.centre(a),-.52,.8),m={x:d.x,y:Math.max(d.y,f+u*2+3)};r.globalAlpha=Vu(s,o.water)?1:.55,this.plate(m.x,m.y,h*l+u*1.4,u*4,fc,"rgba(143, 230, 240, 0.5)");for(let x=0;x<l;x+=1){const g=m.x+(x-(l-1)/2)*h;r.beginPath(),r.moveTo(g,m.y-u*1.35),r.bezierCurveTo(g+u*.5,m.y-u*.6,g+u,m.y-u*.1,g+u,m.y+u*.35),r.arc(g,m.y+u*.35,u,0,Math.PI),r.bezierCurveTo(g-u,m.y-u*.1,g-u*.5,m.y-u*.6,g,m.y-u*1.35),x<o.drip&&(r.fillStyle=av,r.fill()),r.lineWidth=1.4,r.strokeStyle=av,r.stroke()}r.globalAlpha=1}pointer(e,t,i,r){const{ctx:s}=this,{state:o,chosen:a}=r;if(o.boats.length<2||o.boats[a]>=r.level.chambers.length)return;const l=t.project(r.boatX,i.surfaceAt(r.boatX)+1.62,.12),c=Math.max(e.free.top+14,l.y);this.plate(l.x,c,26,20,fc,pa),s.beginPath(),s.moveTo(l.x-7,c-4),s.lineTo(l.x+7,c-4),s.lineTo(l.x,c+5),s.closePath(),s.fillStyle=pa,s.fill()}prompts(e,t){const{ctx:i}=this,{free:r}=e,s=r.right-r.left-24,o=h=>h.map(f=>{i.font=`700 13px ${ia}`;const d=Math.max(24,i.measureText(f.keys).width+14);return i.font=`600 14px ${ia}`,{chip:f,key:d,text:i.measureText(f.text).width}}),a=h=>h.reduce((f,d)=>f+d.key+d.text+7,0)+(h.length-1)*20;let l=o(t);a(l)>s&&(l=o(t.filter(h=>h.tone!=="faint"))),a(l)>s&&(l=o(t.filter(h=>h.tone==="bright").concat(t.slice(0,2)))),a(l)>s&&(l=l.slice(0,1));let c=(r.left+r.right)/2-a(l)/2;const u=r.bottom-Fy/2;this.plate((r.left+r.right)/2,u,a(l)+24,34,"rgba(12, 17, 19, 0.82)","rgba(246, 234, 210, 0.16)");for(const{chip:h,key:f,text:d}of l){i.globalAlpha=h.tone==="faint"?.55:1;const m=h.tone==="bright";this.plate(c+f/2,u,f,22,m?Hs:"rgba(246, 234, 210, 0.12)",m?Hs:"rgba(246, 234, 210, 0.5)"),i.font=`700 13px ${ia}`,i.fillStyle=m?qd:da,i.fillText(h.keys,c+f/2,u+1),i.textAlign="left",i.font=`600 14px ${ia}`,i.fillStyle=m?Hs:da,i.fillText(h.text,c+f+7,u+1),i.textAlign="center",c+=f+d+27}i.globalAlpha=1}}function dC(n,e,t,i){if(i==="taken")return"The other boat is in the next chamber. Let it out first.";if(i==="behind")return"The other boat is in front. Sail that one first.";if(i==="aground")return`The next chamber is too shallow. The boat needs ${Gu} mark of water under it.`;const r=Ii(n,e,e.boats[t]),s=Ii(n,e,e.boats[t]+1);return`The gate opens when both sides stand level. Here it is ${r}, ahead it is ${s}.`}const pC=["primary","secondary"],mC=.2,lv=.02;class gC{constructor(){this.waiting=null,this.age=0,this.slid=0,this.down=!1,this.captured=!1,this.keys=!1,this.drags=!1,this.dragging=!1}reset(){this.waiting=null,this.down=!1,this.dragging=!1}release(){this.captured=!1}update(e,t){const i=t.held("primary")||t.held("secondary"),r=this.down;this.down=i;const s=t.device==="keyboard";if(s&&!i&&!r&&t.look.x!==0&&(this.captured=!0),s&&t.move.x!==0&&(this.keys=!0),i||(this.dragging=!1),this.waiting!==null){if(this.age+=e,this.slips(t.look.x))return this.waiting=null,this.dragging=i,null;const a=t.pressed("jump")||t.pressed("dash")||t.pressed("use")||t.move.x!==0;if(t.held(this.waiting)&&this.age<mC&&!a)return null;const l=this.waiting;return this.waiting=null,l}const o=pC.find(a=>t.pressed(a))??null;return o===null?(s&&i&&!this.captured&&this.slips(t.look.x)&&(this.dragging=!0),null):(this.slid=0,!s||this.captured||this.keys&&!this.drags?o:(this.age=0,this.slips(t.look.x)?this.dragging=!0:this.waiting=o,null))}slips(e){return this.slid+=e,Math.abs(this.slid)<=lv?!1:(this.drags=!0,!0)}}const vC=[-1,1];function _C(n,e){const t=[],i=r=>{r.next&&t.push(r.next)};return n.pipes.forEach((r,s)=>{for(const o of vC)i(Na(n,e,s,o))}),e.boats.forEach((r,s)=>i(hi(n,e,s))),t}function cv(n){let e=n.drip;for(const t of n.water)e=e*8+t;for(const t of n.boats)e=e*8+t+1;return e}class uv{constructor(e,t){this.level=e,this.seen=new Set,this.nextRing=[],this.at=0,this.depth=0,this.ring=[t],this.seen.add(cv(t))}step(e){for(let t=0;t<e;t+=1){if(this.at>=this.ring.length){if(this.nextRing.length===0)return-1;this.ring=this.nextRing,this.nextRing=[],this.at=0,this.depth+=1}const i=this.ring[this.at];if(this.at+=1,Uy(this.level,i))return this.depth;for(const r of _C(this.level,i)){const s=cv(r);this.seen.has(s)||(this.seen.add(s),this.nextRing.push(r))}}return null}}class xC{constructor(){this.search=null,this.play=null,this.asked=null,this.back=0}ask(e){this.play=e,this.asked=e.state,this.back=0,this.search=new uv(e.level,e.state)}think(e=300){const{play:t,search:i}=this;if(!t||!i)return null;if(t.state!==this.asked)return this.search=null,null;const r=i.step(e);if(r===null)return null;if(r>=0)return this.search=null,{back:this.back,moves:r};this.back+=1;const s=t.before(this.back);return this.search=s?new uv(t.level,s):null,null}}const fv=150;function jf(n,e){const t=n/2,i=new Do;return i.moveTo(-t,0),i.lineTo(t,0),i.lineTo(t,e-t),i.absarc(0,e-t,t,0,Math.PI,!1),i.lineTo(-t,0),i}function yC(n,e,t,i){const r=WR(n),s=XR(n),o=new In({color:0,emissive:16777215,emissiveMap:r,roughness:1,fog:!1}),a=new In({color:790548,map:s,emissive:16757854,emissiveMap:s,transparent:!0,roughness:1,fog:!1}),l=new uo,c=3.3,u=5.2,h=new pm(jf(c,u),24),f=h.getAttribute("uv");for(let N=0;N<f.count;N+=1)f.setXY(N,f.getX(N)/c+.5,f.getY(N)/u);const d=jf(c+.7,u+.35);d.holes.push(new pu(jf(c,u).getPoints(24)));for(const[N,z]of[[-9.6,1.9],[9.6,1.9],[-15.6,1.9],[15.6,1.9],[-4.9,11.4],[4.9,11.4]]){const L=new Gt(h,o);L.position.set(N,z,i+.03);const $=new Gt(h,a);$.position.set(N,z,i+.06),e.add(L,$);const W=new To(d,{depth:.34,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1,curveSegments:14});W.translate(N,z-.02,i),l.add(t.stone,zu(W,.3,.3)),l.bar(t.stone,N-c/2-.55,N+c/2+.55,z-.26,z,i,i+.62,.3,.3);for(const C of[-c/6,c/6])l.bar(t.iron,N+C-.045,N+C+.045,z,z+u-.2,i+.08,i+.18);for(const C of[1.2,2.4,u-c/2])l.bar(t.iron,N-c/2,N+c/2,z+C-.04,z+C+.04,i+.08,i+.17)}l.build(e,!1);const m=YR(n),x=[],g=new ti(1,1).translate(0,-.5,0);for(const[N,z,L,$,W,C,D]of[[-9.4,7,2.6,13,.72,-3.9,.34],[-8.6,6,1.2,12,.66,-3.4,.26],[9.4,7,2.6,13,-.72,-3.9,.2],[-5,16.5,2.6,17,.34,-3.7,.3],[5,16.5,2.2,16,-.3,-3.8,.2]]){const I=new Io({color:16777215,map:m,transparent:!0,blending:xo,depthWrite:!1,fog:!1}),k=new Gt(g,I);k.position.set(N,z,C),k.rotation.z=W,k.scale.set(L,$,1),k.renderOrder=1,e.add(k),x.push({material:I,power:D,phase:N})}const p=Hu(77),v=n.quality==="low"?fv/3:fv,y=new Float32Array(v*3);for(let N=0;N<v;N+=1)y[N*3]=(p()-.5)*24,y[N*3+1]=-1.2+p()*16,y[N*3+2]=-4.2+p()*6;const S=new jt,w=new Xi(y.slice(),3);S.setAttribute("position",w);const E=new sy({color:16767392,map:_m(n),size:.075,transparent:!0,opacity:.55,blending:xo,depthWrite:!1}),_=new kw(S,E);_.frustumCulled=!1,_.renderOrder=1,e.add(_);const M=new We(.95,.84,.66),P=new We(.5,.3,.52),b=new We(16765066),U=new We(16742986);return{update(N,z,L,$){o.emissive.copy(M).lerp(P,L),o.emissiveIntensity=.62-L*.12,a.emissiveIntensity=.1+L*1.5,r.offset.x=$?0:z*.0022;for(const{material:W,power:C,phase:D}of x){const I=$?1:.88+Math.sin(z*.31+D)*.12;W.color.copy(b).lerp(U,L).multiplyScalar(C*I*(1-L*.45))}if(!$){for(let W=0;W<v;W+=1){const C=y[W*3],I=(y[W*3+1]+1.2+z*(.05+W%7*.012))%16;w.setXYZ(W,C+Math.sin(z*.17+W)*.7,I-1.2,y[W*3+2]+Math.cos(z*.13+W*2)*.4)}w.needsUpdate=!0}}}}const Tr=-5,Oy=-2,hv=2.95;function SC(n,e,t){const i=new Do,r=.2;for(let a=0;a<n;a+=1){const l=Math.PI*2/n,c=a*l;[[c,e],[c+l*.22,e+r],[c+l*.5,e+r],[c+l*.72,e]].forEach(([h,f],d)=>{a===0&&d===0?i.moveTo(Math.cos(h)*f,Math.sin(h)*f):i.lineTo(Math.cos(h)*f,Math.sin(h)*f)})}i.closePath();const s=e*.8,o=e*.24;for(let a=0;a<t;a+=1){const l=(a+.14)/t*Math.PI*2,c=(a+.86)/t*Math.PI*2,u=new pu;u.absarc(0,0,s,l,c,!1),u.absarc(0,0,o,c,l,!0),u.closePath(),i.holes.push(u)}return i}function MC(n,e,t){const i=(B,J,fe,q,ce,ge=e)=>{const he=new Gt(B,J);return he.position.set(fe,q,ce),he.castShadow=!0,he.receiveShadow=!0,ge.add(he),he},s=new ti(76,210),o=s.getAttribute("uv");for(let B=0;B<o.count;B+=1)o.setY(B,o.getY(B)*(210/76));const a=i(s,t.wall,0,210/2-30,Tr);a.castShadow=!1;const l=new uo,c=t.wood.clone();c.color.set(8679519);const u=t.wood.clone();u.color.set(11047807);const h=(B,J,fe,q,ce,ge,he)=>l.bar(B,J,fe,q,ce,ge,he,.16,.3,!1);h(t.wood,-36,36,Yt-.42,Yt,-5.3,2.9),h(c,-36,36,Yt-24,Yt-.42,2,2.4),l.bar(t.brass,-36,36,Yt-.55,Yt-.45,2.42,2.52);for(let B=0;B<3;B+=1){const J=Yt-.9-B*4.9;l.bar(t.brass,-36,36,J-4.72,J-4.63,2.4,2.49,.31,.83,!1);for(let fe=-7;fe<=7;fe+=1){const q=fe*4.4;l.bar(t.brass,q+2.12,q+2.28,J-4.55,J+.22,2.38,2.5,.31,.83,!1),h(c,q-1.95,q+1.95,J-1.25,J,2.38,2.52),h(u,q-1.72,q+1.72,J-1.06,J-.19,2.5,2.58),h(c,q-1.95,q+1.95,J-4.42,J-1.45,2.38,2.52),h(u,q-1.66,q+1.66,J-4.12,J-1.75,2.5,2.58),l.add(t.brass,new Cn(.13,12,8).translate(q,J-.62,2.68)),l.add(t.brass,new Cn(.11,12,8).translate(q+1.44,J-2.9,2.68))}}for(const[B,J]of[[-.9,.12],[-.45,.07]]){l.add(t.iron,zu(new zt(J,J,72,12).rotateZ(Math.PI/2),.31,.83).translate(0,B,Tr+.35));for(let fe=-12;fe<=12;fe+=1)l.add(t.brass,new zt(J+.04,J+.04,.14,14).rotateZ(Math.PI/2).translate(fe*2.9+1,B,Tr+.35))}l.bar(t.stone,-36,36,Yt,Yt+.32,Tr,Tr+.5,.3,.3),l.build(e,!1);const f=new qt;f.position.set(0,5,Tr+.35),e.add(f);const d=GR(n),m=new In({color:10126688,map:d,emissive:16768160,emissiveMap:d,emissiveIntensity:.62,roughness:.4});i(new Fu(2.5,72),m,0,0,0,f),i(new Wr(2.56,.17,16,88),t.brass,0,0,.05,f),i(new Wr(2.84,.07,12,88),t.brass,0,0,-.05,f);const x=(B,J,fe)=>{const q=new qt;q.position.z=fe,f.add(q);const ce=new Do([new de(-J/2,-B*.18),new de(J/2,-B*.18),new de(J*.8,B*.6),new de(0,B),new de(-J*.8,B*.6)]);return i(new To(ce,{depth:.04,bevelEnabled:!1}),t.iron,0,0,0,q),q},g=x(1.35,.17,.12),p=x(2.05,.1,.2);i(new Cn(.15,18,12),t.brass,0,0,.24,f);const v=new mu(16766358,30,14,1.7);v.position.set(0,.6,3.6),f.add(v);const y=[],S=(B,J,fe,q,ce,ge,he)=>{const Ae=q*.068,Be=i(new To(SC(q,Ae,ce),{depth:.16,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1,curveSegments:8}),he,B,J,Tr+fe);y.push({mesh:Be,rate:ge})};S(-5.3,5.1,.35,24,5,.2,t.brass),S(-7.55,6.75,.5,14,4,-.343,t.iron),S(-7.9,3.1,.5,24,6,-.2,t.iron),S(5.4,5.4,.35,28,6,-.17,t.brass),S(8,3.75,.5,14,4,.34,t.brass),S(8.4,6.7,.5,18,5,.264,t.iron),S(-2.4,13.4,.35,32,6,.15,t.brass),S(1.5,14.9,.35,24,5,-.2,t.iron),S(3.4,12,.3,14,4,.343,t.brass);const w=new In({color:3350540,emissive:16761971,emissiveIntensity:2.2,roughness:.4}),E=new zt(.12,.62,.42,28,1,!0),_=t.paint.clone();_.color.set(2050628),_.side=di;for(const B of[-7.4,7.4]){i(new zt(.03,.03,20,8),t.iron,B,18,-2.2),i(E,_,B,7.9,-2.2),i(new Cn(.17,16,12),w,B,7.68,-2.2);const J=new mu(16757865,15,16,1.7);J.position.set(B,5.9,.2),e.add(J)}const M=new gu(16769720,2.1);M.position.set(-6,11,11),M.target.position.set(0,1,-1),M.shadow.camera.left=-14,M.shadow.camera.right=14,M.shadow.camera.top=11,M.shadow.camera.bottom=-11,M.shadow.camera.near=2,M.shadow.camera.far=34,M.shadow.bias=-6e-4,M.shadow.normalBias=.03,e.add(M,M.target);const P=new gu(8369868,.7);P.position.set(8,3,10),e.add(P,new yy(11047806,2891284,.75));const b=new Gt(new ti(76,3.4).translate(0,-1.7,0),new In({color:722950,alphaMap:$R(n),transparent:!0,opacity:.86,roughness:1,envMapIntensity:0,depthWrite:!1,fog:!1}));b.position.z=Oy,b.renderOrder=1,e.add(b);const U=B=>{var fe;M.castShadow=B!=="low";const J=B==="high"?2048:1024;M.shadow.mapSize.x!==J&&(M.shadow.mapSize.set(J,J),(fe=M.shadow.map)==null||fe.dispose(),M.shadow.map=null)};U(n.quality);const N=new We(16769720),z=new We(16757636);let L=0,$=0,W=0,C=0;const D=yC(n,e,t,Tr),I=new We(3022869),k=new We(1906466);return{hang(B,J){f.position.y=B,f.scale.setScalar(J)},shade(B){b.position.y=B+.05},strike(B){L=B,W=1},recall(B){L=B,W=0},setHour(B){L=B,$=B,W=0},relight:U,update(B,J,fe){$+=(L-$)*(1-Math.exp(-B*1.6)),g.rotation.z=-$/12*Math.PI*2,p.rotation.z=-$*Math.PI*2,W*=Math.exp(-B*.9);const q=Math.min(1,$/8);if(M.color.copy(N).lerp(z,q),M.intensity=2.5-q*.45,P.intensity=.7+q*.45,m.emissiveIntensity=.62+q*.12+(fe?0:W*.5),e.fog&&e.fog.color.copy(I).lerp(k,q),D.update(B,J,q,fe),fe)return;C+=B*W*W*9;const ce=Math.floor(J)+Math.min(1,J%1*5);for(const{mesh:ge,rate:he}of y)ge.rotation.z=(ce+C)*he}}}const Kd=n=>n>0?"right":"left";function wC(n,e){return n.boats.length<2?"The boat":e===0?"The leading boat":"The boat behind"}function dv(n,e,t){const i=e.boats[t],r=wC(e,t);return i<0?`${r} is in the entrance canal.`:i<n.chambers.length?`${r} is in chamber ${i+1}.`:`${r} is out.`}function ky(n,e){const t=[];for(let i=-1;i<=n.chambers.length;i+=1)t.push(Ii(n,e,i));return t.join(", ")}function EC(n,e,t){const i=`Water, entrance to exit: ${ky(n,e)}.`,r=n.chambers.length;if(hi(n,e,t).next!==null){const s=e.boats[t];return s+1>=r?`${i} The exit gate is open. Sail out.`:`${i} The ${s<0?"entrance gate":`gate to chamber ${s+2}`} is open. Sail to enter chamber ${s+2}.`}return e.boats.some((s,o)=>hi(n,e,o).next!==null)?`${i} The other boat's gate is open: press Call.`:i}function TC(n,e,t,i){const r=Na(n,e,t,i).next===null;return`Valve ${t+1}, send ${Kd(i)}${r?", blocked":""}. Water: ${ky(n,e)}.`}function pv(n,e,t,i){for(const s of[e-1,e]){if(s===i||s<0||s>=n.pipes.length)continue;const o=s===e?1:-1,{only:a}=n.pipes[s];if(a===void 0||a===o===t)return`valve ${s+1}`}const{leak:r}=n;return r&&(t?r.chamber:r.chamber+r.to)===e?"the leak":null}function AC(n,e,t,i,r){if(r==="aground")return`A boat needs ${Gu} mark of water under it. Take water from somewhere else.`;const{bore:s,only:o}=n.pipes[t];if(r==="full"){const h=i>0?t+1:t,f=`The chamber on the ${Kd(i)}`,m=e.water[h]<n.chambers[h].rim?`The wide pipe moves ${s} marks a turn. ${f} stands at ${e.water[h]} and holds ${n.chambers[h].rim}, so only one fits.`:`${f} is full.`,x=pv(n,h,!0,t);return x!==null?`${m} Let some out through ${x} first.`:o!==void 0?`${m} This valve only sends water into it. Undo a transfer into this chamber.`:`${m} Send water the other way first.`}const a=i>0?t:t+1,l=`The chamber on the ${Kd(i>0?-1:1)}`,c=e.water[a]>n.chambers[a].floor?`The wide pipe moves ${s} marks a turn. ${l} has only one to give.`:`${l} has no more to give.`,u=pv(n,a,!1,t);return u!==null?`${c} Fill it through ${u} first.`:o!==void 0?`${c} This valve only takes water from it. Undo a transfer out of this chamber.`:`${c} Send water the other way first.`}const Gs=1.3,eh=2.6,bC=4.8,RC=1e3,CC=40,PC=400,th="run",nh=[-1,-1,0,1,0,1,1,0],ih=2.1;function LC(n,e){const{width:t,height:i,inset:r}=n,s=e?t<370?549:t<425?522:501:t<330?457:t<400?420:t<450?350:328,o=(r.top+i-r.bottom)/2;return Math.max(o+s/2,r.top+Math.min(64,Math.max(16,t*.05))+s)}function NC(n,e){const{width:t,height:i,inset:r}=n,s=t-r.right,o=i-r.bottom;if(n.shape==="upright"){const l=LC(n,e)+12;return{left:r.left,top:o-12-l>50?l:r.top,right:s,bottom:o-12}}const a=n.shape==="short"?Math.min(440,t*.62)+48:540;return{left:s-a>260?a:r.left,top:r.top,right:s,bottom:o}}const IC=n=>{const e=Math.min(1,Math.max(0,n));return e*e*e*(e*(e*6-15)+10)};function DC(n){const e=new cm;e.background=new We(1708556);const t=new lm(3022869,20,50);e.fog=t,e.environment=QR(n),e.environmentIntensity=.8,n.renderer.toneMappingExposure=1.08;const i=jR(n),r=MC(n,e,i),s=[{hull:16773330,keel:2054741,trim:10236708,coat:15776060},{hull:4165526,keel:5909020,trim:15779178,coat:14178106}].map(G=>({boat:nC(i,G),x:0,speed:0}));for(const G of s)e.add(G.boat.group);const o=new lC(n,e,i),a=new xC,l=new cC,c=new hC(n.hud.canvas),u=DR(n),h=new aC,f=new gC;let d=0,m=!1,x=0,g=ih,p=-1,v=0,y="play",S=0,w=new tv(ci[0]),E=new rv(ci[0],i);e.add(E.group);let _=0,M=0,P=!1,b=0,U=0,N=0,z=!1,L="",$="keyboard",W=0,C=0,D=0,I=0,k=0,B=0,J=!1,fe="",q=0,ce=!1,ge=0;const he=(G,Y)=>{ce&&q<2.5&&(fe=""),ce=!1,ge=Y,n.hud.say(G,Y)},Ae=(G,Y)=>{fe=G,q=Y,ce=!0,n.hud.say(G,Y)},Be=G=>{if(fe!==""){if(ce){q-=G,q<=0&&(fe="");return}ge-=G,!(ge>0)&&(n.hud.say(fe,Math.max(6,q)),fe="")}},ft=()=>{const G=n.store.get(th);if(typeof G!="string")return null;const Y=G.split(" ").map(Number);return Y.length===6&&Y.every(De=>Number.isInteger(De)&&De>=0)&&Y[0]>0&&Y[0]<ci.length?Y:null},Xe=()=>{var G;W>=ci.length?n.store.set(th,""):W>(((G=ft())==null?void 0:G[0])??0)&&n.store.set(th,[W,C,D,I,k,B].join(" "))},Ce=()=>ci[S],$e=G=>s[w.state.boats.length-1-G],oe=G=>w.state.boats[G]>=Ce().chambers.length,_e=G=>w.state.boats.forEach((Y,ve)=>G($e(ve),ve)),Ee=()=>w.state.boats.map((G,Y)=>$e(Y).x),me=G=>{S=G,w=new tv(Ce()),E.dispose(),E=new rv(Ce(),i),E.snap(w.state),e.add(E.group),h.reset(Ce().pipes),s.forEach((Y,ve)=>Y.boat.show(ve<w.state.boats.length)),_e((Y,ve)=>{Y.x=E.berth(w.state,ve),Y.speed=0}),_=0,U=0,N=0},we=()=>{const{boats:G}=w.state;n.hud.objective(`Lock ${S+1} of ${ci.length}: float ${G.length>1?"both boats":"the boat"} out on the right`),n.hud.counter("moves","Moves",String(w.moves)),n.hud.counter("fewest","Fewest",String(Ce().par)),n.hud.counter("score","Score",String(C));const Y=G.reduce((ve,De)=>ve+De+1,0)/(G.length*(Ce().chambers.length+1));n.hud.meter("gates","Gates passed",n.hud.layout().shape==="short"?null:Y)},Ke=()=>{J=!1,we(),Ae(`${Ce().name}. ${Ce().lesson}`,11)},Oe=()=>{J=!0,W+=1,w.moves<=Ce().par&&(D+=1),C+=Math.max(PC,RC-CC*Math.max(0,w.moves-Ce().par)),I+=w.moves,we(),Xe()},je=()=>{const G=W+1;we(),fe="",r.strike(G),u.setHour(G),u.chime(G);const Y=E.centre(Ce().chambers.length);o.splash(Y,Ce().exit*cn,40,.9,3.4),o.flash(Y,Ce().exit*cn+1.2,16766346,26),o.sparks(Y,Ce().exit*cn+.7,26,.35),s.forEach(ve=>ve.boat.cheer()),M=0,P=!1,y=G===ci.length?"done":"leaving",he(w.moves<=Ce().par?`Through in ${w.moves} moves. No one could do it in fewer.`:`Through in ${w.moves} moves. It can be done in ${Ce().par}.`,4)},et=G=>G==="touch"?"Drag right":G==="gamepad"?"Push the stick right":"Press D",it=G=>{if(!G.next)return"";w.apply(G.next);const{leak:Y}=Ce();if(!G.dripped||!Y||!E.spout)return"";const{x:ve,y:De,into:Ye}=E.spout;E.dripped(Ye),u.drip();for(let st=0;st<5;st+=1)o.drip(ve+st%2*.04,De-st*.07,G.next.water[Ye]*cn);o.flash(ve,De,8382965,12);const at=Y.to>0?"right":"left";return z?`The leak ran ${at}. `:(z=!0,L=`The leak has run: one mark to the ${at}. The drops under the chamber count the moves to the next.`,"")},H=G=>{L===""?he(`${G}${EC(Ce(),w.state,_)}`,5):he(L,8),L=""},Mt=()=>{oe(_)&&(_=Math.max(0,w.state.boats.findIndex((G,Y)=>!oe(Y))))},Ze=(G,Y)=>{const{bore:ve}=Ce().pipes[G],De=Y>0?G+1:G,Ye=(w.state.water[De]+ve)*cn;E.pour(G,Y),o.splash(E.centre(De),Ye,9*ve,.7,1.7),o.bubbles(E.centre(De)+(Y>0?-.48:.48),Ce().chambers[De].floor*cn+.1,Ye,9*ve),o.steam(E.wallX(G+1),-.62,.95,5),o.flash(E.wallX(G+1),-.6,16758364,9)},mt=()=>{const{valve:G,way:Y}=h,ve=Na(Ce(),w.state,G,Y),De=Y>0?G+1:G,Ye=Y>0?G:G+1;if(ve.next){const{bore:at}=Ce().pipes[G];u.pour(w.state.water[De]+at,at),Ze(G,Y),H(it(ve))}else ve.block&&(E.knock(G,ve.block==="full"?De:Ye),ve.block==="aground"&&_e((at,st)=>{w.state.boats[st]===Ye&&at.boat.hop()}),u.blocked(),o.flash(E.wallX(G+1),-.6,16726556,9),he(AC(Ce(),w.state,G,Y,ve.block),6))},Re=G=>{const Y=E.wallX(G+1),ve=Ii(Ce(),w.state,G)*cn;o.splash(Y-.7,ve,16,.5,1.9),o.flash(Y,ve+.9,9433284,14)},vt=()=>{const G=w.state.boats[_],Y=hi(Ce(),w.state,_);if(Y.next){u.sail(),Re(G);const ve=it(Y);if(Uy(Ce(),w.state))je();else{fe="";const De=dv(Ce(),w.state,_);oe(_)?he("One boat is out. Now the other: neither may be left behind.",5):S===0&&G<0?he(`${De} Now level the next gate. ${et($)} to pick the other arrow.`,7):H(`${De} ${ve}`)}Mt()}else{E.bar(G+1),$e(_).boat.nudge(),u.blocked(),o.flash(E.wallX(G+1),2.4,16726556,10);const ve=w.state.boats.some((De,Ye)=>hi(Ce(),w.state,Ye).next!==null);he(ve?"This boat is blocked. Press Call to select the boat with an open gate.":dC(Ce(),w.state,_,Y.block),5)}},Fe=()=>{const G=w.state.boats.findIndex((ve,De)=>De!==_&&!oe(De));G>=0&&(_=G);const Y=$e(_);Y.boat.hop(),u.bell(w.state.boats.length-1-_),o.flash(Y.x,E.surfaceAt(Y.x)+1,16761971,12),a.ask(w)},qe=()=>{const G=a.think();if(!G)return;const Y=De=>`${De} ${De===1?"move":"moves"}`,ve=w.state.boats.length>1?`${dv(Ce(),w.state,_)} `:"";he(ve+(G.back===0?`The skipper sees a way out from here in ${Y(G.moves)}.`:`The skipper sees no way out from here. Undo ${Y(G.back)} and there is one.`),6)},R=G=>{E.jolt(h.valve),o.flash(E.wallX(h.valve+1),-.6,16758364,9),u.blocked(),he(G,4)},T=()=>{if(!w.undo()){R("This is how the lock began. There is nothing to undo.");return}k+=1,Mt(),E.ripple(),u.undo(),Uy(Ce(),w.state)?je():H("Move undone. ")},Z=()=>S===0&&!w.canUndo?ft():null,ue=()=>{const G=Z();return G?(l.jump(),[W,C,D,I,k,B]=G,r.strike(W),u.setHour(W),u.restart(),me(W),Ke(),!0):!1},le=()=>{if(!ue()){if(!w.restart()){R("The lock already stands as it began.");return}B+=1,_=0,E.ripple(),u.restart(),he("The lock is back as it began. Undo brings your moves back.",4)}},Me=(G,Y)=>{const ve=f.update(G,Y);ve==="primary"?mt():ve==="secondary"&&Fe(),y==="play"&&(h.update(G,Y,f.dragging)&&(u.pick(),he(TC(Ce(),w.state,h.valve,h.way),3)),Y.pressed("dash")?T():Y.pressed("use")?le():Y.pressed("jump")&&vt())},be=G=>{const Y=G.pressed("dash");return J||!(Y||G.pressed("use"))?!1:(y="play",r.recall(W),u.setHour(W),f.reset(),Y?T():(le(),Mt()),we(),!0)},ie=G=>_e((Y,ve)=>{const De=E.berth(w.state,ve),Ye=De-Y.x,at=Math.sign(Ye)*Math.min(3.4,Math.abs(Ye)*3.2);Y.speed+=(at-Y.speed)*(1-Math.exp(-G*7));const st=Y.speed*G;Y.x=Math.abs(st)>=Math.abs(Ye)?De:Y.x+st}),se=G=>{v-=G,!(v>0)&&(v=.13,_e((Y,ve)=>{const De=Math.min(1,Math.abs(Y.speed)/2.4);if(De<.12){!oe(ve)&&Math.random()<.05&&o.steam(Y.x-.27+b,E.surfaceAt(Y.x)+1.15,.12,1);return}const Ye=E.surfaceAt(Y.x);o.steam(Y.x-.27+b,Ye+1.15,.12,1,-Y.speed*.25),o.splash(Y.x+Math.sign(Y.speed)*.78+b,Ye+.02,1,.08,.7+De*.5),b===0&&E.stir(Y.x,De*.45)}))},xe=G=>{!E.spout||!Vu(Ce(),w.state.water)||(N-=G,!(N>0)&&(N=1.5-w.state.drip*.5,o.drip(E.spout.x,E.spout.y,E.surfaceAt(E.centre(E.spout.into)))))},F=G=>{if(M+=G,!J&&M>=Gs&&w.state.boats.some((Y,ve)=>Math.abs(E.berth(w.state,ve)-$e(ve).x)>.5)&&(M=Gs-G),M<Gs){b=0,ie(G);return}J||Oe();const Y=IC((M-Gs)/eh);(n.reducedMotion||Y>=.5)&&(P||(P=!0,me(S+1),n.reducedMotion&&(M=Gs+eh)));const ve=l.across/2+E.width/2+1.5;b=n.reducedMotion?0:P?ve*(1-Y)*2:-ve*Y*2;const De=Math.abs(Y*2-1);_e((Ye,at)=>{const st=E.berth(w.state,at),en=P&&w.state.boats[at]>=0;if(Ye.speed=en?0:2.4*Math.sin(Math.PI*Y),n.reducedMotion||en){Ye.x=st;return}const Fn=((w.state.boats.length-1)/2-at)*1.9;Ye.x=st*De+Fn*(1-De)-b}),M>=Gs+eh&&(b=0,y="play",Ke())},re=()=>{y==="leaving"&&(J||Oe(),P||me(S+1),b=0,y="play",l.jump())},ne=G=>{if(ie(G),m||n.reducedMotion||(g-=G,g>0))return;if(g=ih,x>=nh.length){x=0,w.restart(),E.ripple();return}const Y=nh[x];x+=1;const ve=Y===0?hi(Ce(),w.state,0):Na(Ce(),w.state,0,Y);ve.next&&(Y===0?Re(w.state.boats[0]):(p=Y,Ze(0,Y)),w.apply(ve.next),x===nh.length&&(g=ih*2,$e(0).boat.cheer()))},Te=(G,Y)=>{const ve=n.reducedMotion,De=n.hud.layout();l.update(G,De,Y?De.free:NC(De,y==="done"),E.width,t,Y),r.shade(l.heightOf(0,Oy));const Ye=l.heightOf(Y?De.free.top:De.inset.top,-4.6),at=Ye-4.8>5.4;if(!Y&&De.shape==="upright")r.hang(Ye-5.4,1.6);else if(at)r.hang(Math.min(4.9+(Ye-4.8)/2,9.4),Math.min(1.25,(Ye-5.2)/6));else{const Rt=De.objective!==null&&De.objective.right>l.project(-hv,4.7,-4.6).x,Bt=Rt?.8:1;r.hang(Rt?Math.min(4.7,Ye-hv*Bt):4.7,Bt)}const st=Y&&y==="play",en=st?Na(Ce(),w.state,h.valve,h.way):null;E.group.position.x=b;const Fn=Ee();if(E.update(G,d,{state:w.state,valve:st?h.valve:Y||m?-1:0,way:st?h.way:p,preview:en,boats:Fn,still:ve}),_e((Rt,Bt)=>{Rt.boat.group.position.set(Rt.x+b,E.surfaceAt(Rt.x),.12),Rt.boat.update(G,d,Rt.speed,Bt===_||!st,ve)}),st&&xe(G),se(G),o.update(G),r.update(G,d,ve),ve||i.ripples.offset.set(d*.018,d*.011),!Y){c.clear();return}const On=st?w.state.boats.filter((Rt,Bt)=>hi(Ce(),w.state,Bt).next!==null).length:0,Pt=st&&hi(Ce(),w.state,_).next!==null;On>U&&(u.gate(),_e((Rt,Bt)=>{hi(Ce(),w.state,Bt).next&&o.flash(E.wallX(w.state.boats[Bt]+1),4.2,7208884,14)})),U=On,c.draw(De,l,E,{level:Ce(),state:w.state,chosen:_,boatX:Fn[_],canUndo:w.canUndo,canRestart:w.moves>0||Z()!==null,open:Pt,otherOpen:On>0&&!Pt,device:$,live:st})},ye=G=>{const Y=Math.max(...s.map(ve=>Math.abs(ve.speed)));u.update(G,E.flow,Math.min(1,Y/3))};let stepped=!1,O=0;const j=G=>{O-=G,!(O>0)&&(O=.42,o.sparks((Math.random()-.5)*E.width*.8,3.4+Math.random()*2.2,16))},ae=new de,K=new de;let pe=null;return me(0),{scene:e,camera:l.camera,start(){m=!0,u.setHour(0),W=0,C=0,D=0,z=!1,I=0,k=0,B=0,y="play",b=0,r.setHour(0),me(0),f.reset(),l.jump(),Ke();const G=ft();G&&he(`You reached lock ${G[0]+1} before. Press Restart to carry on there, or play on from lock 1.`,9)},update(G,Y){if(d+=G,stepped=!0,$=Y.device,ye(G),y==="play"?(Be(G),Me(G,Y),qe(),ie(G),we()):be(Y)?ie(G):y==="leaving"?F(G):(M<Gs&&M+G>=Gs&&u.finale(),M+=G,ie(G),j(G)),Te(G,!0),y==="done"&&M>=bC){Oe();const ve=ci.reduce((De,Ye)=>De+Ye.par,0);n.end({won:!0,title:"Out on the open water",reason:"Every lock is behind you, and both boats float out of the clock tower on the evening tide.",results:[{label:"Locks opened",value:`${W} of ${ci.length}`},{label:"Moves",value:String(I)},{label:"Fewest possible",value:String(ve)},{label:"Opened in the fewest",value:`${D} of ${ci.length}`},{label:"Moves undone",value:String(k)}]})}},idle(G){d+=G,re(),ye(G),ne(G),Te(G,!1)},resize(){l.jump()},snapshot(){return{score:C,progress:W/ci.length,health:1,stats:{level:S+1,levels:ci.length,levelsSolved:W,moves:w.moves,totalMoves:I+(J?0:w.moves),undos:k,restarts:B,boats:w.state.boats.length,boatsOut:w.state.boats.filter((G,Y)=>oe(Y)).length,boat:_+1,boatAt:w.state.boats[_]+1,waterHere:Ii(Ce(),w.state,w.state.boats[_]),waterAhead:Ii(Ce(),w.state,w.state.boats[_]+1),leakCount:w.state.drip,valve:h.valve+1,way:h.way}}},render(G){if(stepped||f.release(),stepped=!1,r.relight(n.quality),n.quality==="low"){G.render(e,l.camera);return}if(G.getDrawingBufferSize(ae),!pe){const Y=n.quality==="high"&&ae.x*ae.y<1e6?4:2;pe=new CR(G,new Nn(ae.x,ae.y,{type:Ln,samples:Y})),pe.addPass(new LR(e,l.camera)),pe.addPass(new bo(new de(ae.x/2,ae.y/2),.36,.65,.95)),pe.addPass(new PR)}K.equals(ae)||(K.copy(ae),pe.setPixelRatio(1),pe.setSize(ae.x,ae.y)),pe.render()}}}const UC={title:"Tide Clock",tagline:"Eight locks in a brass clock tower.",briefing:"Turn valves to move water between the chambers: what one gains, the other loses. When both sides of a gate stand level it opens, and the boat can sail on. Nothing is timed, and any move can be undone.",theme:{accent:pa,ink:da,surface:qd},actions:{primary:"Turn valve",secondary:"Call",jump:"Sail",dash:"Undo",use:"Restart"},setup:DC},FC=["primary","secondary","jump","dash","use"],mv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],gv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},hc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},OC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},rh=56,kC=.16;class BC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,rh);this.stickVector={x:s/a*(l/rh),y:-o/a*(l/rh)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,d;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)hc[m]&&a.add(hc[m]);for(const m of this.tapped)hc[m]&&a.add(hc[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const m of l){if(!m||!m.connected)continue;const x=w=>Math.abs(m.axes[w]??0)>kC?m.axes[w]:0,g=x(0),p=x(1),v=x(2),y=x(3);let S=g!==0||p!==0||v!==0||y!==0;i+=g,r-=p,s+=v*2.6*e,o-=y*1.8*e;for(const[w,E]of Object.entries(OC))(f=m.buttons[Number(w)])!=null&&f.pressed&&(a.add(E),S=!0);(d=m.buttons[9])!=null&&d.pressed&&(c=!0),S&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const zC=[],sh={items:zC},vv=sh==null?void 0:sh.items,ym=(Array.isArray(vv)?vv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),HC=new Set(ym.map(n=>n.id)),_v=ym.some(n=>n.kind==="coin"),dc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},GC={low:1,medium:1.5,high:2},VC={low:1e6,medium:16e5,high:16e5},Zd=new Set,Tn=n=>(n&&Zd.size<4e3&&Zd.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Zd],writable:!1,configurable:!1});function Ne(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function WC(n,e){var ye;await hS();let t={...dc},i={},r=0;try{const O=JSON.parse(mn.loadSaved()||"{}");if(O&&typeof O=="object"){const j=O.settings||{};t={volume:typeof j.volume=="number"?Math.min(1,Math.max(0,j.volume)):dc.volume,sensitivity:typeof j.sensitivity=="number"?Math.min(3,Math.max(.2,j.sensitivity)):dc.sensitivity,invertY:j.invertY===!0,quality:["low","medium","high"].includes(j.quality)?j.quality:dc.quality,reducedMotion:typeof j.reducedMotion=="boolean"?j.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},O.store&&typeof O.store=="object"&&(i=O.store),typeof O.best=="number"&&Number.isFinite(O.best)&&(r=Math.max(0,Math.floor(O.best)))}}catch{}const s=()=>mn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=Ne("canvas",{id:"toki-view",tabindex:0}),u=Ne("canvas",{id:"toki-hud-canvas"}),h=Ne("div",{class:"toki-objective"}),f=Ne("div",{class:"toki-meters"}),d=Ne("div",{class:"toki-counters"}),m=Ne("div",{class:"toki-say",role:"status"}),x=Ne("div",{class:"toki-crosshair",hidden:!0}),g=Ne("div",{class:"toki-say-room"},[m]),p=Ne("div",{id:"toki-hud"},[h,f,d,g,x]),v=Ne("div",{class:"toki-safe"}),y=Ne("div",{class:"toki-stick",hidden:!0},[Ne("div",{class:"toki-knob"})]),S=Ne("div",{class:"toki-touch-buttons",hidden:!0}),w=Ne("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>et()}),E=Ne("div",{id:"toki-screen",hidden:!0}),_=Ne("div",{id:"toki-shell"},[c,u,p,y,S,w,E,v]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const M=new wR({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});M.shadowMap.enabled=t.quality!=="low",M.shadowMap.type=Ux,M.toneMapping=Uu,M.info.autoReset=!1;let P=1,b=0,U=!1;const N=()=>{const O=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),j=Math.sqrt(VC[t.quality]/O),ae=Math.min(window.devicePixelRatio||1,GC[t.quality],j)*P;Math.abs(ae-M.getPixelRatio())>.01&&M.setPixelRatio(ae)};N();const z=new AudioContext,L=z.createGain(),$=z.createAnalyser();$.fftSize=512,L.gain.value=t.volume,L.connect($),$.connect(z.destination);const W=new Float32Array($.fftSize);let C=0;const D=new Map,I=new Map;let k=0,B=null,J=!1;const fe=[],q=()=>{const O=_.getBoundingClientRect(),j=e.clientWidth||1,ae=e.clientHeight||1,K=si=>{const xi=si.getBoundingClientRect();return xi.width<1||xi.height<1?null:Object.freeze({left:Math.floor(xi.left-O.left),top:Math.floor(xi.top-O.top),right:Math.ceil(xi.right-O.left),bottom:Math.ceil(xi.bottom-O.top)})},pe=window.getComputedStyle(v),G=si=>Math.max(0,Math.round(parseFloat(si)||0)),Y=Object.freeze({top:G(pe.paddingTop),right:G(pe.paddingRight),bottom:G(pe.paddingBottom),left:G(pe.paddingLeft)}),ve=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),De=K(h),Ye=K(f),at=K(d),st=K(g),en=K(S),Fn=K(w);let On=Y.left,Pt=Y.top,Rt=j-Y.right,Bt=ae-Y.bottom;for(const si of[De,Fn,at,Ye,st])si&&(si.top+si.bottom<ae?Pt=Math.max(Pt,si.bottom):Bt=Math.min(Bt,si.top));return en&&en.top<Bt&&en.bottom>Pt&&((en.left-On)*(Bt-Pt)>=(Rt-On)*(en.top-Pt)?Rt=Math.min(Rt,en.left):Bt=en.top),Rt=Math.max(On,Rt),Bt=Math.max(Pt,Bt),Object.freeze({width:j,height:ae,shape:ve==="upright"||ve==="short"?ve:"wide",touch:!w.hidden,inset:Y,objective:De,meters:Ye,counters:at,say:st,actions:en,pause:Fn,free:Object.freeze({left:On,top:Pt,right:Rt,bottom:Bt})})},ce={layout(){return B??(B=q())},onLayout(O){typeof O=="function"&&fe.length<8&&fe.push(O)},objective(O){h.textContent!==O&&(B=null),h.textContent=Tn(O),h.hidden=!O},meter(O,j,ae){let K=D.get(O);if(ae===null){K==null||K.row.remove(),D.delete(O),B=null;return}if(!K){B=null;const pe=Ne("div",{class:"toki-meter-fill"}),G=Ne("div",{class:"toki-meter"},[Ne("span",{text:Tn(j)}),Ne("div",{class:"toki-meter-track"},[pe])]);f.append(G),K={row:G,fill:pe},D.set(O,K)}K.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ae))*100)}%`},counter(O,j,ae){let K=I.get(O);if(ae===null){K==null||K.row.remove(),I.delete(O),B=null;return}if(!K){B=null;const pe=Ne("strong"),G=Ne("div",{class:"toki-counter"},[Ne("span",{text:Tn(j)}),pe]);d.append(G),K={row:G,value:pe},I.set(O,K)}K.value.textContent!==ae&&((K.value.textContent||"").length!==ae.length&&(B=null),K.value.textContent=Tn(ae))},say(O,j=4){m.textContent=Tn(O),m.hidden=!O,B=null,window.clearTimeout(k),O&&(k=window.setTimeout(()=>{m.hidden=!0,B=null},j*1e3))},crosshair(O){x.hidden=!O},canvas:u},ge=()=>{var O;ce.objective("");for(const j of[...D.keys()])ce.meter(j,"",null);for(const j of[...I.keys()])ce.counter(j,"",null);ce.say(""),ce.crosshair(!1),(O=u.getContext("2d"))==null||O.clearRect(0,0,u.width,u.height)};let he=a?"preview":"title",Ae=!1,Be={title:"",reason:"",results:[],newBest:!1};const ft=(O,j)=>typeof O=="string"||typeof O=="number"?String(O).replace(/\s+/g," ").trim().slice(0,j):"",Xe={renderer:M,audio:{ctx:z,out:L},hud:ce,owns:O=>HC.has(O)&&mn.owns(O),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(O,j){const ae=document.createElement("canvas");return ae.width=Math.max(1,Math.min(4096,Math.floor(O))),ae.height=Math.max(1,Math.min(4096,Math.floor(j))),ae},end(O){if(he!=="playing")return;he="ended",Ae=!!(O!=null&&O.won),$e.releaseAll(),Ee();const j=Math.max(0,Math.floor(me.snapshot().score||0)),ae=(Array.isArray(O==null?void 0:O.results)?O.results:[]).slice(0,6).map(pe=>({label:ft(pe==null?void 0:pe.label,24),value:ft(pe==null?void 0:pe.value,24)})).filter(pe=>pe.label&&pe.value),K=j>r;K&&(r=j,s()),Be={title:ft(O==null?void 0:O.title,40),reason:ft(O==null?void 0:O.reason,160),results:ae,newBest:K},mn.gameOver(j,Ae),ue("ended")},store:{get:O=>i[O],set(O,j){O.length>32||Object.keys(i).length>=16&&!(O in i)||(i[O]=typeof j=="string"?j.slice(0,120):j,s())}}};if(a){const O=(o.get("preview")||"").split(",").filter(Boolean);mn.setOwnedForPreview(O),p.hidden=!0;const j=new cm;j.background=new We(1645345),j.add(new yy(14673663,2105898,1.1));const ae=new gu(16777215,2.4);ae.position.set(3,5,4),ae.castShadow=!0,j.add(ae);const K=new gu(10467327,1.2);K.position.set(-4,2,-3),j.add(K);const pe=new Gt(new Fu(1.6,48),new In({color:2369070,roughness:.9}));pe.rotation.x=-Math.PI/2,pe.receiveShadow=!0,j.add(pe);const G=n.preview?n.preview(Xe,O):new qt,Y=new Qr().setFromObject(G),ve=Y.getSize(new X),De=Y.getCenter(new X),Ye=1.5/Math.max(ve.x,ve.y,ve.z,.001),at=new qt;G.position.sub(De),at.add(G),at.scale.setScalar(Ye),at.position.y=ve.y*Ye/2+.02,j.add(at);const st=new Zn(38,1,.1,50);st.position.set(2.1,1.5,2.6),st.lookAt(0,.7,0);const en=()=>{const Pt=e.clientWidth||1,Rt=e.clientHeight||1;M.setSize(Pt,Rt,!1),st.aspect=Pt/Rt,st.updateProjectionMatrix()};new ResizeObserver(en).observe(e),en();let Fn=0;const On=Pt=>{l||(at.rotation.y=Pt*6e-4),M.info.reset(),M.render(j,st),Fn+=1,mn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Fn,runSeconds:0,fps:0,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:!0,look:gc,audioPeak:0,camera:[st.position.x,st.position.y,st.position.z],yaw:0,pitch:0,device:"keyboard"}),Fn===3&&mn.ready(),window.requestAnimationFrame(On)};window.requestAnimationFrame(On);return}const Ce=FC.filter(O=>typeof n.actions[O]=="string"),$e=new BC({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{he==="playing"?et():he==="paused"&&Ze==="pause"&&it()},onTouch:()=>{mt=!0,Re()},onStick:O=>{y.hidden=!O,O&&(y.style.left=`${O.x}px`,y.style.top=`${O.y}px`,y.firstElementChild.style.transform=`translate(${O.dx}px, ${O.dy}px)`)}});for(const O of Ce){const j=Ne("button",{type:"button",class:`toki-touch toki-touch-${O}`,text:Tn(n.actions[O])}),ae=K=>pe=>{pe.preventDefault(),$e.setTouchAction(O,K)};j.addEventListener("pointerdown",ae(!0));for(const K of["pointerup","pointercancel","pointerleave"])j.addEventListener(K,ae(!1));S.append(j)}let oe=!1;const _e=()=>{var O;if($e.device==="keyboard")try{const j=c.requestPointerLock();(O=j==null?void 0:j.catch)==null||O.call(j,()=>{})}catch{}},Ee=()=>{document.pointerLockElement&&document.exitPointerLock(),oe=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?oe=!0:oe&&he==="playing"&&(oe=!1,et())}),document.addEventListener("visibilitychange",()=>{document.hidden&&he==="playing"&&et()}),c.addEventListener("pointerdown",O=>{window.focus(),he==="playing"&&O.pointerType==="mouse"&&_e()});const me=n.setup(Xe),we={};for(const O of n.options||[])we[O.id]=((ye=O.choices[0])==null?void 0:ye.id)??"";let Ke=0,Oe=0;const je=()=>{ge(),$e.releaseAll(),me.start({...we}),Ke=0,Oe=0,C=0,he="playing",ue(null),z.resume(),mn.gameplayStart(),_e(),U=!1,b=0},et=()=>{he==="playing"&&(he="paused",$e.releaseAll(),Ee(),z.suspend(),ue("pause"))},it=()=>{he==="paused"&&(he="playing",ue(null),z.resume(),_e())},H=()=>{ge(),he="title",z.resume(),ue("title")};mn.onPause(()=>et()),mn.onContinue(()=>{he!=="ended"||Ae||!_v||!me.resume||($e.releaseAll(),me.resume(),he="playing",ue(null),z.resume())}),window.addEventListener("keydown",O=>{O.code!=="Enter"||O.repeat||Ze!=="title"&&Ze!=="ended"&&Ze!=="pause"||(O.preventDefault(),Ze==="pause"?it():je())});const Mt=O=>{var j;O&&(window.parent===window||(j=navigator.userActivation)!=null&&j.hasBeenActive)&&O.focus({preventScroll:!0})};let Ze=null,mt=!1;function Re(){const O=mt&&Ze===null;S.hidden===O&&(B=null,J=!0),S.hidden=!O,w.hidden=!O}let vt="title";const Fe=(O,j,ae,K=!1)=>Ne("button",{id:O,type:"button",class:K?"toki-button toki-primary":"toki-button",text:j,onclick:ae}),qe=(O,j,ae,K)=>Ne("div",{class:"toki-field"},[Ne("span",{class:"toki-label",text:O}),Ne("div",{class:"toki-segmented",role:"group","aria-label":O},j.map(pe=>Ne("button",{type:"button",class:"toki-segment","aria-pressed":String(ae()===pe.id),text:pe.label,onclick:()=>{K(pe.id),ue(Ze)}})))]),R=(O,j,ae,K,pe,G)=>{const Y=Ne("input",{type:"range",min:j,max:ae,step:K,value:pe,"aria-label":O,oninput:()=>{G(Number(Y.value)),s()}});return Ne("label",{class:"toki-field"},[Ne("span",{class:"toki-label",text:O}),Y])},T=(O,j,ae)=>{const K=Ne("input",{type:"checkbox","aria-label":O,oninput:()=>{ae(K.checked),s()}});return K.checked=j,Ne("label",{class:"toki-field toki-toggle"},[Ne("span",{class:"toki-label",text:O}),K])},Z=()=>ym.length>0&&mn.hasStore()?Fe("toki-store","Store",()=>mn.openStore()):null;function ue(O){if(Ze=O,Re(),E.hidden=O===null,E.dataset.screen=O??"",p.hidden=he!=="playing"&&he!=="paused",B=null,O===null){E.replaceChildren(),Mt(c);return}let j;if(O==="title")j=Ne("div",{class:"toki-panel toki-title"},[Ne("h1",{text:Tn(n.title)}),Ne("p",{class:"toki-tagline",text:Tn(n.tagline)}),Ne("p",{class:"toki-briefing",text:Tn(n.briefing)}),...(n.options||[]).map(ae=>qe(Tn(ae.label),ae.choices.map(K=>({id:K.id,label:Tn(K.label)})),()=>we[ae.id],K=>{we[ae.id]=K})),Ne("div",{class:"toki-row"},[Fe("toki-play","Play",je,!0),Z(),Fe("toki-settings","Settings",()=>{vt="title",ue("settings")}),Fe("toki-controls","Controls",()=>{vt="title",ue("controls")})])]);else if(O==="pause")j=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Paused"}),Ne("div",{class:"toki-column"},[Fe("toki-resume","Resume",it,!0),Z(),Fe("toki-settings","Settings",()=>{vt="pause",ue("settings")}),Fe("toki-controls","Controls",()=>{vt="pause",ue("controls")}),Fe("toki-restart","Restart",je),Fe("toki-title","Quit to title",H)])]);else if(O==="ended"){const ae=Math.max(0,Math.floor(me.snapshot().score||0)),K=pe=>pe.toLocaleString("en-US");j=Ne("div",{class:`toki-panel toki-ended ${Ae?"toki-won":"toki-lost"}`},[Ne("p",{class:"toki-tagline",text:Ae?"Run complete":"Run over"}),Ne("h2",{text:Tn(Be.title)||(Ae?"You made it":"Not this time")}),Be.reason?Ne("p",{class:"toki-briefing",text:Tn(Be.reason)}):null,Ne("div",{class:"toki-scoreline"},[Ne("div",{class:"toki-score"},[Ne("span",{class:"toki-label",text:"Score"}),Ne("strong",{text:K(ae)})]),Ne("div",{class:"toki-score toki-best"},[Ne("span",{class:"toki-label",text:Be.newBest?"New best":"Best"}),Ne("strong",{text:K(Math.max(r,ae))})])]),Be.results.length?Ne("dl",{class:"toki-results"},Be.results.flatMap(pe=>[Ne("dt",{text:Tn(pe.label)}),Ne("dd",{text:Tn(pe.value)})])):null,Ne("div",{class:"toki-row"},[Fe("toki-again","Play again",je,!0),!Ae&&_v&&me.resume&&mn.hasContinue()?Fe("toki-continue","Continue",()=>mn.offerContinue()):null,Z(),Fe("toki-title","Title",H)])])}else if(O==="settings")j=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Settings"}),R("Volume",0,1,.05,t.volume,ae=>{t.volume=ae,L.gain.value=ae}),R("Look sensitivity",.2,3,.1,t.sensitivity,ae=>{t.sensitivity=ae}),T("Invert look up and down",t.invertY,ae=>{t.invertY=ae}),qe("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,ae=>{t.quality=ae,M.shadowMap.enabled=ae!=="low",P=1,U=!1,b=0,N(),s()}),T("Reduce motion",t.reducedMotion,ae=>{t.reducedMotion=ae}),Ne("div",{class:"toki-row"},[Fe("toki-back","Back",()=>ue(vt),!0)])]);else{const ae=[["Move",mv[0][1],"Left stick"],["Look",mv[1][1],"Right stick"],...Ce.map(K=>[n.actions[K],gv[K].keyboard,gv[K].controller]),["Pause","Esc or P","Start"]];j=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Controls"}),Ne("table",{class:"toki-table"},[Ne("thead",{},[Ne("tr",{},[Ne("th",{text:""}),Ne("th",{text:"Keyboard and mouse"}),Ne("th",{text:"Controller"})])]),Ne("tbody",{},ae.map(([K,pe,G])=>Ne("tr",{},[Ne("th",{text:K}),Ne("td",{text:pe}),Ne("td",{text:G})])))]),Ne("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ne("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ne("div",{class:"toki-row"},[Fe("toki-back","Back",()=>ue(vt),!0)])])}E.replaceChildren(j),E.scrollTop=0,Mt(j.querySelector(".toki-primary"))}const le=()=>{var ae;const O=e.clientWidth||1,j=e.clientHeight||1;N(),M.setSize(O,j,!1),me.camera.aspect=O/j,me.camera.updateProjectionMatrix(),u.width=O,u.height=j,B=null,J=!0,(ae=me.resize)==null||ae.call(me,O,j)};new ResizeObserver(le).observe(e),le();const Me=new X,be=new X;let ie=gc;const se=()=>{const O=me.scene,j={...gc,environment:O.environment!==null,fog:O.fog!==null,post:typeof me.render=="function"};return O.traverseVisible(ae=>{if(ae instanceof Ou){j.lights+=1,ae.castShadow&&(j.shadowLights+=1);return}if(!(ae instanceof Gt))return;j.meshes+=1,ae.castShadow&&(j.casters+=1);const K=Array.isArray(ae.material)?ae.material[0]:ae.material;K&&(K instanceof In?(j.lit+=1,(K.map||K.bumpMap||K.normalMap||K.roughnessMap)&&(j.textured+=1),(K.bumpMap||K.normalMap)&&(j.relief+=1),(j.environment||K.envMap)&&(j.reflecting+=1)):K instanceof ME||K instanceof SE||K instanceof wg?(j.lit+=1,(K.map||K.bumpMap||K.normalMap)&&(j.textured+=1),(K.bumpMap||K.normalMap)&&(j.relief+=1),!(K instanceof wg)&&K.envMap&&(j.reflecting+=1)):K instanceof Io?j.unlit+=1:j.custom+=1)}),j},xe=[];let F=performance.now(),re=0,ne=0;const Te=O=>{var De;const j=(O-F)/1e3;F=O;const ae=Math.min(Math.max(j,0),1/20);if(ne+=1,J){J=!1;const Ye=ce.layout();for(const at of fe)at(Ye)}he==="playing"?($e.beginFrame(ae),me.update(ae,$e),Ke+=1,Oe+=ae):(he==="title"||he==="ended")&&((De=me.idle)==null||De.call(me,ae)),M.info.reset(),me.render?me.render(M):M.render(me.scene,me.camera);const K=j>.25;he!=="paused"&&!K&&(xe.push(j),xe.length>90&&xe.shift());const pe=xe.reduce((Ye,at)=>Ye+at,0)/Math.max(1,xe.length),G=pe>0?1/pe:0;if(ne%6===0&&z.state==="running"){$.getFloatTimeDomainData(W);let Ye=0;for(let at=0;at<W.length;at+=1)Ye+=W[at]*W[at];C=Math.max(C,Math.sqrt(Ye/W.length))}if(K)re=0;else if(he!=="paused"&&xe.length>=45&&!U){if(b>0)G<b*1.1&&(U=!0,P=1,N(),xe.length=0),b=0,re=0;else if(re=G<50?re+j:0,re>1.5&&P>.5){const Ye=P===1;Ye&&(b=G),P=Math.max(.5,P*(Ye?.7:.85)),N(),re=0,xe.length=0}}(ne===2||ne%60===0)&&(ie=se());const Y=me.snapshot();me.camera.getWorldPosition(be),me.camera.getWorldDirection(Me);const ve={phase:he,score:Math.max(0,Math.floor(Y.score||0)),progress:Math.min(1,Math.max(0,Y.progress||0)),health:Math.min(1,Math.max(0,Y.health??1)),stats:Y.stats||{},tick:Ke,runSeconds:Oe,fps:G,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:M.shadowMap.enabled,look:ie,audioPeak:C,camera:[be.x,be.y,be.z],yaw:Math.atan2(Me.x,Me.z),pitch:Math.asin(Math.max(-1,Math.min(1,Me.y))),device:$e.device};mn.report(ve),ne===2&&mn.ready(),window.requestAnimationFrame(Te)};ue("title"),window.requestAnimationFrame(Te)}function XC(){const n=ma.useRef(null),e=ma.useRef(!1);return ma.useEffect(()=>{e.current||!n.current||(e.current=!0,WC(UC,n.current))},[]),Pv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}Dx(document.getElementById("root")).render(Pv.jsx(XC,{}));
