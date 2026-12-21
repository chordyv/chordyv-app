import {
  isPro,
  activateProLicense,
  showUpgradeModal,
  getRemainingFreeSaves
} from '../core/billing.js';
import { cvToast } from '../core/ui.js';

const API_BASE = 'https://mulfiethea--chordyv-ace-studio-fastapi-app.us-east.modal.run';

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

  // Handler saat tombol "Unlock Pro" di modal diklik
  const handleCheckout = async () => {
    const token =
      localStorage.getItem('cv_session_token') ||
      localStorage.getItem('session_token') ||
      localStorage.getItem('cv_google_token') ||
      '';

    if (!token) {
      cvToast('Silakan Sign In dengan akun Google terlebih dahulu di menu kiri.', 'warning');
      return;
    }

    if (!window.snap) {
      cvToast('Sistem pembayaran Midtrans belum siap. Silakan refresh halaman.', 'error');
      return;
    }

    cvToast('Menyiapkan pembayaran...', 'info');

    try {
      const resp = await fetch(`${API_BASE}/billing/create-transaction`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ package_id: 'web_pro' })
      });

      const data = await resp.json();
      if (!resp.ok || !data.snap_token) {
        throw new Error(data.detail || 'Gagal membuat transaksi.');
      }

      window.snap.pay(data.snap_token, {
        onSuccess: () => {
          activateProLicense({ orderId: data.order_id });
        },
        onPending: () => {
          cvToast('Menunggu pembayaran selesai. Setelah transfer berhasil, status Pro akan aktif.', 'info');
        },
        onError: () => {
          cvToast('Pembayaran gagal atau dibatalkan.', 'error');
        },
        onClose: () => {
          // User menutup popup tanpa menyelesaikan pembayaran
        }
      });
    } catch (err) {
      cvToast(err.message || 'Gagal menghubungi server pembayaran.', 'error');
    }
  };

  window.showUpgradeModal = (reason = '') => {
    showUpgradeModal(reason);
  };

  document.getElementById('cv_btnUpgrade')?.addEventListener('click', () => {
    showUpgradeModal();
  });

  window.addEventListener('cv:open-checkout', handleCheckout);
  window.addEventListener('cv:billing-changed', syncBillingUI);
  syncBillingUI();
}