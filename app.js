/* SkillSwap cartoon deck — vanilla JS, no build step. */
(() => {
  'use strict';
  const INK = '#1d1730';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const stage = $('#stage');
  const slides = $$('.slide');
  const total = slides.length;

  /* ---------- cartoon characters (inline SVG) ---------- */
  function charSVG(kind = 'pip', o = {}) {
    const color = o.color || 'var(--pink)';
    const mood = o.mood || 'happy';
    const st = `stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
    const px = mood === 'think' ? [5, -6] : [0, 0];
    let mouth;
    switch (mood) {
      case 'sad':   mouth = `<path d="M80 146 Q100 124 120 146" fill="none" ${st}/>`; break;
      case 'wow':   mouth = `<ellipse cx="100" cy="142" rx="11" ry="15" fill="${INK}"/>`; break;
      case 'think': mouth = `<path d="M84 142 Q100 134 118 144" fill="none" ${st}/>`; break;
      case 'smirk': mouth = `<path d="M80 136 Q104 152 124 128" fill="none" ${st}/>`; break;
      default:      mouth = `<path d="M76 126 Q100 164 124 126Z" fill="${INK}" ${st}/><ellipse cx="100" cy="139" rx="11" ry="5.5" fill="#ff7a9a"/>`;
    }
    const eye = (cx, cls) => `<g class="eye ${cls}" style="transform-origin:${cx}px 92px;transform-box:view-box">
        <circle cx="${cx}" cy="92" r="18" fill="#fff" ${st}/>
        <g class="pupil"><circle cx="${cx + 3 + px[0]}" cy="${94 + px[1]}" r="8" fill="${INK}"/><circle cx="${cx + 6 + px[0]}" cy="${90 + px[1]}" r="2.6" fill="#fff"/></g></g>`;
    const acc = kind === 'bo'
      ? `<path d="M92 24 Q82 2 106 6" fill="none" ${st}/>
         <circle cx="76" cy="92" r="25" fill="rgba(255,255,255,.22)" ${st}/><circle cx="124" cy="92" r="25" fill="rgba(255,255,255,.22)" ${st}/>
         <path d="M52 86 L34 78 M148 86 L166 78" fill="none" ${st}/>`
      : `<path d="M100 24 Q90 -4 112 -10" fill="none" ${st}/>
         <polygon class="star" points="112,-30 118,-16 133,-16 121,-7 126,8 112,-1 98,8 103,-7 91,-16 106,-16" fill="var(--yellow)" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`;
    return `<svg class="char ${o.wave ? 'wave' : ''}" viewBox="0 -34 200 266" aria-hidden="true">
      <ellipse cx="100" cy="224" rx="62" ry="8" fill="rgba(29,23,48,.18)"/>
      <ellipse cx="72" cy="208" rx="23" ry="14" style="fill:${color}" ${st}/>
      <ellipse cx="128" cy="208" rx="23" ry="14" style="fill:${color}" ${st}/>
      <g class="arm-l"><path d="M32 132 Q6 142 12 170" fill="none" ${st}/><circle cx="12" cy="170" r="11" style="fill:${color}" ${st}/></g>
      <g class="arm-r"><path d="M168 132 Q194 142 188 170" fill="none" ${st}/><circle cx="188" cy="170" r="11" style="fill:${color}" ${st}/></g>
      <path d="M28 125 C18 62 58 22 100 22 C146 22 184 62 172 128 C166 180 140 208 100 208 C60 208 34 180 28 125Z" style="fill:${color}" ${st}/>
      <ellipse cx="100" cy="166" rx="38" ry="28" fill="#fff" opacity=".35"/>
      ${eye(76, 'e1')}${eye(124, 'e2')}
      <circle cx="50" cy="124" r="9" fill="#ff5a8a" opacity=".5"/><circle cx="150" cy="124" r="9" fill="#ff5a8a" opacity=".5"/>
      ${mouth}${acc}
    </svg>`;
  }
  function hydrateChars(root = document) {
    $$('[data-char]', root).forEach(el => {
      el.innerHTML = charSVG(el.dataset.char, { color: el.dataset.color, mood: el.dataset.mood, wave: el.dataset.wave });
    });
  }

  /* ---------- word art ---------- */
  const PALETTE = ['var(--pink)', 'var(--yellow)', 'var(--blue)', 'var(--green)', 'var(--purple)', 'var(--orange)'];
  const ROT = [-6, 4, -3, 5, -5, 3, -4, 6, -2, 4];
  function buildWordart() {
    $$('[data-wordart]').forEach(el => {
      [...el.dataset.wordart].forEach((ch, k) => {
        const s = document.createElement('span');
        s.textContent = ch;
        s.style.cssText = `--k:${k};--c:${PALETTE[k % PALETTE.length]};--rot:${ROT[k % ROT.length]}deg`;
        el.appendChild(s);
      });
    });
    $$('[data-thanks]').forEach(el => {
      [...el.dataset.thanks].forEach((ch, k) => {
        const s = document.createElement('span');
        s.className = ch === ' ' ? '' : 'pop drop';
        s.innerHTML = ch === ' ' ? '&nbsp;' : ch;
        s.style.cssText = `--c:${PALETTE[(k + 2) % PALETTE.length]};--rot:${ROT[k % ROT.length]}deg;--i:${k * 0.6}`;
        el.appendChild(s);
      });
    });
  }

  /* ---------- background doodles ---------- */
  function buildDoodles() {
    const box = $('.doodles');
    const glyphs = ['★', '✦', '+', '●', '♥', '✿', '~', '▲'];
    const cols = ['var(--pink)', 'var(--yellow)', 'var(--blue)', 'var(--green)', 'var(--purple)', 'var(--orange)'];
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 18; i++) {
      const d = document.createElement('span');
      d.className = 'doodle';
      d.textContent = glyphs[i % glyphs.length];
      d.style.cssText = `left:${(rnd() * 96).toFixed(1)}%;top:${(rnd() * 92).toFixed(1)}%;font-size:${24 + Math.floor(rnd() * 36)}px;--c:${cols[i % cols.length]};--t:${7 + Math.floor(rnd() * 6)}s;--d:-${Math.floor(rnd() * 9)}s;--r:${Math.floor(rnd() * 60) - 30}deg`;
      box.appendChild(d);
    }
  }

  /* ---------- confetti ---------- */
  function confetti(x = 640, y = 360, n = 36) {
    const cols = ['#ff6fb5', '#ffd23f', '#43b6ff', '#46d98b', '#9a6bff', '#ff8a3d'];
    for (let i = 0; i < n; i++) {
      const c = document.createElement('i');
      c.className = 'confetto';
      const a = Math.random() * Math.PI * 2, r = 120 + Math.random() * 360;
      c.style.cssText = `left:${x}px;top:${y}px;background:${cols[i % cols.length]};--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r + 160}px;--rot:${Math.random() * 900 - 450}deg`;
      stage.appendChild(c);
      setTimeout(() => c.remove(), 1600);
    }
  }

  /* ---------- journey (slide 4) ---------- */
  function buildJourney() {
    const pts = [[125, 520], [325, 310], [525, 520], [725, 310], [925, 520], [1125, 310]];
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
      d += ` C${x0 + 100} ${y0} ${x1 - 100} ${y1} ${x1} ${y1}`;
    }
    ['road', 'road2', 'road3'].forEach(id => $('#' + id).setAttribute('d', d));
    const rider = $('#rider');
    rider.style.offsetPath = `path("${d}")`;
    const steps = [
      ['🔐', 'Sign up', 'Use email or Google', 'var(--yellow)'],
      ['🎯', 'Pick skills', 'What I teach &amp; what I want to learn', 'var(--pink)'],
      ['🔍', 'Discover', 'Find people who fit you best', 'var(--blue)'],
      ['💞', 'Match &amp; chat', 'Both say yes, then chat', 'var(--green)'],
      ['📅', 'Schedule', 'Pick a time, then video call', 'var(--purple)'],
      ['⏱️', 'Learn &amp; earn', 'Teaching earns time credits', 'var(--orange)'],
    ];
    const host = $('#journey-nodes');
    steps.forEach(([emo, t, sub, col], i) => {
      const [x, y] = pts[i];
      const node = document.createElement('div');
      node.className = 'node pop';
      node.style.cssText = `left:${x}px;top:${y}px;--c:${col};--i:${i * 1.6 + 1}`;
      node.innerHTML = `${emo}<i>${i + 1}</i>`;
      const lab = document.createElement('div');
      lab.className = 'nlabel pop';
      const low = y > 400;
      lab.style.cssText = `left:${x}px;top:${low ? y + 56 : y - 56 - 104}px;--i:${i * 1.6 + 1.3};width:215px;margin-left:-107px`;
      lab.innerHTML = `<b>${t}</b><span>${sub}</span>`;
      host.append(node, lab);
    });
  }

  /* ---------- swipe demo (slide 5) ---------- */
  const people = [
    { name: 'Maya', kind: 'pip', color: 'var(--orange)', teach: ['🇪🇸', 'Spanish'], learn: ['🐍', 'Python'], tb: 'var(--green)', lb: 'var(--blue)', back: true },
    { name: 'Alex', kind: 'bo', color: 'var(--green)', teach: ['🎸', 'Guitar'], learn: ['🎤', 'Public speaking'], tb: 'var(--pink)', lb: 'var(--yellow)', back: false },
    { name: 'Jordan', kind: 'pip', color: 'var(--purple)', teach: ['📄', 'Resume writing'], learn: ['🧘', 'Yoga'], tb: 'var(--yellow)', lb: 'var(--green)', back: true },
  ];
  let queue = [];
  const deck = $('#deck'), toast = $('#toast'), toastT = $('#toast-t'), matchEl = $('#match');
  let toastTimer;
  function say(msg) {
    toastT.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
  }
  function renderDeck() {
    deck.innerHTML = '';
    if (!queue.length) {
      deck.innerHTML = `<div class="pcard" style="display:grid;place-items:center"><div><div style="font-size:90px">🎉</div><h4>That's everyone!</h4><p style="font-size:22px;font-weight:600;margin:10px 0 16px">Real discovery pages through a ranked list from the backend.</p><button class="sbtn like" id="again">↺ Again</button></div></div>`;
      $('#again').onclick = () => { resetDeck(); };
      return;
    }
    queue.slice(0, 3).forEach(p => {
      const c = document.createElement('div');
      c.className = 'pcard';
      c.innerHTML = `<div class="pic who" style="--w:150px">${charSVG(p.kind, { color: p.color, mood: 'happy' })}</div>
        <h4>${p.name}</h4>
        <div class="row"><small style="font-size:17px;opacity:.7">TEACHES</small><span class="tag" style="--bg:${p.tb}">${p.teach[0]} ${p.teach[1]}</span></div>
        <div class="row"><small style="font-size:17px;opacity:.7">WANTS</small><span class="tag" style="--bg:${p.lb}">${p.learn[0]} ${p.learn[1]}</span></div>`;
      deck.appendChild(c);
    });
  }
  function resetDeck() { queue = people.slice(); matchEl.classList.remove('show'); renderDeck(); }
  let busy = false;
  function swipe(like) {
    if (busy || !queue.length) return;
    const p = queue[0];
    const top = deck.firstElementChild;
    busy = true;
    top.classList.add(like ? 'fly-r' : 'fly-l');
    if (like && p.back) {
      matchEl.classList.add('show');
      confetti(300, 340, 44);
      setTimeout(() => matchEl.classList.remove('show'), 1700);
    } else {
      say(like ? `Interested. Waiting for ${p.name} to swipe…` : `Passed on ${p.name}`);
    }
    setTimeout(() => { queue.shift(); renderDeck(); busy = false; }, 520);
  }
  $('#btn-pass').onclick = e => { swipe(false); e.currentTarget.blur(); };
  $('#btn-like').onclick = e => { swipe(true); e.currentTarget.blur(); };

  /* ---------- credits simulator (slide 6) ---------- */
  const sim = $('#sim'), cap = $('#cap'), stepEls = $$('#steps div');
  const captions = [
    ['📝', 'Bo proposes a 1-hour credit lesson'],
    ['🤝', 'Pip accepts → the credit is saved for Pip'],
    ['🎥', 'The lesson happens'],
    ['✅', 'Both say the lesson happened'],
    ['🎉', 'Pip gets the credit'],
  ];
  let simTimer = null, simSt = 0;
  function setSim(st) {
    simSt = st;
    sim.dataset.st = st;
    cap.innerHTML = `<b>${captions[st][0]}</b> ${captions[st][1]}`;
    $('#bal-bo').textContent = st === 0 ? '1.0' : '0.0';
    $('#bal-pip').textContent = st === 4 ? '2.0' : '1.0';
    stepEls.forEach((el, i) => el.classList.toggle('on', i === st));
  }
  function startSim() { stopSim(); setSim(0); simTimer = setInterval(() => setSim((simSt + 1) % 5), 2300); }
  function stopSim() { clearInterval(simTimer); simTimer = null; }

  /* ---------- demo checklist (slide 13) ---------- */
  let todoTimer = null;
  const todos = () => $$('#todos .todo');
  function startTodos() {
    stopTodos();
    todos().forEach(t => t.classList.remove('done'));
    let k = 0;
    todoTimer = setInterval(() => {
      const t = todos()[k++];
      if (!t) return stopTodos();
      t.classList.add('done');
    }, 1700);
  }
  function stopTodos() { clearInterval(todoTimer); todoTimer = null; }
  $$('#todos .todo').forEach(t => t.addEventListener('click', () => t.classList.toggle('done')));

  /* ---------- per-slide hooks ---------- */
  const hookByName = {
    deck: { enter: resetDeck },
    sim: { enter: startSim, leave: stopSim },
    todos: { enter: startTodos, leave: stopTodos },
    confetti: { enter: () => { setTimeout(() => confetti(640, 200, 60), 900); } },
  };
  const hooks = {};
  slides.forEach((s, i) => { if (s.dataset.hook) hooks[i] = hookByName[s.dataset.hook]; });

  /* ---------- navigation ---------- */
  let cur = -1;
  function go(n, opts = {}) {
    n = Math.max(0, Math.min(total - 1, n));
    if (n === cur) return;
    const prev = cur;
    if (prev >= 0 && hooks[prev] && hooks[prev].leave) hooks[prev].leave();
    cur = n;
    slides.forEach((s, i) => {
      s.classList.toggle('active', i === n);
      s.classList.toggle('past', i < n);
      s.classList.toggle('future', i > n);
    });
    stage.style.setProperty('background-color', slides[n].dataset.bg || '#fff4d6');
    $('#progress i').style.width = ((n + 1) / total * 100) + '%';
    $('#count').textContent = `${n + 1} / ${total}`;
    $('#notes').innerHTML = `<b>NOTES</b>${slides[n].dataset.notes || ''}`;
    if (!opts.noHash) history.replaceState(null, '', '#' + (n + 1));
    if (hooks[n] && hooks[n].enter) hooks[n].enter();
    $$('#overview button').forEach((b, i) => b.classList.toggle('cur', i === n));
  }
  const next = () => go(cur + 1), prev = () => go(cur - 1);

  /* scale the 1280x720 stage to fit the window */
  function fit() {
    const s = Math.min(innerWidth / 1280, innerHeight / 720);
    stage.style.setProperty('--s', s);
    stage.style.borderRadius = (innerWidth / 1280 >= s - 0.001 && innerHeight / 720 >= s - 0.001 ? 18 : 18) + 'px';
  }
  addEventListener('resize', fit);

  /* overview grid */
  function buildOverview() {
    const ov = $('#overview');
    slides.forEach((s, i) => {
      const b = document.createElement('button');
      b.innerHTML = `<b>${String(i + 1).padStart(2, '0')}</b>${s.dataset.title || 'Slide ' + (i + 1)}`;
      b.onclick = () => { ov.classList.remove('show'); go(i); };
      ov.appendChild(b);
    });
  }
  const toggleOverview = () => $('#overview').classList.toggle('show');

  /* keyboard / buttons / touch */
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Enter' && e.target.closest('a[href]')) return;
    const ovOpen = $('#overview').classList.contains('show');
    if (e.key === 'Escape') { $('#overview').classList.remove('show'); return; }
    if (ovOpen) return;
    switch (e.key) {
      case 'ArrowRight': case 'PageDown': case ' ': case 'Enter': e.preventDefault(); next(); break;
      case 'ArrowLeft': case 'PageUp': case 'Backspace': e.preventDefault(); prev(); break;
      case 'Home': go(0); break;
      case 'End': go(total - 1); break;
      case 'n': case 'N': $('#notes').classList.toggle('show'); break;
      case 'o': case 'O': case 'g': case 'G': toggleOverview(); break;
      case 'f': case 'F':
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.();
        break;
    }
  });
  $('#next').onclick = e => { next(); e.currentTarget.blur(); };
  $('#prev').onclick = e => { prev(); e.currentTarget.blur(); };
  let tx = null;
  addEventListener('touchstart', e => { tx = e.target.closest('.deck') ? null : e.touches[0].clientX; }, { passive: true });
  addEventListener('touchend', e => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 60) dx < 0 ? next() : prev();
    tx = null;
  }, { passive: true });

  /* HUD hides when idle */
  let idleT;
  const hud = $('#hud');
  function wake() {
    hud.classList.remove('idle');
    document.body.style.cursor = '';
    clearTimeout(idleT);
    idleT = setTimeout(() => { hud.classList.add('idle'); }, 2800);
  }
  addEventListener('mousemove', wake);
  addEventListener('keydown', wake);
  addEventListener('touchstart', wake, { passive: true });

  /* ---------- boot ---------- */
  let slideNo = 0;
  slides.forEach(s => { const el = $('.head .num', s); if (el) el.textContent = ++slideNo; });
  buildWordart();
  buildDoodles();
  buildJourney();
  hydrateChars();
  buildOverview();
  // stagger order for entrance animations
  slides.forEach(s => {
    let i = 0;
    $$('.pop', s).forEach(el => {
      if (el.style.getPropertyValue('--i') === '') el.style.setProperty('--i', i);
      i += 1;
    });
  });
  fit();
  const start = parseInt((location.hash || '').slice(1), 10);
  go(Number.isFinite(start) ? start - 1 : 0, { noHash: false });
  addEventListener('hashchange', () => { const n = parseInt(location.hash.slice(1), 10); if (Number.isFinite(n)) go(n - 1, { noHash: true }); });
  wake();
  // expose tiny API for debugging / screenshots
  window.deck = { go, next, prev, confetti };
})();
