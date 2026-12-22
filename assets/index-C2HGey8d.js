(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function n(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(o){if(o.ep)return;o.ep=!0;const a=n(o);fetch(o.href,a)}})();const ue={ed:null,lib:null,perf:null},Ye={ed:!1,lib:!1,perf:!1};function fe(e,t){ue[e]=t}function z(e,{push:t=!0}={}){var a;const n=document.getElementById("cv_header"),i=document.getElementById("titleBar"),o={ed:document.getElementById("editorView"),lib:document.getElementById("libraryView"),perf:document.getElementById("performanceView")};if(Object.values(o).forEach(l=>l==null?void 0:l.classList.remove("active")),(a=o[e])==null||a.classList.add("active"),i){const l={ed:"ChordyV — Editor",lib:"ChordyV — Library",perf:"ChordyV — Performance"};i.textContent=l[e]||"ChordyV"}if(n&&(n.style.display=e==="lib"?"block":"none"),!Ye[e]&&typeof ue[e]=="function")try{ue[e](),Ye[e]=!0}catch(l){console.error(`[Router] Init error on ${e}:`,l)}t&&history.pushState({screen:e},""),window.dispatchEvent(new CustomEvent("cv:view",{detail:{name:e}})),window.scrollTo({top:0,behavior:"instant"})}function vt(){history.replaceState({screen:"lib"},""),window.addEventListener("popstate",e=>{var n;const t=(n=e.state)==null?void 0:n.screen;t&&ue[t]!==void 0&&z(t,{push:!1})}),z("lib",{push:!1})}window.cv_onViewInit=fe;window.cv_switchView=z;const ot="cv_songs",it="cv_folders";function P(){try{return JSON.parse(localStorage.getItem(ot)||"{}")}catch{return{}}}function X(e){localStorage.setItem(ot,JSON.stringify(e))}function ne(){try{return JSON.parse(localStorage.getItem(it)||"[]")}catch{return[]}}function ee(e){localStorage.setItem(it,JSON.stringify(e))}function R(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}window.cv_loadDB=P;window.cv_saveDB=X;window.cv_loadFolders=ne;window.cv_saveFolders=ee;window.cv_escapeHtml=R;function f(e,t="info",n=2200){const i=document.getElementById("cv_toast");i&&(i.className=`cv-toast show ${t}`,i.textContent=e,clearTimeout(window.__cvtt),window.__cvtt=setTimeout(()=>i.classList.remove("show"),n))}let Y=null;function at({msg:e="",showInput:t=!0,def:n=""}){const i=document.getElementById("cv_modal"),o=document.getElementById("cv_modalMsg"),a=document.getElementById("cv_modalInput"),l=document.getElementById("cv_modalOk");o.textContent=e,a.style.display=t?"block":"none",a.value=n??"",i.style.display="flex",i.setAttribute("aria-hidden","false"),setTimeout(()=>t?a.focus():l.focus(),40)}function We(){const e=document.getElementById("cv_modal");e.style.display="none",e.setAttribute("aria-hidden","true")}function te(e,t=""){return new Promise(n=>{Y=n,at({msg:e,showInput:!0,def:t})})}function re(e){return new Promise(t=>{Y=t,at({msg:e,showInput:!1})})}function gt(){const e=document.getElementById("cv_btnHamburger"),t=document.getElementById("cv_btnSettings"),n=document.getElementById("cv_drawerLeft"),i=document.getElementById("cv_drawerRight"),o=document.getElementById("cv_backdrop"),a=document.getElementById("cv_closeLeft"),l=document.getElementById("cv_closeRight"),b=u=>{document.querySelectorAll(".cv-fab, .libfab-wrap").forEach(g=>{g.style.visibility=u?"hidden":"",g.style.pointerEvents=u?"none":""})};function d(u){u&&(u.hidden=!1,o&&(o.hidden=!1,requestAnimationFrame(()=>o.classList.add("show"))),b(!0),requestAnimationFrame(()=>u.classList.add("open")))}function c(){[n,i].forEach(u=>{u&&!u.hidden&&(u.classList.remove("open"),setTimeout(()=>{u.hidden=!0},250))}),o&&!o.hidden&&(o.classList.remove("show"),setTimeout(()=>{o.hidden=!0},250)),b(!1)}e==null||e.addEventListener("click",()=>d(n)),t==null||t.addEventListener("click",()=>d(i)),a==null||a.addEventListener("click",c),l==null||l.addEventListener("click",c),o==null||o.addEventListener("click",c),window.addEventListener("keydown",u=>{u.key==="Escape"&&c()})}function yt(){const e="cv_theme",t=localStorage.getItem(e)||"navy",n=i=>{document.body.classList.toggle("theme-navy",i==="navy")};n(t),document.querySelectorAll('input[name="cv_theme"]').forEach(i=>{i.checked=i.value===t,i.addEventListener("change",()=>{const o=i.value==="navy"?"navy":"white";localStorage.setItem(e,o),n(o)})})}function Et(){const e=document.getElementById("cv_btnHelp");e==null||e.addEventListener("click",()=>{let t=document.getElementById("cv_helpModal");t||(t=document.createElement("div"),t.id="cv_helpModal",t.style.cssText="position:fixed;inset:0;background:rgba(2,6,23,0.78);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;z-index:100000;padding:16px;",t.innerHTML=`
        <div style="background:var(--card);color:var(--fg);border:1px solid var(--border);max-width:520px;width:100%;padding:20px;border-radius:18px;max-height:82vh;overflow-y:auto;box-shadow:0 16px 40px rgba(0,0,0,0.6);">
          <h2 style="margin:0 0 12px;color:var(--accent);font-size:18px;">ChordyV Basic Guide</h2>
          <p style="font-size:13.5px;line-height:1.5;">
            <b>Simbol Editor:</b><br>
            • <b>|</b> — Barline<br>
            • <b>.</b> — Beat filler (ketukan)<br>
            • <b>-</b> — Rest / diam<br>
            • <b>%</b> — Repeat bar sebelumnya<br>
            • <b>/</b> — Slash chord (contoh: G/B)
          </p>
          <pre style="background:var(--chip);padding:12px;border-radius:12px;font-size:12.5px;overflow-x:auto;border:1px solid var(--border);">[Intro]
G . . . | Cmaj7 . . . | Bm . . . | D . . . |

[Verse]
G          Cmaj7
Lirik lagu ditulis di bawah chord</pre>
          <div style="text-align:right;margin-top:16px;">
            <button id="cv_closeHelp" style="background:var(--accent-deep);color:#fff;border:none;padding:8px 18px;border-radius:999px;font-weight:700;cursor:pointer;">Close</button>
          </div>
        </div>
      `,document.body.appendChild(t),t.querySelector("#cv_closeHelp").addEventListener("click",()=>{t.style.display="none"}),t.addEventListener("click",n=>{n.target===t&&(t.style.display="none")})),t.style.display="flex"})}function ht(){const e=document.getElementById("cv_btnExport"),t=document.getElementById("cv_btnImport"),n=document.getElementById("cv_importFile");e==null||e.addEventListener("click",()=>{const i={songs:P(),folders:ne()},o=new Blob([JSON.stringify(i,null,2)],{type:"application/json"}),a=URL.createObjectURL(o),l=document.createElement("a");l.href=a,l.download="chordyv_backup.json",document.body.appendChild(l),l.click(),l.remove(),URL.revokeObjectURL(a),f("Backup exported.","success")}),t==null||t.addEventListener("click",()=>n==null?void 0:n.click()),n==null||n.addEventListener("change",async()=>{var o;const i=(o=n.files)==null?void 0:o[0];if(i)try{const a=JSON.parse(await i.text()),l=P(),b=ne();(a.folders||[]).forEach(d=>{d&&!b.includes(d)&&b.push(d)}),ee(b);for(const[d,c]of Object.entries(a.songs||{}))if(!l[d])l[d]=c;else{const u=await te(`Conflict: "${c.title||"(Untitled)"}"
Ketik: o=overwrite, k=keep both, s=skip`,"k");u==="o"?l[d]=c:u==="k"&&(l["s_"+Math.random().toString(36).slice(2,9)]=c)}X(l),window.dispatchEvent(new CustomEvent("cv:view",{detail:{name:"lib"}})),f("Import completed.","success")}catch{f("Invalid JSON file.","error")}finally{n.value=""}})}function lt(e){if(!e)return;const t=document.getElementById("cvFilterModal"),n=document.getElementById("cvFilterList"),i=document.getElementById("cvFilterTitle");if(!t||!n||!i)return;const o=e.dataset.title||e.id.replace("lib_","").replace("ed_","").toUpperCase();i.textContent=o,n.innerHTML="";const a=e.id==="lib_key"||e.id==="ed_key"||o==="KEY";n.className=a?"cv-key-grid-mode":"cv-rack-list-mode",[...e.options].forEach(l=>{const b=document.createElement("button");b.type="button",a?(b.className="cv-key-pad-btn"+(l.value===e.value?" selected":""),b.textContent=l.textContent):(b.className="cv-rack-item-btn"+(l.value===e.value?" selected":""),b.innerHTML=`<span>${l.textContent}</span><span class="cv-rack-tag">SET</span>`),b.addEventListener("click",()=>{e.value=l.value,e.dispatchEvent(new Event("change")),setTimeout(le,110)}),n.appendChild(b)}),t.classList.remove("hidden")}function le(){var e;(e=document.getElementById("cvFilterModal"))==null||e.classList.add("hidden")}function _t(){var t,n;const e=document.getElementById("cvFilterModal");(t=document.getElementById("cvFilterCloseX"))==null||t.addEventListener("click",le),(n=document.getElementById("cvFilterDone"))==null||n.addEventListener("click",le),e==null||e.addEventListener("click",i=>{i.target===e&&le()}),["mousedown","pointerdown","click"].forEach(i=>{document.addEventListener(i,o=>{const a=o.target.closest("#lib_key, #lib_beat, #lib_folder");a&&(o.preventDefault(),o.stopPropagation(),(i==="mousedown"||i==="pointerdown")&&lt(a))},!0)})}function wt(){const e=document.getElementById("cv_modal"),t=document.getElementById("cv_modalInput"),n=document.getElementById("cv_modalOk"),i=document.getElementById("cv_modalCancel");n==null||n.addEventListener("click",()=>{if(!Y)return;const o=t.style.display!=="none"?t.value.trim():!0,a=Y;Y=null,We(),a(o)}),i==null||i.addEventListener("click",()=>{if(!Y)return;const o=Y;Y=null,We(),o(t.style.display!=="none"?null:!1)}),e==null||e.addEventListener("keydown",o=>{o.key==="Escape"&&(o.preventDefault(),i.click()),o.key==="Enter"&&(o.preventDefault(),n.click())}),gt(),yt(),Et(),ht(),_t()}window.cvToast=f;window.cvPrompt=te;window.cvConfirm=re;window.cvOpenFilter=lt;window.cvCloseFilter=le;const rt="cv_pro_license",st="cv_free_save_count",be=5,Ee="$3.99",kt=65e3;function Z(){var e;try{const t=localStorage.getItem(rt);return t?!!((e=JSON.parse(t))!=null&&e.active):!1}catch{return!1}}function he(e={}){localStorage.setItem(rt,JSON.stringify({active:!0,orderId:e.orderId||"",activatedAt:new Date().toISOString()})),window.dispatchEvent(new CustomEvent("cv:billing-changed",{detail:{pro:!0}})),f("ChordyV Pro unlocked! All studio features are now active.","success")}function ke(){return Math.max(0,parseInt(localStorage.getItem(st)||"0",10)||0)}function we(){return Z()?1/0:Math.max(0,be-ke())}function St(){if(Z())return;const e=ke()+1;localStorage.setItem(st,String(e)),window.dispatchEvent(new CustomEvent("cv:billing-changed",{detail:{pro:!1,saves:e}}))}function It(){return Z()?!0:ke()>=be?(pe("You’ve used all 5 free saves. Upgrade to Pro for unlimited song saves and edits."),!1):!0}function ve(e){return Z()?!0:(pe(`${e} is a Pro feature. Unlock lifetime access to back up and sync your library.`),!1)}function pe(e=""){var i,o,a,l;(i=document.getElementById("cv_upgrade_modal"))==null||i.remove();const t=document.createElement("div");t.id="cv_upgrade_modal",t.className="cv-picker-backdrop",t.style.cssText=`
    background: rgba(4, 9, 20, 0.78);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  `,t.innerHTML=`
    <div
      class="cv-picker-box"
      style="
        max-width: 425px;
        position: relative;
        overflow: hidden;
        padding: 20px 20px 18px;
        border-radius: 16px;
        border: 1px solid rgba(56, 189, 248, 0.35);
        background:
          radial-gradient(120% 80% at 50% -10%, rgba(56, 189, 248, 0.22) 0%, rgba(56, 189, 248, 0) 62%),
          radial-gradient(90% 70% at 100% 100%, rgba(14, 165, 233, 0.10) 0%, transparent 60%),
          linear-gradient(165deg, #101e38 0%, #091224 55%, #060c18 100%);
        box-shadow:
          0 24px 54px rgba(0, 0, 0, 0.72),
          0 0 0 1px rgba(15, 23, 42, 0.9),
          inset 0 1px 0 rgba(255, 255, 255, 0.12);
      "
    >
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
        <span style="
          display:inline-flex;
          align-items:center;
          gap:6px;
          padding:4px 10px;
          border-radius:999px;
          font-size:10.5px;
          font-weight:800;
          letter-spacing:.09em;
          color:#7dd3fc;
          background:rgba(56, 189, 248, 0.12);
          border:1px solid rgba(56, 189, 248, 0.28);
          text-transform:uppercase;
        ">
          ✦ CHORDYV PRO • LIFETIME
        </span>
        <button
          type="button"
          id="cv_upg_close"
          aria-label="Close"
          style="width:28px;height:28px;border-radius:8px;border:1px solid rgba(148,163,184,0.22);background:rgba(15,23,42,0.7);color:#cbd5e1;font-size:13px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;"
        >✕</button>
      </div>

      <div style="font-size:19px;font-weight:800;color:#f8fafc;line-height:1.3;margin-bottom:10px;letter-spacing:-0.01em;">
        Unlock Full Studio Access — One-Time Payment
      </div>

      ${e?`
        <div style="font-size:12.5px;color:#fde68a;background:linear-gradient(90deg, rgba(245,158,11,0.14), rgba(245,158,11,0.05));border:1px solid rgba(251,191,36,0.28);padding:8px 11px;border-radius:9px;margin-bottom:13px;line-height:1.45;">
          ${e}
        </div>
      `:""}

      <ul style="margin:0 0 15px 18px;padding:0;font-size:13px;color:#cbd5e1;line-height:1.65;">
        <li><strong style="color:#f1f5f9;">Unlimited Editor Saves</strong> — Save and revise song charts with zero limits.</li>
        <li><strong style="color:#f1f5f9;">JSON Export &amp; Import</strong> — Back up locally or share charts instantly with your band.</li>
        <li><strong style="color:#f1f5f9;">Google Drive Cloud Sync</strong> — Sync your database straight to your Google Drive.</li>
      </ul>

      <div style="
        background: linear-gradient(180deg, rgba(15, 28, 52, 0.85) 0%, rgba(8, 16, 32, 0.92) 100%);
        border: 1px solid rgba(56, 189, 248, 0.24);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
        border-radius: 12px;
        padding: 12px 14px;
        margin-bottom: 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      ">
        <div>
          <div style="font-size:11px;font-weight:700;color:#7dd3fc;text-transform:uppercase;letter-spacing:.05em;">Lifetime License</div>
          <div style="font-size:11.5px;color:#94a3b8;margin-top:2px;">One-time payment • Yours forever</div>
        </div>
        <div style="font-size:26px;font-weight:900;color:#ffffff;letter-spacing:-0.02em;">
          ${Ee}
        </div>
      </div>

      <div style="display:flex;gap:10px;justify-content:flex-end;">
        <button
          type="button"
          id="cv_upg_later"
          style="padding:9px 14px;border-radius:9px;border:1px solid rgba(148,163,184,0.25);background:rgba(15,23,42,0.75);color:#cbd5e1;font-size:13px;font-weight:700;cursor:pointer;"
        >Maybe Later</button>
        <button
          type="button"
          id="cv_upg_buy"
          style="padding:9px 18px;border-radius:9px;border:1px solid #38bdf8;background:linear-gradient(180deg,#38bdf8 0%,#0284c7 100%);color:#061224;font-size:13px;font-weight:800;cursor:pointer;box-shadow:0 6px 18px rgba(56,189,248,0.32), inset 0 1px 0 rgba(255,255,255,0.4);"
        >Unlock Pro • ${Ee}</button>
      </div>
    </div>
  `,document.body.appendChild(t);const n=()=>t.remove();(o=t.querySelector("#cv_upg_close"))==null||o.addEventListener("click",n),(a=t.querySelector("#cv_upg_later"))==null||a.addEventListener("click",n),t.addEventListener("click",b=>{b.target===t&&n()}),(l=t.querySelector("#cv_upg_buy"))==null||l.addEventListener("click",()=>{n(),window.dispatchEvent(new CustomEvent("cv:open-checkout",{detail:{amountIdr:kt,priceDisplay:Ee}}))})}const Lt="https://www.googleapis.com/auth/drive.file",ct="chordyv-backup.json",de="cv_gdrive_file_id";let Xe=null,_e=null;function dt(){const e=P();return{app:"ChordyV",version:1,exportedAt:new Date().toISOString(),songCount:Object.keys(e).length,songs:e}}function xt(){if(!ve("JSON Export & Import"))return;const e=dt();if(e.songCount===0){f("Your library is empty. No songs to export.","error");return}const t=new Date().toISOString().slice(0,10),n=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),i=URL.createObjectURL(n),o=document.createElement("a");o.href=i,o.download=`ChordyV-Backup-${t}.json`,document.body.appendChild(o),o.click(),o.remove(),URL.revokeObjectURL(i),f(`Exported ${e.songCount} songs.`,"success")}async function ut(e,t){let n;try{n=JSON.parse(e)}catch{f("Format file backup tidak valid (bukan JSON).","error");return}const i=n!=null&&n.songs&&typeof n.songs=="object"?n.songs:n&&typeof n=="object"&&!Array.isArray(n)?n:null;if(!i){f("Data lagu tidak ditemukan di dalam file.","error");return}const o=Object.entries(i).filter(([,d])=>d&&typeof d=="object"&&typeof d.raw=="string");if(o.length===0){f("Tidak ada lagu valid di dalam file backup.","error");return}const a=P();let l=0,b=0;for(const[d,c]of o)a[d]?b++:l++,a[d]={title:String(c.title||"(Untitled)"),key:String(c.key||"C"),beat:Number(c.beat)||4,folder:String(c.folder||""),raw:String(c.raw||"")};X(a),f(`Import selesai: ${l} lagu baru, ${b} diperbarui.`,"success"),t==null||t(a)}function Bt(e){if(!ve("JSON Export & Import"))return;const t=document.createElement("input");t.type="file",t.accept=".json,application/json",t.onchange=async n=>{var a;const i=(a=n.target.files)==null?void 0:a[0];if(!i)return;const o=await i.text();await ut(o,e)},t.click()}function Ct(){var e,t;return(t=(e=window.google)==null?void 0:e.accounts)!=null&&t.oauth2?Promise.resolve():new Promise((n,i)=>{let o=document.querySelector('script[src*="accounts.google.com/gsi/client"]');o||(o=document.createElement("script"),o.src="https://accounts.google.com/gsi/client",o.async=!0,o.defer=!0,document.head.appendChild(o));const a=Date.now(),l=setInterval(()=>{var b,d;(d=(b=window.google)==null?void 0:b.accounts)!=null&&d.oauth2?(clearInterval(l),n()):Date.now()-a>8e3&&(clearInterval(l),i(new Error("Google Identity Services gagal dimuat. Cek koneksi internet.")))},100)})}async function bt(e){return f("Membuka login Google Drive...","info"),await Ct(),new Promise((t,n)=>{Xe=window.google.accounts.oauth2.initTokenClient({client_id:e,scope:Lt,callback:i=>{if(i.error){n(new Error(i.error_description||i.error));return}_e=i.access_token,t(_e)},error_callback:i=>{n(new Error((i==null?void 0:i.message)||"Pop-up login Google diblokir atau ditutup."))}}),Xe.requestAccessToken({prompt:_e?"":"consent"})})}async function pt(e){var l,b;const t=localStorage.getItem(de);if(t){const d=await fetch(`https://www.googleapis.com/drive/v3/files/${t}?fields=id,trashed`,{headers:{Authorization:`Bearer ${e}`}});if(d.ok){const c=await d.json();if(!c.trashed)return c.id}localStorage.removeItem(de)}const n=encodeURIComponent(`name='${ct}' and trashed=false`),i=await fetch(`https://www.googleapis.com/drive/v3/files?q=${n}&spaces=drive&fields=files(id,name,modifiedTime)`,{headers:{Authorization:`Bearer ${e}`}});if(!i.ok)return null;const a=((b=(l=(await i.json()).files)==null?void 0:l[0])==null?void 0:b.id)||null;return a&&localStorage.setItem(de,a),a}async function At(e){if(ve("Google Drive Sync"))try{const t=dt();if(t.songCount===0){f("Your library is empty. Nothing to back up.","error");return}const n=await bt(e),i=await pt(n),o={name:ct,mimeType:"application/json"},a="-------chordyv_multipart_boundary",l=`--${a}\r
Content-Type: application/json; charset=UTF-8\r
\r
${JSON.stringify(o)}\r
--${a}\r
Content-Type: application/json\r
\r
${JSON.stringify(t,null,2)}\r
--${a}--`,b=i?`https://www.googleapis.com/upload/drive/v3/files/${i}?uploadType=multipart`:"https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart",d=await fetch(b,{method:i?"PATCH":"POST",headers:{Authorization:`Bearer ${n}`,"Content-Type":`multipart/related; boundary=${a}`},body:l});if(!d.ok)throw new Error(`Drive upload gagal (${d.status})`);const c=await d.json();c.id&&localStorage.setItem(de,c.id),localStorage.setItem("cv_last_drive_sync",new Date().toISOString()),f(`Backup sukses ke Google Drive (${t.songCount} lagu).`,"success")}catch(t){f(t.message||"Gagal backup ke Google Drive.","error")}}async function Tt(e,t){if(ve("Google Drive Sync"))try{const n=await bt(e),i=await pt(n);if(!i){f("File backup ChordyV belum ditemukan di Google Drive.","error");return}if(!await re("Ambil dan gabungkan data lagu dari Google Drive ke Library ini?"))return;const a=await fetch(`https://www.googleapis.com/drive/v3/files/${i}?alt=media`,{headers:{Authorization:`Bearer ${n}`}});if(!a.ok)throw new Error(`Gagal mengunduh file dari Drive (${a.status})`);const l=await a.text();await ut(l,t)}catch(n){f(n.message||"Gagal restore dari Google Drive.","error")}}const Ze="575225159933-gaj5m8a5672pjd2u07i06mjhhdvkdni4.apps.googleusercontent.com";function $t(){fe("lib",()=>{var Be,Ce,Ae,Te,$e,De,Oe,Ne,Fe,Me,Re,Pe,Ue,ze,je,Ge,He,Ke,qe,Ve;const e=document.getElementById("libraryView");e.innerHTML=`
      <div class="lib-shell">
        <!-- SIDEBAR KHUSUS DESKTOP -->
        <aside class="lib-sidebar">
          <div class="card lib-side-card">
            <div class="lib-side-title">CREATE &amp; TOOLS</div>
            <div class="lib-create-stack">
              <button id="lib_deskEditor" class="btn primary lib-create-btn"><span>✎</span> Chord Editor</button>
              <button id="lib_deskNormalize" class="btn lib-create-btn"><span>✦</span> Normalize Chart</button>
              <button id="lib_deskVocal" class="btn lib-create-btn"><span>♪</span> Lyrics Editor</button>
            </div>
          </div>

          <div class="card lib-side-card" style="margin-top:12px">
            <div class="lib-side-head">
              <span class="lib-side-title">FOLDERS</span>
              <div class="lib-side-mini-actions">
                <button id="lib_sideAdd" class="btn tiny" title="Add Folder">+ Add</button>
                <button id="lib_sideRename" class="btn tiny" title="Rename Folder">Rename</button>
                <button id="lib_sideDelete" class="btn tiny" title="Delete Folder">Del</button>
              </div>
            </div>
            <div id="lib_folderList" class="lib-folder-list"></div>
          </div>

          <div class="card lib-side-card" style="margin-top:12px">
            <div class="lib-side-title">BACKUP &amp; CLOUD SYNC</div>
            <div class="lib-sync-grid">
              <button id="lib_deskExport" type="button" class="btn tiny" title="Export JSON file">↓ Export</button>
              <button id="lib_deskImport" type="button" class="btn tiny" title="Import JSON file">↑ Import</button>
              <button id="lib_deskDriveSave" type="button" class="btn tiny lib-drive-btn" title="Save backup to Google Drive">☁ Save Drive</button>
              <button id="lib_deskDriveLoad" type="button" class="btn tiny" title="Restore from Google Drive">↻ Restore</button>
            </div>
            <div id="lib_syncStatus" class="lib-sync-meta"></div>
          </div>
        </aside>

        <!-- WORKSPACE UTAMA (KANAN DI DESKTOP, FULL DI MOBILE) -->
        <div class="lib-main">
          <div class="card">
            <div class="row lib-topbar">
              <div class="grow">
                <input id="lib_search" type="text" placeholder="Search song title..." />
              </div>
              <div class="seg tight">
                <div class="icon-label"><select id="lib_key"></select></div>
                <div class="icon-label"><select id="lib_beat"></select></div>
                <div class="icon-label lib-mobile-only"><select id="lib_folder"></select></div>
              </div>
              <div id="lib_counter" class="counter">0 songs • 0 folders</div>
            </div>

            <div class="row compact lib-mobile-only" style="margin-top:10px">
              <div class="seg tight">
                <button id="lib_btnAddFolder" class="btn">+ Add Folder</button>
                <button id="lib_btnRenameFolder" class="btn">Rename</button>
                <button id="lib_btnDeleteFolder" class="btn">Delete</button>
              </div>
            </div>

            <div class="row compact lib-mobile-only" style="margin-top:8px">
              <div class="seg tight">
                <button id="lib_mobExport" type="button" class="btn">↓ Export</button>
                <button id="lib_mobImport" type="button" class="btn">↑ Import</button>
                <button id="lib_mobDriveSave" type="button" class="btn">☁ Drive</button>
                <button id="lib_mobDriveLoad" type="button" class="btn">↻ Restore</button>
              </div>
            </div>
          </div>

          <div class="card lib-table-card" style="margin-top:12px">
            <div class="table-wrap">
              <table id="lib_table" class="lib-table">
                <thead>
                  <tr>
                    <th>Song</th>
                    <th>Key</th>
                    <th>Beat</th>
                    <th>Folder</th>
                  </tr>
                </thead>
                <tbody id="lib_tbody"></tbody>
              </table>
            </div>

            <div class="actions lib-actionbar">
              <div class="lib-action-group">
                <button id="lib_btnOpen">Open</button>
                <button id="lib_btnEdit">Edit</button>
                <button id="lib_btnMove">Move</button>
                <button id="lib_btnDelete" style="color:#e44a4a;font-weight:700;">Delete</button>
              </div>
            </div>
          </div>
        </div>

        <!-- FAB KHUSUS MOBILE -->
        <div class="libfab-dim"></div>
        <div class="libfab-wrap">
          <div class="libfab-skill libfab-editor" title="Chord Editor" role="button">
            <span>✎</span>
            <div class="libfab-label">Chord Editor</div>
          </div>
          <div class="libfab-skill libfab-normalize" title="Normalize" role="button">
            <span>✦</span>
            <div class="libfab-label">Normalize</div>
          </div>
          <div class="libfab-skill libfab-vocal" title="Lyrics Editor" role="button">
            <span>♪</span>
            <div class="libfab-label">Lyrics Editor</div>
          </div>
          <div id="libfab-main" class="cv-fab libfab-main" aria-label="Menu" role="button"></div>
        </div>
      </div>
    `;const t=()=>z("ed"),n=()=>{window.location.href="/normalize.html"},i=()=>{window.location.href="/formlirik.html?mode=new"};(Be=document.getElementById("lib_deskEditor"))==null||Be.addEventListener("click",t),(Ce=document.getElementById("lib_deskNormalize"))==null||Ce.addEventListener("click",n),(Ae=document.getElementById("lib_deskVocal"))==null||Ae.addEventListener("click",i);const o=e.querySelector(".libfab-wrap"),a=e.querySelector("#libfab-main"),l=e.querySelector(".libfab-dim"),b=()=>{o==null||o.classList.remove("open"),l==null||l.classList.remove("show")};a==null||a.addEventListener("click",s=>{s.stopPropagation();const r=!o.classList.contains("open");o.classList.toggle("open",r),l==null||l.classList.toggle("show",r)}),(Te=e.querySelector(".libfab-editor"))==null||Te.addEventListener("click",()=>{b(),t()}),($e=e.querySelector(".libfab-normalize"))==null||$e.addEventListener("click",()=>{b(),n()}),(De=e.querySelector(".libfab-vocal"))==null||De.addEventListener("click",()=>{b(),i()}),l==null||l.addEventListener("click",b);let d=P(),c=ne(),u=new Set,g=!1,S=null,C=!1,w="",v="Folders",L="Keys",x="Beats",j=0,G=null;const A=document.getElementById("lib_search"),I=document.getElementById("lib_folder"),N=document.getElementById("lib_folderList"),T=document.getElementById("lib_key"),$=document.getElementById("lib_beat"),K=document.getElementById("lib_tbody"),F=document.getElementById("lib_counter"),D=document.getElementById("lib_syncStatus"),V=document.getElementById("lib_btnOpen"),Q=document.getElementById("lib_btnEdit"),q=document.getElementById("lib_btnMove"),J=document.getElementById("lib_btnDelete");function m(){if(!D)return;const s=localStorage.getItem("cv_last_drive_sync");if(!s){D.textContent="Drive sync: Not backed up yet";return}const r=new Date(s),E=Number.isNaN(r.getTime())?s:r.toLocaleString("id-ID",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"});D.textContent=`Last Drive sync: ${E}`}const _=()=>{d=P();const s=new Set(ne());Object.values(d).forEach(r=>{r.folder&&!s.has(r.folder)&&s.add(r.folder)}),c=[...s],ee(c),u.clear(),g=!1,H(),M(),m()},k=()=>xt(),p=()=>Bt(_),h=async()=>{await At(Ze),m()},U=()=>Tt(Ze,_);(Oe=document.getElementById("lib_deskExport"))==null||Oe.addEventListener("click",k),(Ne=document.getElementById("lib_deskImport"))==null||Ne.addEventListener("click",p),(Fe=document.getElementById("lib_deskDriveSave"))==null||Fe.addEventListener("click",h),(Me=document.getElementById("lib_deskDriveLoad"))==null||Me.addEventListener("click",U),(Re=document.getElementById("lib_mobExport"))==null||Re.addEventListener("click",k),(Pe=document.getElementById("lib_mobImport"))==null||Pe.addEventListener("click",p),(Ue=document.getElementById("lib_mobDriveSave"))==null||Ue.addEventListener("click",h),(ze=document.getElementById("lib_mobDriveLoad"))==null||ze.addEventListener("click",U);const se=s=>{if(s==null)return"";if(typeof s=="string"&&s.includes("/"))return s;const r=parseInt(s,10);return r===6?"6/8":`${r||4}/4`},ye=s=>s==null?null:parseInt(String(s).split("/")[0],10)||null;function H(){if(I.innerHTML=["Folders",...c].map(s=>`<option>${R(s)}</option>`).join(""),I.value=v,T.innerHTML=["Keys","C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"].map(s=>`<option>${s}</option>`).join(""),T.value=L,$.innerHTML=["Beats","2/4","3/4","4/4","6/8"].map(s=>`<option>${s}</option>`).join(""),$.value=x,N){const s=Object.values(d),r=new Map;s.forEach(y=>{y.folder&&r.set(y.folder,(r.get(y.folder)||0)+1)});const E=[{name:"Folders",label:"All Songs",count:s.length},...c.map(y=>({name:y,label:y,count:r.get(y)||0}))];N.innerHTML=E.map(y=>`
          <button type="button" class="lib-folder-item ${v===y.name?"active":""}" data-folder="${R(y.name)}">
            <span class="lib-folder-name">${y.name==="Folders"?"▤":"▸"} ${R(y.label)}</span>
            <span class="lib-folder-badge">${y.count}</span>
          </button>
        `).join(""),N.querySelectorAll(".lib-folder-item").forEach(y=>{y.addEventListener("click",()=>{v=y.dataset.folder||"Folders",I.value=v,H(),M()})})}}function oe(){const s=u.size,r=Object.keys(d).length,E=c.length;V.disabled=s!==1,Q.disabled=s!==1,q.disabled=s===0,J.disabled=s===0,F.textContent=s>1?`${s} songs selected`:`${r} ${r===1?"song":"songs"} • ${E} ${E===1?"folder":"folders"}`}function Se(s){const r=d[s];if(r){if(r.mode==="lyrics"){localStorage.setItem("cv_lyrics_open_payload",JSON.stringify({id:s,...r})),window.location.href=`/formlirik.html?open=${encodeURIComponent(s)}&mode=preview`;return}localStorage.setItem("cv_perf_raw",(r.raw||"").trim()),localStorage.setItem("cv_perf_id",s),localStorage.setItem("cv_perf_meta",JSON.stringify({id:s,title:r.title||"(Untitled)",key:r.key||"C",beat:r.beat||4})),z("perf")}}function M(){K.innerHTML="",Object.entries(d).map(([r,E])=>({...E,id:r})).filter(r=>!(w&&!(r.title||"").toLowerCase().includes(w)||v!=="Folders"&&(r.folder||"")!==v||L!=="Keys"&&(r.key||"")!==L||x!=="Beats"&&ye(x)!==ye(r.beat))).sort((r,E)=>(r.title||"").localeCompare(E.title||"")).forEach(r=>{const E=document.createElement("tr");E.innerHTML=`
          <td>${R(r.title||"(Untitled)")}</td>
          <td>${R(r.key||"")}</td>
          <td>${R(se(r.beat))}</td>
          <td>${R(r.folder||"")}</td>
        `,u.has(r.id)&&E.classList.add("active");const y=()=>{C=!1,S=setTimeout(()=>{C=!0,g=!0,u.has(r.id)?u.delete(r.id):u.add(r.id),E.classList.toggle("active",u.has(r.id)),oe()},450)},ie=()=>clearTimeout(S);E.addEventListener("mousedown",y),E.addEventListener("touchstart",y,{passive:!0}),E.addEventListener("mouseup",ie),E.addEventListener("touchend",ie),E.addEventListener("click",()=>{if(!C)if(g)u.has(r.id)?u.delete(r.id):u.add(r.id),E.classList.toggle("active",u.has(r.id)),u.size===0&&(g=!1),oe();else{const ae=Date.now();if(ae-j<320&&G===r.id){Se(r.id);return}j=ae,G=r.id,[...K.querySelectorAll("tr")].forEach(B=>B.classList.remove("active")),u.clear(),u.add(r.id),E.classList.add("active"),oe()}}),K.appendChild(E)}),oe()}const Ie=async()=>{const s=(await te("Folder name?","")||"").trim();!s||c.includes(s)||(c.push(s),ee(c),H(),oe())},Le=async()=>{if(!c.length)return f("No folders available.","info");const s=v!=="Folders"?v:await te(`Folder to rename:
(${c.join(", ")})`,c[0]);if(!s||!c.includes(s))return;const r=(await te(`Rename "${s}" to:`,s)||"").trim();if(!(!r||r===s)){if(c.includes(r))return f("Folder name already exists.","error");c=c.map(E=>E===s?r:E),ee(c),Object.values(d).forEach(E=>{E.folder===s&&(E.folder=r)}),X(d),v===s&&(v=r),H(),M(),f(`Renamed to "${r}".`,"success")}},xe=async()=>{if(!c.length)return f("No folders available.","info");const s=v!=="Folders"?v:await te(`Folder to delete:
(${c.join(", ")})`,c[0]);!s||!c.includes(s)||await re(`Delete folder "${s}"? (Songs inside will remain ungrouped)`)&&(c=c.filter(r=>r!==s),ee(c),Object.values(d).forEach(r=>{r.folder===s&&(r.folder="")}),X(d),v===s&&(v="Folders"),H(),M(),f(`Folder "${s}" deleted.`,"success"))};(je=document.getElementById("lib_btnAddFolder"))==null||je.addEventListener("click",Ie),(Ge=document.getElementById("lib_btnRenameFolder"))==null||Ge.addEventListener("click",Le),(He=document.getElementById("lib_btnDeleteFolder"))==null||He.addEventListener("click",xe),(Ke=document.getElementById("lib_sideAdd"))==null||Ke.addEventListener("click",Ie),(qe=document.getElementById("lib_sideRename"))==null||qe.addEventListener("click",Le),(Ve=document.getElementById("lib_sideDelete"))==null||Ve.addEventListener("click",xe),V.addEventListener("click",()=>{const s=[...u][0];s&&Se(s)}),Q.addEventListener("click",()=>{const s=[...u][0];if(!s)return;const r=d[s];if((r==null?void 0:r.mode)==="lyrics"){localStorage.setItem("cv_lyrics_open_payload",JSON.stringify({id:s,...r})),window.location.href=`/formlirik.html?open=${encodeURIComponent(s)}&mode=edit`;return}localStorage.setItem("cv_edit_id",s),z("ed")}),q.addEventListener("click",()=>{var ie,ae;if(!u.size)return;const s=B=>{u.forEach(Je=>{d[Je]&&(d[Je].folder=B)}),X(d),u.clear(),g=!1,H(),M(),y.remove(),f(B?`Moved to "${B}".`:"Removed from folder.","success")},r=d[[...u][0]],E=u.size===1&&(r==null?void 0:r.folder)||"",y=document.createElement("div");y.className="cv-picker-backdrop",y.innerHTML=`
        <div class="cv-picker-box">
          <div class="cv-picker-title">Move ${u.size} song(s) to:</div>
          <div class="cv-picker-list">
            <button type="button" class="cv-picker-item ${E===""?"current":""}" data-dest="">
              <span>— No Folder (Ungrouped)</span>
            </button>
            ${c.map(B=>`
              <button type="button" class="cv-picker-item ${E===B?"current":""}" data-dest="${R(B)}">
                <span>▸ ${R(B)}</span>
                ${E===B?"<small>Current</small>":""}
              </button>
            `).join("")}
          </div>
          <div class="cv-picker-footer">
            <button type="button" id="cv_pickNew" class="btn tiny">+ New Folder</button>
            <button type="button" id="cv_pickCancel" class="btn tiny">Cancel</button>
          </div>
        </div>
      `,document.body.appendChild(y),y.querySelectorAll(".cv-picker-item").forEach(B=>{B.addEventListener("click",()=>s(B.dataset.dest||""))}),(ie=y.querySelector("#cv_pickNew"))==null||ie.addEventListener("click",async()=>{y.style.display="none";const B=(await te("New folder name?","")||"").trim();if(!B){y.style.display="flex";return}c.includes(B)||(c.push(B),ee(c)),s(B)}),(ae=y.querySelector("#cv_pickCancel"))==null||ae.addEventListener("click",()=>y.remove()),y.addEventListener("click",B=>{B.target===y&&y.remove()})}),J.addEventListener("click",async()=>{u.size&&await re(`Delete ${u.size} selected song(s)?`)&&(u.forEach(s=>delete d[s]),X(d),u.clear(),g=!1,H(),M(),f("Deleted."))}),A.addEventListener("input",()=>{w=A.value.trim().toLowerCase(),M()}),I.addEventListener("change",()=>{v=I.value,H(),M()}),T.addEventListener("change",()=>{L=T.value,M()}),$.addEventListener("change",()=>{x=$.value,M()}),H(),M(),m(),window.addEventListener("cv:view",s=>{var r;((r=s.detail)==null?void 0:r.name)==="lib"&&(d=P(),c=ne(),H(),M(),m())})})}let W={s:0,e:0,scroll:0};function ge(){return document.getElementById("ed_content")}function Qe(e){e=e||ge(),e&&(typeof e.selectionStart=="number"&&(W.s=e.selectionStart,W.e=e.selectionEnd),W.scroll=e.scrollTop||0)}function O(e){const t=ge();if(!t)return;t.focus({preventScroll:!0});const n=typeof t.selectionStart=="number"?t.selectionStart:W.s,i=typeof t.selectionEnd=="number"?t.selectionEnd:W.e,o=t.value.slice(0,n),a=t.value.slice(i);t.value=o+String(e)+a;const l=n+String(e).length;try{t.setSelectionRange(l,l)}catch{}t.scrollTop=W.scroll||t.scrollTop,t.dispatchEvent(new Event("input",{bubbles:!0})),W.s=W.e=l}function ce(){const e=document.getElementById("cv_keyboard"),t=document.getElementById("cv_chord_btn"),n=ge();e&&(e.style.display="none"),t&&t.classList.remove("active","is-active"),n&&(n.removeAttribute("inputmode"),n.style.paddingBottom="20px")}function Dt(){if(!document.getElementById("cv_keyboard")){const e=document.createElement("div");e.id="cv_keyboard",e.innerHTML=`
      <div class="vk-row labels-row">
        <button data-label="Intro">Intro</button>
        <button data-label="Verse">Verse</button>
        <button data-label="Chorus">Chorus</button>
        <button data-label="Bridge">Bridge</button>
        <button data-label="Outro">Outro</button>
      </div>
      <div class="vk-row">
        <button>1</button><button>2</button><button>3</button><button>4</button>
        <button>5</button><button>6</button><button>7</button><button>8</button>
        <button>9</button><button>0</button>
      </div>
      <div class="vk-row">
        <button>C</button><button>C#</button><button>D</button><button>D#</button>
        <button>E</button><button>F</button><button>F#</button><button>G</button>
        <button>G#</button><button>A</button><button>A#</button><button>B</button>
      </div>
      <div class="vk-row">
        <button>m</button><button>maj</button><button>dim</button>
        <button>hd</button><button>add</button><button>sus</button>
        <button>aug</button><button>alt</button><button>|</button><button>.</button>
      </div>
      <div class="vk-row">
        <button data-act="bar">Bar</button>
        <button data-act="space">Space</button>
        <button data-act="enter">Enter</button>
        <button data-act="del" aria-label="Delete">⌫</button>
        <button data-act="close">Close</button>
      </div>
    `,document.body.appendChild(e)}document.addEventListener("selectionchange",()=>{var e;((e=document.activeElement)==null?void 0:e.tagName)==="TEXTAREA"&&Qe(document.activeElement)}),["input","keyup","click","touchend","focus"].forEach(e=>{document.addEventListener(e,t=>{var n;((n=t.target)==null?void 0:n.tagName)==="TEXTAREA"&&Qe(t.target)},!0)}),document.addEventListener("click",e=>{const t=document.getElementById("cv_keyboard"),n=ge(),i=e.target.closest("#cv_chord_btn");if(i){e.preventDefault();const a=i.classList.toggle("active");i.classList.toggle("is-active",a),a?(n&&(n.setAttribute("inputmode","none"),n.focus(),n.style.paddingBottom="280px"),t&&(t.style.display="block")):ce();return}const o=e.target.closest("#cv_keyboard button");if(o){if(e.preventDefault(),!n)return;const a=o.getAttribute("data-act"),l=o.getAttribute("data-label"),b=o.innerText;if(l)O(`[${l}]
`);else if(a)if(a==="bar"){const d=typeof window.cv_makeBar=="function"?window.cv_makeBar():" | ";O(d)}else if(a==="del"){const d=n.selectionStart;d>0&&(n.value=n.value.substring(0,d-1)+n.value.substring(d),n.selectionStart=n.selectionEnd=d-1)}else a==="space"?O(" "):a==="enter"?O(`
`):a==="close"&&ce();else b&&O(b);n.focus();return}e.target.closest("#ed_btnLibrary, #ed_btnPerf")&&ce()}),window.addEventListener("cv:view",e=>{var t;((t=e.detail)==null?void 0:t.name)!=="ed"&&ce()}),window.cvInsert=O}function Ot(){fe("ed",()=>{var N,T,$,K,F,D,V,Q,q,J;const t=document.getElementById("editorView");t.innerHTML=`
      <div class="ed-container">
        <!-- HEADER METADATA & AKSI DESKTOP -->
        <div class="ed-toolbar-perf">
          <div class="ed-grid">
            <div class="ed-group ed-group-title">
              <label>Song title</label>
              <input id="ed_title" type="text" placeholder="Song title" />
            </div>

            <div class="ed-group">
              <label>Key</label>
              <button type="button" id="ed_key_trigger" class="btn ghost ed-btn-perf">
                <span id="ed_key_label">C</span>
                <svg style="width:10px; height:10px; fill:currentColor" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
              </button>
              <select id="ed_key" data-title="KEY" style="display:none"></select>
            </div>

            <div class="ed-group">
              <label>Preset Beat</label>
              <div class="beat-group ed-beat-row-perf">
                <button type="button" class="preset-beat" data-beat="2/4">2/4</button>
                <button type="button" class="preset-beat" data-beat="3/4">3/4</button>
                <button type="button" class="preset-beat is-selected" data-beat="4/4">4/4</button>
                <button type="button" class="preset-beat" data-beat="6/8">6/8</button>
              </div>
            </div>

            <!-- AKSI UTAMA KHUSUS DESKTOP -->
            <div class="ed-desk-top-actions">
              <button id="ed_deskNew" type="button" class="btn ghost">+ New</button>
              <button id="ed_deskNormalize" type="button" class="btn-normalize">Normalize</button>
              <button id="ed_deskLibrary" type="button" class="btn ghost">Library</button>
              <button id="ed_deskPerf" type="button" class="btn ghost">Open Stage</button>
              <button id="ed_deskSave" type="button" class="btn primary">Save</button>
            </div>
          </div>
        </div>

        <!-- AREA EDITOR UTAMA -->
        <div class="ed-main-pane">
          <div class="ed-toolbar-tools">
            <div class="ed-tools-wrapper">
              <div class="note-bar ed-note-row">
                <button id="ed_note_halfbeat" class="ed-tool-btn" title="Not 1/2">♪</button>
                <button id="ed_note_quarterbeat" class="ed-tool-btn" title="Not 1/4">♬</button>
              </div>

              <div class="shortcut-bar ed-shortcut-row">
                <button id="ed_btnBar" class="ed-tool-btn">Bar</button>
                <button id="ed_btnRest" class="ed-tool-btn">-</button>
                <button id="ed_btnRepeat" class="ed-tool-btn">%</button>
                <button id="ed_btnSharp" class="ed-tool-btn">#</button>
                <button id="ed_btnFlat" class="ed-tool-btn">♭</button>
                <button id="ed_btnSlash" class="ed-tool-btn">/</button>
              </div>

              <button id="cv_chord_btn" class="mode-chord-btn ed-chord-mode-btn">
                <span>Chord Mode</span>
              </button>
            </div>
          </div>

          <textarea id="ed_content" spellcheck="false" placeholder="Write your chords, numbers, and text here..."></textarea>
        </div>

        <!-- FAB & BOTTOM BAR KHUSUS MOBILE -->
        <button id="ed_btnNew" class="cv-fab ed-mobile-only" title="New song"></button>

        <div class="row ed-mobile-only" style="margin-top:12px; gap:8px;">
          <div class="seg tight">
            <button id="ed_btnSave" class="btn primary">Save</button>
            <button id="ed_btnLibrary" class="btn ghost">Library</button>
            <button id="ed_btnPerf" class="btn ghost">Open</button>
          </div>

          <button id="cv_btnNormalize" class="btn-normalize" type="button">Normalize</button>
        </div>
      </div>
    `;let n=P(),i=localStorage.getItem("cv_edit_id")||null,o=4;const a=document.getElementById("ed_title"),l=document.getElementById("ed_key"),b=document.getElementById("ed_content"),d=document.getElementById("ed_key_trigger"),c=document.getElementById("ed_key_label"),u=()=>{const m=Z()?"Save":`Save (${we()}/${be})`,_=document.getElementById("ed_deskSave"),k=document.getElementById("ed_btnSave");_&&(_.textContent=m),k&&(k.textContent=m)};u(),window.addEventListener("cv:billing-changed",u);const g=["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"];l.innerHTML=g.map(m=>`<option>${m}</option>`).join(""),l.value="C";const S=[...t.querySelectorAll(".beat-group .preset-beat")],C=m=>parseInt(String(m||"4"),10)||4,w=m=>{o=m||4,S.forEach(_=>{const k=C(_.dataset.beat)===o;_.classList.toggle("is-selected",k),_.setAttribute("aria-pressed",k?"true":"false")})};d==null||d.addEventListener("click",m=>{var _;m.preventDefault(),(_=window.cvOpenFilter)==null||_.call(window,l)}),l.addEventListener("change",()=>{c&&(c.textContent=l.value)});function v(){n=P();const m=localStorage.getItem("cv_edit_temp");if(i&&n[i]){const _=n[i];a.value=_.title||"",l.value=_.key||"C",c&&(c.textContent=l.value),w(C(_.beat)),b.value=_.raw||""}else m&&(i=null,a.value="",l.value="C",c&&(c.textContent="C"),w(4),b.value=m,localStorage.removeItem("cv_edit_temp"))}v(),S.forEach(m=>{m.addEventListener("click",()=>{w(C(m.dataset.beat))})});function L(){const m=o||4,_=b.selectionStart??b.value.length,k=b.value.slice(0,_),p=k.slice(k.lastIndexOf(`
`)+1);return/(^|\s)([A-G](?:#|b|♯|♭)?(?:[^/\s.,…]*)(?:\/[A-G](?:#|b|♯|♭)?)?)\s*$/u.test(p)?" "+". ".repeat(Math.max(0,m-1)).trimEnd()+" | ":" "+". ".repeat(Math.max(1,m)).trimEnd()+" | "}window.cv_makeBar=L,document.getElementById("ed_btnBar").addEventListener("click",()=>O(L())),document.getElementById("ed_btnRest").addEventListener("click",()=>O(" - ")),document.getElementById("ed_btnRepeat").addEventListener("click",()=>O(" % ")),document.getElementById("ed_btnSharp").addEventListener("click",()=>O("#")),document.getElementById("ed_btnFlat").addEventListener("click",()=>O("♭")),document.getElementById("ed_btnSlash").addEventListener("click",()=>O(" / ")),document.getElementById("ed_note_halfbeat").addEventListener("click",()=>O("(♪)")),document.getElementById("ed_note_quarterbeat").addEventListener("click",()=>O("(♬)"));const x=async()=>{(a.value.trim()||b.value.trim())&&!await re("Clear the editor for a new song?")||(i=null,localStorage.removeItem("cv_edit_id"),a.value="",l.value="C",c&&(c.textContent="C"),w(4),b.value="",a.focus(),f("Ready for a new song.","info"))},j=()=>{const m=(a.value||"").trim();if(!m){f("Title is empty","error");return}const _=P(),k=i?_[i]:null,p=!!(k&&k.title.trim().toLowerCase()===m.toLowerCase());if(!p&&!It())return;const h=p?i:"s_"+Math.random().toString(36).slice(2,9);if(_[h]={title:m,key:l.value||"C",beat:o||4,folder:p&&(k==null?void 0:k.folder)||"",raw:b.value||""},X(_),i=h,localStorage.setItem("cv_edit_id",h),p||St(),u(),Z())f(`Saved: ${m}`,"success");else if(p)f(`Updated: ${m}`,"success");else{const U=we();f(`Saved: ${m} (${U}/${be} free saves left)`,"success")}},G=()=>{const m=(b.value||"").trim();localStorage.setItem("cv_perf_raw",m),i&&localStorage.setItem("cv_perf_id",i),localStorage.setItem("cv_perf_meta",JSON.stringify({id:i||null,title:(a.value||"").trim()||"(Untitled)",key:l.value||"C",beat:o||4})),z("perf")},A=()=>{const m=(b.value||"").trim();m&&localStorage.setItem("cv_edit_temp",m),z("lib")},I=()=>{window.location.href="/normalize.html"};(N=document.getElementById("ed_btnNew"))==null||N.addEventListener("click",x),(T=document.getElementById("ed_btnSave"))==null||T.addEventListener("click",j),($=document.getElementById("ed_btnPerf"))==null||$.addEventListener("click",G),(K=document.getElementById("ed_btnLibrary"))==null||K.addEventListener("click",A),(F=document.getElementById("cv_btnNormalize"))==null||F.addEventListener("click",I),(D=document.getElementById("ed_deskNew"))==null||D.addEventListener("click",x),(V=document.getElementById("ed_deskSave"))==null||V.addEventListener("click",j),(Q=document.getElementById("ed_deskPerf"))==null||Q.addEventListener("click",G),(q=document.getElementById("ed_deskLibrary"))==null||q.addEventListener("click",A),(J=document.getElementById("ed_deskNormalize"))==null||J.addEventListener("click",I),window.addEventListener("cv:view",m=>{var _;if(((_=m.detail)==null?void 0:_.name)==="ed"){u();const k=localStorage.getItem("cv_edit_id");k&&k!==i?(i=k,v()):!k&&i&&(i=null,a.value="",l.value="C",c&&(c.textContent="C"),w(4),b.value="")}})});const e=()=>{let t=localStorage.getItem("chordyv:incoming");const n=window.location.hash;if(!t&&n&&n.startsWith("#import="))try{const i=n.slice(8);t=decodeURIComponent(escape(atob(i))),history.replaceState(null,"",window.location.pathname+window.location.search)}catch(i){console.error("Gagal decode chord dari ACE Studio:",i)}t&&(z("ed"),setTimeout(()=>{const i=document.getElementById("ed_content");i&&(i.value=t,i.focus(),localStorage.removeItem("chordyv:incoming"))},50))};window.addEventListener("load",e),window.addEventListener("pageshow",e)}const mt=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"],ft=["C","Db","D","Eb","E","F","Gb","G","Ab","A","Bb","B"],me=new Map;mt.forEach((e,t)=>me.set(e,t));ft.forEach((e,t)=>me.set(e,t));const Nt=(e,t)=>(e%t+t)%t,et=(e,t)=>{const n=(t?mt:ft)[Nt(e,12)];return t?n:n.replace(/b/g,"♭")};function Ft(e){return String(e).replace(/[\u2044\u2215]/g,"/").replace(/[¦|︱︲｜]/g,"|").replace(/[–—−]/g,"-").replace(/…/g,"...").replace(/♯/g,"#").replace(/♭/g,"b").replace(/\u00A0/g," ").replace(/[\u200B-\u200D\uFEFF]/g,"").replace(/[ \t]+/g," ").replace(/\r\n?/g,`
`)}function Mt(e,t,n){const i=u=>{if(!u)return u;const g=String(u).replace(/♯/g,"#").replace(/♭/g,"b"),S=g.match(/^([A-Ga-g])([#b]?)/);return S?S[1].toUpperCase()+(S[2]||""):g.toUpperCase()},o=String.raw`[A-G](?:#|b|♯|♭)?`,a=String.raw`(?:maj|min|dim|half|hd|aug|sus|add|m|M)?`,l=String.raw`(?:[#b+\-]?\d+|no\d+|add\d+|sus[24]|alt|b5|#5|b9|#9|b11|#11|b13|#13)*`,b=`${o}${a}${l}(?:\\/9)?(?:\\/${o})?`,d=new RegExp(`(^|[^A-Za-z0-9#♭♯/])(${b})(?=$|[^A-Za-z0-9#♭♯/])`,"gu");function c(u){const g=u.match(/^([A-G](?:#|b|♯|♭)?)([^/\s]*)(?:\/([A-G](?:#|b|♯|♭)?))?$/);if(!g)return u;const S=i(g[1]),C=g[2]||"",w=g[3]?i(g[3]):null,v=me.get(S);if(v==null)return u;const L=et(v+t,n),x=w!=null?et(me.get(w)+t,n):null;return L+C+(x?"/"+x:"")}return e.split(/\r?\n/).map(u=>{const g=String(u||"");if(!g.trim())return"";const S=[];let w=g.replace(/\[[^\]]+\]/g,v=>`@@${S.push(v)-1}@@`).replace(d,(v,L,x)=>`${L}<span class="chord">${c(x)}</span>`);return w=w.replace(/(\|)/g,'<span class="bar">$1</span>').replace(/(%)/g,'<span class="bar">$1</span>').replace(/(^|\s)(\.+)(?=\s|$)/g,'$1<span class="bar">$2</span>').replace(/(^|\s)(-+)(?=\s|$)/g,'$1<span class="bar">$2</span>').replace(/(^|\s)(\d[\d.\-]*)(?=\s|$)/g,'$1<span class="melodi">$2</span>'),/class="chord"|class="bar"|class="melodi"/.test(w)?w=w.split(/(<[^>]+>)/).map(v=>v.startsWith("<")?v:v.replace(/([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’\-]*)/g,'<span class="teks">$1</span>')).join(""):w=`<span class="teks-line">${R(w)}</span>`,w.replace(/@@(\d+)@@/g,(v,L)=>`<span class="sec-label">${R(S[Number(L)])}</span>`)}).join(`
`)}function Rt(e){return e.replace(/\(♪\)/g,'<sup class="note"><svg viewBox="0 0 64 128" width="14" height="14"><ellipse cx="20" cy="104" rx="18" ry="12" fill="currentColor"/><rect x="34" y="8" width="6" height="96" fill="currentColor"/><path d="M40 8 C64 20, 64 36, 40 44" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg></sup>').replace(/\(♬\)/g,'<sup class="note"><svg viewBox="0 0 64 128" width="14" height="14"><ellipse cx="20" cy="104" rx="18" ry="12" fill="currentColor"/><rect x="34" y="8" width="6" height="96" fill="currentColor"/><path d="M40 8 C64 20, 64 36, 40 44" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M40 28 C64 40, 64 56, 40 64" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg></sup>')}function Pt(){fe("perf",()=>{var _,k;const e=document.getElementById("performanceView");e.innerHTML=`
      <div id="perf_toolbar" class="card perf-sticky-bar perf-header-uniform">
        <div id="perf_row_top">
          <!-- NAVIGASI KIRI -->
          <div class="perf-group">
            <label>Navigation</label>
            <div class="perf_nav">
              <button id="perf_backLib" class="btn tiny">← Library</button>
              <button id="perf_backEd" class="btn tiny">← Editor</button>
            </div>
          </div>

          <!-- KONTROL UTAMA DENGAN LABEL DI ATAS -->
          <div class="perf_controls">
            <div class="perf-group">
              <label>Transpose</label>
              <div class="seg">
                <button class="btn tiny" id="perf_tDown">−</button>
                <button class="btn tiny" id="perf_tSteps" disabled>0</button>
                <button class="btn tiny" id="perf_tUp">＋</button>
              </div>
            </div>

            <div class="perf-group">
              <label>Accidental</label>
              <div class="seg">
                <button class="btn tiny" id="perf_accSharp">#</button>
                <button class="btn tiny" id="perf_accFlat">♭</button>
              </div>
            </div>

            <div class="perf-group">
              <label>Font</label>
              <div class="seg">
                <button class="btn tiny" id="perf_fontSmall">A−</button>
                <button class="btn tiny" id="perf_fontBig">A＋</button>
                <button class="btn tiny" id="perf_fontReset">Reset</button>
              </div>
            </div>

            <div class="perf-group">
              <label>Text Color</label>
              <div class="perf-color-panel">
                <button type="button" class="perf-swatch perf-text-swatch" data-color="#f472b6" style="--sw:#f472b6" title="Pink"></button>
                <button type="button" class="perf-swatch perf-text-swatch" data-color="#f8fafc" style="--sw:#f8fafc" title="White"></button>
                <button type="button" class="perf-swatch perf-text-swatch" data-color="#4ade80" style="--sw:#4ade80" title="Mint Green"></button>
                <button type="button" class="perf-swatch perf-text-swatch" data-color="#94a3b8" style="--sw:#94a3b8" title="Soft Slate"></button>
                <label class="perf-color-custom" title="Custom Text Color">
                  <span>🎨</span>
                  <input type="color" id="perf_textColorPicker" value="#f472b6" />
                </label>
              </div>
            </div>

            <div class="perf-group">
              <label>Label Color</label>
              <div class="perf-color-panel">
                <button type="button" class="perf-swatch perf-label-swatch" data-color="#fbbf24" style="--sw:#fbbf24" title="Warm Amber"></button>
                <button type="button" class="perf-swatch perf-label-swatch" data-color="#4ade80" style="--sw:#4ade80" title="Mint Green"></button>
                <button type="button" class="perf-swatch perf-label-swatch" data-color="#f8fafc" style="--sw:#f8fafc" title="Pure White"></button>
                <button type="button" class="perf-swatch perf-label-swatch" data-color="#f87171" style="--sw:#f87171" title="Coral Red"></button>
                <label class="perf-color-custom" title="Custom Label Color">
                  <span>🎨</span>
                  <input type="color" id="perf_labelColorPicker" value="#fbbf24" />
                </label>
              </div>
            </div>

            <div class="perf-group">
              <label>Auto-Scroll</label>
              <div class="seg perf-scroll-seg" title="Auto-Scroll (Space to toggle)">
                <button class="btn tiny perf-scroll-toggle" id="perf_scrollToggle">▶ Scroll</button>
                <button class="btn tiny" id="perf_scrollDown">−</button>
                <button class="btn tiny" id="perf_scrollSpeed" disabled>3x</button>
                <button class="btn tiny" id="perf_scrollUp">＋</button>
              </div>
            </div>
          </div>

          <!-- FULL SCREEN KANAN -->
          <div class="perf-group perf-group-right">
            <label>Stage</label>
            <div id="perf_row_bottom">
              <button id="perf_full" class="btn tiny">⛶ Full Screen</button>
            </div>
          </div>
        </div>
      </div>

      <div id="perf_stage" class="card">
        <div class="perf-stage-head">
          <h2 id="perf_meta" style="margin:0;font-size:16px;font-weight:700;"></h2>
        </div>
        <pre id="perf_area"></pre>
      </div>

      <!-- KONTROL FLOATING SAAT FULL SCREEN -->
      <div class="perf-imm-dock">
        <button id="perf_immScroll" class="btn tiny">▶ Scroll</button>
        <button id="perf_exitImm" class="btn tiny">↩ Exit</button>
      </div>
    `;const t=document.getElementById("perf_area"),n=document.getElementById("perf_meta"),i=document.getElementById("perf_tSteps"),o=document.getElementById("perf_accSharp"),a=document.getElementById("perf_accFlat"),l=document.getElementById("perf_scrollToggle"),b=document.getElementById("perf_immScroll"),d=document.getElementById("perf_scrollSpeed"),c=document.getElementById("perf_textColorPicker"),u=[...e.querySelectorAll(".perf-text-swatch")],g=document.getElementById("perf_labelColorPicker"),S=[...e.querySelectorAll(".perf-label-swatch")];let C=(localStorage.getItem("cv_perf_acc")||"sharp")==="sharp",w=parseInt(localStorage.getItem("cv_perf_steps")||"0",10)||0,v=parseInt(localStorage.getItem("cv_perf_font")||"28",10)||28,L=localStorage.getItem("cv_perf_text_color")||"#f472b6",x=localStorage.getItem("cv_perf_label_color")||"#fbbf24";function j(p){L=p||"#f472b6",localStorage.setItem("cv_perf_text_color",L),document.documentElement.style.setProperty("--perf-text-color",L),c&&/^#[0-9a-f]{6}$/i.test(L)&&(c.value=L),u.forEach(h=>{h.classList.toggle("active",(h.dataset.color||"").toLowerCase()===L.toLowerCase())})}function G(p){x=p||"#fbbf24",localStorage.setItem("cv_perf_label_color",x),document.documentElement.style.setProperty("--perf-label-color",x),g&&/^#[0-9a-f]{6}$/i.test(x)&&(g.value=x),S.forEach(h=>{h.classList.toggle("active",(h.dataset.color||"").toLowerCase()===x.toLowerCase())})}u.forEach(p=>{p.addEventListener("click",()=>j(p.dataset.color))}),c==null||c.addEventListener("input",p=>j(p.target.value)),S.forEach(p=>{p.addEventListener("click",()=>G(p.dataset.color))}),g==null||g.addEventListener("input",p=>G(p.target.value));let A=!1,I=Math.min(10,Math.max(1,parseInt(localStorage.getItem("cv_perf_speed")||"3",10)||3)),N=null,T=0,$=0,K=0;function F(){d&&(d.textContent=`${I}x`);const p=A?"❚❚ Pause":"▶ Scroll";l&&(l.textContent=p,l.classList.toggle("is-scrolling",A)),b&&(b.textContent=p,b.classList.toggle("is-scrolling",A))}function D(){A=!1,N&&(cancelAnimationFrame(N),N=null),T=0,$=0,F()}function V(p){if(!A)return;T||(T=p);const h=Math.min(100,p-T);if(T=p,p>=K){const U=I*12;if($+=U*h/1e3,$>=1){const se=Math.floor($);if($-=se,window.scrollBy(0,se),window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2){D();return}}}N=requestAnimationFrame(V)}function Q(){A||(A=!0,T=0,$=0,F(),N=requestAnimationFrame(V))}function q(){A?D():Q()}const J=()=>{A&&(K=performance.now()+1400)};window.addEventListener("wheel",J,{passive:!0}),window.addEventListener("touchstart",J,{passive:!0}),l==null||l.addEventListener("click",q),b==null||b.addEventListener("click",q),(_=document.getElementById("perf_scrollDown"))==null||_.addEventListener("click",()=>{I=Math.max(1,I-1),localStorage.setItem("cv_perf_speed",String(I)),F()}),(k=document.getElementById("perf_scrollUp"))==null||k.addEventListener("click",()=>{I=Math.min(10,I+1),localStorage.setItem("cv_perf_speed",String(I)),F()});function m(){const p=(localStorage.getItem("cv_perf_raw")||"").trim(),h=JSON.parse(localStorage.getItem("cv_perf_meta")||"null");if(n&&(n.textContent=h?`${h.title||"(Untitled)"} • Key: ${h.key||"C"} • Beat: ${h.beat===6?"6/8":`${h.beat||4}/4`}`:""),!p){t.innerHTML='<span class="teks-line">No content loaded.</span>';return}const U=Mt(Ft(p),w,C);t.innerHTML=Rt(U),document.documentElement.style.setProperty("--font-perf",`${v}px`),i.textContent=String(w),o.classList.toggle("active",C),a.classList.toggle("active",!C),j(L),G(x),F()}document.getElementById("perf_tDown").addEventListener("click",()=>{w--,m()}),document.getElementById("perf_tUp").addEventListener("click",()=>{w++,m()}),o.addEventListener("click",()=>{C=!0,m()}),a.addEventListener("click",()=>{C=!1,m()}),document.getElementById("perf_fontSmall").addEventListener("click",()=>{v=Math.max(12,v-2),m()}),document.getElementById("perf_fontBig").addEventListener("click",()=>{v=Math.min(72,v+2),m()}),document.getElementById("perf_fontReset").addEventListener("click",()=>{v=28,w=0,C=!0,j("#f472b6"),G("#fbbf24"),D(),window.scrollTo({top:0,behavior:"smooth"}),m()}),document.getElementById("perf_backLib").addEventListener("click",()=>{D(),z("lib")}),document.getElementById("perf_backEd").addEventListener("click",()=>{D();const p=localStorage.getItem("cv_perf_id")||"",h=P();p&&h[p]&&localStorage.setItem("cv_edit_id",p),z("ed")}),document.getElementById("perf_full").addEventListener("click",()=>{var p,h;document.body.classList.add("onlyText"),(h=(p=document.documentElement).requestFullscreen)==null||h.call(p).catch(()=>{})}),document.getElementById("perf_exitImm").addEventListener("click",()=>{var p;(p=document.exitFullscreen)==null||p.call(document).catch(()=>{}),document.body.classList.remove("onlyText")}),window.addEventListener("keydown",p=>{var U;e&&e.offsetParent!==null&&(["INPUT","TEXTAREA","SELECT"].includes((U=document.activeElement)==null?void 0:U.tagName)||(p.code==="Space"?(p.preventDefault(),q()):p.key==="ArrowUp"?(p.preventDefault(),I=Math.min(10,I+1),localStorage.setItem("cv_perf_speed",String(I)),F()):p.key==="ArrowDown"?(p.preventDefault(),I=Math.max(1,I-1),localStorage.setItem("cv_perf_speed",String(I)),F()):p.key==="Escape"&&document.body.classList.contains("onlyText")&&document.body.classList.remove("onlyText")))}),m(),window.addEventListener("cv:view",p=>{var h;((h=p.detail)==null?void 0:h.name)==="perf"?(D(),window.scrollTo(0,0),m()):D()})})}const tt="https://mulfiethea--chordyv-ace-studio-fastapi-app.us-east.modal.run";function Ut(){var i;localStorage.getItem("cv_web_pro")==="1"&&!Z()&&he({orderId:"LEGACY_PRO"});const e=()=>{const o=Z();window.cvIsPro=o;const a=document.getElementById("cv_btnUpgrade"),l=document.getElementById("cv_proStatus");if(o)a&&(a.style.display="none"),l&&(l.textContent="Pro User ✨");else if(a&&(a.style.display=""),l){const b=we();l.textContent=`Free (${b}/5 saves left)`}},t=async()=>{const o=localStorage.getItem("cv_session_token")||localStorage.getItem("session_token")||localStorage.getItem("cv_google_token")||"";if(!o){f("Silakan Sign In dengan akun Google terlebih dahulu di menu kiri.","warning");return}if(!window.snap){f("Sistem pembayaran Midtrans belum siap. Silakan refresh halaman.","error");return}f("Menyiapkan pembayaran...","info");try{const a=await fetch(`${tt}/billing/create-transaction`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${o}`},body:JSON.stringify({package_id:"web_pro"})}),l=await a.json();if(!a.ok||!l.snap_token)throw new Error(l.detail||"Gagal membuat transaksi.");window.snap.pay(l.snap_token,{onSuccess:()=>{he({orderId:l.order_id})},onPending:()=>{f("Menunggu pembayaran selesai. Setelah transfer berhasil, status Pro akan aktif.","info")},onError:()=>{f("Pembayaran gagal atau dibatalkan.","error")},onClose:()=>{}})}catch(a){f(a.message||"Gagal menghubungi server pembayaran.","error")}};window.showUpgradeModal=(o="")=>{pe(o)},(i=document.getElementById("cv_btnUpgrade"))==null||i.addEventListener("click",()=>{pe()}),(()=>{const o=document.getElementById("googleBtn"),a=document.getElementById("googleLogoutBtn");if(!o)return;const l=()=>{const d=localStorage.getItem("cv_session_token"),c=localStorage.getItem("cv_user_email");d&&c?(o.style.display="none",a&&(a.style.display="",a.textContent=`Sign out (${c})`)):(o.style.display="",a&&(a.style.display="none"))};a==null||a.addEventListener("click",()=>{localStorage.removeItem("cv_session_token"),localStorage.removeItem("cv_user_email"),l(),f("Signed out.","info")});const b=()=>{var d,c;if(!((c=(d=window.google)==null?void 0:d.accounts)!=null&&c.id)){setTimeout(b,300);return}window.google.accounts.id.initialize({client_id:"61933969611-cp1rdv7uouaessk4k0sl4luq0bosmktg.apps.googleusercontent.com",callback:async u=>{try{const g=await fetch(`${tt}/auth/google`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({credential:u.credential})}),S=await g.json();if(!g.ok||!S.session_token)throw new Error(S.detail||"Login gagal");localStorage.setItem("cv_session_token",S.session_token),localStorage.setItem("cv_user_email",S.email),S.is_pro&&he({orderId:"MODAL_SYNC"}),l(),f(`Signed in as ${S.email}`,"success")}catch(g){f(g.message||"Gagal Sign In Google.","error")}}}),window.google.accounts.id.renderButton(o,{theme:"filled_black",size:"large",shape:"pill",width:280,text:"continue_with",logo_alignment:"center"}),l()};b()})(),window.addEventListener("cv:open-checkout",t),window.addEventListener("cv:billing-changed",e),e()}$t();Ot();Pt();function nt(){wt(),Dt(),Ut(),vt()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",nt):nt();
