// Who can benefit (2026-12-01, client): the five group cards come up one by one with the scroll — a Framer-style
// scroll reveal built with GSAP. Each frame ([data-wf-frame]) rises from below, grows from 92% to full size and fades
// in as its top travels from the bottom of the screen to about two-thirds up (scrubbed, so it follows the scroll
// both ways); inside it the photograph opens from a narrower window and settles from a slight zoom, and the text
// follows a beat behind. The closing panel uses the same rise. Reduced motion and no-JS: the cards stand in place.
import { gsap, mm, MQ } from './motion.js';

mm.add(MQ.motion, () => {
  const frames = [...document.querySelectorAll('[data-wf-frame]')];
  if (!frames.length) return;
  const wide = window.matchMedia('(min-width: 64rem)').matches;
  const made = frames.map((frame) => {
    const media = frame.querySelector('[data-wf-media]');
    const img = media?.querySelector('img');
    const copy = frame.querySelector('[data-wf-copy]') ?? frame.querySelector('.wf-close__copy');
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: frame, start: 'top 100%', end: wide ? 'top 60%' : 'top 70%', scrub: 0.6 },
    });
    tl.fromTo(frame, { y: wide ? 160 : 90, scale: 0.92, opacity: 0 }, { y: 0, scale: 1, opacity: 1, ease: 'power2.out' }, 0);
    if (media) tl.fromTo(media, { clipPath: 'inset(10% 12% 10% 12% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power2.out' }, 0.1);
    if (img) tl.fromTo(img, { scale: 1.22 }, { scale: 1, ease: 'power2.out' }, 0);
    if (copy) tl.fromTo(copy, { y: 40, opacity: 0 }, { y: 0, opacity: 1, ease: 'power2.out', duration: 0.6 }, 0.15);
    return { tl, targets: [frame, media, img, copy].filter(Boolean) };
  });
  return () => made.forEach(({ tl, targets }) => { tl.scrollTrigger?.kill(); tl.kill(); gsap.set(targets, { clearProps: 'opacity,transform,clipPath' }); });
});
