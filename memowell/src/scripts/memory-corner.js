// Memory Corner: two memory games, a sudoku and the podcast stage. Scores and the current puzzle stay in this browser
// only (localStorage, guarded: private windows and blocked storage simply start fresh).
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(`mw-mc-${k}`)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(`mw-mc-${k}`, JSON.stringify(v)); } catch { /* storage unavailable */ } },
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const fill = (t, vars) => String(t ?? '').replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------------- Games table: tabs ---------------- */
function initTabs(root) {
  const tabs = [...root.querySelectorAll('[data-tab]')];
  const select = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
    root.dispatchEvent(new CustomEvent('mc:tab'));
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      const dir = document.documentElement.dir === 'rtl' ? -1 : 1;
      let n = null;
      if (e.key === 'ArrowRight') n = i + dir; else if (e.key === 'ArrowLeft') n = i - dir;
      else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = tabs.length - 1;
      if (n === null) return;
      e.preventDefault();
      select(tabs[(n + tabs.length) % tabs.length], true);
    });
  });
}

function setLives(panel, n) {
  const dd = panel.querySelector('[data-stat="lives"]');
  dd.setAttribute('aria-label', String(n));
  dd.querySelectorAll('i').forEach((dot, i) => dot.classList.toggle('is-out', i >= n));
}

/* ---------------- Pattern memory ---------------- */
function initPattern(panel, T) {
  const board = panel.querySelector('[data-board]');
  const status = panel.querySelector('[data-status]');
  const startBtn = panel.querySelector('[data-start]');
  const startLabel = panel.querySelector('[data-start-label]');
  const stat = (k, v) => { panel.querySelector(`[data-stat="${k}"]`).textContent = v; };
  const best = store.get('pattern-best');
  if (best) stat('best', best);
  let level = 1, lives = 3, target = new Set(), found = new Set(), misses = 0, accepting = false, run = 0;

  const sizeFor = (lv) => (lv <= 2 ? 3 : lv <= 5 ? 4 : lv <= 9 ? 5 : 6);
  const build = (n) => {
    board.style.setProperty('--n', n);
    board.replaceChildren(...Array.from({ length: n * n }, (_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.disabled = true;
      b.dataset.i = i;
      b.setAttribute('aria-label', fill(T.pattern.tile_label, { n: i + 1 }));
      return b;
    }));
  };
  build(3);

  const round = async () => {
    const id = ++run;
    const n = sizeFor(level);
    build(n);
    stat('level', level);
    found = new Set(); misses = 0; accepting = false;
    target = new Set(shuffle([...Array(n * n).keys()]).slice(0, Math.min(level + 2, n * n - 1)));
    status.textContent = T.pattern.watch;
    await wait(500);
    if (id !== run) return;
    target.forEach((i) => board.children[i].classList.add('is-lit'));
    await wait(1200 + level * 120);
    if (id !== run) return;
    target.forEach((i) => board.children[i].classList.remove('is-lit'));
    [...board.children].forEach((b) => { b.disabled = false; });
    accepting = true;
    status.textContent = T.pattern.your_turn;
    board.children[0].focus({ preventScroll: true });
  };

  const end = () => {
    accepting = false;
    [...board.children].forEach((b) => { b.disabled = true; });
    target.forEach((i) => { if (!found.has(i)) board.children[i].classList.add('is-missed'); });
    status.textContent = fill(T.pattern.over, { n: level });
    if (level > (store.get('pattern-best') ?? 0)) { store.set('pattern-best', level); stat('best', level); }
    startLabel.textContent = T.again;
    startBtn.hidden = false;
    startBtn.focus({ preventScroll: true });
  };

  board.addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b || !accepting || b.disabled) return;
    const i = Number(b.dataset.i);
    b.disabled = true;
    if (target.has(i)) {
      b.classList.add('is-found');
      found.add(i);
      if (found.size === target.size) {
        accepting = false;
        status.textContent = T.pattern.level_done;
        await wait(700);
        level++;
        round();
      }
    } else {
      b.classList.add('is-wrong');
      misses++;
      if (!reduce()) { board.classList.remove('is-shake'); void board.offsetWidth; board.classList.add('is-shake'); }
      if (misses >= 3) {
        lives--;
        setLives(panel, lives);
        if (lives <= 0) { end(); return; }
        accepting = false;
        status.textContent = T.pattern.life_lost;
        await wait(1000);
        round();
      }
    }
  });

  // Arrow keys move between squares on the board.
  board.addEventListener('keydown', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const n = Number(board.style.getPropertyValue('--n'));
    const i = Number(b.dataset.i);
    const rtl = document.documentElement.dir === 'rtl' ? -1 : 1;
    const step = { ArrowRight: rtl, ArrowLeft: -rtl, ArrowDown: n, ArrowUp: -n }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    const j = i + step;
    if (j >= 0 && j < n * n) board.children[j].focus();
  });

  startBtn.addEventListener('click', () => {
    level = 1; lives = 3;
    setLives(panel, lives);
    startBtn.hidden = true;
    round();
  });
  // Leaving the tab stops a game in progress and sets the board back to its start.
  return () => {
    if (!startBtn.hidden) return;
    run++; accepting = false;
    build(3); status.textContent = '';
    startLabel.textContent = T.start; startBtn.hidden = false;
  };
}

