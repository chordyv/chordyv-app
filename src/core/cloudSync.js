import { loadDB, saveDB } from './storage.js';
import { cvToast, cvConfirm } from './ui.js';
import { requireProFeature } from './billing.js';

const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.file';
const BACKUP_FILENAME = 'chordyv-backup.json';
const DRIVE_FILE_ID_KEY = 'cv_gdrive_file_id';

let gisLoaded = false;
let tokenClient = null;
let accessToken = null;

// ==================== 1. LOCAL EXPORT & IMPORT (.JSON) ====================

export function buildBackupPayload() {
  const songs = loadDB();
  return {
    app: 'ChordyV',
    version: 1,
    exportedAt: new Date().toISOString(),
    songCount: Object.keys(songs).length,
    songs
  };
}

export function exportSongsToFile() {
  if (!requireProFeature('JSON Export & Import')) return;

  const payload = buildBackupPayload();
  if (payload.songCount === 0) {
    cvToast('Library masih kosong, belum ada lagu untuk di-export.', 'error');
    return;
  }

  const dateStr = new Date().toISOString().slice(0, 10);
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = `ChordyV-Backup-${dateStr}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);

  cvToast(`Exported ${payload.songCount} songs.`, 'success');
}

export async function mergeImportedSongs(rawText, onDone) {
  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    cvToast('Format file backup tidak valid (bukan JSON).', 'error');
    return;
  }

  const incomingSongs = parsed?.songs && typeof parsed.songs === 'object'
    ? parsed.songs
    : (parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null);

  if (!incomingSongs) {
    cvToast('Data lagu tidak ditemukan di dalam file.', 'error');
    return;
  }

  const entries = Object.entries(incomingSongs).filter(
    ([, val]) => val && typeof val === 'object' && typeof val.raw === 'string'
  );

  if (entries.length === 0) {
    cvToast('Tidak ada lagu valid di dalam file backup.', 'error');
    return;
  }

  const currentDb = loadDB();
  let added = 0;
  let updated = 0;

  for (const [id, song] of entries) {
    if (currentDb[id]) updated++;
    else added++;

    currentDb[id] = {
      title: String(song.title || '(Untitled)'),
      key: String(song.key || 'C'),
      beat: Number(song.beat) || 4,
      folder: String(song.folder || ''),
      raw: String(song.raw || '')
    };
  }

  saveDB(currentDb);
  cvToast(`Import selesai: ${added} lagu baru, ${updated} diperbarui.`, 'success');
  onDone?.(currentDb);
}

export function triggerImportFilePicker(onDone) {
  if (!requireProFeature('JSON Export & Import')) return;

  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json,application/json';
  input.onchange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    await mergeImportedSongs(text, onDone);
  };
  input.click();
}

// ==================== 2. GOOGLE DRIVE SYNC (drive.file) ====================

function loadGoogleIdentityScript() {
  if (window.google?.accounts?.oauth2) {
    gisLoaded = true;
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    let s = document.querySelector('script[src*="accounts.google.com/gsi/client"]');
    if (!s) {
      s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client';
      s.async = true;
      s.defer = true;
      document.head.appendChild(s);
    }

    const start = Date.now();
    const timer = setInterval(() => {
      if (window.google?.accounts?.oauth2) {
        clearInterval(timer);
        gisLoaded = true;
        resolve();
      } else if (Date.now() - start > 8000) {
        clearInterval(timer);
        reject(new Error('Google Identity Services gagal dimuat. Cek koneksi internet.'));
      }
    }, 100);
  });
}

async function requestDriveAccessToken(clientId) {
  if (!clientId) {
    throw new Error('VITE_GOOGLE_CLIENT_ID belum terbaca. Pastikan file .env sudah di-save & restart Vite.');
  }
  cvToast('Membuka login Google Drive...', 'info');
  await loadGoogleIdentityScript();

  return new Promise((resolve, reject) => {
    tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: DRIVE_SCOPE,
      callback: (resp) => {
        if (resp.error) {
          reject(new Error(resp.error_description || resp.error));
          return;
        }
        accessToken = resp.access_token;
        resolve(accessToken);
      },
      error_callback: (err) => {
        reject(new Error(err?.message || 'Pop-up login Google diblokir atau ditutup.'));
      }
    });
    tokenClient.requestAccessToken({ prompt: accessToken ? '' : 'consent' });
  });
}

async function findExistingBackupFileId(token) {
  const cachedId = localStorage.getItem(DRIVE_FILE_ID_KEY);
  if (cachedId) {
    const check = await fetch(
      `https://www.googleapis.com/drive/v3/files/${cachedId}?fields=id,trashed`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    if (check.ok) {
      const meta = await check.json();
      if (!meta.trashed) return meta.id;
    }
    localStorage.removeItem(DRIVE_FILE_ID_KEY);
  }

  const q = encodeURIComponent(`name='${BACKUP_FILENAME}' and trashed=false`);
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=${q}&spaces=drive&fields=files(id,name,modifiedTime)`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  if (!res.ok) return null;
  const data = await res.json();
  const found = data.files?.[0]?.id || null;
  if (found) localStorage.setItem(DRIVE_FILE_ID_KEY, found);
  return found;
}

export async function backupToGoogleDrive(clientId) {
  if (!requireProFeature('Google Drive Sync')) return;

  try {
    const payload = buildBackupPayload();
    if (payload.songCount === 0) {
      cvToast('Library masih kosong, tidak ada yang di-backup.', 'error');
      return;
    }

    const token = await requestDriveAccessToken(clientId);
    const existingId = await findExistingBackupFileId(token);

    const metadata = {
      name: BACKUP_FILENAME,
      mimeType: 'application/json'
    };

    const boundary = '-------chordyv_multipart_boundary';
    const body =
      `--${boundary}\r\n` +
      `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
      `${JSON.stringify(metadata)}\r\n` +
      `--${boundary}\r\n` +
      `Content-Type: application/json\r\n\r\n` +
      `${JSON.stringify(payload, null, 2)}\r\n` +
      `--${boundary}--`;

    const endpoint = existingId
      ? `https://www.googleapis.com/upload/drive/v3/files/${existingId}?uploadType=multipart`
      : `https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart`;

    const res = await fetch(endpoint, {
      method: existingId ? 'PATCH' : 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': `multipart/related; boundary=${boundary}`
      },
      body
    });

    if (!res.ok) {
      throw new Error(`Drive upload gagal (${res.status})`);
    }

    const saved = await res.json();
    if (saved.id) localStorage.setItem(DRIVE_FILE_ID_KEY, saved.id);
    localStorage.setItem('cv_last_drive_sync', new Date().toISOString());
    cvToast(`Backup sukses ke Google Drive (${payload.songCount} lagu).`, 'success');
  } catch (err) {
    cvToast(err.message || 'Gagal backup ke Google Drive.', 'error');
  }
}

export async function restoreFromGoogleDrive(clientId, onDone) {
  if (!requireProFeature('Google Drive Sync')) return;

  try {
    const token = await requestDriveAccessToken(clientId);
    const fileId = await findExistingBackupFileId(token);

    if (!fileId) {
      cvToast('File backup ChordyV belum ditemukan di Google Drive.', 'error');
      return;
    }

    const ok = await cvConfirm('Ambil dan gabungkan data lagu dari Google Drive ke Library ini?');
    if (!ok) return;

    const res = await fetch(
      `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    if (!res.ok) {
      throw new Error(`Gagal mengunduh file dari Drive (${res.status})`);
    }

    const text = await res.text();
    await mergeImportedSongs(text, onDone);
  } catch (err) {
    cvToast(err.message || 'Gagal restore dari Google Drive.', 'error');
  }
}