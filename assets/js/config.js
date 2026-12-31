/* ==========================================================================
   LEADPLAY — Central Site & Integration Configuration (config.js)
   Update email, social URLs, form endpoints, and audio tracks here.
   Do NOT store API secrets or credentials in frontend files.
   ========================================================================== */

window.LEADPLAY_CONFIG = {
  brand: {
    name: 'LEADPLAY',
    tagline: 'Meaningful Conversations. Measurable Opportunities.',
    copyrightHolder: 'LEADPLAY',
    year: new Date().getFullYear()
  },

  /* Leave blank or placeholder until official client values are supplied */
  contact: {
    officialEmail: '', // Supplied by Albert prior to launch
    privacyEmail: '', // Optional separate privacy contact email; falls back to officialEmail
    officialPhone: '', // Supplied by Albert prior to launch (do not add to enquiry form without approval)
    campaignEmail: '', // Supplied by Albert prior to launch
    optOutNotificationEmail: '', // Recipient email for New Email Opt-out Request notifications
    registeredAddress: '', // Supplied by Albert prior to launch
    officialWebsiteUrl: '', // Supplied by Albert prior to launch
    privacyEffectiveDate: '', // Effective date for Privacy Policy before launch
    emailPlaceholderNote: '',
    formEndpoint: '', // Configure backend endpoint to enable live delivery
    optOutEndpoint: '', // Configure backend endpoint for email opt-out processing & suppression
    demoMode: true // Automatically true if formEndpoint is empty
  },

  /* Social media links: only configured URLs are rendered in footer & contact */
  social: {
    linkedin: '',  // e.g. 'https://linkedin.com/company/leadplay'
    instagram: '', // e.g. 'https://instagram.com/leadplay'
    youtube: ''    // e.g. 'https://youtube.com/@leadplay'
  },

  /* Audio narration engine settings */
  audio: {
    engine: 'speech', // 'speech' (Web Speech API) or 'hybrid' (MP3 first, speech fallback)
    speechRate: 0.96,
    speechPitch: 1.0,
    speechVolume: 0.95,
    preferredLang: 'en-US',
    hoverDelayMs: 700,
    sectionThreshold: 0.58,
    sectionDelayMs: 650,
    /* Optional future MP3 overrides keyed by narration ID */
    mp3Sources: {
      // 'scene-01': 'assets/audio/scene-01.mp3',
    }
  },

  /* Slider presentation settings */
  slider: {
    autoplayDefault: true,
    slideDurationMs: 11000,
    transitionMs: 650
  },

  /* Optional tracking / cookie settings — strictly inactive until consent */
  privacy: {
    analyticsEnabled: false
  }
};
