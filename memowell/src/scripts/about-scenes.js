// About (redesign 2026-12-01). Two layers:
// - Always (any motion setting): the contact desk becomes tabs — one route shown at a time, arrow keys move between
//   tabs, and any link to #general, #scientific or #partnership (anywhere on the page or arriving with the URL) opens
//   that tab and brings the desk into view. Without JavaScript all three forms stand in order.
// - With motion: the maker's signature — Kondor Pharma's blue and green lines draw in from either edge with the scroll and
//   meet in its mark, which rises in as they arrive (the leaf last); the route's two lines with the scroll and each office end rises in as the line reaches it; section
//   heads and the availability row rise; the family marks step up; the partners photograph opens from its corner;
//   switching tabs fades the new form in.
import { gsap, ScrollTrigger, mm, MQ, getLenis } from './motion.js';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

// ---- The desk: tabs ----
const desk = $('[data-desk]');
if (desk) {
  const tabsBar = $('[data-desk-tabs]', desk);
  const tabs = $$('[data-desk-tab]', desk);
  const panels = $$('[data-desk-panel]', desk);
  const ink = $('[data-desk-ink]', desk);
  const ids = tabs.map((t) => t.dataset.deskTab);
  desk.classList.add('is-tabbed');
  tabsBar.hidden = false;

  const placeInk = () => {
    const t = tabs.find((x) => x.getAttribute('aria-selected') === 'true');
    if (!t || !ink) return;
    Object.assign(ink.style, { left: `${t.offsetLeft}px`, top: `${t.offsetTop}px`, width: `${t.offsetWidth}px`, height: `${t.offsetHeight}px` });
  };
  const select = (id, { focus = false } = {}) => {
    if (!ids.includes(id)) return false;
    tabs.forEach((t) => {
      const on = t.dataset.deskTab === id;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    panels.forEach((p) => {
      const on = p.dataset.deskPanel === id;
      p.hidden = !on;
      p.setAttribute('role', 'tabpanel');
      p.setAttribute('aria-labelledby', `tab-${p.dataset.deskPanel}`);
      if (on && !reduce.matches) gsap.fromTo(p, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', clearProps: 'opacity,transform' });
    });
    placeInk();
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return true;
  };
  const bringIntoView = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(desk, { offset: -110 });
    else desk.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
  };

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t.dataset.deskTab));
    t.addEventListener('keydown', (e) => {
      const rtl = document.documentElement.dir === 'rtl';
      const next = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1, ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); select(ids[e.key === 'Home' ? 0 : ids.length - 1], { focus: true }); return; }
      if (!next) return;
      e.preventDefault();
      select(ids[(i + next + ids.length) % ids.length], { focus: true });
    });
  });

  // Deep links to a route: open its tab, then bring the desk into view.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href*="#"]');
    if (!a) return;
    const url = new URL(a.getAttribute('href'), location.href);
    if (url.pathname !== location.pathname) return;
    const id = url.hash.slice(1);
    if (!ids.includes(id)) return;
    e.preventDefault();
    select(id);
    history.replaceState(null, '', `#${id}`);
    bringIntoView();
  });
  const fromHash = () => { const id = location.hash.slice(1); if (select(id)) bringIntoView(); };
  if (!select(location.hash.slice(1))) select(ids[0]);
  else requestAnimationFrame(bringIntoView);
  window.addEventListener('hashchange', fromHash);
  window.addEventListener('resize', placeInk);
  document.fonts?.ready.then(placeInk);
}

