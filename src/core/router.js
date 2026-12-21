const initializers = { ed: null, lib: null, perf: null };
const initialized = { ed: false, lib: false, perf: false };

export function onViewInit(name, fn) {
  initializers[name] = fn;
}

export function switchView(name, { push = true } = {}) {
  const header = document.getElementById('cv_header');
  const titleBar = document.getElementById('titleBar');
  const views = {
    ed: document.getElementById('editorView'),
    lib: document.getElementById('libraryView'),
    perf: document.getElementById('performanceView')
  };

  Object.values(views).forEach((v) => v?.classList.remove('active'));
  views[name]?.classList.add('active');

  if (titleBar) {
    const titles = {
      ed: 'ChordyV — Editor',
      lib: 'ChordyV — Library',
      perf: 'ChordyV — Performance'
    };
    titleBar.textContent = titles[name] || 'ChordyV';
  }

  if (header) {
    header.style.display = name === 'lib' ? 'block' : 'none';
  }

  if (!initialized[name] && typeof initializers[name] === 'function') {
    try {
      initializers[name]();
      initialized[name] = true;
    } catch (err) {
      console.error(`[Router] Init error on ${name}:`, err);
    }
  }

  if (push) {
    history.pushState({ screen: name }, '');
  }

  window.dispatchEvent(new CustomEvent('cv:view', { detail: { name } }));
  window.scrollTo({ top: 0, behavior: 'instant' });
}

export function initRouter() {
  history.replaceState({ screen: 'lib' }, '');
  window.addEventListener('popstate', (e) => {
    const screen = e.state?.screen;
    if (screen && initializers[screen] !== undefined) {
      switchView(screen, { push: false });
    }
  });
  switchView('lib', { push: false });
}

window.cv_onViewInit = onViewInit;
window.cv_switchView = switchView;