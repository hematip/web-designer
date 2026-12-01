// Product page scenes (2026-11-28): "inside the capsule". The HTML is the resolved composition (open capsule, the
// three ingredients listed); with motion, the capsule arrives closed, parts as the composition is read, the
// ingredients rise out of the gap, and the capsule then travels into step 01 of "How to take it", where it stays.
// Reduced motion and no-JS: the resolved state and the step's own capsule.
import { gsap, ScrollTrigger, mm, MQ } from './motion.js';
const one = (sel, root = document) => root.querySelector(sel);
const all = (sel, root = document) => [...root.querySelectorAll(sel)];

// 0 · (The hero's lights are still since 2026-11-29, client: no scene here.)

// 1 · What's inside (2026-11-29, client: the motion of the VitaBoost "Inside every formula" section, measured on
//     that page): when the stage comes into view the head rises 50px into place, the entries rise 50px row by row, then
//     the bottle rises 300px as it fades in and the capsules slide 100px out from behind it to their places, on a soft
//     spring-like ease. It plays every time the section comes into view, scrolling down or back up, and resets once
//     it has left the screen (client, later the same day: the reference's play-once felt broken). On wide screens the
//     stage holds for a moment (about 300px of scroll) while the entries are read. The capsules float slowly, each on
//     its own beat. Reduced motion and no-JS: the resolved composition, no hold, no float.
mm.add(MQ.motion, () => {
  const section = one('[data-inside]');
  const formula = one('[data-formula]', section ?? document);
  if (!section || !formula) return;
  const rtl = document.documentElement.dir === 'rtl';
  const head = all('[data-inside-head]', section);
  const bottle = one('[data-formula-bottle]', formula);
  const caps = all('[data-formula-cap]', formula);
  const floats = all('[data-formula-float]', formula);
  const items = all('[data-formula-item]', formula);
  const rows = [...new Set(items.map((el) => el.dataset.row))].map((r) => items.filter((el) => el.dataset.row === r));
  const wide = window.matchMedia('(min-width: 56.25rem)').matches;
  const ease = 'expo.out';

  // Replays on every entry, from either direction; back to the start only once fully off screen, so it never
  // resets in view.
  // The entrance waits until the bottle image is ready (2026-12-01: on a first, uncached visit the lazily loaded bottle
  // arrived after its rise had already played, so the motion seemed not to run).
  const ready = bottle && !bottle.complete ? (bottle.decode?.() ?? Promise.resolve()).catch(() => {}) : Promise.resolve();
  const replay = (tl, trigger, start, end) => ScrollTrigger.create({
    trigger, start, end,
    onEnter: () => ready.then(() => tl.restart()), onEnterBack: () => ready.then(() => tl.restart()),
    onLeave: () => tl.pause(0), onLeaveBack: () => tl.pause(0),
  });

  const intro = gsap.timeline({ paused: true });
  intro.from(head, { opacity: 0, y: 50, duration: 1, ease, stagger: 0.08 });
  const introST = replay(intro, section.querySelector('.p-inside__head'), 'top 92%', 'bottom top');

  // Out from behind the bottle: a capsule on the start side begins 100px toward the centre (+x in LTR), one on the
  // end side 100px the other way; mirrored in RTL.
  const inward = (el) => (el.dataset.side === 'start' ? 1 : -1) * (rtl ? -1 : 1) * (wide ? 100 : 60);
  const tl = gsap.timeline({ paused: true });
  // The entries lead; the bottle follows a beat later, once the stage is well on screen (client 2026-11-29: the
  // bottle appears with more delay), and the capsules come out from behind it as it settles.
  rows.forEach((row, r) => tl.from(row, { opacity: 0, y: 50, duration: 1.1, ease, stagger: 0.06 }, r * 0.16));
  // 2026-12-01 (client): the bottle comes up a little sooner (0.3 s, was 0.6 s); the capsules follow it as before.
  tl.from(bottle, { opacity: 0, y: wide ? 300 : 160, duration: 1.5, ease }, 0.3)
    .from(caps, { opacity: 0, x: (i, el) => inward(el), duration: 1.3, ease, stagger: 0.07 }, 0.7);
  const formulaST = replay(tl, formula, wide ? 'top 75%' : 'top 85%', 'bottom top');

  const float = floats.map((el, i) => gsap.to(el, { y: i % 2 ? 7 : -7, rotation: i % 2 ? -2 : 2, duration: 3.2 + i * 0.45, ease: 'sine.inOut', yoyo: true, repeat: -1 }));

  // The hold: wide screens only, and only when the whole stage fits the viewport, so nothing is cut while pinned.
  let hold;
  if (wide && formula.offsetHeight < window.innerHeight * 0.86) {
    hold = ScrollTrigger.create({ trigger: formula, start: 'center 52%', end: '+=300', pin: true, anticipatePin: 1 });
  }
  return () => {
    introST.kill(); intro.kill(); formulaST.kill(); tl.kill(); hold?.kill(); float.forEach((t) => t.kill());
    gsap.set([...head, bottle, ...caps, ...floats, ...items], { clearProps: 'opacity,transform' });
  };
});

