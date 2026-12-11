(() => {
  'use strict';

  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) root.classList.add('ai-anim');

  /* Theme toggle */
  const THEME_KEY = 'app-iconic-site-theme';
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
  } catch {}
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const cur = root.getAttribute('data-theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
      const next = cur === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { window.localStorage.setItem(THEME_KEY, next); } catch {}
    });
  }

  /* Header nav pill + scroll fallback */
  const header = document.getElementById('site-header');
  const nav = header && header.querySelector('nav');
  const pill = nav && nav.querySelector('.nav-pill');
  const links = nav ? [...nav.querySelectorAll('a[href^="#"]')] : [];
  const sections = links.map((a) => document.getElementById(a.hash.slice(1)));
  const progress = document.querySelector('.scroll-progress');
  const nativeScroll = CSS.supports('animation-timeline', 'scroll()');
  let activeLink = null;

  const placePill = () => {
    if (!pill || !activeLink) { if (pill) pill.style.opacity = '0'; return; }
    pill.style.opacity = '1';
    pill.style.width = `${activeLink.offsetWidth}px`;
    pill.style.transform = `translateX(${activeLink.offsetLeft}px)`;
  };
  let raf = 0;
  const onScroll = () => {
    raf = 0;
    const y = window.scrollY;
    if (header) header.classList.toggle('is-stuck', y > 8);
    if (progress && !nativeScroll) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progress.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max))})`;
    }
    const line = window.innerHeight * 0.34;
    let found = null;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= line) found = links[i]; });
    if (found !== activeLink) {
      if (activeLink) activeLink.removeAttribute('aria-current');
      activeLink = found;
      if (activeLink) activeLink.setAttribute('aria-current', 'location');
      placePill();
    }
  };
  const schedule = () => { if (!raf) raf = window.requestAnimationFrame(onScroll); };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', () => { placePill(); schedule(); });
  if (nav && 'ResizeObserver' in window) new ResizeObserver(placePill).observe(nav);
  onScroll();

  /* Interactive 3D .icon Layer Stack */
  const stackStage = document.getElementById('stack-stage');
  const stackScene = document.getElementById('stack-scene');
  const btnExplode = document.getElementById('btn-explode');
  const btnFlat = document.getElementById('btn-flat');
  const btnAppearance = document.getElementById('btn-appearance');
  const btnPause = document.getElementById('btn-stack-pause');

  let breathing = !reduced;
  if (stackStage) {
    stackStage.classList.toggle('is-breathing', breathing);

    const syncPause = () => {
      if (!btnPause) return;
      const iPause = btnPause.querySelector('.i-pause');
      const iPlay = btnPause.querySelector('.i-play');
      if (iPause) iPause.hidden = !breathing;
      if (iPlay) iPlay.hidden = breathing;
      const aKey = breathing ? 'stackPauseAria' : 'stackPlayAria';
      btnPause.setAttribute('data-i18n-aria-label', aKey);
      if (window.__AI_I18N_GET__) btnPause.setAttribute('aria-label', window.__AI_I18N_GET__(aKey));
    };
    syncPause();

    if (btnExplode && btnFlat) {
      btnExplode.addEventListener('click', () => {
        stackStage.classList.add('is-exploded');
        btnExplode.classList.add('is-active');
        btnFlat.classList.remove('is-active');
      });
      btnFlat.addEventListener('click', () => {
        stackStage.classList.remove('is-exploded');
        btnFlat.classList.add('is-active');
        btnExplode.classList.remove('is-active');
      });
    }

    if (btnAppearance) {
      btnAppearance.addEventListener('click', () => {
        const next = stackStage.dataset.iconTheme === 'dark' ? 'light' : 'dark';
        stackStage.dataset.iconTheme = next;
        const key = next === 'dark' ? 'btnDarkIcon' : 'btnLightIcon';
        btnAppearance.setAttribute('data-i18n', key);
        if (window.__AI_I18N_GET__) btnAppearance.textContent = window.__AI_I18N_GET__(key);
      });
    }

    if (btnPause) {
      btnPause.addEventListener('click', () => {
        breathing = !breathing;
        stackStage.classList.toggle('is-breathing', breathing);
        syncPause();
      });
    }

    // Subtle pointer tilt on exploded 3D stack (compositor transform only)
    if (!reduced && stackScene) {
      stackStage.addEventListener('pointermove', (e) => {
        if (!stackStage.classList.contains('is-exploded')) return;
        const r = stackStage.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        stackScene.style.setProperty('--rx', `${(54 - ny * 18).toFixed(1)}deg`);
        stackScene.style.setProperty('--rz', `${(-38 + nx * 24).toFixed(1)}deg`);
      });
      stackStage.addEventListener('pointerleave', () => {
        stackScene.style.setProperty('--rx', '54deg');
        stackScene.style.setProperty('--rz', '-38deg');
      });
    }
  }

  /* Real Editor Screenshot Switcher */
  const shotTabs = [...document.querySelectorAll('.shot-tab')];
  const edImgs = [...document.querySelectorAll('.ed-img')];
  shotTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.shotView;
      shotTabs.forEach((t) => {
        const on = t.dataset.shotView === target;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      edImgs.forEach((img) => img.classList.toggle('is-active', img.dataset.ed === target));
    });
  });

  /* Scroll reveals */
  if (reduced || !('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'));
  } else {
    const obs = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        obs.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
  }
})();
