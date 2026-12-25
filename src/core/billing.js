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
    background: rgba(7, 11, 20, 0.80);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  `;

  overlay.innerHTML = `
    <div
      class="cv-picker-box"
      style="
        max-width: 490px;
        width: 100%;
        position: relative;
        overflow: hidden;
        padding: 26px 26px 20px;
        border-radius: 16px;
        border: 1px solid rgba(251, 191, 36, 0.42);
        background:
          radial-gradient(110% 70% at 50% -15%, rgba(251, 191, 36, 0.10) 0%, rgba(251, 191, 36, 0) 60%),
          #0e172a;
        box-shadow:
          0 24px 56px rgba(0, 0, 0, 0.72),
          inset 0 1px 0 rgba(255, 255, 255, 0.08);
      "
    >
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
        <span style="
          display:inline-flex;
          align-items:center;
          gap:6px;
          padding:4px 10px;
          border-radius:999px;
          font-size:10.5px;
          font-weight:800;
          letter-spacing:.08em;
          color:#fcd34d;
          background:rgba(251, 191, 36, 0.12);
          border:1px solid rgba(251, 191, 36, 0.30);
          text-transform:uppercase;
        ">
          ✦ CHORDYV PRO • LIFETIME
        </span>
        <button
          type="button"
          id="cv_upg_close"
          aria-label="Close"
          style="width:28px;height:28px;border-radius:8px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.04);color:#cbd5e1;font-size:13px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;"
        >✕</button>
      </div>

      <div style="font-size:22px;font-weight:800;color:#ffffff;line-height:1.25;letter-spacing:-0.02em;">
        Unlock Full Studio Access
      </div>

      <div style="display:flex;align-items:baseline;gap:8px;margin-top:8px;">
        <span style="font-size:30px;font-weight:900;color:#ffffff;letter-spacing:-0.02em;">${PRO_PRICE_DISPLAY}</span>
        <span style="font-size:13.5px;font-weight:600;color:#38bdf8;">/ Rp${PRO_PRICE_IDR.toLocaleString('id-ID')} One-Time</span>
      </div>
      <div style="font-size:11.5px;color:#94a3b8;margin-top:2px;">
        One-time payment • Yours forever • No subscriptions
      </div>

      ${reasonText ? `
        <div style="font-size:12.5px;color:#fde68a;background:rgba(245,158,11,0.12);border:1px solid rgba(251,191,36,0.28);padding:9px 12px;border-radius:9px;margin-top:14px;line-height:1.45;">
          ${reasonText}
        </div>
      ` : ''}

      <div style="height:1px;background:rgba(255,255,255,0.10);margin:18px 0;"></div>

      <ul style="margin:0 0 22px 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:12px;">
        <li style="display:flex;align-items:flex-start;gap:10px;">
          <span style="color:#fbbf24;font-weight:900;font-size:14px;line-height:1.3;">✓</span>
          <div>
            <div style="font-size:13.5px;font-weight:700;color:#ffffff;line-height:1.3;">Unlimited Editor Saves</div>
            <div style="font-size:12px;color:#94a3b8;margin-top:1px;">Save and revise song charts with zero limits.</div>
          </div>
        </li>
        <li style="display:flex;align-items:flex-start;gap:10px;">
          <span style="color:#fbbf24;font-weight:900;font-size:14px;line-height:1.3;">✓</span>
          <div>
            <div style="font-size:13.5px;font-weight:700;color:#ffffff;line-height:1.3;">JSON Export &amp; Import</div>
            <div style="font-size:12px;color:#94a3b8;margin-top:1px;">Back up locally or share charts instantly with your band.</div>
          </div>
        </li>
        <li style="display:flex;align-items:flex-start;gap:10px;">
          <span style="color:#fbbf24;font-weight:900;font-size:14px;line-height:1.3;">✓</span>
          <div>
            <div style="font-size:13.5px;font-weight:700;color:#ffffff;line-height:1.3;">Google Drive Cloud Sync</div>
            <div style="font-size:12px;color:#94a3b8;margin-top:1px;">Sync your database straight to your Google Drive.</div>
          </div>
        </li>
      </ul>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <button
          type="button"
          id="cv_upg_buy_dodo"
          style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:11px 12px;border-radius:11px;border:1px solid rgba(125,211,252,0.55);background:linear-gradient(180deg,#38bdf8 0%,#0284c7 100%);color:#061224;cursor:pointer;line-height:1.3;box-shadow:0 8px 20px rgba(2,132,199,0.35), inset 0 1px 0 rgba(255,255,255,0.45);"
        >
          <span style="font-size:12.5px;font-weight:800;white-space:nowrap;">Pay Worldwide • ${PRO_PRICE_DISPLAY}</span>
          <span style="font-size:10.5px;font-weight:600;opacity:0.85;margin-top:2px;">Card / Apple Pay / GPay</span>
        </button>

        <button
          type="button"
          id="cv_upg_buy_midtrans"
          style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:11px 12px;border-radius:11px;border:1px solid rgba(253,224,71,0.55);background:linear-gradient(180deg,#facc15 0%,#ca8a04 100%);color:#1c1302;cursor:pointer;line-height:1.3;box-shadow:0 8px 20px rgba(202,138,4,0.35), inset 0 1px 0 rgba(255,255,255,0.45);"
        >
          <span style="font-size:12.5px;font-weight:800;white-space:nowrap;">Indonesia • Rp${PRO_PRICE_IDR.toLocaleString('id-ID')}</span>
          <span style="font-size:10.5px;font-weight:600;opacity:0.85;margin-top:2px;">QRIS / GoPay / VA</span>
        </button>
      </div>

      <button
        type="button"
        id="cv_upg_later"
        style="width:100%;margin-top:12px;padding:6px 12px;border:none;background:transparent;color:#64748b;font-size:12px;font-weight:600;cursor:pointer;"
      >Maybe Later</button>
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