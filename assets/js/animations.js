/* ==========================================================================
   LEADPLAY — GSAP ScrollTrigger Reveals, Tab-Visibility & Offscreen Control
   (animations.js)
   ========================================================================== */

(function () {
  'use strict';

  function initAnimations() {
    // Pause CSS animations when browser tab is hidden
    document.addEventListener('visibilitychange', () => {
      document.body.classList.toggle('tab-hidden', document.hidden);
    });

    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    // Pause CSS motion inside off-screen sections
    if ('IntersectionObserver' in window) {
      const pauseObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('lp-paused-motion', !entry.isIntersecting);
        });
      }, { rootMargin: '120px 0px' });
      document.querySelectorAll('section[data-observe-motion]').forEach((s) => pauseObs.observe(s));
    }

    if (typeof window.gsap === 'undefined') return;
    const gsap = window.gsap;
    if (window.ScrollTrigger) {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    // Smooth scroll-triggered reveals
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: window.ScrollTrigger ? {
            trigger: el,
            start: 'top 86%',
            once: true
          } : undefined
        }
      );
    });

    // Staggered grids
    gsap.utils.toArray('[data-reveal-stagger]').forEach((group) => {
      const kids = Array.from(group.children);
      if (!kids.length) return;
      gsap.fromTo(kids,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.68,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: window.ScrollTrigger ? {
            trigger: group,
            start: 'top 84%',
            once: true
          } : undefined
        }
      );
    });

    // Subtle parallax on chapter images
    if (window.ScrollTrigger) {
      gsap.utils.toArray('[data-parallax-img]').forEach((img) => {
        gsap.fromTo(img,
          { yPercent: -5, scale: 1.08 },
          {
            yPercent: 5,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8
            }
          }
        );
      });
    }
  }

  document.addEventListener('DOMContentLoaded', initAnimations);
})();
