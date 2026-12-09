// Memory Corner hero scene (2026-12-09, owner: the page may read as its own landing page; bex-web-design).
// Reason: the page is "a little time for your mind", and its first chapter is a pattern-memory game. The game's own
// board opens the page: squares light in short sequences, as in the game. Then four of its squares grow into the
// page's four chapters (games, sudoku, food, podcast) while the rest of the board steps back, so the board becomes
// the way into the page.
// Before: a 4 × 4 navy board; the chapters are four of its squares (icon only). Transformation: the plain squares
// recede, the chapter squares travel and grow into a 2 × 2 grid of cards, their icon hands over to the card's label.
// Resolved: four readable chapter cards beside the title and the two actions (this is also the no-JS and
// reduced-motion composition, defined in CSS).
// Desktop: the hero is pinned and the scroll drives the scene (hold, transform, hold, release). Phones: no pin; the
// scene plays once when the board is in view, after one lit sequence. The actions and the cards are links throughout.
import { gsap, ScrollTrigger, mm, MQ } from './motion.js';

const hero = document.querySelector('[data-mc-hero]');
const board = hero?.querySelector('[data-mc-board]');

if (hero && board) {
  const tiles = [...board.querySelectorAll('[data-mc-tile]')];
  const chaps = [...board.querySelectorAll('[data-mc-chap]')];
  const plate = board.querySelector('[data-mc-plate]');
  const K = 25.625, T = 23.125, CARD = 48.75, STEP = 51.25;
  const num = (el, v) => Number(getComputedStyle(el).getPropertyValue(v));

  // The board's sequences: three squares light one after another, then go dark, as in the game.
  const ambient = () => {
    let timer = 0, on = true;
    const run = () => {
      if (!on) return;
      const pick = gsap.utils.shuffle(tiles.slice()).slice(0, 3);
      pick.forEach((t, i) => {
        setTimeout(() => on && t.classList.add('is-lit'), i * 320);
        setTimeout(() => t.classList.remove('is-lit'), 1300 + i * 120);
      });
      timer = setTimeout(run, 2600);
    };
    timer = setTimeout(run, 500);
    return () => { on = false; clearTimeout(timer); tiles.forEach((t) => t.classList.remove('is-lit')); };
  };

  const build = (wide) => {
    const rtl = document.documentElement.dir === 'rtl';
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
    tl.to({}, { duration: 0.12 }, 0); // opening hold: the board as it is
    // The plain squares step back from the outside in.
    tl.to(tiles, {
      opacity: 0, scale: 0.6, duration: 0.3,
      stagger: { each: 0.02, from: 'center' },
    }, 0.12);
    tl.to(plate, { opacity: 0, scale: 0.94, duration: 0.35 }, 0.2);
    chaps.forEach((el) => {
      const r = num(el, '--r'), c = num(el, '--c'), R = num(el, '--R'), C = num(el, '--C');
      const Cx = rtl ? 1 - C : C;
      tl.fromTo(el,
        { left: `${c * K}%`, top: `${r * K}%`, width: `${T}%`, height: `${T}%`, borderRadius: 22 },
        { left: `${Cx * STEP}%`, top: `${R * STEP}%`, width: `${CARD}%`, height: `${CARD}%`, borderRadius: wide ? 32 : 22, duration: 0.5, ease: 'power2.inOut' },
        0.2);
      if (el.classList.contains('mc-chap--games')) {
        tl.fromTo(el, { backgroundColor: '#5ecfd9', borderColor: '#5ecfd9', color: '#1b2a5a' }, { backgroundColor: '#243677', borderColor: '#243677', color: '#ffffff', duration: 0.3 }, 0.3);
      }
      tl.to(el.querySelector('[data-mc-face]'), { opacity: 0, scale: 0.7, duration: 0.14 }, 0.58);
      tl.fromTo(el.querySelectorAll('[data-mc-reveal]'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.18, stagger: 0.03, ease: 'power2.out' }, 0.66);
    });
    tl.to({}, { duration: 0.1 }, 0.9); // closing hold: the four cards, readable
    return tl;
  };

  const clear = () => {
    gsap.set([...tiles, plate], { clearProps: 'opacity,transform' });
    gsap.set(chaps, { clearProps: 'left,top,width,height,borderRadius,backgroundColor,borderColor,color' });
    chaps.forEach((el) => gsap.set(el.querySelectorAll('[data-mc-face],[data-mc-reveal]'), { clearProps: 'opacity,transform' }));
  };

  // Desktop: pinned, scroll-driven.
  mm.add(MQ.desktop, () => {
    const tl = build(true);
    const stop = ambient();
    let stopped = false;
    const st = ScrollTrigger.create({
      trigger: hero, start: 'top top', end: () => `+=${Math.round(window.innerHeight * 1.1)}`,
      pin: true, scrub: 0.6, animation: tl, invalidateOnRefresh: true,
      onUpdate: (self) => { if (!stopped && self.progress > 0.04) { stopped = true; stop(); } },
    });
    return () => { stop(); st.kill(); tl.kill(); clear(); };
  });

  // Phones and narrow screens: plays once when the board is in view.
  mm.add(MQ.mobile, () => {
    const tl = build(false);
    const stop = ambient();
    let delay = 0;
    const st = ScrollTrigger.create({
      trigger: board, start: 'top 70%', once: true,
      onEnter: () => { delay = setTimeout(() => { stop(); tl.timeScale(0.6).play(); }, 1500); },
    });
    return () => { clearTimeout(delay); stop(); st.kill(); tl.kill(); clear(); };
  });
}
