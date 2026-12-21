import { loadDB, escapeHtml } from '../core/storage.js';
import { onViewInit, switchView } from '../core/router.js';

const SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const NAME_TO_SEMI = new Map();
SHARP.forEach((n, i) => NAME_TO_SEMI.set(n, i));
FLAT.forEach((n, i) => NAME_TO_SEMI.set(n, i));

const mod = (n, m) => ((n % m) + m) % m;
const semiToName = (s, sharp) => {
  const name = (sharp ? SHARP : FLAT)[mod(s, 12)];
  return sharp ? name : name.replace(/b/g, '♭');
};

function sanitizeRaw(raw) {
  return String(raw)
    .replace(/[\u2044\u2215]/g, '/')
    .replace(/[¦|︱︲｜]/g, '|')
    .replace(/[–—−]/g, '-')
    .replace(/…/g, '...')
    .replace(/♯/g, '#')
    .replace(/♭/g, 'b')
    .replace(/\u00A0/g, ' ')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\r\n?/g, '\n');
}

function markupPerformance(src, steps, useSharps) {
  const normalize = (s) => {
    if (!s) return s;
    const t = String(s).replace(/♯/g, '#').replace(/♭/g, 'b');
    const m = t.match(/^([A-Ga-g])([#b]?)/);
    return m ? m[1].toUpperCase() + (m[2] || '') : t.toUpperCase();
  };

  const CH_NAME = String.raw`[A-G](?:#|b|♯|♭)?`;
  const CH_EXT = String.raw`(?:maj|min|dim|half|hd|aug|sus|add|m|M)?`;
  const CH_ALTER = String.raw`(?:[#b+\-]?\d+|no\d+|add\d+|sus[24]|alt|b5|#5|b9|#9|b11|#11|b13|#13)*`;
  const CH_CORE = `${CH_NAME}${CH_EXT}${CH_ALTER}(?:\\/9)?(?:\\/${CH_NAME})?`;
  const CHORD_G = new RegExp(`(^|[^A-Za-z0-9#♭♯/])(${CH_CORE})(?=$|[^A-Za-z0-9#♭♯/])`, 'gu');

  function transposeToken(ch) {
    const m = ch.match(/^([A-G](?:#|b|♯|♭)?)([^/\s]*)(?:\/([A-G](?:#|b|♯|♭)?))?$/);
    if (!m) return ch;
    const r = normalize(m[1]);
    const rest = m[2] || '';
    const bass = m[3] ? normalize(m[3]) : null;
    const semiR = NAME_TO_SEMI.get(r);
    if (semiR == null) return ch;
    const r2 = semiToName(semiR + steps, useSharps);
    const b2 = bass != null ? semiToName(NAME_TO_SEMI.get(bass) + steps, useSharps) : null;
    return r2 + rest + (b2 ? '/' + b2 : '');
  }

  return src.split(/\r?\n/).map((line) => {
    const raw = String(line || '');
    if (!raw.trim()) return '';

    // 1. Amankan [Section Label] pakai penanda tanpa huruf (@@0@@)
    const labels = [];
    const safeLine = raw.replace(/\[[^\]]+\]/g, (match) => {
      const idx = labels.push(match) - 1;
      return `@@${idx}@@`;
    });

    // 2. Proses chord, bar, dan melodi
    let s = safeLine.replace(CHORD_G, (_all, pre, tok) => `${pre}<span class="chord">${transposeToken(tok)}</span>`);
    s = s
      .replace(/(\|)/g, '<span class="bar">$1</span>')
      .replace(/(%)/g, '<span class="bar">$1</span>')
      .replace(/(^|\s)(\.+)(?=\s|$)/g, '$1<span class="bar">$2</span>')
      .replace(/(^|\s)(-+)(?=\s|$)/g, '$1<span class="bar">$2</span>')
      .replace(/(^|\s)(\d[\d.\-]*)(?=\s|$)/g, '$1<span class="melodi">$2</span>');

    if (!/class="chord"|class="bar"|class="melodi"/.test(s)) {
      s = `<span class="teks-line">${escapeHtml(s)}</span>`;
    } else {
      s = s.split(/(<[^>]+>)/).map((part) => {
        if (part.startsWith('<')) return part;
        return part.replace(/([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’\-]*)/g, '<span class="teks">$1</span>');
      }).join('');
    }

    // 3. Kembalikan [Section Label] utuh sebagai .sec-label
    return s.replace(/@@(\d+)@@/g, (_m, i) => {
      return `<span class="sec-label">${escapeHtml(labels[Number(i)])}</span>`;
    });
  }).join('\n');
}

function applyNoteSuperscript(s) {
  const halfSvg = '<svg viewBox="0 0 64 128" width="14" height="14"><ellipse cx="20" cy="104" rx="18" ry="12" fill="currentColor"/><rect x="34" y="8" width="6" height="96" fill="currentColor"/><path d="M40 8 C64 20, 64 36, 40 44" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>';
  const quarterSvg = '<svg viewBox="0 0 64 128" width="14" height="14"><ellipse cx="20" cy="104" rx="18" ry="12" fill="currentColor"/><rect x="34" y="8" width="6" height="96" fill="currentColor"/><path d="M40 8 C64 20, 64 36, 40 44" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M40 28 C64 40, 64 56, 40 64" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>';
  return s
    .replace(/\(♪\)/g, `<sup class="note">${halfSvg}</sup>`)
    .replace(/\(♬\)/g, `<sup class="note">${quarterSvg}</sup>`);
}

export function initPerformance() {
  onViewInit('perf', () => {
    const wrap = document.getElementById('performanceView');
    wrap.innerHTML = `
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
    `;

    const perf = document.getElementById('perf_area');
    const metaEl = document.getElementById('perf_meta');
    const tSteps = document.getElementById('perf_tSteps');
    const accSharp = document.getElementById('perf_accSharp');
    const accFlat = document.getElementById('perf_accFlat');

    const btnScrollToggle = document.getElementById('perf_scrollToggle');
    const btnImmScroll = document.getElementById('perf_immScroll');
    const btnScrollSpeed = document.getElementById('perf_scrollSpeed');

    const textColorPicker = document.getElementById('perf_textColorPicker');
    const textSwatches = [...wrap.querySelectorAll('.perf-text-swatch')];
    const labelColorPicker = document.getElementById('perf_labelColorPicker');
    const labelSwatches = [...wrap.querySelectorAll('.perf-label-swatch')];

    let useSharps = (localStorage.getItem('cv_perf_acc') || 'sharp') === 'sharp';
    let steps = parseInt(localStorage.getItem('cv_perf_steps') || '0', 10) || 0;
    let fontPerf = parseInt(localStorage.getItem('cv_perf_font') || '28', 10) || 28;
    let textColor = localStorage.getItem('cv_perf_text_color') || '#f472b6';
    let labelColor = localStorage.getItem('cv_perf_label_color') || '#fbbf24';

    function applyTextColor(hex) {
      textColor = hex || '#f472b6';
      localStorage.setItem('cv_perf_text_color', textColor);
      document.documentElement.style.setProperty('--perf-text-color', textColor);
      if (textColorPicker && /^#[0-9a-f]{6}$/i.test(textColor)) {
        textColorPicker.value = textColor;
      }
      textSwatches.forEach((btn) => {
        btn.classList.toggle('active', (btn.dataset.color || '').toLowerCase() === textColor.toLowerCase());
      });
    }

    function applyLabelColor(hex) {
      labelColor = hex || '#fbbf24';
      localStorage.setItem('cv_perf_label_color', labelColor);
      document.documentElement.style.setProperty('--perf-label-color', labelColor);
      if (labelColorPicker && /^#[0-9a-f]{6}$/i.test(labelColor)) {
        labelColorPicker.value = labelColor;
      }
      labelSwatches.forEach((btn) => {
        btn.classList.toggle('active', (btn.dataset.color || '').toLowerCase() === labelColor.toLowerCase());
      });
    }

    textSwatches.forEach((btn) => {
      btn.addEventListener('click', () => applyTextColor(btn.dataset.color));
    });
    textColorPicker?.addEventListener('input', (e) => applyTextColor(e.target.value));

    labelSwatches.forEach((btn) => {
      btn.addEventListener('click', () => applyLabelColor(btn.dataset.color));
    });
    labelColorPicker?.addEventListener('input', (e) => applyLabelColor(e.target.value));

    // State Auto-Scroll
    let isScrolling = false;
    let scrollSpeed = Math.min(10, Math.max(1, parseInt(localStorage.getItem('cv_perf_speed') || '3', 10) || 3));
    let scrollRaf = null;
    let lastFrameTime = 0;
    let scrollAccum = 0;
    let userPauseUntil = 0;

    function updateScrollUI() {
      if (btnScrollSpeed) btnScrollSpeed.textContent = `${scrollSpeed}x`;
      const label = isScrolling ? '❚❚ Pause' : '▶ Scroll';
      if (btnScrollToggle) {
        btnScrollToggle.textContent = label;
        btnScrollToggle.classList.toggle('is-scrolling', isScrolling);
      }
      if (btnImmScroll) {
        btnImmScroll.textContent = label;
        btnImmScroll.classList.toggle('is-scrolling', isScrolling);
      }
    }

    function stopAutoScroll() {
      isScrolling = false;
      if (scrollRaf) {
        cancelAnimationFrame(scrollRaf);
        scrollRaf = null;
      }
      lastFrameTime = 0;
      scrollAccum = 0;
      updateScrollUI();
    }

    function tickAutoScroll(now) {
      if (!isScrolling) return;
      if (!lastFrameTime) lastFrameTime = now;
      const dt = Math.min(100, now - lastFrameTime);
      lastFrameTime = now;

      if (now >= userPauseUntil) {
        const pxPerSec = scrollSpeed * 12;
        scrollAccum += (pxPerSec * dt) / 1000;

        if (scrollAccum >= 1) {
          const stepPx = Math.floor(scrollAccum);
          scrollAccum -= stepPx;
          window.scrollBy(0, stepPx);

          const reachedBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 2);
          if (reachedBottom) {
            stopAutoScroll();
            return;
          }
        }
      }

      scrollRaf = requestAnimationFrame(tickAutoScroll);
    }

    function startAutoScroll() {
      if (isScrolling) return;
      isScrolling = true;
      lastFrameTime = 0;
      scrollAccum = 0;
      updateScrollUI();
      scrollRaf = requestAnimationFrame(tickAutoScroll);
    }

    function toggleAutoScroll() {
      if (isScrolling) stopAutoScroll();
      else startAutoScroll();
    }

    const pauseBrieflyOnManualInput = () => {
      if (isScrolling) userPauseUntil = performance.now() + 1400;
    };
    window.addEventListener('wheel', pauseBrieflyOnManualInput, { passive: true });
    window.addEventListener('touchstart', pauseBrieflyOnManualInput, { passive: true });

    btnScrollToggle?.addEventListener('click', toggleAutoScroll);
    btnImmScroll?.addEventListener('click', toggleAutoScroll);

    document.getElementById('perf_scrollDown')?.addEventListener('click', () => {
      scrollSpeed = Math.max(1, scrollSpeed - 1);
      localStorage.setItem('cv_perf_speed', String(scrollSpeed));
      updateScrollUI();
    });

    document.getElementById('perf_scrollUp')?.addEventListener('click', () => {
      scrollSpeed = Math.min(10, scrollSpeed + 1);
      localStorage.setItem('cv_perf_speed', String(scrollSpeed));
      updateScrollUI();
    });

    function render() {
      const raw = (localStorage.getItem('cv_perf_raw') || '').trim();
      const meta = JSON.parse(localStorage.getItem('cv_perf_meta') || 'null');
      if (metaEl) {
        metaEl.textContent = meta
          ? `${meta.title || '(Untitled)'} • Key: ${meta.key || 'C'} • Beat: ${meta.beat === 6 ? '6/8' : `${meta.beat || 4}/4`}`
          : '';
      }
      if (!raw) {
        perf.innerHTML = `<span class="teks-line">No content loaded.</span>`;
        return;
      }
      const html = markupPerformance(sanitizeRaw(raw), steps, useSharps);
      perf.innerHTML = applyNoteSuperscript(html);
      document.documentElement.style.setProperty('--font-perf', `${fontPerf}px`);
      tSteps.textContent = String(steps);
      accSharp.classList.toggle('active', useSharps);
      accFlat.classList.toggle('active', !useSharps);
      applyTextColor(textColor);
      applyLabelColor(labelColor);
      updateScrollUI();
    }

    document.getElementById('perf_tDown').addEventListener('click', () => { steps--; render(); });
    document.getElementById('perf_tUp').addEventListener('click', () => { steps++; render(); });
    accSharp.addEventListener('click', () => { useSharps = true; render(); });
    accFlat.addEventListener('click', () => { useSharps = false; render(); });
    document.getElementById('perf_fontSmall').addEventListener('click', () => { fontPerf = Math.max(12, fontPerf - 2); render(); });
    document.getElementById('perf_fontBig').addEventListener('click', () => { fontPerf = Math.min(72, fontPerf + 2); render(); });
    document.getElementById('perf_fontReset').addEventListener('click', () => {
      fontPerf = 28;
      steps = 0;
      useSharps = true;
      applyTextColor('#f472b6');
      applyLabelColor('#fbbf24');
      stopAutoScroll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
    });

    document.getElementById('perf_backLib').addEventListener('click', () => {
      stopAutoScroll();
      switchView('lib');
    });

    document.getElementById('perf_backEd').addEventListener('click', () => {
      stopAutoScroll();
      const id = localStorage.getItem('cv_perf_id') || '';
      const db = loadDB();
      if (id && db[id]) localStorage.setItem('cv_edit_id', id);
      switchView('ed');
    });

    document.getElementById('perf_full').addEventListener('click', () => {
      document.body.classList.add('onlyText');
      document.documentElement.requestFullscreen?.().catch(() => {});
    });

    document.getElementById('perf_exitImm').addEventListener('click', () => {
      document.exitFullscreen?.().catch(() => {});
      document.body.classList.remove('onlyText');
    });

    window.addEventListener('keydown', (e) => {
      const perfVisible = wrap && wrap.offsetParent !== null;
      if (!perfVisible) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;

      if (e.code === 'Space') {
        e.preventDefault();
        toggleAutoScroll();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        scrollSpeed = Math.min(10, scrollSpeed + 1);
        localStorage.setItem('cv_perf_speed', String(scrollSpeed));
        updateScrollUI();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        scrollSpeed = Math.max(1, scrollSpeed - 1);
        localStorage.setItem('cv_perf_speed', String(scrollSpeed));
        updateScrollUI();
      } else if (e.key === 'Escape' && document.body.classList.contains('onlyText')) {
        document.body.classList.remove('onlyText');
      }
    });

    render();
    window.addEventListener('cv:view', (e) => {
      if (e.detail?.name === 'perf') {
        stopAutoScroll();
        window.scrollTo(0, 0);
        render();
      } else {
        stopAutoScroll();
      }
    });
  });
}