// Who can benefit (redesign 2026-11-30). The path rail marks the chapter being read (always, motion or not): its stop
// is lit, the stops before it are filled, and the line fills toward it with the scroll. With motion, each chapter
// arrives as a step along the path: its pips step in, the marker for "here" swells into place, the stage label and
// the paragraphs rise, the list tiles of the last chapter come in one by one; the closing's figure counts up to 86.
// Every entrance replays when the chapter is entered again and resets once it is off screen. Reduced motion and
// no-JS: the resolved page (the rail still follows the reading when JS runs).
import { gsap, ScrollTrigger, mm, MQ } from './motion.js';
const one = (sel, root = document) => root.querySelector(sel);
const all = (sel, root = document) => [...root.querySelectorAll(sel)];

const wf = one('[data-wf]');
if (wf) {
  const chapters = all('[data-wf-chapter]', wf);
  const stops = all('[data-wf-stop]', wf);
  const fill = one('[data-wf-fill]', wf);
  const bar = one('.wf-rail__bar', wf);
  const n = chapters.length;
  let active = -1;
  const setActive = (i) => {
    if (i === active) return;
    active = i;
    stops.forEach((s, k) => {
      s.classList.toggle('is-active', k === i);
      s.classList.toggle('is-past', k < i);
      if (k === i) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current');
    });
    if (bar) bar.dataset.current = stops[i]?.textContent.trim() ?? '';
  };
  setActive(0);
  chapters.forEach((ch, i) => {
    ScrollTrigger.create({
      trigger: ch, start: 'top 55%', end: 'bottom 55%',
      onToggle: (self) => { if (self.isActive) setActive(i); },
      onUpdate: (self) => {
        if (!fill || !self.isActive) return;
        fill.style.setProperty('--fill', Math.min(1, (i + self.progress) / Math.max(1, n - 1)).toFixed(4));
      },
      onLeaveBack: () => { if (i === 0) fill?.style.setProperty('--fill', '0'); },
    });
  });
}

mm.add(MQ.motion, () => {
  if (!wf) return;
  const replay = (tl, trigger, start = 'top 75%') => ScrollTrigger.create({
    trigger, start, end: 'bottom top',
    onEnter: () => tl.restart(), onEnterBack: () => tl.restart(),
    onLeave: () => tl.pause(0), onLeaveBack: () => tl.pause(0),
  });
  const made = [];
  all('[data-wf-chapter]', wf).forEach((ch) => {
    const pips = all('.wf-ch__pip', ch);
    const here = one('.wf-ch__pip.is-here', ch);
    const stage = one('[data-wf-stage]', ch);
    const paras = all('[data-wf-prose] > *', ch);
    const tiles = all('[data-wf-prose] li', ch);
    const src = one('.wf-ch__sources', ch);
    const tl = gsap.timeline({ paused: true });
    tl.from(pips.filter((p) => p !== here), { scale: 0, opacity: 0, duration: 0.5, ease: 'back.out(2.2)', stagger: 0.06 }, 0)
      .from(here, { scale: 0.2, opacity: 0, duration: 0.9, ease: 'expo.out' }, 0.15)
      .from(stage, { opacity: 0, y: 16, duration: 0.8, ease: 'expo.out' }, 0.25)
      .from(paras, { opacity: 0, y: 36, duration: 1, ease: 'expo.out', stagger: 0.12 }, 0.35);
    if (tiles.length) tl.from(tiles, { opacity: 0, y: 24, scale: 0.96, duration: 0.8, ease: 'expo.out', stagger: 0.08 }, 0.9);
    if (src) tl.from(src, { opacity: 0, duration: 0.8 }, 0.9);
    made.push([tl, replay(tl, ch, 'top 72%')]);
  });

  const close = one('[data-wf-close]');
  const num = close && one('[data-wf-figure]', close);
  if (num) {
    const text = num.textContent;
    const m = text.match(/\d+/);
    if (m) {
      const target = Number(m[0]);
      const box = { v: 0 };
      const tl = gsap.timeline({ paused: true });
      tl.fromTo(box, { v: 0 }, { v: target, duration: 1.6, ease: 'expo.out', onUpdate: () => { num.textContent = text.replace(m[0], String(Math.round(box.v))); } }, 0)
        .from(num.parentElement, { opacity: 0, y: 40, duration: 1.1, ease: 'expo.out' }, 0);
      made.push([tl, replay(tl, close, 'top 70%')]);
      made.push([{ kill: () => { num.textContent = text; } }, { kill() {} }]);
    }
  }
  return () => {
    made.forEach(([tl, st]) => { st.kill(); tl.kill(); });
    gsap.set(all('.wf-ch__pip, [data-wf-stage], [data-wf-prose] > *, [data-wf-prose] li, .wf-ch__sources, .wf-close__figure', document), { clearProps: 'opacity,transform' });
  };
});
