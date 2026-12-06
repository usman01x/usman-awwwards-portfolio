/* ==========================================================================
   ANIMATIONS.JS — GSAP + ScrollTrigger Choreography with Observer Fallback
   ========================================================================== */

"use strict";

function initAnimations() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealEls = document.querySelectorAll(".reveal");

  function useFallbackObserver() {
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  if (prefersReducedMotion || typeof window.gsap === "undefined") {
    useFallbackObserver();
    return;
  }

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  if (ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Hero staggered entrance
  const heroItems = document.querySelectorAll(".hero-stagger");
  if (heroItems.length > 0) {
    gsap.from(heroItems, {
      y: 28,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out"
    });
  }

  // Scroll-triggered reveals
  if (ScrollTrigger && revealEls.length > 0) {
    revealEls.forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true
        }
      });
    });
  } else {
    useFallbackObserver();
  }
}
