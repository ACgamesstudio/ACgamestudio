(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const menuPanel = document.querySelector('.menu-panel');
  const music = document.getElementById('site-music');
  const musicToggle = document.querySelector('.music-toggle');
  if (music) {
    music.loop = true;
    music.autoplay = true;
    music.volume = 0.28;
  }
  const updateMusicButton = () => {
    if (!music || !musicToggle) return;
    const audible = !music.paused && !music.muted;
    musicToggle.textContent = audible ? '♫ Sound: On — mute' : '♫ Sound: Off — unmute';
    musicToggle.setAttribute('aria-pressed', String(audible));
    musicToggle.setAttribute('aria-label', audible ? 'Mute background music' : 'Unmute background music');
  };
  const tryAutoplay = async () => {
    if (!music) return;
    music.loop = true;
    music.autoplay = true;
    try {
      music.muted = false;
      await music.play();
    } catch (_) {
      // Autoplay with sound may be blocked; muted autoplay is the fallback.
      try { music.muted = true; await music.play(); } catch (_) { /* browser blocks autoplay entirely */ }
    }
    updateMusicButton();
  };
  if (music) {
    tryAutoplay();
    musicToggle?.addEventListener('click', async (event) => {
      event.stopPropagation();
      if (music.paused) {
        music.muted = false;
        try { await music.play(); } catch (_) { music.muted = true; }
      } else {
        music.muted = !music.muted;
      }
      updateMusicButton();
    });
    ['play','pause','volumechange','ended'].forEach(eventName => music.addEventListener(eventName, updateMusicButton));
    music.addEventListener('ended', () => { if (music.loop) music.play().catch(() => {}); });
  }
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    menuPanel.classList.toggle('open', !open);
  });
  menuPanel.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuPanel.classList.remove('open');
  }));
  document.addEventListener('click', event => {
    if (!menuPanel.contains(event.target) && !menuButton.contains(event.target)) {
      menuButton.setAttribute('aria-expanded', 'false');
      menuPanel.classList.remove('open');
    }
  });
  // Reveal sections on scroll; elements visible at page load are shown immediately.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), {threshold: 0.12, rootMargin: '0px 0px -30px 0px'});
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));
  // Subtle cursor parallax on desktop only.
  const hero = document.querySelector('.hero');
  const heroBg = document.querySelector('.hero-bg');
  let raf = 0;
  hero.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = hero.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - .5;
    const ny = (event.clientY - rect.top) / rect.height - .5;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => heroBg.style.transform = `scale(1.08) translate3d(${nx * -14}px, ${ny * -10}px, 0)`);
  });
  hero.addEventListener('pointerleave', () => heroBg.style.transform = 'scale(1.06) translate3d(0,0,0)');

  // Contact CTA opens Gmail Compose directly, pre-addressed to AC Studio.
  const contactLink = document.querySelector('.email-float');
  if (contactLink) {
    contactLink.setAttribute('target', '_blank');
    contactLink.setAttribute('rel', 'noopener noreferrer');
  }

})();
