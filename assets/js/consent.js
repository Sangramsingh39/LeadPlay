/* ==========================================================================
   LEADPLAY — Email Preferences / Opt-Out Frontend Interface (consent.js)
   Configurable backend integration point; does not falsely claim processing.
   ========================================================================== */

(function () {
  'use strict';

  function initOptOut() {
    const form = document.getElementById('lpOptOutForm');
    if (!form) return;

    const emailInput = document.getElementById('lpOptOutEmail');
    const feedback = document.getElementById('lpOptOutFeedback');
    const cfg = (window.LEADPLAY_CONFIG && window.LEADPLAY_CONFIG.contact) || {};

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = (emailInput.value || '').trim();
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRe.test(email)) {
        feedback.className = 'lp-form-alert is-visible is-error';
        feedback.textContent = 'Please enter a valid business email address.';
        return;
      }

      if (!cfg.optOutEndpoint) {
        feedback.className = 'lp-form-alert is-visible is-demo';
        feedback.innerHTML = '<strong>Demo Interface Only:</strong> No opt-out backend endpoint is configured in <code>assets/js/config.js</code> yet. Your request has <strong>not</strong> been processed server-side.';
        return;
      }

      try {
        const res = await fetch(cfg.optOutEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, action: 'opt_out' })
        });
        if (!res.ok) throw new Error('Request failed');
        form.reset();
        feedback.className = 'lp-form-alert is-visible is-success';
        feedback.textContent = 'Your email preference request has been recorded by the connected service.';
      } catch (err) {
        feedback.className = 'lp-form-alert is-visible is-error';
        feedback.textContent = 'Unable to reach the preference service. Please try again later.';
      }
    });
  }

  document.addEventListener('DOMContentLoaded', initOptOut);
})();
