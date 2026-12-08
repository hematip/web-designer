// Science as a clinical dossier (2026-12-01, client: the combined direction). Motion serves the argument:
// - every section's divider rule draws across as it arrives, and its rail, title and key line rise in;
// - Results: the headline figures count up (from 0, keeping their sign and decimals) when they reach the screen;
// - Mechanism: the pathway builds with the scroll, step by step (inflammatory molecules → enzymes → aggregates →
//   memory decline); then the Memowell® compounds arrive above the enzymes step, block it, and the steps after it fade;
// - Monitoring: the timeline fills and its stops light; the CBC markers move up or down in turn.
// Entrances replay when a section is entered again; scrubbed parts follow the scroll both ways. Reduced motion and
// no-JS: the resolved dossier (pathway blocked, markers in place).
import { gsap, ScrollTrigger, SplitText, mm, MQ } from './motion.js';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

mm.add(MQ.motion, () => {
  const made = [];
  const wide = window.matchMedia('(min-width: 64rem)').matches;
  const replay = (tl, trigger, start) => ScrollTrigger.create({
    trigger, start, end: 'bottom top',
    onEnter: () => tl.restart(), onEnterBack: () => tl.restart(),
    onLeaveBack: () => tl.pause(0),
  });

  // Sections: the rule draws, then rail, title and key line rise; table and sheet rows step in.
  $$('[data-dx]').forEach((sec) => {
    const grid = $('.dx-sec__grid', sec);
    const parts = [$('.dx-rail', sec), $('.dx-title:not([data-own])', sec), $('[data-dx-key]', sec)].filter(Boolean);
    const rows = $$('[data-dx-row]', sec);
    const tl = gsap.timeline({ paused: true });
    if (grid) tl.fromTo(grid, { '--rule': 0 }, { '--rule': 1, duration: 1.1, ease: 'expo.inOut' }, 0);
    tl.from(parts, { opacity: 0, y: 28, duration: 0.9, ease: 'expo.out', stagger: 0.1 }, 0.25);
    if (rows.length) tl.from(rows, { opacity: 0, y: 16, duration: 0.7, ease: 'power3.out', stagger: 0.06 }, 0.5);
    made.push([tl, replay(tl, sec, 'top 82%'), [grid, ...parts, ...rows]]);
  });

  // Background steps: the line draws with the scroll; each step (point, number, paragraph) arrives as the line reaches
  // it. Across on wide screens, down the points on phones. Scrubbed, so it follows the scroll both ways.
  const steps = $('[data-dx-steps]');
  if (steps) {
    const items = $$('[data-dx-step]', steps);
    const stack = !window.matchMedia('(min-width: 48rem)').matches;
    const tl = gsap.timeline({ paused: true });
    tl.fromTo(steps, { '--draw': 0 }, { '--draw': 1, duration: 1, ease: 'none' }, 0);
    items.forEach((it, i) => {
      const at = (i / items.length) * 0.92;
      tl.fromTo(it, { '--pt': 0 }, { '--pt': 1, duration: 0.08, ease: 'back.out(3)' }, at)
        .from($('.dx-step__n', it), { opacity: 0, y: 14, duration: 0.16, ease: 'power2.out' }, at + 0.02)
        .from($('.dx-step__body', it), { opacity: 0, y: 18, duration: 0.22, ease: 'power2.out' }, at + 0.05);
    });
    // Where the steps already show at the top of the page (tall screens), they wait for the first scroll instead of
    // arriving half-drawn (client 2026-12-08): the start is never before scroll position 1.
    const top = () => steps.getBoundingClientRect().top + window.scrollY;
    const startAt = () => Math.max(1, top() - (stack ? 0.82 : 0.85) * window.innerHeight);
    const st = ScrollTrigger.create({
      trigger: steps, animation: tl, scrub: 0.6, invalidateOnRefresh: true,
      start: startAt,
      end: () => stack
        ? Math.max(startAt() + 0.5 * window.innerHeight, top() + steps.offsetHeight - 0.7 * window.innerHeight)
        : startAt() + 0.42 * window.innerHeight,
    });
    made.push([tl, st]);
  }

  // Results rows and closing band (client 2026-12-08): each study row rises in as it arrives (label and text after the
  // chart side); the quiet conclusion frame fades up gently. Replays on re-entry from below.
  $$('[data-rs]').forEach((row) => {
    const tl = gsap.timeline({ paused: true });
    const kids = [...row.children];
    tl.from(kids, { opacity: 0, y: 24, duration: 0.7, ease: 'power3.out', stagger: 0.12 }, 0);
    made.push([tl, replay(tl, row, 'top 85%'), kids]);
  });
  const band = $('[data-rs-band]');
  if (band) {
    const tl = gsap.timeline({ paused: true });
    tl.from(band, { opacity: 0, y: 16, duration: 0.7, ease: 'power3.out' }, 0);
    made.push([tl, replay(tl, band, 'top 85%'), [band]]);
  }

  // Composition: the sheet writes itself (client 2026-12-08, same grammar as About's partners sheet). The title's lines
  // rise from a mask; each note's cyan bar grows down, its text steps in and its number counts up (333, 40, 90); the
  // sheet's top rule draws from the reading start, then row by row the hairline draws, the label steps in and the
  // value follows line by line; the closing rule draws and the note under the sheet rises. Once, as it reaches 80% of
  // the screen; rewinds when scrolled back above it.
  const cs = $('[data-cs]');
  if (cs) {
    const rtl = document.documentElement.dir === 'rtl';
    const title = $('.dx-title', cs);
    const notes = $$('[data-cs-notes] li', cs);
    const sheet = $('[data-cs-sheet]', cs);
    const rows = $$('[data-cs-row]', cs);
    const dts = rows.map((r) => $('dt', r));
    const dds = rows.map((r) => $('dd', r));
    const tail = [$('.dx-sheet__note', cs)].filter(Boolean);
    // The notes' leading numbers, counted up in their own text node (restored on cleanup).
    const counts = notes.map((li) => {
      const node = li.firstChild;
      const m = node && node.nodeType === 3 ? node.textContent.match(/^(\d+)(.*)$/s) : null;
      return m ? { node, orig: node.textContent, n: +m[1], rest: m[2] } : null;
    });
    let tLines = null;
    const ddLines = dds.map(() => null);
    let tl = null;
    const build = () => {
      if (!tLines || ddLines.some((l) => !l)) return;
      const p = tl ? tl.progress() : 0;
      tl?.revert();
      // Pace (client 2026-12-08: "too slow"): the whole sequence plays at 1.8×.
      tl = gsap.timeline({ paused: true }).timeScale(1.8).from(tLines, { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.09 }, 0);
      notes.forEach((li, i) => {
        const at = 0.35 + i * 0.18;
        tl.fromTo(li, { '--bar': 0 }, { '--bar': 1, duration: 0.45, ease: 'power3.out' }, at)
          .from(li, { opacity: 0, x: rtl ? 10 : -10, duration: 0.5, ease: 'power3.out' }, at + 0.12);
        const c = counts[i];
        if (c) {
          const o = { v: 0 };
          tl.fromTo(o, { v: 0 }, { v: c.n, duration: 0.9, ease: 'power2.out', onUpdate: () => { c.node.textContent = Math.round(o.v) + c.rest; } }, at + 0.12);
        }
      });
      // The sheet (client 2026-12-08, second "faster"): rows follow each other about twice as tightly as before
      // (step 0.16 + 0.035 per value line, was 0.32 + 0.07; rules 0.45, was 0.7–0.9; first row at 0.55, was 0.8).
      tl.fromTo(sheet, { '--rule-top': 0 }, { '--rule-top': 1, duration: 0.6, ease: 'power3.inOut' }, 0.25);
      let t = 0.55;
      rows.forEach((row, i) => {
        if (i) { tl.fromTo(row, { '--rule': 0 }, { '--rule': 1, duration: 0.45, ease: 'power3.inOut' }, t - 0.1); t += 0.1; }
        tl.from(dts[i], { opacity: 0, x: rtl ? 14 : -14, duration: 0.45, ease: 'power3.out' }, t)
          .from(ddLines[i], { opacity: 0, y: 12, duration: 0.5, ease: 'power3.out', stagger: 0.035 }, t + 0.06);
        t += 0.16 + 0.035 * ddLines[i].length;
      });
      tl.fromTo(sheet, { '--rule-end': 0 }, { '--rule-end': 1, duration: 0.6, ease: 'power3.inOut' }, t - 0.15);
      if (tail.length) tl.from(tail, { opacity: 0, y: 18, duration: 0.6, ease: 'expo.out' }, t + 0.05);
      tl.progress(p);
    };
    const splits = [
      SplitText.create(title, { type: 'lines', mask: 'lines', autoSplit: true, onSplit: (self) => { tLines = self.lines; build(); } }),
      ...dds.map((dd, i) => SplitText.create(dd, { type: 'lines', autoSplit: true, onSplit: (self) => { ddLines[i] = self.lines; build(); } })),
    ];
    const st = ScrollTrigger.create({
      trigger: cs, start: 'top 88%', end: 'bottom top',
      onEnter: () => tl?.restart(), onEnterBack: () => { if (tl && tl.progress() === 0) tl.restart(); }, onLeaveBack: () => tl?.pause(0),
    });
    made.push([{ kill() { tl?.revert(); splits.forEach((s) => s.revert()); counts.forEach((c) => { if (c) c.node.textContent = c.orig; }); } }, st, [...notes, ...dts, ...tail], () => {
      [sheet, ...rows, ...notes].forEach((el) => { for (const k of ['--rule-top', '--rule-end', '--rule', '--bar']) el.style.setProperty(k, ''); });
    }]);
  }

  // Results: count the figures up.
  const figs = $('[data-dx-figs]');
  if (figs) {
    const els = $$('[data-dx-count]', figs);
    const orig = els.map((e) => e.textContent);
    const tl = gsap.timeline({ paused: true });
    els.forEach((el, i) => {
      const m = orig[i].match(/^([+−-]?)(\d+(?:\.(\d+))?)(.*)$/);
      if (!m) return;
      const [, sign, num, dec = '', rest] = m;
      const box = { v: 0 };
      tl.fromTo(box, { v: 0 }, { v: Number(num), duration: 1.8, ease: 'expo.out', onUpdate: () => { el.textContent = sign + box.v.toFixed(dec.length) + rest; } }, i * 0.15);
      tl.from(el.closest('.dx-fig'), { opacity: 0, y: 30, duration: 0.9, ease: 'expo.out' }, i * 0.15);
    });
    made.push([tl, replay(tl, figs, 'top 80%'), [...els.map((e) => e.closest('.dx-fig'))], () => els.forEach((e, i) => { e.textContent = orig[i]; })]);
  }

  // Mechanism: the pathway builds with the scroll.
  const pw = $('[data-pw]');
  if (pw) {
    const steps = $$('[data-pw-step]', pw);
    pw.classList.add('is-staged');
    pw.classList.remove('is-done');
    const set = (p) => {
      const n = steps.length;
      // four steps light in the first 60% of the range, the blocker arrives at 72% and holds
      steps.forEach((s, i) => s.classList.toggle('is-on', p >= 0.04 + (i / n) * 0.56));
      pw.classList.toggle('is-done', p >= 0.72);
    };
    set(0);
    const st = ScrollTrigger.create({ trigger: pw, start: wide ? 'top 85%' : 'top 90%', end: wide ? 'center 40%' : 'center 45%', onUpdate: (self) => set(self.progress), onRefresh: (self) => set(self.progress) });
    made.push([{ kill() {} }, st, [], () => { pw.classList.remove('is-staged'); pw.classList.add('is-done'); steps.forEach((s) => s.classList.remove('is-on')); }]);
  }

  // Monitoring: the timeline fills, stops light; markers move.
  const fu = $('[data-fu]');
  if (fu) {
    const stops = $$('[data-fu-stop]', fu);
    const markers = $$('[data-fu-marker]', fu);
    fu.classList.add('is-staged');
    const tl = gsap.timeline({ paused: true });
    // Each segment draws from its dot to the next as that next stop lights.
    stops.forEach((s, i) => {
      tl.add(() => s.classList.add('is-on'), 0.2 + i * 0.5).from(s, { opacity: 0, x: -14, duration: 0.7, ease: 'power3.out' }, 0.15 + i * 0.5);
      if (i < stops.length - 1) tl.fromTo(s, { '--seg': 0 }, { '--seg': 1, duration: 0.5, ease: 'power1.inOut', immediateRender: true }, 0.2 + i * 0.5);
    });
    markers.forEach((m, i) => {
      const up = m.classList.contains('fu__marker--up');
      tl.from(m, { opacity: 0, y: 14, duration: 0.6, ease: 'power3.out' }, 0.4 + i * 0.12)
        .from($('.fu__arrow svg', m), { y: up ? 10 : -10, opacity: 0, duration: 0.7, ease: 'back.out(2.4)' }, 0.55 + i * 0.12);
    });
    const st = ScrollTrigger.create({ trigger: fu, start: 'top 80%', end: 'bottom top',
      onEnter: () => tl.restart(), onEnterBack: () => tl.restart(),
      onLeaveBack: () => { tl.pause(0); stops.forEach((s) => s.classList.remove('is-on')); } });
    made.push([tl, st, [...stops, ...markers, ...markers.map((m) => $('.fu__arrow svg', m))], () => { fu.classList.remove('is-staged'); stops.forEach((s) => s.style.removeProperty('--seg')); }]);
  }

  return () => made.forEach(([tl, st, targets, extra]) => { st.kill(); tl.kill(); if (targets?.length) gsap.set(targets.filter(Boolean), { clearProps: 'opacity,transform,--rule' }); extra?.(); });
});

