// Science (redesign 2026-12-01): the cards rise in one by one with the scroll, as on Who it's for — each frame rises,
// grows from 92% and fades in as its top travels from the bottom of the screen to about 60% up (scrubbed, both ways).
// The two form cards in the closing band step in once. "Read more" re-measures the scroll. Reduced motion and no-JS:
// everything stands in place.
import { gsap, ScrollTrigger, mm, MQ } from './motion.js';

mm.add(MQ.motion, () => {
  const wide = window.matchMedia('(min-width: 64rem)').matches;
  const frames = [...document.querySelectorAll('[data-pc-frame]')];
  const made = frames.map((frame) => gsap.fromTo(frame, { y: wide ? 140 : 80, scale: 0.94, opacity: 0 }, {
    y: 0, scale: 1, opacity: 1, ease: 'power2.out',
    scrollTrigger: { trigger: frame, start: 'top 100%', end: wide ? 'top 62%' : 'top 72%', scrub: 0.6 },
  }));
  const forms = [...document.querySelectorAll('[data-pc-form]')];
  const formTween = forms.length ? gsap.from(forms, {
    y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.14,
    scrollTrigger: { trigger: forms[0].parentElement, start: 'top 82%', once: true },
  }) : null;
  return () => {
    made.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
    formTween?.scrollTrigger?.kill(); formTween?.kill();
    gsap.set([...frames, ...forms], { clearProps: 'opacity,transform' });
  };
});

document.querySelectorAll('[data-pc-more]').forEach((d) => {
  d.addEventListener('toggle', () => requestAnimationFrame(() => ScrollTrigger.refresh()));
});
