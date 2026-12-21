import { loadDB, saveDB, loadFolders, saveFolders } from './storage.js';

export function cvToast(msg, type = 'info', dur = 2200) {
  const el = document.getElementById('cv_toast');
  if (!el) return;
  el.className = `cv-toast show ${type}`;
  el.textContent = msg;
  clearTimeout(window.__cvtt);
  window.__cvtt = setTimeout(() => el.classList.remove('show'), dur);
}

let modalResolver = null;

function openDialog({ msg = '', showInput = true, def = '' }) {
  const modal = document.getElementById('cv_modal');
  const msgEl = document.getElementById('cv_modalMsg');
  const inputEl = document.getElementById('cv_modalInput');
  const okBtn = document.getElementById('cv_modalOk');

  msgEl.textContent = msg;
  inputEl.style.display = showInput ? 'block' : 'none';
  inputEl.value = def ?? '';
  modal.style.display = 'flex';
  modal.setAttribute('aria-hidden', 'false');

  setTimeout(() => (showInput ? inputEl.focus() : okBtn.focus()), 40);
}

function closeDialog() {
  const modal = document.getElementById('cv_modal');
  modal.style.display = 'none';
  modal.setAttribute('aria-hidden', 'true');
}

export function cvPrompt(msg, def = '') {
  return new Promise((resolve) => {
    modalResolver = resolve;
    openDialog({ msg, showInput: true, def });
  });
}

export function cvConfirm(msg) {
  return new Promise((resolve) => {
    modalResolver = resolve;
    openDialog({ msg, showInput: false });
  });
}

/* ==================== DRAWER KIRI & KANAN ==================== */
function initDrawers() {
  const btnHamb = document.getElementById('cv_btnHamburger');
  const btnGear = document.getElementById('cv_btnSettings');
  const left = document.getElementById('cv_drawerLeft');
  const right = document.getElementById('cv_drawerRight');
  const back = document.getElementById('cv_backdrop');
  const closeL = document.getElementById('cv_closeLeft');
  const closeR = document.getElementById('cv_closeRight');

  const toggleFabs = (hide) => {
    document.querySelectorAll('.cv-fab, .libfab-wrap').forEach((el) => {
      el.style.visibility = hide ? 'hidden' : '';
      el.style.pointerEvents = hide ? 'none' : '';
    });
  };

  function openDrawer(drawer) {
    if (!drawer) return;
    drawer.hidden = false;
    if (back) {
      back.hidden = false;
      requestAnimationFrame(() => back.classList.add('show'));
    }
    toggleFabs(true);
    requestAnimationFrame(() => drawer.classList.add('open'));
  }

  function closeAll() {
    [left, right].forEach((d) => {
      if (d && !d.hidden) {
        d.classList.remove('open');
        setTimeout(() => { d.hidden = true; }, 250);
      }
    });
    if (back && !back.hidden) {
      back.classList.remove('show');
      setTimeout(() => { back.hidden = true; }, 250);
    }
    toggleFabs(false);
  }

  btnHamb?.addEventListener('click', () => openDrawer(left));
  btnGear?.addEventListener('click', () => openDrawer(right));
  closeL?.addEventListener('click', closeAll);
  closeR?.addEventListener('click', closeAll);
  back?.addEventListener('click', closeAll);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}

/* ==================== TEMA (LIGHT / NAVY) ==================== */
function initTheme() {
  const THEME_KEY = 'cv_theme';
  const current = localStorage.getItem(THEME_KEY) || 'navy';

  const applyTheme = (val) => {
    document.body.classList.toggle('theme-navy', val === 'navy');
  };

  applyTheme(current);

  document.querySelectorAll('input[name="cv_theme"]').forEach((radio) => {
    radio.checked = radio.value === current;
    radio.addEventListener('change', () => {
      const val = radio.value === 'navy' ? 'navy' : 'white';
      localStorage.setItem(THEME_KEY, val);
      applyTheme(val);
    });
  });
}

