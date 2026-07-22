(function() {
  'use strict';

  document.addEventListener('DOMContentLoaded', function() {

    // ===== PAGE TRANSITION =====
    const overlay = document.querySelector('.page-transition-overlay');
    const firstSection = document.querySelector('.hero, .page-banner');

    function initPageTransition() {
      if (overlay) {
        requestAnimationFrame(function() {
          overlay.classList.add('hidden');
          setTimeout(function() {
            if (overlay.parentNode) {
              overlay.parentNode.removeChild(overlay);
            }
          }, 600);
        });
      }

      if (firstSection) {
        requestAnimationFrame(function() {
          firstSection.classList.add('visible');
        });
      }
    }

    if (document.readyState === 'complete') {
      initPageTransition();
    } else {
      window.addEventListener('load', initPageTransition);
    }

    // ===== NAVBAR SCROLL EFFECT =====
    const header = document.querySelector('.header');
    let lastScroll = 0;

    function handleNavScroll() {
      const currentScroll = window.pageYOffset;
      
      if (currentScroll > 80) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }

      lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleNavScroll, { passive: true });

    // ===== MOBILE NAV =====
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileNav = document.querySelector('.mobile-nav');

    if (mobileToggle && mobileNav) {
      mobileToggle.addEventListener('click', function() {
        mobileToggle.classList.toggle('active');
        mobileNav.classList.toggle('active');
        document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
      });
    }

    // ===== BACK TO TOP =====
    const backTopBtn = document.querySelector('.fab-back-top');
    
    function handleBackTop() {
      if (window.pageYOffset > 400) {
        backTopBtn.classList.add('visible');
      } else {
        backTopBtn.classList.remove('visible');
      }
    }

    window.addEventListener('scroll', handleBackTop, { passive: true });

    if (backTopBtn) {
      backTopBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // ===== INTERSECTION OBSERVER FOR SCROLL ANIMATIONS =====
    const animElements = document.querySelectorAll('.anim-reveal-up, .anim-reveal-down, .anim-reveal-left, .anim-reveal-right, .anim-reveal-scale, .anim-fade');

    const animObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        } else {
          entry.target.classList.remove('visible');
        }
      });
    }, { threshold: 0.1 });

    animElements.forEach(function(el) {
      animObserver.observe(el);
    });

    // ===== HERO SLIDER =====
    const heroSlides = document.querySelectorAll('.hero-slide');
    const heroBg = document.querySelector('.hero-bg');
    let currentSlide = 0;

    function setHeroSlide(index) {
      if (heroSlides.length > 0) {
        heroSlides.forEach(function(slide) { slide.classList.remove('active'); });
        if (heroSlides[index]) heroSlides[index].classList.add('active');
      }
      
      const slidesData = [
        'linear-gradient(135deg, rgba(15,23,42,0.92), rgba(2,6,23,0.88))',
        'linear-gradient(135deg, rgba(29,78,216,0.8), rgba(15,23,42,0.9))',
        'linear-gradient(135deg, rgba(212,175,55,0.15), rgba(15,23,42,0.9))'
      ];
      
      if (heroBg) {
        heroBg.style.backgroundImage = 'url(assets/images/)';
        heroBg.style.backgroundSize = 'cover';
        heroBg.style.backgroundPosition = 'center';
      }
    }

    if (heroSlides.length > 0) {
      setInterval(function() {
        currentSlide = (currentSlide + 1) % Math.max(heroSlides.length, 3);
        setHeroSlide(currentSlide);
      }, 5000);
    }

    // ===== SMOOTH ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (mobileNav) {
            mobileToggle.classList.remove('active');
            mobileNav.classList.remove('active');
            document.body.style.overflow = '';
          }
        }
      });
    });

    // ===== PARALLAX ON SCROLL =====
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    function handleParallax() {
      const scrolled = window.pageYOffset;
      parallaxElements.forEach(function(el) {
        const speed = parseFloat(el.getAttribute('data-parallax') || '0.3');
        el.style.transform = 'translateY(' + (scrolled * speed) + 'px)';
      });
    }

    window.addEventListener('scroll', handleParallax, { passive: true });

    // ===== LAZY LOAD IMAGES =====
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imgObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.getAttribute('data-src');
          img.removeAttribute('data-src');
          imgObserver.unobserve(img);
        }
      });
    });

    lazyImages.forEach(function(img) {
      imgObserver.observe(img);
    });

    // ===== FORM HANDLING =====
    document.querySelectorAll('form').forEach(function(form) {
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        if (btn) {
          const original = btn.textContent;
          btn.textContent = '✓ تم الإرسال';
          btn.disabled = true;
          setTimeout(function() {
            btn.textContent = original;
            btn.disabled = false;
            form.reset();
          }, 3000);
        }
      });
    });

    // ===== GOLD BORDER GLOW EFFECT =====
    const goldElements = document.querySelectorAll('.service-card, .product-card, .work-step, .why-item');
    goldElements.forEach(function(el) {
      el.style.animationDelay = Math.random() * 2 + 's';
    });

    // ===== SEARCH INPUT =====
    const searchInput = document.getElementById('site-search');
    const searchBtn = document.getElementById('search-btn');
    const searchModal = document.getElementById('search-modal');

    function openSearchModal() {
      if (searchModal) {
        searchModal.classList.add('active');
        if (searchInput) searchInput.focus();
      }
    }

    function closeSearchModal() {
      if (searchModal) {
        searchModal.classList.remove('active');
        if (searchInput) searchInput.value = '';
        const results = document.getElementById('search-results');
        if (results) results.innerHTML = '';
      }
    }

    if (searchBtn) {
      searchBtn.addEventListener('click', openSearchModal);
    }

    if (searchModal) {
      searchModal.addEventListener('click', function(e) {
        if (e.target === searchModal) closeSearchModal();
      });
    }

    document.addEventListener('keydown', function(e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        openSearchModal();
      }
      if (e.key === 'Escape') {
        closeSearchModal();
      }
    });

    // ===== COOKIE CONSENT =====
    if (!localStorage.getItem('cookies-accepted')) {
      const consent = document.getElementById('cookie-consent');
      if (consent) {
        consent.style.display = 'flex';
      }
    }

    const acceptCookies = document.getElementById('accept-cookies');
    if (acceptCookies) {
      acceptCookies.addEventListener('click', function() {
        localStorage.setItem('cookies-accepted', 'true');
        const consent = document.getElementById('cookie-consent');
        if (consent) {
          consent.style.display = 'none';
        }
      });
    }
  });
})();
