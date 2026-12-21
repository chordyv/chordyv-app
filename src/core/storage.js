const DB_KEY = 'cv_songs';
const FOLD_KEY = 'cv_folders';

export function loadDB() {
  try {
    return JSON.parse(localStorage.getItem(DB_KEY) || '{}');
  } catch {
    return {};
  }
}

export function saveDB(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

export function loadFolders() {
  try {
    return JSON.parse(localStorage.getItem(FOLD_KEY) || '[]');
  } catch {
    return [];
  }
}

export function saveFolders(folders) {
  localStorage.setItem(FOLD_KEY, JSON.stringify(folders));
}

export function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[m]));
}

// Ekspos ke window agar halaman eksternal / script legacy tetap kompatibel
window.cv_loadDB = loadDB;
window.cv_saveDB = saveDB;
window.cv_loadFolders = loadFolders;
window.cv_saveFolders = saveFolders;
window.cv_escapeHtml = escapeHtml;