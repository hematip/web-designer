// Who can benefit (redesign 2026-12-01): one quiet entrance — each block ([data-wf-reveal]) rises in once as it reaches
// the screen; the glance tiles step in one after another. Nothing is pinned or sticky. Reduced motion and no-JS: the
// page as is.
import { gsap, ScrollTrigger, mm, MQ } from './motion.js';

mm.add(MQ.motion, () => {
  const blocks = [...document.querySelectorAll('[data-wf-reveal]')];
  if (!blocks.length) return;
  const made = blocks.map((el) => {
    const tiles = el.matches('.wf-glance') ? [...el.querySelectorAll('.wf-glance__list li')] : [];
    const targets = tiles.length ? tiles : [el];
    const tween = gsap.from(targets, {
      opacity: 0, y: 36, duration: 1, ease: 'expo.out', stagger: 0.07,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
    return { tween, targets };
  });
  return () => made.forEach(({ tween, targets }) => { tween.scrollTrigger?.kill(); tween.kill(); gsap.set(targets, { clearProps: 'opacity,transform' }); });
});
