/**
 * Tili Design System — Animation Helper
 * Manages scroll-triggered animations and Ken Burns effects
 * Uses Intersection Observer for performance
 */

class AnimationManager {
  constructor(options = {}) {
    this.options = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px',
      ...options,
    };
    
    this.observer = null;
    this.kenBurnsElements = [];
    this.parallaxElements = [];
    this.init();
  }

  /**
   * Initialize observer and find animated elements
   */
  init() {
    // Check if Intersection Observer is supported
    if (!window.IntersectionObserver) {
      console.warn('⚠️ Intersection Observer not supported; animations may not work as intended');
      return;
    }

    // Create observer for scroll-triggered animations
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Optional: unobserve after animation to free memory
          this.observer.unobserve(entry.target);
        }
      });
    }, this.options);

    this.observeAnimationOnScroll();
    this.setupKenBurns();
    this.setupParallax();
  }

  /**
   * Find and observe elements with animation-on-scroll class
   */
  observeAnimationOnScroll() {
    const elements = document.querySelectorAll('.animation-on-scroll, .fade-in-visible');
    elements.forEach((el) => {
      this.observer.observe(el);
    });
  }

  /**
   * Set up Ken Burns effect on hero images
   * Applies to elements with data-animation="ken-burns"
   */
  setupKenBurns() {
    const elements = document.querySelectorAll('[data-animation="ken-burns"]');
    elements.forEach((el) => {
      el.classList.add('animation-ken-burns');
      this.kenBurnsElements.push(el);
    });
  }

  /**
   * Set up parallax effect on scroll
   * Applies to elements with data-animation="parallax"
   */
  setupParallax() {
    const elements = document.querySelectorAll('[data-animation="parallax"]');
    if (elements.length === 0) return;

    elements.forEach((el) => {
      this.parallaxElements.push(el);
    });

    if (!window.requestAnimationFrame) return;

    // Throttle scroll events for performance
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          this.updateParallax();
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  /**
   * Update parallax positions on scroll
   */
  updateParallax() {
    this.parallaxElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const scrollProgress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const offset = Math.max(-40, Math.min(40, scrollProgress * 80 - 40));
      el.style.transform = `translateY(${offset}px)`;
    });
  }

  /**
   * Dynamically add fade-in animation to elements
   * Useful for AJAX-loaded content
   */
  addFadeInAnimation(element, delay = 0) {
    if (!element) return;
    element.classList.add('animation-fade-in');
    if (delay > 0) {
      element.style.animationDelay = `${delay}s`;
    }
  }

  /**
   * Add staggered fade-in to multiple elements
   * Useful for card grids, lists, etc.
   */
  addStaggeredFadeIn(container, childSelector = '> *') {
    const elements = container.querySelectorAll(childSelector);
    elements.forEach((el, index) => {
      el.classList.add('animation-fade-in');
      el.style.animationDelay = `${index * 0.1}s`;
    });
  }

  /**
   * Trigger entrance animation on specific element
   */
  triggerEntrance(element, animationType = 'fade-in') {
    if (!element) return;
    
    switch (animationType) {
      case 'fade-in':
        element.classList.add('animation-fade-in');
        break;
      case 'scale-in':
        element.classList.add('animation-scale-in');
        break;
      case 'slide-in-left':
        element.classList.add('animation-slide-in-left');
        break;
      case 'slide-in-right':
        element.classList.add('animation-slide-in-right');
        break;
      default:
        element.classList.add('animation-fade-in');
    }
  }

  /**
   * Respect user's motion preferences
   */
  checkMotionPreference() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /**
   * Clean up observer
   */
  destroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}

// Auto-initialize on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.animationManager = new AnimationManager();
  });
} else {
  window.animationManager = new AnimationManager();
}

export default AnimationManager;
