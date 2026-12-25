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
  const handleCheckout = async (event) => {
    const provider = event?.detail?.provider || 'midtrans';
    const token =
      localStorage.getItem('cv_session_token') ||
      localStorage.getItem('session_token') ||
      localStorage.getItem('cv_google_token') ||
      '';

    if (!token) {
      cvToast('Please sign in with your Google account in the left menu first.', 'warning');
      return;
    }

    if (provider === 'dodo') {
      cvToast('Redirecting to secure checkout...', 'info');
      try {
        const resp = await fetch(`${API_BASE}/billing/dodo/create-checkout`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ package_id: 'web_pro' })
        });
        const data = await resp.json();
        if (!resp.ok || !data.checkout_url) {
          throw new Error(data.detail || 'Failed to create Dodo checkout.');
        }
        window.location.href = data.checkout_url;
      } catch (err) {
        cvToast(err.message || 'Failed to contact the payment server.', 'error');
      }
      return;
    }

    if (!window.snap) {
      cvToast('Midtrans payment system is not ready yet. Please refresh the page.', 'error');
      return;
    }

    cvToast('Preparing payment...', 'info');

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
        throw new Error(data.detail || 'Failed to create transaction.');
      }

      window.snap.pay(data.snap_token, {
        onSuccess: () => {
          activateProLicense({ orderId: data.order_id });
        },
        onPending: () => {
          cvToast('Waiting for payment to complete. Pro status will be activated once the transfer is confirmed.', 'info');
        },
        onError: () => {
          cvToast('Payment failed or was canceled.', 'error');
        },
        onClose: () => {}
      });
    } catch (err) {
      cvToast(err.message || 'Failed to contact the payment server.', 'error');
    }
  };

  window.showUpgradeModal = (reason = '') => {
    showUpgradeModal(reason);
  };

  document.getElementById('cv_btnUpgrade')?.addEventListener('click', () => {
    showUpgradeModal();
  });

  // Inisialisasi Google Sign-In di menu kiri (#googleBtn)
  const initGoogleAuth = () => {
    const btnEl = document.getElementById('googleBtn');
    const logoutBtn = document.getElementById('googleLogoutBtn');
    if (!btnEl) return;

    const updateAuthUI = () => {
      const token = localStorage.getItem('cv_session_token');
      const email = localStorage.getItem('cv_user_email');
      if (token && email) {
        btnEl.style.display = 'none';
        if (logoutBtn) {
          logoutBtn.style.display = '';
          logoutBtn.textContent = `Sign out (${email})`;
        }
      } else {
        btnEl.style.display = '';
        if (logoutBtn) logoutBtn.style.display = 'none';
      }
    };

    logoutBtn?.addEventListener('click', () => {
      localStorage.removeItem('cv_session_token');
      localStorage.removeItem('cv_user_email');
      updateAuthUI();
      cvToast('Signed out.', 'info');
    });

    const renderBtn = () => {
      if (!window.google?.accounts?.id) {
        setTimeout(renderBtn, 300);
        return;
      }
      window.google.accounts.id.initialize({
        client_id: '61933969611-cp1rdv7uouaessk4k0sl4luq0bosmktg.apps.googleusercontent.com',
        callback: async (response) => {
          try {
            const resp = await fetch(`${API_BASE}/auth/google`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ credential: response.credential })
            });
            const data = await resp.json();
            if (!resp.ok || !data.session_token) throw new Error(data.detail || 'Login gagal');

            localStorage.setItem('cv_session_token', data.session_token);
            localStorage.setItem('cv_user_email', data.email);
            if (data.is_pro) activateProLicense({ orderId: 'MODAL_SYNC' });

            updateAuthUI();
            cvToast(`Signed in as ${data.email}`, 'success');
          } catch (err) {
            cvToast(err.message || 'Gagal Sign In Google.', 'error');
          }
        }
      });
      window.google.accounts.id.renderButton(btnEl, {
  theme: 'filled_black', // atau 'outline' kalau mau lebih clean
  size: 'large',
  shape: 'pill',         // bikin ujungnya membulat kayak tombol Upgrade to Pro
  width: 280,            // biar pas selebar drawer
  text: 'continue_with', // atau 'signin_with'
  logo_alignment: 'center'
});
      updateAuthUI();
    };

    renderBtn();
  };

  initGoogleAuth();

  const syncProFromServer = async () => {
    const token = localStorage.getItem('cv_session_token');
    if (!token || isPro()) return;
    try {
      const resp = await fetch(`${API_BASE}/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!resp.ok) return;
      const data = await resp.json();
      if (data.is_pro) {
        activateProLicense({ orderId: 'MODAL_SYNC' });
      }
    } catch {}
  };

  window.addEventListener('cv:open-checkout', handleCheckout);
  window.addEventListener('cv:billing-changed', syncBillingUI);
  syncBillingUI();
  syncProFromServer();
}