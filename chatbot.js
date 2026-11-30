window.__chatbot = true; // marker so other scripts/pages can tell this file loaded

/* =====================================================================
   LureBot – a rule-based chatbot (no AI, no API key, no server)

   HOW IT WORKS
   • Every question the bot can answer is a TOPIC in the list below.
   • A topic has:   quickReply  → the button label people can tap
                    keywords    → words/phrases that make typed questions land here
                    answer      → what the bot says
                    next        → the follow-up buttons shown after this answer
   • When someone types a question, the bot scores every topic by how many
     of its keywords appear, and answers with the best match. If nothing
     matches, it shows the fallback message and offers a link to contact you.

   ✏️ TO ADD A QUESTION, jump to the "PLACEHOLDER SLOTS" near the bottom of
      the topics list, fill one in, and change  enabled: false  →  enabled: true.
      (See CUSTOMIZE.md for a walk-through.)

   MINI-FORMATTING you can use inside `answer` text:
        **bold**                      → bold text
        [Link text](spot.html)        → a link (pages in this site, or https:// links)
        \n                            → new line     "• " at the start of a line makes a bullet
   ===================================================================== */

const BOT = {
  name: 'LureBot',
  tagline: 'Scam-awareness helper',
  inputPlaceholder: 'Ask about scams…',

  // 💧 Dragging. The spring feel (stiffness, damping, jelly stretch) is shared with the menu:
  //    change those numbers in CONFIG.dock at the top of lurelock.js.
  drag: {
    snapToSide: true,                      // true = the bubble docks to the left/right edge when dropped
    storageKey: 'lurelock-chat-pos-v1',    // remembers where the visitor left it
    gap: 12                                // space (px) between the bubble and the chat window
  },
  note: 'Automated helper, not legal advice. Contact details can change, so confirm them on official sources.',

  greeting: "Hi! I'm **LureBot** 👋 I answer common questions about phishing and scams. Tap a topic below or type your own question.",

  // 🔘 QUICK REPLY BUTTONS SHOWN WHEN THE CHAT FIRST OPENS (topic ids, in order)
  startReplies: ['what-is-phishing', 'spot-scam', 'check-message', 'got-scammed', 'report', 'otp'],

  // Shown when no topic matches. {contact} becomes a link to the contact form with the question pre-filled.
  fallback: "Hmm, I don't have an answer for that yet 😅 Try one of the topics below, or [send our team your question]({contact}) and we'll add it.",

  /* ---------------------------------------------------------------
     TEMPLATE (copy this to make a new topic)
     {
       id: 'my-topic',                         // unique, no spaces
       quickReply: '💬 Button text',           // use null to hide the button (keywords still work)
       keywords: ['phrase one', 'word two', 'prefix*'],   // lowercase; 'scam*' also matches scammed, scammer...
       answer: 'The reply. Use **bold**, [links](spot.html) and \n for new lines.',
       next: ['other-topic-id', 'another-id']  // follow-up buttons (or '*' for ALL topics). Omit = start buttons
     },
     Tip: longer phrases score higher than single words, so 'send money' beats 'money'.
     --------------------------------------------------------------- */
  topics: [

    /* ============ CORE TOPICS ============ */
    {
      id: 'what-is-phishing',
      quickReply: '🎣 What is phishing?',
      keywords: ['phishing', 'what is phishing', 'what is a scam', 'what is scam', 'smishing', 'vishing', 'types of scams', 'ano ang phishing'],
      answer: "**Phishing** is when scammers pretend to be someone you trust (a bank, courier, e-wallet, employer, even a friend) to trick you into giving away passwords, OTPs or money.\nIt arrives by text (smishing), email, chat or a phone call (vishing). The goal is always the same: make you act fast without checking.",
      next: ['spot-scam', 'got-scammed', 'quiz-games']
    },
    {
      id: 'spot-scam',
      quickReply: '🚩 How do I spot a scam?',
      keywords: ['spot', 'how to spot', 'how do i spot', 'red flag*', 'warning sign*', 'signs of a scam', 'identify scam', 'recognize scam', 'tell if', 'how to tell'],
      answer: "Common red flags:\n• **Urgency or threats** (\"blocked in 24 hours\")\n• **Lookalike sender or link** (swapped letters, shortened links)\n• **Generic greeting** like \"Dear Customer\"\n• **Asks for an OTP, PIN or password**\n• **Unexpected attachment or link**\n• **Too good to be true** (surprise prizes, easy-money jobs)\nWant to practice? Try [Spot the Scam](spot.html).",
      next: ['check-message', 'otp', 'links']
    },
    {
      id: 'check-message',
      quickReply: '🤔 Is this message a scam?',
      keywords: ['is this a scam', 'is this scam', 'is it a scam', 'is this legit', 'legit', 'legitimate', 'real or fake', 'suspicious message', 'suspicious text', 'suspicious email', 'suspicious call', 'fake message', 'check message', 'verify message', 'scam ba'],
      answer: "I can't verify a specific message, but run this quick check:\n1. Do you know the sender, and were you expecting this?\n2. Is it rushing or threatening you?\n3. Does it ask for a code, password, ID or payment?\n4. Does the sender address or link look even slightly off?\nIf in doubt: **don't tap, don't reply.** Open the official app or type the website yourself, or call the number on your card. Test your instincts in [Real or Phishing?](quiz.html).",
      next: ['spot-scam', 'links', 'got-scammed']
    },
    {
      id: 'got-scammed',
      quickReply: '🆘 I think I got scammed',
      keywords: ['scammed', 'got scammed', 'been scammed', 'scam*', 'victim', 'lost money', 'sent money', 'i fell for', 'fell for', 'hacked', 'account stolen', 'nascam', 'na scam', 'naloko', 'niloko', 'scam ako'],
      answer: "I'm sorry, that's stressful. Take these steps in order:\n1. **Stop contact** with the scammer and don't send more money.\n2. **Save evidence**: screenshots, receipts, account numbers, links, phone numbers.\n3. **Call your bank or e-wallet** using the official hotline in their app or on your card. Ask them to freeze or block the account and flag the transaction.\n4. **Secure your accounts**: change passwords (email first) and turn on two-factor authentication.\n5. **Report it** to the platform and to the authorities.",
      next: ['report', 'clicked-link', 'passwords']
    },
    {
      id: 'report',
      quickReply: '📢 Where do I report it?',
      keywords: ['report', 'where to report', 'how to report', 'file a complaint', 'complaint', 'pnp', 'nbi', 'police', 'authorities', 'cybercrime', 'anti cybercrime', '1326', 'cicc', 'dict', 'paano mag report', 'saan mag report', 'mag report'],
      answer: "In the Philippines you can report online scams and cybercrime to:\n• The government anti-scam hotline **1326** (the Inter-Agency Response Center; a 2024 news report described it as toll-free and open daily)\n• The **PNP Anti-Cybercrime Group** (PNP-ACG)\n• The **NBI Cybercrime Division**\nAlso report the scam account or number to the platform, and tell your bank or e-wallet right away.\n**Bring:** a valid ID, screenshots (showing usernames, links, numbers and times) and receipts or transaction records.\n⚠️ Details change and scammers impersonate agencies, so find each agency's official page yourself and never trust messages or ads offering to \"recover\" your money.",
      next: ['got-scammed', 'passwords']
    },
    {
      id: 'otp',
      quickReply: '🔢 Someone asked for my OTP',
      keywords: ['otp', 'one time pin', 'one time password', 'verification code', 'code', 'pin', 'mpin', '6 digit'],
      answer: "**Never share an OTP, PIN or password with anyone.** Not a friend, and not someone claiming to be from your bank, an e-wallet, a courier or tech support. Real companies never ask for them.\nAn OTP exists to protect YOUR account, so anyone asking you to read one out is trying to get into it.\nIf you shared one by mistake, change your password and contact your bank or e-wallet right away.",
      next: ['got-scammed', 'passwords', 'spot-scam']
    },
    {
      id: 'links',
      quickReply: '🔗 Is it safe to click this link?',
      keywords: ['link', 'links', 'url', 'website', 'site', 'click', 'shortened', 'bit ly', 'qr', 'qr code', 'domain'],
      answer: "How to treat links safely:\n• **Don't tap** links in unexpected texts, emails or chats.\n• Reach the real site by typing it yourself or using the official app.\n• Be wary of **shortened links** (like bit.ly): they hide the destination.\n• Check the **domain** carefully: look for swapped letters (0 for o, 1 for l) and extra words like \"-secure\".\n• A padlock or \"https\" does not prove a site is honest. Scam sites can have them too.",
      next: ['clicked-link', 'spot-scam']
    },
    {
      id: 'clicked-link',
      quickReply: '😬 I clicked a link',
      keywords: ['clicked', 'i clicked', 'opened the link', 'opened a link', 'downloaded', 'entered my password', 'typed my password', 'gave my details', 'nag click', 'napindot'],
      answer: "Don't panic. Here's what to do:\n1. **Close the page** and don't enter anything else.\n2. If you typed a password, **change it now** (and anywhere you reused it).\n3. If you entered card or e-wallet details, **call your bank or e-wallet** to block and replace them.\n4. If you downloaded a file, run a security scan and delete it.\n5. **Watch your accounts** for unusual activity over the next few weeks.",
      next: ['got-scammed', 'passwords', 'report']
    },
    {
      id: 'passwords',
      quickReply: '🔐 How do I protect my accounts?',
      keywords: ['password', 'passwords', '2fa', 'two factor', 'authenticator', 'secure my account', 'protect my account', 'strong password', 'change password', 'account security'],
      answer: "Habits that make scams far less damaging:\n• Use a **different password for every account**, ideally with a password manager.\n• Turn on **two-factor authentication**. An authenticator app is safer than SMS where available.\n• Protect your **email account** most of all, since it can reset everything else.\n• Be careful logging into banking apps on public Wi-Fi.",
      next: ['otp', 'got-scammed']
    },
    {
      id: 'hacked-friend',
      quickReply: '👥 A friend asked me for money',
      keywords: ['friend asked', 'friend asking', 'my friend', 'relative asked', 'asked for money', 'borrow money', 'new number', 'hacked friend', 'send money', 'gcash', 'e wallet', 'ewallet', 'gift card'],
      answer: "A friend or relative suddenly asking for urgent money over chat is a very common scam. It is often a **hacked account** or a fake \"new number\".\n• **Call or video-call them** on a number you already have before sending anything.\n• Be extra careful if they ask for secrecy, e-wallet transfers or gift cards.\n• If their account was hacked, tell them so they can recover it and warn others.",
      next: ['spot-scam', 'got-scammed']
    },
    {
      id: 'job-scams',
      quickReply: '💼 Fake job offers',
      keywords: ['job', 'jobs', 'job offer', 'work from home', 'recruiter', 'hiring', 'hired', 'training fee', 'part time', 'trabaho'],
      answer: "Warning signs of a fake job offer:\n• **You're hired without applying or interviewing.**\n• **You must pay a fee** (training, uniform, \"processing\"). Real employers don't charge you.\n• **Very high pay for easy work** with no skills needed.\n• They ask for your **ID or bank details up front**.\n• The sender uses a free-mail or lookalike address.\nVerify the company through its official website and contact it yourself.",
      next: ['spot-scam', 'got-scammed']
    },

    /* ============ ABOUT THIS SITE ============ */
    {
      id: 'about-site',
      quickReply: '🛡️ What is LureLock?',
      keywords: ['lurelock', 'about', 'who made', 'who are you', 'who built', 'team', 'creators', 'developers', 'purpose', 'what is this'],
      answer: "**LureLock** is a cybersecurity awareness project that teaches people to spot phishing before it spots them. It has two games, [Spot the Scam](spot.html) and [Real or Phishing?](quiz.html), and you can meet the team on the [About & Contact](about.html) page.",
      next: ['quiz-games', 'contact']
    },
    {
      id: 'quiz-games',
      quickReply: '🎮 How do the games work?',
      keywords: ['game', 'games', 'play', 'quiz', 'practice', 'test myself', 'score'],
      answer: "**Spot the Scam:** read a message and tap every red flag. Tap something harmless and you'll see why it's fine.\n**Real or Phishing?:** swipe or tap to decide whether a message is genuine, then get your safety score.\nTry [Spot the Scam](spot.html) or [Real or Phishing?](quiz.html).",
      next: ['spot-scam', 'about-site']
    },
    {
      id: 'contact',
      quickReply: '✉️ Contact the team',
      keywords: ['contact', 'contact us', 'contact the team', 'contact team', 'how to contact', 'feedback', 'email you', 'email the team', 'reach you', 'get in touch', 'suggest', 'suggestion', 'message the team'],
      answer: "You can reach us through the form on the [About & Contact](about.html#contact) page, or email any of us directly from the team cards there.",
      next: ['about-site']
    },

    /* ============ SMALL TALK (no button; matched by keywords only) ============ */
    {
      id: 'hello',
      quickReply: null,
      keywords: ['hi', 'hello', 'hey', 'hiya', 'good morning', 'good afternoon', 'good evening', 'kumusta', 'musta'],
      answer: "Hello! 👋 What would you like to know about scams?"
    },
    {
      id: 'thanks',
      quickReply: null,
      keywords: ['thanks', 'thank you', 'salamat', 'thx', 'ty'],
      answer: "You're welcome! Stay safe out there 🛡️ Anything else?"
    },
    {
      id: 'menu',
      quickReply: '📚 More topics',
      keywords: ['menu', 'help', 'topics', 'what can you do', 'options', 'what can i ask'],
      answer: "Here's everything I can help with. Tap one:",
      next: '*'     // '*' = show a button for every topic
    },

    /* ============ ✏️ PLACEHOLDER SLOTS: fill one in and set enabled: true ============
       Each slot is a ready-made question → keywords → answer → follow-ups.
       They stay hidden until you switch them on.
       To make a slot's button appear on the opening screen, add its id to startReplies above.
       To make other answers link to it, add its id to their `next` list. */
    {
      id: 'slot-1', enabled: false,
      quickReply: '✏️ PLACEHOLDER question 1',
      keywords: ['placeholder keyword one', 'another keyword', 'prefix*'],
      answer: 'Write the answer for question 1 here.',
      next: ['spot-scam', 'got-scammed']
    },
    {
      id: 'slot-2', enabled: false,
      quickReply: '✏️ PLACEHOLDER question 2',
      keywords: ['placeholder keyword two', 'another keyword'],
      answer: 'Write the answer for question 2 here.',
      next: ['spot-scam', 'got-scammed']
    },
    {
      id: 'slot-3', enabled: false,
      quickReply: '✏️ PLACEHOLDER question 3',
      keywords: ['placeholder keyword three', 'another keyword'],
      answer: 'Write the answer for question 3 here.',
      next: ['spot-scam', 'got-scammed']
    },
    {
      id: 'slot-4', enabled: false,
      quickReply: '✏️ PLACEHOLDER question 4',
      keywords: ['placeholder keyword four', 'another keyword'],
      answer: 'Write the answer for question 4 here.',
      next: ['spot-scam', 'got-scammed']
    },
    {
      id: 'slot-5', enabled: false,
      quickReply: '✏️ PLACEHOLDER question 5',
      keywords: ['placeholder keyword five', 'another keyword'],
      answer: 'Write the answer for question 5 here.',
      next: ['spot-scam', 'got-scammed']
    },
    {
      id: 'slot-6', enabled: false,
      quickReply: '✏️ PLACEHOLDER question 6',
      keywords: ['placeholder keyword six', 'another keyword'],
      answer: 'Write the answer for question 6 here.',
      next: ['spot-scam', 'got-scammed']
    }
  ]
};

