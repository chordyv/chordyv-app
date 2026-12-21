import './styles/tokens.css';
import './styles/layout.css';
import './styles/library.css';
import './styles/editor.css';
import './styles/performance.css';

import { initRouter } from './core/router.js';
import { initUI } from './core/ui.js';
import { initLibrary } from './features/library.js';
import { initEditor } from './features/editor.js';
import { initKeyboard } from './features/keyboard.js';
import { initPerformance } from './features/performance.js';
import { initBilling } from './features/billing.js';

initLibrary();
initEditor();
initPerformance();

function boot() {
  initUI();
  initKeyboard();
  initBilling();
  initRouter();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}