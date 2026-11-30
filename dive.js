window.__dive = true; // lets index.html know this file loaded

/* =====================================================================
   LureLock – "Dive deeper" (video story on the Home page)

   ✏️ THE ONLY PART YOU NEED TO EDIT IS THE `DIVE` LIST BELOW.

   One entry = one chapter = one video. For each:
     kind      'intro' | 'guide' | 'outro'   (guides show the narrator's face + name)
     zone      the little label for the depth ("Surface", "Shallows"...)
     title     headline shown next to the video
     video     where the video is. Any ONE of these:
                 'videos/intro.mp4'                         a file in the videos/ folder
                 'https://youtu.be/XXXXXXXXXXX'             a YouTube link
                 'https://vimeo.com/123456789'              a Vimeo link
               Leave '' until you have it: a "coming soon" card is shown.
     poster    optional thumbnail image, e.g. 'videos/intro.jpg'
               (YouTube thumbnails are found automatically)
     who       { name, role, photo }  ← the narrator. photo: 'team/carl.jpg' ('' = placeholder)
     script    the words, one string per paragraph (shown under "Read the script")

   🪶 LIGHT ON DATA: nothing is downloaded until a visitor taps ▶.
      Videos use preload="none", YouTube uses the privacy-friendly domain,
      and only one video can play at a time.
   ===================================================================== */
