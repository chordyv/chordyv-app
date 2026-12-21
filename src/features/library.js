import { loadDB, saveDB, loadFolders, saveFolders, escapeHtml } from '../core/storage.js';
import { onViewInit, switchView } from '../core/router.js';
import { cvToast, cvPrompt, cvConfirm } from '../core/ui.js';
import {
  exportSongsToFile,
  triggerImportFilePicker,
  backupToGoogleDrive,
  restoreFromGoogleDrive
} from '../core/cloudSync.js';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';

export function initLibrary() {
  onViewInit('lib', () => {
    const wrap = document.getElementById('libraryView');
    wrap.innerHTML = `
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
    `;

    // Navigasi Create Tools (Desktop & Mobile FAB)
    const openEditor = () => switchView('ed');
    const openNormalize = () => { window.location.href = '/normalize.html'; };
    const openVocal = () => { window.location.href = '/formlirik.html?mode=new'; };

    document.getElementById('lib_deskEditor')?.addEventListener('click', openEditor);
    document.getElementById('lib_deskNormalize')?.addEventListener('click', openNormalize);
    document.getElementById('lib_deskVocal')?.addEventListener('click', openVocal);

    const libFabWrap = wrap.querySelector('.libfab-wrap');
    const libFabMain = wrap.querySelector('#libfab-main');
    const libFabDim = wrap.querySelector('.libfab-dim');
    const closeFab = () => {
      libFabWrap?.classList.remove('open');
      libFabDim?.classList.remove('show');
    };

    libFabMain?.addEventListener('click', (e) => {
      e.stopPropagation();
      const opening = !libFabWrap.classList.contains('open');
      libFabWrap.classList.toggle('open', opening);
      libFabDim?.classList.toggle('show', opening);
    });

    wrap.querySelector('.libfab-editor')?.addEventListener('click', () => { closeFab(); openEditor(); });
    wrap.querySelector('.libfab-normalize')?.addEventListener('click', () => { closeFab(); openNormalize(); });
    wrap.querySelector('.libfab-vocal')?.addEventListener('click', () => { closeFab(); openVocal(); });
    libFabDim?.addEventListener('click', closeFab);

    let db = loadDB();
    let folders = loadFolders();
    let selectedIds = new Set();
    let isMultiSelect = false;
    let pressTimer = null;
    let isLongPress = false;
    let filterText = '';
    let filterFolder = 'Folders';
    let filterKey = 'Keys';
    let filterBeat = 'Beats';
    let lastTap = 0;
    let tappedId = null;

    const searchEl = document.getElementById('lib_search');
    const folderEl = document.getElementById('lib_folder');
    const folderListEl = document.getElementById('lib_folderList');
    const keyEl = document.getElementById('lib_key');
    const beatEl = document.getElementById('lib_beat');
    const tbodyEl = document.getElementById('lib_tbody');
    const counterEl = document.getElementById('lib_counter');
    const syncStatusEl = document.getElementById('lib_syncStatus');

    const btnOpen = document.getElementById('lib_btnOpen');
    const btnEdit = document.getElementById('lib_btnEdit');
    const btnMove = document.getElementById('lib_btnMove');
    const btnDelete = document.getElementById('lib_btnDelete');

    function updateSyncStatus() {
      if (!syncStatusEl) return;
      const iso = localStorage.getItem('cv_last_drive_sync');
      if (!iso) {
        syncStatusEl.textContent = 'Drive sync: Not backed up yet';
        return;
      }
      const d = new Date(iso);
      const formatted = Number.isNaN(d.getTime())
        ? iso
        : d.toLocaleString('id-ID', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
      syncStatusEl.textContent = `Last Drive sync: ${formatted}`;
    }

    const refreshAfterExternalSync = () => {
      db = loadDB();
      // Pastikan folder baru dari hasil import/restore ikut terdaftar di daftar folder
      const knownFolders = new Set(loadFolders());
      Object.values(db).forEach((s) => {
        if (s.folder && !knownFolders.has(s.folder)) {
          knownFolders.add(s.folder);
        }
      });
      folders = [...knownFolders];
      saveFolders(folders);

      selectedIds.clear();
      isMultiSelect = false;
      renderFilters();
      renderList();
      updateSyncStatus();
    };

    const handleExport = () => exportSongsToFile();
    const handleImport = () => triggerImportFilePicker(refreshAfterExternalSync);
    const handleDriveSave = async () => {
      await backupToGoogleDrive(GOOGLE_CLIENT_ID);
      updateSyncStatus();
    };
    const handleDriveRestore = () => restoreFromGoogleDrive(GOOGLE_CLIENT_ID, refreshAfterExternalSync);

    document.getElementById('lib_deskExport')?.addEventListener('click', handleExport);
    document.getElementById('lib_deskImport')?.addEventListener('click', handleImport);
    document.getElementById('lib_deskDriveSave')?.addEventListener('click', handleDriveSave);
    document.getElementById('lib_deskDriveLoad')?.addEventListener('click', handleDriveRestore);

    document.getElementById('lib_mobExport')?.addEventListener('click', handleExport);
    document.getElementById('lib_mobImport')?.addEventListener('click', handleImport);
    document.getElementById('lib_mobDriveSave')?.addEventListener('click', handleDriveSave);
    document.getElementById('lib_mobDriveLoad')?.addEventListener('click', handleDriveRestore);

    const displayBeat = (v) => {
      if (v == null) return '';
      if (typeof v === 'string' && v.includes('/')) return v;
      const n = parseInt(v, 10);
      return n === 6 ? '6/8' : `${n || 4}/4`;
    };

    const normalizeBeat = (v) => {
      if (v == null) return null;
      return parseInt(String(v).split('/')[0], 10) || null;
    };

    function renderFilters() {
      folderEl.innerHTML = ['Folders', ...folders].map((n) => `<option>${escapeHtml(n)}</option>`).join('');
      folderEl.value = filterFolder;
      keyEl.innerHTML = ['Keys', 'C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B']
        .map((k) => `<option>${k}</option>`).join('');
      keyEl.value = filterKey;
      beatEl.innerHTML = ['Beats', '2/4', '3/4', '4/4', '6/8'].map((b) => `<option>${b}</option>`).join('');
      beatEl.value = filterBeat;

      if (folderListEl) {
        const allSongs = Object.values(db);
        const counts = new Map();
        allSongs.forEach((s) => {
          if (s.folder) counts.set(s.folder, (counts.get(s.folder) || 0) + 1);
        });

        const rows = [
          { name: 'Folders', label: 'All Songs', count: allSongs.length },
          ...folders.map((f) => ({ name: f, label: f, count: counts.get(f) || 0 }))
        ];

        folderListEl.innerHTML = rows.map((item) => `
          <button type="button" class="lib-folder-item ${filterFolder === item.name ? 'active' : ''}" data-folder="${escapeHtml(item.name)}">
            <span class="lib-folder-name">${item.name === 'Folders' ? '▤' : '▸'} ${escapeHtml(item.label)}</span>
            <span class="lib-folder-badge">${item.count}</span>
          </button>
        `).join('');

        folderListEl.querySelectorAll('.lib-folder-item').forEach((btn) => {
          btn.addEventListener('click', () => {
            filterFolder = btn.dataset.folder || 'Folders';
            folderEl.value = filterFolder;
            renderFilters();
            renderList();
          });
        });
      }
    }

    function updateActions() {
      const count = selectedIds.size;
      const songTotal = Object.keys(db).length;
      const folderTotal = folders.length;
      btnOpen.disabled = count !== 1;
      btnEdit.disabled = count !== 1;
      btnMove.disabled = count === 0;
      btnDelete.disabled = count === 0;
      counterEl.textContent = count > 1
        ? `${count} songs selected`
        : `${songTotal} ${songTotal === 1 ? 'song' : 'songs'} • ${folderTotal} ${folderTotal === 1 ? 'folder' : 'folders'}`;
    }

    function openSong(id) {
      const s = db[id];
      if (!s) return;
      if (s.mode === 'lyrics') {
        localStorage.setItem('cv_lyrics_open_payload', JSON.stringify({ id, ...s }));
        window.location.href = `/formlirik.html?open=${encodeURIComponent(id)}&mode=preview`;
        return;
      }
      localStorage.setItem('cv_perf_raw', (s.raw || '').trim());
      localStorage.setItem('cv_perf_id', id);
      localStorage.setItem('cv_perf_meta', JSON.stringify({
        id,
        title: s.title || '(Untitled)',
        key: s.key || 'C',
        beat: s.beat || 4
      }));
      switchView('perf');
    }

    function renderList() {
      tbodyEl.innerHTML = '';
      const items = Object.entries(db)
        .map(([id, s]) => ({ ...s, id }))
        .filter((s) => {
          if (filterText && !(s.title || '').toLowerCase().includes(filterText)) return false;
          if (filterFolder !== 'Folders' && (s.folder || '') !== filterFolder) return false;
          if (filterKey !== 'Keys' && (s.key || '') !== filterKey) return false;
          if (filterBeat !== 'Beats' && normalizeBeat(filterBeat) !== normalizeBeat(s.beat)) return false;
          return true;
        })
        .sort((a, b) => (a.title || '').localeCompare(b.title || ''));

      items.forEach((song) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${escapeHtml(song.title || '(Untitled)')}</td>
          <td>${escapeHtml(song.key || '')}</td>
          <td>${escapeHtml(displayBeat(song.beat))}</td>
          <td>${escapeHtml(song.folder || '')}</td>
        `;
        if (selectedIds.has(song.id)) tr.classList.add('active');

        const startPress = () => {
          isLongPress = false;
          pressTimer = setTimeout(() => {
            isLongPress = true;
            isMultiSelect = true;
            selectedIds.has(song.id) ? selectedIds.delete(song.id) : selectedIds.add(song.id);
            tr.classList.toggle('active', selectedIds.has(song.id));
            updateActions();
          }, 450);
        };
        const cancelPress = () => clearTimeout(pressTimer);

        tr.addEventListener('mousedown', startPress);
        tr.addEventListener('touchstart', startPress, { passive: true });
        tr.addEventListener('mouseup', cancelPress);
        tr.addEventListener('touchend', cancelPress);

        tr.addEventListener('click', () => {
          if (isLongPress) return;
          if (isMultiSelect) {
            selectedIds.has(song.id) ? selectedIds.delete(song.id) : selectedIds.add(song.id);
            tr.classList.toggle('active', selectedIds.has(song.id));
            if (selectedIds.size === 0) isMultiSelect = false;
            updateActions();
          } else {
            const now = Date.now();
            if (now - lastTap < 320 && tappedId === song.id) {
              openSong(song.id);
              return;
            }
            lastTap = now;
            tappedId = song.id;
            [...tbodyEl.querySelectorAll('tr')].forEach((r) => r.classList.remove('active'));
            selectedIds.clear();
            selectedIds.add(song.id);
            tr.classList.add('active');
            updateActions();
          }
        });
        tbodyEl.appendChild(tr);
      });
      updateActions();
    }

    const handleAddFolder = async () => {
      const name = (await cvPrompt('Folder name?', '') || '').trim();
      if (!name || folders.includes(name)) return;
      folders.push(name);
      saveFolders(folders);
      renderFilters();
      updateActions();
    };

    const handleRenameFolder = async () => {
      if (!folders.length) return cvToast('No folders available.', 'info');
      const target = filterFolder !== 'Folders'
        ? filterFolder
        : await cvPrompt(`Folder to rename:\n(${folders.join(', ')})`, folders[0]);
      if (!target || !folders.includes(target)) return;

      const nextName = (await cvPrompt(`Rename "${target}" to:`, target) || '').trim();
      if (!nextName || nextName === target) return;
      if (folders.includes(nextName)) return cvToast('Folder name already exists.', 'error');

      folders = folders.map((f) => (f === target ? nextName : f));
      saveFolders(folders);

      Object.values(db).forEach((s) => {
        if (s.folder === target) s.folder = nextName;
      });
      saveDB(db);

      if (filterFolder === target) filterFolder = nextName;
      renderFilters();
      renderList();
      cvToast(`Renamed to "${nextName}".`, 'success');
    };

    const handleDeleteFolder = async () => {
      if (!folders.length) return cvToast('No folders available.', 'info');
      const target = filterFolder !== 'Folders'
        ? filterFolder
        : await cvPrompt(`Folder to delete:\n(${folders.join(', ')})`, folders[0]);
      if (!target || !folders.includes(target)) return;

      if (!(await cvConfirm(`Delete folder "${target}"? (Songs inside will remain ungrouped)`))) return;

      folders = folders.filter((f) => f !== target);
      saveFolders(folders);

      Object.values(db).forEach((s) => {
        if (s.folder === target) s.folder = '';
      });
      saveDB(db);

      if (filterFolder === target) filterFolder = 'Folders';
      renderFilters();
      renderList();
      cvToast(`Folder "${target}" deleted.`, 'success');
    };

    document.getElementById('lib_btnAddFolder')?.addEventListener('click', handleAddFolder);
    document.getElementById('lib_btnRenameFolder')?.addEventListener('click', handleRenameFolder);
    document.getElementById('lib_btnDeleteFolder')?.addEventListener('click', handleDeleteFolder);

    document.getElementById('lib_sideAdd')?.addEventListener('click', handleAddFolder);
    document.getElementById('lib_sideRename')?.addEventListener('click', handleRenameFolder);
    document.getElementById('lib_sideDelete')?.addEventListener('click', handleDeleteFolder);

    btnOpen.addEventListener('click', () => {
      const id = [...selectedIds][0];
      if (id) openSong(id);
    });

    btnEdit.addEventListener('click', () => {
      const id = [...selectedIds][0];
      if (!id) return;
      const s = db[id];
      if (s?.mode === 'lyrics') {
        localStorage.setItem('cv_lyrics_open_payload', JSON.stringify({ id, ...s }));
        window.location.href = `/formlirik.html?open=${encodeURIComponent(id)}&mode=edit`;
        return;
      }
      localStorage.setItem('cv_edit_id', id);
      switchView('ed');
    });

    btnMove.addEventListener('click', () => {
      if (!selectedIds.size) return;

      const applyMove = (targetFolder) => {
        selectedIds.forEach((id) => {
          if (db[id]) db[id].folder = targetFolder;
        });
        saveDB(db);
        selectedIds.clear();
        isMultiSelect = false;
        renderFilters();
        renderList();
        overlay.remove();
        cvToast(targetFolder ? `Moved to "${targetFolder}".` : 'Removed from folder.', 'success');
      };

      const firstSong = db[[...selectedIds][0]];
      const currentFolder = selectedIds.size === 1 ? (firstSong?.folder || '') : '';

      const overlay = document.createElement('div');
      overlay.className = 'cv-picker-backdrop';
      overlay.innerHTML = `
        <div class="cv-picker-box">
          <div class="cv-picker-title">Move ${selectedIds.size} song(s) to:</div>
          <div class="cv-picker-list">
            <button type="button" class="cv-picker-item ${currentFolder === '' ? 'current' : ''}" data-dest="">
              <span>— No Folder (Ungrouped)</span>
            </button>
            ${folders.map((f) => `
              <button type="button" class="cv-picker-item ${currentFolder === f ? 'current' : ''}" data-dest="${escapeHtml(f)}">
                <span>▸ ${escapeHtml(f)}</span>
                ${currentFolder === f ? '<small>Current</small>' : ''}
              </button>
            `).join('')}
          </div>
          <div class="cv-picker-footer">
            <button type="button" id="cv_pickNew" class="btn tiny">+ New Folder</button>
            <button type="button" id="cv_pickCancel" class="btn tiny">Cancel</button>
          </div>
        </div>
      `;

      document.body.appendChild(overlay);

      overlay.querySelectorAll('.cv-picker-item').forEach((btn) => {
        btn.addEventListener('click', () => applyMove(btn.dataset.dest || ''));
      });

      overlay.querySelector('#cv_pickNew')?.addEventListener('click', async () => {
        overlay.style.display = 'none';
        const name = (await cvPrompt('New folder name?', '') || '').trim();
        if (!name) {
          overlay.style.display = 'flex';
          return;
        }
        if (!folders.includes(name)) {
          folders.push(name);
          saveFolders(folders);
        }
        applyMove(name);
      });

      overlay.querySelector('#cv_pickCancel')?.addEventListener('click', () => overlay.remove());
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.remove();
      });
    });

    btnDelete.addEventListener('click', async () => {
      if (!selectedIds.size) return;
      if (!(await cvConfirm(`Delete ${selectedIds.size} selected song(s)?`))) return;
      selectedIds.forEach((id) => delete db[id]);
      saveDB(db);
      selectedIds.clear();
      isMultiSelect = false;
      renderFilters();
      renderList();
      cvToast('Deleted.');
    });

    searchEl.addEventListener('input', () => {
      filterText = searchEl.value.trim().toLowerCase();
      renderList();
    });
    folderEl.addEventListener('change', () => { filterFolder = folderEl.value; renderFilters(); renderList(); });
    keyEl.addEventListener('change', () => { filterKey = keyEl.value; renderList(); });
    beatEl.addEventListener('change', () => { filterBeat = beatEl.value; renderList(); });

    renderFilters();
    renderList();
    updateSyncStatus();

    window.addEventListener('cv:view', (e) => {
      if (e.detail?.name === 'lib') {
        db = loadDB();
        folders = loadFolders();
        renderFilters();
        renderList();
        updateSyncStatus();
      }
    });
  });
}