/* ---------------- Word memory ---------------- */
function initWords(panel, T, list) {
  const words = [...new Set(list.map((w) => w.toLowerCase()))];
  const wordEl = panel.querySelector('[data-word]');
  const stage = panel.querySelector('.mc-words');
  const status = panel.querySelector('[data-status]');
  const startBtn = panel.querySelector('[data-start]');
  const startLabel = panel.querySelector('[data-start-label]');
  const answers = [...panel.querySelectorAll('[data-answer]')];
  const stat = (k, v) => { panel.querySelector(`[data-stat="${k}"]`).textContent = v; };
  const best = store.get('words-best');
  if (best) stat('best', best);
  let seen = new Set(), pool = [], current = '', score = 0, lives = 3, playing = false;

  const next = () => {
    // About four in ten words repeat once enough have been shown.
    const repeat = seen.size > 2 && Math.random() < 0.4;
    current = repeat ? [...seen][Math.floor(Math.random() * seen.size)] : pool.pop() ?? [...seen][0];
    wordEl.textContent = current;
    if (!reduce()) { wordEl.classList.remove('is-in'); void wordEl.offsetWidth; wordEl.classList.add('is-in'); }
  };
  const end = () => {
    playing = false;
    answers.forEach((a) => { a.disabled = true; });
    status.textContent = fill(T.words.over, { n: score });
    if (score > (store.get('words-best') ?? 0)) { store.set('words-best', score); stat('best', score); }
    startLabel.textContent = T.again;
    startBtn.hidden = false;
    startBtn.focus({ preventScroll: true });
  };
  const answer = (said) => {
    if (!playing) return;
    const right = (said === 'seen') === seen.has(current);
    seen.add(current);
    stage.classList.remove('is-right', 'is-wrong');
    void stage.offsetWidth;
    if (right) { score++; stat('score', score); stage.classList.add('is-right'); status.textContent = T.words.right; }
    else {
      lives--; setLives(panel, lives); status.textContent = T.words.wrong;
      if (!reduce()) stage.classList.add('is-wrong');
      if (lives <= 0) { end(); return; }
    }
    next();
  };
  answers.forEach((a) => a.addEventListener('click', () => answer(a.dataset.answer)));
  panel.addEventListener('keydown', (e) => {
    if (!playing || e.target.closest('[role="tab"]')) return;
    if (e.key.toLowerCase() === 's') { e.preventDefault(); answer('seen'); }
    if (e.key.toLowerCase() === 'n') { e.preventDefault(); answer('new'); }
  });
  startBtn.addEventListener('click', () => {
    seen = new Set(); pool = shuffle([...words]); score = 0; lives = 3; playing = true;
    stat('score', 0); setLives(panel, 3); status.textContent = '';
    startBtn.hidden = true;
    answers.forEach((a) => { a.disabled = false; });
    next();
    answers[1].focus({ preventScroll: true });
  });
}