const DIVE = [
  {
    kind: 'intro', zone: 'Surface', title: 'Before you dive in',
    video: 'https://youtu.be/w9ug24VTN88?si=222uz2fNh72Nytd4', poster: '',
    who: { name: 'LureLock', role: 'Intro', photo: '' },
    script: [
      `Imagine you’re walking down the street, and a stranger walks up to you wearing a fake police uniform. They tell you there’s an emergency, and they need your house keys and your wallet right now to keep you safe. You’d probably stop and ask questions, right?`,
      `Online, scammers do that exact same thing every single day—except they use emails, text messages, and phone calls instead of a fake uniform. It’s called phishing.`,
      `Phishing is basically a high-tech trick. Scammers put on a digital disguise and pretend to be someone you already trust—like your bank, a delivery driver, or even your boss.`,
      `Their goal isn't to break through your computer's security with fancy code. Instead, they want to trick you into unlocking the door and handing over your passwords, your bank details, or your money.`,
      `Here is the secret to how they pull it off: they don't hack computers; they hack feelings. They send scary messages saying your account will be locked, or exciting messages saying you won a free prize.`,
      `They want your heart to race so you panic and click a link before your brain has time to catch up.
And if you fall for it, it’s not just an annoying mistake. A single wrong click can let a stranger empty your savings account, steal your identity, or sneak into your workplace's computers and steal private company files.`,
      `The best way to stop a con artist is to know their tricks before they try them on you. So, let's look at the sneaky ways these fake messages actually show up on your screen.`,
    ]
  },
  {
    kind: 'guide', zone: 'Shallows', title: 'What is phishing, really?',
    video: 'https://youtu.be/3cuvpS3dIeE?si=iwg_pYv7QejEDLnA', poster: '',
    who: { name: 'New Narrator Name', role: 'What is phishing', photo: '' },
    script: [
      `Have you ever received a message out of nowhere—maybe an urgent alert from your bank or a notification about a package delivery—and felt that sudden drop in your stomach? Your heart skips a beat. You wonder, Is this real?`,
      `Welcome. Today, we’re talking about one of the most common threats in the digital world: phishing. At its core, phishing is a digital con game. Attackers pretend to be someone you know and trust—like your bank, a favorite retailer, or even a coworker—with one primary goal: to steal your sensitive information, passwords, or money.`,
      `But here’s the most important thing to understand: hackers don’t just hack computers. They hack people. They rely on human psychology, weaponizing emotions like fear, urgency, or even greed to make you act before you think.`
    ]
  },
  {
    kind: 'guide', zone: 'Mid-water', title: 'Scammers follow you everywhere',
    video: 'https://youtu.be/IDt6-YHyuoI?si=KVYmzIJdbhmDTsOW', poster: '',
    who: { name: 'Narrator 2 Name', role: 'Everyday scams', photo: '' },
    script: [
      `Scammers used to just send weird, badly spelled emails from strange addresses. Not anymore. Today, they follow you everywhere on your phone and computer. Let's look at the different ways they try to catch you off guard.`,
      `First, there's classic Email Phishing. Even though it's the oldest trick in the book, scammers still use it the most. It looks like a fake receipt for something you never bought, a warning saying your password is about to expire, or a tracking update for a package you didn't order.`,
      `Next is Smishing—which is just a fancy word for phishing over text message. Because your phone is always in your hand, scammers text you fake delivery updates, bank warnings, or messages saying you won a prize, hoping you'll tap the link while you're busy or distracted.`,
      `Then, there's Vishing, or voice phishing. This happens over a regular phone call. A real person—or sometimes a robot voice—calls pretending to be from your bank, tech support, or the government. They'll try to scare you into reading out your passwords, card numbers, or the secret security codes texted to your phone.`,
      `Finally, watch out for Quishing and Social Media scams. Scammers are now slapping fake QR codes onto parking meters, restaurant tables, and posters so that when you scan them, they steal your info. They also slide into your DMs on apps like Instagram, WhatsApp, or LinkedIn, pretending to be a friendly recruiter, a helpful customer service agent, or even a friend in trouble, just to get you to click a bad link.`,
      `The bottom line? Anywhere you can get a message, a scammer can try to trick you.`
    ]
  },
  {
    kind: 'guide', zone: 'Deep water', title: 'When the attack is aimed at you',
    video: 'https://youtu.be/fk7tkQsdEQs?si=ReFAm03VSHyqjKxU', poster: '',
    who: { name: 'Narrator 3 Name', role: 'Targeted attacks', photo: '' },
    script: [
      `While mass-market scams cast a wide net, some cyberattacks are more complex, highly personalized, and intensely dangerous.`,
      `We need to talk about targeted attacks.`,
      `Standard phishing is just a very simple tactic. But Spear Phishing is different. Attackers do their studying and do it better.`,
      `They research a specific individual—scraping your social media or company website—to craft a message that sounds shockingly authentic, referencing real projects, coworkers, or personal interests from your information.`,
      `When these attacks aim straight for the top, we call it Whaling or CEO Fraud. These high-stakes scams target executives, board members, or finance teams that often involve urgent, authoritative requests for emergency wire transfers or gift card purchases supposedly coming straight from "the boss."`,
      `And then there's Business Email Compromise, or BEC. In these scenarios, attackers don't just fake an identity—they fully compromise a real coworker's email account, using it to trick other team members internally. Because it comes from a trusted internal source, defenses can easily drop due to how convincing it is. In the world of targeted attacks, familiarity doesn't always mean safety.`
    ]
  },
  {
    kind: 'guide', zone: 'Dive gear', title: 'Spotted something? Do this',
    video: 'https://youtu.be/gOTHJYnhruY?si=A6yWG8VohCIiypiL', poster: '',
    who: { name: 'Narrator 4 Name', role: 'What to do', photo: '' },
    script: [
      `Knowing what to do when you spot a suspicious message is just as important as spotting it in the first place, and following a simple step-by-step plan can keep both you and your organization safe.`,
      `First, stop and verify the message before doing anything else. Never reply directly to a suspicious email or call any phone numbers listed inside it; instead, if you think the request might actually be real, reach out to the sender or company using a trusted, official method, such as a phone number from your official directory or company website.`,
      `Second, report the message right away. Use your email's built-in reporting tool, like a "Report Phish" button, or forward the suspicious message directly to your IT security team so they can block the threat and protect everyone else from falling for it.`,
      `Finally, if you already clicked a bad link or downloaded a suspicious file, the most important rule is not to panic or try to hide the mistake. Since time is critical, immediately disconnect your device from the internet, use a separate clean device to change your passwords, and contact your IT team right away so they can contain the damage—mistakes happen to everyone, and speaking up quickly is the best way to keep everyone safe.`
    ]
  },
  {
    kind: 'outro', zone: 'Back to shore', title: 'Now it’s your move',
    video: 'https://youtu.be/fB2soBJQonQ?si=XCSiTnnIE5jYxoON', poster: '',
    who: { name: 'LureLock', role: 'Ending', photo: '' },
    script: [
      `From everyday texts and fake QR codes to hyper-targeted attacks from "the boss," scammers are constantly evolving their playbook.`,
      `At the end of the day, security software and firewalls can only take us so far—you are our strongest line of defense. Attackers rely on urgency, fear, and routine to make you act before you think.`,
      `Ready to put your instincts to the test? Head over to LureLock, our interactive platform designed to spread awareness through games that train you to spot phishing attempts—before they spot you.`,
      `Stay sharp, stay skeptical, and let's keep each other safe.`
    ]
  }
];

