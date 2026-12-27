(function () {
  'use strict';

  function cloneSlide(slide) {
    var clone = slide.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('img').forEach(function (img) {
      img.setAttribute('alt', '');
    });
    return clone;
  }

  class GoogleReviewsSlider {
    constructor(element) {
      this.slider = element;
      this.container = element.querySelector('.reviews-container');
      var originals = Array.from(element.querySelectorAll('.review-slide'));
      this.originalReviewCount = originals.length;
      if (!this.container || !this.originalReviewCount) return;

      // Clone original reviews once before and once after for seamless infinite marquee without tripling SSR HTML
      var beforeFrag = document.createDocumentFragment();
      var afterFrag = document.createDocumentFragment();
      originals.forEach(function (slide) {
        beforeFrag.appendChild(cloneSlide(slide));
        afterFrag.appendChild(cloneSlide(slide));
      });
      this.container.insertBefore(beforeFrag, this.container.firstChild);
      this.container.appendChild(afterFrag);

      this.slides = element.querySelectorAll('.review-slide');
      this.slidesToShow = this.getSlidesToShow();
      this.prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.autoplay = element.dataset.autoplay === 'true' && !this.prefersReducedMotion;
      this.autoplayDelay = parseInt(element.dataset.delay || '6000', 10);
      this.autoplayTimer = null;
      this.isVisible = true;

      this.currentTranslate = 0;
      this.slideWidth = 100 / this.slidesToShow;
      this.currentIndex = this.originalReviewCount;

      this.animationId = null;
      this.isAnimating = false;
      this.animationSpeed = 0.002;

      this.isDragging = false;
      this.startPos = 0;
      this.startTranslate = 0;
      this.dragThreshold = 50;

      this.init();
    }

    getSlidesToShow() {
      var width = window.innerWidth;
      if (width >= 1280) return 4;
      if (width >= 1024) return 3;
      if (width >= 640) return 2;
      return 1;
    }

    init() {
      this.updateSlider();
      this.bindEvents();
      if ('IntersectionObserver' in window) {
        this.observer = new IntersectionObserver((entries) => {
          var entry = entries[0];
          this.isVisible = Boolean(entry && entry.isIntersecting);
          if (this.isVisible && this.autoplay) {
            this.startAutoplay();
          } else {
            this.stopAutoplay();
          }
        }, { threshold: 0.05 });
        this.observer.observe(this.slider);
      } else if (this.autoplay) {
        this.startAutoplay();
      }
    }

    bindEvents() {
      this.slider.addEventListener('mouseenter', () => this.stopAutoplay());
      this.slider.addEventListener('mouseleave', () => {
        if (this.autoplay) this.startAutoplay();
      });

      this.container.addEventListener('mousedown', this.dragStart.bind(this));
      this.container.addEventListener('touchstart', this.dragStart.bind(this), { passive: false });

      document.addEventListener('mouseup', this.dragEnd.bind(this));
      document.addEventListener('touchend', this.dragEnd.bind(this));

      document.addEventListener('mousemove', this.dragMove.bind(this));
      document.addEventListener('touchmove', this.dragMove.bind(this), { passive: false });

      this.container.addEventListener('contextmenu', (e) => e.preventDefault());

      window.addEventListener('resize', () => {
        var newSlidesToShow = this.getSlidesToShow();
        if (newSlidesToShow !== this.slidesToShow) {
          this.slidesToShow = newSlidesToShow;
          this.slideWidth = 100 / this.slidesToShow;
          this.updateSlider();
          if (this.autoplay) {
            this.startAutoplay();
          }
        }
      });
    }

    dragStart(e) {
      this.isDragging = true;
      this.startPos = this.getPositionX(e);
      this.startTranslate = this.currentTranslate;
      this.stopAutoplay();
      this.slider.style.cursor = 'grabbing';
      this.container.style.transition = 'none';
      e.preventDefault();
    }

    dragMove(e) {
      if (!this.isDragging) return;
      e.preventDefault();
      var currentPosition = this.getPositionX(e);
      var diff = (currentPosition - this.startPos) * 0.6;
      this.currentTranslate = this.startTranslate + (diff / window.innerWidth) * 100;
      this.container.style.transform = 'translateX(' + this.currentTranslate + '%)';
    }

    dragEnd() {
      if (!this.isDragging) return;
      this.isDragging = false;
      this.slider.style.cursor = 'grab';
      this.container.style.transition = 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

      var dragDistance = this.currentTranslate - this.startTranslate;
      if (Math.abs(dragDistance) > (this.dragThreshold / window.innerWidth) * 100) {
        if (dragDistance > 0) {
          this.currentIndex -= 1;
        } else {
          this.currentIndex += 1;
        }
      }

      this.updateSlider();
      this.checkInfiniteLoop();

      if (this.autoplay) {
        setTimeout(() => this.startAutoplay(), 3000);
      }
    }

    getPositionX(e) {
      return e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
    }

    updateSlider() {
      this.currentTranslate = -this.currentIndex * this.slideWidth;
      this.container.style.transform = 'translateX(' + this.currentTranslate + '%)';
    }

    nextSlide() {
      this.currentIndex += 1;
      this.container.style.transition = 'transform 1s linear';
      this.updateSlider();
      this.checkInfiniteLoop();
    }

    checkInfiniteLoop() {
      if (this.currentIndex >= this.originalReviewCount * 2 - 1) {
        setTimeout(() => {
          this.container.style.transition = 'none';
          this.currentIndex = this.originalReviewCount;
          this.updateSlider();
          setTimeout(() => {
            this.container.style.transition = 'transform 1s linear';
          }, 50);
        }, 1000);
      }
    }

    startAutoplay() {
      this.stopAutoplay();
      if (!this.autoplay || !this.isVisible) return;
      if (this.slidesToShow >= 3) {
        this.startContinuousAnimation();
      } else {
        this.autoplayTimer = setInterval(() => this.nextSlide(), 3000);
      }
    }

    stopAutoplay() {
      if (this.autoplayTimer) {
        clearInterval(this.autoplayTimer);
        this.autoplayTimer = null;
      }
      if (this.animationId) {
        cancelAnimationFrame(this.animationId);
        this.animationId = null;
        this.isAnimating = false;
      }
    }

    startContinuousAnimation() {
      this.isAnimating = true;
      this.container.style.transition = 'none';

      var animate = () => {
        if (!this.isAnimating) return;
        this.currentIndex += this.animationSpeed;
        this.updateSlider();
        if (this.currentIndex >= this.originalReviewCount * 2) {
          this.currentIndex = this.originalReviewCount;
          this.updateSlider();
        }
        this.animationId = requestAnimationFrame(animate);
      };

      animate();
    }
  }

  function boot() {
    document.querySelectorAll('.reviews-slider').forEach(function (slider) {
      if (slider.dataset.cdjSliderInit) return;
      slider.dataset.cdjSliderInit = '1';
      new GoogleReviewsSlider(slider);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
