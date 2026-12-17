(function(){"use strict";const I={cursor:{name:"Cursor",scheme:"cursor",buildUrl:e=>`cursor://file/${e||""}`,buildPromptUrl:e=>`cursor://anysphere.cursor-deeplink/prompt?text=${encodeURIComponent(e)}`},windsurf:{name:"Windsurf",scheme:"windsurf",buildUrl:e=>`windsurf://file/${e||""}`}},J={EXTRACTION_TIMEOUT:3e3,DEFAULT_EDITOR:"cursor"},T=typeof navigator<"u"&&/Mac|iPhone|iPad|iPod/i.test(navigator.userAgentData?.platform||navigator.platform||navigator.userAgent)?{navigate:"⌥↑↓",navigateHint:"⌥ Option+↑/↓",enter:"Return"}:{navigate:"Alt+↑↓",navigateHint:"Alt+↑/↓",enter:"Enter"},k=ye();let g=!1,r=null,y=null,f=null,x=-1,h=null,v=null,$=J.DEFAULT_EDITOR,l=[],u=null,P=!1,d=null,j=null,K=null,B=!1,V=null,M=null;const Q=".vue-grab-panel, .vue-grab-fab, .vue-grab-note";let C=null;const be=100;let N=[],S=-1,w=null,O=null;chrome.storage&&chrome.storage.local&&chrome.storage.local.get(["selectedEditor","panelCollapsed"],e=>{e.selectedEditor&&($=e.selectedEditor),typeof e.panelCollapsed=="boolean"&&(P=e.panelCollapsed)});function W(){const e=document.createElement("script");e.src=chrome.runtime.getURL("src/injected/index.js"),e.onload=function(){this.remove()},(document.head||document.documentElement).appendChild(e)}document.head||document.documentElement?W():document.addEventListener("DOMContentLoaded",W),k?k.element.addEventListener(k.config.responseEvent,he):console.error("Vue Grab: Bridge initialization failed. Extraction will not work.");function he(e){const n=e.detail;if(n)if(n.type==="VUE_GRAB_COMPONENT_DATA"){window._vueGrabExtractionTimeout&&(clearTimeout(window._vueGrabExtractionTimeout),window._vueGrabExtractionTimeout=void 0);const t=n.data,o=M;if(M=null,o){if(t&&l.includes(o)){o.componentData=t,_();const a=j?.querySelector(".vue-grab-note-name");a&&(a.textContent=t.componentName)}}else if(t){const a={id:X(),componentData:t,comment:"",timestamp:Date.now()};l.push(a),_(),P&&(Ne(),Oe(a,K)),w==="editor"&&xe(t),w=null}else w=null}else if(n.type==="VUE_GRAB_COMPONENT_INFO"){if(n.info&&r){const t=n.info.name||"Anonymous";L(),r.classList.add("vue-grab-highlight"),me(r,t),f=n.info.hierarchy||[],x=n.info.currentIndex??-1,ve()}}else if(n.type==="VUE_GRAB_NAVIGATION_RESULT"){const t=V;if(V=null,n.info&&t&&(M=t,b({type:"VUE_GRAB_EXTRACT_CURRENT"})),n.info){if(f=n.info.hierarchy||[],x=n.info.currentIndex??-1,r&&r.setAttribute("data-vue-component",n.info.name||"Anonymous"),g){const a=n.info.currentIndex===(n.info.hierarchy?.length??0)-1&&r?r:n.info.elementId?document.querySelector(`[data-vue-grab-id="${n.info.elementId}"]`):null;a&&Se(a,n.info.name||"Anonymous")}ve()}else n.error}else n.type==="VUE_GRAB_COMPONENTS_LIST"&&Ce(n.elementIds)}function ye(){const e=document.documentElement||document.body;if(!e)return null;const s=X(),n={bridgeId:`vue-grab-bridge-${s}`,requestEvent:`vue-grab-request-${s}`,responseEvent:`vue-grab-response-${s}`},t=document.createElement("div");return t.id=n.bridgeId,t.style.display="none",t.setAttribute("data-vue-grab-bridge","true"),t.setAttribute("data-request-event",n.requestEvent),t.setAttribute("data-response-event",n.responseEvent),e.appendChild(t),{element:t,config:n}}function X(){if(window.crypto&&window.crypto.getRandomValues){const e=new Uint32Array(2);return window.crypto.getRandomValues(e),Array.from(e,s=>s.toString(16)).join("")}return Math.random().toString(36).substring(2,11)}function b(e){if(!k){console.warn("Vue Grab: Cannot communicate with injected script.");return}const s=new CustomEvent(k.config.requestEvent,{detail:e,bubbles:!1,composed:!1});k.element.dispatchEvent(s)}function xe(e){const s=e?.filePath,n=I[$];if(n&&n.scheme&&s){const t=n.buildUrl(s);try{window.open(t,"_blank")}catch(o){console.error("Vue Grab: Could not open editor:",o)}}}chrome.runtime.onMessage.addListener((e,s,n)=>{if(e.action==="toggle")g=!g,g?$e():G(),n({isActive:g});else if(e.action==="getState")n({isActive:g,hasData:l.length>0});else if(e.action==="getLastData"){const t=l[l.length-1];n({data:t?.componentData||null})}else e.action==="setEditor"&&($=e.editor,n({success:!0}));return!0});function $e(){document.addEventListener("mouseover",Y),document.addEventListener("mouseout",z),document.addEventListener("click",Z,!0),document.addEventListener("keydown",te),Ve(),se()}function G(){document.removeEventListener("mouseover",Y),document.removeEventListener("mouseout",z),document.removeEventListener("click",Z,!0),document.removeEventListener("keydown",te),C!==null&&(clearTimeout(C),C=null),L(),r&&(r.classList.remove("vue-grab-highlight"),r.removeAttribute("data-vue-grab-id")),f=null,x=-1,Me(),q(),F(),ae()}function Y(e){if(!g)return;const s=e.target;if(s.closest(Q)||C!==null)return;r=s,S=-1;const n="vue-grab-"+Math.random().toString(36).substring(2,11);r.setAttribute("data-vue-grab-id",n),B=!1,b({type:"VUE_GRAB_GET_INFO",elementId:n}),C=window.setTimeout(()=>{C=null},be)}function z(e){g&&(L(),r&&(r.classList.remove("vue-grab-highlight"),r.removeAttribute("data-vue-grab-id"),r=null),F(),f=null,x=-1,q())}function Z(e){if(!g)return;const s=e.target;s.closest(Q)||(e.preventDefault(),e.stopPropagation(),ee(e.metaKey||e.ctrlKey,s))}function ee(e,s){if(w=e?"editor":"grab",!r&&s&&(r=s),!r)return;if(K=r,!r.getAttribute("data-vue-grab-id")){const t="vue-grab-"+Math.random().toString(36).substring(2,11);r.setAttribute("data-vue-grab-id",t)}const n=window.setTimeout(()=>{w=null},J.EXTRACTION_TIMEOUT);window._vueGrabExtractionTimeout=n,Ee()}function te(e){if(g){if(e.key==="Escape"){G(),g=!1;return}if(e.key==="Enter"){e.preventDefault(),e.stopPropagation(),ee(e.metaKey||e.ctrlKey,null);return}if(e.key==="Tab"){e.preventDefault(),e.stopPropagation(),ke(e.shiftKey?-1:1);return}if(e.altKey&&e.key==="ArrowUp"){e.preventDefault(),e.stopPropagation(),b({type:"VUE_GRAB_NAVIGATE_PARENT"});return}if(e.altKey&&e.key==="ArrowDown"){e.preventDefault(),e.stopPropagation(),b({type:"VUE_GRAB_NAVIGATE_CHILD"});return}}}function Se(e,s){L(),r&&r!==e&&r.classList.remove("vue-grab-highlight"),e.classList.add("vue-grab-highlight"),e!==r&&(O=e),me(e,s)}function L(){O&&O!==r&&O.classList.remove("vue-grab-highlight"),O=null}function Ee(){if(x>=0&&f&&f.length>0){b({type:"VUE_GRAB_EXTRACT_CURRENT"});return}if(r){let e=r.getAttribute("data-vue-grab-id");e||(e="vue-grab-"+Math.random().toString(36).substring(2,11),r.setAttribute("data-vue-grab-id",e)),b({type:"VUE_GRAB_EXTRACT",elementId:e});return}window._vueGrabExtractionTimeout&&(clearTimeout(window._vueGrabExtractionTimeout),window._vueGrabExtractionTimeout=void 0),w=null}let ne=1;function ke(e){ne=e,b({type:"VUE_GRAB_COLLECT_COMPONENTS"})}function Ce(e){if(N=e.map(t=>document.querySelector(`[data-vue-grab-id="${t}"]`)).filter(Boolean),N.length===0)return;S+=ne,S>=N.length&&(S=0),S<0&&(S=N.length-1);const s=N[S];L(),r&&r.classList.remove("vue-grab-highlight"),r=s,s.classList.add("vue-grab-highlight");const n=s.getAttribute("data-vue-grab-id");B=!1,b({type:"VUE_GRAB_GET_INFO",elementId:n}),s.scrollIntoView({block:"nearest",behavior:"smooth"})}function se(){P?Te():we()}function ae(){Ae(),je(),R()}function oe(e){P=e,chrome.storage?.local&&chrome.storage.local.set({panelCollapsed:e}),ae(),g&&se()}function we(){u||(u=document.createElement("div"),u.className="vue-grab-panel",u.innerHTML=re(),document.body.appendChild(u),document.documentElement.classList.add("vue-grab-page-shrunk"),ue())}function Ae(){document.documentElement.classList.remove("vue-grab-page-shrunk"),u&&(u.remove(),u=null)}function Te(){d||(d=document.createElement("button"),d.className="vue-grab-fab",d.setAttribute("type","button"),d.innerHTML=`
    <svg class="vue-grab-fab-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M4 6h16M4 12h16M4 18h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>
    <span class="vue-grab-fab-count"></span>
  `,d.addEventListener("click",()=>oe(!1)),document.body.appendChild(d),ie())}function je(){d&&(d.remove(),d=null)}function ie(){if(!d)return;const e=l.length,s=d.querySelector(".vue-grab-fab-count");s&&(s.textContent=String(e),s.style.display=e>0?"flex":"none");const n=`Show Vue Grab panel (${e} component${e!==1?"s":""} grabbed)`;d.title=n,d.setAttribute("aria-label",n)}function Ne(){d&&(d.classList.remove("vue-grab-fab--pulse"),d.offsetWidth,d.classList.add("vue-grab-fab--pulse"))}function Oe(e,s){R();const n=l.indexOf(e),t=document.createElement("div");t.className="vue-grab-note",t.innerHTML=`
    <div class="vue-grab-note-header">
      <span class="vue-grab-panel-item-number">${n+1}</span>
      <span class="vue-grab-note-name">${c(e.componentData.componentName)}</span>
      <span class="vue-grab-note-status">Grabbed</span>
    </div>
    <input type="text" class="vue-grab-note-input" placeholder="Add a note for the agent..." />
    <div class="vue-grab-note-footer">
      <span class="vue-grab-note-hint"><kbd>${T.enter}</kbd> save &middot; <kbd>Esc</kbd> skip &middot; <kbd>${T.navigate}</kbd> level</span>
      <button type="button" class="vue-grab-note-remove">Remove</button>
    </div>
  `,document.body.appendChild(t),j=t,B=!0,Le(t,s);const o=t.querySelector(".vue-grab-note-input");o.addEventListener("input",()=>{e.comment=o.value}),o.addEventListener("keydown",a=>{if(a.stopPropagation(),a.altKey&&(a.key==="ArrowUp"||a.key==="ArrowDown")){a.preventDefault(),B&&(V=e,b({type:a.key==="ArrowUp"?"VUE_GRAB_NAVIGATE_PARENT":"VUE_GRAB_NAVIGATE_CHILD"}));return}(a.key==="Enter"||a.key==="Escape")&&(a.preventDefault(),a.key==="Escape"&&(e.comment=""),R())}),t.querySelector(".vue-grab-note-remove")?.addEventListener("click",()=>{l=l.filter(a=>a.id!==e.id),_(),R()}),o.focus({preventScroll:!0})}function Le(e,s){const t=document.documentElement.clientWidth,o=window.innerHeight,a=e.getBoundingClientRect();let i=8,m=t-a.width-8;if(s&&s.isConnected){const p=s.getBoundingClientRect();m=p.left,p.bottom+8+a.height<=o?i=p.bottom+8:p.top-8-a.height>=0?i=p.top-8-a.height:i=o-a.height-8}m=Math.max(8,Math.min(m,t-a.width-8)),i=Math.max(8,Math.min(i,o-a.height-8)),e.style.top=`${i+window.scrollY}px`,e.style.left=`${m+window.scrollX}px`}function R(){j&&(j.remove(),j=null)}function _(){if(ie(),!u)return;const e=u.querySelector(".vue-grab-panel-list"),s=u.querySelector(".vue-grab-panel-count"),n=u.querySelector(".vue-grab-panel-actions");e&&(e.innerHTML=le()),s&&(s.textContent=`${l.length} component${l.length!==1?"s":""}`),n&&(n.style.display=l.length>0?"flex":"none"),D()}function re(){const e=Object.entries(I).map(([o,a])=>`<button class="vue-grab-panel-editor-btn ${o===$?"active":""}" data-editor="${o}">${a.name}</button>`).join(""),s=I[$],t=s?.buildPromptUrl?`Send to ${s.name}`:`Copy for ${s?.name||"Editor"}`;return`
    <div class="vue-grab-panel-header">
      <div class="vue-grab-panel-header-top">
        <div class="vue-grab-panel-title">
          <span class="vue-grab-panel-logo">Vue Grab</span>
          <span class="vue-grab-panel-count">${l.length} component${l.length!==1?"s":""}</span>
        </div>
        <div class="vue-grab-panel-header-buttons">
          <button class="vue-grab-panel-collapse" title="Collapse panel" aria-label="Collapse panel">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M7 6l6 6-6 6M17 5v14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <button class="vue-grab-panel-close" title="Close (Esc)">&times;</button>
        </div>
      </div>
      <div class="vue-grab-panel-editor-row">
        <span class="vue-grab-panel-editor-label">Send to</span>
        ${e}
      </div>
    </div>
    <div class="vue-grab-panel-list">
      ${le()}
    </div>
    <div class="vue-grab-panel-actions" style="display: ${l.length>0?"flex":"none"}">
      <button class="vue-grab-panel-send">${t}</button>
      <button class="vue-grab-panel-copy-all">Copy</button>
      <button class="vue-grab-panel-clear">Clear</button>
    </div>
    <div class="vue-grab-panel-empty" style="display: ${l.length===0?"block":"none"}">
      Click any element on the page to grab its Vue component context.
    </div>
  `}function le(){return l.length===0?"":l.map((e,s)=>{const n=e.componentData;return`
      <div class="vue-grab-panel-item" data-item-id="${e.id}">
        <div class="vue-grab-panel-item-header">
          <div class="vue-grab-panel-item-info">
            <span class="vue-grab-panel-item-number">${s+1}</span>
            <span class="vue-grab-panel-item-name">${c(n.componentName)}</span>
          </div>
          <button class="vue-grab-panel-item-remove" data-item-id="${e.id}" title="Remove">&times;</button>
        </div>
        ${n.filePath?`<div class="vue-grab-panel-item-file">${c(n.filePath)}</div>`:""}
        <div class="vue-grab-panel-item-comment-row">
          <input
            type="text"
            class="vue-grab-panel-item-comment"
            data-item-id="${e.id}"
            placeholder="Add a note for the agent..."
            value="${c(e.comment)}"
          />
        </div>
        <div class="vue-grab-context">
          ${_e(n)}
        </div>
      </div>
    `}).join("")}function _e(e){let s="";if(e.element){const t=e.element,a=[`&lt;${c(t.tagName)}&gt;`];if(t.id&&a.push(`#${c(t.id)}`),t.classes?.length&&a.push(t.classes.map(i=>`.${c(i)}`).join("")),s+=`<div class="vue-grab-ctx-element">${a.join("")}</div>`,t.selector||t.pageUrl){if(s+=`<details class="vue-grab-ctx-section">
        <summary class="vue-grab-ctx-label">Locator</summary>`,t.pageUrl&&(s+=`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">url</span><span class="vue-grab-ctx-val vue-grab-ctx-val--string vue-grab-ctx-val--truncate">${c(t.pageUrl)}</span></div>`),t.selector&&(s+=`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">css</span><span class="vue-grab-ctx-val vue-grab-ctx-val--string">${c(t.selector)}</span></div>`),t.xpath&&(s+=`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">xpath</span><span class="vue-grab-ctx-val vue-grab-ctx-val--string">${c(t.xpath)}</span></div>`),t.boundingBox){const i=t.boundingBox;s+=`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">box</span><span class="vue-grab-ctx-val vue-grab-ctx-val--num">${i.x}, ${i.y} (${i.width}&times;${i.height})</span></div>`}t.textContent&&(s+=`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">text</span><span class="vue-grab-ctx-val vue-grab-ctx-val--string vue-grab-ctx-val--truncate">"${c(t.textContent)}"</span></div>`),s+="</details>"}t.computedStyles&&Object.keys(t.computedStyles).length&&(s+=A("Styles",t.computedStyles)),t.renderedHtml&&(s+=`<details class="vue-grab-ctx-section">
        <summary class="vue-grab-ctx-label">HTML</summary>
        <pre class="vue-grab-ctx-code">${c(t.renderedHtml)}</pre>
      </details>`)}s+=A("Props",e.props);const n=e.data||e.setupState;if(s+=A("State",n),e.computed?.length&&(s+=U("Computed",e.computed)),e.methods?.length&&(s+=U("Methods",e.methods)),e.piniaStores?.length){const t=e.piniaStores.filter(a=>a.usedByComponent==="definitely"),o=e.piniaStores.filter(a=>a.usedByComponent!=="definitely");if(t.length)for(const a of t)s+=Ue(a.id,a.state,a.getters,a.actions);o.length&&(s+=`<details class="vue-grab-ctx-section">
        <summary class="vue-grab-ctx-label">${o.length} other store${o.length!==1?"s":""}</summary>
        <div class="vue-grab-ctx-tags">${o.map(a=>`<span class="vue-grab-ctx-tag">${c(a.id)}</span>`).join("")}</div>
      </details>`)}if(e.vuexStore&&(s+=A("Vuex State",e.vuexStore.state),e.vuexStore.usedState.length&&(s+=U("Used State",e.vuexStore.usedState))),e.tanstackQueries?.length)for(const t of e.tanstackQueries.filter(o=>o.usedByComponent==="definitely")){const o=`Query ${JSON.stringify(t.queryKey)}`,a=t.state.status;s+=`<details class="vue-grab-ctx-section">
        <summary class="vue-grab-ctx-label">${c(o)} <span class="vue-grab-ctx-badge vue-grab-ctx-badge--${a}">${a}</span></summary>
        ${E(t.data,0)}
      </details>`}if(e.routerState){const t=e.routerState;s+=`<details class="vue-grab-ctx-section">
      <summary class="vue-grab-ctx-label">Route</summary>
      <div class="vue-grab-ctx-kv">
        <span class="vue-grab-ctx-key">path</span><span class="vue-grab-ctx-val vue-grab-ctx-val--string">${c(t.fullPath)}</span>
      </div>
      ${t.name?`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">name</span><span class="vue-grab-ctx-val vue-grab-ctx-val--string">${c(String(t.name))}</span></div>`:""}
      ${Object.keys(t.params||{}).length?`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">params</span>${E(t.params,0)}</div>`:""}
      ${Object.keys(t.query||{}).length?`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">query</span>${E(t.query,0)}</div>`:""}
    </details>`}return e.emittedEvents?.length&&(s+=U("Emits",e.emittedEvents)),e.providedValues&&Object.keys(e.providedValues).length&&(s+=A("Provides",e.providedValues)),e.injectedValues&&Object.keys(e.injectedValues).length&&(s+=A("Injects",e.injectedValues)),e.slots&&Object.keys(e.slots).length&&(s+=U("Slots",Object.keys(e.slots))),e.template&&(s+=`<details class="vue-grab-ctx-section">
      <summary class="vue-grab-ctx-label">Template</summary>
      <pre class="vue-grab-ctx-code">${c(e.template)}</pre>
    </details>`),s||'<div class="vue-grab-ctx-empty">No data extracted</div>'}function A(e,s){if(!s||Object.keys(s).length===0)return"";const n=Object.keys(s);let t="";for(const o of n)t+=`<div class="vue-grab-ctx-kv">
      <span class="vue-grab-ctx-key">${c(o)}</span>${E(s[o],0)}
    </div>`;return`<details class="vue-grab-ctx-section" open>
    <summary class="vue-grab-ctx-label">${c(e)} <span class="vue-grab-ctx-count">${n.length}</span></summary>
    ${t}
  </details>`}function U(e,s){return`<details class="vue-grab-ctx-section" open>
    <summary class="vue-grab-ctx-label">${c(e)} <span class="vue-grab-ctx-count">${s.length}</span></summary>
    <div class="vue-grab-ctx-tags">${s.map(n=>`<span class="vue-grab-ctx-tag">${c(n)}</span>`).join("")}</div>
  </details>`}function Ue(e,s,n,t,o){let a="";const i=Object.keys(s||{});if(i.length)for(const p of i)a+=`<div class="vue-grab-ctx-kv">
        <span class="vue-grab-ctx-key">${c(p)}</span>${E(s[p],0)}
      </div>`;const m=Object.keys(n||{});return m.length&&(a+=`<div class="vue-grab-ctx-sub">Getters: ${m.map(p=>`<span class="vue-grab-ctx-tag">${c(p)}</span>`).join("")}</div>`),t.length&&(a+=`<div class="vue-grab-ctx-sub">Actions: ${t.map(p=>`<span class="vue-grab-ctx-tag">${c(p)}</span>`).join("")}</div>`),`<details class="vue-grab-ctx-section" open>
    <summary class="vue-grab-ctx-label">Store: ${c(e)} <span class="vue-grab-ctx-badge vue-grab-ctx-badge--success">used</span></summary>
    ${a}
  </details>`}const ce=4;function E(e,s){if(e==null)return`<span class="vue-grab-ctx-val vue-grab-ctx-val--null">${e===null?"null":"undefined"}</span>`;if(typeof e=="boolean")return`<span class="vue-grab-ctx-val vue-grab-ctx-val--bool">${e}</span>`;if(typeof e=="number")return`<span class="vue-grab-ctx-val vue-grab-ctx-val--num">${e}</span>`;if(typeof e=="string"){if(e.startsWith("[Function")||e.startsWith("[Circular")||e.startsWith("[Deep")||e.startsWith("[HTML"))return`<span class="vue-grab-ctx-val vue-grab-ctx-val--ref">${c(e)}</span>`;const n=e.length>80?e.slice(0,77)+"...":e;return`<span class="vue-grab-ctx-val vue-grab-ctx-val--string">"${c(n)}"</span>`}if(Array.isArray(e)){if(e.length===0)return'<span class="vue-grab-ctx-val vue-grab-ctx-val--ref">[]</span>';if(s>=ce)return`<span class="vue-grab-ctx-val vue-grab-ctx-val--ref">Array(${e.length})</span>`;let n="";for(let t=0;t<e.length;t++)n+=`<div class="vue-grab-ctx-kv">
        <span class="vue-grab-ctx-key vue-grab-ctx-key--index">${t}</span>${E(e[t],s+1)}
      </div>`;return`<details class="vue-grab-ctx-inline">
      <summary class="vue-grab-ctx-expand">Array(${e.length})</summary>
      <div class="vue-grab-ctx-nested">${n}</div>
    </details>`}if(typeof e=="object"){const n=Object.keys(e);if(n.length===0)return'<span class="vue-grab-ctx-val vue-grab-ctx-val--ref">{}</span>';if(s>=ce)return`<span class="vue-grab-ctx-val vue-grab-ctx-val--ref">{${n.slice(0,3).join(", ")}${n.length>3?", ...":""}}</span>`;const t=n.slice(0,3).join(", ")+(n.length>3?", ...":"");let o="";for(const a of n)o+=`<div class="vue-grab-ctx-kv">
        <span class="vue-grab-ctx-key">${c(a)}</span>${E(e[a],s+1)}
      </div>`;return`<details class="vue-grab-ctx-inline">
      <summary class="vue-grab-ctx-expand">{${c(t)}}</summary>
      <div class="vue-grab-ctx-nested">${o}</div>
    </details>`}return`<span class="vue-grab-ctx-val">${c(String(e))}</span>`}function Ie(){if(l.length===0)return;const e=de(),s=I[$];if(s?.buildPromptUrl){H(e);const n=Pe(),t=s.buildPromptUrl(n);if(t.length<=32e3)try{window.open(t,"_blank")}catch{}return}if(H(e),s?.scheme){const n=new Set(l.map(t=>t.componentData.filePath).filter(Boolean));for(const t of n)try{window.open(s.buildUrl(t),"_blank")}catch{}}}function Pe(){const e=[];e.push(`Here is Vue component context from ${l.length} grabbed component(s):
`);for(const n of l){const t=n.componentData;e.push(`Component: ${t.componentName}`),t.filePath&&e.push(`File: ${t.filePath}`),n.comment&&e.push(`Note: ${n.comment}`),t.props&&Object.keys(t.props).length&&e.push(`Props: ${JSON.stringify(t.props)}`),(t.data||t.setupState)&&e.push(`State: ${JSON.stringify(t.data||t.setupState)}`),t.computed?.length&&e.push(`Computed: ${t.computed.join(", ")}`),t.methods?.length&&e.push(`Methods: ${t.methods.join(", ")}`),t.element&&(t.element.selector&&e.push(`CSS Selector: ${t.element.selector}`),t.element.pageUrl&&e.push(`Page: ${t.element.pageUrl}`)),t.routerState&&e.push(`Route: ${t.routerState.fullPath}`),e.push("")}let s=e.join(`
`);return s.length>7e3&&(s=s.slice(0,6997)+"..."),s}function ue(){if(!u)return;u.querySelector(".vue-grab-panel-close")?.addEventListener("click",()=>{G(),g=!1}),u.querySelector(".vue-grab-panel-collapse")?.addEventListener("click",()=>oe(!0)),u.querySelector(".vue-grab-panel-send")?.addEventListener("click",Ie),u.querySelector(".vue-grab-panel-copy-all")?.addEventListener("click",Be),u.querySelector(".vue-grab-panel-clear")?.addEventListener("click",()=>{l=[],_();const a=u?.querySelector(".vue-grab-panel-empty");a&&(a.style.display="block")}),u.querySelectorAll(".vue-grab-panel-editor-btn").forEach(a=>{a.addEventListener("click",i=>{const m=i.currentTarget.dataset.editor;if(m){$=m,chrome.storage?.local&&chrome.storage.local.set({selectedEditor:m});const p=u?.querySelector(".vue-grab-panel-list")?.innerHTML;if(u){u.innerHTML=re();const fe=u.querySelector(".vue-grab-panel-list");fe&&p&&(fe.innerHTML=p),ue(),D()}}})}),D()}function D(){if(!u)return;u.querySelectorAll(".vue-grab-panel-item-remove").forEach(s=>{s.addEventListener("click",n=>{const t=n.currentTarget.dataset.itemId;if(l=l.filter(o=>o.id!==t),_(),l.length===0){const o=u?.querySelector(".vue-grab-panel-empty");o&&(o.style.display="block")}})}),u.querySelectorAll(".vue-grab-panel-item-comment").forEach(s=>{s.addEventListener("input",n=>{const t=n.target,o=t.dataset.itemId,a=l.find(i=>i.id===o);a&&(a.comment=t.value)}),s.addEventListener("keydown",n=>{n.stopPropagation()})});const e=u?.querySelector(".vue-grab-panel-empty");e&&(e.style.display=l.length===0?"block":"none")}function Be(){if(l.length===0)return;const e=de();H(e)}function de(){if(l.length===1){const s=l[0];let n="";return s.comment&&(n+=`> **Note:** ${s.comment}

`),n+=Re(s.componentData),n}let e=`# Vue Component Context (${l.length} components)

`;return l.forEach((s,n)=>{e+=`---

`,e+=`## ${n+1}. ${s.componentData.componentName}`,s.componentData.filePath&&(e+=` (${s.componentData.filePath})`),e+=`

`,s.comment&&(e+=`> **Note:** ${s.comment}

`),e+=ge(s.componentData),e+=`
`}),e}function H(e){navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e).catch(()=>pe(e)):pe(e)}function pe(e){const s=document.createElement("textarea");s.value=e,s.style.position="fixed",s.style.opacity="0",document.body.appendChild(s),s.select(),document.execCommand("copy"),document.body.removeChild(s)}function Re(e){let s=`# Vue Component Context

`;return s+=ge(e),s}function ge(e){let s="";if(e.element){const t=e.element;s=`### Element
- **Tag**: <${t.tagName}>
- **ID**: ${t.id||"None"}
- **Classes**: ${t.classes?.join(", ")||"None"}
`,t.pageUrl&&(s+=`- **Page**: ${t.pageUrl}
`),t.selector&&(s+=`- **CSS Selector**: \`${t.selector}\`
`),t.xpath&&(s+=`- **XPath**: \`${t.xpath}\`
`),t.boundingBox&&(s+=`- **Bounding Box**: x=${t.boundingBox.x}, y=${t.boundingBox.y}, ${t.boundingBox.width}x${t.boundingBox.height}
`),t.textContent&&(s+=`- **Text**: "${t.textContent}"
`),t.computedStyles&&Object.keys(t.computedStyles).length&&(s+=`
**Computed Styles:**
\`\`\`json
${JSON.stringify(t.computedStyles,null,2)}
\`\`\`
`),t.renderedHtml&&(s+=`
**Rendered HTML:**
\`\`\`html
${t.renderedHtml}
\`\`\`
`),s+=`
`}let n=`### Component Information
- **Name**: ${e.componentName}
- **File**: ${e.filePath||"Unknown"}

`;if(n+=s,n+=`### Props
\`\`\`json
${JSON.stringify(e.props,null,2)}
\`\`\`

`,n+=`### Data/State
\`\`\`json
${JSON.stringify(e.data||e.setupState,null,2)}
\`\`\`

`,n+=`### Computed Properties
${e.computed?.length?e.computed.join(", "):"None"}

`,n+=`### Methods
${e.methods?.length?e.methods.join(", "):"None"}
`,e.piniaStores&&e.piniaStores.length>0){n+=`
### Pinia Stores

`;const t=e.piniaStores.filter(i=>i.usedByComponent==="definitely"),o=e.piniaStores.filter(i=>i.usedByComponent==="potentially"),a=e.piniaStores.filter(i=>i.usedByComponent==="unknown");t.length>0&&(n+=`#### Definitely Used by Component

`,t.forEach(i=>{n+=`**Store: ${i.id}**

`,n+=`**State:**
\`\`\`json
${JSON.stringify(i.state,null,2)}
\`\`\`

`,Object.keys(i.getters).length>0&&(n+=`**Getters:**
\`\`\`json
${JSON.stringify(i.getters,null,2)}
\`\`\`

`),i.actions.length>0&&(n+=`**Actions:** ${i.actions.join(", ")}

`)})),o.length>0&&(n+=`#### Potentially Related Stores

`,o.forEach(i=>{n+=`- **${i.id}**: ${i.actions.length} actions, ${Object.keys(i.getters).length} getters
`}),n+=`
`),a.length>0&&(n+=`#### Other Available Stores
${a.map(i=>i.id).join(", ")}

`)}if(e.vuexStore&&(n+=`
### Vuex Store

`,n+=`**Full State:**
\`\`\`json
${JSON.stringify(e.vuexStore.state,null,2)}
\`\`\`

`,e.vuexStore.usedState.length>0&&(n+=`**State Used by Component:** ${e.vuexStore.usedState.join(", ")}

`),Object.keys(e.vuexStore.getters).length>0&&(n+=`**Getters:**
\`\`\`json
${JSON.stringify(e.vuexStore.getters,null,2)}
\`\`\`

`,e.vuexStore.usedGetters.length>0&&(n+=`**Getters Used by Component:** ${e.vuexStore.usedGetters.join(", ")}

`)),e.vuexStore.mutations.length>0&&(n+=`**Available Mutations:** ${e.vuexStore.mutations.join(", ")}

`),e.vuexStore.actions.length>0&&(n+=`**Available Actions:** ${e.vuexStore.actions.join(", ")}

`),e.vuexStore.modules.length>0&&(n+=`**Modules:** ${e.vuexStore.modules.join(", ")}

`),e.vuexStore.likelyUsesMappedHelpers&&(n+=`*Note: Component appears to use mapState/mapGetters helpers*

`)),e.tanstackQueries&&e.tanstackQueries.length>0){n+=`
### TanStack Query (Vue Query)

`;const t=e.tanstackQueries.filter(i=>i.usedByComponent==="definitely"),o=e.tanstackQueries.filter(i=>i.usedByComponent==="potentially"),a=e.tanstackQueries.filter(i=>i.usedByComponent==="unknown");t.length>0&&(n+=`#### Definitely Used by Component

`,t.forEach(i=>{n+=`**Query: ${JSON.stringify(i.queryKey)}**

`,n+=`- **Status:** ${i.state.status}
`,n+=`- **Fetch Status:** ${i.state.fetchStatus}
`,n+=`- **Last Updated:** ${i.lastUpdated||"Never"}
`,n+=`- **Data Updates:** ${i.state.dataUpdateCount}
`,i.error&&(n+=`- **Error:** ${i.error}
`),n+=`
**Data:**
\`\`\`json
${JSON.stringify(i.data,null,2)}
\`\`\`

`})),o.length>0&&(n+=`#### Potentially Related Queries

`,o.forEach(i=>{n+=`- **${JSON.stringify(i.queryKey)}**: ${i.state.status}
`}),n+=`
`),a.length>0&&(n+=`#### Other Active Queries
${a.map(i=>JSON.stringify(i.queryKey)).join(", ")}

`)}if(e.routerState&&(n+=`
### Vue Router State

`,n+=`- **Path:** ${e.routerState.path}
`,e.routerState.name&&(n+=`- **Route Name:** ${e.routerState.name}
`),n+=`- **Full Path:** ${e.routerState.fullPath}
`,e.routerState.params&&Object.keys(e.routerState.params).length>0&&(n+=`
**Params:**
\`\`\`json
${JSON.stringify(e.routerState.params,null,2)}
\`\`\`
`),e.routerState.query&&Object.keys(e.routerState.query).length>0&&(n+=`
**Query:**
\`\`\`json
${JSON.stringify(e.routerState.query,null,2)}
\`\`\`
`),e.routerState.meta&&Object.keys(e.routerState.meta).length>0&&(n+=`
**Meta:**
\`\`\`json
${JSON.stringify(e.routerState.meta,null,2)}
\`\`\`
`),e.routerState.matched&&e.routerState.matched.length>0&&(n+=`
**Matched Routes:** ${e.routerState.matched.map(t=>t.name||t.path).join(" > ")}
`)),e.emittedEvents&&e.emittedEvents.length>0&&(n+=`
### Emitted Events
${e.emittedEvents.join(", ")}
`),(e.providedValues||e.injectedValues)&&(n+=`
### Provide/Inject

`,e.providedValues&&Object.keys(e.providedValues).length>0&&(n+=`**Provided by this component:**
\`\`\`json
${JSON.stringify(e.providedValues,null,2)}
\`\`\`

`),e.injectedValues&&Object.keys(e.injectedValues).length>0&&(n+=`**Injected into this component:**
\`\`\`json
${JSON.stringify(e.injectedValues,null,2)}
\`\`\`
`)),e.slots&&Object.keys(e.slots).length>0){n+=`
### Slots

`;for(const[t,o]of Object.entries(e.slots))n+=`#### ${t==="default"?"Default Slot":`Slot: ${t}`}
`,typeof o=="string"?n+=`${o}

`:n+=`\`\`\`json
${JSON.stringify(o,null,2)}
\`\`\`

`}return e.template&&(n+=`
### Template
\`\`\`vue
${e.template}
\`\`\`
`),n}function c(e){const s=document.createElement("div");return s.textContent=e,s.innerHTML}function Ve(){y=document.createElement("div"),y.className="vue-grab-active-indicator",y.innerHTML=`
    <div class="vue-grab-indicator-title">Vue Grab Active</div>
    <div class="vue-grab-indicator-shortcuts">
      <span class="shortcut"><kbd>Click</kbd>/<kbd>${T.enter}</kbd> Add to list</span>
      <span class="shortcut"><kbd>Tab</kbd> Next component</span>
      <span class="shortcut"><kbd>${T.navigate}</kbd> Navigate tree</span>
      <span class="shortcut"><kbd>Esc</kbd> Done</span>
    </div>
  `,document.body.appendChild(y)}function Me(){y&&(y.remove(),y=null)}function ve(){if(!f||f.length===0){q();return}h||(h=document.createElement("div"),h.className="vue-grab-breadcrumb",document.body.appendChild(h));const e=f.map((s,n)=>{const t=n===x,o=["vue-grab-breadcrumb-item"];return t&&o.push("active"),n<x&&o.push("parent"),`<span class="${o.join(" ")}">${s}</span>`});h.innerHTML=`
    <div class="vue-grab-breadcrumb-path">${e.join(" > ")}</div>
    <div class="vue-grab-breadcrumb-hint">${T.navigateHint} to navigate</div>
  `}function q(){h&&(h.remove(),h=null)}function me(e,s){F(),!(!e||!s)&&(v=document.createElement("div"),v.className="vue-grab-floating-label",v.textContent=s,document.body.appendChild(v),Ge(e))}function Ge(e){if(!v||!e)return;const s=e.getBoundingClientRect(),n=v.getBoundingClientRect();let t=s.top+window.scrollY-n.height-4,o=s.left+window.scrollX;t<window.scrollY+4&&(t=s.bottom+window.scrollY+4),o+n.width>window.innerWidth-4&&(o=window.innerWidth-n.width-4),o<4&&(o=4),v.style.top=`${t}px`,v.style.left=`${o}px`}function F(){v&&(v.remove(),v=null)}})();
//# sourceMappingURL=content.js.map
