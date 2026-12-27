// Purposeful IntersectionObserver scroll reveals + top reading progress bar
(function () {
  'use strict';

  var reducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion) {
    return;
  }

  function initProgressBar() {
    var bar = document.getElementById('scroll-progress-bar');
    if (!bar) return;

    var rafId = 0;
    function updateBar() {
      rafId = 0;
      var doc = document.documentElement;
      var maxScroll = doc.scrollHeight - window.innerHeight;
      var progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      bar.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
    }

    function onScroll() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateBar);
      }
    }

    updateBar();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  }

  function initReveals() {
    if (!('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('has-motion');

    var targets = document.querySelectorAll('[data-reveal], .scroll-animate');
    if (!targets.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed', 'animate-in');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.12,
      },
    );

    targets.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      // Reveal elements already above or inside the initial viewport (supports direct #hash jumps)
      if (rect.top < window.innerHeight * 0.92) {
        window.requestAnimationFrame(function () {
          el.classList.add('is-revealed', 'animate-in');
        });
      } else {
        observer.observe(el);
      }
    });

    // Fail-safe on scroll: ensure anything scrolled past never stays hidden
    var fallbackTimer = 0;
    window.addEventListener(
      'scroll',
      function () {
        if (fallbackTimer) return;
        fallbackTimer = window.setTimeout(function () {
          fallbackTimer = 0;
          targets.forEach(function (el) {
            if (el.classList.contains('is-revealed')) return;
            var rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.94) {
              el.classList.add('is-revealed', 'animate-in');
              observer.unobserve(el);
            }
          });
        }, 120);
      },
      { passive: true },
    );
  }

  function boot() {
    initReveals();
    initProgressBar();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
