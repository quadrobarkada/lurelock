window.__spot = true; // lets spot.html know this file loaded

/* =====================================================================
   LureLock – Spot the Scam (game logic)

   ✏️ TWO PLACES YOU'LL WANT TO EDIT:
     1. GAME  – the scoring numbers
     2. CASES – the messages (add, remove or rewrite them)
   Everything below those is the engine; you don't need to touch it.
   ===================================================================== */

const GAME = {
  pointsPerFlag: 100,     // points for each red flag you find (before the streak multiplier)
  falseAlarmPenalty: 50,  // points lost for tapping something that is actually fine
  maxCombo: 3,            // streak multiplier cap (x3 = three correct taps in a row)
  perfectBonus: 150,      // bonus for finding every flag in a case with zero false alarms
  bestKey: 'lurelock-spot-best-v1',
  soundKey: 'lurelock-sound-v1'
};

/* ---------------------------------------------------------------------
   HOW TO WRITE A CASE
   A case is a message split into "parts". Each part is either:
     • plain text            →  'Hello there '           (not tappable)
     • a red flag            →  F('text', 'Title', 'Why it is a red flag')
     • an innocent decoy     →  S('text', 'Why this part is actually fine')
   Use \n for a new line. Keep brand names fictional (we use .example domains).
   --------------------------------------------------------------------- */
const F = (t, title, why) => ({ t, flag: true, title, why });
const S = (t, why) => ({ t, flag: false, why });