/* ==================== USER GUIDE MODAL ==================== */
function initHelpModal() {
  const btnHelp = document.getElementById('cv_btnHelp');
  btnHelp?.addEventListener('click', () => {
    let modal = document.getElementById('cv_helpModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'cv_helpModal';
      modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.78);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;z-index:100000;padding:16px;';
      modal.innerHTML = `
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
          <pre style="background:var(--chip);padding:12px;border-radius:12px;font-size:12.5px;overflow-x:auto;border:1px solid var(--border);">[Intro]\nG . . . | Cmaj7 . . . | Bm . . . | D . . . |\n\n[Verse]\nG          Cmaj7\nLirik lagu ditulis di bawah chord</pre>
          <div style="text-align:right;margin-top:16px;">
            <button id="cv_closeHelp" style="background:var(--accent-deep);color:#fff;border:none;padding:8px 18px;border-radius:999px;font-weight:700;cursor:pointer;">Close</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      modal.querySelector('#cv_closeHelp').addEventListener('click', () => {
        modal.style.display = 'none';
      });
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
      });
    }
    modal.style.display = 'flex';
  });
}

/* ==================== EXPORT & IMPORT JSON ==================== */
function initDataBackup() {
  const btnEx = document.getElementById('cv_btnExport');
  const btnIm = document.getElementById('cv_btnImport');
  const fileInput = document.getElementById('cv_importFile');

  btnEx?.addEventListener('click', () => {
    const payload = { songs: loadDB(), folders: loadFolders() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'chordyv_backup.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    cvToast('Backup exported.', 'success');
  });

  btnIm?.addEventListener('click', () => fileInput?.click());

  fileInput?.addEventListener('change', async () => {
    const f = fileInput.files?.[0];
    if (!f) return;
    try {
      const obj = JSON.parse(await f.text());
      const db = loadDB();
      const folders = loadFolders();

      (obj.folders || []).forEach((name) => {
        if (name && !folders.includes(name)) folders.push(name);
      });
      saveFolders(folders);

      for (const [id, song] of Object.entries(obj.songs || {})) {
        if (!db[id]) {
          db[id] = song;
        } else {
          const act = await cvPrompt(`Conflict: "${song.title || '(Untitled)'}"\nKetik: o=overwrite, k=keep both, s=skip`, 'k');
          if (act === 'o') db[id] = song;
          else if (act === 'k') db['s_' + Math.random().toString(36).slice(2, 9)] = song;
        }
      }

      saveDB(db);
      window.dispatchEvent(new CustomEvent('cv:view', { detail: { name: 'lib' } }));
      cvToast('Import completed.', 'success');
    } catch {
      cvToast('Invalid JSON file.', 'error');
    } finally {
      fileInput.value = '';
    }
  });
}

/* ==================== 3D HARDWARE FILTER PICKER ==================== */
let activeFilterSelect = null;

export function cvOpenFilter(selectEl) {
  if (!selectEl) return;
  activeFilterSelect = selectEl;

  const modal = document.getElementById('cvFilterModal');
  const list = document.getElementById('cvFilterList');
  const title = document.getElementById('cvFilterTitle');
  if (!modal || !list || !title) return;

  const titleText = selectEl.dataset.title ||
    selectEl.id.replace('lib_', '').replace('ed_', '').toUpperCase();
  title.textContent = titleText;
  list.innerHTML = '';

  const isKey = selectEl.id === 'lib_key' || selectEl.id === 'ed_key' || titleText === 'KEY';
  list.className = isKey ? 'cv-key-grid-mode' : 'cv-rack-list-mode';

  [...selectEl.options].forEach((opt) => {
    const btn = document.createElement('button');
    btn.type = 'button';

    if (isKey) {
      btn.className = 'cv-key-pad-btn' + (opt.value === selectEl.value ? ' selected' : '');
      btn.textContent = opt.textContent;
    } else {
      btn.className = 'cv-rack-item-btn' + (opt.value === selectEl.value ? ' selected' : '');
      btn.innerHTML = `<span>${opt.textContent}</span><span class="cv-rack-tag">SET</span>`;
    }

    btn.addEventListener('click', () => {
      selectEl.value = opt.value;
      selectEl.dispatchEvent(new Event('change'));
      setTimeout(cvCloseFilter, 110);
    });

    list.appendChild(btn);
  });

  modal.classList.remove('hidden');
}

export function cvCloseFilter() {
  document.getElementById('cvFilterModal')?.classList.add('hidden');
  activeFilterSelect = null;
}

function initFilterPicker() {
  const modal = document.getElementById('cvFilterModal');
  document.getElementById('cvFilterCloseX')?.addEventListener('click', cvCloseFilter);
  document.getElementById('cvFilterDone')?.addEventListener('click', cvCloseFilter);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) cvCloseFilter();
  });

  ['mousedown', 'pointerdown', 'click'].forEach((evt) => {
    document.addEventListener(evt, (e) => {
      const sel = e.target.closest('#lib_key, #lib_beat, #lib_folder');
      if (!sel) return;
      e.preventDefault();
      e.stopPropagation();
      if (evt === 'mousedown' || evt === 'pointerdown') {
        cvOpenFilter(sel);
      }
    }, true);
  });
}

/* ==================== INIT UTAMA ==================== */
export function initUI() {
  const modal = document.getElementById('cv_modal');
  const inputEl = document.getElementById('cv_modalInput');
  const okBtn = document.getElementById('cv_modalOk');
  const cancelBtn = document.getElementById('cv_modalCancel');

  okBtn?.addEventListener('click', () => {
    if (!modalResolver) return;
    const val = inputEl.style.display !== 'none' ? inputEl.value.trim() : true;
    const r = modalResolver;
    modalResolver = null;
    closeDialog();
    r(val);
  });

  cancelBtn?.addEventListener('click', () => {
    if (!modalResolver) return;
    const r = modalResolver;
    modalResolver = null;
    closeDialog();
    r(inputEl.style.display !== 'none' ? null : false);
  });

  modal?.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); cancelBtn.click(); }
    if (e.key === 'Enter') { e.preventDefault(); okBtn.click(); }
  });

  initDrawers();
  initTheme();
  initHelpModal();
  initDataBackup();
  initFilterPicker();
}

window.cvToast = cvToast;
window.cvPrompt = cvPrompt;
window.cvConfirm = cvConfirm;
window.cvOpenFilter = cvOpenFilter;
window.cvCloseFilter = cvCloseFilter;