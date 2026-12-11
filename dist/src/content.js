(function(){"use strict";const L={cursor:{name:"Cursor",scheme:"cursor",buildUrl:e=>`cursor://file/${e||""}`,buildPromptUrl:e=>`cursor://anysphere.cursor-deeplink/prompt?text=${encodeURIComponent(e)}`},windsurf:{name:"Windsurf",scheme:"windsurf",buildUrl:e=>`windsurf://file/${e||""}`}},H={EXTRACTION_TIMEOUT:3e3,DEFAULT_EDITOR:"cursor"},k=me();let g=!1,u=null,y=null,f=null,x=-1,h=null,v=null,$=H.DEFAULT_EDITOR,i=[],c=null,_=!1,d=null,A=null,q=null,U=!1,B=null,I=null;const F=".vue-grab-panel, .vue-grab-fab, .vue-grab-note";let C=null;const ge=100;let j=[],S=-1,w=null;chrome.storage&&chrome.storage.local&&chrome.storage.local.get(["selectedEditor","panelCollapsed"],e=>{e.selectedEditor&&($=e.selectedEditor),typeof e.panelCollapsed=="boolean"&&(_=e.panelCollapsed)});function J(){const e=document.createElement("script");e.src=chrome.runtime.getURL("src/injected/index.js"),e.onload=function(){this.remove()},(document.head||document.documentElement).appendChild(e)}document.head||document.documentElement?J():document.addEventListener("DOMContentLoaded",J),k?k.element.addEventListener(k.config.responseEvent,ve):console.error("Vue Grab: Bridge initialization failed. Extraction will not work.");function ve(e){const n=e.detail;if(n)if(n.type==="VUE_GRAB_COMPONENT_DATA"){window._vueGrabExtractionTimeout&&(clearTimeout(window._vueGrabExtractionTimeout),window._vueGrabExtractionTimeout=void 0);const t=n.data,o=I;if(I=null,o){if(t&&i.includes(o)){o.componentData=t,N();const a=A?.querySelector(".vue-grab-note-name");a&&(a.textContent=t.componentName)}}else if(t){const a={id:K(),componentData:t,comment:"",timestamp:Date.now()};i.push(a),N(),_&&(Ce(),we(a,q)),w==="editor"&&fe(t),w=null}else w=null}else if(n.type==="VUE_GRAB_COMPONENT_INFO"){if(n.info&&u){const t=n.info.name||"Anonymous";u.classList.add("vue-grab-highlight"),Be(u,t),f=n.info.hierarchy||[],x=n.info.currentIndex??-1,de()}}else if(n.type==="VUE_GRAB_NAVIGATION_RESULT"){const t=B;B=null,n.info&&t&&(I=t,b({type:"VUE_GRAB_EXTRACT_CURRENT"})),n.info?(f=n.info.hierarchy||[],x=n.info.currentIndex??-1,u&&u.setAttribute("data-vue-component",n.info.name||"Anonymous"),de()):n.error}else n.type==="VUE_GRAB_COMPONENTS_LIST"&&xe(n.elementIds)}function me(){const e=document.documentElement||document.body;if(!e)return null;const s=K(),n={bridgeId:`vue-grab-bridge-${s}`,requestEvent:`vue-grab-request-${s}`,responseEvent:`vue-grab-response-${s}`},t=document.createElement("div");return t.id=n.bridgeId,t.style.display="none",t.setAttribute("data-vue-grab-bridge","true"),t.setAttribute("data-request-event",n.requestEvent),t.setAttribute("data-response-event",n.responseEvent),e.appendChild(t),{element:t,config:n}}function K(){if(window.crypto&&window.crypto.getRandomValues){const e=new Uint32Array(2);return window.crypto.getRandomValues(e),Array.from(e,s=>s.toString(16)).join("")}return Math.random().toString(36).substring(2,11)}function b(e){if(!k){console.warn("Vue Grab: Cannot communicate with injected script.");return}const s=new CustomEvent(k.config.requestEvent,{detail:e,bubbles:!1,composed:!1});k.element.dispatchEvent(s)}function fe(e){const s=e?.filePath,n=L[$];if(n&&n.scheme&&s){const t=n.buildUrl(s);try{window.open(t,"_blank")}catch(o){console.error("Vue Grab: Could not open editor:",o)}}}chrome.runtime.onMessage.addListener((e,s,n)=>{if(e.action==="toggle")g=!g,g?be():R(),n({isActive:g});else if(e.action==="getState")n({isActive:g,hasData:i.length>0});else if(e.action==="getLastData"){const t=i[i.length-1];n({data:t?.componentData||null})}else e.action==="setEditor"&&($=e.editor,n({success:!0}));return!0});function be(){document.addEventListener("mouseover",Q),document.addEventListener("mouseout",W),document.addEventListener("click",X,!0),document.addEventListener("keydown",z),Ue(),ee()}function R(){document.removeEventListener("mouseover",Q),document.removeEventListener("mouseout",W),document.removeEventListener("click",X,!0),document.removeEventListener("keydown",z),C!==null&&(clearTimeout(C),C=null),u&&(u.classList.remove("vue-grab-highlight"),u.removeAttribute("data-vue-grab-id")),f=null,x=-1,Pe(),D(),M(),te()}function Q(e){if(!g)return;const s=e.target;if(s.closest(F)||C!==null)return;u=s,S=-1;const n="vue-grab-"+Math.random().toString(36).substring(2,11);u.setAttribute("data-vue-grab-id",n),U=!1,b({type:"VUE_GRAB_GET_INFO",elementId:n}),C=window.setTimeout(()=>{C=null},ge)}function W(e){g&&(u&&(u.classList.remove("vue-grab-highlight"),u.removeAttribute("data-vue-grab-id"),u=null),M(),f=null,x=-1,D())}function X(e){if(!g)return;const s=e.target;s.closest(F)||(e.preventDefault(),e.stopPropagation(),Y(e.metaKey||e.ctrlKey,s))}function Y(e,s){if(w=e?"editor":"grab",!u&&s&&(u=s),!u)return;if(q=u,!u.getAttribute("data-vue-grab-id")){const t="vue-grab-"+Math.random().toString(36).substring(2,11);u.setAttribute("data-vue-grab-id",t)}const n=window.setTimeout(()=>{w=null},H.EXTRACTION_TIMEOUT);window._vueGrabExtractionTimeout=n,he()}function z(e){if(g){if(e.key==="Escape"){R(),g=!1;return}if(e.key==="Enter"){e.preventDefault(),e.stopPropagation(),Y(e.metaKey||e.ctrlKey,null);return}if(e.key==="Tab"){e.preventDefault(),e.stopPropagation(),ye(e.shiftKey?-1:1);return}if(e.altKey&&e.key==="ArrowUp"){e.preventDefault(),e.stopPropagation(),b({type:"VUE_GRAB_NAVIGATE_PARENT"});return}if(e.altKey&&e.key==="ArrowDown"){e.preventDefault(),e.stopPropagation(),b({type:"VUE_GRAB_NAVIGATE_CHILD"});return}}}function he(){if(x>=0&&f&&f.length>0){b({type:"VUE_GRAB_EXTRACT_CURRENT"});return}if(u){let e=u.getAttribute("data-vue-grab-id");e||(e="vue-grab-"+Math.random().toString(36).substring(2,11),u.setAttribute("data-vue-grab-id",e)),b({type:"VUE_GRAB_EXTRACT",elementId:e});return}window._vueGrabExtractionTimeout&&(clearTimeout(window._vueGrabExtractionTimeout),window._vueGrabExtractionTimeout=void 0),w=null}let Z=1;function ye(e){Z=e,b({type:"VUE_GRAB_COLLECT_COMPONENTS"})}function xe(e){if(j=e.map(t=>document.querySelector(`[data-vue-grab-id="${t}"]`)).filter(Boolean),j.length===0)return;S+=Z,S>=j.length&&(S=0),S<0&&(S=j.length-1);const s=j[S];u&&u.classList.remove("vue-grab-highlight"),u=s,s.classList.add("vue-grab-highlight");const n=s.getAttribute("data-vue-grab-id");U=!1,b({type:"VUE_GRAB_GET_INFO",elementId:n}),s.scrollIntoView({block:"nearest",behavior:"smooth"})}function ee(){_?Ee():$e()}function te(){Se(),ke(),P()}function ne(e){_=e,chrome.storage?.local&&chrome.storage.local.set({panelCollapsed:e}),te(),g&&ee()}function $e(){c||(c=document.createElement("div"),c.className="vue-grab-panel",c.innerHTML=ae(),document.body.appendChild(c),document.documentElement.classList.add("vue-grab-page-shrunk"),ie())}function Se(){document.documentElement.classList.remove("vue-grab-page-shrunk"),c&&(c.remove(),c=null)}function Ee(){d||(d=document.createElement("button"),d.className="vue-grab-fab",d.setAttribute("type","button"),d.innerHTML=`
    <svg class="vue-grab-fab-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M4 6h16M4 12h16M4 18h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>
    <span class="vue-grab-fab-count"></span>
  `,d.addEventListener("click",()=>ne(!1)),document.body.appendChild(d),se())}function ke(){d&&(d.remove(),d=null)}function se(){if(!d)return;const e=i.length,s=d.querySelector(".vue-grab-fab-count");s&&(s.textContent=String(e),s.style.display=e>0?"flex":"none");const n=`Show Vue Grab panel (${e} component${e!==1?"s":""} grabbed)`;d.title=n,d.setAttribute("aria-label",n)}function Ce(){d&&(d.classList.remove("vue-grab-fab--pulse"),d.offsetWidth,d.classList.add("vue-grab-fab--pulse"))}function we(e,s){P();const n=i.indexOf(e),t=document.createElement("div");t.className="vue-grab-note",t.innerHTML=`
    <div class="vue-grab-note-header">
      <span class="vue-grab-panel-item-number">${n+1}</span>
      <span class="vue-grab-note-name">${l(e.componentData.componentName)}</span>
      <span class="vue-grab-note-status">Grabbed</span>
    </div>
    <input type="text" class="vue-grab-note-input" placeholder="Add a note for the agent..." />
    <div class="vue-grab-note-footer">
      <span class="vue-grab-note-hint"><kbd>Enter</kbd> save &middot; <kbd>Esc</kbd> skip &middot; <kbd>⌥↑↓</kbd> level</span>
      <button type="button" class="vue-grab-note-remove">Remove</button>
    </div>
  `,document.body.appendChild(t),A=t,U=!0,Te(t,s);const o=t.querySelector(".vue-grab-note-input");o.addEventListener("input",()=>{e.comment=o.value}),o.addEventListener("keydown",a=>{if(a.stopPropagation(),a.altKey&&(a.key==="ArrowUp"||a.key==="ArrowDown")){a.preventDefault(),U&&(B=e,b({type:a.key==="ArrowUp"?"VUE_GRAB_NAVIGATE_PARENT":"VUE_GRAB_NAVIGATE_CHILD"}));return}(a.key==="Enter"||a.key==="Escape")&&(a.preventDefault(),a.key==="Escape"&&(e.comment=""),P())}),t.querySelector(".vue-grab-note-remove")?.addEventListener("click",()=>{i=i.filter(a=>a.id!==e.id),N(),P()}),o.focus({preventScroll:!0})}function Te(e,s){const t=document.documentElement.clientWidth,o=window.innerHeight,a=e.getBoundingClientRect();let r=8,m=t-a.width-8;if(s&&s.isConnected){const p=s.getBoundingClientRect();m=p.left,p.bottom+8+a.height<=o?r=p.bottom+8:p.top-8-a.height>=0?r=p.top-8-a.height:r=o-a.height-8}m=Math.max(8,Math.min(m,t-a.width-8)),r=Math.max(8,Math.min(r,o-a.height-8)),e.style.top=`${r+window.scrollY}px`,e.style.left=`${m+window.scrollX}px`}function P(){A&&(A.remove(),A=null)}function N(){if(se(),!c)return;const e=c.querySelector(".vue-grab-panel-list"),s=c.querySelector(".vue-grab-panel-count"),n=c.querySelector(".vue-grab-panel-actions");e&&(e.innerHTML=oe()),s&&(s.textContent=`${i.length} component${i.length!==1?"s":""}`),n&&(n.style.display=i.length>0?"flex":"none"),V()}function ae(){const e=Object.entries(L).map(([o,a])=>`<button class="vue-grab-panel-editor-btn ${o===$?"active":""}" data-editor="${o}">${a.name}</button>`).join(""),s=L[$],t=s?.buildPromptUrl?`Send to ${s.name}`:`Copy for ${s?.name||"Editor"}`;return`
    <div class="vue-grab-panel-header">
      <div class="vue-grab-panel-header-top">
        <div class="vue-grab-panel-title">
          <span class="vue-grab-panel-logo">Vue Grab</span>
          <span class="vue-grab-panel-count">${i.length} component${i.length!==1?"s":""}</span>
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
      ${oe()}
    </div>
    <div class="vue-grab-panel-actions" style="display: ${i.length>0?"flex":"none"}">
      <button class="vue-grab-panel-send">${t}</button>
      <button class="vue-grab-panel-copy-all">Copy</button>
      <button class="vue-grab-panel-clear">Clear</button>
    </div>
    <div class="vue-grab-panel-empty" style="display: ${i.length===0?"block":"none"}">
      Click any element on the page to grab its Vue component context.
    </div>
  `}function oe(){return i.length===0?"":i.map((e,s)=>{const n=e.componentData;return`
      <div class="vue-grab-panel-item" data-item-id="${e.id}">
        <div class="vue-grab-panel-item-header">
          <div class="vue-grab-panel-item-info">
            <span class="vue-grab-panel-item-number">${s+1}</span>
            <span class="vue-grab-panel-item-name">${l(n.componentName)}</span>
          </div>
          <button class="vue-grab-panel-item-remove" data-item-id="${e.id}" title="Remove">&times;</button>
        </div>
        ${n.filePath?`<div class="vue-grab-panel-item-file">${l(n.filePath)}</div>`:""}
        <div class="vue-grab-panel-item-comment-row">
          <input
            type="text"
            class="vue-grab-panel-item-comment"
            data-item-id="${e.id}"
            placeholder="Add a note for the agent..."
            value="${l(e.comment)}"
          />
        </div>
        <div class="vue-grab-context">
          ${Ae(n)}
        </div>
      </div>
    `}).join("")}function Ae(e){let s="";if(e.element){const t=e.element,a=[`&lt;${l(t.tagName)}&gt;`];if(t.id&&a.push(`#${l(t.id)}`),t.classes?.length&&a.push(t.classes.map(r=>`.${l(r)}`).join("")),s+=`<div class="vue-grab-ctx-element">${a.join("")}</div>`,t.selector||t.pageUrl){if(s+=`<details class="vue-grab-ctx-section">
        <summary class="vue-grab-ctx-label">Locator</summary>`,t.pageUrl&&(s+=`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">url</span><span class="vue-grab-ctx-val vue-grab-ctx-val--string vue-grab-ctx-val--truncate">${l(t.pageUrl)}</span></div>`),t.selector&&(s+=`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">css</span><span class="vue-grab-ctx-val vue-grab-ctx-val--string">${l(t.selector)}</span></div>`),t.xpath&&(s+=`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">xpath</span><span class="vue-grab-ctx-val vue-grab-ctx-val--string">${l(t.xpath)}</span></div>`),t.boundingBox){const r=t.boundingBox;s+=`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">box</span><span class="vue-grab-ctx-val vue-grab-ctx-val--num">${r.x}, ${r.y} (${r.width}&times;${r.height})</span></div>`}t.textContent&&(s+=`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">text</span><span class="vue-grab-ctx-val vue-grab-ctx-val--string vue-grab-ctx-val--truncate">"${l(t.textContent)}"</span></div>`),s+="</details>"}t.computedStyles&&Object.keys(t.computedStyles).length&&(s+=T("Styles",t.computedStyles)),t.renderedHtml&&(s+=`<details class="vue-grab-ctx-section">
        <summary class="vue-grab-ctx-label">HTML</summary>
        <pre class="vue-grab-ctx-code">${l(t.renderedHtml)}</pre>
      </details>`)}s+=T("Props",e.props);const n=e.data||e.setupState;if(s+=T("State",n),e.computed?.length&&(s+=O("Computed",e.computed)),e.methods?.length&&(s+=O("Methods",e.methods)),e.piniaStores?.length){const t=e.piniaStores.filter(a=>a.usedByComponent==="definitely"),o=e.piniaStores.filter(a=>a.usedByComponent!=="definitely");if(t.length)for(const a of t)s+=je(a.id,a.state,a.getters,a.actions);o.length&&(s+=`<details class="vue-grab-ctx-section">
        <summary class="vue-grab-ctx-label">${o.length} other store${o.length!==1?"s":""}</summary>
        <div class="vue-grab-ctx-tags">${o.map(a=>`<span class="vue-grab-ctx-tag">${l(a.id)}</span>`).join("")}</div>
      </details>`)}if(e.vuexStore&&(s+=T("Vuex State",e.vuexStore.state),e.vuexStore.usedState.length&&(s+=O("Used State",e.vuexStore.usedState))),e.tanstackQueries?.length)for(const t of e.tanstackQueries.filter(o=>o.usedByComponent==="definitely")){const o=`Query ${JSON.stringify(t.queryKey)}`,a=t.state.status;s+=`<details class="vue-grab-ctx-section">
        <summary class="vue-grab-ctx-label">${l(o)} <span class="vue-grab-ctx-badge vue-grab-ctx-badge--${a}">${a}</span></summary>
        ${E(t.data,0)}
      </details>`}if(e.routerState){const t=e.routerState;s+=`<details class="vue-grab-ctx-section">
      <summary class="vue-grab-ctx-label">Route</summary>
      <div class="vue-grab-ctx-kv">
        <span class="vue-grab-ctx-key">path</span><span class="vue-grab-ctx-val vue-grab-ctx-val--string">${l(t.fullPath)}</span>
      </div>
      ${t.name?`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">name</span><span class="vue-grab-ctx-val vue-grab-ctx-val--string">${l(String(t.name))}</span></div>`:""}
      ${Object.keys(t.params||{}).length?`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">params</span>${E(t.params,0)}</div>`:""}
      ${Object.keys(t.query||{}).length?`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">query</span>${E(t.query,0)}</div>`:""}
    </details>`}return e.emittedEvents?.length&&(s+=O("Emits",e.emittedEvents)),e.providedValues&&Object.keys(e.providedValues).length&&(s+=T("Provides",e.providedValues)),e.injectedValues&&Object.keys(e.injectedValues).length&&(s+=T("Injects",e.injectedValues)),e.slots&&Object.keys(e.slots).length&&(s+=O("Slots",Object.keys(e.slots))),e.template&&(s+=`<details class="vue-grab-ctx-section">
      <summary class="vue-grab-ctx-label">Template</summary>
      <pre class="vue-grab-ctx-code">${l(e.template)}</pre>
    </details>`),s||'<div class="vue-grab-ctx-empty">No data extracted</div>'}function T(e,s){if(!s||Object.keys(s).length===0)return"";const n=Object.keys(s);let t="";for(const o of n)t+=`<div class="vue-grab-ctx-kv">
      <span class="vue-grab-ctx-key">${l(o)}</span>${E(s[o],0)}
    </div>`;return`<details class="vue-grab-ctx-section" open>
    <summary class="vue-grab-ctx-label">${l(e)} <span class="vue-grab-ctx-count">${n.length}</span></summary>
    ${t}
  </details>`}function O(e,s){return`<details class="vue-grab-ctx-section" open>
    <summary class="vue-grab-ctx-label">${l(e)} <span class="vue-grab-ctx-count">${s.length}</span></summary>
    <div class="vue-grab-ctx-tags">${s.map(n=>`<span class="vue-grab-ctx-tag">${l(n)}</span>`).join("")}</div>
  </details>`}function je(e,s,n,t,o){let a="";const r=Object.keys(s||{});if(r.length)for(const p of r)a+=`<div class="vue-grab-ctx-kv">
        <span class="vue-grab-ctx-key">${l(p)}</span>${E(s[p],0)}
      </div>`;const m=Object.keys(n||{});return m.length&&(a+=`<div class="vue-grab-ctx-sub">Getters: ${m.map(p=>`<span class="vue-grab-ctx-tag">${l(p)}</span>`).join("")}</div>`),t.length&&(a+=`<div class="vue-grab-ctx-sub">Actions: ${t.map(p=>`<span class="vue-grab-ctx-tag">${l(p)}</span>`).join("")}</div>`),`<details class="vue-grab-ctx-section" open>
    <summary class="vue-grab-ctx-label">Store: ${l(e)} <span class="vue-grab-ctx-badge vue-grab-ctx-badge--success">used</span></summary>
    ${a}
  </details>`}const re=4;function E(e,s){if(e==null)return`<span class="vue-grab-ctx-val vue-grab-ctx-val--null">${e===null?"null":"undefined"}</span>`;if(typeof e=="boolean")return`<span class="vue-grab-ctx-val vue-grab-ctx-val--bool">${e}</span>`;if(typeof e=="number")return`<span class="vue-grab-ctx-val vue-grab-ctx-val--num">${e}</span>`;if(typeof e=="string"){if(e.startsWith("[Function")||e.startsWith("[Circular")||e.startsWith("[Deep")||e.startsWith("[HTML"))return`<span class="vue-grab-ctx-val vue-grab-ctx-val--ref">${l(e)}</span>`;const n=e.length>80?e.slice(0,77)+"...":e;return`<span class="vue-grab-ctx-val vue-grab-ctx-val--string">"${l(n)}"</span>`}if(Array.isArray(e)){if(e.length===0)return'<span class="vue-grab-ctx-val vue-grab-ctx-val--ref">[]</span>';if(s>=re)return`<span class="vue-grab-ctx-val vue-grab-ctx-val--ref">Array(${e.length})</span>`;let n="";for(let t=0;t<e.length;t++)n+=`<div class="vue-grab-ctx-kv">
        <span class="vue-grab-ctx-key vue-grab-ctx-key--index">${t}</span>${E(e[t],s+1)}
      </div>`;return`<details class="vue-grab-ctx-inline">
      <summary class="vue-grab-ctx-expand">Array(${e.length})</summary>
      <div class="vue-grab-ctx-nested">${n}</div>
    </details>`}if(typeof e=="object"){const n=Object.keys(e);if(n.length===0)return'<span class="vue-grab-ctx-val vue-grab-ctx-val--ref">{}</span>';if(s>=re)return`<span class="vue-grab-ctx-val vue-grab-ctx-val--ref">{${n.slice(0,3).join(", ")}${n.length>3?", ...":""}}</span>`;const t=n.slice(0,3).join(", ")+(n.length>3?", ...":"");let o="";for(const a of n)o+=`<div class="vue-grab-ctx-kv">
        <span class="vue-grab-ctx-key">${l(a)}</span>${E(e[a],s+1)}
      </div>`;return`<details class="vue-grab-ctx-inline">
      <summary class="vue-grab-ctx-expand">{${l(t)}}</summary>
      <div class="vue-grab-ctx-nested">${o}</div>
    </details>`}return`<span class="vue-grab-ctx-val">${l(String(e))}</span>`}function Ne(){if(i.length===0)return;const e=le(),s=L[$];if(s?.buildPromptUrl){G(e);const n=Oe(),t=s.buildPromptUrl(n);if(t.length<=32e3)try{window.open(t,"_blank")}catch{}return}if(G(e),s?.scheme){const n=new Set(i.map(t=>t.componentData.filePath).filter(Boolean));for(const t of n)try{window.open(s.buildUrl(t),"_blank")}catch{}}}function Oe(){const e=[];e.push(`Here is Vue component context from ${i.length} grabbed component(s):
`);for(const n of i){const t=n.componentData;e.push(`Component: ${t.componentName}`),t.filePath&&e.push(`File: ${t.filePath}`),n.comment&&e.push(`Note: ${n.comment}`),t.props&&Object.keys(t.props).length&&e.push(`Props: ${JSON.stringify(t.props)}`),(t.data||t.setupState)&&e.push(`State: ${JSON.stringify(t.data||t.setupState)}`),t.computed?.length&&e.push(`Computed: ${t.computed.join(", ")}`),t.methods?.length&&e.push(`Methods: ${t.methods.join(", ")}`),t.element&&(t.element.selector&&e.push(`CSS Selector: ${t.element.selector}`),t.element.pageUrl&&e.push(`Page: ${t.element.pageUrl}`)),t.routerState&&e.push(`Route: ${t.routerState.fullPath}`),e.push("")}let s=e.join(`
`);return s.length>7e3&&(s=s.slice(0,6997)+"..."),s}function ie(){if(!c)return;c.querySelector(".vue-grab-panel-close")?.addEventListener("click",()=>{R(),g=!1}),c.querySelector(".vue-grab-panel-collapse")?.addEventListener("click",()=>ne(!0)),c.querySelector(".vue-grab-panel-send")?.addEventListener("click",Ne),c.querySelector(".vue-grab-panel-copy-all")?.addEventListener("click",Le),c.querySelector(".vue-grab-panel-clear")?.addEventListener("click",()=>{i=[],N();const a=c?.querySelector(".vue-grab-panel-empty");a&&(a.style.display="block")}),c.querySelectorAll(".vue-grab-panel-editor-btn").forEach(a=>{a.addEventListener("click",r=>{const m=r.currentTarget.dataset.editor;if(m){$=m,chrome.storage?.local&&chrome.storage.local.set({selectedEditor:m});const p=c?.querySelector(".vue-grab-panel-list")?.innerHTML;if(c){c.innerHTML=ae();const pe=c.querySelector(".vue-grab-panel-list");pe&&p&&(pe.innerHTML=p),ie(),V()}}})}),V()}function V(){if(!c)return;c.querySelectorAll(".vue-grab-panel-item-remove").forEach(s=>{s.addEventListener("click",n=>{const t=n.currentTarget.dataset.itemId;if(i=i.filter(o=>o.id!==t),N(),i.length===0){const o=c?.querySelector(".vue-grab-panel-empty");o&&(o.style.display="block")}})}),c.querySelectorAll(".vue-grab-panel-item-comment").forEach(s=>{s.addEventListener("input",n=>{const t=n.target,o=t.dataset.itemId,a=i.find(r=>r.id===o);a&&(a.comment=t.value)}),s.addEventListener("keydown",n=>{n.stopPropagation()})});const e=c?.querySelector(".vue-grab-panel-empty");e&&(e.style.display=i.length===0?"block":"none")}function Le(){if(i.length===0)return;const e=le();G(e)}function le(){if(i.length===1){const s=i[0];let n="";return s.comment&&(n+=`> **Note:** ${s.comment}

`),n+=_e(s.componentData),n}let e=`# Vue Component Context (${i.length} components)

`;return i.forEach((s,n)=>{e+=`---

`,e+=`## ${n+1}. ${s.componentData.componentName}`,s.componentData.filePath&&(e+=` (${s.componentData.filePath})`),e+=`

`,s.comment&&(e+=`> **Note:** ${s.comment}

`),e+=ue(s.componentData),e+=`
`}),e}function G(e){navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e).catch(()=>ce(e)):ce(e)}function ce(e){const s=document.createElement("textarea");s.value=e,s.style.position="fixed",s.style.opacity="0",document.body.appendChild(s),s.select(),document.execCommand("copy"),document.body.removeChild(s)}function _e(e){let s=`# Vue Component Context

`;return s+=ue(e),s}function ue(e){let s="";if(e.element){const t=e.element;s=`### Element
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

`;const t=e.piniaStores.filter(r=>r.usedByComponent==="definitely"),o=e.piniaStores.filter(r=>r.usedByComponent==="potentially"),a=e.piniaStores.filter(r=>r.usedByComponent==="unknown");t.length>0&&(n+=`#### Definitely Used by Component

`,t.forEach(r=>{n+=`**Store: ${r.id}**

`,n+=`**State:**
\`\`\`json
${JSON.stringify(r.state,null,2)}
\`\`\`

`,Object.keys(r.getters).length>0&&(n+=`**Getters:**
\`\`\`json
${JSON.stringify(r.getters,null,2)}
\`\`\`

`),r.actions.length>0&&(n+=`**Actions:** ${r.actions.join(", ")}

`)})),o.length>0&&(n+=`#### Potentially Related Stores

`,o.forEach(r=>{n+=`- **${r.id}**: ${r.actions.length} actions, ${Object.keys(r.getters).length} getters
`}),n+=`
`),a.length>0&&(n+=`#### Other Available Stores
${a.map(r=>r.id).join(", ")}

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

`;const t=e.tanstackQueries.filter(r=>r.usedByComponent==="definitely"),o=e.tanstackQueries.filter(r=>r.usedByComponent==="potentially"),a=e.tanstackQueries.filter(r=>r.usedByComponent==="unknown");t.length>0&&(n+=`#### Definitely Used by Component

`,t.forEach(r=>{n+=`**Query: ${JSON.stringify(r.queryKey)}**

`,n+=`- **Status:** ${r.state.status}
`,n+=`- **Fetch Status:** ${r.state.fetchStatus}
`,n+=`- **Last Updated:** ${r.lastUpdated||"Never"}
`,n+=`- **Data Updates:** ${r.state.dataUpdateCount}
`,r.error&&(n+=`- **Error:** ${r.error}
`),n+=`
**Data:**
\`\`\`json
${JSON.stringify(r.data,null,2)}
\`\`\`

`})),o.length>0&&(n+=`#### Potentially Related Queries

`,o.forEach(r=>{n+=`- **${JSON.stringify(r.queryKey)}**: ${r.state.status}
`}),n+=`
`),a.length>0&&(n+=`#### Other Active Queries
${a.map(r=>JSON.stringify(r.queryKey)).join(", ")}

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
`),n}function l(e){const s=document.createElement("div");return s.textContent=e,s.innerHTML}function Ue(){y=document.createElement("div"),y.className="vue-grab-active-indicator",y.innerHTML=`
    <div class="vue-grab-indicator-title">Vue Grab Active</div>
    <div class="vue-grab-indicator-shortcuts">
      <span class="shortcut"><kbd>Click</kbd>/<kbd>Enter</kbd> Add to list</span>
      <span class="shortcut"><kbd>Tab</kbd> Next component</span>
      <span class="shortcut"><kbd>⌥↑↓</kbd> Navigate tree</span>
      <span class="shortcut"><kbd>Esc</kbd> Done</span>
    </div>
  `,document.body.appendChild(y)}function Pe(){y&&(y.remove(),y=null)}function de(){if(!f||f.length===0){D();return}h||(h=document.createElement("div"),h.className="vue-grab-breadcrumb",document.body.appendChild(h));const e=f.map((s,n)=>{const t=n===x,o=["vue-grab-breadcrumb-item"];return t&&o.push("active"),n<x&&o.push("parent"),`<span class="${o.join(" ")}">${s}</span>`});h.innerHTML=`
    <div class="vue-grab-breadcrumb-path">${e.join(" > ")}</div>
    <div class="vue-grab-breadcrumb-hint">Alt+Up/Down to navigate</div>
  `}function D(){h&&(h.remove(),h=null)}function Be(e,s){M(),!(!e||!s)&&(v=document.createElement("div"),v.className="vue-grab-floating-label",v.textContent=s,document.body.appendChild(v),Ie(e))}function Ie(e){if(!v||!e)return;const s=e.getBoundingClientRect(),n=v.getBoundingClientRect();let t=s.top+window.scrollY-n.height-4,o=s.left+window.scrollX;t<window.scrollY+4&&(t=s.bottom+window.scrollY+4),o+n.width>window.innerWidth-4&&(o=window.innerWidth-n.width-4),o<4&&(o=4),v.style.top=`${t}px`,v.style.left=`${o}px`}function M(){v&&(v.remove(),v=null)}})();
//# sourceMappingURL=content.js.map
