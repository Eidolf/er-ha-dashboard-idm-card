function e(e,t,i,r){var s,o=arguments.length,a=o<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,i,r);else for(var n=e.length-1;n>=0;n--)(s=e[n])&&(a=(o<3?s(a):o>3?s(t,i,a):s(t,i))||a);return o>3&&a&&Object.defineProperty(t,i,a),a}"function"==typeof SuppressedError&&SuppressedError;const t=globalThis,i=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,r=Symbol(),s=new WeakMap;let o=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(i&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=s.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&s.set(t,e))}return e}toString(){return this.cssText}};const a=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[r+1],e[0]);return new o(i,e,r)},n=i?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new o("string"==typeof e?e:e+"",void 0,r))(t)})(e):e,{is:l,defineProperty:c,getOwnPropertyDescriptor:d,getOwnPropertyNames:p,getOwnPropertySymbols:h,getPrototypeOf:u}=Object,m=globalThis,f=m.trustedTypes,g=f?f.emptyScript:"",_=m.reactiveElementPolyfillSupport,y=(e,t)=>e,b={toAttribute(e,t){switch(t){case Boolean:e=e?g:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},v=(e,t)=>!l(e,t),w={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:v};Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=w){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(e,i,t);void 0!==r&&c(this.prototype,e,r)}}static getPropertyDescriptor(e,t,i){const{get:r,set:s}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){const o=r?.call(this);s?.call(this,t),this.requestUpdate(e,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??w}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const e=u(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const e=this.properties,t=[...p(e),...h(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(n(e))}else void 0!==e&&t.push(n(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,r)=>{if(i)e.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const i of r){const r=document.createElement("style"),s=t.litNonce;void 0!==s&&r.setAttribute("nonce",s),r.textContent=i.cssText,e.appendChild(r)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(void 0!==r&&!0===i.reflect){const s=(void 0!==i.converter?.toAttribute?i.converter:b).toAttribute(t,i.type);this._$Em=e,null==s?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(e,t){const i=this.constructor,r=i._$Eh.get(e);if(void 0!==r&&this._$Em!==r){const e=i.getPropertyOptions(r),s="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:b;this._$Em=r;const o=s.fromAttribute(t,e.type);this[r]=o??this._$Ej?.get(r)??o,this._$Em=null}}requestUpdate(e,t,i,r=!1,s){if(void 0!==e){const o=this.constructor;if(!1===r&&(s=this[e]),i??=o.getPropertyOptions(e),!((i.hasChanged??v)(s,t)||i.useDefault&&i.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:r,wrapped:s},o){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??t??this[e]),!0!==s||void 0!==o)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,r=this[t];!0!==e||this._$AL.has(t)||void 0===r||this.C(t,void 0,i,r)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[y("elementProperties")]=new Map,x[y("finalized")]=new Map,_?.({ReactiveElement:x}),(m.reactiveElementVersions??=[]).push("2.1.2");const $=globalThis,k=e=>e,A=$.trustedTypes,C=A?A.createPolicy("lit-html",{createHTML:e=>e}):void 0,T="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,S="?"+E,M=`<${S}>`,I=document,P=()=>I.createComment(""),z=e=>null===e||"object"!=typeof e&&"function"!=typeof e,R=Array.isArray,H="[ \t\n\f\r]",L=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,O=/-->/g,V=/>/g,F=RegExp(`>|${H}(?:([^\\s"'>=/]+)(${H}*=${H}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),W=/'/g,D=/"/g,B=/^(?:script|style|textarea|title)$/i,U=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),N=U(1),q=U(2),K=Symbol.for("lit-noChange"),G=Symbol.for("lit-nothing"),j=new WeakMap,Q=I.createTreeWalker(I,129);function Z(e,t){if(!R(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==C?C.createHTML(t):t}const Y=(e,t)=>{const i=e.length-1,r=[];let s,o=2===t?"<svg>":3===t?"<math>":"",a=L;for(let t=0;t<i;t++){const i=e[t];let n,l,c=-1,d=0;for(;d<i.length&&(a.lastIndex=d,l=a.exec(i),null!==l);)d=a.lastIndex,a===L?"!--"===l[1]?a=O:void 0!==l[1]?a=V:void 0!==l[2]?(B.test(l[2])&&(s=RegExp("</"+l[2],"g")),a=F):void 0!==l[3]&&(a=F):a===F?">"===l[0]?(a=s??L,c=-1):void 0===l[1]?c=-2:(c=a.lastIndex-l[2].length,n=l[1],a=void 0===l[3]?F:'"'===l[3]?D:W):a===D||a===W?a=F:a===O||a===V?a=L:(a=F,s=void 0);const p=a===F&&e[t+1].startsWith("/>")?" ":"";o+=a===L?i+M:c>=0?(r.push(n),i.slice(0,c)+T+i.slice(c)+E+p):i+E+(-2===c?t:p)}return[Z(e,o+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),r]};class J{constructor({strings:e,_$litType$:t},i){let r;this.parts=[];let s=0,o=0;const a=e.length-1,n=this.parts,[l,c]=Y(e,t);if(this.el=J.createElement(l,i),Q.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(r=Q.nextNode())&&n.length<a;){if(1===r.nodeType){if(r.hasAttributes())for(const e of r.getAttributeNames())if(e.endsWith(T)){const t=c[o++],i=r.getAttribute(e).split(E),a=/([.?@])?(.*)/.exec(t);n.push({type:1,index:s,name:a[2],strings:i,ctor:"."===a[1]?re:"?"===a[1]?se:"@"===a[1]?oe:ie}),r.removeAttribute(e)}else e.startsWith(E)&&(n.push({type:6,index:s}),r.removeAttribute(e));if(B.test(r.tagName)){const e=r.textContent.split(E),t=e.length-1;if(t>0){r.textContent=A?A.emptyScript:"";for(let i=0;i<t;i++)r.append(e[i],P()),Q.nextNode(),n.push({type:2,index:++s});r.append(e[t],P())}}}else if(8===r.nodeType)if(r.data===S)n.push({type:2,index:s});else{let e=-1;for(;-1!==(e=r.data.indexOf(E,e+1));)n.push({type:7,index:s}),e+=E.length-1}s++}}static createElement(e,t){const i=I.createElement("template");return i.innerHTML=e,i}}function X(e,t,i=e,r){if(t===K)return t;let s=void 0!==r?i._$Co?.[r]:i._$Cl;const o=z(t)?void 0:t._$litDirective$;return s?.constructor!==o&&(s?._$AO?.(!1),void 0===o?s=void 0:(s=new o(e),s._$AT(e,i,r)),void 0!==r?(i._$Co??=[])[r]=s:i._$Cl=s),void 0!==s&&(t=X(e,s._$AS(e,t.values),s,r)),t}class ee{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,r=(e?.creationScope??I).importNode(t,!0);Q.currentNode=r;let s=Q.nextNode(),o=0,a=0,n=i[0];for(;void 0!==n;){if(o===n.index){let t;2===n.type?t=new te(s,s.nextSibling,this,e):1===n.type?t=new n.ctor(s,n.name,n.strings,this,e):6===n.type&&(t=new ae(s,this,e)),this._$AV.push(t),n=i[++a]}o!==n?.index&&(s=Q.nextNode(),o++)}return Q.currentNode=I,r}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class te{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,r){this.type=2,this._$AH=G,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=X(this,e,t),z(e)?e===G||null==e||""===e?(this._$AH!==G&&this._$AR(),this._$AH=G):e!==this._$AH&&e!==K&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>R(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==G&&z(this._$AH)?this._$AA.nextSibling.data=e:this.T(I.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,r="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=J.createElement(Z(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(t);else{const e=new ee(r,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=j.get(e.strings);return void 0===t&&j.set(e.strings,t=new J(e)),t}k(e){R(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,r=0;for(const s of e)r===t.length?t.push(i=new te(this.O(P()),this.O(P()),this,this.options)):i=t[r],i._$AI(s),r++;r<t.length&&(this._$AR(i&&i._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=k(e).nextSibling;k(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ie{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,r,s){this.type=1,this._$AH=G,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=s,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=G}_$AI(e,t=this,i,r){const s=this.strings;let o=!1;if(void 0===s)e=X(this,e,t,0),o=!z(e)||e!==this._$AH&&e!==K,o&&(this._$AH=e);else{const r=e;let a,n;for(e=s[0],a=0;a<s.length-1;a++)n=X(this,r[i+a],t,a),n===K&&(n=this._$AH[a]),o||=!z(n)||n!==this._$AH[a],n===G?e=G:e!==G&&(e+=(n??"")+s[a+1]),this._$AH[a]=n}o&&!r&&this.j(e)}j(e){e===G?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class re extends ie{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===G?void 0:e}}class se extends ie{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==G)}}class oe extends ie{constructor(e,t,i,r,s){super(e,t,i,r,s),this.type=5}_$AI(e,t=this){if((e=X(this,e,t,0)??G)===K)return;const i=this._$AH,r=e===G&&i!==G||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,s=e!==G&&(i===G||r);r&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ae{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){X(this,e)}}const ne=$.litHtmlPolyfillSupport;ne?.(J,te),($.litHtmlVersions??=[]).push("3.3.3");const le=globalThis;class ce extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const r=i?.renderBefore??t;let s=r._$litPart$;if(void 0===s){const e=i?.renderBefore??null;r._$litPart$=s=new te(t.insertBefore(P(),e),e,void 0,i??{})}return s._$AI(e),s})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return K}}ce._$litElement$=!0,ce.finalized=!0,le.litElementHydrateSupport?.({LitElement:ce});const de=le.litElementPolyfillSupport;de?.({LitElement:ce}),(le.litElementVersions??=[]).push("4.2.2");const pe=e=>(t,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},he={attribute:!0,type:String,converter:b,reflect:!1,hasChanged:v},ue=(e=he,t,i)=>{const{kind:r,metadata:s}=i;let o=globalThis.litPropertyMetadata.get(s);if(void 0===o&&globalThis.litPropertyMetadata.set(s,o=new Map),"setter"===r&&((e=Object.create(e)).wrapped=!0),o.set(i.name,e),"accessor"===r){const{name:r}=i;return{set(i){const s=t.get.call(this);t.set.call(this,i),this.requestUpdate(r,s,e,!0,i)},init(t){return void 0!==t&&this.C(r,void 0,e,t),t}}}if("setter"===r){const{name:r}=i;return function(i){const s=this[r];t.call(this,i),this.requestUpdate(r,s,e,!0,i)}}throw Error("Unsupported decorator location: "+r)};function me(e){return(t,i)=>"object"==typeof i?ue(e,t,i):((e,t,i)=>{const r=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),r?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}function fe(e){return me({...e,state:!0,attribute:!1})}var ge,_e;!function(e){e.language="language",e.system="system",e.comma_decimal="comma_decimal",e.decimal_comma="decimal_comma",e.space_comma="space_comma",e.none="none"}(ge||(ge={})),function(e){e.language="language",e.system="system",e.am_pm="12",e.twenty_four="24"}(_e||(_e={}));const ye=(e,t,i,r)=>{r=r||{},i=null==i?{}:i;const s=new Event(t,{bubbles:void 0===r.bubbles||r.bubbles,cancelable:Boolean(r.cancelable),composed:void 0===r.composed||r.composed});return s.detail=i,e.dispatchEvent(s),s};function be(e){if(void 0===e||isNaN(e))return"rgba(150, 165, 185, 0.4)";const t=[{temp:15,r:0,g:200,b:255},{temp:25,r:77,g:168,b:255},{temp:40,r:255,g:165,b:0},{temp:55,r:255,g:77,b:77}];if(e<=t[0].temp)return`rgb(${t[0].r}, ${t[0].g}, ${t[0].b})`;if(e>=t[t.length-1].temp){const e=t[t.length-1];return`rgb(${e.r}, ${e.g}, ${e.b})`}for(let i=0;i<t.length-1;i++){const r=t[i],s=t[i+1];if(e>=r.temp&&e<=s.temp){const t=(e-r.temp)/(s.temp-r.temp);return`rgb(${Math.round(r.r+t*(s.r-r.r))}, ${Math.round(r.g+t*(s.g-r.g))}, ${Math.round(r.b+t*(s.b-r.b))})`}}return"#4DA8FF"}function ve(e,t){if(t&&e?.states[t])return e.states[t].state}function we(e,t){const i=ve(e,t);if(void 0===i||"unavailable"===i||"unknown"===i)return;const r=parseFloat(i);return isNaN(r)?void 0:r}function xe(e,t){const i=ve(e,t)?.toLowerCase();return"on"===i||"true"===i||"active"===i||"1"===i||"heating"===i||"cooling"===i}const $e=function(e,t,i,r,s){if(t)return e?.states[t]?t:void 0;const o=(s?s.map(e=>e.entity_id):Object.keys(e?.states||{})).filter(t=>e.states[t]&&(!r||t.split(".")[1]?.startsWith(r))),a=new Map(s?.map(e=>[e.entity_id,e])),n=e=>{if(!r)return e;const t=e.indexOf(".");return`${e.slice(0,t+1)}${e.slice(t+1+r.length).replace(/^_+/,"")}`},l=e=>{const t=a.get(e),i=e.split(".")[0],r=s&&e.split(".")[1]?.replace(/^idm_heatpump_/,"");return[e,n(e),...r?[`${i}.${r}`]:[],...[t?.original_name,t?.translation_key,t?.unique_id].filter(e=>!!e).map(e=>`${i}.${e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"_")}`)]};for(const e of i)if("string"==typeof e){const t=o.find(t=>l(t).some(t=>t===e))||o.find(t=>l(t).some(t=>t.includes(e)));if(t)return t}else{const t=o.find(t=>l(t).some(t=>e.test(t)));if(t)return t}};function ke(e,t,i){const r=t.entities||{},s=t.entity_prefix?.trim().replace(/^[^.]*\./,""),o=t.integration_entry?i||[]:void 0,a=(e,t,i)=>$e(e,t,i,s,o),n=a(e,r.flow_temp,[/sensor\.(idm_)?warmepumpe.*vorlauf/i,/sensor\.idm_.*flow_temp/i,"sensor.idm_warmepumpe_xero_warmepumpe_vorlauf"]),l=a(e,r.return_temp,[/sensor\.(idm_)?warmepumpe.*rucklauf/i,/sensor\.idm_.*return_temp/i,"sensor.idm_warmepumpe_xero_warmepumpe_rucklauf"]),c=a(e,r.thermal_power,[/sensor\.(idm_)?.*thermische_momentanleistung/i,/sensor\.(idm_)?.*thermal_power/i,"sensor.idm_warmepumpe_xero_thermische_momentanleistung"]),d=a(e,r.cop_current,["sensor.idm_warmepumpe_xero_jahresarbeitszahl_cop_momentan",/sensor\.(idm_)?.*cop_(momentan|current)/i,/sensor\.(idm_)?.*cop/i]),p=a(e,r.compressor,[/binary_sensor\.(idm_)?.*verdichter(_1)?/i,/sensor\.(idm_)?.*verdichter(_1)?/i,/binary_sensor\.(idm_)?.*compressor/i,"binary_sensor.idm_warmepumpe_xero_verdichter_1"]),h=[/^(fan|binary_sensor|sensor|switch)\.(idm_|warmepumpe_|heatpump_|heat_pump_).*(ventilator|luefter|luftungsventilator|fan)(_|$)/i];(s||o)&&h.push(/^(fan|binary_sensor|sensor|switch)\..*(ventilator|luefter|luftungsventilator|fan)(_|$)/i);const u=a(e,r.fan,h),m=a(e,r.outdoor_temp,[/sensor\.(idm_)?.*aussentemperatur/i,/sensor\.(idm_)?.*outdoor_temp/i,"sensor.idm_warmepumpe_xero_aussentemperatur"]),f=a(e,r.heat_request,[/binary_sensor\.(idm_)?.*heizanforderung/i,/sensor\.(idm_)?.*heizanforderung/i,"sensor.idm_warmepumpe_xero_heizanforderung"]),g=a(e,r.cool_request,[/binary_sensor\.(idm_)?.*kuhlanforderung/i,/sensor\.(idm_)?.*kuhlanforderung/i,"sensor.idm_warmepumpe_xero_kuhlanforderung"]),_=a(e,r.operating_mode,["select.idm_warmepumpe_xero_systembetriebsart",/select\.(idm_)?.*systembetriebsart/i,/select\.(idm_)?.*betriebsart_wp/i,/sensor\.(idm_)?.*systembetriebsart/i,/sensor\.(idm_)?.*betriebsart_wp/i,"sensor.idm_warmepumpe_xero_betriebsart_wp",...o?[]:[/select\.(idm_)?.*(?<!raum)betriebsart/i,/sensor\.(idm_)?.*(?<!raum)betriebsart/i]]),y=a(e,r.dhw_temp_top,[/sensor\.(warmwasser_)?warmwasser_oben/i,/sensor\.idm_.*dhw_temp_top/i,"sensor.warmwasser_warmwasser_oben"]),b=a(e,r.dhw_temp_bottom,[/sensor\.(warmwasser_)?warmwasser_unten/i,/sensor\.idm_.*dhw_temp_bottom/i,"sensor.warmwasser_warmwasser_unten"]),v=a(e,r.dhw_target_temp,[/sensor\.(warmwasser_)?warmwasser_sollwert/i,/water_heater\..*/i,"sensor.warmwasser_warmwasser_sollwert"]),w=a(e,r.dhw_request,[/binary_sensor\.(warmwasser_)?warmwasseranforderung/i,/sensor\.(warmwasser_)?warmwasseranforderung/i,"binary_sensor.warmwasser_warmwasseranforderung"]),x=a(e,r.dhw_boost,["switch.idm_warmepumpe_xero_einmalige_ww_anforderung",/switch\.(idm_)?.*einmalige_ww_anforderung/i,/switch\.(idm_)?.*(einmalige_)?warmwasser(anforderung|ladung)/i,/switch\.(idm_)?.*dhw_boost/i,/switch\.(idm_)?.*dhw_one_time/i,/button\.(idm_)?.*einmalige_ww_anforderung/i]),$=a(e,r.dhw_mode,[/sensor\.(warmwasser_)?betriebsart(_ww)?/i,/water_heater\.warmwasser.*/i]),k=a(e,r.hk_a_flow_temp,[/sensor\.heizkreis_a_vorlauftemperatur(_hk_a)?/i,/sensor\.heizkreis_1_vorlauftemperatur/i,/sensor\.idm_.*hk_a_flow/i,"sensor.heizkreis_a_vorlauftemperatur_hk_a"]),A=a(e,r.hk_a_target_flow,[/sensor\.heizkreis_a_sollvorlauf(temperatur)?(_hk_a)?/i,/sensor\.heizkreis_1_sollvorlauf/i,"sensor.heizkreis_a_sollvorlauftemperatur_hk_a"]),C=a(e,r.hk_a_room_temp,[/sensor\.heizkreis_a_raumtemperatur(_hk_a)?/i,/sensor\.heizkreis_1_raumtemperatur/i,"sensor.heizkreis_a_raumtemperatur_hk_a"]),T=a(e,r.hk_a_mode,[/sensor\.heizkreis_a_betriebsart/i,/climate\.heizkreis_a/i]),E=a(e,r.hk_b_flow_temp,[/sensor\.heizkreis_b_vorlauftemperatur(_hk_b)?/i,/sensor\.heizkreis_2_vorlauftemperatur/i]),S=a(e,r.pump_source_m15,[/sensor\.(idm_)?.*warmequellenpumpe(_m15)?/i,/binary_sensor\.(idm_)?.*warmequellenpumpe(_m15)?/i,"sensor.idm_warmepumpe_xero_warmequellenpumpe_m15"]),M=a(e,r.pump_charge_m73,[/sensor\.(idm_)?.*ladepumpe(_m73)?/i,/binary_sensor\.(idm_)?.*ladepumpe(_m73)?/i,"sensor.idm_warmepumpe_xero_ladepumpe_m73"]),I=a(e,r.pump_circulation_m64,[/sensor\.(idm_)?.*zirkulationspumpe(_m64)?/i,/binary_sensor\.(idm_)?.*zirkulationspumpe(_m64)?/i,"sensor.idm_warmepumpe_xero_zirkulationspumpe_m64"]),P=a(e,r.electrical_power,[/sensor\.(idm_)?.*elektrische_leistungsaufnahme(_warmepumpe)?/i,/sensor\.(idm_)?.*leistungsaufnahme(_warmepumpe)?/i,/sensor\.(idm_)?.*elektrische_leistung/i,/sensor\.(idm_)?.*elektrische_momentanleistung/i,/sensor\.(idm_)?.*aufnahmeleistung/i,/sensor\.(idm_)?.*electrical_power/i,/sensor\.(idm_)?.*power_input/i,"sensor.idm_warmepumpe_xero_elektrische_leistungsaufnahme_warmepumpe","sensor.idm_warmepumpe_xero_elektrische_momentanleistung","sensor.idm_warmepumpe_xero_aufnahmeleistung"]),z=a(e,r.pv_production,["sensor.idm_warmepumpe_xero_pv_produktion",/sensor\.(idm_)?.*pv_produktion/i,/sensor\.(idm_)?.*pv_erzeugung/i,/sensor\.(idm_)?.*pv_leistung/i,/sensor\.pv_power/i,/sensor\.solar_power/i,"sensor.idm_warmepumpe_xero_pv_leistung","sensor.pv_leistung"]),R=a(e,r.electric_heater_power,[/sensor\..*e_heizstab_leistung(?:$|_(?!vorgabe))/i,/sensor\.(idm_)?.*electric_heater/i,"sensor.zusatzwarmeerzeuger_e_heizstab_leistung"]),H=a(e,r.pv_surplus,[/sensor\.(idm_)?.*pv_uberschuss/i,/sensor\.pv_surplus/i,"sensor.idm_warmepumpe_xero_pv_uberschuss"]),L=a(e,r.battery_soc,[/sensor\.(idm_)?.*batterie_soc/i,/sensor\.battery_soc/i,"sensor.idm_warmepumpe_xero_batterie_soc"]),O=a(e,r.heat_produced_today,[/sensor\.(idm_)?.*warmemenge.*heute/i,/sensor\.(idm_)?.*heat_energy.*today/i]),V=a(e,r.heating_percentage,[/sensor\.(idm_)?.*heizen_prozent/i]),F=a(e,r.cooling_percentage,[/sensor\.(idm_)?.*kuhlen_prozent/i]),W=a(e,r.dhw_percentage,[/sensor\.(idm_)?.*warmwasser_prozent/i]),D=a(e,r.defrost_percentage,[/sensor\.(idm_)?.*abtauen_prozent/i]),B=we(e,n),U=we(e,l),N=we(e,m),q=we(e,d),K=t=>{const i=we(e,t);if(void 0===i||!t)return;const r=e.states[t]?.attributes?.unit_of_measurement;return"W"===r?i/1e3:i},G=K(c),j=K(P),Q=void 0!==j?j:void 0!==G&&void 0!==q&&q>0?parseFloat((G/q).toFixed(2)):void 0,Z=void 0===j&&void 0!==Q,Y=K(z),J=ve(e,p),X=void 0!==J&&"unknown"!==J&&"unavailable"!==J?xe(e,p):void 0!==G&&G>.5,ee=ve(e,u),te=void 0===ee||"unknown"===ee||"unavailable"===ee,ie=te?X:xe(e,u)||(we(e,u)??0)>0,re=xe(e,f),se=xe(e,g),oe=we(e,y),ae=we(e,b),ne=v?.startsWith("water_heater.")?e.states[v]?.attributes?.temperature:we(e,v),le=xe(e,w),ce=xe(e,x),de=ve(e,S),pe=xe(e,S)||parseFloat(de||"0")>0,he=ve(e,M),ue=xe(e,M)||parseFloat(he||"0")>0,me=ve(e,I),fe=xe(e,I)||parseFloat(me||"0")>0,ge=we(e,R),_e=void 0!==ge&&R&&"kW"===e.states[R]?.attributes?.unit_of_measurement?1e3*ge:ge,ye=void 0!==_e&&_e>0,ke=K(H),Ae=we(e,L),Ce=[],Te=void 0!==t.room_entities?t.room_entities:(o?o.map(e=>e.entity_id):Object.keys(e?.states||{})).filter(e=>{const[t,i]=e.split(".");if(s&&!i?.startsWith(s))return!1;const r=s?i.slice(s.length).replace(/^_+/,""):i,a=o?.find(t=>t.entity_id===e);return"climate"===t&&(/zonenmodul.*raum|zone[_ ]\d+[_ ]raum|idm_zone_|climate_zm\d+_room\d+/i.test(`${r} ${a?.original_name||""} ${a?.translation_key||""} ${a?.unique_id||""}`)||r.startsWith("zonenmodul_"))||"sensor"===t&&r.startsWith("zonenmodul_raum_")});for(const i of Te){const r=e?.states[i];if(!r)continue;const a=t.room_names?.[i]?.trim(),n=(r.attributes?.friendly_name||i.replace(/^(climate|sensor)\./,"").replace(/_/g," ")).replace(/Zonenmodul\s*/i,"").replace(/Klimagerät\s*/i,"").trim(),l=a||n,c=r.attributes?.current_temperature??we(e,i),d=r.attributes?.temperature;let p=r.attributes?.current_humidity;if(void 0===p){const t=i.replace(/^(climate|sensor)\./,""),r=n.toLowerCase().replace(/\s+/g,"_"),a=o?.find(e=>e.entity_id===i)?.device_id,l=a&&o?.filter(t=>t.device_id===a&&t.entity_id.startsWith("sensor.")&&(!s||t.entity_id.split(".")[1]?.startsWith(s))&&/feucht|humidity/i.test(`${t.entity_id} ${t.original_name||""} ${t.translation_key||""} ${t.unique_id||""}`)&&!!e.states[t.entity_id]),c=o?o.map(e=>e.entity_id):Object.keys(e?.states||{}),d=(l&&1===l.length?l[0].entity_id:void 0)||c.find(e=>(e.includes(t)||r&&e.includes(r))&&(!s||e.split(".")[1]?.startsWith(s))&&(e.includes("feuchtigkeit")||e.includes("humidity")||e.includes("feuchte")));d&&(p=we(e,d))}const h=r.attributes?.hvac_action;let u="idle",m="grey";"off"===r.state?u="off":"heating"===h||!h&&void 0!==c&&void 0!==d&&c<d&&re?(u="heating",m="orange"):("cooling"===h||!h&&void 0!==c&&void 0!==d&&c>d&&se)&&(u="cooling",m="blue"),Ce.push({entity_id:i,name:l,current_temp:c,target_temp:d,humidity:p,hvac_mode:r.state,action:u,status_color:m})}let Ee="generic";const Se=o?o.map(e=>e.entity_id):Object.keys(e?.states||{});return n?.includes("xero")||Se.some(e=>e.includes("idm_warmepumpe_xero"))?Ee="xerolux":Se.some(e=>e.includes("idm_heatpump"))?Ee="kodebach":t.entities&&Object.keys(t.entities).length>0&&(Ee="manual"),{outdoorTemp:N,flowTemp:B,returnTemp:U,flowTempColor:be(B),returnTempColor:be(U),copCurrent:q,thermalPower:G,electricalPower:Q,electricalPowerCalculated:Z,compressorActive:X,fanActive:ie,fanInferred:te,heatRequest:re,coolRequest:se,operatingMode:ve(e,_)||(re?"heating":se?"cooling":"idle"),dhwTempTop:oe,dhwTempBottom:ae,dhwTargetTemp:ne,dhwRequest:le,dhwBoost:ce,dhwMode:ve(e,$)||"auto",dhwColorTop:be(oe),dhwColorBottom:be(ae),hkA:{name:"HK A",flowTemp:we(e,k)??B,targetFlow:we(e,A),roomTemp:we(e,C),mode:ve(e,T)||"auto",active:!0,flowColor:be(we(e,k)??B)},hkB:E?{name:"HK B",flowTemp:we(e,E),mode:"auto",active:!0,flowColor:be(we(e,E))}:void 0,pumpSourceM15:{active:pe,value:de},pumpChargeM73:{active:ue,value:he},pumpCirculationM64:{active:fe,value:me},electricHeaterPower:_e,electricHeaterActive:ye,pvSurplus:ke,pvProduction:Y,batterySoc:Ae,heatProducedToday:we(e,O),heatingPercentage:we(e,V),coolingPercentage:we(e,F),dhwPercentage:we(e,W),defrostPercentage:we(e,D),inverterFrequency:we(e,a(e,r.inverter_frequency,[/inverter_frequenz/i,/inverter_frequency/i])),highPressure:we(e,a(e,r.high_pressure,[/hochdruck/i,/high_pressure/i])),lowPressure:we(e,a(e,r.low_pressure,[/niederdruck/i,/low_pressure/i])),evaporatorTemp:we(e,a(e,r.evaporator_temp,[/verdampfer/i,/evaporator/i])),condenserTemp:we(e,a(e,r.condenser_temp,[/verflussiger/i,/condenser/i])),hasErrors:!1,rooms:Ce,detectedIntegration:Ee,entityIds:{outdoorTemp:m,flowTemp:n,returnTemp:l,copCurrent:d,thermalPower:c,electricalPower:P,compressor:p,fan:u,heatRequest:f,coolRequest:g,operatingMode:_,dhwTempTop:y,dhwTempBottom:b,dhwTargetTemp:v,dhwRequest:w,dhwBoost:x,dhwMode:$,hkAFlow:k,hkATargetFlow:A,hkARoomTemp:C,hkAMode:T,pumpSourceM15:S,pumpChargeM73:M,pumpCirculationM64:I,electricHeater:R,pvSurplus:H,pvProduction:z,batterySoc:L,heatProducedToday:O,heatingPercentage:V,coolingPercentage:F,dhwPercentage:W,defrostPercentage:D}}}class Ae{constructor(e){this.changed=e,this.error="",this.entryId="",this.generation=0,this.loadSequence=0}update(e,t){const i=t?.trim()||"";this.hass?.connection===e.connection&&this.entryId===i||(this.disconnect(),this.hass=e,this.entryId=i,i&&this.start())}retry(){if(!this.hass||!this.entryId)return;const e=this.hass,t=this.entryId;this.disconnect(),this.update(e,t),this.changed()}disconnect(){this.generation++,this.readyListener&&this.hass?.connection.removeEventListener("ready",this.readyListener),this.readyListener=void 0,this.unsubscribe?.(),this.unsubscribe=void 0,this.hass=void 0,this.entryId="",this.entities=void 0,this.error=""}async start(){const e=this.hass,t=this.generation;this.readyListener=()=>{this.unsubscribe&&this.load(t)},e.connection.addEventListener("ready",this.readyListener);try{const i=await e.connection.subscribeEvents(()=>{this.load(t)},"entity_registry_updated");if(t!==this.generation)return void i();this.unsubscribe=i,await this.load(t)}catch(e){if(t!==this.generation)return;console.error("IDM entity registry subscription failed:",e),this.error="Das Entitätsregister konnte nicht abonniert werden.",this.changed()}}async load(e){const t=this.hass,i=this.entryId,r=++this.loadSequence;try{const s=await t.callWS({type:"config/entity_registry/list"});if(e!==this.generation||r!==this.loadSequence)return;this.entities=s.filter(e=>e.config_entry_id===i&&!e.disabled_by),this.error=""}catch(t){if(e!==this.generation||r!==this.loadSequence)return;console.error("IDM entity registry lookup failed:",t),this.entities=void 0,this.error="Das Entitätsregister konnte nicht geladen werden."}this.changed()}}const Ce=a`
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

  .scada-container[data-hydraulic-style="realistic"] {
    background: linear-gradient(145deg, #f3f6f7, #d8e2e8);
    border-color: #b7c8d0;
  }
  .scada-container[data-hydraulic-style="technical"] {
    background-color: #f7fafc;
    background-image: linear-gradient(#e1e9ee 1px, transparent 1px), linear-gradient(90deg, #e1e9ee 1px, transparent 1px);
    background-size: 24px 24px;
    border-color: #c9d8e0;
  }
  .scada-container[data-hydraulic-style="glass"] {
    background: radial-gradient(circle at 50% 35%, #193c50, #101320 80%);
    border-color: #416d80;
  }
  .scada-container[data-hydraulic-style="realistic"] .scada-svg {
    filter: drop-shadow(0 5px 5px rgba(41, 65, 77, 0.22));
  }
  .scada-container[data-hydraulic-style="technical"] .scada-svg {
    filter: none;
  }

  .scada-container:is([data-hydraulic-style="realistic"], [data-hydraulic-style="technical"]) .scada-svg text {
    fill: #263f4e;
  }
  .scada-container:is([data-hydraulic-style="realistic"], [data-hydraulic-style="technical"]) .scada-svg rect[fill^="rgba(0, 0, 0,"] {
    fill: #f1f6f8;
    stroke: #b6c8d1;
  }
  .scada-container:is([data-hydraulic-style="realistic"], [data-hydraulic-style="technical"]) .flow-pipe-bg {
    stroke: #b5c5ce;
    stroke-width: 9;
  }
  .scada-container[data-hydraulic-style="realistic"] :is(#heat-source, #heat-pump-unit, #dhw-tank, #heating-circuit-a) > rect:first-of-type {
    fill: url(#idm-metal);
    stroke: #8ea3ad;
  }
  .scada-container[data-hydraulic-style="realistic"] #heat-pump-unit > g:first-of-type > rect {
    fill: #263943;
  }
  .scada-container[data-hydraulic-style="realistic"] #heat-pump-unit > g:first-of-type > text {
    fill: #f4fafc;
  }
  .scada-container:is([data-hydraulic-style="realistic"], [data-hydraulic-style="glass"]) #heat-pump-unit > g:first-of-type > g text {
    fill: #b7ffe6;
  }
  .scada-container[data-hydraulic-style="realistic"] #heating-circuit-a > rect:nth-of-type(2) {
    fill: #d3dfe4;
  }
  .scada-container[data-hydraulic-style="technical"] :is(#heat-source, #heat-pump-unit, #dhw-tank, #heating-circuit-a) > rect:first-of-type {
    fill: #ffffff;
    stroke: #91aebc;
  }
  .scada-container[data-hydraulic-style="technical"] :is(#heat-pump-unit > g:first-of-type, #heating-circuit-a) > rect {
    fill: #e6f0f5;
    stroke: #aac3ce;
  }
  .scada-container[data-hydraulic-style="glass"] :is(#heat-source, #heat-pump-unit, #heating-circuit-a) > rect:first-of-type {
    fill: url(#idm-glass-panel);
    stroke: #55c5df;
    stroke-opacity: 0.65;
  }
  .scada-container[data-hydraulic-style="glass"] .flow-pipe {
    filter: drop-shadow(0 0 5px currentColor);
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

  @keyframes roomStatusSpin {
    to { --room-status-angle: 360deg; }
  }

  @keyframes roomHeatingPulse {
    0%, 100% { box-shadow: inset 3px 0 #ffa500, 0 0 3px rgba(255, 165, 0, 0.12); }
    50% { box-shadow: inset 3px 0 #ffa500, 0 0 9px rgba(255, 165, 0, 0.3); }
  }

  @keyframes roomReadyWave {
    0%, 100% { background-position: 100% 0, 0 0; }
    50% { background-position: 0 0, 0 0; }
  }

  @keyframes roomReadyBlink {
    0%, 4%, 8%, 100% { box-shadow: 0 0 0 rgba(16, 185, 129, 0); }
    2%, 6% { box-shadow: 0 0 12px rgba(16, 185, 129, 0.55); }
  }

  @keyframes roomFrostShiver {
    0%, 74%, 78%, 82%, 100% { translate: 0 0; }
    75%, 79% { translate: -1px 0; }
    77%, 81% { translate: 1px 0; }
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

  .room-tile:not(.status-advanced).off {
    opacity: 0.58;
  }

  .room-tile:not(.status-advanced).heating {
    animation: roomHeatingPulse 3s ease-in-out infinite;
  }

  .room-tile:not(.status-advanced).idle {
    background:
      linear-gradient(110deg, transparent 20%, rgba(16, 185, 129, 0.08) 40%, rgba(16, 185, 129, 0.16) 50%, rgba(16, 185, 129, 0.08) 60%, transparent 80%),
      var(--idm-bg-glass-card);
    background-size: 220% 100%, auto;
    animation: roomReadyWave 7s ease-in-out infinite;
  }

  .room-tile.status-advanced {
    border-color: transparent;
  }

  .room-tile.status-advanced::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 0;
    padding: 2px;
    border-radius: inherit;
    background: conic-gradient(
      from var(--room-status-angle, 0deg),
      var(--room-status-color) 0deg 150deg,
      #ffffff 155deg 165deg,
      var(--room-status-color) 180deg 330deg,
      #ffffff 335deg 345deg,
      transparent 350deg
    );
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
    animation: roomStatusSpin 5s linear infinite;
  }

  .room-tile > * {
    position: relative;
    z-index: 1;
  }

  .room-tile.status-advanced.heating {
    --room-status-color: #ef4444;
    background: rgba(239, 68, 68, 0.07);
  }

  .room-tile.status-advanced.idle {
    --room-status-color: #10b981;
    background: rgba(16, 185, 129, 0.07);
    animation: roomReadyBlink 8s ease-in-out infinite;
  }

  .room-tile.status-advanced.off {
    --room-status-color: #3b82f6;
    background: rgba(59, 130, 246, 0.07);
    animation: roomFrostShiver 8s step-end infinite;
  }

  .room-tile.status-advanced.cooling {
    border-left-color: var(--idm-accent-cold);
  }

  .room-tile.status-advanced.cooling::before {
    display: none;
  }

  ha-card[data-animations="off"] .room-tile.heating,
  ha-card[data-animations="off"] .room-tile.idle,
  ha-card[data-animations="off"] .room-tile.status-advanced.off,
  ha-card[data-animations="off"] .room-tile.status-advanced::before {
    animation: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .room-tile,
    .room-tile::before {
      animation: none !important;
    }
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
`;function Te(e){if("number"==typeof e)return Number.isFinite(e)?e.toLocaleString("en-US",{useGrouping:!1,maximumFractionDigits:2}):String(e);const t=e.trim().match(/^([+-]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/);if(!t||!t[2]&&!t[3])return e;const i=Number(t[4]||0);if(!Number.isSafeInteger(i)||Math.abs(i)>1e3)return e;const r=`${t[2]}${t[3]||""}`,s=t[2].length+i,o=s<=0?"0":s>=r.length?`${r}${"0".repeat(s-r.length)}`:r.slice(0,s),a=s<=0?`${"0".repeat(-s)}${r}`:s>=r.length?"":r.slice(s);let n=BigInt(o.replace(/^0+(?=\d)/,"")||"0"),l=Number(a.slice(0,2).padEnd(2,"0"));a.length>2&&a[2]>="5"&&l++,100===l&&(n++,l=0);const c=String(l).padStart(2,"0").replace(/0+$/,"");return`${"-"!==t[1]||0n===n&&0===l?"":"-"}${n}${c?`.${c}`:""}`}var Ee={title:"IDM Wärmepumpe",status:"Status",heating:"Heizen",cooling:"Kühlen",dhw:"Warmwasser",idle:"Bereit",off:"Aus",defrost:"Abtauen",auto:"Automatik",manual:"Manuell",eco:"Eco",standby:"Standby",active:"Aktiv",inactive:"Inaktiv",not_available:"N/V",cop:"COP",power:"Leistung",thermal:"Thermisch",electrical:"Elektrisch",outdoor:"Außen",flow:"Vorlauf",return:"Rücklauf",target:"Soll",room:"Raum"},Se={system:"Hydraulik",compact:"Kompakt",expert:"Diagnose"},Me={heat_pump:"Wärmepumpe",heat_source:"Wärmequelle",dhw_tank:"Warmwasserspeicher",heating_circuits:"Heizkreise",zones:"Einzelraumregelung",energy:"Energie & PV",diagnostics:"Experten-Telemetrie"},Ie={compressor:"Verdichter",source_pump:"Quellenpumpe M15",charge_pump:"Ladepumpe M73",circulation_pump:"Zirkulation M64",heating_rod:"E-Heizstab",pv_surplus:"PV-Überschuss",battery:"Batterie",tank_top:"Speicher Oben",tank_bottom:"Speicher Unten",air_intake:"Zuluft / Quelle"},Pe={today_heat:"Wärme Heute",heating_hours:"Heizanteil",cooling_hours:"Kühlanteil",dhw_hours:"WW-Anteil",defrost_hours:"Abtauanteil",frequency:"Frequenz",high_pressure:"Hochdruck",low_pressure:"Niederdruck"},ze={label:"IDM-Integration",automatic:"Automatisch (ohne Integrationseinschränkung)",help:"Optional: Eintrag auswählen, um automatisch nur dessen aktive Entitäten zu durchsuchen. Manuelle Zuordnungen bleiben unabhängig.",loading:"IDM-Entitäten werden geladen …",entries_error:"IDM-Integrationen konnten nicht geladen werden.",empty:"Für diesen Integrationseintrag wurden keine aktiven Entitäten gefunden. Auswahl und Integration prüfen.",retry:"Erneut versuchen"},Re={general:"Allgemein",entities:"Manuelle Entitäten",view_mode:"Standard-Ansicht",theme_mode:"Theme",hydraulic_style:"Hydraulik-Grafik",hydraulic_classic:"Bisherige Darstellung",hydraulic_realistic:"Realistisch",hydraulic_technical:"Technisch",hydraulic_glass:"Glas / futuristisch",hydraulic_style_help:"Unabhängig vom Karten-Theme; betrifft die Hydraulikansicht.",show_rooms:"Räume anzeigen",room_status_style:"Erweiterte Raumstatusfarben (Rot/Grün/Blau)",show_pv:"PV / Solar anzeigen",show_battery:"Batterie anzeigen",show_animation:"Partikel-Animationen aktivieren",show_energy_bar:"Energie-Leiste anzeigen",flow_speed:"Animationsgeschwindigkeit"},He={common:Ee,views:Se,sections:Me,components:Ie,metrics:Pe,integration:ze,editor:Re},Le={title:"IDM Heat Pump",status:"Status",heating:"Heating",cooling:"Cooling",dhw:"Hot Water",idle:"Ready",off:"Off",defrost:"Defrost",auto:"Auto",manual:"Manual",eco:"Eco",standby:"Standby",active:"Active",inactive:"Inactive",not_available:"N/A",cop:"COP",power:"Power",thermal:"Thermal",electrical:"Electrical",outdoor:"Outdoor",flow:"Supply",return:"Return",target:"Target",room:"Room"},Oe={system:"Hydraulics",compact:"Compact",expert:"Diagnostics"},Ve={heat_pump:"Heat Pump",heat_source:"Heat Source",dhw_tank:"Hot Water Tank",heating_circuits:"Heating Circuits",zones:"Zone Modules & Rooms",energy:"Energy & Solar",diagnostics:"Expert Diagnostics"},Fe={compressor:"Compressor",source_pump:"Source Pump M15",charge_pump:"Charge Pump M73",circulation_pump:"Circulation M64",heating_rod:"Immersion Heater",pv_surplus:"PV Surplus",battery:"Battery",tank_top:"Tank Top",tank_bottom:"Tank Bottom",air_intake:"Air Intake / Source"},We={today_heat:"Heat Today",heating_hours:"Heating Ratio",cooling_hours:"Cooling Ratio",dhw_hours:"DHW Ratio",defrost_hours:"Defrost Ratio",frequency:"Frequency",high_pressure:"High Pressure",low_pressure:"Low Pressure"},De={label:"IDM integration",automatic:"Automatic (all integrations)",help:"Optionally select an entry to discover only its active entities. Manual mappings remain independent.",loading:"Loading IDM entities …",entries_error:"Unable to load IDM integrations.",empty:"No active entities were found for this integration entry. Check the selection and integration.",retry:"Retry"},Be={general:"General",entities:"Manual Entities",view_mode:"Default View",theme_mode:"Theme",hydraulic_style:"Hydraulic graphic",hydraulic_classic:"Original",hydraulic_realistic:"Realistic",hydraulic_technical:"Technical",hydraulic_glass:"Glass / futuristic",hydraulic_style_help:"Independent of the card theme; applies to the hydraulics view.",show_rooms:"Show Rooms",room_status_style:"Advanced room status colors (red/green/blue)",show_pv:"Show PV / Solar",show_battery:"Show Battery",show_animation:"Enable Flow Animations",show_energy_bar:"Show Energy Bar",flow_speed:"Animation Speed"},Ue={common:Le,views:Oe,sections:Ve,components:Fe,metrics:We,integration:De,editor:Be};const Ne={de:Object.freeze({__proto__:null,common:Ee,components:Ie,default:He,editor:Re,integration:ze,metrics:Pe,sections:Me,views:Se}),en:Object.freeze({__proto__:null,common:Le,components:Fe,default:Ue,editor:Be,integration:De,metrics:We,sections:Ve,views:Oe})};function qe(e,t="",i="",r){const s=localStorage.getItem("selectedLanguage")||"de";let o;try{o=e.split(".").reduce((e,t)=>e[t],Ne[s])}catch(e){o=void 0}if(void 0===o)try{o=e.split(".").reduce((e,t)=>e[t],Ne.de)}catch(e){o=void 0}if(void 0===o)try{o=e.split(".").reduce((e,t)=>e[t],Ne.en)}catch(e){o=void 0}return void 0===o?e:(""!==t&&""!==i&&(o=o.replace(t,i)),o)}const Ke=["cop","thermal","heat_today","heating","cooling","dhw","defrost"],Ge=["flow","return","cop","thermal","dhw","outdoor"],je=["circuit","pumps","dhw","system"];function Qe(e,t){return[...new Set([...(t||[]).filter(t=>e.includes(t)),...e])]}function Ze(e,t){return Qe([...Ke,...(t||[]).map(e=>`entity:${e.entity}`)],e)}let Ye=class extends ce{constructor(){super(...arguments),this._roomToAdd="",this._roomError="",this._energyToAdd="",this._energyError="",this._integrationError="",this._entriesGeneration=0,this._registry=new Ae(()=>this.requestUpdate())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this._registry.disconnect(),this._entriesGeneration++,this._entriesConnection=void 0}async _loadIntegrations(){const e=this.hass.connection;this._entriesConnection=e,this._integrations=void 0,this._integrationError="";const t=++this._entriesGeneration;try{const e=await this.hass.callWS({type:"config_entries/get",domain:"idm_heatpump"});if(t!==this._entriesGeneration)return;this._integrations=e}catch(e){if(t!==this._entriesGeneration)return;console.error("IDM integration lookup failed:",e),this._integrationError=qe("integration.entries_error")}}setConfig(e){this._config=e}render(){if(!this.hass||!this._config)return N``;const e=[{id:"system",label:qe("views.system")},{id:"compact",label:qe("views.compact")},{id:"expert",label:qe("views.expert")}];this._entriesConnection!==this.hass.connection&&this._loadIntegrations(),this._registry.update(this.hass,this._config.integration_entry);const t=this._config.entities||{},i=ke(this.hass,this._config,this._registry.entities).rooms,r=this._config.room_entities??i.map(e=>e.entity_id),s=Ze(this._config.metric_order,this._config.energy_entities),o={cop:"COP",thermal:"Thermische Leistung",heat_today:"Wärme heute",heating:"Heizanteil",cooling:"Kühlanteil",dhw:"Warmwasseranteil",defrost:"Abtauanteil"};for(const e of this._config.energy_entities||[])o[`entity:${e.entity}`]=e.name?.trim()||this.hass.states[e.entity]?.attributes.friendly_name||e.entity;const a=Qe(Ge,this._config.compact_order),n={flow:"Vorlauf",return:"Rücklauf",cop:"COP",thermal:"Thermische Leistung",dhw:"Warmwasser",outdoor:"Außentemperatur"},l=Qe(je,this._config.expert_order),c={circuit:"Kältekreis & Verdichter",pumps:"Pumpen & Hydraulik",dhw:"Warmwasser & HK A",system:"System & Integration"};return N`
      <div class="editor-container">
        <!-- Title -->
        <div class="editor-row">
          <label class="editor-label">${qe("common.title")}</label>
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
          <label class="editor-label" for="idm-hydraulic-style">${qe("editor.hydraulic_style")}</label>
          <select id="idm-hydraulic-style" class="editor-select" .value="${this._config.hydraulic_style||"classic"}"
            .configValue="${"hydraulic_style"}" @change="${this._valueChanged}">
            <option value="classic">${qe("editor.hydraulic_classic")}</option>
            <option value="realistic">${qe("editor.hydraulic_realistic")}</option>
            <option value="technical">${qe("editor.hydraulic_technical")}</option>
            <option value="glass">${qe("editor.hydraulic_glass")}</option>
          </select>
          <p class="editor-help-text">${qe("editor.hydraulic_style_help")}</p>
        </div>

        <div class="editor-row">
          <label class="editor-label" for="idm-integration">${qe("integration.label")}</label>
          <select id="idm-integration" class="editor-select" .value="${this._config.integration_entry||""}"
            .configValue="${"integration_entry"}" @change="${this._valueChanged}">
            <option value="" ?selected="${!this._config.integration_entry}">${qe("integration.automatic")}</option>
            ${this._config.integration_entry&&!this._integrations?.some(e=>e.entry_id===this._config.integration_entry)?N`<option value="${this._config.integration_entry}" selected>${this._config.integration_entry}</option>`:""}
            ${this._integrations?.map(e=>N`<option value="${e.entry_id}" ?selected="${e.entry_id===this._config.integration_entry}">${e.title} (${e.entry_id})</option>`)}
          </select>
          <p class="editor-help-text">${qe("integration.help")}</p>
          ${this._integrationError?N`<p class="editor-error" role="alert">${this._integrationError}
            <button type="button" @click="${()=>this._loadIntegrations()}">${qe("integration.retry")}</button></p>`:""}
          ${this._config.integration_entry&&this._registry.error?N`<p class="editor-error" role="alert">${this._registry.error}
            <button type="button" @click="${()=>this._registry.retry()}">${qe("integration.retry")}</button></p>`:""}
          ${!this._config.integration_entry||this._registry.error||this._registry.entities?"":N`<p class="editor-help-text">${qe("integration.loading")}</p>`}
          ${this._config.integration_entry&&0===this._registry.entities?.length?N`<p class="editor-error" role="alert">${qe("integration.empty")}</p>`:""}
        </div>

        <div class="editor-row">
          <label class="editor-label">Entitätspräfix für automatische Erkennung</label>
          <input class="editor-input" type="text" .value="${this._config.entity_prefix||""}"
            .configValue="${"entity_prefix"}" @change="${this._valueChanged}" placeholder="z. B. meine_wp_" />
          <p class="editor-help-text">Optional: begrenzt die automatische Suche auf dieses Präfix. Manuelle Zuordnungen bleiben unabhängig.</p>
        </div>

        <!-- Default View -->
        <div class="editor-row">
          <label class="editor-label">${qe("editor.view_mode")}</label>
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
            ${qe("editor.show_rooms")}
          </label>

          <label class="editor-checkbox-label">
            <input
              type="checkbox"
              .checked="${!0===this._config.room_status_style}"
              .configValue="${"room_status_style"}"
              @change="${this._checkboxChanged}"
            />
            ${qe("editor.room_status_style")}
          </label>

          <label class="editor-checkbox-label">
            <input
              type="checkbox"
              .checked="${!1!==this._config.show_animation}"
              .configValue="${"show_animation"}"
              @change="${this._checkboxChanged}"
            />
            ${qe("editor.show_animation")}
          </label>

          <label class="editor-checkbox-label">
            <input
              type="checkbox"
              .checked="${!1!==this._config.show_pv}"
              .configValue="${"show_pv"}"
              @change="${this._checkboxChanged}"
            />
            ${qe("editor.show_pv")}
          </label>

          <label class="editor-checkbox-label">
            <input
              type="checkbox"
              .checked="${!1!==this._config.show_battery}"
              .configValue="${"show_battery"}"
              @change="${this._checkboxChanged}"
            />
            ${qe("editor.show_battery")}
          </label>

          <label class="editor-checkbox-label">
            <input
              type="checkbox"
              .checked="${!1!==this._config.show_energy_bar}"
              .configValue="${"show_energy_bar"}"
              @change="${this._checkboxChanged}"
            />
            ${qe("editor.show_energy_bar")}
          </label>
          ${["m15","m73","m64"].map(e=>N`
            <label class="editor-checkbox-label">
              <input type="checkbox" .checked="${!1!==this._config[`show_pump_${e}`]}"
                .configValue="${`show_pump_${e}`}" @change="${this._checkboxChanged}" />
              Pumpe ${e.toUpperCase()} anzeigen
            </label>
          `)}
        </div>
        ${[["show_dhw","Warmwasserspeicher in Hydraulik"],["show_heating_circuit","Heizkreis in Hydraulik"]].map(([e,t])=>N`
          <label class="editor-row"><span class="editor-label">${t}</span>
            <select class="editor-select" .value="${void 0===this._config[e]?"auto":String(this._config[e])}"
              @change="${t=>this._setHydraulicVisibility(e,t.target.value)}">
              <option value="auto" ?selected="${void 0===this._config[e]}">Automatisch nach Entitäten</option>
              <option value="true" ?selected="${!0===this._config[e]}">Immer anzeigen</option>
              <option value="false" ?selected="${!1===this._config[e]}">Ausblenden</option>
            </select>
          </label>
        `)}
        <p class="editor-help-text">Die Hydraulik ist ein vereinfachtes Schema, kein Abbild der tatsächlichen Verrohrung. Fehlende Entitäten beweisen nicht, dass eine Komponente fehlt; die Auswahl kann manuell angepasst werden.</p>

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

        <div class="editor-section-header">Energiekacheln unter der Hydraulik</div>
        <p class="editor-help-text">Kacheln ein- oder ausblenden, sortieren und beliebige Entitäten ergänzen. Auch Takte und Laufzeiten sind möglich.</p>
        ${s.map((e,t)=>N`
          <div class="editor-order-row">
            <label class="editor-room"><span>
              <input type="checkbox" .checked="${!this._config.hidden_metrics?.includes(e)}"
                @change="${t=>this._setTileVisibility("hidden_metrics",e,t.target.checked)}" />
              ${o[e]}
            </span>
            ${e.startsWith("entity:")?N`<input class="editor-input" aria-label="Anzeigename für ${e.slice(7)}"
              placeholder="${e.slice(7)}" .value="${this._config.energy_entities?.find(t=>t.entity===e.slice(7))?.name||""}"
              @change="${t=>this._setEnergyName(e.slice(7),t.target.value)}" />`:""}
            </label>
            <button type="button" aria-label="${o[e]} nach oben" ?disabled="${0===t}" @click="${()=>this._moveMetric(s,t,-1)}">↑</button>
            <button type="button" aria-label="${o[e]} nach unten" ?disabled="${t===s.length-1}" @click="${()=>this._moveMetric(s,t,1)}">↓</button>
            ${e.startsWith("entity:")?N`<button type="button" aria-label="${o[e]} entfernen"
              @click="${()=>this._removeEnergyEntity(e.slice(7))}">×</button>`:""}
          </div>
        `)}
        <div class="editor-order-row">
          <input class="editor-input editor-room" list="idm-energy-entities" placeholder="sensor.takte oder sensor.laufzeit"
            .value="${this._energyToAdd}" @input="${e=>{this._energyToAdd=e.target.value,this._energyError=""}}" />
          <datalist id="idm-energy-entities">
            ${Object.keys(this.hass.states).map(e=>N`<option value="${e}"></option>`)}
          </datalist>
          <button type="button" @click="${this._addEnergyEntity}">Hinzufügen</button>
        </div>
        ${this._energyError?N`<p class="editor-error" role="alert">${this._energyError}</p>`:""}

        <div class="editor-section-header">Kompaktkacheln</div>
        ${a.map((e,t)=>N`
          <div class="editor-order-row">
            <label class="editor-room"><span><input type="checkbox" .checked="${!this._config.hidden_compact?.includes(e)}"
              @change="${t=>this._setTileVisibility("hidden_compact",e,t.target.checked)}" /> ${n[e]}</span></label>
            <button type="button" aria-label="Kompakt ${n[e]} nach oben" ?disabled="${0===t}"
              @click="${()=>this._moveTile("compact_order",a,t,-1)}">↑</button>
            <button type="button" aria-label="Kompakt ${n[e]} nach unten" ?disabled="${t===a.length-1}"
              @click="${()=>this._moveTile("compact_order",a,t,1)}">↓</button>
          </div>
        `)}

        <div class="editor-section-header">Diagnosekacheln</div>
        ${l.map((e,t)=>N`
          <div class="editor-order-row">
            <label class="editor-room"><span><input type="checkbox" .checked="${!this._config.hidden_expert?.includes(e)}"
              @change="${t=>this._setTileVisibility("hidden_expert",e,t.target.checked)}" /> ${c[e]}</span></label>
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
    `}_setRoomIds(e){this._config={...this._config,room_entities:e},ye(this,"config-changed",{config:this._config})}_moveRoom(e,t,i){const r=[...e];[r[t],r[t+i]]=[r[t+i],r[t]],this._setRoomIds(r)}_setRoomName(e,t){const i={...this._config.room_names};t.trim()?i[e]=t.trim():delete i[e],this._config={...this._config,room_names:i},ye(this,"config-changed",{config:this._config})}_addRoom(e){const t=this._roomToAdd.trim();/^(climate|sensor)\./.test(t)&&this.hass.states[t]?e.includes(t)?this._roomError="Dieser Raum ist bereits in der Liste.":(this._roomToAdd="",this._roomError="",this._setRoomIds([...e,t])):this._roomError="Bitte eine vorhandene climate- oder sensor-Entität auswählen."}_resetRooms(){const{room_entities:e,...t}=this._config;this._config=t,ye(this,"config-changed",{config:this._config})}_moveMetric(e,t,i){this._moveTile("metric_order",e,t,i)}_setTileVisibility(e,t,i){const r=(this._config[e]||[]).filter(e=>e!==t);i||r.push(t),this._config={...this._config,[e]:r},ye(this,"config-changed",{config:this._config})}_setHydraulicVisibility(e,t){const i={...this._config};"auto"===t?delete i[e]:i[e]="true"===t,this._config=i,ye(this,"config-changed",{config:i})}_addEnergyEntity(){const e=this._energyToAdd.trim();this.hass.states[e]?this._config.energy_entities?.some(t=>t.entity===e)?this._energyError="Diese Entität ist bereits in der Energieleiste.":(this._config={...this._config,energy_entities:[...this._config.energy_entities||[],{entity:e}]},this._energyToAdd="",this._energyError="",ye(this,"config-changed",{config:this._config})):this._energyError="Bitte eine vorhandene Entität auswählen."}_removeEnergyEntity(e){const t=`entity:${e}`;this._config={...this._config,energy_entities:(this._config.energy_entities||[]).filter(t=>t.entity!==e),metric_order:this._config.metric_order?.filter(e=>e!==t),hidden_metrics:this._config.hidden_metrics?.filter(e=>e!==t)},ye(this,"config-changed",{config:this._config})}_setEnergyName(e,t){this._config={...this._config,energy_entities:(this._config.energy_entities||[]).map(i=>i.entity===e?{...i,name:t.trim()||void 0}:i)},ye(this,"config-changed",{config:this._config})}_moveTile(e,t,i,r){const s=[...t];[s[i],s[i+r]]=[s[i+r],s[i]],this._config={...this._config,[e]:s},ye(this,"config-changed",{config:this._config})}_valueChanged(e){if(!this._config||!this.hass)return;const t=e.target,i=t.configValue;i&&(this._config={...this._config,[i]:t.value},ye(this,"config-changed",{config:this._config}))}_checkboxChanged(e){if(!this._config||!this.hass)return;const t=e.target,i=t.configValue;i&&(this._config={...this._config,[i]:t.checked},ye(this,"config-changed",{config:this._config}))}_entityChanged(e){if(!this._config||!this.hass)return;const t=e.target,i=t.entityKey;if(!i)return;const r={...this._config.entities||{}};""===t.value.trim()?delete r[i]:r[i]=t.value.trim(),this._config={...this._config,entities:r},ye(this,"config-changed",{config:this._config})}static{this.styles=a`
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
  `}};e([me({attribute:!1})],Ye.prototype,"hass",void 0),e([fe()],Ye.prototype,"_config",void 0),e([fe()],Ye.prototype,"_roomToAdd",void 0),e([fe()],Ye.prototype,"_roomError",void 0),e([fe()],Ye.prototype,"_energyToAdd",void 0),e([fe()],Ye.prototype,"_energyError",void 0),e([fe()],Ye.prototype,"_integrations",void 0),e([fe()],Ye.prototype,"_integrationError",void 0),Ye=e([pe("idm-heatpump-card-editor")],Ye);const Je=CSS;try{Je.registerProperty?.({name:"--room-status-angle",syntax:"<angle>",inherits:!1,initialValue:"0deg"})}catch(e){if(!(e instanceof DOMException)||"InvalidModificationError"!==e.name)throw e}window.customCards=window.customCards||[],window.customCards.push({type:"idm-heatpump-card",name:"IDM Heat Pump Card",description:"A modern, premium SCADA hydraulic dashboard and energy monitor for IDM heat pumps",preview:!0,documentationURL:"https://github.com/Eidolf/er-ha-dashboard-idm-card"}),console.info("%c IDM-HEATPUMP-CARD %c v1.0.3 ","color: white; background: #0084ff; font-weight: 700; border-radius: 4px 0 0 4px; padding: 2px 6px;","color: #0084ff; background: rgba(0, 132, 255, 0.15); font-weight: 700; border-radius: 0 4px 4px 0; padding: 2px 6px;");let Xe=class extends ce{constructor(){super(...arguments),this._activeView="system",this._actionError="",this._registry=new Ae(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this._registry.disconnect()}connectedCallback(){super.connectedCallback(),this.requestUpdate()}static async getConfigElement(){return document.createElement("idm-heatpump-card-editor")}static getStubConfig(){return{type:"custom:idm-heatpump-card",device:"auto",view:"system",show_rooms:!0,show_pv:!0,show_battery:!0,show_animation:!0,show_energy_bar:!0}}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config={show_rooms:!0,show_pv:!0,show_battery:!0,show_animation:!0,show_header:!0,show_energy_bar:!0,view:"system",...e},this._config.view&&(this._activeView=this._config.view)}getCardSize(){return"compact"===this._activeView?3:7}render(){if(!this.hass||!this._config)return N``;if(this._registry.update(this.hass,this._config.integration_entry),this._config.integration_entry&&(this._registry.error||!this._registry.entities))return N`<ha-card><div class="card-container" role="status">
        ${this._registry.error||qe("integration.loading")}
        ${this._registry.error?N`<button @click="${()=>this._registry.retry()}">${qe("integration.retry")}</button>`:""}
      </div></ha-card>`;const e=ke(this.hass,this._config,this._registry.entities);let t="idle",i=qe("common.idle");return e.dhwRequest?(t="dhw",i=qe("common.dhw")):e.heatRequest||e.compressorActive&&("heating"===e.operatingMode||"heizen"===e.operatingMode)?(t="heating",i=qe("common.heating")):(e.coolRequest||e.compressorActive&&("cooling"===e.operatingMode||"kuhlen"===e.operatingMode))&&(t="cooling",i=qe("common.cooling")),N`
      <ha-card data-theme="${this._config.theme||"auto"}" data-animations="${!1===this._config.show_animation?"off":"on"}">
        <div class="card-container">
          ${this._config.integration_entry&&0===this._registry.entities?.length?N`<div class="action-error" role="alert">${qe("integration.empty")}</div>`:""}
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
                      <h1 class="header-title">${this._config.title||qe("common.title")}</h1>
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
                                • ${qe("common.outdoor")}: ${e.outdoorTemp.toFixed(1)}°C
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
                      ${qe("views.system")}
                    </button>
                    <button
                      class="view-tab ${"compact"===this._activeView?"active":""}"
                      @click="${()=>this._switchView("compact")}"
                    >
                      ${qe("views.compact")}
                    </button>
                    <button
                      class="view-tab ${"expert"===this._activeView?"active":""}"
                      @click="${()=>this._switchView("expert")}"
                    >
                      ${qe("views.expert")}
                    </button>
                  </div>
                </div>
              `:""}

          <!-- View Body -->
          ${this._renderActiveView(e)}
          ${this._actionError?N`<div class="action-error" role="alert">${this._actionError}</div>`:""}
        </div>
      </ha-card>
    `}_renderActiveView(e){const t=e=>this._handleEntityClick(e),i=e=>this._handleToggleEntity(e);switch(this._activeView){case"compact":return function(e,t,i){const r=void 0!==e.outdoorTemp?`${e.outdoorTemp.toFixed(1)}°C`:"--",s=void 0!==e.flowTemp?`${e.flowTemp.toFixed(1)}°C`:"--",o=void 0!==e.returnTemp?`${e.returnTemp.toFixed(1)}°C`:"--",a=void 0!==e.thermalPower?`${e.thermalPower.toFixed(1)} kW`:"--",n=void 0!==e.copCurrent?e.copCurrent.toFixed(2):"--",l=void 0!==e.dhwTempTop?`${e.dhwTempTop.toFixed(1)}°C`:"--",c=Qe(Ge,t.compact_order);return N`
    <div class="compact-view">
      <!-- Main Status Row -->
      <div class="quick-stats-bar">
        ${t.hidden_compact?.includes("flow")?"":N`<div
          class="stat-pill clickable"
          style="order: ${c.indexOf("flow")}; border-left: 3px solid ${e.flowTempColor}"
          @click="${()=>i(e.entityIds.flowTemp)}"
          title="Vorlauftemperatur"
        >
          <span class="label">${qe("common.flow")}</span>
          <div class="value-row">
            <span class="value" style="color: ${e.flowTempColor}">${s}</span>
          </div>
        </div>`}

        ${t.hidden_compact?.includes("return")?"":N`<div
          class="stat-pill clickable"
          style="order: ${c.indexOf("return")}; border-left: 3px solid ${e.returnTempColor}"
          @click="${()=>i(e.entityIds.returnTemp)}"
          title="Rücklauftemperatur"
        >
          <span class="label">${qe("common.return")}</span>
          <div class="value-row">
            <span class="value" style="color: ${e.returnTempColor}">${o}</span>
          </div>
        </div>`}

        ${!t.hidden_compact?.includes("cop")&&e.entityIds.copCurrent?N`<div
          class="stat-pill clickable"
          style="order: ${c.indexOf("cop")}; border-left: 3px solid #10b981"
          @click="${()=>i(e.entityIds.copCurrent)}"
          title="Momentan-COP"
        >
          <span class="label">${qe("common.cop")}</span>
          <div class="value-row">
            <span class="value" style="color: #10b981">${n}</span>
          </div>
        </div>`:""}

        ${t.hidden_compact?.includes("thermal")?"":N`<div
          class="stat-pill clickable"
          style="order: ${c.indexOf("thermal")}; border-left: 3px solid #ffa500"
          @click="${()=>i(e.entityIds.thermalPower)}"
          title="Thermische Leistung"
        >
          <span class="label">${qe("common.thermal")}</span>
          <div class="value-row">
            <span class="value" style="color: #ffa500">${a}</span>
          </div>
        </div>`}

        ${t.hidden_compact?.includes("dhw")?"":N`<div
          class="stat-pill clickable"
          style="order: ${c.indexOf("dhw")}; border-left: 3px solid ${e.dhwColorTop}"
          @click="${()=>i(e.entityIds.dhwTempTop)}"
          title="Warmwasser Oben"
        >
          <span class="label">${qe("common.dhw")}</span>
          <div class="value-row">
            <span class="value" style="color: ${e.dhwColorTop}">${l}</span>
          </div>
        </div>`}

        ${t.hidden_compact?.includes("outdoor")?"":N`<div
          class="stat-pill clickable"
          style="order: ${c.indexOf("outdoor")}; border-left: 3px solid #00c8ff"
          @click="${()=>i(e.entityIds.outdoorTemp)}"
          title="Außentemperatur"
        >
          <span class="label">${qe("common.outdoor")}</span>
          <div class="value-row">
            <span class="value" style="color: #00c8ff">${r}</span>
          </div>
        </div>`}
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
  `}(e,this._config,t);case"expert":return function(e,t,i){const r=Qe(je,t.expert_order);return N`
    <div class="expert-grid">
      <!-- Thermodynamic Circuit -->
      ${t.hidden_expert?.includes("circuit")?"":N`<div class="expert-card" style="order: ${r.indexOf("circuit")}">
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
        ${e.entityIds.copCurrent?N`<div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.copCurrent)}"
        >
          <span class="telemetry-label">Momentan-COP</span>
          <span class="telemetry-value" style="color: #10b981">${e.copCurrent?.toFixed(2)??"--"}</span>
        </div>`:""}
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
      </div>`}

      <!-- Hydraulics & Pumps -->
      ${t.hidden_expert?.includes("pumps")?"":N`<div class="expert-card" style="order: ${r.indexOf("pumps")}">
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
            ${void 0!==e.electricHeaterPower?`${Te(e.electricHeaterPower)} W`:"--"}
          </span>
        </div>
      </div>`}

      <!-- Hot Water & Heating Circuit -->
      ${t.hidden_expert?.includes("dhw")?"":N`<div class="expert-card" style="order: ${r.indexOf("dhw")}">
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
      </div>`}

      <!-- System & Diagnostics -->
      ${t.hidden_expert?.includes("system")?"":N`<div class="expert-card" style="order: ${r.indexOf("system")}">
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
      </div>`}
    </div>
  `}(e,this._config,t);default:return N`
          ${function(e,t,i,r){const s=!1!==t.show_animation,o=s&&(e.pumpChargeM73.active||e.compressorActive)?`flow-particles ${t.flow_speed||"normal"}`:"",a=e.compressorActive,n=e.pumpSourceM15.active,l=e.pumpChargeM73.active,c=e.pumpCirculationM64.active,d=e.electricHeaterActive,p=t.show_dhw??!!(e.entityIds.dhwTempTop||e.entityIds.dhwTempBottom||e.entityIds.dhwTargetTemp||e.entityIds.dhwRequest||e.entityIds.dhwMode||e.entityIds.dhwBoost||e.entityIds.pumpChargeM73||e.entityIds.pumpCirculationM64),h=t.show_heating_circuit??!!(e.entityIds.hkAFlow||e.entityIds.hkATargetFlow||e.entityIds.hkARoomTemp||e.entityIds.hkAMode||e.entityIds.flowTemp||e.entityIds.heatRequest),u=void 0!==e.outdoorTemp?`${e.outdoorTemp.toFixed(1)}°C`:"--",m=void 0!==e.flowTemp?`${e.flowTemp.toFixed(1)}°C`:"--",f=void 0!==e.returnTemp?`${e.returnTemp.toFixed(1)}°C`:"--",g=void 0!==e.dhwTempTop?`${e.dhwTempTop.toFixed(1)}°C`:"--",_=void 0!==e.dhwTempBottom?`${e.dhwTempBottom.toFixed(1)}°C`:"--",y=void 0!==e.hkA.flowTemp?`${e.hkA.flowTemp.toFixed(1)}°C`:"--",b=void 0!==e.hkA.targetFlow?`${e.hkA.targetFlow.toFixed(1)}°C`:"--",v=void 0!==e.thermalPower?`${e.thermalPower.toFixed(1)} kW`:"--",w=void 0!==e.copCurrent?e.copCurrent.toFixed(2):"--",x=void 0!==e.electricHeaterPower?`${Te(e.electricHeaterPower)} W`:"--";return N`
    <div class="scada-container" data-hydraulic-style="${t.hydraulic_style||"classic"}">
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

          <linearGradient id="idm-metal" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#b9c5cb" />
            <stop offset="20%" stop-color="#f8fafb" />
            <stop offset="75%" stop-color="#e4eaed" />
            <stop offset="100%" stop-color="#aebdc5" />
          </linearGradient>
          <linearGradient id="idm-metal-side" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#aab8bf" />
            <stop offset="100%" stop-color="#6e808a" />
          </linearGradient>
          <linearGradient id="idm-glass-panel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#29485c" stop-opacity="0.9" />
            <stop offset="100%" stop-color="#142334" stop-opacity="0.95" />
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
          ${"realistic"===t.hydraulic_style?q`
            <path d="M 4 0 L 16 -9 H 128 L 120 0 Z" fill="#f8fafb" stroke="#adbdc5" pointer-events="none" />
            <path d="M 120 0 L 128 -9 V 170 L 120 180 Z" fill="url(#idm-metal-side)" stroke="#8699a2" pointer-events="none" />
          `:""}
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
            ${e.entityIds.pumpSourceM15&&!e.entityIds.fan?q`
              <path d="M-20,-18 H8 Q20,-18 20,-10 Q20,-2 8,-2 H-8 Q-20,-2 -20,6 Q-20,14 -8,14 H20"
                fill="none" stroke="#00c8ff" stroke-width="4" stroke-linecap="round" />
            `:q`<g class="${e.fanActive&&s?"rotating-fan":""}">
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
              ${u}
            </text>
          </g>
        </g>

        <!-- Source Pipes (Connecting Heat Source <-> HP) -->
        <!-- Source Inflow (Suction / Ambient air into HP, Left -> Right: x=160 -> x=260) -->
        <path d="M 160 190 L 260 190" class="flow-pipe-bg" />
        <path d="M 160 190 L 260 190" class="flow-pipe" stroke="#00c8ff" />
        <path d="M 160 190 L 260 190" class="${(n||!e.entityIds.pumpSourceM15&&e.fanActive)&&s?"flow-particles":""}" stroke="#ffffff" />
        <!-- Direction Arrow Left -> Right -->
        <polygon points="210,186 218,190 210,194" fill="#00c8ff" opacity="0.9" />

        <!-- Source Outflow (Exhaust / Return air from HP, Right -> Left: x=260 -> x=160) -->
        <path d="M 260 270 L 160 270" class="flow-pipe-bg" />
        <path d="M 260 270 L 160 270" class="flow-pipe" stroke="#0084ff" />
        <path d="M 260 270 L 160 270" class="${(n||!e.entityIds.pumpSourceM15&&e.fanActive)&&s?"flow-particles":""}" stroke="#ffffff" />
        <!-- Direction Arrow Right -> Left -->
        <polygon points="210,266 202,270 210,274" fill="#0084ff" opacity="0.9" />

        <!-- Pump M15 (Source Pump) on return line -->
        ${!1!==t.show_pump_m15&&e.entityIds.pumpSourceM15?q`<g
          id="pump-m15"
          class="svg-clickable"
          transform="translate(195, 270)"
          @click="${()=>i(e.entityIds.pumpSourceM15)}"
        >
          <circle cx="0" cy="0" r="13" fill="#0f172a" stroke="${n?"#00c8ff":"rgba(255, 255, 255, 0.2)"}" stroke-width="1.5" class="${n?"pump-glow":""}" />
          <g class="${n&&s?"rotating-pump":""}">
            <path d="M-6,0 L6,0 M0,-6 L0,6" stroke="${n?"#00c8ff":"#64748b"}" stroke-width="2" stroke-linecap="round" />
            <circle cx="0" cy="0" r="2" fill="#ffffff" />
          </g>
          <text x="0" y="22" text-anchor="middle" fill="rgba(255, 255, 255, 0.6)" font-size="7" font-weight="600">M15</text>
        </g>`:""}


        <!-- ========================================== -->
        <!-- 2. CENTER: HEAT PUMP HOUSING              -->
        <!-- ========================================== -->
        <g id="heat-pump-unit" transform="translate(260, 110)">
          ${"realistic"===t.hydraulic_style?q`
            <path d="M 4 0 L 18 -10 H 272 L 260 0 Z" fill="#f8fafb" stroke="#adbdc5" pointer-events="none" />
            <path d="M 260 0 L 272 -10 V 228 L 260 240 Z" fill="url(#idm-metal-side)" stroke="#8699a2" pointer-events="none" />
          `:""}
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

          ${"realistic"===t.hydraulic_style?q`
            <path d="M 16 194 H 244" stroke="#b4c3ca" stroke-width="1" pointer-events="none" />
            <rect x="6" y="7" width="4" height="18" rx="2" fill="#e8753d" pointer-events="none" />
          `:""}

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
          ${e.entityIds.copCurrent?q`<g
            class="svg-clickable"
            transform="translate(15, 38)"
            @click="${()=>i(e.entityIds.copCurrent)}"
          >
            <rect x="0" y="0" width="110" height="28" rx="6" fill="rgba(0, 0, 0, 0.45)" stroke="rgba(255, 255, 255, 0.08)" />
            <text x="55" y="10" text-anchor="middle" fill="rgba(255, 255, 255, 0.6)" font-size="8">COP</text>
            <text x="55" y="23" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">${w}</text>
          </g>`:""}

          <g
            class="svg-clickable"
            transform="translate(135, 38)"
            @click="${()=>i(e.entityIds.thermalPower)}"
          >
            <rect x="0" y="0" width="110" height="28" rx="6" fill="rgba(0, 0, 0, 0.45)" stroke="rgba(255, 255, 255, 0.08)" />
            <text x="55" y="10" text-anchor="middle" fill="rgba(255, 255, 255, 0.6)" font-size="8">TH. LEISTUNG</text>
            <text x="55" y="23" text-anchor="middle" fill="#ffa500" font-size="11" font-weight="700">${v}</text>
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
            <g class="${a&&s?"rotating-compressor":""}">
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

          ${!1!==t.show_pv?q`<g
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
        ${p?q`<g id="dhw-tank" transform="translate(320, 10)">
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
            <text x="30" y="38" fill="#ffffff" font-size="11" font-weight="700">${g}</text>
            <text x="30" y="27" fill="rgba(255, 255, 255, 0.5)" font-size="7">OBEN</text>
          </g>

          <!-- Bottom Temperature Gauge -->
          <g
            class="svg-clickable"
            @click="${()=>i(e.entityIds.dhwTempBottom)}"
          >
            <circle cx="85" cy="34" r="3.5" fill="${e.dhwColorBottom}" />
            <text x="93" y="38" fill="#ffffff" font-size="11" font-weight="700">${_}</text>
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
        <path d="M 390 110 L 390 90" class="${e.dhwRequest&&s?"flow-particles":""}" stroke="#ffffff" />
        ${e.dhwRequest?q`<polygon points="386,100 390,92 394,100" fill="${e.dhwColorTop}" />`:""}

        <!-- Pump M73 (Charge Pump) -->
        ${!1!==t.show_pump_m73&&e.entityIds.pumpChargeM73?q`<g
          id="pump-m73"
          class="svg-clickable"
          transform="translate(390, 100)"
          @click="${()=>i(e.entityIds.pumpChargeM73)}"
        >
          <circle cx="0" cy="0" r="8" fill="#1e293b" stroke="${l?"#ffa500":"rgba(255, 255, 255, 0.2)"}" stroke-width="1.5" class="${l?"pump-glow":""}" />
          <g class="${l&&s?"rotating-pump":""}">
            <path d="M-4,0 L4,0 M0,-4 L0,4" stroke="${l?"#ffa500":"#94a3b8"}" stroke-width="2" stroke-linecap="round" />
            <circle cx="0" cy="0" r="2" fill="#ffffff" />
          </g>
          <text x="12" y="3" fill="${l?"#ffa500":"rgba(255, 255, 255, 0.6)"}" font-size="8" font-weight="600">M73</text>
        </g>`:""}
        ${!1!==t.show_pump_m64&&e.entityIds.pumpCirculationM64?q`<g
          id="pump-m64" class="svg-clickable" transform="translate(480, 52)"
          @click="${()=>i(e.entityIds.pumpCirculationM64)}">
          <circle cx="0" cy="0" r="12" fill="#1e293b" stroke="${c?"#00c8ff":"rgba(255, 255, 255, 0.2)"}" stroke-width="1.5" />
          <g class="${c&&s?"rotating-pump":""}">
            <path d="M-5,0 L5,0 M0,-5 L0,5" stroke="${c?"#00c8ff":"#94a3b8"}" stroke-width="1.8" stroke-linecap="round" />
          </g>
          <text x="18" y="4" fill="rgba(255, 255, 255, 0.7)" font-size="8" font-weight="600">Zirkulation M64</text>
        </g>`:""}`:""}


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
          <rect x="0" y="0" width="140" height="50" rx="8" fill="rgba(0, 0, 0, 0.35)" stroke="${d?"#ff4d4d":"rgba(255, 255, 255, 0.1)"}" stroke-width="1.5" class="${d&&s?"heater-glow":""}" />
          <text x="70" y="16" text-anchor="middle" fill="${d?"#ff4d4d":"rgba(255, 255, 255, 0.7)"}" font-size="9" font-weight="700">
            E-HEIZSTAB ${d?"AKTIV":""}
          </text>
          <!-- Heating element zigzag -->
          <path d="M 20 32 L 35 25 L 50 35 L 65 25 L 80 35 L 95 25 L 110 32" fill="none" stroke="${d?"#ff4d4d":"#64748b"}" stroke-width="2.5" stroke-linecap="round" />
          <text x="70" y="44" text-anchor="middle" fill="${d?"#ffa500":"rgba(255, 255, 255, 0.5)"}" font-size="8" font-weight="600">${x}</text>
        </g>

        <!-- PV & Battery Badges -->
        ${!1!==t.show_pv&&void 0!==e.pvSurplus?q`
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

        ${!1!==t.show_battery&&void 0!==e.batterySoc?q`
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
        ${h?q`<path d="M 520 160 L 680 160" class="flow-pipe-bg" />
        <path d="M 520 160 L 680 160" class="flow-pipe" stroke="${e.flowTempColor}" />
        <path d="M 520 160 L 680 160" class="${o}" stroke="#ffffff" />
        <!-- Direction Arrow Left -> Right -->
        <polygon points="620,156 630,160 620,164" fill="${e.flowTempColor}" opacity="0.9" />

        <!-- Return (Rücklauf) Main Pipe: Right -> Left into HP (x=680 -> x=520) -->
        <path d="M 680 250 L 520 250" class="flow-pipe-bg" />
        <path d="M 680 250 L 520 250" class="flow-pipe" stroke="${e.returnTempColor}" />
        <path d="M 680 250 L 520 250" class="${o}" stroke="#ffffff" />
        <!-- Direction Arrow Right -> Left -->
        <polygon points="580,246 570,250 580,254" fill="${e.returnTempColor}" opacity="0.9" />

        <!-- Vorlauf & Rücklauf Badges over pipes -->
        <g
          class="svg-clickable"
          transform="translate(555, 126)"
          @click="${()=>i(e.entityIds.flowTemp||e.entityIds.hkAFlow)}"
        >
          <rect x="0" y="0" width="86" height="24" rx="6" fill="rgba(0, 0, 0, 0.6)" stroke="${e.flowTempColor}" stroke-width="1" />
          <text x="43" y="16" text-anchor="middle" fill="${e.flowTempColor}" font-size="11" font-weight="700">VL ${m}</text>
        </g>

        <g
          class="svg-clickable"
          transform="translate(555, 258)"
          @click="${()=>i(e.entityIds.returnTemp)}"
        >
          <rect x="0" y="0" width="86" height="24" rx="6" fill="rgba(0, 0, 0, 0.6)" stroke="${e.returnTempColor}" stroke-width="1" />
          <text x="43" y="16" text-anchor="middle" fill="${e.returnTempColor}" font-size="11" font-weight="700">RL ${f}</text>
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
              <text x="105" y="14" text-anchor="end" fill="${e.hkA.flowColor}" font-size="11" font-weight="700">${y}</text>
            </g>

            <g
              class="svg-clickable"
              @click="${()=>i(e.entityIds.hkATargetFlow)}"
            >
              <text x="0" y="36" fill="rgba(255, 255, 255, 0.6)" font-size="9">Vorlauf Soll:</text>
              <text x="105" y="36" text-anchor="end" fill="#ffffff" font-size="11" font-weight="700">${b}</text>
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

        </g>`:""}
      </svg>
    </div>
    <div class="scada-actions">
      <span class="scada-scroll-hint">Schematische Darstellung – tatsächliche Verrohrung nicht ermittelt. Hydraulik seitlich verschieben.</span>
      ${p&&e.entityIds.dhwBoost&&r?N`<button class="dhw-boost" type="button" @click="${()=>r(e.entityIds.dhwBoost)}">
            ${e.dhwBoost?"1× Warmwasser: aktiv":"1× Warmwasser anfordern"}
          </button>`:""}
    </div>
  `}(e,this._config,t,i)}
          ${function(e,t,i,r){if(!1===t.show_energy_bar)return N``;const s={cop:{label:qe("common.cop"),value:e.copCurrent?.toFixed(2)??"--",entity:e.entityIds.copCurrent,color:"#10b981"},thermal:{label:qe("common.thermal"),value:void 0!==e.thermalPower?`${e.thermalPower.toFixed(1)} kW`:"--",entity:e.entityIds.thermalPower,color:"#ffa500"},heat_today:{label:qe("metrics.today_heat"),value:void 0!==e.heatProducedToday?`${e.heatProducedToday.toFixed(1)} kWh`:"--",entity:e.entityIds.heatProducedToday,color:"#00c8ff"},heating:{label:qe("metrics.heating_hours"),value:void 0!==e.heatingPercentage?`${e.heatingPercentage.toFixed(0)}%`:"--",entity:e.entityIds.heatingPercentage,color:"#ff9800"},cooling:{label:qe("metrics.cooling_hours"),value:void 0!==e.coolingPercentage?`${e.coolingPercentage.toFixed(0)}%`:"--",entity:e.entityIds.coolingPercentage,color:"#00bcd4"},dhw:{label:qe("metrics.dhw_hours"),value:void 0!==e.dhwPercentage?`${e.dhwPercentage.toFixed(0)}%`:"--",entity:e.entityIds.dhwPercentage,color:"#f44336"},defrost:{label:qe("metrics.defrost_hours"),value:void 0!==e.defrostPercentage?`${e.defrostPercentage.toFixed(1)}%`:"--",entity:e.entityIds.defrostPercentage,color:"#9e9e9e"}};for(const e of t.energy_entities||[]){const t=i.states[e.entity],r=t?.state,o=r?Te(r):r,a=r&&"unknown"!==r&&"unavailable"!==r?`${o}${t.attributes.unit_of_measurement?` ${t.attributes.unit_of_measurement}`:""}`:"--";s[`entity:${e.entity}`]={label:e.name?.trim()||t?.attributes.friendly_name||e.entity,value:a,entity:e.entity,color:"#00c8ff"}}const o=Ze(t.metric_order,t.energy_entities).filter(e=>!t.hidden_metrics?.includes(e)&&s[e]?.entity);return o.length?N`
    <div class="energy-dashboard">
      ${o.map(e=>{const t=s[e];return N`
          <div class="energy-kpi clickable" @click="${()=>r(t.entity)}" title="${t.label}">
            <span class="kpi-label">${t.label}</span>
            <span class="kpi-value" style="color: ${t.color}">${t.value}</span>
          </div>`})}
    </div>
  `:N``}(e,this._config,this.hass,t)}
          ${!1!==this._config.show_rooms?function(e,t,i,r=!1){return e&&0!==e.length?N`
    <div class="rooms-section">
      <div class="section-title">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3L2 12h3v8h14v-8h3L12 3zm0 4.5l6 5.4V18h-3v-4H9v4H6v-5.1l6-5.4z" />
        </svg>
        ${qe("sections.zones")} (${e.length})
      </div>

      <div class="rooms-grid">
        ${e.map(e=>{const t=void 0!==e.current_temp?`${e.current_temp.toFixed(1)}°`:"--",s=void 0!==e.target_temp?`Soll: ${e.target_temp.toFixed(1)}°`:"",o=void 0!==e.humidity?`${e.humidity.toFixed(0)} %`:"--",a="heating"===e.action||"cooling"===e.action||"off"===e.action?e.action:"idle",n=["room-tile",r?"status-advanced":"",a].filter(Boolean).join(" ");return N`
            <div
              class="${n}"
              style="cursor: pointer;"
              @click="${()=>i&&i(e.entity_id)}"
              title="${e.name}"
            >
              <div class="room-name">${e.name}</div>
              <div class="room-temp-row">
                <span class="room-temp">${t}</span>
                <span class="room-target">${s}</span>
              </div>
              <div class="room-footer">
                <div class="room-humidity" title="Relative Luftfeuchtigkeit">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                  </svg>
                  <span>${o}</span>
                </div>
                <span class="room-mode-tag">
                  ${"heating"===e.action?"♨ Heizen":"cooling"===e.action?"❄ Kühlen":"off"===e.action?"Aus":"Bereit"}
                </span>
              </div>
            </div>
          `})}
      </div>
    </div>
  `:N``}(e.rooms,this.hass,e=>this._handleEntityClick(e),!0===this._config.room_status_style):""}
        `}}_switchView(e){this._activeView=e}_handleEntityClick(e){e&&ye(this,"hass-more-info",{entityId:e})}async _handleToggleEntity(e){if(!e||!this.hass)return;const t=e.split(".")[0];if("switch"===t||"button"===t){this._actionError="";try{await this.hass.callService(t,"switch"===t?"toggle":"press",{entity_id:e})}catch(e){console.error("Warmwasseraktion fehlgeschlagen:",e),this._actionError="Warmwasseraktion fehlgeschlagen. Details stehen in der Browserkonsole."}}else this._actionError="Warmwasseraktion benötigt eine switch- oder button-Entität."}static{this.styles=Ce}};e([me({attribute:!1})],Xe.prototype,"hass",void 0),e([fe()],Xe.prototype,"_config",void 0),e([fe()],Xe.prototype,"_activeView",void 0),e([fe()],Xe.prototype,"_actionError",void 0),Xe=e([pe("idm-heatpump-card")],Xe);export{Xe as IdmHeatpumpCard};
//# sourceMappingURL=idm-heatpump-card.js.map
