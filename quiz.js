window.__quiz = true; // lets quiz.html know this file loaded

/* =====================================================================
   LureLock – Real or Phishing? (game logic)

   ✏️ TWO PLACES YOU'LL WANT TO EDIT:
     1. QUIZ     – round settings
     2. MESSAGES – the pool of mock messages (add, remove, rewrite)
   Everything below is the engine; you don't need to touch it.
   ===================================================================== */

const QUIZ = {
  perRound: 10,          // how many messages each round has
  realCount: 5,          // how many of them are genuine (the rest are phishing)
  swipeDistance: 100,    // px you must drag a card to count as a swipe
  bestKey: 'lurelock-quiz-best-v1',
  soundKey: 'lurelock-sound-v1'   // same key as Spot the Scam, so the mute setting is shared
};

/* ---------------------------------------------------------------------
   HOW TO WRITE A MESSAGE
   {
     kind: 'sms' | 'email' | 'chat',
     from: 'who it appears to come from',
     subject: 'only for emails',              (optional)
     body: 'the message text. Use \n for a new line',
     link: 'text of a link preview',          (optional, shown as a non-clickable chip)
     attach: 'file name',                     (optional, shown as an attachment chip)
     answer: 'real' | 'phish',
     why: 'one or two sentences explaining the verdict',
     clues: ['short clue', 'short clue']      (shown as little tags under the explanation)
   }
   Keep brands fictional and use .example domains. The pool needs at least
   QUIZ.realCount real messages and (perRound - realCount) phishing ones.
   --------------------------------------------------------------------- */
