// Science as a clinical dossier (2026-12-01, client: the combined direction). Motion serves the argument:
// - every section's heavy rule draws across as it arrives, and its rail, title and key line rise in;
// - Results: the headline figures count up (from 0, keeping their sign and decimals) when they reach the screen;
// - Mechanism: the pathway builds with the scroll, step by step (inflammatory molecules → enzymes → aggregates →
//   memory decline); then the Memowell® compounds arrive above the enzymes step, block it, and the steps after it fade;
// - Monitoring: the timeline fills and its stops light; the CBC markers move up or down in turn.
// Entrances replay when a section is entered again; scrubbed parts follow the scroll both ways. Reduced motion and
// no-JS: the resolved dossier (pathway blocked, markers in place).
import { gsap, ScrollTrigger, mm, MQ } from './motion.js';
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
    const parts = [$('.dx-rail', sec), $('.dx-title', sec), $('[data-dx-key]', sec)].filter(Boolean);
    const rows = $$('[data-dx-row]', sec);
    const tl = gsap.timeline({ paused: true });
    if (grid) tl.fromTo(grid, { '--rule': 0 }, { '--rule': 1, duration: 1.1, ease: 'expo.inOut' }, 0);
    tl.from(parts, { opacity: 0, y: 28, duration: 0.9, ease: 'expo.out', stagger: 0.1 }, 0.25);
    if (rows.length) tl.from(rows, { opacity: 0, y: 16, duration: 0.7, ease: 'power3.out', stagger: 0.06 }, 0.5);
    made.push([tl, replay(tl, sec, 'top 82%'), [grid, ...parts, ...rows]]);
  });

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
    const line = $('.fu__line', fu);
    const stops = $$('[data-fu-stop]', fu);
    const markers = $$('[data-fu-marker]', fu);
    fu.classList.add('is-staged');
    const tl = gsap.timeline({ paused: true });
    if (line) tl.fromTo(line, { '--fu': 0 }, { '--fu': 1, duration: 1.4, ease: 'power2.inOut' }, 0);
    stops.forEach((s, i) => tl.add(() => s.classList.add('is-on'), 0.2 + i * 0.5).from(s, { opacity: 0, x: -14, duration: 0.7, ease: 'power3.out' }, 0.15 + i * 0.5));
    markers.forEach((m, i) => {
      const up = m.classList.contains('fu__marker--up');
      tl.from(m, { opacity: 0, y: 14, duration: 0.6, ease: 'power3.out' }, 0.4 + i * 0.12)
        .from($('.fu__arrow svg', m), { y: up ? 10 : -10, opacity: 0, duration: 0.7, ease: 'back.out(2.4)' }, 0.55 + i * 0.12);
    });
    const st = ScrollTrigger.create({ trigger: fu, start: 'top 80%', end: 'bottom top',
      onEnter: () => tl.restart(), onEnterBack: () => tl.restart(),
      onLeaveBack: () => { tl.pause(0); stops.forEach((s) => s.classList.remove('is-on')); } });
    made.push([tl, st, [...stops, ...markers, ...markers.map((m) => $('.fu__arrow svg', m))], () => { fu.classList.remove('is-staged'); line?.style.removeProperty('--fu'); }]);
  }

  return () => made.forEach(([tl, st, targets, extra]) => { st.kill(); tl.kill(); if (targets?.length) gsap.set(targets.filter(Boolean), { clearProps: 'opacity,transform,--rule' }); extra?.(); });
});