const CASES = [
  {
    kind: 'email', label: '📧 Email',
    intro: 'An email lands in your inbox, supposedly from your bank.',
    parts: [
      'From: PhilTrust Support <',
      F('help@phi1trust-bank-secure.example', 'Lookalike sender domain',
        'The "1" is standing in for an "l", and extras like "-secure" are tacked on. Scammers register domains that look right at a glance. Read the sender address letter by letter.'),
      '>\nSubject: ',
      F('URGENT!! Account will be BLOCKED in 24 hours', 'Urgent, threatening language',
        'Panic makes you act before you think. Real banks do not threaten to block your account within hours over an email.'),
      '\nReference: ',
      S('#PT-88213', 'A reference number is normal in a real email. It is not suspicious on its own.'),
      '\n\n',
      F('Dear Valued Customer,', 'Generic greeting',
        'A bank that holds your account knows your name. "Dear Customer" usually means the same message was blasted to thousands of people.'),
      '\n\nWe detected unusual activity on your account. ',
      F('Verify your password and OTP immediately', 'Asks for passwords or OTPs',
        'No real bank asks for your password, PIN or OTP by email, link or reply. Ever.'),
      ' to avoid suspension.\n\n📎 ',
      F('Verify_Account_Now.html', 'Suspicious attachment',
        'Unexpected .html, .zip or .exe attachments can open fake login pages or install malware. Banks do not send login forms as attachments.'),
      '\n\n— ',
      S('PhilTrust Security Team', 'Signatures and logos are easy to copy, so they prove nothing either way. Judge the sender address and what the message asks you to do.')
    ]
  },
  {
    kind: 'sms', label: '💬 SMS · +63 9•• ••• 1234',
    intro: 'A text arrives while you are waiting for an online order.',
    parts: [
      S('[FastShip PH]', 'A name in brackets is easy to fake and proves nothing. Look at what the text asks you to do instead.'),
      ' ',
      S('Your parcel', 'Mentioning a parcel is not a red flag by itself. Scammers just use it as the hook.'),
      ' is on hold due to an ',
      F('unpaid fee of ₱25', 'Tiny surprise fee',
        'Couriers rarely text out of the blue to collect a small fee. The amount is kept low on purpose so you will not think twice.'),
      '. Pay now: ',
      F('bit.ly/pck-fee-ph', 'Shortened or unknown link',
        'Short links hide where they really lead. Open the courier’s official app or website yourself instead of tapping.'),
      ' ',
      F('Expires in 2 hrs!', 'Pressure to act fast',
        'A tight deadline is built to stop you from checking. Real deliveries are not cancelled in two hours.')
    ]
  },
  {
    kind: 'chat', label: '💬 Messenger · Jen Reyes',
    intro: 'A friend messages you out of the blue.',
    parts: [
      S('Hi! It’s me, Jen 😅', 'A friendly hello is not a red flag. Hacked accounts and real friends open the same way, so judge the request instead.'),
      '\n\n',
      F('I’m stuck abroad and my wallet got stolen.', 'Emergency sob story',
        'A sudden emergency pulls on your emotions. Call or video-call your friend on a number you already have before sending anything.'),
      ' Can you ',
      F('send ₱5,000 to this GCash number', 'Urgent money request',
        'Asking for money through chat to a number you do not know is the classic hacked-friend scam.'),
      ' today? ',
      S('I’ll pay you back Monday.', 'A promise to repay is not suspicious by itself. The red flags are the urgent money request and the secrecy.'),
      '\n\n',
      F('Please don’t tell anyone', 'Secrecy',
        'Scammers isolate you so nobody can say "wait, that sounds like a scam." Real emergencies can be talked about.'),
      ', I’m embarrassed 🙏'
    ]
  },
  {
    kind: 'email', label: '📧 Email',
    intro: 'A job offer arrives, though you never applied anywhere.',
    parts: [
      'From: ',
      F('hr.recruit.global@gmail-jobs.example', 'Lookalike or free-mail sender',
        'Real companies write from their own domain. Mixing "gmail" into a made-up domain is a trick to look trustworthy.'),
      '\nSubject: ',
      F('You are hired! No interview needed', 'Hired without applying',
        'Legitimate employers do not hire you without an application or an interview.'),
      '\n\nHello! You have been selected as an ',
      S('Online Data Encoder', 'A job title alone is not a red flag. Scammers just copy real-sounding roles.'),
      ' (',
      S('work from home', 'Remote work is perfectly normal and legitimate. Look at what you are asked to pay or send.'),
      '), ',
      F('₱1,500 per day, no experience needed', 'Too good to be true',
        'High pay for easy work with no skills is bait. Real jobs describe duties and pay that match the work.'),
      '.\n\nTo start today, ',
      F('pay a ₱500 training fee via GCash', 'Pay to get a job',
        'Legitimate employers never charge you to work for them. A fee is a scam sign.'),
      ' and ',
      F('send a photo of your ID', 'Sensitive documents up front',
        'Hand over ID only after you have verified the employer and signed a real contract. Scammers use IDs for identity theft or loans.'),
      '.'
    ]
  },
  {
    kind: 'sms', label: '💬 SMS · +63 9•• ••• 8870',
    intro: 'A stranger texts you.',
    parts: [
      S('Hi, sorry to bother you!', 'Politeness is not suspicious. Scammers are often very friendly.'),
      ' ',
      F('I sent my verification code to your number by mistake.', 'Believable pretext',
        'It sounds like an honest slip. In reality the scammer triggered a login on THEIR target account and wants the code that reaches you, or is fishing for yours.'),
      ' Can you ',
      F('read the 6-digit code back to me', 'Asking for an OTP',
        'An OTP exists to protect an account. Never share one, even with someone who seems friendly.'),
      '? ',
      S('Thank you so much!', 'Gratitude is just good manners. It is not what makes this message risky.'),
      ' ',
      F('It’s urgent, my account will lock', 'Pressure to act fast',
        'Urgency again: the scammer wants you to hand over the code before you wonder why you got it.')
    ]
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
    hudCase: $('hudCase'), hudTotal: $('hudTotal'), hudFound: $('hudFound'), hudFlags: $('hudFlags'),
    hudCombo: $('hudCombo'), hudScore: $('hudScore'), hudBar: $('hudBar'),
    scenario: $('scenario'), frame: $('frame'), frameHead: $('frameHead'), msg: $('msg'),
    explain: $('explain'), caseEnd: $('caseEnd'), caseEndTitle: $('caseEndTitle'), caseEndText: $('caseEndText'),
    nextBtn: $('nextBtn'), doneBtn: $('doneBtn'), soundBtn: $('soundBtn'), fx: $('fx')
  };

  const state = {};
  let sound = true;
  let best = 0;
  try { sound = localStorage.getItem(GAME.soundKey) !== 'off'; } catch (e) {}
  try { best = Number(localStorage.getItem(GAME.bestKey)) || 0; } catch (e) {}

  const shuffle = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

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

  /* ---------- sound (tiny synthesized beeps, no audio files needed) ---------- */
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
    clear: () => { [523, 659, 784, 1047].forEach((f, i) => beep(f, .2, 'triangle', i * .09, .07)); },
    miss:  () => { beep(330, .18, 'triangle', 0); beep(262, .26, 'triangle', .12); }
  };
  function paintSoundBtn() {
    el.soundBtn.textContent = sound ? '🔊' : '🔇';
    el.soundBtn.setAttribute('aria-pressed', String(sound));
    el.soundBtn.setAttribute('aria-label', sound ? 'Sound on' : 'Sound off');
  }
  el.soundBtn.addEventListener('click', () => {
    sound = !sound; paintSoundBtn();
    try { localStorage.setItem(GAME.soundKey, sound ? 'on' : 'off'); } catch (e) {}
    if (sound) sfx.good();
  });
  paintSoundBtn();

  /* ---------- visual effects ---------- */
  function fxAt(node, kind, label) {
    if (reduce) return;
    const r = node.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const color = kind === 'good' ? '#4de1ff' : '#ff5a5f';

    const ring = document.createElement('div');
    ring.className = 'ring'; ring.style.cssText = `left:${x}px;top:${y}px;--c:${color}`;
    el.fx.appendChild(ring);

    if (kind === 'good') {
      for (let i = 0; i < 12; i++) {
        const b = document.createElement('div');
        const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 70;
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
    setTimeout(() => ring.remove(), 900);
  }

  function pulseFrame(kind) {
    if (reduce) return;
    const cls = kind === 'good' ? 'frame-good' : 'frame-bad';
    el.frame.classList.remove('frame-good', 'frame-bad', 'shake');
    void el.frame.offsetWidth;
    el.frame.classList.add(cls);
    if (kind === 'bad') { el.frame.classList.add('shake'); if (navigator.vibrate) navigator.vibrate(90); }
  }

  /* ---------- explanation panel ---------- */
  function explain(kind, heading, text) {
    el.explain.className = 'explain mt-4 p-4 rounded-2xl border ex-pop ' + (kind === 'good' ? 'ex-good' : kind === 'bad' ? 'ex-bad' : 'border-aqua/20 bg-deep/70');
    el.explain.replaceChildren();
    const h = document.createElement('p');
    h.className = 'font-display font-bold ' + (kind === 'good' ? 'text-aqua' : kind === 'bad' ? 'text-coral' : 'text-foam');
    h.textContent = heading;
    const p = document.createElement('p');
    p.className = 'mt-1 text-sm text-slate-300 leading-relaxed';
    p.textContent = text;
    el.explain.append(h, p);
  }
  const explainDefault = () => explain('info', '👆 Tap anything that looks suspicious',
    'Tap a phrase you think is a red flag. If it is actually fine, you will see why.');

  /* ---------- game flow ---------- */
  function startGame() {
    Object.assign(state, {
      order: shuffle(CASES), i: 0, score: 0, combo: 1, bestCombo: 1,
      found: 0, flags: 0, falseAlarms: 0, missed: [],
      caseFound: 0, caseFlags: 0, caseFalse: 0, locked: false
    });
    state.flags = CASES.reduce((n, c) => n + c.parts.filter(p => p.flag).length, 0);
    show('play');
    renderCase();
  }

  function renderCase() {
    const c = state.order[state.i];
    state.caseFound = 0; state.caseFalse = 0; state.locked = false;
    state.caseFlags = c.parts.filter(p => p.flag).length;

    el.scenario.textContent = c.intro;
    el.frameHead.textContent = c.label;
    el.msg.classList.remove('locked');
    el.msg.replaceChildren();
    c.parts.forEach(p => {
      if (typeof p === 'string') { el.msg.appendChild(document.createTextNode(p)); return; }
      const sp = document.createElement('span');
      sp.className = 'seg'; sp.textContent = p.t; sp.dataset.state = 'idle';
      sp.setAttribute('role', 'button'); sp.tabIndex = 0;
      sp._part = p;
      sp.addEventListener('click', () => tap(sp));
      sp.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(sp); } });
      el.msg.appendChild(sp);
    });

    el.caseEnd.hidden = true;
    el.doneBtn.hidden = false;
    el.frame.classList.remove('frame-good', 'frame-bad', 'shake');
    explainDefault();
    hud();
  }

  function hud() {
    el.hudCase.textContent = state.i + 1;
    el.hudTotal.textContent = state.order.length;
    el.hudFound.textContent = state.caseFound;
    el.hudFlags.textContent = state.caseFlags;
    el.hudScore.textContent = state.score;
    el.hudBar.style.width = (state.i / state.order.length * 100) + '%';
    el.hudCombo.hidden = state.combo < 2;
    el.hudCombo.textContent = 'x' + state.combo + ' streak';
  }

  function tap(node) {
    if (state.locked || node.dataset.state !== 'idle') return;
    const p = node._part;

    if (p.flag) {
      const pts = GAME.pointsPerFlag * state.combo;
      state.score += pts; state.found++; state.caseFound++;
      state.bestCombo = Math.max(state.bestCombo, state.combo);
      state.combo = Math.min(state.combo + 1, GAME.maxCombo);
      node.dataset.state = 'found';
      fxAt(node, 'good', '+' + pts);
      pulseFrame('good'); sfx.good();
      explain('good', '🚩 Red flag: ' + p.title, p.why);
      hud();
      if (state.caseFound === state.caseFlags) { state.locked = true; setTimeout(() => finishCase(), 650); }
    } else {
      state.score = Math.max(0, state.score - GAME.falseAlarmPenalty);
      state.falseAlarms++; state.caseFalse++; state.combo = 1;
      node.dataset.state = 'wrong';
      fxAt(node, 'bad', '−' + GAME.falseAlarmPenalty);
      pulseFrame('bad'); sfx.bad();
      explain('bad', '✗ Not a red flag', p.why);
      hud();
    }
  }

  function finishCase() {
    state.locked = true;
    el.msg.classList.add('locked');
    el.doneBtn.hidden = true;

    // reveal anything the player missed
    const missedNow = [];
    el.msg.querySelectorAll('.seg').forEach(n => {
      if (n._part.flag && n.dataset.state === 'idle') { n.dataset.state = 'missed'; missedNow.push(n._part); }
    });
    state.missed.push(...missedNow);

    let title, text;
    if (missedNow.length === 0) {
      const perfect = state.caseFalse === 0;
      if (perfect) { state.score += GAME.perfectBonus; sfx.clear(); }
      else sfx.good();
      title = perfect ? '🌟 Perfect case! +' + GAME.perfectBonus : '✅ Case cleared';
      text = perfect ? 'Every red flag found with no false alarms.' : 'You found every red flag. Watch out for false alarms.';
      el.caseEnd.className = 'mt-4 p-5 rounded-2xl border border-aqua/40 bg-aqua/5 screen-in';
      pulseFrame('good');
    } else {
      sfx.miss();
      title = '👀 ' + missedNow.length + ' red flag' + (missedNow.length > 1 ? 's' : '') + ' missed';
      text = 'They are highlighted in gold. Tap them to re-read why they matter.';
      el.caseEnd.className = 'mt-4 p-5 rounded-2xl border border-gold/50 bg-gold/5 screen-in';
      explain('info', '👀 Here is what you missed', 'Tap the gold phrases to see why each one is a warning sign.');
      // allow reading the explanation of missed flags
      el.msg.querySelectorAll('.seg[data-state="missed"]').forEach(n => {
        n.addEventListener('click', () => explain('info', '🚩 ' + n._part.title, n._part.why));
      });
    }
    el.caseEndTitle.textContent = title;
    el.caseEndText.textContent = text;
    el.nextBtn.textContent = state.i === state.order.length - 1 ? 'See results →' : 'Next case →';
    el.caseEnd.hidden = false;
    hud();
    el.nextBtn.focus({ preventScroll: false });
  }

  function nextCase() {
    state.i++;
    if (state.i >= state.order.length) { el.hudBar.style.width = '100%'; showResults(); }
    else { renderCase(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  }

  /* ---------- results ---------- */
  function showResults() {
    const pct = Math.max(0, Math.round(((state.found - state.falseAlarms * 0.5) / state.flags) * 100));
    let emoji, rank, msg;
    if (pct >= 85)      { emoji = '🛡️'; rank = 'Phish-proof!';   msg = 'You catch almost everything and barely raise false alarms. Share this with someone who needs it.'; }
    else if (pct >= 60) { emoji = '👀'; rank = 'Sharp eyes';     msg = 'You spot most red flags. Review the ones you missed below and you will be hard to fool.'; }
    else if (pct >= 35) { emoji = '🎣'; rank = 'Getting warmer'; msg = 'You caught some, but scammers can still slip past. Try again and read the explanations closely.'; }
    else                { emoji = '🌊'; rank = 'Still learning'; msg = 'Everyone starts here, and that is exactly why this game exists. Play again and watch for the patterns.'; }

    $('resEmoji').textContent = emoji;
    $('resRank').textContent = rank;
    $('resMsg').textContent = msg;
    $('resFound').textContent = state.found + '/' + state.flags;
    $('resFalse').textContent = state.falseAlarms;
    $('resCombo').textContent = 'x' + state.bestCombo;

    const isNewBest = state.score > best;
    if (isNewBest) { best = state.score; try { localStorage.setItem(GAME.bestKey, String(best)); } catch (e) {} }
    $('resBest').textContent = isNewBest ? '🏆 New personal best!' : 'Personal best: ' + best;

    // count the score up
    const out = $('resScore'); const target = state.score;
    if (reduce || target === 0) out.textContent = target;
    else {
      const t0 = performance.now();
      (function step(now) {
        const k = Math.min((now - t0) / 900, 1);
        out.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    }

    // list a few missed flags (unique by title) so the player learns from them
    const seen = new Set(), list = $('resMissed');
    list.replaceChildren();
    state.missed.forEach(p => {
      if (seen.has(p.title) || seen.size >= 5) return;
      seen.add(p.title);
      const li = document.createElement('li');
      const b = document.createElement('p'); b.className = 'font-semibold text-gold'; b.textContent = p.title;
      const d = document.createElement('p'); d.className = 'text-slate-300'; d.textContent = p.why;
      li.append(b, d); list.appendChild(li);
    });
    $('resMissedWrap').hidden = seen.size === 0;

    show('results');
    if (pct >= 60) sfx.clear();
  }

  /* ---------- wire up buttons ---------- */
  $('playBtn').addEventListener('click', startGame);
  $('playAgain').addEventListener('click', startGame);
  el.doneBtn.addEventListener('click', () => { if (!state.locked) finishCase(); });
  el.nextBtn.addEventListener('click', nextCase);

  if (best > 0) { const b = $('bestLine'); b.textContent = '🏆 Your best score: ' + best; b.hidden = false; }
  el.hudTotal.textContent = CASES.length;
});
