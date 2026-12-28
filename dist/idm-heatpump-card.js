function e(e,t,i,r){var o,s=arguments.length,a=s<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,i,r);else for(var n=e.length-1;n>=0;n--)(o=e[n])&&(a=(s<3?o(a):s>3?o(t,i,a):o(t,i))||a);return s>3&&a&&Object.defineProperty(t,i,a),a}"function"==typeof SuppressedError&&SuppressedError;const t=globalThis,i=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,r=Symbol(),o=new WeakMap;let s=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(i&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=o.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&o.set(t,e))}return e}toString(){return this.cssText}};const a=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[r+1],e[0]);return new s(i,e,r)},n=i?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new s("string"==typeof e?e:e+"",void 0,r))(t)})(e):e,{is:l,defineProperty:c,getOwnPropertyDescriptor:d,getOwnPropertyNames:p,getOwnPropertySymbols:h,getPrototypeOf:m}=Object,u=globalThis,f=u.trustedTypes,g=f?f.emptyScript:"",_=u.reactiveElementPolyfillSupport,b=(e,t)=>e,w={toAttribute(e,t){switch(t){case Boolean:e=e?g:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},v=(e,t)=>!l(e,t),y={attribute:!0,type:String,converter:w,reflect:!1,useDefault:!1,hasChanged:v};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=y){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(e,i,t);void 0!==r&&c(this.prototype,e,r)}}static getPropertyDescriptor(e,t,i){const{get:r,set:o}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){const s=r?.call(this);o?.call(this,t),this.requestUpdate(e,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??y}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const e=m(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const e=this.properties,t=[...p(e),...h(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(n(e))}else void 0!==e&&t.push(n(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,r)=>{if(i)e.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const i of r){const r=document.createElement("style"),o=t.litNonce;void 0!==o&&r.setAttribute("nonce",o),r.textContent=i.cssText,e.appendChild(r)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(void 0!==r&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:w).toAttribute(t,i.type);this._$Em=e,null==o?this.removeAttribute(r):this.setAttribute(r,o),this._$Em=null}}_$AK(e,t){const i=this.constructor,r=i._$Eh.get(e);if(void 0!==r&&this._$Em!==r){const e=i.getPropertyOptions(r),o="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:w;this._$Em=r;const s=o.fromAttribute(t,e.type);this[r]=s??this._$Ej?.get(r)??s,this._$Em=null}}requestUpdate(e,t,i,r=!1,o){if(void 0!==e){const s=this.constructor;if(!1===r&&(o=this[e]),i??=s.getPropertyOptions(e),!((i.hasChanged??v)(o,t)||i.useDefault&&i.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:r,wrapped:o},s){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),!0!==o||void 0!==s)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,r=this[t];!0!==e||this._$AL.has(t)||void 0===r||this.C(t,void 0,i,r)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[b("elementProperties")]=new Map,x[b("finalized")]=new Map,_?.({ReactiveElement:x}),(u.reactiveElementVersions??=[]).push("2.1.2");const $=globalThis,k=e=>e,A=$.trustedTypes,C=A?A.createPolicy("lit-html",{createHTML:e=>e}):void 0,T="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,E="?"+S,P=`<${E}>`,M=document,z=()=>M.createComment(""),I=e=>null===e||"object"!=typeof e&&"function"!=typeof e,R=Array.isArray,H="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,L=/-->/g,V=/>/g,F=RegExp(`>|${H}(?:([^\\s"'>=/]+)(${H}*=${H}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),W=/'/g,B=/"/g,U=/^(?:script|style|textarea|title)$/i,D=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),N=D(1),K=D(2),q=Symbol.for("lit-noChange"),j=Symbol.for("lit-nothing"),G=new WeakMap,Q=M.createTreeWalker(M,129);function Z(e,t){if(!R(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==C?C.createHTML(t):t}const Y=(e,t)=>{const i=e.length-1,r=[];let o,s=2===t?"<svg>":3===t?"<math>":"",a=O;for(let t=0;t<i;t++){const i=e[t];let n,l,c=-1,d=0;for(;d<i.length&&(a.lastIndex=d,l=a.exec(i),null!==l);)d=a.lastIndex,a===O?"!--"===l[1]?a=L:void 0!==l[1]?a=V:void 0!==l[2]?(U.test(l[2])&&(o=RegExp("</"+l[2],"g")),a=F):void 0!==l[3]&&(a=F):a===F?">"===l[0]?(a=o??O,c=-1):void 0===l[1]?c=-2:(c=a.lastIndex-l[2].length,n=l[1],a=void 0===l[3]?F:'"'===l[3]?B:W):a===B||a===W?a=F:a===L||a===V?a=O:(a=F,o=void 0);const p=a===F&&e[t+1].startsWith("/>")?" ":"";s+=a===O?i+P:c>=0?(r.push(n),i.slice(0,c)+T+i.slice(c)+S+p):i+S+(-2===c?t:p)}return[Z(e,s+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),r]};class J{constructor({strings:e,_$litType$:t},i){let r;this.parts=[];let o=0,s=0;const a=e.length-1,n=this.parts,[l,c]=Y(e,t);if(this.el=J.createElement(l,i),Q.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(r=Q.nextNode())&&n.length<a;){if(1===r.nodeType){if(r.hasAttributes())for(const e of r.getAttributeNames())if(e.endsWith(T)){const t=c[s++],i=r.getAttribute(e).split(S),a=/([.?@])?(.*)/.exec(t);n.push({type:1,index:o,name:a[2],strings:i,ctor:"."===a[1]?re:"?"===a[1]?oe:"@"===a[1]?se:ie}),r.removeAttribute(e)}else e.startsWith(S)&&(n.push({type:6,index:o}),r.removeAttribute(e));if(U.test(r.tagName)){const e=r.textContent.split(S),t=e.length-1;if(t>0){r.textContent=A?A.emptyScript:"";for(let i=0;i<t;i++)r.append(e[i],z()),Q.nextNode(),n.push({type:2,index:++o});r.append(e[t],z())}}}else if(8===r.nodeType)if(r.data===E)n.push({type:2,index:o});else{let e=-1;for(;-1!==(e=r.data.indexOf(S,e+1));)n.push({type:7,index:o}),e+=S.length-1}o++}}static createElement(e,t){const i=M.createElement("template");return i.innerHTML=e,i}}function X(e,t,i=e,r){if(t===q)return t;let o=void 0!==r?i._$Co?.[r]:i._$Cl;const s=I(t)?void 0:t._$litDirective$;return o?.constructor!==s&&(o?._$AO?.(!1),void 0===s?o=void 0:(o=new s(e),o._$AT(e,i,r)),void 0!==r?(i._$Co??=[])[r]=o:i._$Cl=o),void 0!==o&&(t=X(e,o._$AS(e,t.values),o,r)),t}class ee{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,r=(e?.creationScope??M).importNode(t,!0);Q.currentNode=r;let o=Q.nextNode(),s=0,a=0,n=i[0];for(;void 0!==n;){if(s===n.index){let t;2===n.type?t=new te(o,o.nextSibling,this,e):1===n.type?t=new n.ctor(o,n.name,n.strings,this,e):6===n.type&&(t=new ae(o,this,e)),this._$AV.push(t),n=i[++a]}s!==n?.index&&(o=Q.nextNode(),s++)}return Q.currentNode=M,r}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class te{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,r){this.type=2,this._$AH=j,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=X(this,e,t),I(e)?e===j||null==e||""===e?(this._$AH!==j&&this._$AR(),this._$AH=j):e!==this._$AH&&e!==q&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>R(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==j&&I(this._$AH)?this._$AA.nextSibling.data=e:this.T(M.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,r="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=J.createElement(Z(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(t);else{const e=new ee(r,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=G.get(e.strings);return void 0===t&&G.set(e.strings,t=new J(e)),t}k(e){R(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,r=0;for(const o of e)r===t.length?t.push(i=new te(this.O(z()),this.O(z()),this,this.options)):i=t[r],i._$AI(o),r++;r<t.length&&(this._$AR(i&&i._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=k(e).nextSibling;k(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ie{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,r,o){this.type=1,this._$AH=j,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=j}_$AI(e,t=this,i,r){const o=this.strings;let s=!1;if(void 0===o)e=X(this,e,t,0),s=!I(e)||e!==this._$AH&&e!==q,s&&(this._$AH=e);else{const r=e;let a,n;for(e=o[0],a=0;a<o.length-1;a++)n=X(this,r[i+a],t,a),n===q&&(n=this._$AH[a]),s||=!I(n)||n!==this._$AH[a],n===j?e=j:e!==j&&(e+=(n??"")+o[a+1]),this._$AH[a]=n}s&&!r&&this.j(e)}j(e){e===j?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class re extends ie{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===j?void 0:e}}class oe extends ie{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==j)}}class se extends ie{constructor(e,t,i,r,o){super(e,t,i,r,o),this.type=5}_$AI(e,t=this){if((e=X(this,e,t,0)??j)===q)return;const i=this._$AH,r=e===j&&i!==j||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,o=e!==j&&(i===j||r);r&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ae{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){X(this,e)}}const ne=$.litHtmlPolyfillSupport;ne?.(J,te),($.litHtmlVersions??=[]).push("3.3.3");const le=globalThis;class ce extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const r=i?.renderBefore??t;let o=r._$litPart$;if(void 0===o){const e=i?.renderBefore??null;r._$litPart$=o=new te(t.insertBefore(z(),e),e,void 0,i??{})}return o._$AI(e),o})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}}ce._$litElement$=!0,ce.finalized=!0,le.litElementHydrateSupport?.({LitElement:ce});const de=le.litElementPolyfillSupport;de?.({LitElement:ce}),(le.litElementVersions??=[]).push("4.2.2");const pe=e=>(t,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},he={attribute:!0,type:String,converter:w,reflect:!1,hasChanged:v},me=(e=he,t,i)=>{const{kind:r,metadata:o}=i;let s=globalThis.litPropertyMetadata.get(o);if(void 0===s&&globalThis.litPropertyMetadata.set(o,s=new Map),"setter"===r&&((e=Object.create(e)).wrapped=!0),s.set(i.name,e),"accessor"===r){const{name:r}=i;return{set(i){const o=t.get.call(this);t.set.call(this,i),this.requestUpdate(r,o,e,!0,i)},init(t){return void 0!==t&&this.C(r,void 0,e,t),t}}}if("setter"===r){const{name:r}=i;return function(i){const o=this[r];t.call(this,i),this.requestUpdate(r,o,e,!0,i)}}throw Error("Unsupported decorator location: "+r)};function ue(e){return(t,i)=>"object"==typeof i?me(e,t,i):((e,t,i)=>{const r=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),r?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}function fe(e){return ue({...e,state:!0,attribute:!1})}var ge,_e;!function(e){e.language="language",e.system="system",e.comma_decimal="comma_decimal",e.decimal_comma="decimal_comma",e.space_comma="space_comma",e.none="none"}(ge||(ge={})),function(e){e.language="language",e.system="system",e.am_pm="12",e.twenty_four="24"}(_e||(_e={}));const be=(e,t,i,r)=>{r=r||{},i=null==i?{}:i;const o=new Event(t,{bubbles:void 0===r.bubbles||r.bubbles,cancelable:Boolean(r.cancelable),composed:void 0===r.composed||r.composed});return o.detail=i,e.dispatchEvent(o),o};function we(e){if(void 0===e||isNaN(e))return"rgba(150, 165, 185, 0.4)";const t=[{temp:15,r:0,g:200,b:255},{temp:25,r:77,g:168,b:255},{temp:40,r:255,g:165,b:0},{temp:55,r:255,g:77,b:77}];if(e<=t[0].temp)return`rgb(${t[0].r}, ${t[0].g}, ${t[0].b})`;if(e>=t[t.length-1].temp){const e=t[t.length-1];return`rgb(${e.r}, ${e.g}, ${e.b})`}for(let i=0;i<t.length-1;i++){const r=t[i],o=t[i+1];if(e>=r.temp&&e<=o.temp){const t=(e-r.temp)/(o.temp-r.temp);return`rgb(${Math.round(r.r+t*(o.r-r.r))}, ${Math.round(r.g+t*(o.g-r.g))}, ${Math.round(r.b+t*(o.b-r.b))})`}}return"#4DA8FF"}function ve(e,t){if(t&&e?.states[t])return e.states[t].state}function ye(e,t){const i=ve(e,t);if(void 0===i||"unavailable"===i||"unknown"===i)return;const r=parseFloat(i);return isNaN(r)?void 0:r}function xe(e,t){const i=ve(e,t)?.toLowerCase();return"on"===i||"true"===i||"active"===i||"1"===i||"heating"===i||"cooling"===i}const $e=function(e,t,i,r){if(t)return e?.states[t]?t:void 0;const o=Object.keys(e?.states||{}).filter(e=>!r||e.split(".")[1]?.startsWith(r)),s=e=>{if(!r)return e;const t=e.indexOf(".");return`${e.slice(0,t+1)}${e.slice(t+1+r.length).replace(/^_+/,"")}`};for(const e of i)if("string"==typeof e){const t=o.find(t=>t===e||s(t)===e)||o.find(t=>t.includes(e)||s(t).includes(e));if(t)return t}else{const t=o.find(t=>e.test(t)||e.test(s(t)));if(t)return t}};function ke(e,t){const i=t.entities||{},r=t.entity_prefix?.trim().replace(/^[^.]*\./,""),o=(e,t,i)=>$e(e,t,i,r),s=o(e,i.flow_temp,[/sensor\.(idm_)?warmepumpe.*vorlauf/i,/sensor\.idm_.*flow_temp/i,"sensor.idm_warmepumpe_xero_warmepumpe_vorlauf"]),a=o(e,i.return_temp,[/sensor\.(idm_)?warmepumpe.*rucklauf/i,/sensor\.idm_.*return_temp/i,"sensor.idm_warmepumpe_xero_warmepumpe_rucklauf"]),n=o(e,i.thermal_power,[/sensor\.(idm_)?.*thermische_momentanleistung/i,/sensor\.(idm_)?.*thermal_power/i,"sensor.idm_warmepumpe_xero_thermische_momentanleistung"]),l=o(e,i.cop_current,["sensor.idm_warmepumpe_xero_jahresarbeitszahl_cop_momentan",/sensor\.(idm_)?.*cop_(momentan|current)/i,/sensor\.(idm_)?.*cop/i]),c=o(e,i.compressor,[/binary_sensor\.(idm_)?.*verdichter(_1)?/i,/sensor\.(idm_)?.*verdichter(_1)?/i,/binary_sensor\.(idm_)?.*compressor/i,"binary_sensor.idm_warmepumpe_xero_verdichter_1"]),d=[/^(fan|binary_sensor|sensor|switch)\.(idm_|warmepumpe_|heatpump_|heat_pump_).*(ventilator|luefter|luftungsventilator|fan)(_|$)/i];r&&d.push(/^(fan|binary_sensor|sensor|switch)\..*(ventilator|luefter|luftungsventilator|fan)(_|$)/i);const p=o(e,i.fan,d),h=o(e,i.outdoor_temp,[/sensor\.(idm_)?.*aussentemperatur/i,/sensor\.(idm_)?.*outdoor_temp/i,"sensor.idm_warmepumpe_xero_aussentemperatur"]),m=o(e,i.heat_request,[/binary_sensor\.(idm_)?.*heizanforderung/i,/sensor\.(idm_)?.*heizanforderung/i,"sensor.idm_warmepumpe_xero_heizanforderung"]),u=o(e,i.cool_request,[/binary_sensor\.(idm_)?.*kuhlanforderung/i,/sensor\.(idm_)?.*kuhlanforderung/i,"sensor.idm_warmepumpe_xero_kuhlanforderung"]),f=o(e,i.operating_mode,["select.idm_warmepumpe_xero_systembetriebsart",/select\.(idm_)?.*(system)?betriebsart/i,/select\.(idm_)?.*betriebsart/i,/sensor\.(idm_)?.*(system)?betriebsart(_wp)?/i,/sensor\.(idm_)?.*betriebsart(_wp)?/i,"sensor.idm_warmepumpe_xero_betriebsart_wp"]),g=o(e,i.dhw_temp_top,[/sensor\.(warmwasser_)?warmwasser_oben/i,/sensor\.idm_.*dhw_temp_top/i,"sensor.warmwasser_warmwasser_oben"]),_=o(e,i.dhw_temp_bottom,[/sensor\.(warmwasser_)?warmwasser_unten/i,/sensor\.idm_.*dhw_temp_bottom/i,"sensor.warmwasser_warmwasser_unten"]),b=o(e,i.dhw_target_temp,[/sensor\.(warmwasser_)?warmwasser_sollwert/i,/water_heater\..*/i,"sensor.warmwasser_warmwasser_sollwert"]),w=o(e,i.dhw_request,[/binary_sensor\.(warmwasser_)?warmwasseranforderung/i,/sensor\.(warmwasser_)?warmwasseranforderung/i,"binary_sensor.warmwasser_warmwasseranforderung"]),v=o(e,i.dhw_boost,["switch.idm_warmepumpe_xero_einmalige_ww_anforderung",/switch\.(idm_)?.*einmalige_ww_anforderung/i,/switch\.(idm_)?.*(einmalige_)?warmwasser(anforderung|ladung)/i,/switch\.(idm_)?.*dhw_boost/i,/switch\.(idm_)?.*dhw_one_time/i,/button\.(idm_)?.*einmalige_ww_anforderung/i]),y=o(e,i.dhw_mode,[/sensor\.(warmwasser_)?betriebsart(_ww)?/i,/water_heater\.warmwasser.*/i]),x=o(e,i.hk_a_flow_temp,[/sensor\.heizkreis_a_vorlauftemperatur(_hk_a)?/i,/sensor\.heizkreis_1_vorlauftemperatur/i,/sensor\.idm_.*hk_a_flow/i,"sensor.heizkreis_a_vorlauftemperatur_hk_a"]),$=o(e,i.hk_a_target_flow,[/sensor\.heizkreis_a_sollvorlauf(temperatur)?(_hk_a)?/i,/sensor\.heizkreis_1_sollvorlauf/i,"sensor.heizkreis_a_sollvorlauftemperatur_hk_a"]),k=o(e,i.hk_a_room_temp,[/sensor\.heizkreis_a_raumtemperatur(_hk_a)?/i,/sensor\.heizkreis_1_raumtemperatur/i,"sensor.heizkreis_a_raumtemperatur_hk_a"]),A=o(e,i.hk_a_mode,[/sensor\.heizkreis_a_betriebsart/i,/climate\.heizkreis_a/i]),C=o(e,i.hk_b_flow_temp,[/sensor\.heizkreis_b_vorlauftemperatur(_hk_b)?/i,/sensor\.heizkreis_2_vorlauftemperatur/i]),T=o(e,i.pump_source_m15,[/sensor\.(idm_)?.*warmequellenpumpe(_m15)?/i,/binary_sensor\.(idm_)?.*warmequellenpumpe(_m15)?/i,"sensor.idm_warmepumpe_xero_warmequellenpumpe_m15"]),S=o(e,i.pump_charge_m73,[/sensor\.(idm_)?.*ladepumpe(_m73)?/i,/binary_sensor\.(idm_)?.*ladepumpe(_m73)?/i,"sensor.idm_warmepumpe_xero_ladepumpe_m73"]),E=o(e,i.pump_circulation_m64,[/sensor\.(idm_)?.*zirkulationspumpe(_m64)?/i,/binary_sensor\.(idm_)?.*zirkulationspumpe(_m64)?/i,"sensor.idm_warmepumpe_xero_zirkulationspumpe_m64"]),P=o(e,i.electrical_power,[/sensor\.(idm_)?.*elektrische_leistungsaufnahme(_warmepumpe)?/i,/sensor\.(idm_)?.*leistungsaufnahme(_warmepumpe)?/i,/sensor\.(idm_)?.*elektrische_leistung/i,/sensor\.(idm_)?.*elektrische_momentanleistung/i,/sensor\.(idm_)?.*aufnahmeleistung/i,/sensor\.(idm_)?.*electrical_power/i,/sensor\.(idm_)?.*power_input/i,"sensor.idm_warmepumpe_xero_elektrische_leistungsaufnahme_warmepumpe","sensor.idm_warmepumpe_xero_elektrische_momentanleistung","sensor.idm_warmepumpe_xero_aufnahmeleistung"]),M=o(e,i.pv_production,["sensor.idm_warmepumpe_xero_pv_produktion",/sensor\.(idm_)?.*pv_produktion/i,/sensor\.(idm_)?.*pv_erzeugung/i,/sensor\.(idm_)?.*pv_leistung/i,/sensor\.pv_power/i,/sensor\.solar_power/i,"sensor.idm_warmepumpe_xero_pv_leistung","sensor.pv_leistung"]),z=o(e,i.electric_heater_power,[/sensor\.(zusatzwarmeerzeuger_)?e_heizstab_leistung/i,/sensor\.(idm_)?.*electric_heater/i,"sensor.zusatzwarmeerzeuger_e_heizstab_leistung"]),I=o(e,i.pv_surplus,[/sensor\.(idm_)?.*pv_uberschuss/i,/sensor\.pv_surplus/i,"sensor.idm_warmepumpe_xero_pv_uberschuss"]),R=o(e,i.battery_soc,[/sensor\.(idm_)?.*batterie_soc/i,/sensor\.battery_soc/i,"sensor.idm_warmepumpe_xero_batterie_soc"]),H=o(e,i.heat_produced_today,[/sensor\.(idm_)?.*warmemenge.*heute/i,/sensor\.(idm_)?.*heat_energy.*today/i]),O=o(e,i.heating_percentage,[/sensor\.(idm_)?.*heizen_prozent/i]),L=o(e,i.cooling_percentage,[/sensor\.(idm_)?.*kuhlen_prozent/i]),V=o(e,i.dhw_percentage,[/sensor\.(idm_)?.*warmwasser_prozent/i]),F=o(e,i.defrost_percentage,[/sensor\.(idm_)?.*abtauen_prozent/i]),W=ye(e,s),B=ye(e,a),U=ye(e,h),D=ye(e,l),N=t=>{const i=ye(e,t);if(void 0===i||!t)return;const r=e.states[t]?.attributes?.unit_of_measurement;return"W"===r?i/1e3:i},K=N(n),q=N(P),j=void 0!==q?q:void 0!==K&&void 0!==D&&D>0?parseFloat((K/D).toFixed(2)):void 0,G=void 0===q&&void 0!==j,Q=N(M),Z=ve(e,c),Y=void 0!==Z&&"unknown"!==Z&&"unavailable"!==Z?xe(e,c):void 0!==K&&K>.5,J=ve(e,p),X=void 0===J||"unknown"===J||"unavailable"===J,ee=X?Y:xe(e,p)||(ye(e,p)??0)>0,te=xe(e,m),ie=xe(e,u),re=ye(e,g),oe=ye(e,_),se=b?.startsWith("water_heater.")?e.states[b]?.attributes?.temperature:ye(e,b),ae=xe(e,w),ne=xe(e,v),le=ve(e,T),ce=xe(e,T)||parseFloat(le||"0")>0,de=ve(e,S),pe=xe(e,S)||parseFloat(de||"0")>0,he=ve(e,E),me=xe(e,E)||parseFloat(he||"0")>0,ue=ye(e,z),fe=void 0!==ue&&z&&"kW"===e.states[z]?.attributes?.unit_of_measurement?1e3*ue:ue,ge=void 0!==fe&&fe>0,_e=N(I),be=ye(e,R),ke=[],Ae=void 0!==t.room_entities?t.room_entities:Object.keys(e?.states||{}).filter(e=>{const[t,i]=e.split(".");if(r&&!i?.startsWith(r))return!1;const o=r?i.slice(r.length).replace(/^_+/,""):i;return"climate"===t&&(o.startsWith("zonenmodul_")||o.startsWith("idm_zone_"))||"sensor"===t&&o.startsWith("zonenmodul_raum_")});for(const i of Ae){const r=e?.states[i];if(!r)continue;const o=t.room_names?.[i]?.trim(),s=(r.attributes?.friendly_name||i.replace(/^(climate|sensor)\./,"").replace(/_/g," ")).replace(/Zonenmodul\s*/i,"").replace(/Klimagerät\s*/i,"").trim(),a=o||s,n=r.attributes?.current_temperature??ye(e,i),l=r.attributes?.temperature;let c=r.attributes?.current_humidity;if(void 0===c){const t=i.replace(/^(climate|sensor)\./,""),r=s.toLowerCase().replace(/\s+/g,"_"),o=Object.keys(e?.states||{}).find(e=>(e.includes(t)||r&&e.includes(r))&&(e.includes("feuchtigkeit")||e.includes("humidity")||e.includes("feuchte")));o&&(c=ye(e,o))}const d=r.attributes?.hvac_action;let p="idle",h="grey";"off"===r.state?p="off":"heating"===d||!d&&void 0!==n&&void 0!==l&&n<l&&te?(p="heating",h="orange"):("cooling"===d||!d&&void 0!==n&&void 0!==l&&n>l&&ie)&&(p="cooling",h="blue"),ke.push({entity_id:i,name:a,current_temp:n,target_temp:l,humidity:c,hvac_mode:r.state,action:p,status_color:h})}let Ce="generic";return s?.includes("xero")||Object.keys(e?.states||{}).some(e=>e.includes("idm_warmepumpe_xero"))?Ce="xerolux":Object.keys(e?.states||{}).some(e=>e.includes("idm_heatpump"))?Ce="kodebach":t.entities&&Object.keys(t.entities).length>0&&(Ce="manual"),{outdoorTemp:U,flowTemp:W,returnTemp:B,flowTempColor:we(W),returnTempColor:we(B),copCurrent:D,thermalPower:K,electricalPower:j,electricalPowerCalculated:G,compressorActive:Y,fanActive:ee,fanInferred:X,heatRequest:te,coolRequest:ie,operatingMode:ve(e,f)||(te?"heating":ie?"cooling":"idle"),dhwTempTop:re,dhwTempBottom:oe,dhwTargetTemp:se,dhwRequest:ae,dhwBoost:ne,dhwMode:ve(e,y)||"auto",dhwColorTop:we(re),dhwColorBottom:we(oe),hkA:{name:"HK A",flowTemp:ye(e,x)??W,targetFlow:ye(e,$),roomTemp:ye(e,k),mode:ve(e,A)||"auto",active:!0,flowColor:we(ye(e,x)??W)},hkB:C?{name:"HK B",flowTemp:ye(e,C),mode:"auto",active:!0,flowColor:we(ye(e,C))}:void 0,pumpSourceM15:{active:ce,value:le},pumpChargeM73:{active:pe,value:de},pumpCirculationM64:{active:me,value:he},electricHeaterPower:fe,electricHeaterActive:ge,pvSurplus:_e,pvProduction:Q,batterySoc:be,heatProducedToday:ye(e,H),heatingPercentage:ye(e,O),coolingPercentage:ye(e,L),dhwPercentage:ye(e,V),defrostPercentage:ye(e,F),inverterFrequency:ye(e,o(e,i.inverter_frequency,[/inverter_frequenz/i,/inverter_frequency/i])),highPressure:ye(e,o(e,i.high_pressure,[/hochdruck/i,/high_pressure/i])),lowPressure:ye(e,o(e,i.low_pressure,[/niederdruck/i,/low_pressure/i])),evaporatorTemp:ye(e,o(e,i.evaporator_temp,[/verdampfer/i,/evaporator/i])),condenserTemp:ye(e,o(e,i.condenser_temp,[/verflussiger/i,/condenser/i])),hasErrors:!1,rooms:ke,detectedIntegration:Ce,entityIds:{outdoorTemp:h,flowTemp:s,returnTemp:a,copCurrent:l,thermalPower:n,electricalPower:P,compressor:c,fan:p,heatRequest:m,coolRequest:u,operatingMode:f,dhwTempTop:g,dhwTempBottom:_,dhwTargetTemp:b,dhwRequest:w,dhwBoost:v,dhwMode:y,hkAFlow:x,hkATargetFlow:$,hkARoomTemp:k,hkAMode:A,pumpSourceM15:T,pumpChargeM73:S,pumpCirculationM64:E,electricHeater:z,pvSurplus:I,pvProduction:M,batterySoc:R,heatProducedToday:H,heatingPercentage:O,coolingPercentage:L,dhwPercentage:V,defrostPercentage:F}}}const Ae=a`
  :host {
    --idm-primary: #0084ff;
    --idm-accent-warm: #ffa500;
    --idm-accent-hot: #ff4d4d;
    --idm-accent-cool: #4da8ff;
    --idm-accent-cold: #00c8ff;
    --idm-bg-glass: rgba(18, 26, 38, 0.75);
    --idm-bg-glass-card: rgba(255, 255, 255, 0.05);
    --idm-border-glass: rgba(255, 255, 255, 0.12);
    --idm-text-primary: var(--primary-text-color, #ffffff);
    --idm-text-secondary: var(--secondary-text-color, rgba(255, 255, 255, 0.65));
    --idm-text-muted: rgba(255, 255, 255, 0.45);
    --idm-success: #10b981;
    --idm-warning: #f59e0b;
    --idm-danger: #ef4444;
    --idm-radius-lg: 16px;
    --idm-radius-md: 12px;
    --idm-radius-sm: 8px;
    --idm-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
    --idm-glow: 0 0 15px rgba(0, 132, 255, 0.5);
    font-family: var(--ha-card-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif);
    display: block;
  }

  ha-card {
    background: var(--ha-card-background, var(--idm-bg-glass));
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--ha-card-border-color, var(--idm-border-glass));
    border-radius: var(--ha-card-border-radius, var(--idm-radius-lg));
    box-shadow: var(--ha-card-box-shadow, var(--idm-shadow));
    color: var(--idm-text-primary);
    overflow: hidden;
    position: relative;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  ha-card[data-theme="dark"] {
    --idm-bg-glass: #101c2a;
    --idm-bg-glass-card: rgba(255, 255, 255, 0.07);
    --ha-card-background: #101c2a;
    --idm-text-primary: #f1f5f9;
    --idm-text-secondary: #b9c9d9;
  }
  ha-card[data-theme="glass"] {
    --ha-card-background: rgba(18, 26, 38, 0.85);
    --idm-text-primary: #f1f5f9;
    --idm-text-secondary: #b9c9d9;
  }
  ha-card[data-theme="light"] {
    --ha-card-background: #f5f8fc;
    --idm-bg-glass-card: rgba(15, 23, 42, 0.06);
    --idm-border-glass: rgba(15, 23, 42, 0.18);
    --idm-text-primary: #17283b;
    --idm-text-secondary: #40546b;
    --idm-text-muted: #526579;
  }
  ha-card[data-theme="light"] .energy-dashboard,
  ha-card[data-theme="light"] .view-tabs { background: rgba(15, 23, 42, 0.06); }
  ha-card[data-theme="light"] .view-tab.active { background: #dce8f4; color: #17283b; }
  ha-card[data-theme="light"] .compact-view .telemetry-row { background: #e6edf5 !important; }

  .card-container {
    container-type: inline-size;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    box-sizing: border-box;
  }

  /* Header Section */
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--idm-border-glass);
  }

  .header-title-group {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .header-icon {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: linear-gradient(135deg, #0084ff 0%, #00d2ff 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 12px rgba(0, 132, 255, 0.6);
  }

  .header-icon svg {
    width: 18px;
    height: 18px;
    fill: #ffffff;
  }

  .header-title {
    font-size: 1.15rem;
    font-weight: 600;
    letter-spacing: 0.3px;
    color: var(--idm-text-primary);
    margin: 0;
  }

  .header-subtitle {
    font-size: 0.75rem;
    color: var(--idm-text-secondary);
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .status-badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.15);
  }

  .status-badge.heating {
    background: rgba(255, 165, 0, 0.15);
    border-color: rgba(255, 165, 0, 0.4);
    color: #ffa500;
    box-shadow: 0 0 10px rgba(255, 165, 0, 0.2);
  }

  .status-badge.cooling {
    background: rgba(0, 200, 255, 0.15);
    border-color: rgba(0, 200, 255, 0.4);
    color: #00c8ff;
    box-shadow: 0 0 10px rgba(0, 200, 255, 0.2);
  }

  .status-badge.dhw {
    background: rgba(255, 77, 77, 0.15);
    border-color: rgba(255, 77, 77, 0.4);
    color: #ff4d4d;
    box-shadow: 0 0 10px rgba(255, 77, 77, 0.2);
  }

  .status-badge.idle {
    background: rgba(16, 185, 129, 0.15);
    border-color: rgba(16, 185, 129, 0.4);
    color: #10b981;
  }

  .status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    animation: pulseDot 1.8s infinite ease-in-out;
  }
  ha-card[data-animations="off"] .status-dot { animation: none; }

  /* View Switcher */
  .view-tabs {
    display: flex;
    background: rgba(0, 0, 0, 0.25);
    border-radius: 8px;
    padding: 2px;
    border: 1px solid var(--idm-border-glass);
  }

  .view-tab {
    padding: 4px 10px;
    font-size: 0.75rem;
    font-weight: 500;
    border-radius: 6px;
    cursor: pointer;
    background: transparent;
    border: none;
    color: var(--idm-text-secondary);
    transition: all 0.2s ease;
  }

  .view-tab:hover {
    color: var(--idm-text-primary);
  }

  .view-tab.active {
    background: rgba(255, 255, 255, 0.15);
    color: #ffffff;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  }

  /* Quick Stats Header Bar */
  .quick-stats-bar {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
    gap: 8px;
  }

  .clickable {
    cursor: pointer;
    user-select: none;
    transition: transform 0.15s cubic-bezier(0.4, 0, 0.2, 1), filter 0.15s ease, border-color 0.15s ease;
  }

  .clickable:hover {
    transform: translateY(-2px);
    filter: brightness(1.2);
    border-color: rgba(255, 255, 255, 0.35) !important;
  }

  .clickable:active {
    transform: translateY(0);
    filter: brightness(0.95);
  }

  .svg-clickable {
    cursor: pointer;
    transition: filter 0.2s ease, opacity 0.2s ease;
  }

  .svg-clickable:hover {
    filter: drop-shadow(0 0 10px rgba(0, 200, 255, 0.8)) brightness(1.25);
  }

  .svg-clickable:active {
    opacity: 0.8;
  }

  .stat-pill {
    background: var(--idm-bg-glass-card);
    border: 1px solid var(--idm-border-glass);
    border-radius: var(--idm-radius-md);
    padding: 8px 12px;
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
  }

  .stat-pill .label {
    font-size: 0.7rem;
    color: var(--idm-text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .stat-pill .value-row {
    display: flex;
    align-items: baseline;
    gap: 4px;
    margin-top: 2px;
  }

  .stat-pill .value {
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--idm-text-primary);
  }

  .stat-pill .unit {
    font-size: 0.75rem;
    color: var(--idm-text-muted);
  }

  /* Hydraulic SCADA Container */
  .scada-container {
    position: relative;
    width: 100%;
    border-radius: var(--idm-radius-md);
    background: radial-gradient(circle at 50% 50%, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.9) 100%);
    border: 1px solid var(--idm-border-glass);
    padding: 12px;
    box-sizing: border-box;
    overflow: hidden;
  }

  .scada-svg {
    width: 100%;
    height: auto;
    display: block;
    filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.4));
  }

  /* SVG Animations & Effects */
  .flow-pipe {
    fill: none;
    stroke-width: 5;
    stroke-linecap: round;
    stroke-linejoin: round;
    transition: stroke 0.6s ease;
  }

  .flow-pipe-bg {
    fill: none;
    stroke: rgba(255, 255, 255, 0.08);
    stroke-width: 7;
    stroke-linecap: round;
  }

  .flow-particles {
    fill: none;
    stroke-width: 3;
    stroke-linecap: round;
    stroke-dasharray: 4, 12;
    animation: flowParticles 1.2s linear infinite;
  }

  .flow-particles.reverse {
    animation: flowParticlesReverse 1.2s linear infinite;
  }

  .flow-particles.fast {
    animation-duration: 0.7s;
  }

  .flow-particles.slow {
    animation-duration: 2s;
  }

  @keyframes flowParticles {
    from {
      stroke-dashoffset: 32;
    }
    to {
      stroke-dashoffset: 0;
    }
  }

  @keyframes flowParticlesReverse {
    from {
      stroke-dashoffset: 0;
    }
    to {
      stroke-dashoffset: 32;
    }
  }

  /* Rotating Pump Impeller */
  .rotating-pump, .rotating-fan, .rotating-compressor {
    transform-box: fill-box;
    transform-origin: center;
    animation: rotatePump 2s linear infinite;
  }
  .rotating-fan { animation-duration: 1.2s; }
  .rotating-compressor { animation-duration: 1.4s; }

  .pump-glow {
    filter: drop-shadow(0 0 8px rgba(0, 200, 255, 0.8));
  }

  @keyframes rotatePump {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  /* Rotating Compressor */
  .scada-actions { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
  .scada-scroll-hint { display: none; color: var(--idm-text-secondary); font-size: 0.75rem; }
  .action-error { color: #b91c1c; background: #fee2e2; border-radius: 8px; padding: 8px 12px; }
  .dhw-boost {
    min-height: 44px;
    padding: 8px 14px;
    color: var(--idm-text-primary);
    background: rgba(255, 165, 0, 0.15);
    border: 1px solid rgba(255, 165, 0, 0.6);
    border-radius: 8px;
    cursor: pointer;
    font: inherit;
  }

  @container (max-width: 600px) {
    .scada-container { overflow-x: auto; overscroll-behavior-x: contain; }
    .scada-svg { min-width: 760px; }
    .scada-scroll-hint { display: inline; }
  }
  .electric-pulse {
    animation: electricPulse 1.2s ease-in-out infinite;
  }

  @keyframes electricPulse {
    0% {
      opacity: 0.3;
      stroke-width: 2;
    }
    50% {
      opacity: 1;
      stroke-width: 4;
      filter: drop-shadow(0 0 6px #00d2ff);
    }
    100% {
      opacity: 0.3;
      stroke-width: 2;
    }
  }

  /* Heating Rod Glow */
  .heater-glow {
    animation: heaterGlow 1.5s ease-in-out infinite alternate;
  }

  @keyframes heaterGlow {
    0% {
      filter: drop-shadow(0 0 4px rgba(255, 77, 77, 0.5));
      opacity: 0.7;
    }
    100% {
      filter: drop-shadow(0 0 16px rgba(255, 77, 77, 1));
      opacity: 1;
    }
  }

  /* Hot Water Tank Wave Animation */
  .tank-wave {
    animation: waterWave 3s ease-in-out infinite alternate;
  }

  @keyframes waterWave {
    0% {
      transform: translateY(0) scaleY(1);
    }
    100% {
      transform: translateY(-2px) scaleY(1.02);
    }
  }

  @keyframes pulseDot {
    0% {
      transform: scale(0.9);
      opacity: 0.7;
    }
    50% {
      transform: scale(1.3);
      opacity: 1;
    }
    100% {
      transform: scale(0.9);
      opacity: 0.7;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .rotating-pump, .rotating-fan, .rotating-compressor, .flow-particles, .flow-particles.reverse, .heater-glow, .status-dot {
      animation: none;
    }
  }

  /* Room Tiles Section */
  .rooms-section {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .section-title {
    font-size: 0.85rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    color: var(--idm-text-secondary);
    margin: 0;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .rooms-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
    gap: 8px;
  }

  .room-tile {
    background: var(--idm-bg-glass-card);
    border: 1px solid var(--idm-border-glass);
    border-radius: var(--idm-radius-md);
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    position: relative;
    overflow: hidden;
    transition: transform 0.2s ease, border-color 0.2s ease;
  }

  .room-tile:hover {
    transform: translateY(-2px);
    border-color: rgba(255, 255, 255, 0.25);
  }

  .room-tile.heating {
    border-left: 3px solid var(--idm-accent-warm);
    background: linear-gradient(135deg, rgba(255, 165, 0, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%);
  }

  .room-tile.cooling {
    border-left: 3px solid var(--idm-accent-cold);
    background: linear-gradient(135deg, rgba(0, 200, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%);
  }

  .room-tile.idle {
    border-left: 3px solid rgba(255, 255, 255, 0.2);
  }

  .room-name {
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--idm-text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .room-temp-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }

  .room-temp {
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--idm-text-primary);
  }

  .room-target {
    font-size: 0.75rem;
    color: var(--idm-text-muted);
  }

  .room-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.7rem;
    color: var(--idm-text-secondary);
    margin-top: 4px;
    padding-top: 4px;
    border-top: 1px solid rgba(255, 255, 255, 0.06);
  }

  .room-humidity {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-size: 0.72rem;
    font-weight: 600;
    color: #38bdf8;
    background: rgba(56, 189, 248, 0.12);
    padding: 1px 5px;
    border-radius: 4px;
    border: 1px solid rgba(56, 189, 248, 0.25);
  }

  .room-mode-tag {
    font-size: 0.65rem;
    text-transform: capitalize;
    font-weight: 500;
  }

  /* Energy Bar & KPIs */
  .energy-dashboard {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));
    gap: 8px;
    background: rgba(0, 0, 0, 0.2);
    border-radius: var(--idm-radius-md);
    padding: 10px;
    border: 1px solid var(--idm-border-glass);
  }

  .energy-kpi {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .energy-kpi .kpi-label {
    font-size: 0.65rem;
    color: var(--idm-text-muted);
    text-transform: uppercase;
  }

  .energy-kpi .kpi-value {
    font-size: 1rem;
    font-weight: 700;
    color: var(--idm-text-primary);
    margin-top: 2px;
  }

  /* Compact View */
  .compact-view {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .compact-main-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
  }

  .compact-temps {
    display: flex;
    gap: 16px;
  }

  .temp-gauge-item {
    display: flex;
    flex-direction: column;
  }

  /* Expert View Grid */
  .expert-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 12px;
  }

  .expert-card {
    background: var(--idm-bg-glass-card);
    border: 1px solid var(--idm-border-glass);
    border-radius: var(--idm-radius-md);
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .expert-card-title {
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--idm-accent-cool);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    padding-bottom: 4px;
    display: flex;
    justify-content: space-between;
  }

  .telemetry-row {
    display: flex;
    justify-content: space-between;
    font-size: 0.75rem;
    padding: 2px 0;
  }

  .telemetry-label {
    color: var(--idm-text-secondary);
  }

  .telemetry-value {
    font-weight: 600;
    color: var(--idm-text-primary);
  }

  /* Responsive Adjustments */
  @media (max-width: 600px) {
    .card-container {
      padding: 12px;
      gap: 12px;
    }
    .header-title {
      font-size: 1rem;
    }
    .rooms-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
`;var Ce={title:"IDM Wärmepumpe",status:"Status",heating:"Heizen",cooling:"Kühlen",dhw:"Warmwasser",idle:"Bereit",off:"Aus",defrost:"Abtauen",auto:"Automatik",manual:"Manuell",eco:"Eco",standby:"Standby",active:"Aktiv",inactive:"Inaktiv",not_available:"N/V",cop:"COP",power:"Leistung",thermal:"Thermisch",electrical:"Elektrisch",outdoor:"Außen",flow:"Vorlauf",return:"Rücklauf",target:"Soll",room:"Raum"},Te={system:"Hydraulik",compact:"Kompakt",expert:"Diagnose"},Se={heat_pump:"Wärmepumpe",heat_source:"Wärmequelle",dhw_tank:"Warmwasserspeicher",heating_circuits:"Heizkreise",zones:"Einzelraumregelung",energy:"Energie & PV",diagnostics:"Experten-Telemetrie"},Ee={compressor:"Verdichter",source_pump:"Quellenpumpe M15",charge_pump:"Ladepumpe M73",circulation_pump:"Zirkulation M64",heating_rod:"E-Heizstab",pv_surplus:"PV-Überschuss",battery:"Batterie",tank_top:"Speicher Oben",tank_bottom:"Speicher Unten",air_intake:"Zuluft / Quelle"},Pe={today_heat:"Wärme Heute",heating_hours:"Heizanteil",cooling_hours:"Kühlanteil",dhw_hours:"WW-Anteil",defrost_hours:"Abtauanteil",frequency:"Frequenz",high_pressure:"Hochdruck",low_pressure:"Niederdruck"},Me={general:"Allgemein",entities:"Manuelle Entitäten",view_mode:"Standard-Ansicht",theme_mode:"Theme",show_rooms:"Räume anzeigen",show_pv:"PV / Solar anzeigen",show_battery:"Batterie anzeigen",show_animation:"Partikel-Animationen aktivieren",show_energy_bar:"Energie-Leiste anzeigen",flow_speed:"Animationsgeschwindigkeit"},ze={common:Ce,views:Te,sections:Se,components:Ee,metrics:Pe,editor:Me},Ie={title:"IDM Heat Pump",status:"Status",heating:"Heating",cooling:"Cooling",dhw:"Hot Water",idle:"Ready",off:"Off",defrost:"Defrost",auto:"Auto",manual:"Manual",eco:"Eco",standby:"Standby",active:"Active",inactive:"Inactive",not_available:"N/A",cop:"COP",power:"Power",thermal:"Thermal",electrical:"Electrical",outdoor:"Outdoor",flow:"Supply",return:"Return",target:"Target",room:"Room"},Re={system:"Hydraulics",compact:"Compact",expert:"Diagnostics"},He={heat_pump:"Heat Pump",heat_source:"Heat Source",dhw_tank:"Hot Water Tank",heating_circuits:"Heating Circuits",zones:"Zone Modules & Rooms",energy:"Energy & Solar",diagnostics:"Expert Diagnostics"},Oe={compressor:"Compressor",source_pump:"Source Pump M15",charge_pump:"Charge Pump M73",circulation_pump:"Circulation M64",heating_rod:"Immersion Heater",pv_surplus:"PV Surplus",battery:"Battery",tank_top:"Tank Top",tank_bottom:"Tank Bottom",air_intake:"Air Intake / Source"},Le={today_heat:"Heat Today",heating_hours:"Heating Ratio",cooling_hours:"Cooling Ratio",dhw_hours:"DHW Ratio",defrost_hours:"Defrost Ratio",frequency:"Frequency",high_pressure:"High Pressure",low_pressure:"Low Pressure"},Ve={general:"General",entities:"Manual Entities",view_mode:"Default View",theme_mode:"Theme",show_rooms:"Show Rooms",show_pv:"Show PV / Solar",show_battery:"Show Battery",show_animation:"Enable Flow Animations",show_energy_bar:"Show Energy Bar",flow_speed:"Animation Speed"},Fe={common:Ie,views:Re,sections:He,components:Oe,metrics:Le,editor:Ve};const We={de:Object.freeze({__proto__:null,common:Ce,components:Ee,default:ze,editor:Me,metrics:Pe,sections:Se,views:Te}),en:Object.freeze({__proto__:null,common:Ie,components:Oe,default:Fe,editor:Ve,metrics:Le,sections:He,views:Re})};function Be(e,t="",i="",r){const o=localStorage.getItem("selectedLanguage")||"de";let s;try{s=e.split(".").reduce((e,t)=>e[t],We[o])}catch(e){s=void 0}if(void 0===s)try{s=e.split(".").reduce((e,t)=>e[t],We.de)}catch(e){s=void 0}if(void 0===s)try{s=e.split(".").reduce((e,t)=>e[t],We.en)}catch(e){s=void 0}return void 0===s?e:(""!==t&&""!==i&&(s=s.replace(t,i)),s)}const Ue=["cop","thermal","heat_today","heating","cooling","dhw","defrost"],De=["flow","return","cop","thermal","dhw","outdoor"],Ne=["circuit","pumps","dhw","system"];function Ke(e,t){return[...new Set([...(t||[]).filter(t=>e.includes(t)),...e])]}function qe(e){return Ke(Ue,e)}let je=class extends ce{constructor(){super(...arguments),this._roomToAdd="",this._roomError=""}setConfig(e){this._config=e}render(){if(!this.hass||!this._config)return N``;const e=[{id:"system",label:Be("views.system")},{id:"compact",label:Be("views.compact")},{id:"expert",label:Be("views.expert")}],t=this._config.entities||{},i=ke(this.hass,this._config).rooms,r=this._config.room_entities??i.map(e=>e.entity_id),o=qe(this._config.metric_order),s={cop:"COP",thermal:"Thermische Leistung",heat_today:"Wärme heute",heating:"Heizanteil",cooling:"Kühlanteil",dhw:"Warmwasseranteil",defrost:"Abtauanteil"},a=Ke(De,this._config.compact_order),n={flow:"Vorlauf",return:"Rücklauf",cop:"COP",thermal:"Thermische Leistung",dhw:"Warmwasser",outdoor:"Außentemperatur"},l=Ke(Ne,this._config.expert_order),c={circuit:"Kältekreis & Verdichter",pumps:"Pumpen & Hydraulik",dhw:"Warmwasser & HK A",system:"System & Integration"};return N`
      <div class="editor-container">
        <!-- Title -->
        <div class="editor-row">
          <label class="editor-label">${Be("common.title")}</label>
          <input
            type="text"
            class="editor-input"
            .value="${this._config.title||""}"
            .configValue="${"title"}"
            @input="${this._valueChanged}"
            placeholder="IDM Wärmepumpe"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Darstellung</label>
          <select class="editor-select" .value="${this._config.theme||"auto"}" .configValue="${"theme"}" @change="${this._valueChanged}">
            <option value="auto">Home Assistant</option>
            <option value="glass">Glas</option>
            <option value="dark">Dunkel</option>
            <option value="light">Hell</option>
          </select>
        </div>

        <div class="editor-row">
          <label class="editor-label">Entitätspräfix für automatische Erkennung</label>
          <input class="editor-input" type="text" .value="${this._config.entity_prefix||""}"
            .configValue="${"entity_prefix"}" @change="${this._valueChanged}" placeholder="z. B. meine_wp_" />
          <p class="editor-help-text">Optional: begrenzt die automatische Suche auf dieses Präfix. Manuelle Zuordnungen bleiben unabhängig.</p>
        </div>

        <!-- Default View -->
        <div class="editor-row">
          <label class="editor-label">${Be("editor.view_mode")}</label>
          <select
            class="editor-select"
            .value="${this._config.view||"system"}"
            .configValue="${"view"}"
            @change="${this._valueChanged}"
          >
            ${e.map(e=>N`<option value="${e.id}" ?selected="${this._config.view===e.id}">${e.label}</option>`)}
          </select>
        </div>

        <!-- Visual Toggles -->
        <div class="editor-section-header">Darstellung & Module</div>
        <div class="editor-checkbox-grid">
          <label class="editor-checkbox-label">
            <input
              type="checkbox"
              .checked="${!1!==this._config.show_rooms}"
              .configValue="${"show_rooms"}"
              @change="${this._checkboxChanged}"
            />
            ${Be("editor.show_rooms")}
          </label>

          <label class="editor-checkbox-label">
            <input
              type="checkbox"
              .checked="${!1!==this._config.show_animation}"
              .configValue="${"show_animation"}"
              @change="${this._checkboxChanged}"
            />
            ${Be("editor.show_animation")}
          </label>

          <label class="editor-checkbox-label">
            <input
              type="checkbox"
              .checked="${!1!==this._config.show_pv}"
              .configValue="${"show_pv"}"
              @change="${this._checkboxChanged}"
            />
            ${Be("editor.show_pv")}
          </label>

          <label class="editor-checkbox-label">
            <input
              type="checkbox"
              .checked="${!1!==this._config.show_battery}"
              .configValue="${"show_battery"}"
              @change="${this._checkboxChanged}"
            />
            ${Be("editor.show_battery")}
          </label>

          <label class="editor-checkbox-label">
            <input
              type="checkbox"
              .checked="${!1!==this._config.show_energy_bar}"
              .configValue="${"show_energy_bar"}"
              @change="${this._checkboxChanged}"
            />
            ${Be("editor.show_energy_bar")}
          </label>
          ${["m15","m73","m64"].map(e=>N`
            <label class="editor-checkbox-label">
              <input type="checkbox" .checked="${!1!==this._config[`show_pump_${e}`]}"
                .configValue="${`show_pump_${e}`}" @change="${this._checkboxChanged}" />
              Pumpe ${e.toUpperCase()} anzeigen
            </label>
          `)}
        </div>

        <div class="editor-section-header">Räume und Reihenfolge</div>
        <p class="editor-help-text">Räume auswählen, umbenennen und mit den Pfeilen sortieren. Änderungen gelten nur für diese Karte.</p>
        ${r.map((e,t)=>N`
          <div class="editor-order-row">
            <div class="editor-room">
              <span class="editor-help-text">${e}${this.hass.states[e]?"":" (nicht gefunden)"}</span>
              <input class="editor-input" aria-label="Anzeigename für ${e}" placeholder="${i.find(t=>t.entity_id===e)?.name||e}"
                .value="${this._config.room_names?.[e]||""}" @change="${t=>this._setRoomName(e,t.target.value)}" />
            </div>
            <button type="button" aria-label="${e} nach oben" ?disabled="${0===t}" @click="${()=>this._moveRoom(r,t,-1)}">↑</button>
            <button type="button" aria-label="${e} nach unten" ?disabled="${t===r.length-1}" @click="${()=>this._moveRoom(r,t,1)}">↓</button>
            <button type="button" aria-label="${e} entfernen" @click="${()=>this._setRoomIds(r.filter(t=>t!==e))}">×</button>
          </div>
        `)}
        <div class="editor-order-row">
          <input class="editor-input editor-room" list="idm-room-entities" placeholder="climate.raum oder sensor.raum"
            .value="${this._roomToAdd}" @input="${e=>{this._roomToAdd=e.target.value,this._roomError=""}}" />
          <datalist id="idm-room-entities">
            ${Object.keys(this.hass.states).filter(e=>e.startsWith("climate.")||e.startsWith("sensor.zonenmodul_raum_")).map(e=>N`<option value="${e}"></option>`)}
          </datalist>
          <button type="button" @click="${()=>this._addRoom(r)}">Hinzufügen</button>
        </div>
        ${this._roomError?N`<p class="editor-error" role="alert">${this._roomError}</p>`:""}
        <button type="button" @click="${this._resetRooms}">Automatische Raumerkennung wiederherstellen</button>

        <div class="editor-section-header">Reihenfolge der Energiekacheln</div>
        ${o.map((e,t)=>N`
          <div class="editor-order-row">
            <span class="editor-room">${s[e]}</span>
            <button type="button" aria-label="${s[e]} nach oben" ?disabled="${0===t}" @click="${()=>this._moveMetric(o,t,-1)}">↑</button>
            <button type="button" aria-label="${s[e]} nach unten" ?disabled="${t===o.length-1}" @click="${()=>this._moveMetric(o,t,1)}">↓</button>
          </div>
        `)}

        <div class="editor-section-header">Reihenfolge der Kompaktkacheln</div>
        ${a.map((e,t)=>N`
          <div class="editor-order-row">
            <span class="editor-room">${n[e]}</span>
            <button type="button" aria-label="Kompakt ${n[e]} nach oben" ?disabled="${0===t}"
              @click="${()=>this._moveTile("compact_order",a,t,-1)}">↑</button>
            <button type="button" aria-label="Kompakt ${n[e]} nach unten" ?disabled="${t===a.length-1}"
              @click="${()=>this._moveTile("compact_order",a,t,1)}">↓</button>
          </div>
        `)}

        <div class="editor-section-header">Reihenfolge der Diagnosekacheln</div>
        ${l.map((e,t)=>N`
          <div class="editor-order-row">
            <span class="editor-room">${c[e]}</span>
            <button type="button" aria-label="Diagnose ${c[e]} nach oben" ?disabled="${0===t}"
              @click="${()=>this._moveTile("expert_order",l,t,-1)}">↑</button>
            <button type="button" aria-label="Diagnose ${c[e]} nach unten" ?disabled="${t===l.length-1}"
              @click="${()=>this._moveTile("expert_order",l,t,1)}">↓</button>
          </div>
        `)}

        <!-- Manual Entity Overrides (Optional) -->
        <div class="editor-section-header">Manuelle Entitätszuordnung (Optional)</div>
        <p class="editor-help-text">
          Lasse die Felder leer, um die automatische Erkennung (Xerolux / Kodebach) zu nutzen.
        </p>

        <div class="editor-row">
          <label class="editor-label">Vorlauf Temperatur</label>
          <input
            type="text"
            class="editor-input"
            .value="${t.flow_temp||""}"
            .entityKey="${"flow_temp"}"
            @input="${this._entityChanged}"
            placeholder="sensor.idm_warmepumpe_xero_warmepumpe_vorlauf"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Rücklauf Temperatur</label>
          <input
            type="text"
            class="editor-input"
            .value="${t.return_temp||""}"
            .entityKey="${"return_temp"}"
            @input="${this._entityChanged}"
            placeholder="sensor.idm_warmepumpe_xero_warmepumpe_rucklauf"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Verdichter / Compressor</label>
          <input
            type="text"
            class="editor-input"
            .value="${t.compressor||""}"
            .entityKey="${"compressor"}"
            @input="${this._entityChanged}"
            placeholder="binary_sensor.idm_warmepumpe_xero_verdichter_1"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Ventilator (optional)</label>
          <input type="text" class="editor-input" .value="${t.fan||""}" .entityKey="${"fan"}"
            @input="${this._entityChanged}" placeholder="sensor.meine_wp_ventilator" />
        </div>

        <div class="editor-row">
          <label class="editor-label">Warmwasser Oben</label>
          <input
            type="text"
            class="editor-input"
            .value="${t.dhw_temp_top||""}"
            .entityKey="${"dhw_temp_top"}"
            @input="${this._entityChanged}"
            placeholder="sensor.warmwasser_warmwasser_oben"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Warmwasser Unten</label>
          <input
            type="text"
            class="editor-input"
            .value="${t.dhw_temp_bottom||""}"
            .entityKey="${"dhw_temp_bottom"}"
            @input="${this._entityChanged}"
            placeholder="sensor.warmwasser_warmwasser_unten"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Einmalige WW-Anforderung (1x Boost)</label>
          <input
            type="text"
            class="editor-input"
            .value="${t.dhw_boost||""}"
            .entityKey="${"dhw_boost"}"
            @input="${this._entityChanged}"
            placeholder="switch.idm_warmepumpe_xero_einmalige_ww_anforderung"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Systembetriebsart (Modus)</label>
          <input
            type="text"
            class="editor-input"
            .value="${t.operating_mode||""}"
            .entityKey="${"operating_mode"}"
            @input="${this._entityChanged}"
            placeholder="select.idm_warmepumpe_xero_systembetriebsart"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">PV Gesamtproduktion</label>
          <input
            type="text"
            class="editor-input"
            .value="${t.pv_production||""}"
            .entityKey="${"pv_production"}"
            @input="${this._entityChanged}"
            placeholder="sensor.idm_warmepumpe_xero_pv_produktion"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">PV Überschuss</label>
          <input
            type="text"
            class="editor-input"
            .value="${t.pv_surplus||""}"
            .entityKey="${"pv_surplus"}"
            @input="${this._entityChanged}"
            placeholder="sensor.idm_warmepumpe_xero_pv_uberschuss"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Elektrische Leistungsaufnahme</label>
          <input
            type="text"
            class="editor-input"
            .value="${t.electrical_power||""}"
            .entityKey="${"electrical_power"}"
            @input="${this._entityChanged}"
            placeholder="sensor.idm_warmepumpe_xero_elektrische_leistungsaufnahme_warmepumpe"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Aktueller COP</label>
          <input
            type="text"
            class="editor-input"
            .value="${t.cop_current||""}"
            .entityKey="${"cop_current"}"
            @input="${this._entityChanged}"
            placeholder="sensor.idm_warmepumpe_xero_jahresarbeitszahl_cop_momentan"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Thermische Leistung</label>
          <input
            type="text"
            class="editor-input"
            .value="${t.thermal_power||""}"
            .entityKey="${"thermal_power"}"
            @input="${this._entityChanged}"
            placeholder="sensor.idm_warmepumpe_xero_thermische_momentanleistung"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Batterie Ladezustand (SoC)</label>
          <input
            type="text"
            class="editor-input"
            .value="${t.battery_soc||""}"
            .entityKey="${"battery_soc"}"
            @input="${this._entityChanged}"
            placeholder="sensor.idm_warmepumpe_xero_batterie_soc"
          />
        </div>
      </div>
    `}_setRoomIds(e){this._config={...this._config,room_entities:e},be(this,"config-changed",{config:this._config})}_moveRoom(e,t,i){const r=[...e];[r[t],r[t+i]]=[r[t+i],r[t]],this._setRoomIds(r)}_setRoomName(e,t){const i={...this._config.room_names};t.trim()?i[e]=t.trim():delete i[e],this._config={...this._config,room_names:i},be(this,"config-changed",{config:this._config})}_addRoom(e){const t=this._roomToAdd.trim();/^(climate|sensor)\./.test(t)&&this.hass.states[t]?e.includes(t)?this._roomError="Dieser Raum ist bereits in der Liste.":(this._roomToAdd="",this._roomError="",this._setRoomIds([...e,t])):this._roomError="Bitte eine vorhandene climate- oder sensor-Entität auswählen."}_resetRooms(){const{room_entities:e,...t}=this._config;this._config=t,be(this,"config-changed",{config:this._config})}_moveMetric(e,t,i){this._moveTile("metric_order",e,t,i)}_moveTile(e,t,i,r){const o=[...t];[o[i],o[i+r]]=[o[i+r],o[i]],this._config={...this._config,[e]:o},be(this,"config-changed",{config:this._config})}_valueChanged(e){if(!this._config||!this.hass)return;const t=e.target,i=t.configValue;i&&(this._config={...this._config,[i]:t.value},be(this,"config-changed",{config:this._config}))}_checkboxChanged(e){if(!this._config||!this.hass)return;const t=e.target,i=t.configValue;i&&(this._config={...this._config,[i]:t.checked},be(this,"config-changed",{config:this._config}))}_entityChanged(e){if(!this._config||!this.hass)return;const t=e.target,i=t.entityKey;if(!i)return;const r={...this._config.entities||{}};""===t.value.trim()?delete r[i]:r[i]=t.value.trim(),this._config={...this._config,entities:r},be(this,"config-changed",{config:this._config})}static{this.styles=a`
    .editor-container {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 8px 0;
      font-family: inherit;
    }
    .editor-row {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .editor-label {
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--primary-text-color, #ffffff);
    }
    .editor-input,
    .editor-select {
      padding: 8px 12px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.2));
      background: var(--card-background-color, rgba(0, 0, 0, 0.2));
      color: var(--primary-text-color, #ffffff);
      font-size: 0.9rem;
    }
    .editor-section-header {
      font-size: 0.95rem;
      font-weight: 600;
      margin-top: 12px;
      padding-bottom: 4px;
      border-bottom: 1px solid var(--divider-color, rgba(255, 255, 255, 0.15));
      color: var(--primary-color, #0084ff);
    }
    .editor-help-text {
      font-size: 0.75rem;
      color: var(--secondary-text-color, rgba(255, 255, 255, 0.6));
      margin: 0;
    }
    .editor-checkbox-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 8px;
    }
    .editor-checkbox-label {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.85rem;
      cursor: pointer;
    }
    .editor-order-row { display: flex; align-items: center; gap: 6px; }
    .editor-room { flex: 1; min-width: 0; display: flex; flex-direction: column; }
    .editor-order-row button { min-width: 32px; min-height: 36px; cursor: pointer; }
    .editor-error { color: var(--error-color, #b91c1c); margin: 0; }
  `}};e([ue({attribute:!1})],je.prototype,"hass",void 0),e([fe()],je.prototype,"_config",void 0),e([fe()],je.prototype,"_roomToAdd",void 0),e([fe()],je.prototype,"_roomError",void 0),je=e([pe("idm-heatpump-card-editor")],je),window.customCards=window.customCards||[],window.customCards.push({type:"idm-heatpump-card",name:"IDM Heat Pump Card",description:"A modern, premium SCADA hydraulic dashboard and energy monitor for IDM heat pumps",preview:!0,documentationURL:"https://github.com/Eidolf/er-ha-dashboard-idm-card"}),console.info("%c IDM-HEATPUMP-CARD %c v1.0.0 ","color: white; background: #0084ff; font-weight: 700; border-radius: 4px 0 0 4px; padding: 2px 6px;","color: #0084ff; background: rgba(0, 132, 255, 0.15); font-weight: 700; border-radius: 0 4px 4px 0; padding: 2px 6px;");let Ge=class extends ce{constructor(){super(...arguments),this._activeView="system",this._actionError=""}static async getConfigElement(){return document.createElement("idm-heatpump-card-editor")}static getStubConfig(){return{type:"custom:idm-heatpump-card",device:"auto",view:"system",show_rooms:!0,show_pv:!0,show_battery:!0,show_animation:!0,show_energy_bar:!0}}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config={show_rooms:!0,show_pv:!0,show_battery:!0,show_animation:!0,show_header:!0,show_energy_bar:!0,view:"system",...e},this._config.view&&(this._activeView=this._config.view)}getCardSize(){return"compact"===this._activeView?3:7}render(){if(!this.hass||!this._config)return N``;const e=ke(this.hass,this._config);let t="idle",i=Be("common.idle");return e.dhwRequest?(t="dhw",i=Be("common.dhw")):e.heatRequest||e.compressorActive&&("heating"===e.operatingMode||"heizen"===e.operatingMode)?(t="heating",i=Be("common.heating")):(e.coolRequest||e.compressorActive&&("cooling"===e.operatingMode||"kuhlen"===e.operatingMode))&&(t="cooling",i=Be("common.cooling")),N`
      <ha-card data-theme="${this._config.theme||"auto"}" data-animations="${!1===this._config.show_animation?"off":"on"}">
        <div class="card-container">
          <!-- Header -->
          ${!1!==this._config.show_header?N`
                <div class="card-header">
                  <div class="header-title-group">
                    <div class="header-icon">
                      <svg viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                      </svg>
                    </div>
                    <div>
                      <h1 class="header-title">${this._config.title||Be("common.title")}</h1>
                      <div class="header-subtitle">
                        <span
                          class="status-badge ${t} clickable"
                          @click="${()=>this._handleEntityClick(e.entityIds.operatingMode||e.entityIds.heatRequest||e.entityIds.dhwRequest)}"
                          title="Betriebsstatus"
                        >
                          <span class="status-dot"></span>
                          ${i}
                        </span>
                        ${void 0!==e.outdoorTemp?N`
                              <span
                                class="clickable"
                                @click="${()=>this._handleEntityClick(e.entityIds.outdoorTemp)}"
                                title="Außentemperatur"
                              >
                                • ${Be("common.outdoor")}: ${e.outdoorTemp.toFixed(1)}°C
                              </span>
                            `:""}
                      </div>
                    </div>
                  </div>

                  <!-- View Switcher -->
                  <div class="view-tabs">
                    <button
                      class="view-tab ${"system"===this._activeView?"active":""}"
                      @click="${()=>this._switchView("system")}"
                    >
                      ${Be("views.system")}
                    </button>
                    <button
                      class="view-tab ${"compact"===this._activeView?"active":""}"
                      @click="${()=>this._switchView("compact")}"
                    >
                      ${Be("views.compact")}
                    </button>
                    <button
                      class="view-tab ${"expert"===this._activeView?"active":""}"
                      @click="${()=>this._switchView("expert")}"
                    >
                      ${Be("views.expert")}
                    </button>
                  </div>
                </div>
              `:""}

          <!-- View Body -->
          ${this._renderActiveView(e)}
          ${this._actionError?N`<div class="action-error" role="alert">${this._actionError}</div>`:""}
        </div>
      </ha-card>
    `}_renderActiveView(e){const t=e=>this._handleEntityClick(e),i=e=>this._handleToggleEntity(e);switch(this._activeView){case"compact":return function(e,t,i){const r=void 0!==e.outdoorTemp?`${e.outdoorTemp.toFixed(1)}°C`:"--",o=void 0!==e.flowTemp?`${e.flowTemp.toFixed(1)}°C`:"--",s=void 0!==e.returnTemp?`${e.returnTemp.toFixed(1)}°C`:"--",a=void 0!==e.thermalPower?`${e.thermalPower.toFixed(1)} kW`:"--",n=void 0!==e.copCurrent?e.copCurrent.toFixed(2):"--",l=void 0!==e.dhwTempTop?`${e.dhwTempTop.toFixed(1)}°C`:"--",c=Ke(De,t.compact_order);return N`
    <div class="compact-view">
      <!-- Main Status Row -->
      <div class="quick-stats-bar">
        <div
          class="stat-pill clickable"
          style="order: ${c.indexOf("flow")}; border-left: 3px solid ${e.flowTempColor}"
          @click="${()=>i(e.entityIds.flowTemp)}"
          title="Vorlauftemperatur"
        >
          <span class="label">${Be("common.flow")}</span>
          <div class="value-row">
            <span class="value" style="color: ${e.flowTempColor}">${o}</span>
          </div>
        </div>

        <div
          class="stat-pill clickable"
          style="order: ${c.indexOf("return")}; border-left: 3px solid ${e.returnTempColor}"
          @click="${()=>i(e.entityIds.returnTemp)}"
          title="Rücklauftemperatur"
        >
          <span class="label">${Be("common.return")}</span>
          <div class="value-row">
            <span class="value" style="color: ${e.returnTempColor}">${s}</span>
          </div>
        </div>

        <div
          class="stat-pill clickable"
          style="order: ${c.indexOf("cop")}; border-left: 3px solid #10b981"
          @click="${()=>i(e.entityIds.copCurrent)}"
          title="Momentan-COP"
        >
          <span class="label">${Be("common.cop")}</span>
          <div class="value-row">
            <span class="value" style="color: #10b981">${n}</span>
          </div>
        </div>

        <div
          class="stat-pill clickable"
          style="order: ${c.indexOf("thermal")}; border-left: 3px solid #ffa500"
          @click="${()=>i(e.entityIds.thermalPower)}"
          title="Thermische Leistung"
        >
          <span class="label">${Be("common.thermal")}</span>
          <div class="value-row">
            <span class="value" style="color: #ffa500">${a}</span>
          </div>
        </div>

        <div
          class="stat-pill clickable"
          style="order: ${c.indexOf("dhw")}; border-left: 3px solid ${e.dhwColorTop}"
          @click="${()=>i(e.entityIds.dhwTempTop)}"
          title="Warmwasser Oben"
        >
          <span class="label">${Be("common.dhw")}</span>
          <div class="value-row">
            <span class="value" style="color: ${e.dhwColorTop}">${l}</span>
          </div>
        </div>

        <div
          class="stat-pill clickable"
          style="order: ${c.indexOf("outdoor")}; border-left: 3px solid #00c8ff"
          @click="${()=>i(e.entityIds.outdoorTemp)}"
          title="Außentemperatur"
        >
          <span class="label">${Be("common.outdoor")}</span>
          <div class="value-row">
            <span class="value" style="color: #00c8ff">${r}</span>
          </div>
        </div>
      </div>

      <!-- Quick Status Indicators -->
      <div
        class="telemetry-row"
        style="padding: 8px 12px; background: rgba(0,0,0,0.25); border-radius: var(--idm-radius-sm); flex-wrap: wrap; gap: 8px;"
      >
        <div
          class="clickable"
          @click="${()=>i(e.entityIds.compressor)}"
          style="display: flex; gap: 4px; align-items: center;"
        >
          <span class="telemetry-label">Verdichter:</span>
          <span class="telemetry-value" style="color: ${e.compressorActive?"#00d2ff":"#94a3b8"}">
            ${e.compressorActive?"● AKTIV":"○ BEREIT"}
          </span>
        </div>

        ${!1!==t.show_pump_m15&&e.entityIds.pumpSourceM15?N`<div
          class="clickable"
          @click="${()=>i(e.entityIds.pumpSourceM15)}"
          style="display: flex; gap: 4px; align-items: center;"
        >
          <span class="telemetry-label">Quellenpumpe M15:</span>
          <span class="telemetry-value" style="color: ${e.pumpSourceM15.active?"#00c8ff":"#94a3b8"}">
            ${e.pumpSourceM15.value??"N/V"}
          </span>
        </div>`:""}

        ${!1!==t.show_pv&&void 0!==e.pvSurplus?N`
              <div
                class="clickable"
                @click="${()=>i(e.entityIds.pvSurplus)}"
                style="display: flex; gap: 4px; align-items: center;"
              >
                <span class="telemetry-label">PV:</span>
                <span class="telemetry-value" style="color: #f59e0b">${e.pvSurplus.toFixed(1)} kW</span>
              </div>
            `:""}
      </div>
    </div>
  `}(e,this._config,t);case"expert":return function(e,t,i){const r=Ke(Ne,t.expert_order);return N`
    <div class="expert-grid">
      <!-- Thermodynamic Circuit -->
      <div class="expert-card" style="order: ${r.indexOf("circuit")}">
        <div
          class="expert-card-title clickable"
          @click="${()=>i(e.entityIds.compressor)}"
        >
          <span>Kältekreis & Verdichter</span>
          <span style="color: ${e.compressorActive?"#10b981":"#94a3b8"}">
            ${e.compressorActive?"EIN":"AUS"}
          </span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.flowTemp)}"
        >
          <span class="telemetry-label">Vorlauf / Rücklauf</span>
          <span class="telemetry-value">
            ${e.flowTemp?.toFixed(1)??"--"}°C / ${e.returnTemp?.toFixed(1)??"--"}°C
          </span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.flowTemp)}"
        >
          <span class="telemetry-label">Spreizung (ΔT)</span>
          <span class="telemetry-value">
            ${void 0!==e.flowTemp&&void 0!==e.returnTemp?`${(e.flowTemp-e.returnTemp).toFixed(1)} K`:"--"}
          </span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.copCurrent)}"
        >
          <span class="telemetry-label">Momentan-COP</span>
          <span class="telemetry-value" style="color: #10b981">${e.copCurrent?.toFixed(2)??"--"}</span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.thermalPower)}"
        >
          <span class="telemetry-label">Thermische Leistung</span>
          <span class="telemetry-value" style="color: #ffa500">${e.thermalPower?.toFixed(2)??"--"} kW</span>
        </div>
        <div class="telemetry-row">
          <span class="telemetry-label">Elektrische Leistung${e.electricalPowerCalculated?" (berechnet)":""}</span>
          <span class="telemetry-value">${e.electricalPower?.toFixed(2)??"--"} kW</span>
        </div>
      </div>

      <!-- Hydraulics & Pumps -->
      <div class="expert-card" style="order: ${r.indexOf("pumps")}">
        <div class="expert-card-title">
          <span>Pumpen & Hydraulik</span>
        </div>
        ${!1!==t.show_pump_m15&&e.entityIds.pumpSourceM15?N`<div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.pumpSourceM15)}"
        >
          <span class="telemetry-label">Quellenpumpe M15</span>
          <span class="telemetry-value" style="color: ${e.pumpSourceM15.active?"#00c8ff":"#94a3b8"}">
            ${e.pumpSourceM15.value??"N/V"}
          </span>
        </div>`:""}
        ${!1!==t.show_pump_m73&&e.entityIds.pumpChargeM73?N`<div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.pumpChargeM73)}"
        >
          <span class="telemetry-label">Ladepumpe M73</span>
          <span class="telemetry-value" style="color: ${e.pumpChargeM73.active?"#ffa500":"#94a3b8"}">
            ${e.pumpChargeM73.value??"N/V"}
          </span>
        </div>`:""}
        ${!1!==t.show_pump_m64&&e.entityIds.pumpCirculationM64?N`<div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.pumpCirculationM64)}"
        >
          <span class="telemetry-label">Zirkulationspumpe M64</span>
          <span class="telemetry-value" style="color: ${e.pumpCirculationM64.active?"#00c8ff":"#94a3b8"}">
            ${e.pumpCirculationM64.value??"N/V"}
          </span>
        </div>`:""}
        <div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.electricHeater)}"
        >
          <span class="telemetry-label">E-Heizstab Leistung</span>
          <span class="telemetry-value" style="color: ${e.electricHeaterActive?"#ff4d4d":"#94a3b8"}">
            ${void 0!==e.electricHeaterPower?`${e.electricHeaterPower} W`:"--"}
          </span>
        </div>
      </div>

      <!-- Hot Water & Heating Circuit -->
      <div class="expert-card" style="order: ${r.indexOf("dhw")}">
        <div
          class="expert-card-title clickable"
          @click="${()=>i(e.entityIds.dhwRequest||e.entityIds.dhwMode)}"
        >
          <span>Warmwasser & HK A</span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.dhwTempTop)}"
        >
          <span class="telemetry-label">Speicher Oben / Unten</span>
          <span class="telemetry-value">
            ${e.dhwTempTop?.toFixed(1)??"--"}°C / ${e.dhwTempBottom?.toFixed(1)??"--"}°C
          </span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.dhwTargetTemp)}"
        >
          <span class="telemetry-label">Warmwasser Sollwert</span>
          <span class="telemetry-value">${e.dhwTargetTemp?.toFixed(1)??"--"}°C</span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.dhwRequest)}"
        >
          <span class="telemetry-label">WW Anforderung</span>
          <span class="telemetry-value" style="color: ${e.dhwRequest?"#ff4d4d":"#94a3b8"}">
            ${e.dhwRequest?"JA":"NEIN"}
          </span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.hkAFlow)}"
        >
          <span class="telemetry-label">HK A Vorlauf Ist / Soll</span>
          <span class="telemetry-value">
            ${e.hkA.flowTemp?.toFixed(1)??"--"}°C / ${e.hkA.targetFlow?.toFixed(1)??"--"}°C
          </span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.hkARoomTemp)}"
        >
          <span class="telemetry-label">HK A Raumtemperatur</span>
          <span class="telemetry-value">${e.hkA.roomTemp?.toFixed(1)??"--"}°C</span>
        </div>
      </div>

      <!-- System & Diagnostics -->
      <div class="expert-card" style="order: ${r.indexOf("system")}">
        <div class="expert-card-title">
          <span>System & Integration</span>
          <span style="color: #00d2ff; text-transform: uppercase;">${e.detectedIntegration}</span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.outdoorTemp)}"
        >
          <span class="telemetry-label">Außentemperatur</span>
          <span class="telemetry-value">${e.outdoorTemp?.toFixed(1)??"--"}°C</span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.heatRequest)}"
        >
          <span class="telemetry-label">Heizanforderung</span>
          <span class="telemetry-value">${e.heatRequest?"Aktiv":"Inaktiv"}</span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.coolRequest)}"
        >
          <span class="telemetry-label">Kühlanforderung</span>
          <span class="telemetry-value">${e.coolRequest?"Aktiv":"Inaktiv"}</span>
        </div>
        ${!1!==t.show_pv?N`<div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.pvSurplus)}"
        >
          <span class="telemetry-label">PV-Überschuss</span>
          <span class="telemetry-value">${e.pvSurplus?.toFixed(2)??"--"} kW</span>
        </div>`:""}
        ${!1!==t.show_battery?N`<div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.batterySoc)}"
        >
          <span class="telemetry-label">Batterie SOC</span>
          <span class="telemetry-value">${e.batterySoc?.toFixed(0)??"--"} %</span>
        </div>`:""}
      </div>
    </div>
  `}(e,this._config,t);default:return N`
          ${function(e,t,i,r){const o=!1!==t.show_animation,s=o&&(e.pumpChargeM73.active||e.compressorActive)?`flow-particles ${t.flow_speed||"normal"}`:"",a=e.compressorActive,n=e.pumpSourceM15.active,l=e.pumpChargeM73.active,c=e.pumpCirculationM64.active,d=e.electricHeaterActive,p=void 0!==e.outdoorTemp?`${e.outdoorTemp.toFixed(1)}°C`:"--",h=void 0!==e.flowTemp?`${e.flowTemp.toFixed(1)}°C`:"--",m=void 0!==e.returnTemp?`${e.returnTemp.toFixed(1)}°C`:"--",u=void 0!==e.dhwTempTop?`${e.dhwTempTop.toFixed(1)}°C`:"--",f=void 0!==e.dhwTempBottom?`${e.dhwTempBottom.toFixed(1)}°C`:"--",g=void 0!==e.hkA.flowTemp?`${e.hkA.flowTemp.toFixed(1)}°C`:"--",_=void 0!==e.hkA.targetFlow?`${e.hkA.targetFlow.toFixed(1)}°C`:"--",b=void 0!==e.thermalPower?`${e.thermalPower.toFixed(1)} kW`:"--",w=void 0!==e.copCurrent?e.copCurrent.toFixed(2):"--",v=void 0!==e.electricHeaterPower?`${e.electricHeaterPower} W`:"--";return N`
    <div class="scada-container">
      <svg class="scada-svg" viewBox="0 0 920 480" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <!-- Gradients -->
          <linearGradient id="dhwTankGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${e.dhwColorTop}" stop-opacity="0.85" />
            <stop offset="60%" stop-color="${e.dhwColorBottom}" stop-opacity="0.7" />
            <stop offset="100%" stop-color="#1e293b" stop-opacity="0.9" />
          </linearGradient>

          <linearGradient id="hpGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(30, 41, 59, 0.85)" />
            <stop offset="100%" stop-color="rgba(15, 23, 42, 0.95)" />
          </linearGradient>

          <linearGradient id="sourceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(0, 200, 255, 0.15)" />
            <stop offset="100%" stop-color="rgba(0, 132, 255, 0.05)" />
          </linearGradient>

          <!-- Glow Filters -->
          <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <filter id="glow-orange" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <filter id="glow-red" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <!-- Background grid subtle styling -->
        <rect x="0" y="0" width="920" height="480" fill="none" rx="16" />

        <!-- ========================================== -->
        <!-- 1. LEFT: HEAT SOURCE (Air / Ground Source) -->
        <!-- ========================================== -->
        <g id="heat-source" transform="translate(40, 140)">
          <!-- Source Chassis -->
          <rect
            x="0"
            y="0"
            width="120"
            height="180"
            rx="14"
            fill="url(#sourceGrad)"
            stroke="rgba(0, 200, 255, 0.3)"
            stroke-width="1.5"
            class="svg-clickable"
            @click="${()=>i(e.entityIds.outdoorTemp)}"
          />
          <text x="60" y="24" text-anchor="middle" fill="#00c8ff" font-size="11" font-weight="700" letter-spacing="0.5">
            WÄRMEQUELLE
          </text>
          <text x="60" y="40" text-anchor="middle" fill="rgba(255, 255, 255, 0.6)" font-size="9">
            LUFT / SOLE
          </text>

          <!-- Fan / Ground Evaporator Animated Symbol -->
          <g transform="translate(60, 95)" class="svg-clickable" @click="${()=>i(e.entityIds.fan||e.entityIds.outdoorTemp)}">
            <circle cx="0" cy="0" r="28" fill="rgba(0, 0, 0, 0.3)" stroke="rgba(0, 200, 255, 0.4)" stroke-width="2" />
            ${e.entityIds.pumpSourceM15&&!e.entityIds.fan?K`
              <path d="M-20,-18 H8 Q20,-18 20,-10 Q20,-2 8,-2 H-8 Q-20,-2 -20,6 Q-20,14 -8,14 H20"
                fill="none" stroke="#00c8ff" stroke-width="4" stroke-linecap="round" />
            `:K`<g class="${e.fanActive&&o?"rotating-fan":""}">
              <path d="M0,-3 C-10,-9 -11,-22 -3,-23 C5,-24 7,-15 3,-4 Z" fill="#00c8ff" opacity="0.85" />
              <path d="M3,0 C9,-10 22,-11 23,-3 C24,5 15,7 4,3 Z" fill="#00c8ff" opacity="0.85" />
              <path d="M0,3 C10,9 11,22 3,23 C-5,24 -7,15 -3,4 Z" fill="#00c8ff" opacity="0.85" />
              <path d="M-3,0 C-9,10 -22,11 -23,3 C-24,-5 -15,-7 -4,-3 Z" fill="#00c8ff" opacity="0.85" />
              <circle cx="0" cy="0" r="6" fill="#ffffff" />
            </g>`}
            <title>${e.entityIds.pumpSourceM15&&!e.entityIds.fan?"Wärmequelle mit Quellenpumpe":e.fanInferred?"Ventilatorstatus aus Verdichterbetrieb abgeleitet":"Ventilator"}</title>
          </g>

          <!-- Outdoor Temperature Badge -->
          <g
            class="svg-clickable"
            transform="translate(15, 142)"
            @click="${()=>i(e.entityIds.outdoorTemp)}"
          >
            <rect x="0" y="0" width="90" height="26" rx="6" fill="rgba(0, 0, 0, 0.5)" stroke="rgba(0, 200, 255, 0.4)" />
            <text x="45" y="17" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">
              ${p}
            </text>
          </g>
        </g>

        <!-- Source Pipes (Connecting Heat Source <-> HP) -->
        <!-- Source Inflow (Suction / Ambient air into HP, Left -> Right: x=160 -> x=260) -->
        <path d="M 160 190 L 260 190" class="flow-pipe-bg" />
        <path d="M 160 190 L 260 190" class="flow-pipe" stroke="#00c8ff" />
        <path d="M 160 190 L 260 190" class="${(n||!e.entityIds.pumpSourceM15&&e.fanActive)&&o?"flow-particles":""}" stroke="#ffffff" />
        <!-- Direction Arrow Left -> Right -->
        <polygon points="210,186 218,190 210,194" fill="#00c8ff" opacity="0.9" />

        <!-- Source Outflow (Exhaust / Return air from HP, Right -> Left: x=260 -> x=160) -->
        <path d="M 260 270 L 160 270" class="flow-pipe-bg" />
        <path d="M 260 270 L 160 270" class="flow-pipe" stroke="#0084ff" />
        <path d="M 260 270 L 160 270" class="${(n||!e.entityIds.pumpSourceM15&&e.fanActive)&&o?"flow-particles":""}" stroke="#ffffff" />
        <!-- Direction Arrow Right -> Left -->
        <polygon points="210,266 202,270 210,274" fill="#0084ff" opacity="0.9" />

        <!-- Pump M15 (Source Pump) on return line -->
        ${!1!==t.show_pump_m15&&e.entityIds.pumpSourceM15?K`<g
          id="pump-m15"
          class="svg-clickable"
          transform="translate(195, 270)"
          @click="${()=>i(e.entityIds.pumpSourceM15)}"
        >
          <circle cx="0" cy="0" r="13" fill="#0f172a" stroke="${n?"#00c8ff":"rgba(255, 255, 255, 0.2)"}" stroke-width="1.5" class="${n?"pump-glow":""}" />
          <g class="${n&&o?"rotating-pump":""}">
            <path d="M-6,0 L6,0 M0,-6 L0,6" stroke="${n?"#00c8ff":"#64748b"}" stroke-width="2" stroke-linecap="round" />
            <circle cx="0" cy="0" r="2" fill="#ffffff" />
          </g>
          <text x="0" y="22" text-anchor="middle" fill="rgba(255, 255, 255, 0.6)" font-size="7" font-weight="600">M15</text>
        </g>`:""}


        <!-- ========================================== -->
        <!-- 2. CENTER: HEAT PUMP HOUSING              -->
        <!-- ========================================== -->
        <g id="heat-pump-unit" transform="translate(260, 110)">
          <!-- Main Chassis -->
          <rect
            x="0"
            y="0"
            width="260"
            height="240"
            rx="16"
            fill="url(#hpGrad)"
            stroke="rgba(0, 132, 255, 0.3)"
            stroke-width="2"
            class="svg-clickable"
            @click="${()=>i(e.entityIds.operatingMode)}"
          />

          <!-- Title Bar with Interactive Operating Mode Selector -->
          <g
            class="svg-clickable"
            @click="${()=>i(e.entityIds.operatingMode)}"
            title="Systembetriebsart ändern"
          >
            <rect
              x="0"
              y="0"
              width="260"
              height="32"
              rx="16"
              fill="rgba(0, 132, 255, 0.15)"
            />
            <text x="14" y="21" fill="#ffffff" font-size="11" font-weight="700" letter-spacing="0.5">
              IDM WÄRMEPUMPE
            </text>

            <!-- Mode Selector Pill -->
            <g transform="translate(142, 6)">
              <rect x="0" y="0" width="108" height="20" rx="10" fill="rgba(16, 185, 129, 0.18)" stroke="rgba(16, 185, 129, 0.6)" stroke-width="1" />
              <text x="54" y="14" text-anchor="middle" fill="#10b981" font-size="9" font-weight="700" letter-spacing="0.2">
                ${(e.operatingMode||"AUTO").toUpperCase().slice(0,12)} ▾
              </text>
            </g>
          </g>

          <!-- ========================================== -->
          <!-- TOP ROW: Thermodynamic KPIs (Above Cycle) -->
          <!-- ========================================== -->
          <g
            class="svg-clickable"
            transform="translate(15, 38)"
            @click="${()=>i(e.entityIds.copCurrent)}"
          >
            <rect x="0" y="0" width="110" height="28" rx="6" fill="rgba(0, 0, 0, 0.45)" stroke="rgba(255, 255, 255, 0.08)" />
            <text x="55" y="10" text-anchor="middle" fill="rgba(255, 255, 255, 0.6)" font-size="8">COP</text>
            <text x="55" y="23" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">${w}</text>
          </g>

          <g
            class="svg-clickable"
            transform="translate(135, 38)"
            @click="${()=>i(e.entityIds.thermalPower)}"
          >
            <rect x="0" y="0" width="110" height="28" rx="6" fill="rgba(0, 0, 0, 0.45)" stroke="rgba(255, 255, 255, 0.08)" />
            <text x="55" y="10" text-anchor="middle" fill="rgba(255, 255, 255, 0.6)" font-size="8">TH. LEISTUNG</text>
            <text x="55" y="23" text-anchor="middle" fill="#ffa500" font-size="11" font-weight="700">${b}</text>
          </g>

          <!-- ========================================== -->
          <!-- MIDDLE: Refrigerant Cycle Schematic       -->
          <!-- ========================================== -->
          <!-- Evaporator Coil Left -->
          <path d="M 25 80 L 25 170" stroke="#00c8ff" stroke-width="6" stroke-dasharray="6,4" stroke-linecap="round" />
          <text x="25" y="186" text-anchor="middle" fill="rgba(255, 255, 255, 0.5)" font-size="8">Verdampfer</text>

          <!-- Condenser Coil Right -->
          <path d="M 235 80 L 235 170" stroke="${e.flowTempColor}" stroke-width="6" stroke-dasharray="6,4" stroke-linecap="round" />
          <text x="235" y="186" text-anchor="middle" fill="rgba(255, 255, 255, 0.5)" font-size="8">Kondensator</text>

          <!-- Internal Circuit Lines -->
          <path d="M 25 80 Q 130 70 130 92" fill="none" stroke="#00c8ff" stroke-width="2.5" />
          <path d="M 130 144 Q 130 70 235 80" fill="none" stroke="${e.flowTempColor}" stroke-width="2.5" />
          <path d="M 235 170 Q 130 188 130 174" fill="none" stroke="${e.returnTempColor}" stroke-width="2.5" />
          <path d="M 130 174 Q 130 188 25 170" fill="none" stroke="#00c8ff" stroke-width="2.5" />

          <!-- COMPRESSOR (Verdichter 1) Center Element -->
          <g
            id="compressor-symbol"
            class="svg-clickable"
            transform="translate(130, 118)"
            @click="${()=>i(e.entityIds.compressor)}"
          >
            <circle cx="0" cy="0" r="22" fill="#0f172a" stroke="${a?"#00d2ff":"rgba(255, 255, 255, 0.2)"}" stroke-width="2" class="${a?"pump-glow":""}" />
            <g class="${a&&o?"rotating-compressor":""}">
              <path d="M0,0 Q-9,-11 -16,0 Q-9,11 0,0" fill="${a?"#00d2ff":"#64748b"}" opacity="0.8" />
              <path d="M0,0 Q9,-11 16,0 Q9,11 0,0" fill="${a?"#00d2ff":"#64748b"}" opacity="0.8" />
              <circle cx="0" cy="0" r="3.5" fill="#ffffff" />
            </g>
            <text x="0" y="32" text-anchor="middle" fill="${a?"#00d2ff":"rgba(255, 255, 255, 0.6)"}" font-size="8.5" font-weight="700">
              VERDICHTER ${a?"AN":"AUS"}
            </text>
          </g>

          <!-- Expansion Valve -->
          <polygon points="124,168 136,168 130,176" fill="#94a3b8" />
          <polygon points="124,176 136,176 130,168" fill="#94a3b8" />

          <!-- ========================================== -->
          <!-- BOTTOM ROW: Electrical & PV KPIs (Below)  -->
          <!-- ========================================== -->
          <g
            class="svg-clickable"
            transform="translate(15, 202)"
            @click="${()=>i(e.entityIds.electricalPower||e.entityIds.thermalPower||e.entityIds.compressor)}"
          >
            <rect x="0" y="0" width="110" height="28" rx="6" fill="rgba(0, 0, 0, 0.45)" stroke="rgba(255, 255, 255, 0.08)" />
            <text x="55" y="10" text-anchor="middle" fill="rgba(255, 255, 255, 0.6)" font-size="8">EL. AUFNAHME</text>
            <text x="55" y="23" text-anchor="middle" fill="#00d2ff" font-size="11" font-weight="700">${void 0!==e.electricalPower?`${e.electricalPower.toFixed(2)} kW`:"--"}</text>
          </g>

          ${!1!==t.show_pv?K`<g
            class="svg-clickable"
            transform="translate(135, 202)"
            @click="${()=>i(e.entityIds.pvProduction||e.entityIds.pvSurplus)}"
          >
            <rect x="0" y="0" width="110" height="28" rx="6" fill="rgba(0, 0, 0, 0.45)" stroke="rgba(255, 255, 255, 0.08)" />
            <text x="55" y="10" text-anchor="middle" fill="rgba(255, 255, 255, 0.6)" font-size="8">${void 0!==e.pvProduction?"PV PRODUKTION":"PV ÜBERSCHUSS"}</text>
            <text x="55" y="23" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">${void 0!==e.pvProduction?`${e.pvProduction.toFixed(1)} kW`:void 0!==e.pvSurplus?`${e.pvSurplus.toFixed(1)} kW`:"--"}</text>
          </g>`:""}
        </g>


        <!-- ========================================== -->
        <!-- 3. TOP: DOMESTIC HOT WATER (DHW) TANK      -->
        <!-- ========================================== -->
        <g id="dhw-tank" transform="translate(320, 10)">
          <!-- Cylinder Body -->
          <rect
            x="0"
            y="0"
            width="140"
            height="80"
            rx="14"
            fill="url(#dhwTankGrad)"
            stroke="rgba(255, 255, 255, 0.2)"
            stroke-width="1.5"
            class="svg-clickable"
            @click="${()=>i(e.entityIds.dhwRequest||e.entityIds.dhwMode)}"
          />

          <!-- DHW Title -->
          <text x="70" y="15" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700" letter-spacing="0.5">
            WARMWASSER
          </text>

          <!-- Top Temperature Gauge -->
          <g
            class="svg-clickable"
            @click="${()=>i(e.entityIds.dhwTempTop)}"
          >
            <circle cx="22" cy="34" r="3.5" fill="${e.dhwColorTop}" />
            <text x="30" y="38" fill="#ffffff" font-size="11" font-weight="700">${u}</text>
            <text x="30" y="27" fill="rgba(255, 255, 255, 0.5)" font-size="7">OBEN</text>
          </g>

          <!-- Bottom Temperature Gauge -->
          <g
            class="svg-clickable"
            @click="${()=>i(e.entityIds.dhwTempBottom)}"
          >
            <circle cx="85" cy="34" r="3.5" fill="${e.dhwColorBottom}" />
            <text x="93" y="38" fill="#ffffff" font-size="11" font-weight="700">${f}</text>
            <text x="93" y="27" fill="rgba(255, 255, 255, 0.5)" font-size="7">UNTEN</text>
          </g>

          <text x="70" y="65" text-anchor="middle" fill="rgba(255, 255, 255, 0.7)" font-size="9">
            ${e.dhwRequest?"LADUNG AKTIV":"SPEICHER"}
          </text>
        </g>

        <!-- DHW Connecting Pipes & Pump M73 -->
        <!-- DHW Feed Pipe (HP -> DHW, upwards from y=110 to y=90) -->
        <path d="M 390 110 L 390 90" class="flow-pipe-bg" />
        <path d="M 390 110 L 390 90" class="flow-pipe" stroke="${e.dhwColorTop}" />
        <path d="M 390 110 L 390 90" class="${e.dhwRequest&&o?"flow-particles":""}" stroke="#ffffff" />
        ${e.dhwRequest?K`<polygon points="386,100 390,92 394,100" fill="${e.dhwColorTop}" />`:""}

        <!-- Pump M73 (Charge Pump) -->
        ${!1!==t.show_pump_m73&&e.entityIds.pumpChargeM73?K`<g
          id="pump-m73"
          class="svg-clickable"
          transform="translate(480, 52)"
          @click="${()=>i(e.entityIds.pumpChargeM73)}"
        >
          <circle cx="0" cy="0" r="13" fill="#1e293b" stroke="${l?"#ffa500":"rgba(255, 255, 255, 0.2)"}" stroke-width="1.5" class="${l?"pump-glow":""}" />
          <g class="${l&&o?"rotating-pump":""}">
            <path d="M-6,0 L6,0 M0,-6 L0,6" stroke="${l?"#ffa500":"#94a3b8"}" stroke-width="2" stroke-linecap="round" />
            <circle cx="0" cy="0" r="2" fill="#ffffff" />
          </g>
          <text x="0" y="-18" text-anchor="middle" fill="${l?"#ffa500":"rgba(255, 255, 255, 0.6)"}" font-size="8" font-weight="600">M73</text>
        </g>`:""}


        <!-- ========================================== -->
        <!-- 4. BOTTOM: ELECTRICAL & SOLAR / HEATING ROD-->
        <!-- ========================================== -->
        <!-- Electric Immersion Heater (E-Heizstab) -->
        <g
          id="heating-rod"
          class="svg-clickable"
          transform="translate(320, 365)"
          @click="${()=>i(e.entityIds.electricHeater)}"
        >
          <rect x="0" y="0" width="140" height="50" rx="8" fill="rgba(0, 0, 0, 0.35)" stroke="${d?"#ff4d4d":"rgba(255, 255, 255, 0.1)"}" stroke-width="1.5" class="${d&&o?"heater-glow":""}" />
          <text x="70" y="16" text-anchor="middle" fill="${d?"#ff4d4d":"rgba(255, 255, 255, 0.7)"}" font-size="9" font-weight="700">
            E-HEIZSTAB ${d?"AKTIV":""}
          </text>
          <!-- Heating element zigzag -->
          <path d="M 20 32 L 35 25 L 50 35 L 65 25 L 80 35 L 95 25 L 110 32" fill="none" stroke="${d?"#ff4d4d":"#64748b"}" stroke-width="2.5" stroke-linecap="round" />
          <text x="70" y="44" text-anchor="middle" fill="${d?"#ffa500":"rgba(255, 255, 255, 0.5)"}" font-size="8" font-weight="600">${v}</text>
        </g>

        <!-- PV & Battery Badges -->
        ${!1!==t.show_pv&&void 0!==e.pvSurplus?K`
              <g
                id="pv-indicator"
                class="svg-clickable"
                transform="translate(160, 365)"
                @click="${()=>i(e.entityIds.pvSurplus)}"
              >
                <rect x="0" y="0" width="140" height="50" rx="8" fill="rgba(0, 0, 0, 0.35)" stroke="rgba(245, 158, 11, 0.3)" stroke-width="1.5" />
                <text x="70" y="16" text-anchor="middle" fill="#f59e0b" font-size="9" font-weight="700">PV-ÜBERSCHUSS</text>
                <text x="70" y="38" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">${e.pvSurplus.toFixed(1)} kW</text>
              </g>
            `:""}

        ${!1!==t.show_battery&&void 0!==e.batterySoc?K`
              <g
                id="battery-indicator"
                class="svg-clickable"
                transform="translate(480, 365)"
                @click="${()=>i(e.entityIds.batterySoc)}"
              >
                <rect x="0" y="0" width="120" height="50" rx="8" fill="rgba(0, 0, 0, 0.35)" stroke="rgba(16, 185, 129, 0.3)" stroke-width="1.5" />
                <text x="60" y="16" text-anchor="middle" fill="#10b981" font-size="9" font-weight="700">BATTERIE</text>
                <text x="60" y="38" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">${e.batterySoc.toFixed(0)} %</text>
              </g>
            `:""}


        <!-- ========================================== -->
        <!-- 5. RIGHT: HEATING CIRCUITS (HK A, HK B)   -->
        <!-- ========================================== -->
        <!-- Supply (Vorlauf) Main Pipe: Left -> Right into HK Station (x=520 -> x=680) -->
        <path d="M 520 160 L 680 160" class="flow-pipe-bg" />
        <path d="M 520 160 L 680 160" class="flow-pipe" stroke="${e.flowTempColor}" />
        <path d="M 520 160 L 680 160" class="${s}" stroke="#ffffff" />
        <!-- Direction Arrow Left -> Right -->
        <polygon points="620,156 630,160 620,164" fill="${e.flowTempColor}" opacity="0.9" />

        <!-- Return (Rücklauf) Main Pipe: Right -> Left into HP (x=680 -> x=520) -->
        <path d="M 680 250 L 520 250" class="flow-pipe-bg" />
        <path d="M 680 250 L 520 250" class="flow-pipe" stroke="${e.returnTempColor}" />
        <path d="M 680 250 L 520 250" class="${s}" stroke="#ffffff" />
        <!-- Direction Arrow Right -> Left -->
        <polygon points="580,246 570,250 580,254" fill="${e.returnTempColor}" opacity="0.9" />

        <!-- Vorlauf & Rücklauf Badges over pipes -->
        <g
          class="svg-clickable"
          transform="translate(555, 126)"
          @click="${()=>i(e.entityIds.flowTemp||e.entityIds.hkAFlow)}"
        >
          <rect x="0" y="0" width="86" height="24" rx="6" fill="rgba(0, 0, 0, 0.6)" stroke="${e.flowTempColor}" stroke-width="1" />
          <text x="43" y="16" text-anchor="middle" fill="${e.flowTempColor}" font-size="11" font-weight="700">VL ${h}</text>
        </g>

        <g
          class="svg-clickable"
          transform="translate(555, 258)"
          @click="${()=>i(e.entityIds.returnTemp)}"
        >
          <rect x="0" y="0" width="86" height="24" rx="6" fill="rgba(0, 0, 0, 0.6)" stroke="${e.returnTempColor}" stroke-width="1" />
          <text x="43" y="16" text-anchor="middle" fill="${e.returnTempColor}" font-size="11" font-weight="700">RL ${m}</text>
        </g>

        <!-- Heating Circuit HK A Station -->
        <g id="heating-circuit-a" transform="translate(680, 120)">
          <rect
            x="0"
            y="0"
            width="200"
            height="170"
            rx="14"
            fill="rgba(30, 41, 59, 0.7)"
            stroke="rgba(255, 255, 255, 0.15)"
            stroke-width="1.5"
            class="svg-clickable"
            @click="${()=>i(e.entityIds.hkAMode||e.entityIds.hkAFlow)}"
          />
          
          <rect
            x="0"
            y="0"
            width="200"
            height="30"
            rx="14"
            fill="rgba(255, 255, 255, 0.06)"
            class="svg-clickable"
            @click="${()=>i(e.entityIds.hkAMode)}"
          />
          <text x="100" y="20" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" letter-spacing="0.5">
            HEIZKREIS A
          </text>

          <!-- HK A Radiator / Floor Loop Icon -->
          <path d="M 30 55 L 70 55 L 70 85 L 30 85 L 30 115 L 70 115" fill="none" stroke="${e.hkA.flowColor}" stroke-width="3" stroke-linecap="round" />

          <!-- HK A Telemetry Data -->
          <g transform="translate(85, 45)">
            <g
              class="svg-clickable"
              @click="${()=>i(e.entityIds.hkAFlow)}"
            >
              <text x="0" y="14" fill="rgba(255, 255, 255, 0.6)" font-size="9">Vorlauf Ist:</text>
              <text x="105" y="14" text-anchor="end" fill="${e.hkA.flowColor}" font-size="11" font-weight="700">${g}</text>
            </g>

            <g
              class="svg-clickable"
              @click="${()=>i(e.entityIds.hkATargetFlow)}"
            >
              <text x="0" y="36" fill="rgba(255, 255, 255, 0.6)" font-size="9">Vorlauf Soll:</text>
              <text x="105" y="36" text-anchor="end" fill="#ffffff" font-size="11" font-weight="700">${_}</text>
            </g>

            <g
              class="svg-clickable"
              @click="${()=>i(e.entityIds.hkARoomTemp)}"
            >
              <text x="0" y="58" fill="rgba(255, 255, 255, 0.6)" font-size="9">Raum Temp:</text>
              <text x="105" y="58" text-anchor="end" fill="#ffffff" font-size="11" font-weight="700">
                ${void 0!==e.hkA.roomTemp?`${e.hkA.roomTemp.toFixed(1)}°C`:"--"}
              </text>
            </g>

            <g
              class="svg-clickable"
              @click="${()=>i(e.entityIds.hkAMode)}"
            >
              <text x="0" y="80" fill="rgba(255, 255, 255, 0.6)" font-size="9">Modus:</text>
              <text x="105" y="80" text-anchor="end" fill="#10b981" font-size="10" font-weight="700">${e.hkA.mode.toUpperCase()}</text>
            </g>
          </g>

          <!-- Circulation Pump M64 -->
          ${!1!==t.show_pump_m64&&e.entityIds.pumpCirculationM64?K`<g
            id="pump-m64"
            class="svg-clickable"
            transform="translate(50, 140)"
            @click="${()=>i(e.entityIds.pumpCirculationM64)}"
          >
            <circle cx="0" cy="0" r="12" fill="#1e293b" stroke="${c?"#00c8ff":"rgba(255, 255, 255, 0.2)"}" stroke-width="1.5" class="${c?"pump-glow":""}" />
            <g class="${c&&o?"rotating-pump":""}">
              <path d="M-5,0 L5,0 M0,-5 L0,5" stroke="${c?"#00c8ff":"#94a3b8"}" stroke-width="1.8" stroke-linecap="round" />
            </g>
            <text x="20" y="4" fill="rgba(255, 255, 255, 0.7)" font-size="8" font-weight="600">Zirkulation M64</text>
          </g>`:""}
        </g>
      </svg>
    </div>
    <div class="scada-actions">
      <span class="scada-scroll-hint">Hydraulik seitlich verschieben</span>
      ${e.entityIds.dhwBoost&&r?N`<button class="dhw-boost" type="button" @click="${()=>r(e.entityIds.dhwBoost)}">
            ${e.dhwBoost?"1× Warmwasser: aktiv":"1× Warmwasser anfordern"}
          </button>`:""}
    </div>
  `}(e,this._config,t,i)}
          ${function(e,t,i){if(!1===t.show_energy_bar)return N``;const r={cop:{label:Be("common.cop"),value:e.copCurrent?.toFixed(2)??"--",entity:e.entityIds.copCurrent,color:"#10b981"},thermal:{label:Be("common.thermal"),value:void 0!==e.thermalPower?`${e.thermalPower.toFixed(1)} kW`:"--",entity:e.entityIds.thermalPower,color:"#ffa500"},heat_today:{label:Be("metrics.today_heat"),value:void 0!==e.heatProducedToday?`${e.heatProducedToday.toFixed(1)} kWh`:"--",entity:e.entityIds.heatProducedToday,color:"#00c8ff"},heating:{label:Be("metrics.heating_hours"),value:void 0!==e.heatingPercentage?`${e.heatingPercentage.toFixed(0)}%`:"--",entity:e.entityIds.heatingPercentage,color:"#ff9800"},cooling:{label:Be("metrics.cooling_hours"),value:void 0!==e.coolingPercentage?`${e.coolingPercentage.toFixed(0)}%`:"--",entity:e.entityIds.coolingPercentage,color:"#00bcd4"},dhw:{label:Be("metrics.dhw_hours"),value:void 0!==e.dhwPercentage?`${e.dhwPercentage.toFixed(0)}%`:"--",entity:e.entityIds.dhwPercentage,color:"#f44336"},defrost:{label:Be("metrics.defrost_hours"),value:void 0!==e.defrostPercentage?`${e.defrostPercentage.toFixed(1)}%`:"--",entity:e.entityIds.defrostPercentage,color:"#9e9e9e"}};return N`
    <div class="energy-dashboard">
      ${qe(t.metric_order).filter(e=>r[e].entity).map(e=>{const t=r[e];return N`
          <div class="energy-kpi clickable" @click="${()=>i(t.entity)}" title="${t.label}">
            <span class="kpi-label">${t.label}</span>
            <span class="kpi-value" style="color: ${t.color}">${t.value}</span>
          </div>`})}
    </div>
  `}(e,this._config,t)}
          ${!1!==this._config.show_rooms?(r=e.rooms,this.hass,o=e=>this._handleEntityClick(e),r&&0!==r.length?N`
    <div class="rooms-section">
      <div class="section-title">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3L2 12h3v8h14v-8h3L12 3zm0 4.5l6 5.4V18h-3v-4H9v4H6v-5.1l6-5.4z" />
        </svg>
        ${Be("sections.zones")} (${r.length})
      </div>

      <div class="rooms-grid">
        ${r.map(e=>{const t=void 0!==e.current_temp?`${e.current_temp.toFixed(1)}°`:"--",i=void 0!==e.target_temp?`Soll: ${e.target_temp.toFixed(1)}°`:"",r=void 0!==e.humidity?`${e.humidity.toFixed(0)} %`:"--",s=`room-tile ${"heating"===e.action||"cooling"===e.action?e.action:"idle"}`;return N`
            <div
              class="${s}"
              style="cursor: pointer;"
              @click="${()=>o&&o(e.entity_id)}"
              title="${e.name}"
            >
              <div class="room-name">${e.name}</div>
              <div class="room-temp-row">
                <span class="room-temp">${t}</span>
                <span class="room-target">${i}</span>
              </div>
              <div class="room-footer">
                <div class="room-humidity" title="Relative Luftfeuchtigkeit">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                  </svg>
                  <span>${r}</span>
                </div>
                <span class="room-mode-tag">
                  ${"heating"===e.action?"♨ Heizen":"cooling"===e.action?"❄ Kühlen":"off"===e.action?"Aus":"Bereit"}
                </span>
              </div>
            </div>
          `})}
      </div>
    </div>
  `:N``):""}
        `}var r,o}_switchView(e){this._activeView=e}_handleEntityClick(e){e&&be(this,"hass-more-info",{entityId:e})}async _handleToggleEntity(e){if(!e||!this.hass)return;const t=e.split(".")[0];if("switch"===t||"button"===t){this._actionError="";try{await this.hass.callService(t,"switch"===t?"toggle":"press",{entity_id:e})}catch(e){console.error("Warmwasseraktion fehlgeschlagen:",e),this._actionError="Warmwasseraktion fehlgeschlagen. Details stehen in der Browserkonsole."}}else this._actionError="Warmwasseraktion benötigt eine switch- oder button-Entität."}static{this.styles=Ae}};e([ue({attribute:!1})],Ge.prototype,"hass",void 0),e([fe()],Ge.prototype,"_config",void 0),e([fe()],Ge.prototype,"_activeView",void 0),e([fe()],Ge.prototype,"_actionError",void 0),Ge=e([pe("idm-heatpump-card")],Ge);export{Ge as IdmHeatpumpCard};
//# sourceMappingURL=idm-heatpump-card.js.map