// 1b · The ingredient rows under the stage (2026-11-29; appear motion 2026-11-30, client: "the texts of this part
//     appear, one after another"): each row rises in as it reaches the screen, its body's paragraphs a beat after
//     its title, and rows arriving together come in order. Its marker lights, its title's words rise (shared h3
//     motion) and its text brightens word by word as it is read (shared [data-text-emphasis]). Scrolling back above a
//     row resets it, so it plays again. Reduced motion and no-JS: every row in place, every marker lit.
mm.add(MQ.motion, () => {
  const list = one('[data-details]');
  if (!list) return;
  const rows = all('[data-detail]', list);
  const parts = (row) => all('.p-detail__body > *', row);
  list.classList.add('is-staged');
  gsap.set(rows, { opacity: 0, y: 56 });
  rows.forEach((row) => gsap.set(parts(row), { y: 24 }));
  const batch = ScrollTrigger.batch(rows, {
    start: 'top 88%',
    onEnter: (els) => els.forEach((row, k) => {
      const d = k * 0.18;
      gsap.to(row, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', delay: d, overwrite: true, onStart: () => row.classList.add('is-lit') });
      gsap.to(parts(row), { y: 0, duration: 1.1, ease: 'expo.out', delay: d + 0.12, stagger: 0.1, overwrite: true });
    }),
    onLeaveBack: (els) => els.forEach((row) => {
      gsap.set(row, { opacity: 0, y: 56, overwrite: true }); gsap.set(parts(row), { y: 24, overwrite: true }); row.classList.remove('is-lit');
    }),
  });
  return () => {
    batch.forEach((t) => t.kill());
    rows.forEach((r) => { r.classList.remove('is-lit'); gsap.killTweensOf([r, ...parts(r)]); });
    gsap.set(rows.flatMap((r) => [r, ...parts(r)]), { clearProps: 'opacity,transform' });
    list.classList.remove('is-staged');
  };
});

// 2 · Why gluten-free (redesign 2026-11-30, client: the transition from the row before it told with the scroll).
//   a) The travelling word: as the row that ends "gluten among them; the next section explains why" moves up, its
//      word "gluten" lifts out of the sentence and, scrubbed with the scroll, flies on a slight arc and grows into the
//      "gluten" of the heading, cross-fading from the row's type into the heading's cyan display type. Both ends are
//      measured live, so the flight follows any layout. The heading's other words fade in as the word arrives.
//   b) The sheet opens from its centre (clip-path; nothing inside is transformed, so the target never moves).
//   c) The beats: the cyan line draws as they are read and each marker lights when the line reaches it.
//   Reduced motion and no-JS: no flight, the resolved sheet.
mm.add(MQ.motion, () => {
  const g = one('[data-gluten]');
  if (!g) return;
  const host = one('[data-inside]') ?? g.parentElement;
  const sheet = one('[data-gluten-sheet]', g);
  const title = one('[data-gluten-title]', g);
  const src = one('[data-gluten-source]');
  const dst = one('[data-gluten-target]', g);
  const list = one('[data-gluten-beats]', g);
  const beats = all('[data-gluten-beat]', g);
  const made = [];

  // a) the flight
  if (src && dst && host) {
    const layer = document.createElement('div');
    layer.className = 'gluten-flight';
    layer.setAttribute('aria-hidden', 'true');
    const copy = (from, color) => {
      const el = document.createElement('span');
      const cs = getComputedStyle(from);
      el.textContent = from.textContent;
      Object.assign(el.style, { fontFamily: cs.fontFamily, fontSize: cs.fontSize, fontWeight: cs.fontWeight, fontStyle: cs.fontStyle, letterSpacing: cs.letterSpacing, color });
      layer.appendChild(el);
      return el;
    };
    host.appendChild(layer);
    const a = copy(src, getComputedStyle(src).color);
    const b = copy(dst, getComputedStyle(dst).color);
    const rest = title ? [...title.childNodes].filter((n) => n !== dst) : [];
    const wrapRest = rest.filter((n) => n.nodeType === 3 && n.textContent.trim()).map((n) => {
      const s = document.createElement('span'); s.className = 'gluten__rest'; n.replaceWith(s); s.appendChild(n); return s;
    });
    const smooth = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
    // A slow start and a lift: the word first rises out of its line, then travels and settles into the heading.
    const io = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
    const place = (p) => {
      const flying = p > 0.001 && p < 0.999;
      layer.style.visibility = flying ? 'visible' : 'hidden';
      src.style.opacity = p > 0.001 ? '0' : '';
      dst.style.opacity = p < 0.999 ? '0' : '';
      wrapRest.forEach((s) => { s.style.opacity = String(0.15 + 0.85 * smooth(0.45, 1, p)); });
      if (!flying) return;
      const h = host.getBoundingClientRect(), r1 = src.getBoundingClientRect(), r2 = dst.getBoundingClientRect();
      const e = io(p);
      const x = (r1.left + (r2.left - r1.left) * e) - h.left;
      const lift = Math.max(48, Math.abs(r2.top - r1.top) * 0.18);
      const y = (r1.top + (r2.top - r1.top) * e) - h.top - Math.sin(Math.PI * Math.min(1, p * 1.15)) * lift;
      const k = r2.height / Math.max(1, r1.height);
      a.style.transform = `translate(${x}px, ${y}px) scale(${1 + (k - 1) * e})`;
      b.style.transform = `translate(${x}px, ${y}px) scale(${1 / k + (1 - 1 / k) * e})`;
      a.style.opacity = String(1 - smooth(0.3, 0.7, p));
      b.style.opacity = String(smooth(0.3, 0.7, p));
    };
    place(0);
    const st = ScrollTrigger.create({
      trigger: src, start: 'center 62%', endTrigger: dst, end: 'top 34%',
      onUpdate: (self) => place(self.progress), onRefresh: (self) => place(self.progress),
    });
    // While the copy is in flight, follow its ends every frame (the row may still be settling from its own entrance).
    const tick = () => { if (layer.style.visibility === 'visible') place(st.progress); };
    gsap.ticker.add(tick);
    made.push(() => {
      gsap.ticker.remove(tick); st.kill(); layer.remove(); src.style.opacity = ''; dst.style.opacity = '';
      wrapRest.forEach((s) => { s.replaceWith(...s.childNodes); });
    });
  }

  // b) the sheet opens from its centre
  if (sheet) {
    const t = gsap.fromTo(sheet, { clipPath: 'inset(7% 9% 7% 9% round 48px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
      scrollTrigger: { trigger: sheet, start: 'top 95%', end: 'top 35%', scrub: 0.5 },
    });
    made.push(() => { t.scrollTrigger?.kill(); t.kill(); gsap.set(sheet, { clearProps: 'clipPath' }); });
  }

  // c) the beats
  if (list && beats.length) {
    g.classList.add('is-staged');
    const across = () => getComputedStyle(list, '::after').content !== 'none';
    const lit = beats.map((beat) => ScrollTrigger.create({ trigger: beat, start: 'top 72%', onEnter: () => beat.classList.add('is-lit'), onLeaveBack: () => beat.classList.remove('is-lit') }));
    let draws = [];
    if (across()) {
      // One line across: it draws from the first marker to the last as the sheet is read; each marker lights as the
      // line reaches it (its share of the width).
      lit.forEach((t) => t.kill()); lit.length = 0;
      const set = (p) => {
        list.style.setProperty('--draw', p.toFixed(4));
        beats.forEach((b, i) => b.classList.toggle('is-lit', p >= (i === 0 ? 0.001 : (i + 0.15) / beats.length)));
      };
      set(0);
      draws.push(ScrollTrigger.create({ trigger: list, start: 'top 78%', end: 'bottom 50%', scrub: 0.4, onUpdate: (self) => set(self.progress), onRefresh: (self) => set(self.progress) }));
    } else {
      draws = beats.slice(0, -1).map((beat, i) => gsap.fromTo(beat, { '--draw': 0 }, { '--draw': 1, ease: 'none', scrollTrigger: { trigger: beat, start: 'top 72%', endTrigger: beats[i + 1], end: 'top 72%', scrub: 0.4 } }));
    }
    made.push(() => {
      lit.forEach((t) => t.kill()); draws.forEach((d) => { d.scrollTrigger?.kill(); d.kill(); });
      list.style.removeProperty('--draw'); beats.forEach((b) => { b.classList.remove('is-lit'); b.style.removeProperty('--draw'); });
      g.classList.remove('is-staged');
    });
  }
  return () => made.forEach((f) => f());
});

// 3 · Before you start (redesign 2026-11-29): the consulting-room photograph opens from its arched corner (clip-path,
//     with a slight settle of the image inside), then the three cards rise in turn and each icon ring pops in. Replayed
//     on every entry, reset once off screen, like the composition. The statement arrives line by line and the
//     supervision note brightens as read (shared text motion). Reduced motion and no-JS: the resolved section.
mm.add(MQ.motion, () => {
  const section = one('[data-cautions]');
  if (!section) return;
  const photo = one('[data-cautions-photo]', section);
  const img = photo && one('img', photo);
  const points = all('[data-cautions-point]', section);
  const icons = points.map((p) => one('.cautions__icon', p)).filter(Boolean);
  const replay = (tl, trigger, start) => ScrollTrigger.create({
    trigger, start, end: 'bottom top',
    onEnter: () => tl.restart(), onEnterBack: () => tl.restart(),
    onLeave: () => tl.pause(0), onLeaveBack: () => tl.pause(0),
  });
  const made = [];
  if (photo) {
    const rtl = document.documentElement.dir === 'rtl';
    const tl = gsap.timeline({ paused: true });
    tl.fromTo(photo, { clipPath: rtl ? 'inset(0% 0% 100% 100% round 0px)' : 'inset(0% 100% 100% 0% round 0px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.4, ease: 'expo.inOut', clearProps: 'clipPath' }, 0);
    if (img) tl.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, 0.1);
    made.push([tl, replay(tl, photo, 'top 80%')]);
  }
  if (points.length) {
    const tl = gsap.timeline({ paused: true });
    tl.from(points, { opacity: 0, y: 48, duration: 1, ease: 'expo.out', stagger: 0.14 }, 0)
      .from(icons, { scale: 0.4, opacity: 0, duration: 0.7, ease: 'back.out(2)', stagger: 0.14 }, 0.2);
    made.push([tl, replay(tl, points[0].parentElement, 'top 85%')]);
  }
  return () => {
    made.forEach(([tl, st]) => { st.kill(); tl.kill(); });
    gsap.set([photo, img, ...points, ...icons].filter(Boolean), { clearProps: 'opacity,transform,clipPath' });
  };
});

// 4 · How to take it (redesign 2026-11-29, reworked 2026-11-30): the meal photograph opens as a curtain from its centre
//     and the glass "Every day" card rises over its edge; the course line (vertical, beside the
//     photograph) fills with the scroll and each mark (week 8, week 24) lights when the fill reaches it; the storage facts rise in turn. The
//     entrances replay on every entry; the timeline follows the scroll both ways. Reduced motion and no-JS: resolved.
mm.add(MQ.motion, () => {
  const section = one('[data-directions]');
  if (!section) return;
  const rtl = document.documentElement.dir === 'rtl';
  const replay = (tl, trigger, start) => ScrollTrigger.create({
    trigger, start, end: 'bottom top',
    onEnter: () => tl.restart(), onEnterBack: () => tl.restart(),
    onLeave: () => tl.pause(0), onLeaveBack: () => tl.pause(0),
  });
  const made = [];
  const triggers = [];

  const photo = one('[data-dir-photo]', section);
  const img = photo && one('img', photo);
  const card = one('[data-dir-card]', section);
  if (photo) {
    const tl = gsap.timeline({ paused: true });
    // A curtain from the centre (not the arched-corner opening of "Before you start"), then the card rises over it.
    tl.fromTo(photo, { clipPath: 'inset(0% 50% 0% 50% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 24px)', duration: 1.3, ease: 'expo.inOut', clearProps: 'clipPath' }, 0);
    if (img) tl.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.9, ease: 'expo.out' }, 0);
    // The glass card rises over the photograph as it opens (client 2026-11-30: at 1.25 s it waited too long; now 0.5 s).
    if (card) tl.from(card, { y: 120, opacity: 0, duration: 1.2, ease: 'expo.out' }, 0.5);
    made.push(tl); triggers.push(replay(tl, photo, 'top 80%'));
  }

  const course = one('[data-course]', section);
  if (course) {
    const marks = all('[data-course-mark]', course);
    const line = one('.dir__marks', course);
    course.classList.add('is-staged');
    // A mark lights when the fill reaches its dot (its offset down the line, as a share of the line's length).
    const at = () => marks.map((m) => (line ? (m.offsetTop + 8) / Math.max(1, line.offsetHeight) : 0));
    let stops = at();
    const set = (p) => {
      line?.style.setProperty('--course', p.toFixed(4));
      stops.forEach((a, i) => marks[i]?.classList.toggle('is-lit', p >= a - 0.005));
    };
    set(0);
    triggers.push(ScrollTrigger.create({
      trigger: line ?? course, start: 'top 70%', end: 'bottom 55%', scrub: 0.5,
      onRefresh: () => { stops = at(); }, onUpdate: (self) => set(self.progress),
    }));
    made.push({ kill: () => { course.classList.remove('is-staged'); line?.style.removeProperty('--course'); marks.forEach((e) => e.classList.remove('is-lit')); } });
  }

  const facts = all('[data-storage-fact]', section);
  if (facts.length) {
    const tl = gsap.timeline({ paused: true });
    tl.from(facts, { opacity: 0, y: 28, duration: 0.9, ease: 'expo.out', stagger: 0.1 }, 0);
    made.push(tl); triggers.push(replay(tl, facts[0].parentElement, 'top 88%'));
  }

  return () => {
    triggers.forEach((t) => t.kill()); made.forEach((t) => t.kill());
    gsap.set([photo, img, card, ...facts].filter(Boolean), { clearProps: 'opacity,transform,clipPath' });
  };
});

