(function() {
  'use strict';

  document.addEventListener('DOMContentLoaded', function() {

    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // ===== HERO TITLE REVEAL =====
    const heroTitle = document.querySelector('.hero-title');
    const heroText = document.querySelector('.hero-description');
    const heroBtns = document.querySelector('.hero-buttons');
    const heroStats = document.querySelector('.hero-stats');

    if (heroTitle) {
      gsap.fromTo(heroTitle,
        { opacity: 0, y: 60, rotateX: -10 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.2, ease: 'power3.out', delay: 0.3 }
      );
    }

    if (heroText) {
      gsap.fromTo(heroText,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.6 }
      );
    }

    if (heroBtns) {
      gsap.fromTo(heroBtns,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.9 }
      );
    }

    if (heroStats) {
      gsap.fromTo(heroStats,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 1.1 }
      );
    }

    // ===== FLOATING IMAGE =====
    const floatEl = document.querySelector('.hero-image-shape');
    if (floatEl) {
      gsap.to(floatEl, {
        y: -20,
        duration: 3,
        ease: 'power1.inOut',
        yoyo: true,
        repeat: -1
      });
    }

    // ===== SECTION STAGGER =====
    const staggerCards = document.querySelectorAll('.services-grid .service-card, .products-grid .product-card');
    if (staggerCards.length > 0) {
      gsap.fromTo(staggerCards,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: staggerCards[0].closest('.section') || staggerCards[0],
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    }

    // ===== WHY US STAGGER =====
    const whyItems = document.querySelectorAll('.why-item');
    if (whyItems.length > 0) {
      gsap.fromTo(whyItems,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: whyItems[0].closest('.section') || whyItems[0],
            start: 'top 85%'
          }
        }
      );
    }

    // ===== STEP STAGGER =====
    const workSteps = document.querySelectorAll('.work-step');
    if (workSteps.length > 0) {
      gsap.fromTo(workSteps,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: workSteps[0].closest('.section') || workSteps[0],
            start: 'top 85%'
          }
        }
      );
    }

    // ===== PARALLAX EFFECTS =====
    const parallaxBg = document.querySelector('.hero-bg');
    if (parallaxBg) {
      gsap.to(parallaxBg, {
        y: '15%',
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      });
    }

    // ===== BUTTON HOVER EFFECTS =====
    document.querySelectorAll('.btn-primary').forEach(function(btn) {
      btn.addEventListener('mouseenter', function() {
        gsap.to(btn, { y: -4, duration: 0.3, ease: 'power2.out' });
      });
      btn.addEventListener('mouseleave', function() {
        gsap.to(btn, { y: 0, duration: 0.3, ease: 'power2.out' });
      });
    });

    // ===== SCROLL-DRIVEN REVEAL WITH FADE OUT ON SCROLL UP =====
    const revealElements = document.querySelectorAll('[data-gsap-reveal]');
    const gsapObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          gsap.to(entry.target, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out'
          });
        } else {
          const rect = entry.boundingClientRect;
          if (rect.top > window.innerHeight) {
            gsap.to(entry.target, {
              opacity: 0,
              y: rect.top > window.innerHeight ? -40 : 40,
              duration: 0.5,
              ease: 'power3.in'
            });
          }
        }
      });
    }, { threshold: 0.1 });

    revealElements.forEach(function(el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(40px)';
      gsapObserver.observe(el);
    });

    window.refreshGSAP = function() {
      ScrollTrigger.refresh();
    };
  });
})();
