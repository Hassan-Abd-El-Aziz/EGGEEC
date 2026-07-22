(function() {
  'use strict';

  function initAOS() {
    if (typeof AOS === 'undefined') {
      setTimeout(initAOS, 50);
      return;
    }

    AOS.init({
      duration: 800,
      easing: 'ease-out',
      once: true,
      offset: 120,
      disable: window.innerWidth < 480 ? 'phone' : false,
      startEvent: 'load'
    });

    const scrollElements = document.querySelectorAll('[data-aos]');
    
    const scrollObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('aos-animate');
        }
      });
    }, { threshold: 0.1 });

    scrollElements.forEach(function(el) {
      scrollObserver.observe(el);
    });

    setTimeout(function() {
      AOS.refresh();
      
      const visibleElements = document.querySelectorAll('[data-aos]:not(.aos-animate)');
      visibleElements.forEach(function(el) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('aos-animate');
        }
      });
    }, 150);

    window.refreshAOS = function() {
      if (typeof AOS !== 'undefined') {
        AOS.refresh();
      }
    };
  }

  if (document.readyState === 'complete') {
    initAOS();
  } else {
    window.addEventListener('load', initAOS);
  }
})();
