/* ==========================================================================
   LEADPLAY Opt-out Confirmation Flow and Legal Modal (consent.js)
   Supports both token-based newsletter unsubscribe (?optout_token=...) and
   generic website footer opt-out with email verification.
   Never claims an email was sent or processed without a connected backend.
   ========================================================================== */

(function () {
  'use strict';

  const submittedKeys = new Set();

  function getUrlToken() {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('optout_token') || params.get('unsubscribe_token') || '';
    } catch (e) {
      return '';
    }
  }

  function initOptOut() {
    const form = document.getElementById('lpOptOutForm');
    const feedback = document.getElementById('lpOptOutFeedback');
    const emailInput = document.getElementById('lpOptOutEmail');
    const emailGroup = document.getElementById('lpOptOutEmailGroup');
    if (!form || !feedback) return;

    const urlToken = getUrlToken();
    const hasToken = Boolean(urlToken);

    if (hasToken && emailGroup) {
      emailGroup.style.display = 'none';
      if (emailInput) emailInput.removeAttribute('required');
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = emailInput ? emailInput.value.trim().toLowerCase() : '';
      const cfg = (window.LEADPLAY_CONFIG && window.LEADPLAY_CONFIG.contact) || {};

      if (!hasToken && (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
        feedback.className = 'lp-form-alert is-visible is-error';
        feedback.textContent = 'Please enter a valid business email address to continue.';
        return;
      }

      const guardKey = hasToken ? `token:${urlToken}` : `email:${email}`;
      if (submittedKeys.has(guardKey)) {
        feedback.className = 'lp-form-alert is-visible is-demo';
        feedback.textContent = 'This opt-out request has already been submitted in this session.';
        return;
      }

      const payload = {
        action: 'opt_out',
        email: hasToken ? null : email,
        token: hasToken ? urlToken : null,
        timestamp: new Date().toISOString(),
        notificationSubject: 'New Email Opt-out Request',
        notificationMessage: 'This recipient no longer wishes to receive future marketing emails or newsletters from LEADPLAY.'
      };

      if (!cfg.optOutEndpoint) {
        feedback.className = 'lp-form-alert is-visible is-demo';
        feedback.textContent = 'Automated opt-out processing is temporarily unavailable online. Your request has not been submitted yet.';
        return;
      }

      try {
        const res = await fetch(cfg.optOutEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error('Request failed');
        submittedKeys.add(guardKey);
        feedback.className = 'lp-form-alert is-visible is-success';
        feedback.textContent = 'Your opt-out request has been recorded. You will be excluded from future marketing emails and newsletters from LEADPLAY.';
        form.reset();
      } catch (err) {
        feedback.className = 'lp-form-alert is-visible is-error';
        feedback.textContent = 'Unable to process your opt-out request right now. Please try again shortly.';
      }
    });
  }

  document.addEventListener('DOMContentLoaded', initOptOut);
})();
