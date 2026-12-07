/* Catli concept: motion. The page is fully readable without this file. */
(function () {
  'use strict';
  var body = document.body;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function done() { body.classList.remove('is-loading'); }
  if (reduce || !window.gsap || !window.ScrollTrigger || !window.SplitText || !window.Lenis) { done(); return; }
  document.documentElement.classList.add('js-anim');
  gsap.registerPlugin(ScrollTrigger, SplitText);
  var finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* smooth scroll */
  var lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href'); if (id.length < 2) return;
      var el = document.querySelector(id); if (!el) return;
      e.preventDefault(); lenis.scrollTo(el, { offset: id === '#book' ? -100 : 0 });
    });
  });

  /* ---------- loader: the six mascots hop in, then the curtain lifts ---------- */
  var loader = document.querySelector('.loader');
  var intro = gsap.timeline({ paused: true });
  var safety = setTimeout(function () { intro.progress(1); done(); }, 6000);
  intro
    .from('.loader-row img', { y: 70, opacity: 0, duration: .5, ease: 'back.out(2.4)', stagger: .09 })
    .to('.loader-row img', { y: -26, duration: .22, ease: 'power2.out', stagger: .05, yoyo: true, repeat: 1 }, '+=.05')
    .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: .8, ease: 'expo.inOut' }, '+=.05')
    .add(function () { clearTimeout(safety); done(); loader.style.clipPath = ''; })
    .from('.hero-mascots .m', { y: -160, opacity: 0, duration: 1.1, ease: 'bounce.out', stagger: { each: .08, from: 'center' } }, '-=.45')
    .from('.hero-title', { clipPath: 'inset(0 100% 0 0)', duration: 1, ease: 'expo.inOut' }, '<.15')
    .from('.hero-tagline', { clipPath: 'inset(0 100% 0 0)', duration: 1.2, ease: 'power2.inOut' }, '-=.45')
    .from('.hero-appt', { opacity: 0, y: 24, duration: .8, ease: 'expo.out' }, '-=.6')
    .from('.hero-cta .btn', { opacity: 0, y: 20, duration: .7, ease: 'expo.out', stagger: .08 }, '-=.55')
    .from('.hero-where', { opacity: 0, duration: .6 }, '<.2')
    .from('.stripes i', { scaleX: 0, duration: .9, ease: 'expo.inOut', stagger: .06 }, '<')
    .from('.nav', { yPercent: -100, duration: .7, ease: 'expo.out', clearProps: 'transform' }, '<');
  var started = false;
  var start = function () { if (started) return; started = true; intro.play(); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(start); else start();
  setTimeout(start, 2500);

  /* hero: mascots idle, follow the mouse, and drift away on scroll */
  gsap.utils.toArray('.hero-mascots .m').forEach(function (m, i) {
    gsap.to(m, { rotation: i % 2 ? 5 : -5, duration: 1.4 + i * .12, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2 + i * .1 });
  });
  if (finePointer) {
    var ms = gsap.utils.toArray('.hero-mascots .m').map(function (m, i) { return { x: gsap.quickTo(m, 'x', { duration: .9, ease: 'power3' }), k: (i - 2.5) * 6 + (i % 2 ? 10 : -10) }; });
    document.querySelector('.hero').addEventListener('mousemove', function (e) {
      var nx = e.clientX / innerWidth - .5;
      ms.forEach(function (o) { o.x(nx * o.k); });
    });
  }
  gsap.to('.hero-mascots', { yPercent: -60, scale: .9, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-title', { yPercent: -30, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* ---------- headings: masked line reveal + statement word fill ---------- */
  document.fonts.ready.then(function () {
    document.querySelectorAll('h2.split').forEach(function (h) {
      var s = new SplitText(h, { type: 'lines', linesClass: 'line' });
      var inner = s.lines.map(function (l) { var w = document.createElement('span'); w.style.display = 'block'; while (l.firstChild) w.appendChild(l.firstChild); l.appendChild(w); return w; });
      gsap.from(inner, { yPercent: 105, duration: 1.1, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: h, start: 'top 88%' } });
    });
    var ft = document.querySelector('.fill-text');
    var ws = new SplitText(ft, { type: 'words', wordsClass: 'w' });
    gsap.to(ws.words, { color: '#141414', stagger: .1, ease: 'none', scrollTrigger: { trigger: ft, start: 'top 78%', end: 'bottom 45%', scrub: true } });
    ScrollTrigger.refresh();
  });
  gsap.from('.statement-sub', { clipPath: 'inset(0 100% 0 0)', duration: 1.4, ease: 'power2.inOut', scrollTrigger: { trigger: '.statement-sub', start: 'top 88%' } });

  /* ---------- treatments: pinned horizontal (desktop), with a mascot riding the progress bar ---------- */
  ScrollTrigger.matchMedia({
    '(min-width: 901px)': function () {
      var track = document.querySelector('.treat-track');
      var rider = document.querySelector('.treat-progress .rider');
      var bar = document.querySelector('.treat-progress .bar');
      var prog = document.querySelector('.treat-progress');
      var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };
      gsap.to(track, {
        x: function () { return -dist(); }, ease: 'none',
        scrollTrigger: {
          trigger: '.treat', pin: '.treat-pin', start: 'top top', end: function () { return '+=' + dist(); }, scrub: 1, invalidateOnRefresh: true,
          onUpdate: function (st) {
            bar.style.transform = 'scaleX(' + st.progress + ')';
            rider.style.transform = 'translateX(calc(' + (st.progress * prog.offsetWidth) + 'px - 50%)) rotate(' + Math.sin(st.progress * 40) * 10 + 'deg)';
          }
        }
      });
    }
  });
  gsap.from('.tcard', { y: 80, opacity: 0, duration: 1, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: '.treat', start: 'top 70%' } });

  /* ---------- before/after: reveal, then the handle sweeps once to show it moves ---------- */
  gsap.from('.ba', { clipPath: 'inset(0 0 100% 0 round 14px)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: { trigger: '.ba', start: 'top 85%' } });
  var peek = { v: 50 };
  ScrollTrigger.create({
    trigger: '.ba', start: 'top 65%', once: true,
    onEnter: function () {
      gsap.timeline({ delay: .9 })
        .to(peek, { v: 18, duration: .9, ease: 'power2.inOut', onUpdate: function () { window.catliSetBA(peek.v); } })
        .to(peek, { v: 82, duration: 1.2, ease: 'power2.inOut', onUpdate: function () { window.catliSetBA(peek.v); } })
        .to(peek, { v: 50, duration: .8, ease: 'power2.inOut', onUpdate: function () { window.catliSetBA(peek.v); } });
    }
  });
  gsap.from('.case', { y: 20, opacity: 0, duration: .6, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: '.cases', start: 'top 90%' } });

  /* ---------- image mask reveals + parallax ---------- */
  gsap.utils.toArray('.kg.mask, .cl.mask').forEach(function (m) {
    gsap.fromTo(m, { clipPath: 'inset(100% 0 0 0 round 16px)' }, { clipPath: 'inset(0% 0 0 0 round 16px)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: { trigger: m, start: 'top 88%' } });
  });
  gsap.utils.toArray('.para').forEach(function (img) {
    gsap.fromTo(img, { yPercent: -8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: img.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  gsap.from('.kg-note', { y: 60, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.kg-note', start: 'top 90%' } });

  /* kids: mascots peek in from the edges as you scroll */
  gsap.fromTo('.peek-l', { xPercent: -120 }, { xPercent: 10, ease: 'none', scrollTrigger: { trigger: '.kids', start: 'top bottom', end: 'center center', scrub: true } });
  gsap.fromTo('.peek-r', { xPercent: 120 }, { xPercent: -10, ease: 'none', scrollTrigger: { trigger: '.kids', start: 'top bottom', end: 'top top', scrub: true } });

  /* ---------- reviews ---------- */
  var c = document.querySelector('.count');
  gsap.from(c, { textContent: 0, duration: 1.6, ease: 'power2.out', snap: { textContent: 1 }, scrollTrigger: { trigger: '.proof', start: 'top 80%' } });
  gsap.from('.proof-stats div', { y: 30, opacity: 0, duration: .8, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.proof-stats', start: 'top 90%' } });
  gsap.from('.quote', { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.quotes', start: 'top 82%' } });
  gsap.from('.chat', { y: 100, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .15, scrollTrigger: { trigger: '.chats', start: 'top 88%' } });

  /* ---------- book + visit ---------- */
  gsap.from('.book', { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.book', start: 'top 88%' } });
  gsap.to('.book-mascot', { rotation: 8, y: -6, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  gsap.utils.toArray('.facts div').forEach(function (r) {
    gsap.from(r, { opacity: 0, y: 24, duration: .8, ease: 'expo.out', scrollTrigger: { trigger: r, start: 'top 92%' } });
  });

  /* footer mascots hop up */
  gsap.from('.foot-mascots img', { y: 60, opacity: 0, duration: .8, ease: 'back.out(2.5)', stagger: .07, scrollTrigger: { trigger: '.foot', start: 'top 85%' } });

  /* ---------- velocity marquee ---------- */
  var mt = document.querySelector('.marquee-track');
  var half = function () { return mt.scrollWidth / 2; };
  var mx = 0, vel = 0;
  ScrollTrigger.create({ onUpdate: function (s) { vel = gsap.utils.clamp(-30, 30, s.getVelocity() / 120); } });
  gsap.ticker.add(function () {
    mx -= 1.1 + Math.abs(vel); vel *= .92;
    if (-mx >= half()) mx += half();
    mt.style.transform = 'translate3d(' + mx + 'px,0,0)';
  });

  /* ---------- magnetic buttons ---------- */
  if (finePointer) {
    document.querySelectorAll('.magnetic').forEach(function (b) {
      var xTo = gsap.quickTo(b, 'x', { duration: .5, ease: 'power3' }), yTo = gsap.quickTo(b, 'y', { duration: .5, ease: 'power3' });
      b.addEventListener('mousemove', function (e) { var r = b.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * .25); yTo((e.clientY - r.top - r.height / 2) * .35); });
      b.addEventListener('mouseleave', function () { xTo(0); yTo(0); });
    });
  }
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
