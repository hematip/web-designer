// About (redesign 2026-12-01). Two layers:
// - Always (any motion setting): the contact desk becomes tabs — one route shown at a time, arrow keys move between
//   tabs, and any link to #general, #scientific or #partnership (anywhere on the page or arriving with the URL) opens
//   that tab and brings the desk into view. Without JavaScript all three forms stand in order.
// - With motion: the Kondor Pharma mark rises (the leaf last) with its link; the two office cards rise in turn; section
//   heads and the availability row rise; on the shelf the wave draws in and the bottles rise out of its line one by one; the partners photograph opens from its corner;
//   switching tabs fades the new form in.
import { gsap, ScrollTrigger, mm, MQ, getLenis } from './motion.js';
import { SplitText } from 'gsap/SplitText';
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

  // The live geometry: where the line leaves the steps, where it lands, the flowing line, and the lengths of the
  // flowing line and the wave edge (for pacing).
  const geo = () => {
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
    return { phone, jv, dir, capY, flow, lc, lw };
  };

  const render = (u) => {
    const { phone, jv, dir, capY, flow, lc, lw } = geo();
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
  // the length of the run after the steps: the flowing line and the wave edge
  const size = () => { const { lc, lw } = geo(); return lc + lw; };
  return { render, reset, fam, size };
}

// The family's thread: the green line that ran along the products wave leaves the screen at one side and comes back in
// at the same side, lower down, running across the section as a wave to the other side. Each bottle sits in a trough
// (the line passes behind it) and the wave swells between them and on beyond the last one. It enters on the side where
// the wave's green ends: the left on desktop (the right in RTL); phones use the mirrored wave, so there it is the right
// (the left in RTL). Built in screen pixels from the live layout, written in the shelf drawing's 1440x320 units.
// layout() returns, for each bottle, the share of the thread drawn when the head reaches it.
function shelfThread(shelf) {
  const svg = shelf.querySelector('.shelf__wave');
  const thread = svg?.querySelector('[data-shelf-thread]');
  const packs = [...shelf.querySelectorAll('[data-shelf-pack]')];
  if (!thread || !packs.length) return null;
  const orig = thread.getAttribute('d');
  let len = 0;
  const layout = () => {
    const rtl = document.documentElement.dir === 'rtl';
    const phone = window.matchMedia('(max-width: 47.99rem)').matches;
    const fromLeft = rtl === phone;
    const r = svg.getBoundingClientRect();
    const W = r.width, Hs = r.height;
    if (!W || !Hs) return packs.map(() => 1);
    const base = (80 * Hs) / 320;
    const s = (x) => (fromLeft ? x - r.left : r.right - x);
    const box = packs.map((el) => { const q = el.getBoundingClientRect(); return [Math.min(s(q.left), s(q.right)), Math.max(s(q.left), s(q.right))]; });
    const cs = box.map(([m, z]) => (m + z) / 2).sort((m, n) => m - n);
    const c0 = cs[0], cN = cs[cs.length - 1];
    const P = cs.length > 1 ? (cN - c0) / (cs.length - 1) : 320;
    const A = Math.min(20, 0.06 * P);
    const E = Math.min(150, 0.4 * c0);
    const step = 4;
    const xs = [], ys = [];
    let phi = 0;
    for (let sx = -2; ; sx += step) {
      const x = Math.min(sx, W + 2);
      // phase: one wave per bottle spacing up to the last bottle, then lengthening as it runs out
      if (x <= cN) phi = (2 * Math.PI * (x - c0)) / P;
      else phi += (2 * Math.PI * step) / (P * (1 + 0.8 * smooth((x - cN) / P)));
      // no swell before the first bottle: there the line only eases down from where it came in
      const amp = x < c0 ? 0 : A * (1 + 0.6 * smooth((x - cN) / P));
      xs.push(x);
      ys.push(base - amp * (1 - Math.cos(phi)) - E * smooth((c0 - x) / c0));
      if (x >= W + 2) break;
    }
    const u = (x, y) => `${(((fromLeft ? x : W - x) * 1440) / W).toFixed(1)} ${((y * 320) / Hs).toFixed(2)}`;
    let d = '';
    const cum = [0];
    xs.forEach((x, i) => { d += `${i ? 'L' : 'M'}${u(x, ys[i])}`; if (i) cum.push(cum[i - 1] + Math.hypot(x - xs[i - 1], ys[i] - ys[i - 1])); });
    thread.setAttribute('d', d);
    len = cum[cum.length - 1];
    thread.style.strokeDasharray = `${len.toFixed(1)} ${(len + 10).toFixed(1)}`;
    // the head reaches a bottle at its near side
    return box.map(([m]) => { const k = xs.findIndex((x) => x >= m); return k < 0 ? 1 : cum[k] / len; });
  };
  const render = (t) => { thread.style.strokeDashoffset = ((len + 2) * (1 - t)).toFixed(1); };
  const reset = () => { thread.setAttribute('d', orig); thread.style.removeProperty('stroke-dasharray'); thread.style.removeProperty('stroke-dashoffset'); };
  return { layout, render, reset };
}

