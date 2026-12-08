(function(){"use strict";const A={cursor:{name:"Cursor",scheme:"cursor",buildUrl:e=>`cursor://file/${e||""}`,buildPromptUrl:e=>`cursor://anysphere.cursor-deeplink/prompt?text=${encodeURIComponent(e)}`},windsurf:{name:"Windsurf",scheme:"windsurf",buildUrl:e=>`windsurf://file/${e||""}`}},R={EXTRACTION_TIMEOUT:3e3,DEFAULT_EDITOR:"cursor"},k=pe();let g=!1,u=null,h=null,b=null,y=-1,f=null,v=null,x=R.DEFAULT_EDITOR,r=[],c=null,N=!1,d=null,L=null,D=null;const G=".vue-grab-panel, .vue-grab-fab, .vue-grab-note";let C=null;const ue=100;let j=[],$=-1,w=null;chrome.storage&&chrome.storage.local&&chrome.storage.local.get(["selectedEditor","panelCollapsed"],e=>{e.selectedEditor&&(x=e.selectedEditor),typeof e.panelCollapsed=="boolean"&&(N=e.panelCollapsed)});function H(){const e=document.createElement("script");e.src=chrome.runtime.getURL("src/injected/index.js"),e.onload=function(){this.remove()},(document.head||document.documentElement).appendChild(e)}document.head||document.documentElement?H():document.addEventListener("DOMContentLoaded",H),k?k.element.addEventListener(k.config.responseEvent,de):console.error("Vue Grab: Bridge initialization failed. Extraction will not work.");function de(e){const n=e.detail;if(n)if(n.type==="VUE_GRAB_COMPONENT_DATA"){window._vueGrabExtractionTimeout&&(clearTimeout(window._vueGrabExtractionTimeout),window._vueGrabExtractionTimeout=void 0);const t=n.data;if(t){const a={id:q(),componentData:t,comment:"",timestamp:Date.now()};r.push(a),P(),N&&(Se(),Ee(a,D)),w==="editor"&&ge(t),w=null}else w=null}else if(n.type==="VUE_GRAB_COMPONENT_INFO"){if(n.info&&u){const t=n.info.name||"Anonymous";u.classList.add("vue-grab-highlight"),_e(u,t),b=n.info.hierarchy||[],y=n.info.currentIndex??-1,le()}}else n.type==="VUE_GRAB_NAVIGATION_RESULT"?n.info?(b=n.info.hierarchy||[],y=n.info.currentIndex??-1,u&&u.setAttribute("data-vue-component",n.info.name||"Anonymous"),le()):n.error:n.type==="VUE_GRAB_COMPONENTS_LIST"&&fe(n.elementIds)}function pe(){const e=document.documentElement||document.body;if(!e)return null;const s=q(),n={bridgeId:`vue-grab-bridge-${s}`,requestEvent:`vue-grab-request-${s}`,responseEvent:`vue-grab-response-${s}`},t=document.createElement("div");return t.id=n.bridgeId,t.style.display="none",t.setAttribute("data-vue-grab-bridge","true"),t.setAttribute("data-request-event",n.requestEvent),t.setAttribute("data-response-event",n.responseEvent),e.appendChild(t),{element:t,config:n}}function q(){if(window.crypto&&window.crypto.getRandomValues){const e=new Uint32Array(2);return window.crypto.getRandomValues(e),Array.from(e,s=>s.toString(16)).join("")}return Math.random().toString(36).substring(2,11)}function S(e){if(!k){console.warn("Vue Grab: Cannot communicate with injected script.");return}const s=new CustomEvent(k.config.requestEvent,{detail:e,bubbles:!1,composed:!1});k.element.dispatchEvent(s)}function ge(e){const s=e?.filePath,n=A[x];if(n&&n.scheme&&s){const t=n.buildUrl(s);try{window.open(t,"_blank")}catch(a){console.error("Vue Grab: Could not open editor:",a)}}}chrome.runtime.onMessage.addListener((e,s,n)=>{if(e.action==="toggle")g=!g,g?ve():U(),n({isActive:g});else if(e.action==="getState")n({isActive:g,hasData:r.length>0});else if(e.action==="getLastData"){const t=r[r.length-1];n({data:t?.componentData||null})}else e.action==="setEditor"&&(x=e.editor,n({success:!0}));return!0});function ve(){document.addEventListener("mouseover",F),document.addEventListener("mouseout",J),document.addEventListener("click",K,!0),document.addEventListener("keydown",W),Ne(),Y()}function U(){document.removeEventListener("mouseover",F),document.removeEventListener("mouseout",J),document.removeEventListener("click",K,!0),document.removeEventListener("keydown",W),C!==null&&(clearTimeout(C),C=null),u&&(u.classList.remove("vue-grab-highlight"),u.removeAttribute("data-vue-grab-id")),b=null,y=-1,Le(),M(),V(),z()}function F(e){if(!g)return;const s=e.target;if(s.closest(G)||C!==null)return;u=s,$=-1;const n="vue-grab-"+Math.random().toString(36).substring(2,11);u.setAttribute("data-vue-grab-id",n),S({type:"VUE_GRAB_GET_INFO",elementId:n}),C=window.setTimeout(()=>{C=null},ue)}function J(e){g&&(u&&(u.classList.remove("vue-grab-highlight"),u.removeAttribute("data-vue-grab-id"),u=null),V(),b=null,y=-1,M())}function K(e){if(!g)return;const s=e.target;s.closest(G)||(e.preventDefault(),e.stopPropagation(),Q(e.metaKey||e.ctrlKey,s))}function Q(e,s){if(w=e?"editor":"grab",!u&&s&&(u=s),!u)return;if(D=u,!u.getAttribute("data-vue-grab-id")){const t="vue-grab-"+Math.random().toString(36).substring(2,11);u.setAttribute("data-vue-grab-id",t)}const n=window.setTimeout(()=>{w=null},R.EXTRACTION_TIMEOUT);window._vueGrabExtractionTimeout=n,me()}function W(e){if(g){if(e.key==="Escape"){U(),g=!1;return}if(e.key==="Enter"){e.preventDefault(),e.stopPropagation(),Q(e.metaKey||e.ctrlKey,null);return}if(e.key==="Tab"){e.preventDefault(),e.stopPropagation(),be(e.shiftKey?-1:1);return}if(e.altKey&&e.key==="ArrowUp"){e.preventDefault(),e.stopPropagation(),S({type:"VUE_GRAB_NAVIGATE_PARENT"});return}if(e.altKey&&e.key==="ArrowDown"){e.preventDefault(),e.stopPropagation(),S({type:"VUE_GRAB_NAVIGATE_CHILD"});return}}}function me(){if(y>=0&&b&&b.length>0){S({type:"VUE_GRAB_EXTRACT_CURRENT"});return}if(u){let e=u.getAttribute("data-vue-grab-id");e||(e="vue-grab-"+Math.random().toString(36).substring(2,11),u.setAttribute("data-vue-grab-id",e)),S({type:"VUE_GRAB_EXTRACT",elementId:e});return}window._vueGrabExtractionTimeout&&(clearTimeout(window._vueGrabExtractionTimeout),window._vueGrabExtractionTimeout=void 0),w=null}let X=1;function be(e){X=e,S({type:"VUE_GRAB_COLLECT_COMPONENTS"})}function fe(e){if(j=e.map(t=>document.querySelector(`[data-vue-grab-id="${t}"]`)).filter(Boolean),j.length===0)return;$+=X,$>=j.length&&($=0),$<0&&($=j.length-1);const s=j[$];u&&u.classList.remove("vue-grab-highlight"),u=s,s.classList.add("vue-grab-highlight");const n=s.getAttribute("data-vue-grab-id");S({type:"VUE_GRAB_GET_INFO",elementId:n}),s.scrollIntoView({block:"nearest",behavior:"smooth"})}function Y(){N?xe():he()}function z(){ye(),$e(),_()}function Z(e){N=e,chrome.storage?.local&&chrome.storage.local.set({panelCollapsed:e}),z(),g&&Y()}function he(){c||(c=document.createElement("div"),c.className="vue-grab-panel",c.innerHTML=te(),document.body.appendChild(c),document.documentElement.classList.add("vue-grab-page-shrunk"),ae())}function ye(){document.documentElement.classList.remove("vue-grab-page-shrunk"),c&&(c.remove(),c=null)}function xe(){d||(d=document.createElement("button"),d.className="vue-grab-fab",d.setAttribute("type","button"),d.innerHTML=`
    <svg class="vue-grab-fab-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M4 6h16M4 12h16M4 18h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>
    <span class="vue-grab-fab-count"></span>
  `,d.addEventListener("click",()=>Z(!1)),document.body.appendChild(d),ee())}function $e(){d&&(d.remove(),d=null)}function ee(){if(!d)return;const e=r.length,s=d.querySelector(".vue-grab-fab-count");s&&(s.textContent=String(e),s.style.display=e>0?"flex":"none");const n=`Show Vue Grab panel (${e} component${e!==1?"s":""} grabbed)`;d.title=n,d.setAttribute("aria-label",n)}function Se(){d&&(d.classList.remove("vue-grab-fab--pulse"),d.offsetWidth,d.classList.add("vue-grab-fab--pulse"))}function Ee(e,s){_();const n=r.indexOf(e),t=document.createElement("div");t.className="vue-grab-note",t.innerHTML=`
    <div class="vue-grab-note-header">
      <span class="vue-grab-panel-item-number">${n+1}</span>
      <span class="vue-grab-note-name">${l(e.componentData.componentName)}</span>
      <span class="vue-grab-note-status">Grabbed</span>
    </div>
    <input type="text" class="vue-grab-note-input" placeholder="Add a note for the agent..." />
    <div class="vue-grab-note-footer">
      <span class="vue-grab-note-hint"><kbd>Enter</kbd> save &middot; <kbd>Esc</kbd> skip</span>
      <button type="button" class="vue-grab-note-remove">Remove</button>
    </div>
  `,document.body.appendChild(t),L=t,ke(t,s);const a=t.querySelector(".vue-grab-note-input");a.addEventListener("input",()=>{e.comment=a.value}),a.addEventListener("keydown",i=>{i.stopPropagation(),(i.key==="Enter"||i.key==="Escape")&&(i.preventDefault(),i.key==="Escape"&&(e.comment=""),_())}),t.querySelector(".vue-grab-note-remove")?.addEventListener("click",()=>{r=r.filter(i=>i.id!==e.id),P(),_()}),a.focus({preventScroll:!0})}function ke(e,s){const t=document.documentElement.clientWidth,a=window.innerHeight,i=e.getBoundingClientRect();let o=8,m=t-i.width-8;if(s&&s.isConnected){const p=s.getBoundingClientRect();m=p.left,p.bottom+8+i.height<=a?o=p.bottom+8:p.top-8-i.height>=0?o=p.top-8-i.height:o=a-i.height-8}m=Math.max(8,Math.min(m,t-i.width-8)),o=Math.max(8,Math.min(o,a-i.height-8)),e.style.top=`${o+window.scrollY}px`,e.style.left=`${m+window.scrollX}px`}function _(){L&&(L.remove(),L=null)}function P(){if(ee(),!c)return;const e=c.querySelector(".vue-grab-panel-list"),s=c.querySelector(".vue-grab-panel-count"),n=c.querySelector(".vue-grab-panel-actions");e&&(e.innerHTML=ne()),s&&(s.textContent=`${r.length} component${r.length!==1?"s":""}`),n&&(n.style.display=r.length>0?"flex":"none"),B()}function te(){const e=Object.entries(A).map(([a,i])=>`<button class="vue-grab-panel-editor-btn ${a===x?"active":""}" data-editor="${a}">${i.name}</button>`).join(""),s=A[x],t=s?.buildPromptUrl?`Send to ${s.name}`:`Copy for ${s?.name||"Editor"}`;return`
    <div class="vue-grab-panel-header">
      <div class="vue-grab-panel-header-top">
        <div class="vue-grab-panel-title">
          <span class="vue-grab-panel-logo">Vue Grab</span>
          <span class="vue-grab-panel-count">${r.length} component${r.length!==1?"s":""}</span>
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
      ${ne()}
    </div>
    <div class="vue-grab-panel-actions" style="display: ${r.length>0?"flex":"none"}">
      <button class="vue-grab-panel-send">${t}</button>
      <button class="vue-grab-panel-copy-all">Copy</button>
      <button class="vue-grab-panel-clear">Clear</button>
    </div>
    <div class="vue-grab-panel-empty" style="display: ${r.length===0?"block":"none"}">
      Click any element on the page to grab its Vue component context.
    </div>
  `}function ne(){return r.length===0?"":r.map((e,s)=>{const n=e.componentData;return`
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
          ${Ce(n)}
        </div>
      </div>
    `}).join("")}function Ce(e){let s="";if(e.element){const t=e.element,i=[`&lt;${l(t.tagName)}&gt;`];if(t.id&&i.push(`#${l(t.id)}`),t.classes?.length&&i.push(t.classes.map(o=>`.${l(o)}`).join("")),s+=`<div class="vue-grab-ctx-element">${i.join("")}</div>`,t.selector||t.pageUrl){if(s+=`<details class="vue-grab-ctx-section">
        <summary class="vue-grab-ctx-label">Locator</summary>`,t.pageUrl&&(s+=`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">url</span><span class="vue-grab-ctx-val vue-grab-ctx-val--string vue-grab-ctx-val--truncate">${l(t.pageUrl)}</span></div>`),t.selector&&(s+=`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">css</span><span class="vue-grab-ctx-val vue-grab-ctx-val--string">${l(t.selector)}</span></div>`),t.xpath&&(s+=`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">xpath</span><span class="vue-grab-ctx-val vue-grab-ctx-val--string">${l(t.xpath)}</span></div>`),t.boundingBox){const o=t.boundingBox;s+=`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">box</span><span class="vue-grab-ctx-val vue-grab-ctx-val--num">${o.x}, ${o.y} (${o.width}&times;${o.height})</span></div>`}t.textContent&&(s+=`<div class="vue-grab-ctx-kv"><span class="vue-grab-ctx-key">text</span><span class="vue-grab-ctx-val vue-grab-ctx-val--string vue-grab-ctx-val--truncate">"${l(t.textContent)}"</span></div>`),s+="</details>"}t.computedStyles&&Object.keys(t.computedStyles).length&&(s+=T("Styles",t.computedStyles)),t.renderedHtml&&(s+=`<details class="vue-grab-ctx-section">
        <summary class="vue-grab-ctx-label">HTML</summary>
        <pre class="vue-grab-ctx-code">${l(t.renderedHtml)}</pre>
      </details>`)}s+=T("Props",e.props);const n=e.data||e.setupState;if(s+=T("State",n),e.computed?.length&&(s+=O("Computed",e.computed)),e.methods?.length&&(s+=O("Methods",e.methods)),e.piniaStores?.length){const t=e.piniaStores.filter(i=>i.usedByComponent==="definitely"),a=e.piniaStores.filter(i=>i.usedByComponent!=="definitely");if(t.length)for(const i of t)s+=we(i.id,i.state,i.getters,i.actions);a.length&&(s+=`<details class="vue-grab-ctx-section">
        <summary class="vue-grab-ctx-label">${a.length} other store${a.length!==1?"s":""}</summary>
        <div class="vue-grab-ctx-tags">${a.map(i=>`<span class="vue-grab-ctx-tag">${l(i.id)}</span>`).join("")}</div>
      </details>`)}if(e.vuexStore&&(s+=T("Vuex State",e.vuexStore.state),e.vuexStore.usedState.length&&(s+=O("Used State",e.vuexStore.usedState))),e.tanstackQueries?.length)for(const t of e.tanstackQueries.filter(a=>a.usedByComponent==="definitely")){const a=`Query ${JSON.stringify(t.queryKey)}`,i=t.state.status;s+=`<details class="vue-grab-ctx-section">
        <summary class="vue-grab-ctx-label">${l(a)} <span class="vue-grab-ctx-badge vue-grab-ctx-badge--${i}">${i}</span></summary>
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
    </details>`),s||'<div class="vue-grab-ctx-empty">No data extracted</div>'}function T(e,s){if(!s||Object.keys(s).length===0)return"";const n=Object.keys(s);let t="";for(const a of n)t+=`<div class="vue-grab-ctx-kv">
      <span class="vue-grab-ctx-key">${l(a)}</span>${E(s[a],0)}
    </div>`;return`<details class="vue-grab-ctx-section" open>
    <summary class="vue-grab-ctx-label">${l(e)} <span class="vue-grab-ctx-count">${n.length}</span></summary>
    ${t}
  </details>`}function O(e,s){return`<details class="vue-grab-ctx-section" open>
    <summary class="vue-grab-ctx-label">${l(e)} <span class="vue-grab-ctx-count">${s.length}</span></summary>
    <div class="vue-grab-ctx-tags">${s.map(n=>`<span class="vue-grab-ctx-tag">${l(n)}</span>`).join("")}</div>
  </details>`}function we(e,s,n,t,a){let i="";const o=Object.keys(s||{});if(o.length)for(const p of o)i+=`<div class="vue-grab-ctx-kv">
        <span class="vue-grab-ctx-key">${l(p)}</span>${E(s[p],0)}
      </div>`;const m=Object.keys(n||{});return m.length&&(i+=`<div class="vue-grab-ctx-sub">Getters: ${m.map(p=>`<span class="vue-grab-ctx-tag">${l(p)}</span>`).join("")}</div>`),t.length&&(i+=`<div class="vue-grab-ctx-sub">Actions: ${t.map(p=>`<span class="vue-grab-ctx-tag">${l(p)}</span>`).join("")}</div>`),`<details class="vue-grab-ctx-section" open>
    <summary class="vue-grab-ctx-label">Store: ${l(e)} <span class="vue-grab-ctx-badge vue-grab-ctx-badge--success">used</span></summary>
    ${i}
  </details>`}const se=4;function E(e,s){if(e==null)return`<span class="vue-grab-ctx-val vue-grab-ctx-val--null">${e===null?"null":"undefined"}</span>`;if(typeof e=="boolean")return`<span class="vue-grab-ctx-val vue-grab-ctx-val--bool">${e}</span>`;if(typeof e=="number")return`<span class="vue-grab-ctx-val vue-grab-ctx-val--num">${e}</span>`;if(typeof e=="string"){if(e.startsWith("[Function")||e.startsWith("[Circular")||e.startsWith("[Deep")||e.startsWith("[HTML"))return`<span class="vue-grab-ctx-val vue-grab-ctx-val--ref">${l(e)}</span>`;const n=e.length>80?e.slice(0,77)+"...":e;return`<span class="vue-grab-ctx-val vue-grab-ctx-val--string">"${l(n)}"</span>`}if(Array.isArray(e)){if(e.length===0)return'<span class="vue-grab-ctx-val vue-grab-ctx-val--ref">[]</span>';if(s>=se)return`<span class="vue-grab-ctx-val vue-grab-ctx-val--ref">Array(${e.length})</span>`;let n="";for(let t=0;t<e.length;t++)n+=`<div class="vue-grab-ctx-kv">
        <span class="vue-grab-ctx-key vue-grab-ctx-key--index">${t}</span>${E(e[t],s+1)}
      </div>`;return`<details class="vue-grab-ctx-inline">
      <summary class="vue-grab-ctx-expand">Array(${e.length})</summary>
      <div class="vue-grab-ctx-nested">${n}</div>
    </details>`}if(typeof e=="object"){const n=Object.keys(e);if(n.length===0)return'<span class="vue-grab-ctx-val vue-grab-ctx-val--ref">{}</span>';if(s>=se)return`<span class="vue-grab-ctx-val vue-grab-ctx-val--ref">{${n.slice(0,3).join(", ")}${n.length>3?", ...":""}}</span>`;const t=n.slice(0,3).join(", ")+(n.length>3?", ...":"");let a="";for(const i of n)a+=`<div class="vue-grab-ctx-kv">
        <span class="vue-grab-ctx-key">${l(i)}</span>${E(e[i],s+1)}
      </div>`;return`<details class="vue-grab-ctx-inline">
      <summary class="vue-grab-ctx-expand">{${l(t)}}</summary>
      <div class="vue-grab-ctx-nested">${a}</div>
    </details>`}return`<span class="vue-grab-ctx-val">${l(String(e))}</span>`}function Te(){if(r.length===0)return;const e=oe(),s=A[x];if(s?.buildPromptUrl){I(e);const n=je(),t=s.buildPromptUrl(n);if(t.length<=32e3)try{window.open(t,"_blank")}catch{}return}if(I(e),s?.scheme){const n=new Set(r.map(t=>t.componentData.filePath).filter(Boolean));for(const t of n)try{window.open(s.buildUrl(t),"_blank")}catch{}}}function je(){const e=[];e.push(`Here is Vue component context from ${r.length} grabbed component(s):
`);for(const n of r){const t=n.componentData;e.push(`Component: ${t.componentName}`),t.filePath&&e.push(`File: ${t.filePath}`),n.comment&&e.push(`Note: ${n.comment}`),t.props&&Object.keys(t.props).length&&e.push(`Props: ${JSON.stringify(t.props)}`),(t.data||t.setupState)&&e.push(`State: ${JSON.stringify(t.data||t.setupState)}`),t.computed?.length&&e.push(`Computed: ${t.computed.join(", ")}`),t.methods?.length&&e.push(`Methods: ${t.methods.join(", ")}`),t.element&&(t.element.selector&&e.push(`CSS Selector: ${t.element.selector}`),t.element.pageUrl&&e.push(`Page: ${t.element.pageUrl}`)),t.routerState&&e.push(`Route: ${t.routerState.fullPath}`),e.push("")}let s=e.join(`
`);return s.length>7e3&&(s=s.slice(0,6997)+"..."),s}function ae(){if(!c)return;c.querySelector(".vue-grab-panel-close")?.addEventListener("click",()=>{U(),g=!1}),c.querySelector(".vue-grab-panel-collapse")?.addEventListener("click",()=>Z(!0)),c.querySelector(".vue-grab-panel-send")?.addEventListener("click",Te),c.querySelector(".vue-grab-panel-copy-all")?.addEventListener("click",Oe),c.querySelector(".vue-grab-panel-clear")?.addEventListener("click",()=>{r=[],P();const i=c?.querySelector(".vue-grab-panel-empty");i&&(i.style.display="block")}),c.querySelectorAll(".vue-grab-panel-editor-btn").forEach(i=>{i.addEventListener("click",o=>{const m=o.currentTarget.dataset.editor;if(m){x=m,chrome.storage?.local&&chrome.storage.local.set({selectedEditor:m});const p=c?.querySelector(".vue-grab-panel-list")?.innerHTML;if(c){c.innerHTML=te();const ce=c.querySelector(".vue-grab-panel-list");ce&&p&&(ce.innerHTML=p),ae(),B()}}})}),B()}function B(){if(!c)return;c.querySelectorAll(".vue-grab-panel-item-remove").forEach(s=>{s.addEventListener("click",n=>{const t=n.currentTarget.dataset.itemId;if(r=r.filter(a=>a.id!==t),P(),r.length===0){const a=c?.querySelector(".vue-grab-panel-empty");a&&(a.style.display="block")}})}),c.querySelectorAll(".vue-grab-panel-item-comment").forEach(s=>{s.addEventListener("input",n=>{const t=n.target,a=t.dataset.itemId,i=r.find(o=>o.id===a);i&&(i.comment=t.value)}),s.addEventListener("keydown",n=>{n.stopPropagation()})});const e=c?.querySelector(".vue-grab-panel-empty");e&&(e.style.display=r.length===0?"block":"none")}function Oe(){if(r.length===0)return;const e=oe();I(e)}function oe(){if(r.length===1){const s=r[0];let n="";return s.comment&&(n+=`> **Note:** ${s.comment}

`),n+=Ae(s.componentData),n}let e=`# Vue Component Context (${r.length} components)

`;return r.forEach((s,n)=>{e+=`---

`,e+=`## ${n+1}. ${s.componentData.componentName}`,s.componentData.filePath&&(e+=` (${s.componentData.filePath})`),e+=`

`,s.comment&&(e+=`> **Note:** ${s.comment}

`),e+=re(s.componentData),e+=`
`}),e}function I(e){navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e).catch(()=>ie(e)):ie(e)}function ie(e){const s=document.createElement("textarea");s.value=e,s.style.position="fixed",s.style.opacity="0",document.body.appendChild(s),s.select(),document.execCommand("copy"),document.body.removeChild(s)}function Ae(e){let s=`# Vue Component Context

`;return s+=re(e),s}function re(e){let s="";if(e.element){const t=e.element;s=`### Element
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

`;const t=e.piniaStores.filter(o=>o.usedByComponent==="definitely"),a=e.piniaStores.filter(o=>o.usedByComponent==="potentially"),i=e.piniaStores.filter(o=>o.usedByComponent==="unknown");t.length>0&&(n+=`#### Definitely Used by Component

`,t.forEach(o=>{n+=`**Store: ${o.id}**

`,n+=`**State:**
\`\`\`json
${JSON.stringify(o.state,null,2)}
\`\`\`

`,Object.keys(o.getters).length>0&&(n+=`**Getters:**
\`\`\`json
${JSON.stringify(o.getters,null,2)}
\`\`\`

`),o.actions.length>0&&(n+=`**Actions:** ${o.actions.join(", ")}

`)})),a.length>0&&(n+=`#### Potentially Related Stores

`,a.forEach(o=>{n+=`- **${o.id}**: ${o.actions.length} actions, ${Object.keys(o.getters).length} getters
`}),n+=`
`),i.length>0&&(n+=`#### Other Available Stores
${i.map(o=>o.id).join(", ")}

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

`;const t=e.tanstackQueries.filter(o=>o.usedByComponent==="definitely"),a=e.tanstackQueries.filter(o=>o.usedByComponent==="potentially"),i=e.tanstackQueries.filter(o=>o.usedByComponent==="unknown");t.length>0&&(n+=`#### Definitely Used by Component

`,t.forEach(o=>{n+=`**Query: ${JSON.stringify(o.queryKey)}**

`,n+=`- **Status:** ${o.state.status}
`,n+=`- **Fetch Status:** ${o.state.fetchStatus}
`,n+=`- **Last Updated:** ${o.lastUpdated||"Never"}
`,n+=`- **Data Updates:** ${o.state.dataUpdateCount}
`,o.error&&(n+=`- **Error:** ${o.error}
`),n+=`
**Data:**
\`\`\`json
${JSON.stringify(o.data,null,2)}
\`\`\`

`})),a.length>0&&(n+=`#### Potentially Related Queries

`,a.forEach(o=>{n+=`- **${JSON.stringify(o.queryKey)}**: ${o.state.status}
`}),n+=`
`),i.length>0&&(n+=`#### Other Active Queries
${i.map(o=>JSON.stringify(o.queryKey)).join(", ")}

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

`;for(const[t,a]of Object.entries(e.slots))n+=`#### ${t==="default"?"Default Slot":`Slot: ${t}`}
`,typeof a=="string"?n+=`${a}

`:n+=`\`\`\`json
${JSON.stringify(a,null,2)}
\`\`\`

`}return e.template&&(n+=`
### Template
\`\`\`vue
${e.template}
\`\`\`
`),n}function l(e){const s=document.createElement("div");return s.textContent=e,s.innerHTML}function Ne(){h=document.createElement("div"),h.className="vue-grab-active-indicator",h.innerHTML=`
    <div class="vue-grab-indicator-title">Vue Grab Active</div>
    <div class="vue-grab-indicator-shortcuts">
      <span class="shortcut"><kbd>Click</kbd>/<kbd>Enter</kbd> Add to list</span>
      <span class="shortcut"><kbd>Tab</kbd> Next component</span>
      <span class="shortcut"><kbd>⌥↑↓</kbd> Navigate tree</span>
      <span class="shortcut"><kbd>Esc</kbd> Done</span>
    </div>
  `,document.body.appendChild(h)}function Le(){h&&(h.remove(),h=null)}function le(){if(!b||b.length===0){M();return}f||(f=document.createElement("div"),f.className="vue-grab-breadcrumb",document.body.appendChild(f));const e=b.map((s,n)=>{const t=n===y,a=["vue-grab-breadcrumb-item"];return t&&a.push("active"),n<y&&a.push("parent"),`<span class="${a.join(" ")}">${s}</span>`});f.innerHTML=`
    <div class="vue-grab-breadcrumb-path">${e.join(" > ")}</div>
    <div class="vue-grab-breadcrumb-hint">Alt+Up/Down to navigate</div>
  `}function M(){f&&(f.remove(),f=null)}function _e(e,s){V(),!(!e||!s)&&(v=document.createElement("div"),v.className="vue-grab-floating-label",v.textContent=s,document.body.appendChild(v),Pe(e))}function Pe(e){if(!v||!e)return;const s=e.getBoundingClientRect(),n=v.getBoundingClientRect();let t=s.top+window.scrollY-n.height-4,a=s.left+window.scrollX;t<window.scrollY+4&&(t=s.bottom+window.scrollY+4),a+n.width>window.innerWidth-4&&(a=window.innerWidth-n.width-4),a<4&&(a=4),v.style.top=`${t}px`,v.style.left=`${a}px`}function V(){v&&(v.remove(),v=null)}})();
//# sourceMappingURL=content.js.map
