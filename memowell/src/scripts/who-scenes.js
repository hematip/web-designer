// Who can benefit (2026-12-01, client): the five group cards come up one by one with the scroll — a Framer-style
// scroll reveal built with GSAP. Each frame ([data-wf-frame]) rises from below, grows from 92% to full size and fades
// in as its top travels from the bottom of the screen to about two-thirds up (scrubbed, so it follows the scroll
// both ways); inside it the photograph opens from a narrower window and settles from a slight zoom, and the text
// follows a beat behind. The closing panel uses the same rise. Reduced motion and no-JS: the cards stand in place.
import { gsap, ScrollTrigger, mm, MQ } from './motion.js';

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

// The closing band (2026-12-01, client: "86 billion" in motion). A field of small points — the neurons — drawn on a
// canvas behind the band; with motion they drift very slowly and now and then one dims out and another lights (the
// text's subject: cells lost over time). "86" counts up from zero when the band arrives, "billion" rises from a mask
// after it, the label and the text follow. Plays on entry, resets once the band is back below the screen. Reduced
// motion and no-JS: the resolved figure and a still field (the canvas is drawn once).
const close = document.querySelector('[data-wf-close]');
const field = close?.querySelector('[data-wf-field]');
if (close && field) {
  const ctx = field.getContext('2d');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let pts = [], W = 0, H = 0, raf = 0, visible = false, last = 0;
  const seed = () => {
    const r = close.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    field.width = Math.round(W * dpr); field.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(520, (W * H) / 2600));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H, r: 0.6 + Math.random() * 1.5,
      a: 0.15 + Math.random() * 0.55, vx: (Math.random() - 0.5) * 0.08, vy: (Math.random() - 0.5) * 0.08,
      fade: 0, // 0 steady; <0 dimming out; >0 lighting up
    }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      ctx.globalAlpha = Math.max(0, p.a);
      ctx.fillStyle = p.r > 1.6 ? '#5ecfd9' : '#cfd9ee';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
  const step = (t) => {
    raf = requestAnimationFrame(step);
    const dt = Math.min(50, t - (last || t)); last = t;
    for (const p of pts) {
      p.x += p.vx * dt * 0.06; p.y += p.vy * dt * 0.06;
      if (p.x < -4) p.x = W + 4; if (p.x > W + 4) p.x = -4; if (p.y < -4) p.y = H + 4; if (p.y > H + 4) p.y = -4;
      if (p.fade < 0) { p.a += p.fade * dt; if (p.a <= 0) { p.x = Math.random() * W; p.y = Math.random() * H; p.fade = 0.0004; } }
      else if (p.fade > 0) { p.a += p.fade * dt; if (p.a >= 0.5) p.fade = 0; }
    }
    if (Math.random() < dt / 260) { const p = pts[(Math.random() * pts.length) | 0]; if (p && !p.fade) p.fade = -0.0006; }
    draw();
  };
  const run = () => { if (!raf && visible && !reduce.matches) { last = 0; raf = requestAnimationFrame(step); } };
  const halt = () => { cancelAnimationFrame(raf); raf = 0; };
  seed(); draw();
  new ResizeObserver(() => { seed(); draw(); }).observe(close);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? run() : halt(); }).observe(close);
  reduce.addEventListener('change', () => (reduce.matches ? (halt(), draw()) : run()));
}

mm.add(MQ.motion, () => {
  if (!close) return;
  const count = close.querySelector('[data-wf-count]');
  const word = close.querySelector('[data-wf-word]');
  const unit = close.querySelector('[data-wf-unit]');
  const copy = close.querySelector('[data-wf-close-copy]');
  const target = Number(count?.textContent.replace(/\D/g, '')) || 0;
  const original = count?.textContent ?? '';
  const box = { v: 0 };
  const tl = gsap.timeline({ paused: true });
  if (count && target) {
    tl.fromTo(box, { v: 0 }, { v: target, duration: 2.2, ease: 'expo.out', onUpdate: () => { count.textContent = String(Math.round(box.v)); } }, 0)
      .from(count, { opacity: 0, y: 30, duration: 0.8, ease: 'expo.out' }, 0);
  }
  if (word) tl.fromTo(word, { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: 'expo.out' }, 0.55);
  if (unit) tl.from(unit, { opacity: 0, y: 12, duration: 0.8, ease: 'power3.out' }, 0.95);
  if (copy) tl.from(copy.children, { opacity: 0, y: 28, duration: 1, ease: 'expo.out', stagger: 0.1 }, 0.4);
  const st = ScrollTrigger.create({
    trigger: close, start: 'top 70%',
    onEnter: () => tl.restart(),
    onLeaveBack: () => { tl.pause(0); if (count) count.textContent = '0'; },
  });
  if (count) count.textContent = '0';
  return () => {
    st.kill(); tl.kill();
    if (count) count.textContent = original;
    gsap.set([count, word, unit, ...(copy ? copy.children : [])].filter(Boolean), { clearProps: 'opacity,transform' });
  };
});

// "Read more" changes a card's height: re-measure the scroll scenes below it (and keep the opened card in view).
document.querySelectorAll('[data-wf-more]').forEach((d) => {
  d.addEventListener('toggle', () => requestAnimationFrame(() => ScrollTrigger.refresh()));
});