// The trial chart (2026-12-01, client: engaging motion for the charts and tables). When it reaches the screen: the
// zero line draws across and the grid fades in; then each group (placebo of both panels, then K-Vie™) builds — the
// box grows out of the zero line to its quartiles, the whiskers extend from the box and their caps appear, the median
// and mean marks appear, the outliers drop into place — and last the significance stars pop above K-Vie™. The table view
// below wipes in row by row. The studies table: each row wipes in from the reading start, one after another, its DOI
// links settling last. Replays on re-entry from below. Reduced motion and no-JS: the finished chart and tables.
mm.add(MQ.motion, () => {
  const made = [];
  const rtl = document.documentElement.dir === 'rtl';
  const wipeFrom = rtl ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)';
  const replay = (tl, trigger, start) => ScrollTrigger.create({
    trigger, start, end: 'bottom top',
    onEnter: () => tl.restart(), onEnterBack: () => tl.restart(), onLeaveBack: () => tl.pause(0),
  });

  // Pace (client 2026-12-08: a little faster, less waiting): the whole build plays at 1.25×, the boxes start sooner
  // after the zero line and follow each other more closely, and it starts a little earlier on the scroll.
  const TC_START = 0.45, TC_STEP = 0.24;
  $$('[data-tc]').forEach((chart) => {
    const tl = gsap.timeline({ paused: true }).timeScale(1.25);
    const zero = $$('[data-tc-line="zero"]', chart);
    const grid = $$('[data-tc-line="grid"]', chart);
    tl.fromTo(zero, { attr: { 'stroke-dasharray': '0 400' } }, { attr: { 'stroke-dasharray': '400 0' }, duration: 0.9, ease: 'power2.inOut' }, 0)
      .from(grid, { opacity: 0, duration: 0.6, stagger: 0.03 }, 0.2);
    const groups = $$('[data-tc-group]', chart);
    const order = [...groups.filter((_, i) => i % 2 === 0), ...groups.filter((_, i) => i % 2 === 1)];
    order.forEach((g, k) => {
      const at = TC_START + k * TC_STEP;
      // Attributes, not transforms, so every mark lands exactly on its drawn value.
      const zeroY = +g.dataset.zero;
      const box = $('[data-tc-box]', g), up = $('[data-tc-wh="up"]', g), down = $('[data-tc-wh="down"]', g);
      const by = +box.getAttribute('y'), bh = +box.getAttribute('height');
      const origin = Math.min(Math.max(zeroY, by), by + bh); // the zero line, clamped into the box
      const upTop = +up.getAttribute('y1'), downEnd = +down.getAttribute('y2');
      tl.fromTo(box, { attr: { y: origin, height: 0 } }, { attr: { y: by, height: bh }, duration: 0.8, ease: 'expo.out' }, at)
        .fromTo(up, { attr: { y1: by } }, { attr: { y1: upTop }, duration: 0.6, ease: 'power3.out' }, at + 0.35)
        .fromTo(down, { attr: { y2: by + bh } }, { attr: { y2: downEnd }, duration: 0.6, ease: 'power3.out' }, at + 0.35)
        .from($$('[data-tc-cap]', g), { opacity: 0, duration: 0.3 }, at + 0.8)
        .from($$('[data-tc-mark]', g), { opacity: 0, duration: 0.35 }, at + 0.55)
        .from($$('[data-tc-out]', g), { opacity: 0, y: -14, duration: 0.6, ease: 'bounce.out', stagger: 0.06 }, at + 0.85);
    });
    const stars = $$('[data-tc-star]', chart);
    if (stars.length) tl.from(stars, { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'back.out(3)', stagger: 0.1 }, TC_START + order.length * TC_STEP + 0.5);
    const cells = $$('[data-tc-row]', chart).flatMap((r) => [...r.children]);
    if (cells.length) tl.fromTo(cells, { clipPath: wipeFrom }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power2.out', stagger: 0.025, clearProps: 'clipPath' }, 1.2);
    made.push([tl, replay(tl, chart, 'top 85%')]);
  });

  const studies = $('#studies .studies-table');
  if (studies) {
    const tl = gsap.timeline({ paused: true });
    tl.from($$('thead th', studies), { opacity: 0, y: -8, duration: 0.5, stagger: 0.05, ease: 'power2.out' }, 0);
    $$('tbody tr', studies).forEach((r, i) => {
      tl.fromTo([...r.children], { clipPath: wipeFrom }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'expo.out', stagger: 0.06, clearProps: 'clipPath' }, 0.3 + i * 0.22)
        .from($$('.doi-list li', r), { opacity: 0, x: rtl ? -10 : 10, duration: 0.5, ease: 'power2.out', stagger: 0.06 }, 0.75 + i * 0.22);
    });
    made.push([tl, replay(tl, studies, 'top 80%')]);
  }
  return () => made.forEach(([tl, st]) => { st.kill(); tl.revert(); });
});