const MESSAGES = [
  /* ---------------- REAL ---------------- */
  {
    kind: 'sms', from: 'PhilTrust', answer: 'real',
    body: 'PhilTrust: Your one-time PIN is 482913 for your login. Never share it with anyone, including PhilTrust staff. Valid for 5 minutes.',
    why: 'It only delivers a code you just asked for, warns you not to share it, and contains no link. (If you did NOT just try to log in, that would be a reason to worry.)',
    clues: ['No link', 'Warns you not to share the code', 'Matches something you just did']
  },
  {
    kind: 'sms', from: 'ShopMart', answer: 'real',
    body: 'ShopMart: Your order #77213 is out for delivery today. Track it in the ShopMart app under My Orders.',
    why: 'You are expecting an order, it asks for no payment or personal details, and it sends you to the official app rather than a link.',
    clues: ['No link or payment request', 'Points you to the official app', 'Matches an order you made']
  },
  {
    kind: 'email', from: 'noreply@philtrustbank.example', subject: 'Your October e-statement is ready', answer: 'real',
    body: 'Hello Juan Dela Cruz,\n\nYour October statement is available in the PhilTrust mobile app.\n\nFor your security, we will never ask for your password, PIN or OTP by email, text or call.',
    why: 'It uses your name, comes from the bank’s real domain, creates no urgency and tells you to open the app yourself instead of clicking.',
    clues: ['Uses your real name', 'No urgency or threats', 'Tells you to open the app yourself']
  },
  {
    kind: 'chat', from: 'Mika (your cousin)', answer: 'real',
    body: 'Hey! Are we still on for Saturday lunch? Tita wants to know the headcount 😄',
    why: 'An ordinary conversation: no money, no links, no urgency, and it fits your real plans. Context matters.',
    clues: ['Asks for nothing sensitive', 'Fits a real plan you have', 'No link or pressure']
  },
  {
    kind: 'email', from: 'billing@brightpower.example', subject: 'Your e-bill is ready', answer: 'real',
    body: 'Hi Juan,\n\nYour October BrightPower bill of ₱1,840.25 is ready. Log in to the BrightPower app to view or pay it. Due date: Nov 20.\n\nThank you for being a customer.',
    why: 'It names you, quotes a normal due date, and directs you to the official app rather than a link. Paying through the app yourself is the safe way.',
    clues: ['Addresses you by name', 'Normal due date, no threat', 'Use the official app, not a link']
  },
  {
    kind: 'sms', from: 'Dr. Santos Clinic', answer: 'real',
    body: 'Dr. Santos Clinic: Reminder: your appointment is tomorrow at 3:00 PM. Reply C to confirm, or call the number on your booking to reschedule.',
    why: 'You booked this appointment, it asks for nothing sensitive, and rescheduling uses the number you already have.',
    clues: ['You made the booking', 'No link or payment', 'Uses the number you already have']
  },

  /* ---------------- PHISHING ---------------- */
  {
    kind: 'sms', from: '+63 917 ••• 0192', answer: 'phish',
    body: 'CONGRATULATIONS! You won ₱50,000 in the Mega Raffle! Claim now before it expires: ',
    link: 'bit.ly/mega-claim-ph',
    why: 'You cannot win a raffle you never joined. The shortened link hides the real site, and the deadline pushes you to hurry.',
    clues: ['Prize you never entered for', 'Shortened link', 'Deadline pressure']
  },
  {
    kind: 'email', from: 'support@paym0ya-secure.example', subject: 'Action required: wallet suspended', answer: 'phish',
    body: 'Dear user,\n\nYour e-wallet has been suspended. Log in within 12 hours and confirm your MPIN to restore access.',
    link: 'paym0ya-secure.example/restore',
    why: 'The sender domain swaps an "o" for a zero, the greeting is generic, there is a deadline, and it asks for your MPIN. Real providers never ask for your MPIN.',
    clues: ['Lookalike domain (zero instead of "o")', 'Generic greeting', 'Asks for your MPIN', 'Deadline']
  },
  {
    kind: 'chat', from: 'Mama (new number)', answer: 'phish',
    body: 'Hi anak, nawala phone ko, this is my new number. Pls send ₱3,000 to this GCash urgently, may emergency ako. Wag mo muna sabihin kay Papa.',
    why: 'Pretending to be a family member on a "new number", asking for urgent money and secrecy, is a common scam. Call your relative on their old number to check.',
    clues: ['"New number" story', 'Urgent money request', 'Asks you to keep it secret']
  },
  {
    kind: 'email', from: 'hr@yourcompany.example', subject: 'Salary adjustment notice', answer: 'phish',
    body: 'Hi team,\n\nPlease review the attached file and log in with your company password to view your new salary.',
    attach: 'Salary_Update_Q4.html',
    why: 'An unexpected .html attachment that asks you to log in is a classic way to steal passwords, even when the sender name looks familiar. Confirm with HR through another channel.',
    clues: ['Unexpected attachment', '.html file asking for a login', 'Asks for your password']
  },
  {
    kind: 'email', from: 'security@streamflix-billing.example', subject: 'Payment failed: final notice', answer: 'phish',
    body: 'Your Streamflix payment failed. Update your card details to avoid cancellation.\n\nThis is your final notice.',
    link: 'http://streamflix-billing.example/update',
    why: 'The domain is not the official service, it threatens cancellation with a "final notice", and the link leads to a card-entry page. Check your account in the official app instead.',
    clues: ['Unofficial domain', '"Final notice" threat', 'Asks for card details', 'Not secure (http)']
  },
  {
    kind: 'sms', from: 'RevenueDesk', answer: 'phish',
    body: 'RevenueDesk: Your tax refund of ₱12,480 is ready. Submit your bank details to receive it today: ',
    link: 'revenuedesk-refund.example',
    why: 'Genuine agencies do not text you a link to collect your bank details. A surprise refund is bait.',
    clues: ['Surprise money', 'Asks for bank details', 'Link instead of official site']
  },
  {
    kind: 'sms', from: 'RoadPass', answer: 'phish',
    body: 'RoadPass: Unpaid toll balance of ₱37.50. Pay today to avoid a penalty and plate suspension: ',
    link: 'roadpass-pay.example/toll',
    why: 'A tiny amount keeps you from thinking twice, and the threat of a penalty creates pressure. Check your toll account in the official app instead.',
    clues: ['Small "fee" bait', 'Threat of penalty', 'Unknown payment link']
  },
  {
    kind: 'sms', from: '+63 905 ••• 8870', answer: 'phish',
    body: 'Hi, sorry to bother you! I sent my verification code to your number by mistake. Can you read it back to me? It’s urgent, my account will lock.',
    why: 'The "mistake" is a story. The scammer wants the code that was really sent to protect an account. Never read an OTP to anyone.',
    clues: ['Asks you to share a code', 'Believable "mistake" story', 'Urgency']
  }
];