// A path drawn with a non-scaling stroke in a stretched drawing measures its dashes in screen pixels, so a dash sized
// in the path's own units falls short on wide screens. Its length on screen, to size the dash.
function screenLen(path, n = 240) {
  const svg = path.ownerSVGElement;
  const r = svg.getBoundingClientRect();
  const vb = svg.viewBox.baseVal;
  const sx = r.width / vb.width, sy = r.height / vb.height;
  const L = path.getTotalLength();
  let out = 0, q = path.getPointAtLength(0);
  for (let i = 1; i <= n; i++) { const pt = path.getPointAtLength((L * i) / n); out += Math.hypot((pt.x - q.x) * sx, (pt.y - q.y) * sy); q = pt; }
  return out;
}

// Reduced motion: the finished state, drawn once and kept on resize.
mm.add('(prefers-reduced-motion: reduce)', () => {
  const company = $('[data-company]');
  const crest = document.querySelector('[data-co-crest]');
  if (!company || !crest) return undefined;
  const link = companyLink(company, $('[data-co-path]', company), $$('[data-co-step]', company), crest);
  const shelf = $('[data-shelf]');
  const thread = shelf ? shelfThread(shelf) : null;
  const draw = () => { link.render(1); thread?.layout(); thread?.render(1); };
  draw();
  document.fonts?.ready.then(draw);
  window.addEventListener('resize', draw);
  window.addEventListener('load', draw);
  return () => { window.removeEventListener('resize', draw); window.removeEventListener('load', draw); link.reset(); thread?.reset(); };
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

  // Partners: the specification sheet fills itself in (client 2026-12-07). The heading's lines rise from a mask; the
  // heavy top rule draws from the reading start; then row by row the hairline draws, the label steps in and the
  // value follows line by line; the closing rule draws and the action and its note rise. Once, as the copy reaches
  // 80% of the screen; rewinds when scrolled back above it.
  const scene = $('[data-sheet-scene]');
  if (scene) {
    const rtl = document.documentElement.dir === 'rtl';
    const heading = $('.ab-title', scene);
    const sheet = $('[data-sheet]', scene);
    const rows = $$('[data-sheet-row]', scene);
    const dts = rows.map((r) => $('dt', r));
    const dds = rows.map((r) => $('dd', r));
    const tail = [$('.btn-row', scene), $('.ab-partners__note', scene)].filter(Boolean);
    let headLines = null;
    const ddLines = dds.map(() => null);
    let tl = null;
    const build = () => {
      if (!headLines || ddLines.some((l) => !l)) return;
      const p = tl ? tl.progress() : 0;
      const resume = !!tl && !tl.paused() && p < 1; // a re-split mid-play (fonts, width) must not freeze it
      tl?.revert(); // undo the old one first, so the new tweens read the real (resting) values
      tl = gsap.timeline({ paused: true })
        .from(headLines, { yPercent: 110, duration: 1.05, ease: 'expo.out', stagger: 0.09 }, 0)
        .fromTo(sheet, { '--rule-top': 0 }, { '--rule-top': 1, duration: 0.9, ease: 'power3.inOut' }, 0.3);
      let t = 0.8;
      rows.forEach((row, i) => {
        if (i) { tl.fromTo(row, { '--rule': 0 }, { '--rule': 1, duration: 0.7, ease: 'power3.inOut' }, t - 0.15); t += 0.2; }
        tl.from(dts[i], { opacity: 0, x: rtl ? 14 : -14, duration: 0.6, ease: 'power3.out' }, t)
          .from(ddLines[i], { opacity: 0, y: 14, duration: 0.7, ease: 'power3.out', stagger: 0.08 }, t + 0.12);
        t += 0.4 + 0.08 * ddLines[i].length;
      });
      tl.fromTo(sheet, { '--rule-end': 0 }, { '--rule-end': 1, duration: 0.9, ease: 'power3.inOut' }, t - 0.25)
        .from(tail, { opacity: 0, y: 22, duration: 0.9, ease: 'expo.out', stagger: 0.1 }, t + 0.15);
      tl.progress(p);
      if (resume) tl.play();
    };
    const splits = [
      SplitText.create(heading, { type: 'lines', mask: 'lines', autoSplit: true, onSplit: (self) => { headLines = self.lines; build(); } }),
      ...dds.map((dd, i) => SplitText.create(dd, { type: 'lines', autoSplit: true, onSplit: (self) => { ddLines[i] = self.lines; build(); } })),
    ];
    const st = ScrollTrigger.create({
      trigger: scene, start: 'top 80%', end: 'bottom top',
      onEnter: () => tl?.restart(), onEnterBack: () => { if (tl && tl.progress() === 0) tl.restart(); }, onLeaveBack: () => tl?.pause(0),
    });
    made.push([{ kill() { tl?.kill(); splits.forEach((s) => s.revert()); } }, st, [...dts, ...tail], () => {
      [sheet, ...rows].forEach((el) => { el.style.removeProperty('--rule-top'); el.style.removeProperty('--rule-end'); el.style.removeProperty('--rule'); });
    }]);
  }

  // Where to find Memowell®: "two offices, two addresses" (client 2026-12-07). The heading's lines rise from a mask
  // and the lead follows line by line. Then the sheet: the heavy top rule opens from the middle, the divider drops
  // from it, and in each half (the second a beat after the first) the country rises from a mask, the address is
  // written line by line as on an envelope, and the contact rows draw their hairlines and fill in. Once each, as
  // they reach the screen; rewound when scrolled back above.
  const lined = (els, onReady) => els.map((el, i) => SplitText.create(el, { type: 'lines', autoSplit: true, onSplit: (self) => onReady(i, self.lines) }));
  const routeHead = $('[data-route-head]');
  if (routeHead) {
    const title = $('.ab-title', routeHead);
    const leads = $$('.ab-lead > *', routeHead);
    let tLines = null;
    const lLines = leads.map(() => null);
    let tl = null;
    const build = () => {
      if (!tLines || lLines.some((l) => !l)) return;
      const p = tl ? tl.progress() : 0;
      const resume = !!tl && !tl.paused() && p < 1; // a re-split mid-play (fonts, width) must not freeze it
      tl?.revert();
      tl = gsap.timeline({ paused: true })
        .from(tLines, { yPercent: 110, duration: 1.05, ease: 'expo.out', stagger: 0.09 }, 0)
        .from(lLines.flat(), { opacity: 0, y: 16, duration: 0.8, ease: 'power3.out', stagger: 0.08 }, 0.35);
      tl.progress(p);
      if (resume) tl.play();
    };
    const splits = [
      SplitText.create(title, { type: 'lines', mask: 'lines', autoSplit: true, onSplit: (self) => { tLines = self.lines; build(); } }),
      ...lined(leads, (i, lines) => { lLines[i] = lines; build(); }),
    ];
    const st = ScrollTrigger.create({
      trigger: routeHead, start: 'top 85%', end: 'bottom top',
      onEnter: () => tl?.restart(), onEnterBack: () => { if (tl && tl.progress() === 0) tl.restart(); }, onLeaveBack: () => tl?.pause(0),
    });
    made.push([{ kill() { tl?.kill(); splits.forEach((s) => s.revert()); } }, st, []]);
  }

  const route = $('[data-route]');
  if (route) {
    const ends = $$('[data-route-end]', route);
    const second = ends[1];
    const phone = () => window.matchMedia('(max-width: 47.99rem)').matches;
    const countries = ends.map((e) => $('.office__country', e));
    const addr = ends.map((e) => [...$$('.office__company, .office__line, .office__npn', e)]);
    const rows = ends.map((e) => $$('.office__lines > div', e));
    const cells = rows.map((rs) => rs.map((r) => [...r.children]));
    let cLines = countries.map(() => null);
    let tl = null;
    const build = () => {
      if (cLines.some((l) => !l)) return;
      const p = tl ? tl.progress() : 0;
      const resume = !!tl && !tl.paused() && p < 1; // a re-split mid-play (fonts, width) must not freeze it
      tl?.revert();
      tl = gsap.timeline({ paused: true })
        .fromTo(route, { '--rule-top': 0 }, { '--rule-top': 1, duration: 1, ease: 'power3.inOut' }, 0);
      if (second && !phone()) tl.fromTo(second, { '--rule-v': 0 }, { '--rule-v': 1, duration: 1.1, ease: 'power2.inOut' }, 0.55);
      ends.forEach((e, i) => {
        const t = 0.45 + i * 0.35;
        tl.from(cLines[i], { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.08 }, t)
          .from(addr[i], { opacity: 0, y: 12, duration: 0.6, ease: 'power3.out', stagger: 0.09 }, t + 0.3);
        const r0 = t + 0.4 + 0.09 * addr[i].length;
        rows[i].forEach((r, j) => {
          tl.fromTo(r, { '--rule': 0 }, { '--rule': 1, duration: 0.6, ease: 'power3.inOut' }, r0 + j * 0.16)
            .from(cells[i][j], { opacity: 0, x: (document.documentElement.dir === 'rtl' ? 10 : -10), duration: 0.55, ease: 'power3.out', stagger: 0.06 }, r0 + j * 0.16 + 0.15);
        });
      });
      tl.progress(p);
      if (resume) tl.play();
    };
    const splits = countries.map((c, i) => SplitText.create(c, { type: 'lines', mask: 'lines', autoSplit: true, onSplit: (self) => { cLines[i] = self.lines; build(); } }));
    const st = ScrollTrigger.create({
      trigger: route, start: 'top 82%', end: 'bottom top',
      onEnter: () => tl?.restart(), onEnterBack: () => { if (tl && tl.progress() === 0) tl.restart(); }, onLeaveBack: () => tl?.pause(0),
    });
    made.push([{ kill() { tl?.kill(); splits.forEach((s) => s.revert()); } }, st, [], () => {
      [route, ...ends, ...rows.flat()].forEach((el) => { el.style.removeProperty('--rule-top'); el.style.removeProperty('--rule-v'); el.style.removeProperty('--rule'); });
    }]);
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
    // One scrubbed range: the steps line first, then the line flows on into the wave. A single driver, so the line is
    // always continuous.
    const link = crest ? companyLink(company, path, steps, crest) : null;
    let g = 1;
    const apply = (p) => { showSteps(clamp01(p / g)); link?.render(clamp01((p - g) / (1 - g))); };
    // One scroll range for the whole run, split by length (the steps line, then the flowing line and the wave edge),
    // so the head moves at one steady pace instead of speeding up once it leaves the steps.
    const split = () => {
      if (!link || !path) return 1;
      const r = path.getBoundingClientRect();
      const ls = window.matchMedia('(max-width: 47.99rem)').matches ? r.height : r.width;
      return Math.min(0.9, Math.max(0.1, ls / Math.max(1, ls + link.size())));
    };
    const st = ScrollTrigger.create({
      trigger: path, ...(link ? { start: 'top 90%', endTrigger: link.fam, end: 'top 10%' } : { start: 'top 82%', end: 'bottom 55%' }), scrub: 0.6,
      onRefresh: (self) => { g = split(); apply(self.progress); },
      onUpdate: (self) => apply(self.progress),
    });
    g = split();
    apply(st.progress);
    made.push([{ kill() {} }, st, steps, () => { path?.style.removeProperty('--p'); link?.reset(); }]);
  }

  // The shelf: the wave's lines draw and its hills fade up with the scroll; the bottles rise out of the thread (each
  // well ends on the line and hides what is below it) and their names follow.
  const shelf = $('[data-shelf]');
  if (shelf) {
    const svg = $('.shelf__wave', shelf);
    const hills = $$('[data-shelf-hill]', shelf);
    const packs = $$('[data-shelf-pack]', shelf);
    const labels = $$('[data-shelf-label]', shelf);
    // the wave's two crest lines draw with the hills, their dashes sized on screen
    const crests = svg ? $$('.shelf__crest', svg) : [];
    let lens = crests.map(() => 0);
    const measure = () => { lens = crests.map((el) => screenLen(el)); crests.forEach((el, i) => { el.style.strokeDasharray = `${lens[i].toFixed(1)} ${(lens[i] + 10).toFixed(1)}`; }); };
    const setDraw = (p) => crests.forEach((el, i) => { el.style.strokeDashoffset = ((lens[i] + 2) * (1 - p)).toFixed(1); });
    measure();
    setDraw(0);
    const ht = gsap.fromTo(hills, { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: shelf, start: 'top 95%', end: 'top 45%', scrub: 0.6, onUpdate: (self) => setDraw(self.progress), onRefresh: (self) => { measure(); setDraw(self.progress); } } });
    made.push([ht, ht.scrollTrigger, hills, () => crests.forEach((el) => { el.style.removeProperty('stroke-dasharray'); el.style.removeProperty('stroke-dashoffset'); })]);
    // The thread carries on from the products wave's green line. Once that line has left the screen (the section's
    // top at 10%), or sooner when the whole section is already in view (tall screens), the thread draws across the
    // shelf on its own, in time rather than with the scroll, so the bottles are never held back while the section
    // is in view (client 2026-12-07: scrubbed to the shelf's top, they stayed hidden on a framed section). Each
    // bottle rises out of the line as the head reaches it; scrolling back above that point draws the thread back
    // and the bottles sink. A hidden bottle shows no hover glow (data-down).
    const thread = shelfThread(shelf);
    const section = shelf.closest('section');
    const items = packs.map((pack) => pack.closest('.shelf__item'));
    const rises = packs.map((pack, i) => gsap.timeline({ paused: true })
      .fromTo(pack, { yPercent: 104 }, { yPercent: 0, duration: 1.2, ease: 'expo.out' })
      .fromTo(labels[i], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0.35));
    const up = rises.map(() => false);
    let at = packs.map(() => 0);
    const head = { t: 0 };
    const apply = () => {
      const t = head.t;
      thread?.render(t);
      rises.forEach((tl, i) => {
        const want = t > 0 && (!thread || t >= at[i]);
        if (want !== up[i]) { up[i] = want; items[i]?.toggleAttribute('data-down', !want); if (want) tl.play(); else tl.reverse(); }
      });
    };
    items.forEach((el) => el?.toggleAttribute('data-down', true));
    const run = gsap.to(head, { t: 1, duration: 1.9, ease: 'sine.inOut', paused: true, onUpdate: apply });
    const st = ScrollTrigger.create({
      trigger: section,
      // whichever comes first: the wave's line leaving the screen, or the bottles' base (the foot of the wells)
      // coming into view (98% of the screen), so a section framed on screen, or reached by its anchor, is never empty
      start: () => {
        const y = window.scrollY;
        const vh = window.innerHeight;
        const top = section.getBoundingClientRect().top + y;
        const well = shelf.querySelector('.shelf__well');
        const base = well ? well.getBoundingClientRect().bottom + y : top + section.offsetHeight;
        return Math.min(top - 0.1 * vh, base - 0.98 * vh);
      },
      end: 'max',
      onEnter: () => run.timeScale(1).play(),
      onLeaveBack: () => run.timeScale(1.6).reverse(),
      onRefresh: () => { if (thread) at = thread.layout(); apply(); },
    });
    if (thread) at = thread.layout();
    if (st.progress > 0) run.progress(1);
    apply();
    made.push([{ kill() { run.kill(); rises.forEach((tl) => tl.kill()); } }, st, [...packs, ...labels], () => { thread?.reset(); items.forEach((el) => el?.toggleAttribute('data-down', false)); }]);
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
