import {
  isPro,
  activateProLicense,
  showUpgradeModal,
  getRemainingFreeSaves
} from '../core/billing.js';

export function initBilling() {
  // Migrasi otomatis kalau sebelumnya pernah diset cv_web_pro = '1'
  if (localStorage.getItem('cv_web_pro') === '1' && !isPro()) {
    activateProLicense({ orderId: 'LEGACY_PRO' });
  }

  const syncBillingUI = () => {
    const pro = isPro();
    window.cvIsPro = pro;

    const btnUpgrade = document.getElementById('cv_btnUpgrade');
    const statusEl = document.getElementById('cv_proStatus');

    if (pro) {
      if (btnUpgrade) btnUpgrade.style.display = 'none';
      if (statusEl) statusEl.textContent = 'Pro User ✨';
    } else {
      if (btnUpgrade) btnUpgrade.style.display = '';
      if (statusEl) {
        const left = getRemainingFreeSaves();
        statusEl.textContent = `Free (${left}/5 saves left)`;
      }
    }
  };

  window.showUpgradeModal = (reason = '') => {
    showUpgradeModal(reason);
  };

  document.getElementById('cv_btnUpgrade')?.addEventListener('click', () => {
    showUpgradeModal();
  });

  // Update otomatis tampilan header setiap kali status Pro atau jumlah save berubah
  window.addEventListener('cv:billing-changed', syncBillingUI);
  syncBillingUI();
}