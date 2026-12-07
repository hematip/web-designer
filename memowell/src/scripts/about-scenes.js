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

// ---- Kondor Pharma: the steps line runs on into the wave ----
// After the fourth step the green line turns down, comes into the top of the products section and lays down as the
// edge of its wave; the wave rises out of the flat edge behind the line's head. One path in the page (the turn and
// the drop, measured from the live layout) and the wave's own edge (the fill shape and its green stroke, morphed in
// the wave's 1440x120 units). render(u): 0 = nothing past the steps, the wave flat; 1 = the line in, the wave formed.
// The products wave (the same shape is in About.astro for the no-script state): its end-side point sits at the top of
// the edge and leaves steeply downwards into a deep trough, so the line that lands there turns softly into it; then a
// crest and a second, shallower trough. Phones land the line at the start side, so they use the mirror image.
const WAVE = [[1440, 2], [1426, 52], [1300, 108], [1160, 108], [960, 108], [840, 36], [640, 36], [480, 36], [340, 96], [190, 96], [110, 96], [50, 74], [0, 62]];
// Before the line arrives the edge is a straight line at the wave's middle height, so as the line passes the crest rises
// and the troughs deepen.
const MID = 70;
const SPAN = 320;
const N = 360;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (v) => { const t = clamp01(v); return t * t * (3 - 2 * t); };
// The wave's height (units) at x, on the Bezier outline above.
const waveAt = (x) => {
  for (let i = 0; i < WAVE.length - 1; i += 3) {
    const [x0, x1, x2, x3] = [WAVE[i][0], WAVE[i + 1][0], WAVE[i + 2][0], WAVE[i + 3][0]];
    if (x > x0 + 1e-6 || x < x3 - 1e-6) continue;
    const bx = (t) => (1 - t) ** 3 * x0 + 3 * (1 - t) ** 2 * t * x1 + 3 * (1 - t) * t * t * x2 + t ** 3 * x3;
    let lo = 0, hi = 1;
    for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (bx(m) > x) lo = m; else hi = m; }
    const t = (lo + hi) / 2;
    const [y0, y1, y2, y3] = [WAVE[i][1], WAVE[i + 1][1], WAVE[i + 2][1], WAVE[i + 3][1]];
    return (1 - t) ** 3 * y0 + 3 * (1 - t) ** 2 * t * y1 + 3 * (1 - t) * t * t * y2 + t ** 3 * y3;
  }
  return MID;
};
// Sampled every 4 units, so the shape can be blended point by point and stays smooth while it forms.
const WAVE_T = Array.from({ length: N + 1 }, (_, i) => waveAt((i * 1440) / N));
function companyLink(company, path, steps, crest) {
  const svg = crest.ownerSVGElement;
  const fill = svg.querySelector('path:not([data-co-crest])');
  const fam = svg.closest('section');
  const ns = 'http://www.w3.org/2000/svg';
  const over = document.createElementNS(ns, 'svg');
  over.setAttribute('class', 'co-link');
  over.setAttribute('aria-hidden', 'true');
  over.setAttribute('focusable', 'false');
  const turn = document.createElementNS(ns, 'path');
  turn.setAttribute('pathLength', '1');
  over.append(turn);
  company.append(over);
  const orig = { fill: fill.getAttribute('d'), crest: crest.getAttribute('d') };

  const render = (u) => {
    const rtl = document.documentElement.dir === 'rtl';
    const phone = window.matchMedia('(max-width: 47.99rem)').matches;
    const tablet = !phone && window.matchMedia('(max-width: 63.99rem)').matches;
    const c = company.getBoundingClientRect();
    const w = svg.getBoundingClientRect();
    const pr = path.getBoundingClientRect();
    const e = rtl ? -1 : 1;
    // Desktop/tablet: from the end of the steps line the green line flows down in a slanted S to the wave's end point
    // at the screen's end edge and comes back along the wave from there. Phones: the vertical line flows on down to
    // the wave's end point at the start edge.
    let sx, sy, ex, dir;
    if (phone) {
      sx = rtl ? pr.right - 1 : pr.left + 1; sy = pr.bottom; ex = rtl ? c.width : 0; dir = 1;
    } else {
      const last = steps[steps.length - 1];
      const ref = tablet && last ? last.getBoundingClientRect() : pr;
      sx = rtl ? ref.left : ref.right; sy = ref.top + 1; ex = rtl ? 0 : c.width; dir = -1;
    }
    const jv = dir < 0 ? 1440 : 0;
    const sx0 = sx - c.left, sy0 = sy - c.top;
    const capY = (v) => w.top + (v / 120) * w.height - c.top;
    const P = (x, y2) => `${x.toFixed(1)} ${y2.toFixed(1)}`;
    // The flowing line to (ex, ey): its path and its length (approximate, for pacing).
    const flow = (ey) => {
      const dx = ex - sx0, dy = Math.max(1, ey - sy0);
      if (phone) {
        const s = Math.sign(dx) || -e, tE = [s * Math.cos(1.3), Math.sin(1.3)];
        const c1 = [sx0, sy0 + 0.38 * dy], c2 = [ex - tE[0] * 0.34 * dy, ey - tE[1] * 0.34 * dy];
        return { d: `M${P(sx0, sy0)}C${P(...c1)} ${P(...c2)} ${P(ex, ey)}`, len: 1.08 * Math.hypot(dx, dy) };
      }
      const sg = Math.sign(dx) || e;
      const m = [sx0 + 0.35 * dx, sy0 + 0.46 * dy];
      const tM = [sg * Math.cos(1.4), Math.sin(1.4)];
      const tE = [sg * Math.cos(1.3), Math.sin(1.3)];
      const k1 = 0.4 * Math.hypot(m[0] - sx0, m[1] - sy0), k2 = 0.4 * Math.hypot(ex - m[0], ey - m[1]);
      // the first handle never runs past the room there is, so a narrow margin gives a clean bend, not a bulge
      const c1 = [sx0 + sg * Math.min(k1, 0.8 * Math.abs(dx)), sy0], c2 = [m[0] - tM[0] * k1, m[1] - tM[1] * k1];
      const c3 = [m[0] + tM[0] * k2, m[1] + tM[1] * k2], c4 = [ex - tE[0] * k2, ey - tE[1] * k2];
      return { d: `M${P(sx0, sy0)}C${P(...c1)} ${P(...c2)} ${P(...m)}C${P(...c3)} ${P(...c4)} ${P(ex, ey)}`, len: 1.08 * (k1 + k2) / 0.4 };
    };
    const lc = flow(capY(WAVE[0][1])).len;
    const lw = w.width;
    const f = lc / (lc + lw);
    const uc = clamp01(u / f);
    const uw = clamp01((u - f) / (1 - f));
    // h: the green's head along the wave (units). The wave is formed up to the head and eases back to the straight
    // middle line over SPAN ahead of it; while the line comes down, the landing end rises to meet it.
    const h = jv + dir * uw * 1440;
    const hh = h + dir * SPAN * (smooth(uc) - 1);
    const y = new Array(N + 1);
    for (let i = 0; i <= N; i++) {
      const x = (i * 1440) / N;
      const k = smooth((dir < 0 ? x - hh : hh - x) / SPAN);
      y[i] = MID + ((phone ? WAVE_T[N - i] : WAVE_T[i]) - MID) * k;
    }
    const yAt = (x) => { const r = (clamp01(x / 1440) * N); const i = Math.min(N - 1, Math.floor(r)); return y[i] + (y[i + 1] - y[i]) * (r - i); };
    const ey = capY(y[dir < 0 ? N : 0]);
    turn.setAttribute('d', flow(ey).d);
    turn.style.strokeDashoffset = (1 - uc).toFixed(4);
    over.style.height = `${Math.ceil(ey + 4)}px`;
    let d = `M0 0H1440V${y[N].toFixed(2)}`;
    for (let i = N - 1; i >= 0; i--) d += `L${((i * 1440) / N).toFixed(1)} ${y[i].toFixed(2)}`;
    fill.setAttribute('d', `${d}Z`);
    // The green edge: only from where the line came in to its head, traced on the current shape.
    const hx = Math.min(1440, Math.max(0, h));
    let line = '';
    if (uw > 0) {
      const n = Math.max(2, Math.ceil(Math.abs(hx - jv) / 4));
      for (let i = 0; i <= n; i++) { const x = jv + ((hx - jv) * i) / n; line += `${i ? 'L' : 'M'}${x.toFixed(1)} ${yAt(x).toFixed(2)}`; }
    }
    crest.setAttribute('d', line || 'M0 0');
    crest.style.strokeDasharray = 'none';
    crest.style.visibility = line ? 'visible' : 'hidden';
  };
  const reset = () => {
    over.parentNode?.removeChild(over);
    fill.setAttribute('d', orig.fill);
    crest.setAttribute('d', orig.crest);
    crest.style.removeProperty('stroke-dasharray');
    crest.style.removeProperty('visibility');
  };
  return { render, reset, fam };
}

