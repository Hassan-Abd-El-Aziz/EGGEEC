(function() {
  'use strict';

  const TOTAL_FRAMES = 300;
  const FRAME_DIR = 'imgs';
  const PRELOAD_AHEAD = 20;
  const PRELOAD_BEHIND = 10;

  let currentIndex = 0;
  let ticking = false;
  let isReady = false;
  const cache = new Map();

  function getFramePath(index) {
    const padded = String(index + 1).padStart(3, '0');
    return FRAME_DIR + '/ezgif-frame-' + padded + '.jpg';
  }

  function preloadFrame(index) {
    if (cache.has(index)) return cache.get(index);
    
    const img = new Image();
    img.src = getFramePath(index);
    img.loading = 'eager';
    cache.set(index, img);
    return img;
  }

  function preloadRange(centerIndex) {
    const start = Math.max(0, centerIndex - PRELOAD_BEHIND);
    const end = Math.min(TOTAL_FRAMES - 1, centerIndex + PRELOAD_AHEAD);
    for (let i = start; i <= end; i++) {
      if (!cache.has(i)) preloadFrame(i);
    }
  }

  function updateAnimation() {
    const scrollStage = document.getElementById('scroll-stage');
    const scrollImage = document.getElementById('scroll-image');
    if (!scrollStage || !scrollImage) return;

    const scrollHeight = document.documentElement.scrollHeight;
    const windowHeight = window.innerHeight;
    const maxScroll = Math.max(1, scrollHeight - windowHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    const targetIndex = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(progress * (TOTAL_FRAMES - 1))));

    if (targetIndex !== currentIndex) {
      currentIndex = targetIndex;
      const img = cache.get(currentIndex);
      if (img) {
        if (img.complete && img.naturalWidth > 0) {
          scrollImage.src = img.src;
        } else {
          img.onload = function() {
            scrollImage.src = img.src;
          };
        }
      }
      preloadRange(currentIndex);
    }

    const overlay = scrollStage.querySelector('.scroll-overlay') || scrollStage;
    const heroHeight = windowHeight * 0.9;
    const scrollY = window.scrollY;
    let overlayOpacity = 0;
    if (scrollY <= heroHeight) {
      overlayOpacity = Math.min(0.85, (scrollY / heroHeight) * 0.85);
    } else {
      overlayOpacity = 0.85;
    }
    overlay.style.setProperty('--overlay-opacity', overlayOpacity);
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(function() {
        ticking = false;
        updateAnimation();
      });
      ticking = true;
    }
  }

  function init() {
    const scrollStage = document.getElementById('scroll-stage');
    const scrollImage = document.getElementById('scroll-image');
    if (!scrollStage || !scrollImage) return;

    for (let i = 0; i < TOTAL_FRAMES; i++) preloadFrame(i);

    const first = cache.get(0);
    if (first) {
      scrollImage.src = first.src;
      if (first.complete && first.naturalWidth > 0) {
        isReady = true;
        scrollImage.classList.add('ready');
      } else {
        first.onload = function() {
          isReady = true;
          scrollImage.classList.add('ready');
        };
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateAnimation);
    updateAnimation();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

