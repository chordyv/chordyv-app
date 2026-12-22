import { loadDB, saveDB } from '../core/storage.js';
import { onViewInit, switchView } from '../core/router.js';
import { cvToast, cvConfirm } from '../core/ui.js';
import { cvInsert } from './keyboard.js';
import {
  isPro,
  canUseEditorSave,
  recordFreeSave,
  getRemainingFreeSaves,
  MAX_FREE_SAVES
} from '../core/billing.js';

export function initEditor() {
  onViewInit('ed', () => {
    const wrap = document.getElementById('editorView');
    wrap.innerHTML = `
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
    `;

    let db = loadDB();
    let currentId = localStorage.getItem('cv_edit_id') || null;
    let beatPreset = 4;

    const titleEl = document.getElementById('ed_title');
    const keyEl = document.getElementById('ed_key');
    const contentEl = document.getElementById('ed_content');
    const keyTrigger = document.getElementById('ed_key_trigger');
    const keyLabel = document.getElementById('ed_key_label');

    // Update label tombol Save sesuai sisa kuota gratis (misal: Save (5/5))
    const syncSaveButtonLabel = () => {
      const label = isPro()
        ? 'Save'
        : `Save (${getRemainingFreeSaves()}/${MAX_FREE_SAVES})`;
      const deskSave = document.getElementById('ed_deskSave');
      const mobSave = document.getElementById('ed_btnSave');
      if (deskSave) deskSave.textContent = label;
      if (mobSave) mobSave.textContent = label;
    };
    syncSaveButtonLabel();
    window.addEventListener('cv:billing-changed', syncSaveButtonLabel);

    const NAT_KEYS = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
    keyEl.innerHTML = NAT_KEYS.map((k) => `<option>${k}</option>`).join('');
    keyEl.value = 'C';

    const beatButtons = [...wrap.querySelectorAll('.beat-group .preset-beat')];
    const normalizeBeat = (s) => parseInt(String(s || '4'), 10) || 4;

    const setBeatActive = (num) => {
      beatPreset = num || 4;
      beatButtons.forEach((x) => {
        const match = normalizeBeat(x.dataset.beat) === beatPreset;
        x.classList.toggle('is-selected', match);
        x.setAttribute('aria-pressed', match ? 'true' : 'false');
      });
    };

    keyTrigger?.addEventListener('click', (e) => {
      e.preventDefault();
      window.cvOpenFilter?.(keyEl);
    });

    keyEl.addEventListener('change', () => {
      if (keyLabel) keyLabel.textContent = keyEl.value;
    });

    function loadByIdIfAny() {
      db = loadDB();
      const temp = localStorage.getItem('cv_edit_temp');
      if (currentId && db[currentId]) {
        const s = db[currentId];
        titleEl.value = s.title || '';
        keyEl.value = s.key || 'C';
        if (keyLabel) keyLabel.textContent = keyEl.value;
        setBeatActive(normalizeBeat(s.beat));
        contentEl.value = s.raw || '';
      } else if (temp) {
        currentId = null;
        titleEl.value = '';
        keyEl.value = 'C';
        if (keyLabel) keyLabel.textContent = 'C';
        setBeatActive(4);
        contentEl.value = temp;
        localStorage.removeItem('cv_edit_temp');
      }
    }
    loadByIdIfAny();

    beatButtons.forEach((b) => {
      b.addEventListener('click', () => {
        setBeatActive(normalizeBeat(b.dataset.beat));
      });
    });

    function makeBar() {
      const n = beatPreset || 4;
      const s = contentEl.selectionStart ?? contentEl.value.length;
      const left = contentEl.value.slice(0, s);
      const before = left.slice(left.lastIndexOf('\n') + 1);
      const CHORD_AT_END = /(^|\s)([A-G](?:#|b|♯|♭)?(?:[^/\s.,…]*)(?:\/[A-G](?:#|b|♯|♭)?)?)\s*$/u;

      if (CHORD_AT_END.test(before)) {
        return ' ' + '. '.repeat(Math.max(0, n - 1)).trimEnd() + ' | ';
      }
      return ' ' + '. '.repeat(Math.max(1, n)).trimEnd() + ' | ';
    }
    window.cv_makeBar = makeBar;

    document.getElementById('ed_btnBar').addEventListener('click', () => cvInsert(makeBar()));
    document.getElementById('ed_btnRest').addEventListener('click', () => cvInsert(' - '));
    document.getElementById('ed_btnRepeat').addEventListener('click', () => cvInsert(' % '));
    document.getElementById('ed_btnSharp').addEventListener('click', () => cvInsert('#'));
    document.getElementById('ed_btnFlat').addEventListener('click', () => cvInsert('♭'));
    document.getElementById('ed_btnSlash').addEventListener('click', () => cvInsert(' / '));
    document.getElementById('ed_note_halfbeat').addEventListener('click', () => cvInsert('(♪)'));
    document.getElementById('ed_note_quarterbeat').addEventListener('click', () => cvInsert('(♬)'));

    const handleNewSong = async () => {
      const hasText = titleEl.value.trim() || contentEl.value.trim();
      if (hasText && !(await cvConfirm('Clear the editor for a new song?'))) return;
      currentId = null;
      localStorage.removeItem('cv_edit_id');
      titleEl.value = '';
      keyEl.value = 'C';
      if (keyLabel) keyLabel.textContent = 'C';
      setBeatActive(4);
      contentEl.value = '';
      titleEl.focus();
      cvToast('Ready for a new song.', 'info');
    };

    const handleSaveSong = () => {
      const title = (titleEl.value || '').trim();
      if (!title) {
        cvToast('Title is empty', 'error');
        return;
      }

      const latestDb = loadDB();
      const existingSong = currentId ? latestDb[currentId] : null;
      const isSameTitleEdit = Boolean(
        existingSong && existingSong.title.trim().toLowerCase() === title.toLowerCase()
      );

      // Kuota hanya berkurang kalau lagu baru atau judulnya diganti beda
      if (!isSameTitleEdit && !canUseEditorSave()) return;

      const id = isSameTitleEdit
        ? currentId
        : 's_' + Math.random().toString(36).slice(2, 9);

      latestDb[id] = {
        title,
        key: keyEl.value || 'C',
        beat: beatPreset || 4,
        folder: isSameTitleEdit ? (existingSong?.folder || '') : '',
        raw: contentEl.value || ''
      };
      saveDB(latestDb);
      currentId = id;
      localStorage.setItem('cv_edit_id', id);

      if (!isSameTitleEdit) {
        recordFreeSave();
      }
      syncSaveButtonLabel();

      if (isPro()) {
        cvToast(`Saved: ${title}`, 'success');
      } else if (isSameTitleEdit) {
        cvToast(`Updated: ${title}`, 'success');
      } else {
        const left = getRemainingFreeSaves();
        cvToast(`Saved: ${title} (${left}/${MAX_FREE_SAVES} free saves left)`, 'success');
      }
    };

    const handleOpenPerf = () => {
      const raw = (contentEl.value || '').trim();
      localStorage.setItem('cv_perf_raw', raw);
      if (currentId) localStorage.setItem('cv_perf_id', currentId);
      localStorage.setItem('cv_perf_meta', JSON.stringify({
        id: currentId || null,
        title: (titleEl.value || '').trim() || '(Untitled)',
        key: keyEl.value || 'C',
        beat: beatPreset || 4
      }));
      switchView('perf');
    };

    const handleBackLibrary = () => {
      const raw = (contentEl.value || '').trim();
      if (raw) localStorage.setItem('cv_edit_temp', raw);
      switchView('lib');
    };

    const handleOpenNormalize = () => {
      window.location.href = '/normalize.html';
    };

    document.getElementById('ed_btnNew')?.addEventListener('click', handleNewSong);
    document.getElementById('ed_btnSave')?.addEventListener('click', handleSaveSong);
    document.getElementById('ed_btnPerf')?.addEventListener('click', handleOpenPerf);
    document.getElementById('ed_btnLibrary')?.addEventListener('click', handleBackLibrary);
    document.getElementById('cv_btnNormalize')?.addEventListener('click', handleOpenNormalize);

    document.getElementById('ed_deskNew')?.addEventListener('click', handleNewSong);
    document.getElementById('ed_deskSave')?.addEventListener('click', handleSaveSong);
    document.getElementById('ed_deskPerf')?.addEventListener('click', handleOpenPerf);
    document.getElementById('ed_deskLibrary')?.addEventListener('click', handleBackLibrary);
    document.getElementById('ed_deskNormalize')?.addEventListener('click', handleOpenNormalize);

    window.addEventListener('cv:view', (e) => {
      if (e.detail?.name === 'ed') {
        syncSaveButtonLabel();
        const id = localStorage.getItem('cv_edit_id');
        if (id && id !== currentId) {
          currentId = id;
          loadByIdIfAny();
        } else if (!id && currentId) {
          currentId = null;
          titleEl.value = '';
          keyEl.value = 'C';
          if (keyLabel) keyLabel.textContent = 'C';
          setBeatActive(4);
          contentEl.value = '';
        }
      }
    });
  });

  const applyIncoming = () => {
    let incoming = localStorage.getItem('chordyv:incoming');

    // Cek kiriman dari ace.chordyv.com lewat URL hash (#import=...)
    const hash = window.location.hash;
    if (!incoming && hash && hash.startsWith('#import=')) {
      try {
        const encoded = hash.slice('#import='.length);
        incoming = decodeURIComponent(escape(atob(encoded)));
        // Bersihkan hash di address bar biar nggak ke-import ulang saat refresh
        history.replaceState(null, '', window.location.pathname + window.location.search);
      } catch (err) {
        console.error('Gagal decode chord dari ACE Studio:', err);
      }
    }

    if (!incoming) return;
    switchView('ed');
    setTimeout(() => {
      const editor = document.getElementById('ed_content');
      if (editor) {
        editor.value = incoming;
        editor.focus();
        localStorage.removeItem('chordyv:incoming');
      }
    }, 50);
  };
  window.addEventListener('load', applyIncoming);
  window.addEventListener('pageshow', applyIncoming);