// 5 · Taking this to your doctor (redesign 2026-11-30): as the panel arrives, the paper rises into place and its four
//     parts tick one after another (the summary being prepared); then each of the five questions brightens when the
//     reading reaches it, both ways. Reduced motion and no-JS: every part ticked, every question at full strength.
mm.add(MQ.motion, () => {
  const section = one('[data-summary]');
  if (!section) return;
  const holder = one('[data-sum-note]', section);
  const note = holder && one('[data-note]', holder);
  const rows = note ? all('.note__row', note) : [];
  const list = one('.sum__list', section);
  const qs = all('[data-sum-q]', section);
  const made = [];
  if (note) {
    note.dataset.state = 'blank';
    note.style.setProperty('--done', '0');
    const tl = gsap.timeline({ paused: true });
    // Only a rise on the wrapper: an opacity below 1 on an ancestor turns off the card's backdrop blur, so the glass
    // read clear until the fade ended (client 2026-11-30). The card's contents fade instead.
    const inner = [...note.children];
    tl.from(holder, { y: 80, duration: 1.2, ease: 'expo.out' }, 0)
      .from(inner, { opacity: 0, duration: 0.8, ease: 'power2.out', stagger: 0.05 }, 0.1);
    rows.forEach((row, i) => tl.call(() => { row.classList.add('is-ticked'); note.style.setProperty('--done', String(i + 1)); }, null, 0.7 + i * 0.32));
    const reset = () => { tl.pause(0); rows.forEach((r) => r.classList.remove('is-ticked')); note.style.setProperty('--done', '0'); };
    made.push(tl, ScrollTrigger.create({ trigger: holder, start: 'top 80%', end: 'bottom top', onEnter: () => { reset(); tl.restart(); }, onEnterBack: () => { reset(); tl.restart(); }, onLeave: reset, onLeaveBack: reset }));
  }
  if (list && qs.length) {
    list.classList.add('is-staged');
    // Timed, not scrubbed (client 2026-11-30: spread over the short list's own scroll the questions lit almost at once
    // and read as no motion): once the list's top is on screen they light one after another, 0.35s apart, and all five
    // are lit while the list is still in view; they dim again once the list is fully off screen, ready to replay.
    let timers = [];
    const clear = () => { timers.forEach(clearTimeout); timers = []; };
    const play = () => { clear(); qs.forEach((q, i) => timers.push(setTimeout(() => q.classList.add('is-lit'), 150 + i * 350))); };
    const reset = () => { clear(); qs.forEach((q) => q.classList.remove('is-lit')); };
    made.push(ScrollTrigger.create({ trigger: list, start: 'top 92%', end: 'bottom top', onEnter: play, onEnterBack: play, onLeave: reset, onLeaveBack: reset }));
    made.push({ kill: clear });
  }
  return () => {
    made.forEach((t) => t.kill());
    if (note) { note.dataset.state = 'complete'; note.style.removeProperty('--done'); rows.forEach((r) => r.classList.remove('is-ticked')); }
    list?.classList.remove('is-staged'); qs.forEach((q) => q.classList.remove('is-lit'));
    gsap.set([holder, ...(note ? [...note.children] : [])], { clearProps: 'opacity,transform' });
  };
});

