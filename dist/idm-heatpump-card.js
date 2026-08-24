function e(e,t,i,r){var s,o=arguments.length,a=o<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,i,r);else for(var n=e.length-1;n>=0;n--)(s=e[n])&&(a=(o<3?s(a):o>3?s(t,i,a):s(t,i))||a);return o>3&&a&&Object.defineProperty(t,i,a),a}"function"==typeof SuppressedError&&SuppressedError;const t=globalThis,i=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,r=Symbol(),s=new WeakMap;let o=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(i&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=s.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&s.set(t,e))}return e}toString(){return this.cssText}};const a=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[r+1],e[0]);return new o(i,e,r)},n=i?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new o("string"==typeof e?e:e+"",void 0,r))(t)})(e):e,{is:l,defineProperty:c,getOwnPropertyDescriptor:d,getOwnPropertyNames:p,getOwnPropertySymbols:h,getPrototypeOf:m}=Object,u=globalThis,f=u.trustedTypes,g=f?f.emptyScript:"",_=u.reactiveElementPolyfillSupport,b=(e,t)=>e,w={toAttribute(e,t){switch(t){case Boolean:e=e?g:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},v=(e,t)=>!l(e,t),y={attribute:!0,type:String,converter:w,reflect:!1,useDefault:!1,hasChanged:v};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=y){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(e,i,t);void 0!==r&&c(this.prototype,e,r)}}static getPropertyDescriptor(e,t,i){const{get:r,set:s}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){const o=r?.call(this);s?.call(this,t),this.requestUpdate(e,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??y}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const e=m(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const e=this.properties,t=[...p(e),...h(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(n(e))}else void 0!==e&&t.push(n(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,r)=>{if(i)e.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const i of r){const r=document.createElement("style"),s=t.litNonce;void 0!==s&&r.setAttribute("nonce",s),r.textContent=i.cssText,e.appendChild(r)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(void 0!==r&&!0===i.reflect){const s=(void 0!==i.converter?.toAttribute?i.converter:w).toAttribute(t,i.type);this._$Em=e,null==s?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(e,t){const i=this.constructor,r=i._$Eh.get(e);if(void 0!==r&&this._$Em!==r){const e=i.getPropertyOptions(r),s="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:w;this._$Em=r;const o=s.fromAttribute(t,e.type);this[r]=o??this._$Ej?.get(r)??o,this._$Em=null}}requestUpdate(e,t,i,r=!1,s){if(void 0!==e){const o=this.constructor;if(!1===r&&(s=this[e]),i??=o.getPropertyOptions(e),!((i.hasChanged??v)(s,t)||i.useDefault&&i.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:r,wrapped:s},o){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??t??this[e]),!0!==s||void 0!==o)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,r=this[t];!0!==e||this._$AL.has(t)||void 0===r||this.C(t,void 0,i,r)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[b("elementProperties")]=new Map,x[b("finalized")]=new Map,_?.({ReactiveElement:x}),(u.reactiveElementVersions??=[]).push("2.1.2");const $=globalThis,k=e=>e,A=$.trustedTypes,C=A?A.createPolicy("lit-html",{createHTML:e=>e}):void 0,T="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,P="?"+S,E=`<${P}>`,M=document,z=()=>M.createComment(""),I=e=>null===e||"object"!=typeof e&&"function"!=typeof e,R=Array.isArray,H="[ \t\n\f\r]",L=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,O=/-->/g,B=/>/g,F=RegExp(`>|${H}(?:([^\\s"'>=/]+)(${H}*=${H}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),V=/'/g,U=/"/g,W=/^(?:script|style|textarea|title)$/i,D=(e=>(t,...i)=>({_$litType$:e,strings:t,values:i}))(1),N=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),K=new WeakMap,j=M.createTreeWalker(M,129);function G(e,t){if(!R(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==C?C.createHTML(t):t}const Q=(e,t)=>{const i=e.length-1,r=[];let s,o=2===t?"<svg>":3===t?"<math>":"",a=L;for(let t=0;t<i;t++){const i=e[t];let n,l,c=-1,d=0;for(;d<i.length&&(a.lastIndex=d,l=a.exec(i),null!==l);)d=a.lastIndex,a===L?"!--"===l[1]?a=O:void 0!==l[1]?a=B:void 0!==l[2]?(W.test(l[2])&&(s=RegExp("</"+l[2],"g")),a=F):void 0!==l[3]&&(a=F):a===F?">"===l[0]?(a=s??L,c=-1):void 0===l[1]?c=-2:(c=a.lastIndex-l[2].length,n=l[1],a=void 0===l[3]?F:'"'===l[3]?U:V):a===U||a===V?a=F:a===O||a===B?a=L:(a=F,s=void 0);const p=a===F&&e[t+1].startsWith("/>")?" ":"";o+=a===L?i+E:c>=0?(r.push(n),i.slice(0,c)+T+i.slice(c)+S+p):i+S+(-2===c?t:p)}return[G(e,o+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),r]};class Z{constructor({strings:e,_$litType$:t},i){let r;this.parts=[];let s=0,o=0;const a=e.length-1,n=this.parts,[l,c]=Q(e,t);if(this.el=Z.createElement(l,i),j.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(r=j.nextNode())&&n.length<a;){if(1===r.nodeType){if(r.hasAttributes())for(const e of r.getAttributeNames())if(e.endsWith(T)){const t=c[o++],i=r.getAttribute(e).split(S),a=/([.?@])?(.*)/.exec(t);n.push({type:1,index:s,name:a[2],strings:i,ctor:"."===a[1]?te:"?"===a[1]?ie:"@"===a[1]?re:ee}),r.removeAttribute(e)}else e.startsWith(S)&&(n.push({type:6,index:s}),r.removeAttribute(e));if(W.test(r.tagName)){const e=r.textContent.split(S),t=e.length-1;if(t>0){r.textContent=A?A.emptyScript:"";for(let i=0;i<t;i++)r.append(e[i],z()),j.nextNode(),n.push({type:2,index:++s});r.append(e[t],z())}}}else if(8===r.nodeType)if(r.data===P)n.push({type:2,index:s});else{let e=-1;for(;-1!==(e=r.data.indexOf(S,e+1));)n.push({type:7,index:s}),e+=S.length-1}s++}}static createElement(e,t){const i=M.createElement("template");return i.innerHTML=e,i}}function Y(e,t,i=e,r){if(t===N)return t;let s=void 0!==r?i._$Co?.[r]:i._$Cl;const o=I(t)?void 0:t._$litDirective$;return s?.constructor!==o&&(s?._$AO?.(!1),void 0===o?s=void 0:(s=new o(e),s._$AT(e,i,r)),void 0!==r?(i._$Co??=[])[r]=s:i._$Cl=s),void 0!==s&&(t=Y(e,s._$AS(e,t.values),s,r)),t}class J{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,r=(e?.creationScope??M).importNode(t,!0);j.currentNode=r;let s=j.nextNode(),o=0,a=0,n=i[0];for(;void 0!==n;){if(o===n.index){let t;2===n.type?t=new X(s,s.nextSibling,this,e):1===n.type?t=new n.ctor(s,n.name,n.strings,this,e):6===n.type&&(t=new se(s,this,e)),this._$AV.push(t),n=i[++a]}o!==n?.index&&(s=j.nextNode(),o++)}return j.currentNode=M,r}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class X{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,r){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Y(this,e,t),I(e)?e===q||null==e||""===e?(this._$AH!==q&&this._$AR(),this._$AH=q):e!==this._$AH&&e!==N&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>R(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==q&&I(this._$AH)?this._$AA.nextSibling.data=e:this.T(M.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,r="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=Z.createElement(G(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(t);else{const e=new J(r,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=K.get(e.strings);return void 0===t&&K.set(e.strings,t=new Z(e)),t}k(e){R(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,r=0;for(const s of e)r===t.length?t.push(i=new X(this.O(z()),this.O(z()),this,this.options)):i=t[r],i._$AI(s),r++;r<t.length&&(this._$AR(i&&i._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=k(e).nextSibling;k(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ee{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,r,s){this.type=1,this._$AH=q,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=s,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=q}_$AI(e,t=this,i,r){const s=this.strings;let o=!1;if(void 0===s)e=Y(this,e,t,0),o=!I(e)||e!==this._$AH&&e!==N,o&&(this._$AH=e);else{const r=e;let a,n;for(e=s[0],a=0;a<s.length-1;a++)n=Y(this,r[i+a],t,a),n===N&&(n=this._$AH[a]),o||=!I(n)||n!==this._$AH[a],n===q?e=q:e!==q&&(e+=(n??"")+s[a+1]),this._$AH[a]=n}o&&!r&&this.j(e)}j(e){e===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class te extends ee{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===q?void 0:e}}class ie extends ee{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==q)}}class re extends ee{constructor(e,t,i,r,s){super(e,t,i,r,s),this.type=5}_$AI(e,t=this){if((e=Y(this,e,t,0)??q)===N)return;const i=this._$AH,r=e===q&&i!==q||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,s=e!==q&&(i===q||r);r&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class se{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Y(this,e)}}const oe=$.litHtmlPolyfillSupport;oe?.(Z,X),($.litHtmlVersions??=[]).push("3.3.3");const ae=globalThis;class ne extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const r=i?.renderBefore??t;let s=r._$litPart$;if(void 0===s){const e=i?.renderBefore??null;r._$litPart$=s=new X(t.insertBefore(z(),e),e,void 0,i??{})}return s._$AI(e),s})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return N}}ne._$litElement$=!0,ne.finalized=!0,ae.litElementHydrateSupport?.({LitElement:ne});const le=ae.litElementPolyfillSupport;le?.({LitElement:ne}),(ae.litElementVersions??=[]).push("4.2.2");const ce=e=>(t,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},de={attribute:!0,type:String,converter:w,reflect:!1,hasChanged:v},pe=(e=de,t,i)=>{const{kind:r,metadata:s}=i;let o=globalThis.litPropertyMetadata.get(s);if(void 0===o&&globalThis.litPropertyMetadata.set(s,o=new Map),"setter"===r&&((e=Object.create(e)).wrapped=!0),o.set(i.name,e),"accessor"===r){const{name:r}=i;return{set(i){const s=t.get.call(this);t.set.call(this,i),this.requestUpdate(r,s,e,!0,i)},init(t){return void 0!==t&&this.C(r,void 0,e,t),t}}}if("setter"===r){const{name:r}=i;return function(i){const s=this[r];t.call(this,i),this.requestUpdate(r,s,e,!0,i)}}throw Error("Unsupported decorator location: "+r)};function he(e){return(t,i)=>"object"==typeof i?pe(e,t,i):((e,t,i)=>{const r=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),r?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}function me(e){return he({...e,state:!0,attribute:!1})}var ue,fe;!function(e){e.language="language",e.system="system",e.comma_decimal="comma_decimal",e.decimal_comma="decimal_comma",e.space_comma="space_comma",e.none="none"}(ue||(ue={})),function(e){e.language="language",e.system="system",e.am_pm="12",e.twenty_four="24"}(fe||(fe={}));const ge=(e,t,i,r)=>{r=r||{},i=null==i?{}:i;const s=new Event(t,{bubbles:void 0===r.bubbles||r.bubbles,cancelable:Boolean(r.cancelable),composed:void 0===r.composed||r.composed});return s.detail=i,e.dispatchEvent(s),s};function _e(e){if(void 0===e||isNaN(e))return"rgba(150, 165, 185, 0.4)";const t=[{temp:10,r:0,g:200,b:255},{temp:25,r:77,g:168,b:255},{temp:40,r:255,g:165,b:0},{temp:55,r:255,g:77,b:77}];if(e<=t[0].temp)return`rgb(${t[0].r}, ${t[0].g}, ${t[0].b})`;if(e>=t[t.length-1].temp){const e=t[t.length-1];return`rgb(${e.r}, ${e.g}, ${e.b})`}for(let i=0;i<t.length-1;i++){const r=t[i],s=t[i+1];if(e>=r.temp&&e<=s.temp){const t=(e-r.temp)/(s.temp-r.temp);return`rgb(${Math.round(r.r+t*(s.r-r.r))}, ${Math.round(r.g+t*(s.g-r.g))}, ${Math.round(r.b+t*(s.b-r.b))})`}}return"#4DA8FF"}function be(e,t){if(t&&e?.states[t])return e.states[t].state}function we(e,t){const i=be(e,t);if(void 0===i||"unavailable"===i||"unknown"===i)return;const r=parseFloat(i);return isNaN(r)?void 0:r}function ve(e,t){const i=be(e,t)?.toLowerCase();return"on"===i||"true"===i||"active"===i||"1"===i||"heating"===i||"cooling"===i}function ye(e,t,i){if(t&&e?.states[t])return t;const r=Object.keys(e?.states||{});for(const e of i)if("string"==typeof e){const t=r.find(t=>t===e||t.includes(e));if(t)return t}else{const t=r.find(t=>e.test(t));if(t)return t}}const xe=a`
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

  .card-container {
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
  .rotating-pump {
    transform-origin: center;
    animation: rotatePump 2s linear infinite;
  }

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
  .rotating-compressor {
    transform-origin: center;
    animation: rotateCompressor 1.4s linear infinite;
  }

  @keyframes rotateCompressor {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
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
`;var $e={title:"IDM Wärmepumpe",status:"Status",heating:"Heizen",cooling:"Kühlen",dhw:"Warmwasser",idle:"Bereit",off:"Aus",defrost:"Abtauen",auto:"Automatik",manual:"Manuell",eco:"Eco",standby:"Standby",active:"Aktiv",inactive:"Inaktiv",not_available:"N/V",cop:"COP",power:"Leistung",thermal:"Thermisch",electrical:"Elektrisch",outdoor:"Außen",flow:"Vorlauf",return:"Rücklauf",target:"Soll",room:"Raum"},ke={system:"Hydraulik",compact:"Kompakt",expert:"Diagnose"},Ae={heat_pump:"Wärmepumpe",heat_source:"Wärmequelle",dhw_tank:"Warmwasserspeicher",heating_circuits:"Heizkreise",zones:"Einzelraumregelung",energy:"Energie & PV",diagnostics:"Experten-Telemetrie"},Ce={compressor:"Verdichter",source_pump:"Quellenpumpe M15",charge_pump:"Ladepumpe M73",circulation_pump:"Zirkulation M64",heating_rod:"E-Heizstab",pv_surplus:"PV-Überschuss",battery:"Batterie",tank_top:"Speicher Oben",tank_bottom:"Speicher Unten",air_intake:"Zuluft / Quelle"},Te={today_heat:"Wärme Heute",heating_hours:"Heizanteil",cooling_hours:"Kühlanteil",dhw_hours:"WW-Anteil",defrost_hours:"Abtauanteil",frequency:"Frequenz",high_pressure:"Hochdruck",low_pressure:"Niederdruck"},Se={general:"Allgemein",entities:"Manuelle Entitäten",view_mode:"Standard-Ansicht",theme_mode:"Theme",show_rooms:"Räume anzeigen",show_pv:"PV / Solar anzeigen",show_battery:"Batterie anzeigen",show_animation:"Partikel-Animationen aktivieren",show_energy_bar:"Energie-Leiste anzeigen",flow_speed:"Animationsgeschwindigkeit"},Pe={common:$e,views:ke,sections:Ae,components:Ce,metrics:Te,editor:Se},Ee={title:"IDM Heat Pump",status:"Status",heating:"Heating",cooling:"Cooling",dhw:"Hot Water",idle:"Ready",off:"Off",defrost:"Defrost",auto:"Auto",manual:"Manual",eco:"Eco",standby:"Standby",active:"Active",inactive:"Inactive",not_available:"N/A",cop:"COP",power:"Power",thermal:"Thermal",electrical:"Electrical",outdoor:"Outdoor",flow:"Supply",return:"Return",target:"Target",room:"Room"},Me={system:"Hydraulics",compact:"Compact",expert:"Diagnostics"},ze={heat_pump:"Heat Pump",heat_source:"Heat Source",dhw_tank:"Hot Water Tank",heating_circuits:"Heating Circuits",zones:"Zone Modules & Rooms",energy:"Energy & Solar",diagnostics:"Expert Diagnostics"},Ie={compressor:"Compressor",source_pump:"Source Pump M15",charge_pump:"Charge Pump M73",circulation_pump:"Circulation M64",heating_rod:"Immersion Heater",pv_surplus:"PV Surplus",battery:"Battery",tank_top:"Tank Top",tank_bottom:"Tank Bottom",air_intake:"Air Intake / Source"},Re={today_heat:"Heat Today",heating_hours:"Heating Ratio",cooling_hours:"Cooling Ratio",dhw_hours:"DHW Ratio",defrost_hours:"Defrost Ratio",frequency:"Frequency",high_pressure:"High Pressure",low_pressure:"Low Pressure"},He={general:"General",entities:"Manual Entities",view_mode:"Default View",theme_mode:"Theme",show_rooms:"Show Rooms",show_pv:"Show PV / Solar",show_battery:"Show Battery",show_animation:"Enable Flow Animations",show_energy_bar:"Show Energy Bar",flow_speed:"Animation Speed"},Le={common:Ee,views:Me,sections:ze,components:Ie,metrics:Re,editor:He};const Oe={de:Object.freeze({__proto__:null,common:$e,components:Ce,default:Pe,editor:Se,metrics:Te,sections:Ae,views:ke}),en:Object.freeze({__proto__:null,common:Ee,components:Ie,default:Le,editor:He,metrics:Re,sections:ze,views:Me})};function Be(e,t="",i="",r){const s=localStorage.getItem("selectedLanguage")||"de";let o;try{o=e.split(".").reduce((e,t)=>e[t],Oe[s])}catch(e){o=void 0}if(void 0===o)try{o=e.split(".").reduce((e,t)=>e[t],Oe.de)}catch(e){o=void 0}if(void 0===o)try{o=e.split(".").reduce((e,t)=>e[t],Oe.en)}catch(e){o=void 0}return void 0===o?e:(""!==t&&""!==i&&(o=o.replace(t,i)),o)}let Fe=class extends ne{setConfig(e){this._config=e}render(){if(!this.hass||!this._config)return D``;const e=[{id:"system",label:Be("views.system")},{id:"compact",label:Be("views.compact")},{id:"expert",label:Be("views.expert")}],t=this._config.entities||{};return D`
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

        <!-- Default View -->
        <div class="editor-row">
          <label class="editor-label">${Be("editor.view_mode")}</label>
          <select
            class="editor-select"
            .value="${this._config.view||"system"}"
            .configValue="${"view"}"
            @change="${this._valueChanged}"
          >
            ${e.map(e=>D`<option value="${e.id}" ?selected="${this._config.view===e.id}">${e.label}</option>`)}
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
        </div>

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
    `}_valueChanged(e){if(!this._config||!this.hass)return;const t=e.target,i=t.configValue;i&&(this._config={...this._config,[i]:t.value},ge(this,"config-changed",{config:this._config}))}_checkboxChanged(e){if(!this._config||!this.hass)return;const t=e.target,i=t.configValue;i&&(this._config={...this._config,[i]:t.checked},ge(this,"config-changed",{config:this._config}))}_entityChanged(e){if(!this._config||!this.hass)return;const t=e.target,i=t.entityKey;if(!i)return;const r={...this._config.entities||{}};""===t.value.trim()?delete r[i]:r[i]=t.value.trim(),this._config={...this._config,entities:r},ge(this,"config-changed",{config:this._config})}static{this.styles=a`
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
  `}};e([he({attribute:!1})],Fe.prototype,"hass",void 0),e([me()],Fe.prototype,"_config",void 0),Fe=e([ce("idm-heatpump-card-editor")],Fe),window.customCards=window.customCards||[],window.customCards.push({type:"idm-heatpump-card",name:"IDM Heat Pump Card",description:"A modern, premium SCADA hydraulic dashboard and energy monitor for IDM heat pumps",preview:!0,documentationURL:"https://github.com/Eidolf/er-ha-dashboard-idm-card"}),console.info("%c IDM-HEATPUMP-CARD %c v1.0.0-pre7 ","color: white; background: #0084ff; font-weight: 700; border-radius: 4px 0 0 4px; padding: 2px 6px;","color: #0084ff; background: rgba(0, 132, 255, 0.15); font-weight: 700; border-radius: 0 4px 4px 0; padding: 2px 6px;");let Ve=class extends ne{constructor(){super(...arguments),this._activeView="system"}static async getConfigElement(){return document.createElement("idm-heatpump-card-editor")}static getStubConfig(){return{type:"custom:idm-heatpump-card",device:"auto",view:"system",show_rooms:!0,show_pv:!0,show_battery:!0,show_animation:!0,show_energy_bar:!0}}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config={show_rooms:!0,show_pv:!0,show_battery:!0,show_animation:!0,show_header:!0,show_energy_bar:!0,view:"system",...e},this._config.view&&(this._activeView=this._config.view)}getCardSize(){return"compact"===this._activeView?3:7}render(){if(!this.hass||!this._config)return D``;const e=function(e,t){const i=t.entities||{},r=ye(e,i.flow_temp,[/sensor\.(idm_)?warmepumpe.*vorlauf/i,/sensor\.idm_.*flow_temp/i,"sensor.idm_warmepumpe_xero_warmepumpe_vorlauf"]),s=ye(e,i.return_temp,[/sensor\.(idm_)?warmepumpe.*rucklauf/i,/sensor\.idm_.*return_temp/i,"sensor.idm_warmepumpe_xero_warmepumpe_rucklauf"]),o=ye(e,i.thermal_power,[/sensor\.(idm_)?.*thermische_momentanleistung/i,/sensor\.(idm_)?.*thermal_power/i,/sensor\.(idm_)?.*momentanleistung/i,"sensor.idm_warmepumpe_xero_thermische_momentanleistung"]),a=ye(e,i.cop_current,[/sensor\.(idm_)?.*(jahresarbeitszahl_)?cop(_momentan)?/i,/sensor\.(idm_)?.*cop/i,"sensor.idm_warmepumpe_xero_jahresarbeitszahl_cop_momentan"]),n=ye(e,i.compressor,[/binary_sensor\.(idm_)?.*verdichter(_1)?/i,/sensor\.(idm_)?.*verdichter(_1)?/i,/binary_sensor\.(idm_)?.*compressor/i,"binary_sensor.idm_warmepumpe_xero_verdichter_1"]),l=ye(e,i.outdoor_temp,[/sensor\.(idm_)?.*aussentemperatur/i,/sensor\.(idm_)?.*outdoor_temp/i,"sensor.idm_warmepumpe_xero_aussentemperatur"]),c=ye(e,i.heat_request,[/binary_sensor\.(idm_)?.*heizanforderung/i,/sensor\.(idm_)?.*heizanforderung/i,"sensor.idm_warmepumpe_xero_heizanforderung"]),d=ye(e,i.cool_request,[/binary_sensor\.(idm_)?.*kuhlanforderung/i,/sensor\.(idm_)?.*kuhlanforderung/i,"sensor.idm_warmepumpe_xero_kuhlanforderung"]),p=ye(e,i.operating_mode,["select.idm_warmepumpe_xero_systembetriebsart",/select\.(idm_)?.*(system)?betriebsart/i,/select\.(idm_)?.*betriebsart/i,/sensor\.(idm_)?.*(system)?betriebsart(_wp)?/i,/sensor\.(idm_)?.*betriebsart(_wp)?/i,"sensor.idm_warmepumpe_xero_betriebsart_wp"]),h=ye(e,i.dhw_temp_top,[/sensor\.(warmwasser_)?warmwasser_oben/i,/sensor\.idm_.*dhw_temp_top/i,"sensor.warmwasser_warmwasser_oben"]),m=ye(e,i.dhw_temp_bottom,[/sensor\.(warmwasser_)?warmwasser_unten/i,/sensor\.idm_.*dhw_temp_bottom/i,"sensor.warmwasser_warmwasser_unten"]),u=ye(e,i.dhw_target_temp,[/sensor\.(warmwasser_)?warmwasser_sollwert/i,/water_heater\..*/i,"sensor.warmwasser_warmwasser_sollwert"]),f=ye(e,i.dhw_request,[/binary_sensor\.(warmwasser_)?warmwasseranforderung/i,/sensor\.(warmwasser_)?warmwasseranforderung/i,"binary_sensor.warmwasser_warmwasseranforderung"]),g=ye(e,i.dhw_boost,["switch.idm_warmepumpe_xero_einmalige_ww_anforderung",/switch\.(idm_)?.*einmalige_ww_anforderung/i,/switch\.(idm_)?.*(einmalige_)?warmwasser(anforderung|ladung)/i,/switch\.(idm_)?.*dhw_boost/i,/switch\.(idm_)?.*dhw_one_time/i,/button\.(idm_)?.*einmalige_ww_anforderung/i]),_=ye(e,i.dhw_mode,[/sensor\.(warmwasser_)?betriebsart(_ww)?/i,/water_heater\.warmwasser.*/i]),b=ye(e,i.hk_a_flow_temp,[/sensor\.heizkreis_a_vorlauftemperatur(_hk_a)?/i,/sensor\.heizkreis_1_vorlauftemperatur/i,/sensor\.idm_.*hk_a_flow/i,"sensor.heizkreis_a_vorlauftemperatur_hk_a"]),w=ye(e,i.hk_a_target_flow,[/sensor\.heizkreis_a_sollvorlauf(temperatur)?(_hk_a)?/i,/sensor\.heizkreis_1_sollvorlauf/i,"sensor.heizkreis_a_sollvorlauftemperatur_hk_a"]),v=ye(e,i.hk_a_room_temp,[/sensor\.heizkreis_a_raumtemperatur(_hk_a)?/i,/sensor\.heizkreis_1_raumtemperatur/i,"sensor.heizkreis_a_raumtemperatur_hk_a"]),y=ye(e,i.hk_a_mode,[/sensor\.heizkreis_a_betriebsart/i,/climate\.heizkreis_a/i]),x=ye(e,i.hk_b_flow_temp,[/sensor\.heizkreis_b_vorlauftemperatur(_hk_b)?/i,/sensor\.heizkreis_2_vorlauftemperatur/i]),$=ye(e,i.pump_source_m15,[/sensor\.(idm_)?.*warmequellenpumpe(_m15)?/i,/binary_sensor\.(idm_)?.*warmequellenpumpe(_m15)?/i,"sensor.idm_warmepumpe_xero_warmequellenpumpe_m15"]),k=ye(e,i.pump_charge_m73,[/sensor\.(idm_)?.*ladepumpe(_m73)?/i,/binary_sensor\.(idm_)?.*ladepumpe(_m73)?/i,"sensor.idm_warmepumpe_xero_ladepumpe_m73"]),A=ye(e,i.pump_circulation_m64,[/sensor\.(idm_)?.*zirkulationspumpe(_m64)?/i,/binary_sensor\.(idm_)?.*zirkulationspumpe(_m64)?/i,"sensor.idm_warmepumpe_xero_zirkulationspumpe_m64"]),C=ye(e,i.electrical_power,[/sensor\.(idm_)?.*elektrische_leistungsaufnahme(_warmepumpe)?/i,/sensor\.(idm_)?.*leistungsaufnahme(_warmepumpe)?/i,/sensor\.(idm_)?.*elektrische_leistung/i,/sensor\.(idm_)?.*elektrische_momentanleistung/i,/sensor\.(idm_)?.*aufnahmeleistung/i,/sensor\.(idm_)?.*electrical_power/i,/sensor\.(idm_)?.*power_input/i,"sensor.idm_warmepumpe_xero_elektrische_leistungsaufnahme_warmepumpe","sensor.idm_warmepumpe_xero_elektrische_momentanleistung","sensor.idm_warmepumpe_xero_aufnahmeleistung"]),T=ye(e,i.pv_production,["sensor.idm_warmepumpe_xero_pv_produktion",/sensor\.(idm_)?.*pv_produktion/i,/sensor\.(idm_)?.*pv_erzeugung/i,/sensor\.(idm_)?.*pv_leistung/i,/sensor\.pv_power/i,/sensor\.solar_power/i,"sensor.idm_warmepumpe_xero_pv_leistung","sensor.pv_leistung"]),S=ye(e,i.electric_heater_power,[/sensor\.(zusatzwarmeerzeuger_)?e_heizstab_leistung/i,/sensor\.(idm_)?.*electric_heater/i,"sensor.zusatzwarmeerzeuger_e_heizstab_leistung"]),P=ye(e,i.pv_surplus,[/sensor\.(idm_)?.*pv_uberschuss/i,/sensor\.pv_surplus/i,"sensor.idm_warmepumpe_xero_pv_uberschuss"]),E=ye(e,i.battery_soc,[/sensor\.(idm_)?.*batterie_soc/i,/sensor\.battery_soc/i,"sensor.idm_warmepumpe_xero_batterie_soc"]),M=ye(e,i.heat_produced_today,[/sensor\.(idm_)?.*warmemenge(_gesamt|_heute)?/i,/sensor\.(idm_)?.*heat_energy/i]),z=ye(e,i.heating_percentage,[/sensor\.(idm_)?.*heizen_prozent/i,/sensor\.(idm_)?.*betriebsstunden_heizen/i]),I=ye(e,i.cooling_percentage,[/sensor\.(idm_)?.*kuhlen_prozent/i,/sensor\.(idm_)?.*betriebsstunden_kuhlen/i]),R=ye(e,i.dhw_percentage,[/sensor\.(idm_)?.*warmwasser_prozent/i,/sensor\.(idm_)?.*betriebsstunden_warmwasser/i]),H=ye(e,i.defrost_percentage,[/sensor\.(idm_)?.*abtauen_prozent/i,/sensor\.(idm_)?.*betriebsstunden_abtauen/i]),L=we(e,r),O=we(e,s),B=we(e,l),F=we(e,a),V=we(e,o),U=we(e,C),W=void 0!==U?U:void 0!==V&&void 0!==F&&F>0?parseFloat((V/F).toFixed(2)):void 0,D=we(e,T),N=ve(e,n)||void 0!==V&&V>.5,q=ve(e,c),K=ve(e,d),j=we(e,h),G=we(e,m),Q=we(e,u),Z=ve(e,f),Y=ve(e,g),J=be(e,$),X=ve(e,$)||parseFloat(J||"0")>0,ee=be(e,k),te=ve(e,k)||parseFloat(ee||"0")>0,ie=be(e,A),re=ve(e,A)||parseFloat(ie||"0")>0,se=we(e,S),oe=void 0!==se&&se>0,ae=we(e,P),ne=we(e,E),le=[],ce=t.room_entities&&t.room_entities.length>0?t.room_entities:Object.keys(e?.states||{}).filter(e=>e.startsWith("climate.zonenmodul_")||e.startsWith("climate.idm_zone_")||e.startsWith("sensor.zonenmodul_raum_")),de=new Set;for(const t of ce){const i=e?.states[t];if(!i)continue;let r=i.attributes.friendly_name||t.replace(/^(climate|sensor)\./,"").replace(/_/g," ");if(r=r.replace(/Zonenmodul\s*/i,"").replace(/Klimagerät\s*/i,"").trim(),de.has(r))continue;de.add(r);const s=i.attributes.current_temperature??we(e,t),o=i.attributes.temperature;let a=i.attributes.current_humidity;if(void 0===a){const i=t.replace(/^(climate|sensor)\./,""),s=Object.keys(e?.states||{}).find(e=>(e.includes(i)||e.includes(r.toLowerCase().replace(/\s+/g,"_")))&&(e.includes("feuchtigkeit")||e.includes("humidity")||e.includes("feuchte")));s&&(a=we(e,s))}const n=i.attributes.hvac_action||i.state;let l="idle",c="grey";"heating"===n||void 0!==s&&void 0!==o&&s<o&&q?(l="heating",c="orange"):"cooling"===n||void 0!==s&&void 0!==o&&s>o&&K?(l="cooling",c="blue"):"off"===i.state&&(l="off",c="grey"),le.push({entity_id:t,name:r,current_temp:s,target_temp:o,humidity:a,hvac_mode:i.state,action:l,status_color:c})}let pe="generic";return r?.includes("xero")||Object.keys(e?.states||{}).some(e=>e.includes("idm_warmepumpe_xero"))?pe="xerolux":Object.keys(e?.states||{}).some(e=>e.includes("idm_heatpump"))?pe="kodebach":t.entities&&Object.keys(t.entities).length>0&&(pe="manual"),{outdoorTemp:B,flowTemp:L,returnTemp:O,flowTempColor:_e(L),returnTempColor:_e(O),copCurrent:F,thermalPower:V,electricalPower:W,compressorActive:N,heatRequest:q,coolRequest:K,operatingMode:be(e,p)||(q?"heating":K?"cooling":"idle"),dhwTempTop:j,dhwTempBottom:G,dhwTargetTemp:Q,dhwRequest:Z,dhwBoost:Y,dhwMode:be(e,_)||"auto",dhwColorTop:_e(j),dhwColorBottom:_e(G),hkA:{name:"HK A",flowTemp:we(e,b)??L,targetFlow:we(e,w),roomTemp:we(e,v),mode:be(e,y)||"auto",active:!0,flowColor:_e(we(e,b)??L)},hkB:x?{name:"HK B",flowTemp:we(e,x),mode:"auto",active:!0,flowColor:_e(we(e,x))}:void 0,pumpSourceM15:{active:X,value:J},pumpChargeM73:{active:te,value:ee},pumpCirculationM64:{active:re,value:ie},electricHeaterPower:se,electricHeaterActive:oe,pvSurplus:ae,pvProduction:D,batterySoc:ne,heatProducedToday:we(e,M),heatingPercentage:we(e,z),coolingPercentage:we(e,I),dhwPercentage:we(e,R),defrostPercentage:we(e,H),inverterFrequency:we(e,ye(e,i.inverter_frequency,[/inverter_frequenz/i,/inverter_frequency/i])),highPressure:we(e,ye(e,i.high_pressure,[/hochdruck/i,/high_pressure/i])),lowPressure:we(e,ye(e,i.low_pressure,[/niederdruck/i,/low_pressure/i])),evaporatorTemp:we(e,ye(e,i.evaporator_temp,[/verdampfer/i,/evaporator/i])),condenserTemp:we(e,ye(e,i.condenser_temp,[/verflussiger/i,/condenser/i])),hasErrors:!1,rooms:le,detectedIntegration:pe,entityIds:{outdoorTemp:l,flowTemp:r,returnTemp:s,copCurrent:a,thermalPower:o,electricalPower:C,compressor:n,heatRequest:c,coolRequest:d,operatingMode:p,dhwTempTop:h,dhwTempBottom:m,dhwTargetTemp:u,dhwRequest:f,dhwBoost:g,dhwMode:_,hkAFlow:b,hkATargetFlow:w,hkARoomTemp:v,hkAMode:y,pumpSourceM15:$,pumpChargeM73:k,pumpCirculationM64:A,electricHeater:S,pvSurplus:P,pvProduction:T,batterySoc:E,heatProducedToday:M,heatingPercentage:z,coolingPercentage:I,dhwPercentage:R,defrostPercentage:H}}}(this.hass,this._config);let t="idle",i=Be("common.idle");return e.dhwRequest?(t="dhw",i=Be("common.dhw")):e.heatRequest||e.compressorActive&&("heating"===e.operatingMode||"heizen"===e.operatingMode)?(t="heating",i=Be("common.heating")):(e.coolRequest||e.compressorActive&&("cooling"===e.operatingMode||"kuhlen"===e.operatingMode))&&(t="cooling",i=Be("common.cooling")),D`
      <ha-card>
        <div class="card-container">
          <!-- Header -->
          ${!1!==this._config.show_header?D`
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
                        ${void 0!==e.outdoorTemp?D`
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
        </div>
      </ha-card>
    `}_renderActiveView(e){const t=e=>this._handleEntityClick(e),i=e=>this._handleToggleEntity(e);switch(this._activeView){case"compact":return function(e,t,i){const r=void 0!==e.outdoorTemp?`${e.outdoorTemp.toFixed(1)}°C`:"--",s=void 0!==e.flowTemp?`${e.flowTemp.toFixed(1)}°C`:"--",o=void 0!==e.returnTemp?`${e.returnTemp.toFixed(1)}°C`:"--",a=void 0!==e.thermalPower?`${e.thermalPower.toFixed(1)} kW`:"--",n=void 0!==e.copCurrent?e.copCurrent.toFixed(2):"--",l=void 0!==e.dhwTempTop?`${e.dhwTempTop.toFixed(1)}°C`:"--";return D`
    <div class="compact-view">
      <!-- Main Status Row -->
      <div class="quick-stats-bar">
        <div
          class="stat-pill clickable"
          style="border-left: 3px solid ${e.flowTempColor}"
          @click="${()=>i(e.entityIds.flowTemp)}"
          title="Vorlauftemperatur"
        >
          <span class="label">${Be("common.flow")}</span>
          <div class="value-row">
            <span class="value" style="color: ${e.flowTempColor}">${s}</span>
          </div>
        </div>

        <div
          class="stat-pill clickable"
          style="border-left: 3px solid ${e.returnTempColor}"
          @click="${()=>i(e.entityIds.returnTemp)}"
          title="Rücklauftemperatur"
        >
          <span class="label">${Be("common.return")}</span>
          <div class="value-row">
            <span class="value" style="color: ${e.returnTempColor}">${o}</span>
          </div>
        </div>

        <div
          class="stat-pill clickable"
          style="border-left: 3px solid #10b981"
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
          style="border-left: 3px solid #ffa500"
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
          style="border-left: 3px solid ${e.dhwColorTop}"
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
          style="border-left: 3px solid #00c8ff"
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

        <div
          class="clickable"
          @click="${()=>i(e.entityIds.pumpSourceM15)}"
          style="display: flex; gap: 4px; align-items: center;"
        >
          <span class="telemetry-label">Quellenpumpe M15:</span>
          <span class="telemetry-value" style="color: ${e.pumpSourceM15.active?"#00c8ff":"#94a3b8"}">
            ${e.pumpSourceM15.active?"● 100%":"○ AUS"}
          </span>
        </div>

        ${void 0!==e.pvSurplus?D`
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
  `}(e,this._config,t);case"expert":return function(e,t,i){return D`
    <div class="expert-grid">
      <!-- Thermodynamic Circuit -->
      <div class="expert-card">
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
          <span class="telemetry-label">Elektrische Leistung (calc)</span>
          <span class="telemetry-value">${e.electricalPower?.toFixed(2)??"--"} kW</span>
        </div>
      </div>

      <!-- Hydraulics & Pumps -->
      <div class="expert-card">
        <div class="expert-card-title">
          <span>Pumpen & Hydraulik</span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.pumpSourceM15)}"
        >
          <span class="telemetry-label">Quellenpumpe M15</span>
          <span class="telemetry-value" style="color: ${e.pumpSourceM15.active?"#00c8ff":"#94a3b8"}">
            ${e.pumpSourceM15.active?"100% (Aktiv)":"0% (Aus)"}
          </span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.pumpChargeM73)}"
        >
          <span class="telemetry-label">Ladepumpe M73</span>
          <span class="telemetry-value" style="color: ${e.pumpChargeM73.active?"#ffa500":"#94a3b8"}">
            ${e.pumpChargeM73.active?"Aktiv":"Aus"}
          </span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.pumpCirculationM64)}"
        >
          <span class="telemetry-label">Zirkulationspumpe M64</span>
          <span class="telemetry-value" style="color: ${e.pumpCirculationM64.active?"#00c8ff":"#94a3b8"}">
            ${e.pumpCirculationM64.active?"Aktiv":"Aus"}
          </span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.electricHeater)}"
        >
          <span class="telemetry-label">E-Heizstab Leistung</span>
          <span class="telemetry-value" style="color: ${e.electricHeaterActive?"#ff4d4d":"#94a3b8"}">
            ${e.electricHeaterPower??0} W
          </span>
        </div>
      </div>

      <!-- Hot Water & Heating Circuit -->
      <div class="expert-card">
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
      <div class="expert-card">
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
        <div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.pvSurplus)}"
        >
          <span class="telemetry-label">PV-Überschuss</span>
          <span class="telemetry-value">${e.pvSurplus?.toFixed(2)??"--"} kW</span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${()=>i(e.entityIds.batterySoc)}"
        >
          <span class="telemetry-label">Batterie SOC</span>
          <span class="telemetry-value">${e.batterySoc?.toFixed(0)??"--"} %</span>
        </div>
      </div>
    </div>
  `}(e,this._config,t);default:return D`
          ${function(e,t,i,r){const s=!1!==t.show_animation,o=s?"flow-particles":"",a=e.compressorActive,n=e.pumpSourceM15.active,l=e.pumpChargeM73.active,c=e.pumpCirculationM64.active,d=e.electricHeaterActive,p=void 0!==e.outdoorTemp?`${e.outdoorTemp.toFixed(1)}°C`:"--",h=void 0!==e.flowTemp?`${e.flowTemp.toFixed(1)}°C`:"--",m=void 0!==e.returnTemp?`${e.returnTemp.toFixed(1)}°C`:"--",u=void 0!==e.dhwTempTop?`${e.dhwTempTop.toFixed(1)}°C`:"--",f=void 0!==e.dhwTempBottom?`${e.dhwTempBottom.toFixed(1)}°C`:"--",g=void 0!==e.hkA.flowTemp?`${e.hkA.flowTemp.toFixed(1)}°C`:"--",_=void 0!==e.hkA.targetFlow?`${e.hkA.targetFlow.toFixed(1)}°C`:"--",b=void 0!==e.thermalPower?`${e.thermalPower.toFixed(1)} kW`:"--",w=void 0!==e.copCurrent?e.copCurrent.toFixed(2):"--",v=void 0!==e.electricHeaterPower?`${e.electricHeaterPower} W`:"0 W";return D`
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
          <g transform="translate(60, 95)" class="svg-clickable" @click="${()=>i(e.entityIds.outdoorTemp)}">
            <circle cx="0" cy="0" r="28" fill="rgba(0, 0, 0, 0.3)" stroke="rgba(0, 200, 255, 0.4)" stroke-width="2" />
            <g class="${a&&s?"rotating-fan":""}">
              <path d="M0,0 L0,-22 A6,6 0 0,1 6,-20 L0,0" fill="#00c8ff" opacity="0.85" />
              <path d="M0,0 L22,0 A6,6 0 0,1 20,6 L0,0" fill="#00c8ff" opacity="0.85" />
              <path d="M0,0 L0,22 A6,6 0 0,1 -6,20 L0,0" fill="#00c8ff" opacity="0.85" />
              <path d="M0,0 L-22,0 A6,6 0 0,1 -20,-6 L0,0" fill="#00c8ff" opacity="0.85" />
              <circle cx="0" cy="0" r="6" fill="#ffffff" />
            </g>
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
        <path d="M 160 190 L 260 190" class="${n&&s?"flow-particles":""}" stroke="#ffffff" />
        <!-- Direction Arrow Left -> Right -->
        <polygon points="210,186 218,190 210,194" fill="#00c8ff" opacity="0.9" />

        <!-- Source Outflow (Exhaust / Return air from HP, Right -> Left: x=260 -> x=160) -->
        <path d="M 260 270 L 160 270" class="flow-pipe-bg" />
        <path d="M 260 270 L 160 270" class="flow-pipe" stroke="#0084ff" />
        <path d="M 260 270 L 160 270" class="${n&&s?"flow-particles":""}" stroke="#ffffff" />
        <!-- Direction Arrow Right -> Left -->
        <polygon points="210,266 202,270 210,274" fill="#0084ff" opacity="0.9" />

        <!-- Pump M15 (Source Pump) on return line -->
        <g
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
        </g>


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

          <g
            class="svg-clickable"
            transform="translate(135, 202)"
            @click="${()=>i(e.entityIds.pvProduction||e.entityIds.pvSurplus)}"
          >
            <rect x="0" y="0" width="110" height="28" rx="6" fill="rgba(0, 0, 0, 0.45)" stroke="rgba(255, 255, 255, 0.08)" />
            <text x="55" y="10" text-anchor="middle" fill="rgba(255, 255, 255, 0.6)" font-size="8">PV PRODUKTION</text>
            <text x="55" y="23" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">${void 0!==e.pvProduction?`${e.pvProduction.toFixed(1)} kW`:void 0!==e.pvSurplus?`${e.pvSurplus.toFixed(1)} kW`:"--"}</text>
          </g>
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

          <!-- 1x DHW Boost Action Button -->
          <g
            class="svg-clickable"
            transform="translate(12, 52)"
            @click="${t=>{t.stopPropagation(),r&&e.entityIds.dhwBoost?r(e.entityIds.dhwBoost):i(e.entityIds.dhwBoost||e.entityIds.dhwRequest)}}"
            title="Einmalige Warmwasser-Anforderung (1x Boost)"
          >
            <rect
              x="0"
              y="0"
              width="116"
              height="20"
              rx="10"
              fill="${e.dhwBoost?"rgba(255, 165, 0, 0.4)":"rgba(0, 0, 0, 0.4)"}"
              stroke="${e.dhwBoost?"#ffa500":"rgba(255, 255, 255, 0.25)"}"
              stroke-width="1"
              class="${e.dhwBoost?"heater-glow":""}"
            />
            <text
              x="58"
              y="13.5"
              text-anchor="middle"
              fill="${e.dhwBoost?"#ffb703":"rgba(255, 255, 255, 0.85)"}"
              font-size="8"
              font-weight="700"
              letter-spacing="0.2"
            >
              ${e.dhwBoost?"⚡ 1x BOOST AKTIV":"⚡ 1x WW-ANFORDERUNG"}
            </text>
          </g>
        </g>

        <!-- DHW Connecting Pipes & Pump M73 -->
        <!-- DHW Feed Pipe (HP -> DHW, upwards from y=110 to y=90) -->
        <path d="M 390 110 L 390 90" class="flow-pipe-bg" />
        <path d="M 390 110 L 390 90" class="flow-pipe" stroke="${e.dhwColorTop}" />
        <path d="M 390 110 L 390 90" class="${e.dhwRequest&&s?"flow-particles":""}" stroke="#ffffff" />
        ${e.dhwRequest?D`<polygon points="386,100 390,92 394,100" fill="${e.dhwColorTop}" />`:""}

        <!-- Pump M73 (Charge Pump) -->
        <g
          id="pump-m73"
          class="svg-clickable"
          transform="translate(480, 52)"
          @click="${()=>i(e.entityIds.pumpChargeM73)}"
        >
          <circle cx="0" cy="0" r="13" fill="#1e293b" stroke="${l?"#ffa500":"rgba(255, 255, 255, 0.2)"}" stroke-width="1.5" class="${l?"pump-glow":""}" />
          <g class="${l&&s?"rotating-pump":""}">
            <path d="M-6,0 L6,0 M0,-6 L0,6" stroke="${l?"#ffa500":"#94a3b8"}" stroke-width="2" stroke-linecap="round" />
            <circle cx="0" cy="0" r="2" fill="#ffffff" />
          </g>
          <text x="0" y="-18" text-anchor="middle" fill="${l?"#ffa500":"rgba(255, 255, 255, 0.6)"}" font-size="8" font-weight="600">M73</text>
        </g>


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
          <rect x="0" y="0" width="140" height="50" rx="8" fill="rgba(0, 0, 0, 0.35)" stroke="${d?"#ff4d4d":"rgba(255, 255, 255, 0.1)"}" stroke-width="1.5" class="${d?"heater-glow":""}" />
          <text x="70" y="16" text-anchor="middle" fill="${d?"#ff4d4d":"rgba(255, 255, 255, 0.7)"}" font-size="9" font-weight="700">
            E-HEIZSTAB ${d?"AKTIV":""}
          </text>
          <!-- Heating element zigzag -->
          <path d="M 20 32 L 35 25 L 50 35 L 65 25 L 80 35 L 95 25 L 110 32" fill="none" stroke="${d?"#ff4d4d":"#64748b"}" stroke-width="2.5" stroke-linecap="round" />
          <text x="70" y="44" text-anchor="middle" fill="${d?"#ffa500":"rgba(255, 255, 255, 0.5)"}" font-size="8" font-weight="600">${v}</text>
        </g>

        <!-- PV & Battery Badges -->
        ${!1!==t.show_pv&&void 0!==e.pvSurplus?D`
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

        ${!1!==t.show_battery&&void 0!==e.batterySoc?D`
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
            HEIZKREIS A (FUSSBODEN)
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
          <g
            id="pump-m64"
            class="svg-clickable"
            transform="translate(50, 140)"
            @click="${()=>i(e.entityIds.pumpCirculationM64)}"
          >
            <circle cx="0" cy="0" r="12" fill="#1e293b" stroke="${c?"#00c8ff":"rgba(255, 255, 255, 0.2)"}" stroke-width="1.5" class="${c?"pump-glow":""}" />
            <g class="${c&&s?"rotating-pump":""}">
              <path d="M-5,0 L5,0 M0,-5 L0,5" stroke="${c?"#00c8ff":"#94a3b8"}" stroke-width="1.8" stroke-linecap="round" />
            </g>
            <text x="20" y="4" fill="rgba(255, 255, 255, 0.7)" font-size="8" font-weight="600">Zirkulation M64</text>
          </g>
        </g>
      </svg>
    </div>
  `}(e,this._config,t,i)}
          ${function(e,t,i){if(!1===t.show_energy_bar)return D``;const r=void 0!==e.copCurrent?e.copCurrent.toFixed(2):"--",s=void 0!==e.thermalPower?`${e.thermalPower.toFixed(1)} kW`:"--",o=void 0!==e.heatProducedToday?`${e.heatProducedToday.toFixed(1)} kWh`:"--",a=void 0!==e.heatingPercentage?`${e.heatingPercentage.toFixed(0)}%`:"--",n=void 0!==e.coolingPercentage?`${e.coolingPercentage.toFixed(0)}%`:"--",l=void 0!==e.dhwPercentage?`${e.dhwPercentage.toFixed(0)}%`:"--",c=void 0!==e.defrostPercentage?`${e.defrostPercentage.toFixed(1)}%`:"--";return D`
    <div class="energy-dashboard">
      <div
        class="energy-kpi clickable"
        @click="${()=>i(e.entityIds.copCurrent)}"
        title="Momentan-COP"
      >
        <span class="kpi-label">${Be("common.cop")}</span>
        <span class="kpi-value" style="color: #10b981;">${r}</span>
      </div>

      <div
        class="energy-kpi clickable"
        @click="${()=>i(e.entityIds.thermalPower)}"
        title="Thermische Momentanleistung"
      >
        <span class="kpi-label">${Be("common.thermal")}</span>
        <span class="kpi-value" style="color: #ffa500;">${s}</span>
      </div>

      <div
        class="energy-kpi clickable"
        @click="${()=>i(e.entityIds.heatProducedToday)}"
        title="Wärmemenge Heute / Gesamt"
      >
        <span class="kpi-label">${Be("metrics.today_heat")}</span>
        <span class="kpi-value" style="color: #00c8ff;">${o}</span>
      </div>

      <div
        class="energy-kpi clickable"
        @click="${()=>i(e.entityIds.heatingPercentage)}"
        title="Betriebsstunden Heizen Anteil"
      >
        <span class="kpi-label">${Be("metrics.heating_hours")}</span>
        <span class="kpi-value" style="color: #ff9800;">${a}</span>
      </div>

      <div
        class="energy-kpi clickable"
        @click="${()=>i(e.entityIds.coolingPercentage)}"
        title="Betriebsstunden Kühlen Anteil"
      >
        <span class="kpi-label">${Be("metrics.cooling_hours")}</span>
        <span class="kpi-value" style="color: #00bcd4;">${n}</span>
      </div>

      <div
        class="energy-kpi clickable"
        @click="${()=>i(e.entityIds.dhwPercentage)}"
        title="Betriebsstunden Warmwasser Anteil"
      >
        <span class="kpi-label">${Be("metrics.dhw_hours")}</span>
        <span class="kpi-value" style="color: #f44336;">${l}</span>
      </div>

      <div
        class="energy-kpi clickable"
        @click="${()=>i(e.entityIds.defrostPercentage)}"
        title="Betriebsstunden Abtauen Anteil"
      >
        <span class="kpi-label">${Be("metrics.defrost_hours")}</span>
        <span class="kpi-value" style="color: #9e9e9e;">${c}</span>
      </div>
    </div>
  `}(e,this._config,t)}
          ${!1!==this._config.show_rooms?(r=e.rooms,this.hass,s=e=>this._handleEntityClick(e),r&&0!==r.length?D`
    <div class="rooms-section">
      <div class="section-title">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3L2 12h3v8h14v-8h3L12 3zm0 4.5l6 5.4V18h-3v-4H9v4H6v-5.1l6-5.4z" />
        </svg>
        ${Be("sections.zones")} (${r.length})
      </div>

      <div class="rooms-grid">
        ${r.map(e=>{const t=void 0!==e.current_temp?`${e.current_temp.toFixed(1)}°`:"--",i=void 0!==e.target_temp?`Soll: ${e.target_temp.toFixed(1)}°`:"",r=void 0!==e.humidity?`${e.humidity.toFixed(0)} %`:"--",o=`room-tile ${e.status_color||"idle"}`;return D`
            <div
              class="${o}"
              style="cursor: pointer;"
              @click="${()=>s&&s(e.entity_id)}"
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
                  ${"heating"===e.action?"♨ Heizen":"cooling"===e.action?"❄ Kühlen":"Bereit"}
                </span>
              </div>
            </div>
          `})}
      </div>
    </div>
  `:D``):""}
        `}var r,s}_switchView(e){this._activeView=e}_handleEntityClick(e){e&&ge(this,"hass-more-info",{entityId:e})}_handleToggleEntity(e){if(!e||!this.hass)return;const t=e.split(".")[0];"switch"===t?this.hass.callService("switch","toggle",{entity_id:e}):"button"===t?this.hass.callService("button","press",{entity_id:e}):this.hass.callService("homeassistant","toggle",{entity_id:e})}static{this.styles=xe}};e([he({attribute:!1})],Ve.prototype,"hass",void 0),e([me()],Ve.prototype,"_config",void 0),e([me()],Ve.prototype,"_activeView",void 0),Ve=e([ce("idm-heatpump-card")],Ve);export{Ve as IdmHeatpumpCard};
//# sourceMappingURL=idm-heatpump-card.js.map