// Reduced motion: the finished state, drawn once and kept on resize.
mm.add('(prefers-reduced-motion: reduce)', () => {
  const company = $('[data-company]');
  const crest = document.querySelector('[data-co-crest]');
  if (!company || !crest) return undefined;
  const link = companyLink(company, $('[data-co-path]', company), $$('[data-co-step]', company), crest);
  const draw = () => link.render(1);
  draw();
  document.fonts?.ready.then(draw);
  window.addEventListener('resize', draw);
  return () => { window.removeEventListener('resize', draw); link.reset(); };
});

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
    const crest = document.querySelector('[data-co-crest]');
    const setP = (p) => path?.style.setProperty('--p', p.toFixed(4));
    const showSteps = (p) => {
      setP(p);
      steps.forEach((el, i) => { const k = gsap.utils.clamp(0, 1, (p * steps.length - i) * 1.6); gsap.set(el, { opacity: k, y: (1 - k) * 18 }); });
    };
    // One scrubbed range: the steps line first (until the steps' bottom reaches 55% of the screen), then the line flows
    // on into the wave. A single driver, so the line is always continuous.
    const link = crest ? companyLink(company, path, steps, crest) : null;
    const stepsEnd = ScrollTrigger.create({ trigger: path, start: 'bottom 55%' });
    let g = 1;
    const apply = (p) => { showSteps(clamp01(p / g)); link?.render(clamp01((p - g) / (1 - g))); };
    const st = ScrollTrigger.create({
      trigger: path, start: 'top 82%', ...(link ? { endTrigger: link.fam, end: 'top 20%' } : { end: 'bottom 55%' }), scrub: 0.6,
      onRefresh: (self) => { g = link ? Math.min(0.95, Math.max(0.05, (stepsEnd.start - self.start) / Math.max(1, self.end - self.start))) : 1; apply(self.progress); },
      onUpdate: (self) => apply(self.progress),
    });
    apply(st.progress);
    made.push([{ kill() {} }, st, steps, () => { stepsEnd.kill(); path?.style.removeProperty('--p'); link?.reset(); }]);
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