// ---- Motion ----
mm.add(MQ.motion, () => {
  const made = [];
  const replay = (tl, trigger, start) => ScrollTrigger.create({
    trigger, start, end: 'bottom top',
    onEnter: () => tl.restart(), onEnterBack: () => tl.restart(), onLeaveBack: () => tl.pause(0),
  });

  $$('[data-ab-rise]').forEach((el) => {
    const tl = gsap.timeline({ paused: true }).from(el.children, { opacity: 0, y: 30, duration: 1, ease: 'expo.out', stagger: 0.09 });
    made.push([tl, replay(tl, el, 'top 85%'), [...el.children]]);
  });

  // The route: the arc draws with the scroll; each end rises as the line reaches it.
  const route = $('[data-route]');
  if (route) {
    const line = $('[data-route-line]', route);
    const ends = $$('[data-route-end]', route);
    gsap.set(ends, { opacity: 0, y: 40 });
    const shown = ends.map(() => false);
    const show = (i, on) => {
      if (shown[i] === on) return;
      shown[i] = on;
      gsap.to(ends[i], { opacity: on ? 1 : 0, y: on ? 0 : 40, duration: on ? 0.9 : 0.4, ease: on ? 'expo.out' : 'power2.in', overwrite: true });
    };
    const set = (p) => {
      line?.style.setProperty('--draw', p.toFixed(4));
      line?.style.setProperty('--draw2', Math.max(0, (p - 0.1) / 0.9).toFixed(4));
      show(0, p > 0.02);
      show(1, p > 0.92);
    };
    set(0);
    const st = ScrollTrigger.create({ trigger: route, start: 'top 80%', end: 'top 30%', scrub: 0.6, onUpdate: (self) => set(self.progress), onRefresh: (self) => set(self.progress) });
    made.push([{ kill() {} }, st, ends, () => { line?.style.removeProperty('--draw'); line?.style.removeProperty('--draw2'); }]);
  }

  // The maker's signature: the two lines draw with the scroll; the mark rises as they meet, the leaf settles last.
  const maker = $('[data-maker]');
  if (maker) {
    const lines = $$('[data-maker-lines]', maker);
    const mark = $('[data-maker-mark]', maker);
    const leaf = $('.k-leaf', mark);
    const markTl = gsap.timeline({ paused: true })
      .fromTo(mark, { opacity: 0, y: 18, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'expo.out' })
      .fromTo(leaf, { scale: 0.2, rotate: -40, opacity: 0, transformOrigin: '0% 100%' }, { scale: 1, rotate: 0, opacity: 1, duration: 0.9, ease: 'back.out(2)' }, 0.25);
    markTl.progress(0).pause();
    let on = false;
    const set = (p) => {
      lines.forEach((l) => l.style.setProperty('--draw', p.toFixed(4)));
      const want = p > 0.55;
      if (want !== on) { on = want; if (want) markTl.play(); else markTl.reverse(); }
    };
    set(0);
    const st = ScrollTrigger.create({ trigger: maker, start: 'top 90%', end: 'center 45%', scrub: 0.6, onUpdate: (self) => set(self.progress), onRefresh: (self) => set(self.progress) });
    made.push([markTl, st, [mark, leaf], () => lines.forEach((l) => l.style.removeProperty('--draw'))]);
  }

  const fam = $$('[data-family]');
  if (fam.length) {
    const packs = $$('[data-family-pack]');
    const tl = gsap.timeline({ paused: true })
      .from(fam, { opacity: 0, y: 40, scale: 0.96, duration: 1, ease: 'expo.out', stagger: 0.12 })
      .from(packs, { opacity: 0, y: 36, rotate: 4, duration: 1, ease: 'expo.out', stagger: 0.12 }, 0.2);
    made.push([tl, replay(tl, fam[0].parentElement, 'top 82%'), [...fam, ...packs]]);
    // The Blue Wave rises behind the panels with the scroll.
    const waves = $('[data-family-waves]');
    if (waves) {
      const wt = gsap.fromTo(waves, { yPercent: 35 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: waves.parentElement, start: 'top 85%', end: 'bottom bottom', scrub: 0.8 } });
      made.push([wt, wt.scrollTrigger, [waves]]);
    }
  }

  const photo = $('[data-ab-photo]');
  if (photo) {
    const rtl = document.documentElement.dir === 'rtl';
    const tl = gsap.timeline({ paused: true })
      .fromTo(photo, { clipPath: rtl ? 'inset(0% 100% 100% 0% round 0px)' : 'inset(0% 0% 100% 100% round 0px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.4, ease: 'expo.inOut', clearProps: 'clipPath' })
      .fromTo($('img', photo), { scale: 1.14 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, 0.1);
    made.push([tl, replay(tl, photo, 'top 80%'), [photo, $('img', photo)]]);
  }

  return () => made.forEach(([tl, st, targets, extra]) => { st.kill(); tl.kill(); gsap.set((targets ?? []).filter(Boolean), { clearProps: 'opacity,transform,clipPath' }); extra?.(); });
});
