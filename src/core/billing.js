import { cvToast } from './ui.js';

const PRO_KEY = 'cv_pro_license';
const SAVE_COUNT_KEY = 'cv_free_save_count';
export const MAX_FREE_SAVES = 5;
export const PRO_PRICE_DISPLAY = '$3.99';
export const PRO_PRICE_IDR = 59000;

export function isPro() {
  try {
    const raw = localStorage.getItem(PRO_KEY);
    if (!raw) return false;
    return Boolean(JSON.parse(raw)?.active);
  } catch {
    return false;
  }
}

export function activateProLicense(payload = {}) {
  localStorage.setItem(PRO_KEY, JSON.stringify({
    active: true,
    orderId: payload.orderId || '',
    activatedAt: new Date().toISOString()
  }));
  window.dispatchEvent(new CustomEvent('cv:billing-changed', { detail: { pro: true } }));
  cvToast('ChordyV Pro unlocked! All studio features are now active.', 'success');
}

// ==================== 1. FREE SAVE QUOTA (MAX 5x) ====================

export function getFreeSaveCount() {
  return Math.max(0, parseInt(localStorage.getItem(SAVE_COUNT_KEY) || '0', 10) || 0);
}

export function getRemainingFreeSaves() {
  if (isPro()) return Infinity;
  return Math.max(0, MAX_FREE_SAVES - getFreeSaveCount());
}

export function recordFreeSave() {
  if (isPro()) return;
  const next = getFreeSaveCount() + 1;
  localStorage.setItem(SAVE_COUNT_KEY, String(next));
  window.dispatchEvent(new CustomEvent('cv:billing-changed', { detail: { pro: false, saves: next } }));
}

export function canUseEditorSave() {
  if (isPro()) return true;
  if (getFreeSaveCount() >= MAX_FREE_SAVES) {
    showUpgradeModal('You’ve used all 5 free saves. Upgrade to Pro for unlimited song saves and edits.');
    return false;
  }
  return true;
}

// ==================== 2 & 3. PRO FEATURE GUARD ====================

export function requireProFeature(featureName) {
  if (isPro()) return true;
  showUpgradeModal(`${featureName} is a Pro feature. Unlock lifetime access to back up and sync your library.`);
  return false;
}

// ==================== UPGRADE MODAL ($3.99 DIRECT MIDTRANS) ====================

export function showUpgradeModal(reasonText = '') {
  document.getElementById('cv_upgrade_modal')?.remove();

  const overlay = document.createElement('div');
  overlay.id = 'cv_upgrade_modal';
  overlay.className = 'cv-picker-backdrop';
  overlay.style.cssText = `
    background: rgba(4, 9, 20, 0.78);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  `;

  overlay.innerHTML = `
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

      ${reasonText ? `
        <div style="font-size:12.5px;color:#fde68a;background:linear-gradient(90deg, rgba(245,158,11,0.14), rgba(245,158,11,0.05));border:1px solid rgba(251,191,36,0.28);padding:8px 11px;border-radius:9px;margin-bottom:13px;line-height:1.45;">
          ${reasonText}
        </div>
      ` : ''}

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
          ${PRO_PRICE_DISPLAY}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:9px;">
        <button
          type="button"
          id="cv_upg_buy_dodo"
          style="width:100%;padding:10px 16px;border-radius:10px;border:1px solid #38bdf8;background:linear-gradient(180deg,#38bdf8 0%,#0284c7 100%);color:#061224;font-size:13.5px;font-weight:800;cursor:pointer;box-shadow:0 6px 18px rgba(56,189,248,0.32), inset 0 1px 0 rgba(255,255,255,0.4);"
        >Pay Worldwide (Card / Apple Pay / GPay) • ${PRO_PRICE_DISPLAY}</button>
        <button
          type="button"
          id="cv_upg_buy_midtrans"
          style="width:100%;padding:10px 16px;border-radius:10px;border:1px solid rgba(56,189,248,0.35);background:rgba(15,28,52,0.85);color:#e0f2fe;font-size:13px;font-weight:700;cursor:pointer;"
        >Pay in Indonesia (QRIS / GoPay / VA) • Rp${PRO_PRICE_IDR.toLocaleString('id-ID')}</button>
        <button
          type="button"
          id="cv_upg_later"
          style="width:100%;padding:8px 14px;border-radius:9px;border:1px solid rgba(148,163,184,0.18);background:transparent;color:#94a3b8;font-size:12.5px;font-weight:600;cursor:pointer;"
        >Maybe Later</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const close = () => overlay.remove();
  overlay.querySelector('#cv_upg_close')?.addEventListener('click', close);
  overlay.querySelector('#cv_upg_later')?.addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  const openCheckout = (provider) => {
    close();
    window.dispatchEvent(new CustomEvent('cv:open-checkout', {
      detail: {
        provider,
        amountIdr: PRO_PRICE_IDR,
        priceDisplay: PRO_PRICE_DISPLAY
      }
    }));
  };

  overlay.querySelector('#cv_upg_buy_dodo')?.addEventListener('click', () => openCheckout('dodo'));
  overlay.querySelector('#cv_upg_buy_midtrans')?.addEventListener('click', () => openCheckout('midtrans'));
}