// 6 · Where to find it (redesign 2026-11-30): the bottle rises onto its shelf, then the facts and the two store tiles
//     come in one after another; replayed on each entry, reset once off screen. Reduced motion and no-JS: resolved.
mm.add(MQ.motion, () => {
  const section = one('[data-buy]');
  if (!section) return;
  const bottle = one('[data-buy-bottle]', section);
  const items = all('[data-buy-item]', section);
  const tl = gsap.timeline({ paused: true });
  if (bottle) tl.from(bottle, { y: 90, opacity: 0, duration: 1.2, ease: 'expo.out' }, 0);
  if (items.length) tl.from(items, { y: 24, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.08 }, 0.35);
  const st = ScrollTrigger.create({
    trigger: section, start: 'top 75%', end: 'bottom top',
    onEnter: () => tl.restart(), onEnterBack: () => tl.restart(), onLeave: () => tl.pause(0), onLeaveBack: () => tl.pause(0),
  });
  return () => { st.kill(); tl.kill(); gsap.set([bottle, ...items].filter(Boolean), { clearProps: 'opacity,transform' }); };
});

// (The capsule stage and its handoff, 2026-11-28 first pass, stay available for a page that marks [data-cap-stage].)
mm.add({ motion: MQ.motion, desktop: MQ.desktop }, (ctx) => {
  if (!ctx.conditions.motion) return;
  const stage = one('[data-cap-stage]');
  const section = one('[data-cap-section]');
  if (!stage || !section) return;
  const cap = one('[data-cap]', stage);
  const halfA = one('[data-cap-a]', stage);
  const halfB = one('[data-cap-b]', stage);
  const chips = all('[data-cap-chip]', stage);
  const gap = Number(stage.dataset.capGap || 34);
  const desktop = !!ctx.conditions.desktop;

  // 1 · The capsule opens as the composition is read; the ingredients rise out of the gap, one after another.
  const open = gsap.timeline({ scrollTrigger: { trigger: section, start: desktop ? 'top 55%' : 'top 70%', end: desktop ? 'bottom 85%' : 'top 15%', scrub: 0.6 } });
  open.from(halfA, { xPercent: gap, ease: 'power2.inOut', duration: 0.5 }, 0)
    .from(halfB, { xPercent: -gap, ease: 'power2.inOut', duration: 0.5 }, 0)
    .from(chips, { opacity: 0, y: 36, scale: 0.9, stagger: 0.14, ease: 'power3.out', duration: 0.5 }, 0.18);

  // 2 · Handoff (desktop): the open capsule closes again and glides into the step's slot, where the step's own
  //     capsule takes over. Measured on every refresh, so the fit follows the layout.
  const slot = one('[data-cap-slot]');
  const stepArt = one('[data-cap-step]');
  if (!desktop || !slot || !stepArt) return () => open.kill();
  gsap.set(stepArt, { opacity: 0 });
  const travel = gsap.timeline({ paused: true });
  const build = () => {
    travel.clear();
    gsap.set(cap, { clearProps: 'transform' });
    // Centre to centre, scaled to the slot's width (measured where the capsule rests, so sticky offsets are included).
    const c = cap.getBoundingClientRect(), t = slot.getBoundingClientRect();
    const fit = { x: t.left + t.width / 2 - (c.left + c.width / 2), y: t.top + t.height / 2 - (c.top + c.height / 2), scale: t.width / c.width, transformOrigin: '50% 50%' };
    travel.to(chips, { opacity: 0, y: -12, stagger: 0.04, duration: 0.3 }, 0)
      .to(halfA, { xPercent: gap, duration: 0.5 }, 0.1).to(halfB, { xPercent: -gap, duration: 0.5 }, 0.1)
      .to(cap, { ...fit, rotation: -20, ease: 'power2.inOut', duration: 1 }, 0.1);
  };
  build();
  const st = ScrollTrigger.create({
    trigger: slot, start: 'top 95%', end: 'top 45%', scrub: 0.5,
    // Measured as the handoff begins (the stage is then at its resting place below the copy), not at refresh,
    // when the sticky stage still sits at the top of its column.
    onRefreshInit: () => { travel.progress(0); build(); },
    onEnter: (self) => { travel.progress(0); build(); travel.progress(self.progress); },
    onUpdate: (self) => {
      travel.progress(self.progress);
      const done = self.progress > 0.985;
      gsap.set(stepArt, { opacity: done ? 1 : 0 });
      gsap.set(cap, { visibility: done ? 'hidden' : 'visible' });
    },
  });
  return () => { st.kill(); travel.kill(); open.kill(); gsap.set([cap, halfA, halfB, stepArt, ...chips], { clearProps: 'all' }); };
});
