/* Indus Capital — shared behaviour for every page */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;

  /* ---- Smooth, gliding scroll (Lenis) ---- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.2, easing: t => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  const navH = () => (document.getElementById('nav')?.offsetHeight || 0) + 16;

  /* ---- Same-page links glide to their section ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -navH() });
      else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navH(), behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  /* ---- Mobile menu ---- */
  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('menuBtn');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', open);
    });
    nav.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false');
    }));
  }

  /* ---- Home hero entrance ---- */
  const play = () => requestAnimationFrame(() => requestAnimationFrame(() => body.classList.add('is-loaded')));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(play); else window.addEventListener('load', play);
  setTimeout(play, 1500); // never leave the headline hidden

  /* ---- Reveal text, photos, numbers and steps as they scroll in ---- */
  const items = document.querySelectorAll('[data-reveal], .steps-strip li, .step');
  const groups = new Map();
  items.forEach(el => {
    const p = el.parentElement;
    const n = groups.get(p) || 0;
    el.style.setProperty('--d', `${Math.min(n, 6) * 0.08}s`);
    groups.set(p, n + 1);
  });
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    items.forEach(el => io.observe(el));
  }

  /* ---- Process timeline: green line grows as you read down ---- */
  const timeline = document.querySelector('.timeline');
  const fill = timeline && timeline.querySelector('.fill');
  const growLine = () => {
    if (!fill) return;
    const r = timeline.getBoundingClientRect();
    const seen = Math.min(Math.max(window.innerHeight * 0.6 - r.top, 0), r.height - 20);
    fill.style.height = seen + 'px';
  };

  /* ---- Nav border on scroll; floating "Let's talk" on phones ---- */
  const fab = document.getElementById('fab');
  const stopAt = document.querySelector('[data-fab-stop]');
  const onScroll = () => {
    const y = window.scrollY;
    if (nav) nav.classList.toggle('is-compact', y > 20);
    if (fab) {
      const past = y > window.innerHeight * 0.6;
      const atEnd = stopAt && stopAt.getBoundingClientRect().top < window.innerHeight * 0.85;
      fab.classList.toggle('is-on', past && !atEnd);
    }
    growLine();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---- Contact form ----
     Sends to Forminit (form n6movgwu4cm, data stored in the EU) with plain fetch,
     so no outside script is loaded. Field names follow Forminit's fi-{type}-{name} rule.
     Without JavaScript the form still posts normally via its action attribute. */
  const form = document.getElementById('form');
  if (form) {
    const de = document.documentElement.lang === 'de';
    const msg = de
      ? { wait: 'Bitte warten Sie ein paar Sekunden und versuchen Sie es erneut.',
          email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
          name: 'Bitte verwenden Sie im Namen nur Buchstaben, Leerzeichen, Bindestriche und Punkte.',
          fail: 'Das hat leider nicht geklappt. Bitte versuchen Sie es erneut oder schreiben Sie an sc@induscapital.de.' }
      : { wait: 'Please wait a few seconds and try again.',
          email: 'Please enter a valid email address.',
          name: 'Please use only letters, spaces, hyphens and full stops in your name.',
          fail: 'Sorry, that didn’t work. Please try again or email sc@induscapital.de.' };
    const btn = form.querySelector('button[type="submit"]');
    const done = document.getElementById('formDone');
    const err = document.getElementById('formError');
    let sending = false;
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (sending) return;
      const fd = new FormData(form);
      const n = fd.get('fi-sender-fullName');
      if (typeof n === 'string') fd.set('fi-sender-fullName', n.replace(/[‘’]/g, "'").trim());
      sending = true; btn.disabled = true; err.hidden = true;
      try {
        const res = await fetch(form.action, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.success) {
          form.reset();
          done.hidden = false;
          btn.hidden = true;
          return;
        }
        const t = JSON.stringify(data);
        err.textContent = data.error === 'TOO_MANY_REQUESTS' ? msg.wait
          : /email/i.test(t) ? msg.email : /fullName/i.test(t) ? msg.name : msg.fail;
        err.hidden = false;
      } catch (_) {
        err.textContent = msg.fail; err.hidden = false;
      } finally {
        sending = false; btn.disabled = false;
      }
    });
  }

  /* ---- Footer year ---- */
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
})();