const DIVE_CFG = {
  maxDepth: 1000,          // the depth meter runs from 0 m to this many meters as you scroll
  playHint: 'Tap to play'  // text on the play button
};

/* =====================================================================
   ENGINE (you can ignore everything below)
   ===================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const mount = document.getElementById('diveMount');
  if (!mount) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };

  // turn a link or file name into something we can play
  function parseVideo(v) {
    v = (v || '').trim();
    if (!v) return null;
    let m = v.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{6,})/i);
    if (m) return { type: 'yt', id: m[1], thumb: 'https://i.ytimg.com/vi/' + m[1] + '/mqdefault.jpg' };
    m = v.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
    if (m) return { type: 'vimeo', id: m[1], thumb: '' };
    return { type: 'file', src: v, thumb: '' };
  }

  let active = null;               // the one video that is currently loaded
  function unload(box) {
    if (!box || !box._facade) return;
    box.replaceChildren(...box._facade);
    box.classList.remove('is-playing');
  }
  function play(box, info) {
    if (active && active !== box) unload(active);
    active = box;
    box._facade = Array.from(box.childNodes);
    let node;
    if (info.type === 'file') {
      node = el('video'); node.controls = true; node.playsInline = true; node.autoplay = true; node.preload = 'none';
      node.setAttribute('playsinline', ''); node.src = info.src;
      if (info.poster) node.poster = info.poster;
    } else {
      node = el('iframe');
      node.src = info.type === 'yt'
        ? 'https://www.youtube-nocookie.com/embed/' + info.id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1'
        : 'https://player.vimeo.com/video/' + info.id + '?autoplay=1';
      node.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      node.allowFullscreen = true; node.title = 'LureLock video'; node.loading = 'lazy';
      node.referrerPolicy = 'strict-origin-when-cross-origin';
    }
    node.className = 'dv-media';
    box.replaceChildren(node);
    box.classList.add('is-playing');
  }

  function faceBox(who, kind) {
    const f = el('div', 'dv-face');
    if (kind !== 'guide') { f.classList.add('dv-logo'); f.textContent = '🔒'; f.setAttribute('aria-hidden', 'true'); return f; }
    if (who.photo) {
      const img = el('img'); img.src = who.photo; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'; img.draggable = false;
      img.addEventListener('error', () => { img.remove(); f.insertAdjacentHTML('beforeend', silhouette()); });
      f.appendChild(img);
    } else {
      f.insertAdjacentHTML('beforeend', silhouette());   // placeholder until a photo is added
    }
    return f;
  }
  function silhouette() {
    return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#0d2342"/><circle cx="50" cy="38" r="17" fill="#4de1ff" opacity=".55"/><path d="M16 100c2-24 17-36 34-36s32 12 34 36z" fill="#4de1ff" opacity=".4"/></svg>';
  }

  const zoneEl = el('div', 'dv-zone');                         // label next to the depth meter
  DIVE.forEach((c, i) => {
    const info = parseVideo(c.video);
    if (info && c.poster) info.poster = c.poster;

    const item = el('article', 'dv-item dv-' + c.kind + (i % 2 ? ' dv-flip' : ''));
    item.setAttribute('data-zone', c.zone);
    item.appendChild(el('span', 'dv-node'));

    // ---- video (a light "facade": a picture + button; the real player loads on tap)
    const box = el('div', 'dv-video');
    const thumb = c.poster || (info && info.thumb);
    if (thumb) { const im = el('img', 'dv-thumb'); im.src = thumb; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async'; box.appendChild(im); }
    const btn = el('button', 'dv-play'); btn.type = 'button';
    btn.setAttribute('aria-label', 'Play video: ' + c.title);
    btn.innerHTML = '<span class="dv-play-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>';
    btn.appendChild(el('span', 'dv-play-txt', info ? DIVE_CFG.playHint : 'Video coming soon'));
    if (!info) btn.disabled = true;
    else btn.addEventListener('click', () => play(box, info));
    box.append(el('span', 'dv-chip', String(i + 1).padStart(2, '0') + ' · ' + c.zone), btn);
    item.appendChild(box);

    // ---- words
    const text = el('div', 'dv-text glass');
    const who = el('div', 'dv-who');
    const meta = el('div');
    meta.append(el('p', 'dv-name', c.who.name), el('p', 'dv-role', c.who.role));
    who.append(faceBox(c.who, c.kind), meta);
    text.append(who, el('h3', 'dv-title', c.title));

    const det = el('details', 'dv-script');
    det.appendChild(el('summary', null, 'Read the script'));
    const body = el('div', 'dv-script-body');
    c.script.forEach(p => body.appendChild(el('p', null, p)));
    det.appendChild(body);
    text.appendChild(det);

    if (c.kind === 'outro') {
      const row = el('div', 'dv-cta');
      [['Spot the Scam 🚩', 'spot.html'], ['Real or Phishing?', 'quiz.html']].forEach(([t, h], k) => {
        const a = el('a', k ? 'btn-ghost' : 'btn-main', t); a.href = h; row.appendChild(a);
      });
      text.appendChild(row);
    }
    item.appendChild(text);
    mount.appendChild(item);
  });

  /* ---------- depth meter + reveal (cheap: one rAF-throttled passive listener) ---------- */
  const section = document.getElementById('dive');
  const meter = el('div', 'dv-meter'); meter.setAttribute('aria-hidden', 'true');
  const mNum = el('span', 'dv-m-num', '0 m'), mFill = el('i', 'dv-m-fill');
  const track = el('div', 'dv-m-track'); track.appendChild(mFill);
  meter.append(mNum, track, zoneEl);
  document.body.appendChild(meter);

  section.classList.add('dv-on');
  const items = Array.from(mount.children);
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    items.forEach(n => io.observe(n));
  } else items.forEach(n => n.classList.add('in'));

  // pause a playing video when it scrolls far out of view (saves data + battery)
  if ('IntersectionObserver' in window) {
    const away = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting && active === e.target.querySelector('.dv-video')) {
        const v = active.querySelector('video'); if (v) v.pause(); else unload(active);
      }
    }), { threshold: 0 });
    items.forEach(n => away.observe(n));
  }

  let ticking = false, visible = false;
  function update() {
    ticking = false;
    const r = section.getBoundingClientRect(), vh = window.innerHeight;
    const inView = r.top < vh * 0.6 && r.bottom > vh * 0.4;
    if (inView !== visible) { visible = inView; meter.classList.toggle('show', inView); }
    if (!inView) return;
    const p = Math.min(1, Math.max(0, (vh * 0.5 - r.top) / Math.max(1, r.height)));
    mNum.textContent = Math.round(p * DIVE_CFG.maxDepth / 10) * 10 + ' m';
    mFill.style.transform = 'scaleY(' + p.toFixed(3) + ')';
    section.style.setProperty('--dv-p', p.toFixed(3));
    // zone label = the chapter nearest the middle of the screen
    let best = items[0], dist = 1e9;
    items.forEach(n => { const b = n.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - vh / 2); if (d < dist) { dist = d; best = n; } });
    zoneEl.textContent = best.getAttribute('data-zone');
  }
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  update();
});
