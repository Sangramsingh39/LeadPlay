/* ==========================================================================
   LEADPLAY — Contact / Inquire Now Form Handler (contact.js)
   Exactly 5 fields + 2 separate unchecked consent checkboxes.
   Honest demo mode when no backend endpoint is configured.
   ========================================================================== */

(function () {
  'use strict';

  function initContactForm() {
    const form = document.getElementById('lpContactForm');
    if (!form) return;

    const cfg = (window.LEADPLAY_CONFIG && window.LEADPLAY_CONFIG.contact) || { demoMode: true, formEndpoint: '' };
    const submitBtn = document.getElementById('lpContactSubmit');
    const alertBox = document.getElementById('lpContactAlert');

    const fields = {
      firstName: document.getElementById('lpFirstName'),
      lastName: document.getElementById('lpLastName'),
      company: document.getElementById('lpCompany'),
      email: document.getElementById('lpEmail'),
      message: document.getElementById('lpMessage'),
      consentContact: document.getElementById('lpConsentContact'),
      consentUpdates: document.getElementById('lpConsentUpdates')
    };

    const setErr = (el, id, msg) => {
      const err = document.getElementById(id);
      if (el) el.classList.toggle('is-invalid', Boolean(msg));
      if (el) el.setAttribute('aria-invalid', String(Boolean(msg)));
      if (err) {
        err.textContent = msg || '';
        err.classList.toggle('is-visible', Boolean(msg));
      }
      return !msg;
    };

    const validate = () => {
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      let ok = true;
      ok = setErr(fields.firstName, 'errFirstName', fields.firstName.value.trim() ? '' : 'Please enter your first name.') && ok;
      ok = setErr(fields.lastName, 'errLastName', fields.lastName.value.trim() ? '' : 'Please enter your last name.') && ok;
      ok = setErr(fields.company, 'errCompany', fields.company.value.trim() ? '' : 'Please enter your company name.') && ok;
      const em = fields.email.value.trim();
      ok = setErr(
        fields.email,
        'errEmail',
        !em ? 'Please enter your official email address.' : (!emailRe.test(em) ? 'Please enter a valid email address.' : '')
      ) && ok;
      ok = setErr(fields.message, 'errMessage', fields.message.value.trim().length >= 8 ? '' : 'Please share a brief message (at least 8 characters).') && ok;
      ok = setErr(
        fields.consentContact,
        'errConsentContact',
        fields.consentContact.checked ? '' : 'Required: Please confirm consent to be contacted regarding your enquiry.'
      ) && ok;
      return ok;
    };

    // Clear error live as user types/checks
    Object.values(fields).forEach((el) => {
      if (!el) return;
      el.addEventListener('input', () => {
        if (el.classList.contains('is-invalid')) validate();
      });
      el.addEventListener('change', () => {
        if (el.classList.contains('is-invalid')) validate();
      });
    });

    const showAlert = (type, html) => {
      if (!alertBox) return;
      alertBox.className = `lp-form-alert is-visible is-${type}`;
      alertBox.innerHTML = html;
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validate()) {
        showAlert('error', 'Please review the highlighted fields before submitting your enquiry.');
        return;
      }

      const payload = {
        firstName: fields.firstName.value.trim(),
        lastName: fields.lastName.value.trim(),
        companyName: fields.company.value.trim(),
        officialEmail: fields.email.value.trim(),
        message: fields.message.value.trim(),
        consentToContact: Boolean(fields.consentContact.checked),
        consentMarketingUpdates: Boolean(fields.consentUpdates.checked)
      };

      const origHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="lp-spinner" aria-hidden="true"></span><span>Submitting...</span>';

      // Honest Demo Mode if no backend endpoint is configured
      if (!cfg.formEndpoint) {
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = origHTML;
          showAlert(
            'demo',
            '<strong>Demo Submission Mode:</strong> Form validation succeeded, but no backend email endpoint is currently connected in <code>assets/js/config.js</code>. This enquiry has <strong>not</strong> been emailed or transmitted.'
          );
          if (window.console) console.info('LEADPLAY Demo Enquiry Payload:', payload);
        }, 650);
        return;
      }

      try {
        const res = await fetch(cfg.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        form.reset();
        showAlert('success', '<strong>Enquiry Received:</strong> Thank you for reaching out to LEADPLAY. Your message has been successfully submitted.');
      } catch (err) {
        showAlert('error', 'We could not submit your enquiry right now due to a network or server issue. Please try again later.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origHTML;
      }
    });
  }

  document.addEventListener('DOMContentLoaded', initContactForm);
})();