/* =====================================================================
   ENGINE (you don't need to edit below this line)
   ===================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STORE = 'lurelock-chat-v1';           // conversation survives moving between pages (this tab only)
  const SEEN = 'lurelock-chat-seen-v1';       // remembers the bubble was already opened once
  const MAX_REPLY_BUTTONS = 5;

  /* ---------- topic lookup + keyword compiling ---------- */
  const isOn = t => t.enabled !== false;
  const byId = {};
  BOT.topics.forEach(t => { byId[t.id] = t; });

  // lowercase, strip punctuation, collapse spaces ("Two-Factor!" → "two factor")
  const norm = s => String(s).toLowerCase().replace(/[^\p{L}\p{N}\s]+/gu, ' ').replace(/\s+/g, ' ').trim();
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  BOT.topics.forEach(t => {
    t._kw = (t.keywords || []).map(k => {
      const wild = /\*\s*$/.test(k);                       // 'scam*' → also scammed, scammer...
      const words = norm(k.replace(/\*+\s*$/, ''));
      if (!words) return null;
      return { re: new RegExp('(?:^| )' + esc(words) + (wild ? '\\S*' : '') + '(?= |$)', 'u'), weight: words.split(' ').length };
    }).filter(Boolean);
  });

  function findTopic(text) {
    const n = norm(text);
    let best = null, bestScore = 0;
    BOT.topics.forEach(t => {
      if (!isOn(t)) return;
      const score = t._kw.reduce((sum, k) => sum + (k.re.test(n) ? k.weight : 0), 0);
      if (score > bestScore) { best = t; bestScore = score; }   // ties go to the topic listed first
    });
    return best;
  }

  /* ---------- tiny safe formatter: **bold**, [text](link), newlines ---------- */
  function safeHref(h) {
    if (/^https?:\/\/[^\s]+$/i.test(h)) return { href: h, external: true };
    if (/^[\w\-./]+\.html(?:\?[\w%=&.+~-]*)?(?:#[\w-]+)?$/.test(h)) return { href: h, external: false };
    return null;                                                  // anything else (javascript:, etc.) is dropped
  }
  function rich(el, text) {
    text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).forEach(part => {
      let m;
      if ((m = part.match(/^\*\*([^*]+)\*\*$/))) {
        const b = document.createElement('strong'); b.textContent = m[1]; el.appendChild(b);
      } else if ((m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/))) {
        const ok = safeHref(m[2]);
        if (ok) {
          const a = document.createElement('a'); a.textContent = m[1]; a.href = ok.href;
          if (ok.external) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
          el.appendChild(a);
        } else el.appendChild(document.createTextNode(m[1]));
      } else if (part) el.appendChild(document.createTextNode(part));
    });
  }

  /* ---------- build the chat window ---------- */
  const fab = document.createElement('button');
  fab.type = 'button'; fab.className = 'lb-fab'; fab.setAttribute('aria-label', 'Open chat with ' + BOT.name);
  fab.setAttribute('aria-expanded', 'false'); fab.setAttribute('aria-controls', 'lbPanel');
  fab.title = 'Chat with ' + BOT.name + ' (drag me anywhere)';
  fab.innerHTML = '<span aria-hidden="true">💬</span>';

  const panel = document.createElement('section');
  panel.id = 'lbPanel'; panel.className = 'lb-panel'; panel.hidden = true;
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', BOT.name + ' chat');
  panel.innerHTML = `
    <header class="lb-head" title="Drag to move">
      <div class="lb-avatar" aria-hidden="true">🎣</div>
      <div class="lb-title"><strong></strong><small></small></div>
      <button type="button" class="lb-icon lb-reset" aria-label="Restart chat" title="Restart chat">↻</button>
      <button type="button" class="lb-icon lb-close" aria-label="Close chat">✕</button>
    </header>
    <div class="lb-log" role="log" aria-live="polite"></div>
    <div class="lb-quick" aria-label="Suggested questions"></div>
    <form class="lb-form" autocomplete="off">
      <input class="lb-input" type="text" maxlength="200" aria-label="Type your question" />
      <button class="lb-send" type="submit" aria-label="Send">➤</button>
    </form>
    <p class="lb-note"></p>`;
  document.body.append(fab, panel);

  const q = sel => panel.querySelector(sel);
  const log = q('.lb-log'), quick = q('.lb-quick'), form = q('.lb-form'), input = q('.lb-input');
  q('.lb-title strong').textContent = BOT.name;
  q('.lb-title small').textContent = BOT.tagline;
  q('.lb-note').textContent = BOT.note;
  input.placeholder = BOT.inputPlaceholder;
  try { if (!localStorage.getItem(SEEN)) fab.classList.add('pulse'); } catch (e) { fab.classList.add('pulse'); }

  /* ---------- saved conversation ---------- */
  let state = { open: false, log: [], replies: null };
  try { const s = JSON.parse(sessionStorage.getItem(STORE)); if (s && Array.isArray(s.log)) state = s; } catch (e) {}
  const save = () => { try { sessionStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {} };

  /* ---------- messages ---------- */
  const toBottom = () => { log.scrollTop = log.scrollHeight; };

  function addMessage(from, text, store = true) {
    const m = document.createElement('div');
    m.className = 'lb-msg ' + (from === 'u' ? 'user' : 'bot');
    if (from === 'u') m.textContent = text; else rich(m, text);
    log.appendChild(m);
    toBottom();
    if (store) { state.log.push([from, text]); if (state.log.length > 60) state.log.shift(); save(); }
  }

  function typing(on) {
    let t = log.querySelector('.lb-typing');
    if (on && !t) {
      t = document.createElement('div'); t.className = 'lb-msg bot lb-typing';
      t.setAttribute('aria-label', BOT.name + ' is typing'); t.innerHTML = '<i></i><i></i><i></i>';
      log.appendChild(t); toBottom();
    } else if (!on && t) t.remove();
  }

  /* ---------- quick-reply buttons ---------- */
  function setReplies(ids) {
    state.replies = ids; save();
    quick.replaceChildren();
    let list = ids === '*'
      ? BOT.topics.filter(t => isOn(t) && t.quickReply && t.id !== 'menu').map(t => t.id)
      : (ids || BOT.startReplies);
    list = list.filter(id => byId[id] && isOn(byId[id]) && byId[id].quickReply);
    const shown = ids === '*' ? list : list.slice(0, MAX_REPLY_BUTTONS);
    if (ids !== '*' && byId.menu && !shown.includes('menu')) shown.push('menu');   // always offer "More topics"
    shown.forEach(id => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'lb-chip'; b.textContent = byId[id].quickReply;
      b.addEventListener('click', () => ask(byId[id].quickReply, byId[id]));
      quick.appendChild(b);
    });
  }

  /* ---------- asking + answering ---------- */
  let busy = false;
  function ask(text, forcedTopic) {
    text = text.trim();
    if (!text || busy) return;
    busy = true;
    addMessage('u', text);
    quick.replaceChildren();
    typing(true);
    const topic = forcedTopic || findTopic(text);
    const delay = reduce ? 0 : 450 + Math.min((topic ? topic.answer.length : 60) * 2, 700);
    setTimeout(() => {
      typing(false);
      if (topic) {
        addMessage('b', topic.answer);
        setReplies(topic.next === '*' ? '*' : (topic.next && topic.next.length ? topic.next : BOT.startReplies));
      } else {
        const enc = encodeURIComponent(text.slice(0, 120)).replace(/[()'!*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
        addMessage('b', BOT.fallback.replace('{contact}', 'about.html?q=' + enc + '#contact'));
        setReplies(BOT.startReplies);
      }
      busy = false;
    }, delay);
  }

  form.addEventListener('submit', e => { e.preventDefault(); const v = input.value; input.value = ''; ask(v); });

  /* =================================================================
     💧 WATER DRAGGING (same spring physics as the menu)

     • The bubble and the chat window are each a "water body": instead of
       jumping to where you point, they are pulled toward it by a spring and
       slowed by damping, so they glide, overshoot a little and settle.
     • The bubble also squishes along the direction it moves (jelly stretch).
     • The chat window always sits next to the bubble. It trails behind a
       little, and swoops to the other side / above / below when needed.
     • Grab the bubble OR the window's top bar to move everything.
     • On drop, the bubble docks to the nearest side edge and a ripple appears.
     ================================================================= */
  const PH = (typeof CONFIG !== 'undefined' && CONFIG.dock) ? CONFIG.dock
    : { stiffness: 170, damping: 17, dragStiffnessBoost: 1.7, stretch: 0.00009, maxStretch: 0.24, edgeMargin: 14 };
  const M = PH.edgeMargin, GAP = BOT.drag.gap;
  const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), Math.max(lo, hi));
  const VW = () => document.documentElement.clientWidth;
  const VH = () => window.innerHeight;

  function waterBody(el, jelly) {
    const b = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, k: PH.stiffness, raf: 0, last: 0, dragging: false };
    function draw() {
      // position uses the individual `translate` property so CSS `scale`/`rotate` (hover, open pop)
      // happen around the element itself instead of scaling the whole offset
      el.style.translate = `${b.x}px ${b.y}px`;
      const st = (reduce || !jelly) ? 0 : Math.min(Math.hypot(b.vx, b.vy) * PH.stretch, PH.maxStretch);
      if (st < 0.003) { el.style.transform = 'none'; return; }
      const a = Math.atan2(b.vy, b.vx);
      el.style.transform = `rotate(${a}rad) scale(${1 + st}, ${1 - st * 0.6}) rotate(${-a}rad)`;
    }
    function tick(now) {
      let left = Math.min((now - b.last) / 1000, 0.12); b.last = now;
      while (left > 1e-4) {                                  // small fixed steps keep the spring stable and in real time
        const dt = Math.min(left, 1 / 60); left -= dt;
        b.vx += (b.k * (b.tx - b.x) - PH.damping * b.vx) * dt;
        b.vy += (b.k * (b.ty - b.y) - PH.damping * b.vy) * dt;
        b.x += b.vx * dt; b.y += b.vy * dt;
      }
      draw();
      const settled = !b.dragging && Math.abs(b.tx - b.x) < 0.1 && Math.abs(b.ty - b.y) < 0.1 && Math.hypot(b.vx, b.vy) < 2;
      if (settled) { b.x = b.tx; b.y = b.ty; b.vx = b.vy = 0; draw(); b.raf = 0; return; }
      b.raf = requestAnimationFrame(tick);
    }
    b.kick = () => {
      if (reduce) { b.x = b.tx; b.y = b.ty; b.vx = b.vy = 0; draw(); return; }
      if (!b.raf) { b.last = performance.now(); b.raf = requestAnimationFrame(tick); }
    };
    b.go   = (x, y) => { b.tx = x; b.ty = y; b.kick(); };                                   // glide there
    b.jump = (x, y) => { b.x = b.tx = x; b.y = b.ty = y; b.vx = b.vy = 0; draw(); };       // appear there
    return b;
  }

  const bubble = waterBody(fab, true);      // the 💬 button (jelly stretch)
  const win = waterBody(panel, false);      // the chat window (no stretch, so text never distorts)
  win.k = PH.stiffness * 0.8;               // slightly softer, so it trails behind the bubble

  // where the bubble lives, as fractions of the free area (0 = left/top edge, 1 = right/bottom edge)
  let anchor = { fx: 1, fy: 1 };
  try {
    const s = JSON.parse(localStorage.getItem(BOT.drag.storageKey));
    if (s && typeof s.fx === 'number' && typeof s.fy === 'number') anchor = { fx: clamp(s.fx, 0, 1), fy: clamp(s.fy, 0, 1) };
  } catch (e) {}
  const saveAnchor = () => { try { localStorage.setItem(BOT.drag.storageKey, JSON.stringify(anchor)); } catch (e) {} };

  const fabSize = () => ({ w: fab.offsetWidth || 56, h: fab.offsetHeight || 56 });
  function anchorPoint() {
    const { w, h } = fabSize();
    return { x: M + anchor.fx * Math.max(0, VW() - w - 2 * M), y: M + anchor.fy * Math.max(0, VH() - h - 2 * M) };
  }

  // Where the chat window should sit for a bubble at (bx, by).
  // It tries above, then below, then BESIDE the bubble; on narrow screens (no room beside)
  // it shrinks to fit above/below. `lockMode` freezes the choice while dragging so the
  // window doesn't flip around under your finger. It never covers the bubble.
  let lock = null;
  function panelTarget(bx, by, lockMode) {
    const { w, h } = fabSize(), vw = VW(), vh = VH();
    if (!lockMode) panel.style.height = '';                         // measure the natural height first
    const pw = panel.offsetWidth; let ph = panel.offsetHeight;
    const cx = bx + w / 2, cy = by + h / 2;
    const room = { above: by - GAP - M, below: vh - (by + h) - GAP - M, left: bx - GAP - M, right: vw - (bx + w) - GAP - M };

    let mode = lockMode;
    if (!mode) {
      const order = cy > vh / 2 ? ['above', 'below'] : ['below', 'above'];   // lower half → prefer above
      mode = order.find(m => room[m] >= ph);
      if (!mode) {
        if (room.right >= pw || room.left >= pw) mode = room.right >= room.left ? 'right' : 'left';
        else mode = room.above >= room.below ? 'above' : 'below';           // narrow screen: shrink to fit
      }
      if ((mode === 'above' || mode === 'below') && room[mode] < ph) {
        ph = Math.max(260, Math.floor(room[mode])); panel.style.height = ph + 'px';
      }
    }

    const alignRight = cx > vw / 2, lower = cy > vh / 2;
    let x, y, origin;
    if (mode === 'above')      { x = alignRight ? bx + w - pw : bx; y = by - GAP - ph;  origin = (alignRight ? 'right' : 'left') + ' bottom'; }
    else if (mode === 'below') { x = alignRight ? bx + w - pw : bx; y = by + h + GAP;   origin = (alignRight ? 'right' : 'left') + ' top'; }
    else if (mode === 'right') { x = bx + w + GAP;  y = lower ? by + h - ph : by;       origin = 'left ' + (lower ? 'bottom' : 'top'); }
    else                       { x = bx - GAP - pw; y = lower ? by + h - ph : by;       origin = 'right ' + (lower ? 'bottom' : 'top'); }
    panel.style.transformOrigin = origin;
    return { x: clamp(x, M, vw - pw - M), y: clamp(y, M, vh - ph - M), mode };
  }
  function layoutPanel(immediate) {
    if (panel.hidden) return;
    const t = panelTarget(bubble.tx, bubble.ty, lock);
    immediate ? win.jump(t.x, t.y) : win.go(t.x, t.y);
  }
  function placeBubble(immediate) {
    const p = anchorPoint();
    immediate ? bubble.jump(p.x, p.y) : bubble.go(p.x, p.y);
    layoutPanel(immediate);
  }
  placeBubble(true);
  fab.classList.add('ready');

  // water ring where the bubble lands
  const ring = document.createElement('div');
  ring.className = 'ripple'; ring.setAttribute('aria-hidden', 'true');
  document.body.appendChild(ring);
  function splash(x, y) {
    if (reduce) return;
    ring.style.left = x + 'px'; ring.style.top = y + 'px';
    ring.classList.remove('go'); void ring.offsetWidth; ring.classList.add('go');
  }

  // ----- pointer dragging (mouse, touch and pen) -----
  let drag = null, suppressClick = false;
  const head = q('.lb-head');

  function begin(e, mode) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (mode === 'panel' && e.target.closest('button')) return;           // the ↻ and ✕ buttons still click normally
    drag = { id: e.pointerId, mode, sx: e.clientX, sy: e.clientY, active: false };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  }
  function move(e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.active) {
      if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 6) return;   // tiny wiggles are still a click
      drag.active = true;
      lock = panel.hidden ? null : panelTarget(bubble.tx, bubble.ty, null).mode;   // freeze which side the window is on
      drag.gx = e.clientX - (drag.mode === 'fab' ? bubble.x : win.x);
      drag.gy = e.clientY - (drag.mode === 'fab' ? bubble.y : win.y);
      drag.ox = win.tx - bubble.tx; drag.oy = win.ty - bubble.ty;             // where the window sits relative to the bubble
      bubble.dragging = true; bubble.k = PH.stiffness * PH.dragStiffnessBoost;
      fab.classList.add('dragging'); panel.classList.add('dragging');
    }
    const { w, h } = fabSize();
    let x = e.clientX - drag.gx, y = e.clientY - drag.gy;
    if (drag.mode === 'panel') { x -= drag.ox; y -= drag.oy; }
    bubble.go(clamp(x, M, VW() - w - M), clamp(y, M, VH() - h - M));
    layoutPanel(false);
  }
  function end(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null;
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', end);
    window.removeEventListener('pointercancel', end);
    if (!d.active) return;

    suppressClick = true; setTimeout(() => { suppressClick = false; }, 0);   // the click that follows a drag is ignored
    bubble.dragging = false; bubble.k = PH.stiffness; lock = null;
    fab.classList.remove('dragging'); panel.classList.remove('dragging');

    const { w, h } = fabSize();
    const rx = VW() - w - 2 * M, ry = VH() - h - 2 * M;
    let fx = rx > 0 ? (bubble.tx - M) / rx : 0.5;
    const fy = ry > 0 ? (bubble.ty - M) / ry : 0.5;
    if (BOT.drag.snapToSide) fx = fx < 0.5 ? 0 : 1;                           // dock to the nearest side edge
    anchor = { fx: clamp(fx, 0, 1), fy: clamp(fy, 0, 1) };
    saveAnchor();

    const p = anchorPoint();
    bubble.go(p.x, p.y);
    layoutPanel(false);                                                       // the window swoops to its new place
    setTimeout(() => splash(p.x + w / 2, p.y + h / 2), 160);
  }
  fab.addEventListener('pointerdown', e => begin(e, 'fab'));
  head.addEventListener('pointerdown', e => begin(e, 'panel'));

  // keyboard: focus the bubble, then Shift + arrow keys move it
  fab.addEventListener('keydown', e => {
    if (!e.shiftKey || !/^Arrow(Left|Right|Up|Down)$/.test(e.key)) return;
    e.preventDefault();
    const { w, h } = fabSize(), step = 48;
    let x = bubble.tx, y = bubble.ty;
    if (e.key === 'ArrowLeft') x -= step; else if (e.key === 'ArrowRight') x += step;
    else if (e.key === 'ArrowUp') y -= step; else y += step;
    x = clamp(x, M, VW() - w - M); y = clamp(y, M, VH() - h - M);
    const rx = VW() - w - 2 * M, ry = VH() - h - 2 * M;
    anchor = { fx: rx > 0 ? clamp((x - M) / rx, 0, 1) : 0.5, fy: ry > 0 ? clamp((y - M) / ry, 0, 1) : 0.5 };
    saveAnchor(); bubble.go(x, y); layoutPanel(false);
  });

  window.addEventListener('resize', () => { if (!drag) placeBubble(true); });

  /* ---------- open / close / restart ---------- */
  function setOpen(open, focus) {
    panel.hidden = !open;
    if (open) layoutPanel(true);          // put the window next to the bubble before it appears
    fab.setAttribute('aria-expanded', String(open));
    fab.setAttribute('aria-label', (open ? 'Close chat with ' : 'Open chat with ') + BOT.name);
    fab.firstElementChild.textContent = open ? '✕' : '💬';
    state.open = open; save();
    if (open) {
      fab.classList.remove('pulse');
      try { localStorage.setItem(SEEN, '1'); } catch (e) {}
      if (!state.log.length) { addMessage('b', BOT.greeting); setReplies(BOT.startReplies); }
      toBottom();
      if (focus) input.focus({ preventScroll: true });
    } else if (focus) fab.focus({ preventScroll: true });
  }
  function restart() {
    state = { open: true, log: [], replies: null }; save();
    log.replaceChildren(); quick.replaceChildren(); busy = false;
    addMessage('b', BOT.greeting); setReplies(BOT.startReplies);
    input.focus({ preventScroll: true });
  }

  fab.addEventListener('click', () => { if (suppressClick) return; setOpen(panel.hidden, true); });   // a drag is not a click
  q('.lb-close').addEventListener('click', () => setOpen(false, true));
  q('.lb-reset').addEventListener('click', restart);
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); setOpen(false, true); } });

  /* ---------- restore the conversation when you arrive from another page ---------- */
  if (state.log.length) {
    state.log.forEach(([from, text]) => addMessage(from, text, false));
    setReplies(state.replies || BOT.startReplies);
    if (state.open) { panel.hidden = false; layoutPanel(true); fab.setAttribute('aria-expanded', 'true'); fab.firstElementChild.textContent = '✕'; fab.classList.remove('pulse'); toBottom(); }
  }
});