/* =====================================================================
   ENGINE
   ===================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const $ = id => document.getElementById(id);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const screens = { intro: $('screenIntro'), play: $('screenPlay'), results: $('screenResults') };
  const el = {
    card: $('card'), cardHead: $('cardHead'), cardBody: $('cardBody'), verdict: $('verdict'),
    stampReal: $('stampReal'), stampPhish: $('stampPhish'),
    btnReal: $('btnReal'), btnPhish: $('btnPhish'), choices: $('choices'),
    explain: $('explain'), exHead: $('exHead'), exWhy: $('exWhy'), exClues: $('exClues'), nextBtn: $('nextBtn'),
    hudNum: $('hudNum'), hudTotal: $('hudTotal'), hudCorrect: $('hudCorrect'), hudStreak: $('hudStreak'), hudBar: $('hudBar'),
    soundBtn: $('soundBtn'), fx: $('fx')
  };

  const state = {};
  let sound = true, best = 0;
  try { sound = localStorage.getItem(QUIZ.soundKey) !== 'off'; } catch (e) {}
  try { best = Number(localStorage.getItem(QUIZ.bestKey)) || 0; } catch (e) {}

  const shuffle = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

  /* ---------- screens ---------- */
  function show(name) {
    Object.entries(screens).forEach(([k, s]) => {
      const on = k === name;
      s.hidden = !on;
      if (on) { s.classList.remove('screen-in'); void s.offsetWidth; s.classList.add('screen-in'); }
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
    const h = screens[name].querySelector('h1, h2');
    if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  }

  /* ---------- sound (synthesized beeps, no audio files) ---------- */
  let ac;
  function beep(freq, dur, type, delay, vol) {
    if (!sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const t = ac.currentTime + (delay || 0);
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = type || 'sine'; o.frequency.value = freq;
      g.gain.setValueAtTime(vol || 0.07, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(ac.destination);
      o.start(t); o.stop(t + dur);
    } catch (e) {}
  }
  const sfx = {
    good:  () => { beep(660, .12, 'sine', 0); beep(880, .18, 'sine', .09); },
    bad:   () => { beep(180, .22, 'square', 0, .05); beep(130, .25, 'square', .1, .05); },
    clear: () => { [523, 659, 784, 1047].forEach((f, i) => beep(f, .2, 'triangle', i * .09, .07)); }
  };
  function paintSoundBtn() {
    el.soundBtn.textContent = sound ? '🔊' : '🔇';
    el.soundBtn.setAttribute('aria-pressed', String(sound));
    el.soundBtn.setAttribute('aria-label', sound ? 'Sound on' : 'Sound off');
  }
  el.soundBtn.addEventListener('click', () => {
    sound = !sound; paintSoundBtn();
    try { localStorage.setItem(QUIZ.soundKey, sound ? 'on' : 'off'); } catch (e) {}
    if (sound) sfx.good();
  });
  paintSoundBtn();

  /* ---------- visual effects ---------- */
  function fxAt(node, kind, label) {
    if (reduce) return;
    const r = node.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + Math.min(r.height / 2, 160);
    const color = kind === 'good' ? '#4de1ff' : '#ff5a5f';
    const ring = document.createElement('div');
    ring.className = 'ring'; ring.style.cssText = `left:${x}px;top:${y}px;--c:${color}`;
    el.fx.appendChild(ring);
    setTimeout(() => ring.remove(), 900);
    if (kind === 'good') {
      for (let i = 0; i < 14; i++) {
        const b = document.createElement('div');
        const a = Math.random() * Math.PI * 2, d = 50 + Math.random() * 90;
        b.className = 'bubble';
        b.style.cssText = `left:${x}px;top:${y}px;--c:${color};--s:${6 + Math.random() * 12}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d - 30}px`;
        el.fx.appendChild(b);
        setTimeout(() => b.remove(), 1000);
      }
    }
    if (label) {
      const t = document.createElement('div');
      t.className = 'float-text'; t.textContent = label;
      t.style.cssText = `left:${x}px;top:${y - 10}px;--c:${color}`;
      el.fx.appendChild(t);
      setTimeout(() => t.remove(), 1100);
    }
  }
  function pulseCard(kind) {
    if (reduce) return;
    el.card.classList.remove('frame-good', 'frame-bad', 'shake');
    void el.card.offsetWidth;
    el.card.classList.add(kind === 'good' ? 'frame-good' : 'frame-bad');
    if (kind === 'bad') { el.card.classList.add('shake'); if (navigator.vibrate) navigator.vibrate(90); }
  }

  /* ---------- game flow ---------- */
  function pickRound() {
    const real = shuffle(MESSAGES.filter(m => m.answer === 'real')).slice(0, QUIZ.realCount);
    const phish = shuffle(MESSAGES.filter(m => m.answer === 'phish')).slice(0, QUIZ.perRound - QUIZ.realCount);
    return shuffle([...real, ...phish]);
  }

  function startGame() {
    const order = pickRound();
    Object.assign(state, {
      order, i: 0, correct: 0, streak: 0, bestStreak: 0, locked: false,
      totalPhish: order.filter(m => m.answer === 'phish').length,
      totalReal: order.filter(m => m.answer === 'real').length,
      caught: 0, trusted: 0, wrong: []
    });
    show('play');
    renderCard();
  }

  function renderCard() {
    const m = state.order[state.i];
    state.locked = false;

    el.cardHead.textContent = m.kind === 'email' ? '📧 Email' : (m.kind === 'chat' ? '💬 Chat · ' : '💬 SMS · ') + (m.kind === 'email' ? '' : m.from);
    el.cardBody.replaceChildren();

    if (m.kind === 'email') {
      const f = document.createElement('p'); f.className = 'text-sm text-slate-400 break-words'; f.textContent = 'From: ' + m.from;
      const s = document.createElement('p'); s.className = 'text-sm font-semibold mt-1 mb-4'; s.textContent = 'Subject: ' + (m.subject || '');
      const b = document.createElement('p'); b.className = 'qbody'; b.textContent = m.body;
      el.cardBody.append(f, s, b);
    } else {
      const wrap = document.createElement('div'); wrap.className = 'bubble-in';
      const b = document.createElement('p'); b.className = 'qbody'; b.textContent = m.body;
      wrap.appendChild(b);
      el.cardBody.appendChild(wrap);
    }
    if (m.link) { const c = document.createElement('div'); c.className = 'chip'; c.textContent = '🔗 ' + m.link; el.cardBody.appendChild(c); }
    if (m.attach) { const c = document.createElement('div'); c.className = 'chip'; c.textContent = '📎 ' + m.attach; el.cardBody.appendChild(c); }

    el.card.className = 'qcard glass-static overflow-hidden';
    el.card.style.transform = '';
    el.stampReal.style.opacity = 0; el.stampPhish.style.opacity = 0;
    el.verdict.hidden = true;
    el.explain.hidden = true;
    el.btnReal.disabled = false; el.btnPhish.disabled = false;
    hud();
  }

  function hud() {
    el.hudNum.textContent = Math.min(state.i + 1, state.order.length);
    el.hudTotal.textContent = state.order.length;
    el.hudCorrect.textContent = state.correct;
    el.hudBar.style.width = (state.i / state.order.length * 100) + '%';
    el.hudStreak.hidden = state.streak < 3;
    el.hudStreak.textContent = state.streak + ' in a row';
  }

  function answer(choice) {
    if (state.locked) return;
    state.locked = true;
    const m = state.order[state.i];
    const ok = choice === m.answer;

    if (ok) {
      state.correct++; state.streak++; state.bestStreak = Math.max(state.bestStreak, state.streak);
      if (m.answer === 'phish') state.caught++; else state.trusted++;
    } else {
      state.streak = 0;
      state.wrong.push({ n: state.i + 1, m, said: choice });
    }

    // card feedback
    el.card.classList.add('locked');
    el.btnReal.disabled = true; el.btnPhish.disabled = true;
    el.verdict.className = 'verdict ' + m.answer;
    el.verdict.textContent = m.answer === 'real' ? 'REAL' : 'PHISHING';
    el.verdict.hidden = false;
    fxAt(el.card, ok ? 'good' : 'bad', ok ? 'Correct!' : 'Oops');
    pulseCard(ok ? 'good' : 'bad');
    ok ? sfx.good() : sfx.bad();

    // explanation
    el.explain.className = 'explain mt-5 p-5 rounded-2xl border ex-pop ' + (ok ? 'ex-good' : 'ex-bad');
    el.exHead.className = 'font-display font-bold text-lg ' + (ok ? 'text-aqua' : 'text-coral');
    el.exHead.textContent = (ok ? '✅ Correct. ' : '❌ Not quite. ') + 'This one is ' + (m.answer === 'real' ? 'genuine.' : 'phishing.');
    el.exWhy.textContent = m.why;
    el.exClues.replaceChildren();
    const label = document.createElement('span');
    label.className = 'block text-xs font-mono text-slate-400 mb-1';
    label.textContent = m.answer === 'real' ? 'Signs it is real' : 'Red flags';
    el.exClues.appendChild(label);
    m.clues.forEach(c => {
      const s = document.createElement('span');
      s.className = 'clue ' + (m.answer === 'real' ? 'green' : 'red');
      s.textContent = c;
      el.exClues.appendChild(s);
    });
    el.nextBtn.textContent = state.i === state.order.length - 1 ? 'See my score →' : 'Next message →';
    el.explain.hidden = false;
    hud();
    el.nextBtn.focus({ preventScroll: true });
    setTimeout(() => el.explain.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }), 120);
  }

  function next() {
    state.i++;
    if (state.i >= state.order.length) { el.hudBar.style.width = '100%'; showResults(); }
    else { renderCard(); window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); }
  }

  /* ---------- swipe (pointer events work for mouse, touch and pen) ---------- */
  let drag = null;
  el.card.addEventListener('pointerdown', e => {
    if (state.locked || (e.pointerType === 'mouse' && e.button !== 0)) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, active: false };
  });
  el.card.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.active) {
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        drag.active = true;
        try { el.card.setPointerCapture(e.pointerId); } catch (err) {}
        el.card.classList.add('dragging');
      } else return;
    }
    drag.dx = dx;
    el.card.style.transform = `translateX(${dx}px) rotate(${dx / 20}deg)`;
    el.stampReal.style.opacity = clamp(dx / QUIZ.swipeDistance, 0, 1);
    el.stampPhish.style.opacity = clamp(-dx / QUIZ.swipeDistance, 0, 1);
  });
  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null;
    if (!d.active) return;
    el.card.classList.remove('dragging');
    el.card.style.transform = '';                 // springs back to the middle
    el.stampReal.style.opacity = 0; el.stampPhish.style.opacity = 0;
    if (Math.abs(d.dx) >= QUIZ.swipeDistance) answer(d.dx > 0 ? 'real' : 'phish');
  }
  el.card.addEventListener('pointerup', endDrag);
  el.card.addEventListener('pointercancel', endDrag);

  /* ---------- keyboard ---------- */
  document.addEventListener('keydown', e => {
    // ignore keys while typing in the chat box or using the menu
    if (screens.play.hidden || (e.target.closest && e.target.closest('#dock, .lb-panel, input, textarea'))) return;
    if (e.key === 'ArrowLeft' && !state.locked)  { e.preventDefault(); answer('phish'); }
    else if (e.key === 'ArrowRight' && !state.locked) { e.preventDefault(); answer('real'); }
    else if (e.key === 'Enter' && state.locked && e.target.tagName !== 'BUTTON') { e.preventDefault(); next(); }
  });

  /* ---------- results ---------- */
  function showResults() {
    const pct = Math.round(state.correct / state.order.length * 100);
    let emoji, rank, msg;
    if (pct >= 90)      { emoji = '🛡️'; rank = 'Phish-proof!';     msg = 'You told almost every real message from every scam. Share this game with someone who needs it.'; }
    else if (pct >= 70) { emoji = '👀'; rank = 'Sharp instincts';  msg = 'You catch most scams. Review the misses below and you will be hard to fool.'; }
    else if (pct >= 50) { emoji = '🎣'; rank = 'Getting warmer';   msg = 'Right about half the time. Scammers count on that, so read the clues carefully and try again.'; }
    else                { emoji = '🌊'; rank = 'Still learning';   msg = 'Everyone starts here, and this is exactly why the game exists. Play again and watch for the patterns.'; }

    $('resEmoji').textContent = emoji;
    $('resRank').textContent = rank;
    $('resMsg').textContent = msg;
    $('resCorrect').textContent = state.correct + '/' + state.order.length;
    $('resCaught').textContent = state.caught + '/' + state.totalPhish;
    $('resTrusted').textContent = state.trusted + '/' + state.totalReal;
    $('resStreak').textContent = state.bestStreak;

    const isNewBest = pct > best;
    if (isNewBest) { best = pct; try { localStorage.setItem(QUIZ.bestKey, String(best)); } catch (e) {} }
    $('resBest').textContent = isNewBest ? '🏆 New personal best!' : 'Personal best: ' + best + '%';

    // percentage count-up
    const out = $('resPct');
    if (reduce || pct === 0) out.textContent = pct;
    else {
      const t0 = performance.now();
      (function step(now) {
        const k = Math.min((now - t0) / 900, 1);
        out.textContent = Math.round(pct * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    }

    // insight: which kind of mistake did you make?
    const trustedScams = state.totalPhish - state.caught;
    const doubtedReal = state.totalReal - state.trusted;
    const bits = [];
    if (trustedScams > 0) bits.push('You trusted ' + trustedScams + ' scam message' + (trustedScams > 1 ? 's' : '') + '. Those are the costly mistakes, because scammers count on a quick "looks fine".');
    if (doubtedReal > 0) bits.push('You doubted ' + doubtedReal + ' genuine message' + (doubtedReal > 1 ? 's' : '') + '. Caution is fine; the safe way to check is to open the official app or website yourself.');
    if (!bits.length) bits.push('No misses at all: you told every real message from every scam.');
    $('resInsight').textContent = bits.join(' ');

    // review the misses
    const list = $('resReview'); list.replaceChildren();
    state.wrong.forEach(w => {
      const li = document.createElement('li');
      const t = document.createElement('p'); t.className = 'font-semibold text-gold';
      t.textContent = 'Message ' + w.n + ': you said ' + (w.said === 'real' ? 'Real' : 'Phishing') + ', it was ' + (w.m.answer === 'real' ? 'Real' : 'Phishing');
      const q = document.createElement('p'); q.className = 'text-slate-400 italic mt-1';
      q.textContent = '“' + (w.m.body.length > 90 ? w.m.body.slice(0, 90).trim() + '…' : w.m.body).replace(/\n+/g, ' ') + '”';
      const d = document.createElement('p'); d.className = 'text-slate-300 mt-1'; d.textContent = w.m.why;
      li.append(t, q, d); list.appendChild(li);
    });
    $('resReviewWrap').hidden = state.wrong.length === 0;

    show('results');
    if (pct >= 70) sfx.clear();
  }

  /* ---------- wire up buttons ---------- */
  $('playBtn').addEventListener('click', startGame);
  $('playAgain').addEventListener('click', startGame);
  el.btnReal.addEventListener('click', () => answer('real'));
  el.btnPhish.addEventListener('click', () => answer('phish'));
  el.nextBtn.addEventListener('click', next);

  if (best > 0) { const b = $('bestLine'); b.textContent = '🏆 Your best score: ' + best + '%'; b.hidden = false; }
  el.hudTotal.textContent = QUIZ.perRound;
});