/* ---------------- Sudoku ---------------- */
const BOX = (i) => Math.floor(Math.floor(i / 9) / 3) * 3 + Math.floor((i % 9) / 3);
const PEERS = Array.from({ length: 81 }, (_, i) => {
  const r = Math.floor(i / 9), c = i % 9, b = BOX(i), s = new Set();
  for (let j = 0; j < 81; j++) if (j !== i && (Math.floor(j / 9) === r || j % 9 === c || BOX(j) === b)) s.add(j);
  return [...s];
});
const candidates = (g, i) => { const used = new Set(PEERS[i].map((j) => g[j])); return [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((d) => !used.has(d)); };
function countSolutions(g, limit = 2) {
  let best = -1, bestC = null;
  for (let i = 0; i < 81; i++) if (!g[i]) { const c = candidates(g, i); if (best < 0 || c.length < bestC.length) { best = i; bestC = c; if (!c.length) return 0; } }
  if (best < 0) return 1;
  let n = 0;
  for (const d of bestC) { g[best] = d; n += countSolutions(g, limit - n); if (n >= limit) break; }
  g[best] = 0;
  return n;
}
function fillGrid(g) {
  const i = g.indexOf(0);
  if (i < 0) return true;
  for (const d of shuffle(candidates(g, i))) { g[i] = d; if (fillGrid(g)) return true; }
  g[i] = 0;
  return false;
}
function makePuzzle(level) {
  const solution = Array(81).fill(0);
  fillGrid(solution);
  const puzzle = solution.slice();
  const clues = { easy: 40, medium: 32, hard: 27 }[level] ?? 40;
  let left = 81;
  for (const i of shuffle([...Array(81).keys()])) {
    if (left <= clues) break;
    const keep = puzzle[i];
    puzzle[i] = 0;
    if (countSolutions(puzzle.slice()) !== 1) puzzle[i] = keep; else left--;
  }
  return { puzzle, solution };
}

function initSudoku(root) {
  const T = JSON.parse(root.dataset.text);
  const grid = root.querySelector('[data-grid]');
  const status = root.querySelector('[data-status]');
  const notesBtn = root.querySelector('[data-notes]');
  const progress = root.querySelector('[data-progress]');
  const levels = [...root.querySelectorAll('[data-level]')];
  let s = store.get('sudoku');
  let sel = 40, notesMode = false, cells = [];

  const save = () => store.set('sudoku', s);
  const fresh = (level) => {
    const { puzzle, solution } = makePuzzle(level);
    s = { level, puzzle, solution, vals: puzzle.slice(), notes: Array.from({ length: 81 }, () => []), solved: false };
    save();
  };
  if (!s || !Array.isArray(s.vals) || s.vals.length !== 81) fresh('easy');

  const label = (i) => {
    const v = s.vals[i];
    const where = fill(T.cell_label, { r: Math.floor(i / 9) + 1, c: (i % 9) + 1 });
    return `${where}, ${v ? `${v}${s.puzzle[i] ? `, ${T.given}` : ''}` : T.empty}`;
  };
  const conflicts = () => {
    const bad = new Set();
    for (let i = 0; i < 81; i++) if (s.vals[i] && PEERS[i].some((j) => s.vals[j] === s.vals[i])) bad.add(i);
    return bad;
  };
  const paint = () => {
    const bad = conflicts();
    const v = s.vals[sel];
    cells.forEach((c, i) => {
      const val = s.vals[i];
      c.classList.toggle('is-given', !!s.puzzle[i]);
      c.classList.toggle('is-peer', PEERS[sel].includes(i));
      c.classList.toggle('is-same', !!v && val === v && i !== sel);
      c.classList.toggle('is-error', bad.has(i) && !s.puzzle[i]);
      c.setAttribute('aria-selected', String(i === sel));
      c.tabIndex = i === sel ? 0 : -1;
      if (val) c.textContent = val;
      else if (s.notes[i].length) {
        const n = document.createElement('span');
        n.className = 'notes';
        n.setAttribute('aria-hidden', 'true');
        n.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<span>${s.notes[i].includes(d) ? d : ''}</span>`).join('');
        c.replaceChildren(n);
      } else c.textContent = '';
      c.setAttribute('aria-label', label(i));
    });
    levels.forEach((b) => { const on = b.dataset.level === s.level; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
    // Visible progress (client's UX/UI report): squares still empty; hidden once the puzzle is solved.
    if (progress) {
      const empty = s.vals.filter((x) => !x).length;
      progress.textContent = s.solved || !empty ? '' : empty === 1 && T.progress_one ? T.progress_one : fill(T.progress, { n: empty });
    }
  };
  const build = () => {
    cells = [];
    const rows = [];
    for (let r = 0; r < 9; r++) {
      const row = document.createElement('div');
      row.setAttribute('role', 'row');
      for (let c = 0; c < 9; c++) {
        const i = r * 9 + c;
        const cell = document.createElement('div');
        cell.setAttribute('role', 'gridcell');
        cell.className = `r${r + 1} c${c + 1}`;
        cell.style.setProperty('--i', i);
        cell.dataset.i = i;
        cells.push(cell);
        row.append(cell);
      }
      rows.push(row);
    }
    grid.replaceChildren(...rows);
    grid.classList.remove('is-solved');
    paint();
  };
  const checkSolved = () => {
    if (s.vals.every((v, i) => v === s.solution[i])) {
      s.solved = true; save();
      status.textContent = T.solved;
      if (!reduce()) grid.classList.add('is-solved');
    }
  };
  const put = (d) => {
    if (s.puzzle[sel] || s.solved) return;
    status.textContent = '';
    if (notesMode && d) {
      if (s.vals[sel]) return;
      const n = s.notes[sel];
      s.notes[sel] = n.includes(d) ? n.filter((x) => x !== d) : [...n, d].sort();
    } else {
      s.vals[sel] = s.vals[sel] === d ? 0 : d;
      if (!d) s.notes[sel] = [];
      if (d && s.vals[sel]) PEERS[sel].forEach((j) => { s.notes[j] = s.notes[j].filter((x) => x !== d); });
    }
    save();
    paint();
    checkSolved();
  };
  const move = (i, focus = true) => { sel = Math.max(0, Math.min(80, i)); paint(); if (focus) cells[sel].focus(); };

  grid.addEventListener('click', (e) => { const c = e.target.closest('[role="gridcell"]'); if (c) move(Number(c.dataset.i)); });
  grid.addEventListener('keydown', (e) => {
    const r = Math.floor(sel / 9), c = sel % 9;
    if (/^[1-9]$/.test(e.key)) { e.preventDefault(); put(Number(e.key)); return; }
    if (['Backspace', 'Delete', '0'].includes(e.key)) { e.preventDefault(); put(0); return; }
    if (e.key.toLowerCase() === 'n') { e.preventDefault(); toggleNotes(); return; }
    const to = { ArrowUp: r > 0 ? sel - 9 : sel, ArrowDown: r < 8 ? sel + 9 : sel, ArrowLeft: c > 0 ? sel - 1 : sel, ArrowRight: c < 8 ? sel + 1 : sel, Home: r * 9, End: r * 9 + 8 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    move(to);
  });
  root.querySelectorAll('[data-digit]').forEach((b) => b.addEventListener('click', () => put(Number(b.dataset.digit))));
  root.querySelector('[data-erase]').addEventListener('click', () => put(0));
  const toggleNotes = () => {
    notesMode = !notesMode;
    notesBtn.setAttribute('aria-pressed', String(notesMode));
    notesBtn.querySelector('span').textContent = notesMode ? T.notes_on : T.notes;
  };
  notesBtn.addEventListener('click', toggleNotes);
  root.querySelector('[data-check]').addEventListener('click', () => {
    const wrong = s.vals.reduce((n, v, i) => n + (v && !s.puzzle[i] && v !== s.solution[i] ? 1 : 0), 0);
    cells.forEach((c, i) => c.classList.toggle('is-error', !!s.vals[i] && !s.puzzle[i] && s.vals[i] !== s.solution[i]));
    status.textContent = !wrong ? T.check_ok : wrong === 1 && T.check_bad_one ? T.check_bad_one : fill(T.check_bad, { n: wrong });
  });
  const newGame = (level) => {
    status.textContent = '';
    fresh(level);
    sel = 40;
    build();
  };
  root.querySelector('[data-new]').addEventListener('click', () => newGame(s.level));
  levels.forEach((b, i) => {
    b.addEventListener('click', () => newGame(b.dataset.level));
    b.addEventListener('keydown', (e) => {
      let step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      if (document.documentElement.dir === 'rtl' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) step = -step;
      const nb = levels[(i + step + levels.length) % levels.length];
      nb.focus();
      newGame(nb.dataset.level);
    });
  });
  build();
  if (s.solved) status.textContent = T.solved;
}

/* ---------------- Podcast stage ---------------- */
function initPodcast(root) {
  const stage = root.querySelector('[data-stage]');
  const eps = [...root.querySelectorAll('[data-ep]')];
  const featTitle = root.querySelector('[data-feat-title]');
  const featDesc = root.querySelector('[data-feat-desc]');
  const featLink = root.querySelector('[data-feat-link]');
  const play = (id, title) => {
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;
    f.title = title;
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    stage.replaceChildren(f);
  };
  stage.addEventListener('click', (e) => {
    const a = e.target.closest('[data-play]');
    if (!a) return;
    e.preventDefault();
    play(a.dataset.id, a.dataset.title);
  });
  eps.forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    eps.forEach((x) => x.removeAttribute('aria-current'));
    a.setAttribute('aria-current', 'true');
    // The caption under the stage follows the chosen episode.
    if (featTitle) featTitle.textContent = a.dataset.title;
    if (featDesc) { featDesc.textContent = a.dataset.desc || ''; featDesc.hidden = !a.dataset.desc; }
    if (featLink) featLink.href = `https://www.youtube.com/watch?v=${a.dataset.id}`;
    play(a.dataset.id, a.dataset.title);
    const top = stage.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.5) stage.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'center' });
  }));
}

/* ---------------- Boot ---------------- */
const games = document.querySelector('[data-games]');
if (games) {
  const T = JSON.parse(games.dataset.text);
  initTabs(games);
  const stopPattern = initPattern(games.querySelector('[data-game="pattern"]'), T);
  initWords(games.querySelector('[data-game="words"]'), T, JSON.parse(games.dataset.words || '[]'));
  games.addEventListener('mc:tab', () => stopPattern());
}
const sudoku = document.querySelector('[data-sudoku]');
if (sudoku) initSudoku(sudoku);
document.querySelectorAll('[data-podcast]').forEach(initPodcast);
