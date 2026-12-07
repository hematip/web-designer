// About (redesign 2026-12-01). Two layers:
// - Always (any motion setting): the contact desk becomes tabs — one route shown at a time, arrow keys move between
//   tabs, and any link to #general, #scientific or #partnership (anywhere on the page or arriving with the URL) opens
//   that tab and brings the desk into view. Without JavaScript all three forms stand in order.
// - With motion: the Kondor Pharma mark rises (the leaf last) with its link; the two office cards rise in turn; section
//   heads and the availability row rise; on the shelf the wave draws in and the bottles rise out of its line one by one; the partners photograph opens from its corner;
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

  // The offices: the two offices rise one after the other.
  const ends = $$('[data-route-end]');
  if (ends.length) {
    // The content of each office rises (not the office itself, which in the halves direction carries its tint).
    const parts = ends.flatMap((e) => [...e.children]);
    const tl = gsap.timeline({ paused: true }).fromTo(parts, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08 });
    made.push([tl, replay(tl, ends[0].parentElement, 'top 82%'), parts]);
  }

  // Kondor Pharma: the mark and the copy rise (the leaf settles on the mark); then, scrubbed with the scroll, the green
  // line draws through the four steps (each step appears as the line reaches it) and runs on into the wave's crest below.
  const company = $('[data-company]');
  if (company) {
    const rises = $$('[data-co-rise]', company);
    const leaf = $('[data-co-mark] .k-leaf', company);
    const tl = gsap.timeline({ paused: true })
      .fromTo(rises, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.12 });
    if (leaf) tl.fromTo(leaf, { scale: 0.2, rotate: -40, opacity: 0, transformOrigin: '0% 100%' }, { scale: 1, rotate: 0, opacity: 1, duration: 0.9, ease: 'back.out(2)' }, 0.3);
    made.push([tl, replay(tl, company, 'top 85%'), [...rises, leaf]]);

    const path = $('[data-co-path]', company);
    const steps = $$('[data-co-step]', company);
    const setP = (p) => path?.style.setProperty('--p', p.toFixed(4));
    const st = ScrollTrigger.create({
      trigger: path, start: 'top 82%', end: 'bottom 55%', scrub: 0.6,
      onUpdate: (self) => {
        setP(self.progress);
        steps.forEach((el, i) => { const k = gsap.utils.clamp(0, 1, (self.progress * steps.length - i) * 1.6); gsap.set(el, { opacity: k, y: (1 - k) * 18 }); });
      },
      onRefresh: (self) => setP(self.progress),
    });
    setP(st.progress);
    made.push([{ kill() {} }, st, steps, () => path?.style.removeProperty('--p')]);

    const crest = document.querySelector('[data-co-crest]');
    const fam = crest?.closest('section');
    if (crest && fam) {
      const setC = (c) => fam.style.setProperty('--c', c.toFixed(4));
      const cs = ScrollTrigger.create({ trigger: fam, start: 'top 88%', end: 'top 35%', scrub: 0.6, onUpdate: (self) => setC(self.progress) });
      setC(cs.progress);
      made.push([{ kill() {} }, cs, [], () => fam.style.removeProperty('--c')]);
    }
  }

  // The shelf: the wave's lines draw and its hills fade up with the scroll; then the bottles rise one by one out of the
  // shelf line (each well ends on the line and hides what is below it) and their names follow.
  const shelf = $('[data-shelf]');
  if (shelf) {
    const svg = $('.shelf__wave', shelf);
    const hills = $$('[data-shelf-hill]', shelf);
    const packs = $$('[data-shelf-pack]', shelf);
    const labels = $$('[data-shelf-label]', shelf);
    const setDraw = (p) => svg?.style.setProperty('--draw', p.toFixed(4));
    setDraw(0);
    const ht = gsap.fromTo(hills, { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: shelf, start: 'top 95%', end: 'top 45%', scrub: 0.6, onUpdate: (self) => setDraw(self.progress), onRefresh: (self) => setDraw(self.progress) } });
    made.push([ht, ht.scrollTrigger, hills, () => svg?.style.removeProperty('--draw')]);
    const tl = gsap.timeline({ paused: true })
      .fromTo(packs, { yPercent: 104 }, { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.14 })
      .fromTo(labels, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.14 }, 0.35);
    made.push([tl, replay(tl, shelf, 'top 62%'), [...packs, ...labels]]);
  }

  // The label shape across the partners / contact border drifts slowly with the scroll (rises and turns a little).
  const drift = $('[data-ab-drift]');
  if (drift) {
    const tw = gsap.fromTo(drift, { yPercent: 14, rotate: -7 }, { yPercent: -10, rotate: 5, ease: 'none', scrollTrigger: { trigger: drift.parentElement, start: 'top bottom', end: 'top top', scrub: 0.9 } });
    made.push([tw, tw.scrollTrigger, [drift]]);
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
