import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin safely
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function useAnimations() {
  const isReducedMotion = () => {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };

  /**
   * Fade in & slide up animation on scroll
   */
  const fadeUp = (targets, options = {}) => {
    if (isReducedMotion() || !targets) return;

    return gsap.from(targets, {
      opacity: 0,
      y: options.y || 40,
      duration: options.duration || 0.9,
      stagger: options.stagger || 0.15,
      ease: options.ease || 'power3.out',
      delay: options.delay || 0,
      scrollTrigger: options.trigger ? {
        trigger: options.trigger,
        start: options.start || 'top 85%',
        toggleActions: 'play none none none',
      } : undefined
    });
  };

  /**
   * Staggered cards reveal
   */
  const revealCards = (cards, triggerEl) => {
    if (isReducedMotion() || !cards) return;

    return gsap.from(cards, {
      opacity: 0,
      y: 50,
      scale: 0.96,
      duration: 0.8,
      stagger: 0.12,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: triggerEl,
        start: 'top 80%',
      }
    });
  };

  /**
   * Animate metallic gold lines
   */
  const animateGoldLine = (lineEl) => {
    if (isReducedMotion() || !lineEl) return;

    return gsap.fromTo(lineEl, 
      { scaleX: 0, transformOrigin: 'left center' },
      {
        scaleX: 1,
        duration: 1.2,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: lineEl,
          start: 'top 90%',
        }
      }
    );
  };

  /**
   * Animated numeric counter for stats
   */
  const animateCounter = (el, targetValue, duration = 2, suffix = '') => {
    if (!el) return;
    if (isReducedMotion()) {
      el.textContent = `${targetValue}${suffix}`;
      return;
    }

    const obj = { val: 0 };
    gsap.to(obj, {
      val: targetValue,
      duration: duration,
      ease: 'power2.out',
      onUpdate: () => {
        el.textContent = `${obj.val.toFixed(targetValue % 1 !== 0 ? 1 : 0)}${suffix}`;
      },
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        once: true
      }
    });
  };

  return {
    isReducedMotion,
    fadeUp,
    revealCards,
    animateGoldLine,
    animateCounter,
    gsap,
    ScrollTrigger
  };
}
