let caret = { s: 0, e: 0, scroll: 0 };

function getEditor() {
  return document.getElementById('ed_content');
}

function remember(ed) {
  ed = ed || getEditor();
  if (!ed) return;
  if (typeof ed.selectionStart === 'number') {
    caret.s = ed.selectionStart;
    caret.e = ed.selectionEnd;
  }
  caret.scroll = ed.scrollTop || 0;
}

export function cvInsert(text) {
  const ed = getEditor();
  if (!ed) return;
  ed.focus({ preventScroll: true });
  const s = typeof ed.selectionStart === 'number' ? ed.selectionStart : caret.s;
  const e = typeof ed.selectionEnd === 'number' ? ed.selectionEnd : caret.e;
  const before = ed.value.slice(0, s);
  const after = ed.value.slice(e);
  ed.value = before + String(text) + after;
  const pos = s + String(text).length;
  try {
    ed.setSelectionRange(pos, pos);
  } catch {}
  ed.scrollTop = caret.scroll || ed.scrollTop;
  ed.dispatchEvent(new Event('input', { bubbles: true }));
  caret.s = caret.e = pos;
}

export function forceCloseChordKeyboard() {
  const kb = document.getElementById('cv_keyboard');
  const cb = document.getElementById('cv_chord_btn');
  const ed = getEditor();

  if (kb) kb.style.display = 'none';
  if (cb) cb.classList.remove('active', 'is-active');
  if (ed) {
    ed.removeAttribute('inputmode');
    ed.style.paddingBottom = '20px';
  }
}

export function initKeyboard() {
  if (!document.getElementById('cv_keyboard')) {
    const kb = document.createElement('div');
    kb.id = 'cv_keyboard';
    kb.innerHTML = `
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
    `;
    document.body.appendChild(kb);
  }

  document.addEventListener('selectionchange', () => {
    if (document.activeElement?.tagName === 'TEXTAREA') remember(document.activeElement);
  });

  ['input', 'keyup', 'click', 'touchend', 'focus'].forEach((ev) => {
    document.addEventListener(ev, (e) => {
      if (e.target?.tagName === 'TEXTAREA') remember(e.target);
    }, true);
  });

  document.addEventListener('click', (e) => {
    const keyboard = document.getElementById('cv_keyboard');
    const editor = getEditor();

    const chordBtn = e.target.closest('#cv_chord_btn');
    if (chordBtn) {
      e.preventDefault();
      const isNowActive = chordBtn.classList.toggle('active');
      chordBtn.classList.toggle('is-active', isNowActive);
      if (isNowActive) {
        if (editor) {
          editor.setAttribute('inputmode', 'none');
          editor.focus();
          editor.style.paddingBottom = '280px';
        }
        if (keyboard) keyboard.style.display = 'block';
      } else {
        forceCloseChordKeyboard();
      }
      return;
    }

    const btn = e.target.closest('#cv_keyboard button');
    if (btn) {
      e.preventDefault();
      if (!editor) return;

      const action = btn.getAttribute('data-act');
      const label = btn.getAttribute('data-label');
      const value = btn.innerText;

      if (label) {
        cvInsert(`[${label}]\n`);
      } else if (action) {
        if (action === 'bar') {
          const barText = typeof window.cv_makeBar === 'function' ? window.cv_makeBar() : ' | ';
          cvInsert(barText);
        } else if (action === 'del') {
          const start = editor.selectionStart;
          if (start > 0) {
            editor.value = editor.value.substring(0, start - 1) + editor.value.substring(start);
            editor.selectionStart = editor.selectionEnd = start - 1;
          }
        } else if (action === 'space') {
          cvInsert(' ');
        } else if (action === 'enter') {
          cvInsert('\n');
        } else if (action === 'close') {
          forceCloseChordKeyboard();
        }
      } else if (value) {
        cvInsert(value);
      }
      editor.focus();
      return;
    }

    if (e.target.closest('#ed_btnLibrary, #ed_btnPerf')) {
      forceCloseChordKeyboard();
    }
  });

  window.addEventListener('cv:view', (e) => {
    if (e.detail?.name !== 'ed') forceCloseChordKeyboard();
  });

  window.cvInsert = cvInsert;
}