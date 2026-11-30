window.__about = true; // lets about.html know this file loaded

/* =====================================================================
   LureLock – About & Contact

   ✏️ THE ONLY PART YOU NEED TO EDIT IS THE `TEAM` LIST BELOW.

   For each person:
     name           their name
     email          their email (shown as a "mail me" link)
     photo          path to their normal face photo        e.g. 'team/carl-smile.jpg'
     reactionPhoto  path to their reaction photo           e.g. 'team/carl-curious.jpg'
     emoji          the emoji that pops out when the face reacts

   • Leave `photo` as '' and a cartoon placeholder face is shown instead
     (it already has a "smile → curious" reaction so you can see the effect).
   • Give a `photo` but leave `reactionPhoto` as '' and the same photo will
     tilt and zoom with the emoji pop instead of swapping.
   • Put the image files in the `team` folder next to this file.
   • Square photos (for example 600×600) with the face centered look best.
   ===================================================================== */
const TEAM = [
  { name: 'Chivaz',   email: 'justinianisijae@gmail.com', photo: 'team/ChivazFace/Chivaz.png', reactionPhoto: 'team/ChivazFace/ChivazReaction.png', emoji: '🤔' },
  { name: 'Abraham',   email: 'Ajerahmeelf1028@gmail.com', photo: 'team/RahmFace/Rahm.png', reactionPhoto: 'team/RahmFace/RahmReaction.png', emoji: '👀' },
  { name: 'Deniel', email: 'venturadein16@gmail.com', photo: 'team/DenielFace/Deniel.png', reactionPhoto: 'team/DenielFace/DenielReaction.png', emoji: '😮' },
  { name: 'Jaydhen',  email: 'jaydhenleecalaustro@gmail.com', photo: 'team/JaydhenFace/Jaydhen.png', reactionPhoto: 'team/JaydhenFace/JaydhenReaction.png', emoji: '✨' },
  { name: 'Keshawn',  email: 'oalogkeshawn@gmail.com', photo: 'team/KeshawnFace/Keshawn.png', reactionPhoto: 'team/KeshawnFace/KeshawnReaction.png', emoji: '😲' },
  { name: 'Jacob',   email: 'jacobadelacruz363@gmail.com', photo: 'team/JacobFace/Jacob.png', reactionPhoto: 'team/JacobFace/JacobReaction.png', emoji: '🧐' },
  { name: 'John', email: 'pascualjohnharvey11@gmail.com', photo: 'team/JohnFace/John.png', reactionPhoto: 'team/JohnFace/JohnReaction.png', emoji: '😎' },
  { name: 'Angelo', email: 'angelojoshuaaj2008@gmail.com', photo: 'team/AngeloFace/Angelo.png', reactionPhoto: 'team/AngeloFace/AngeloReaction.png', emoji: '🤓' }
];

/* =====================================================================
   PLACEHOLDER FACES (cartoon avatars drawn in code, one look per person).
   You can ignore this part. It is only used until real photos are added.
   ===================================================================== */
const LOOKS = [
  { bg: ['#14406e', '#0a1630'], skin: '#f2cfae', hair: '#2b1b12', shirt: '#4de1ff', style: 'short' },
  { bg: ['#3a1f4f', '#0a1630'], skin: '#d9a679', hair: '#15101a', shirt: '#ff5a5f', style: 'long'  },
  { bg: ['#12504a', '#0a1630'], skin: '#8d5a3c', hair: '#0c0a0a', shirt: '#ffc857', style: 'bun'   },
  { bg: ['#4a2b14', '#0a1630'], skin: '#f6d7bd', hair: '#7a4a21', shirt: '#4de1ff', style: 'long'  },
  { bg: ['#1b3b6b', '#0a1630'], skin: '#c68a5f', hair: '#1c120c', shirt: '#bdf3ff', style: 'short' },
  { bg: ['#4b1f2d', '#0a1630'], skin: '#efc29e', hair: '#a3402a', shirt: '#ffc857', style: 'bun'   },
  { bg: ['#173f3a', '#0a1630'], skin: '#a46d49', hair: '#120d0b', shirt: '#ff5a5f', style: 'short' },
  { bg: ['#2b2a63', '#0a1630'], skin: '#f1c9a5', hair: '#3a2a1e', shirt: '#4de1ff', style: 'long'  }
];

function avatarSVG(look, mood, uid) {
  const ink = '#1a1426';
  const hairBack  = look.style === 'long' ? `<path d="M46 98 Q40 44 100 38 Q160 44 154 98 L158 160 Q100 176 42 160Z" fill="${look.hair}"/>` : '';
  const hairTop   = `<path d="M48 92 Q44 38 100 36 Q156 38 152 92 Q140 64 100 62 Q60 64 48 92Z" fill="${look.hair}"/>`;
  const hairBun   = look.style === 'bun' ? `<circle cx="100" cy="30" r="17" fill="${look.hair}"/>` : '';

  const face = mood === 'base'
    // smiling, eyes happily closed, looking relaxed
    ? `<path d="M68 96 q10 -11 20 0" stroke="${ink}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
       <path d="M112 96 q10 -11 20 0" stroke="${ink}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
       <path d="M76 118 q24 24 48 0" stroke="${ink}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
       <circle cx="66" cy="112" r="8" fill="#ff7a7e" opacity=".35"/><circle cx="134" cy="112" r="8" fill="#ff7a7e" opacity=".35"/>`
    // curious: wide eyes looking right at you, raised brows, small "o" mouth
    : `<path d="M62 76 q14 -12 28 -3" stroke="${look.hair}" stroke-width="5" fill="none" stroke-linecap="round"/>
       <path d="M110 73 q14 -9 28 3" stroke="${look.hair}" stroke-width="5" fill="none" stroke-linecap="round"/>
       <circle cx="77" cy="94" r="13" fill="#fff"/><circle cx="123" cy="94" r="13" fill="#fff"/>
       <circle cx="79" cy="97" r="7" fill="${ink}"/><circle cx="121" cy="97" r="7" fill="${ink}"/>
       <circle cx="82" cy="94" r="2.4" fill="#fff"/><circle cx="124" cy="94" r="2.4" fill="#fff"/>
       <ellipse cx="100" cy="127" rx="7" ry="9" fill="${ink}"/>`;

  const tilt = mood === 'base' ? 0 : -6;   // the head tilts a little when curious
  const gid = 'g' + uid + mood;
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${look.bg[0]}"/><stop offset="1" stop-color="${look.bg[1]}"/></linearGradient></defs>
    <rect width="200" height="200" fill="url(#${gid})"/>
    <g transform="rotate(${tilt} 100 150)">
      <path d="M28 205 Q28 150 100 150 Q172 150 172 205Z" fill="${look.shirt}"/>
      ${hairBack}
      <rect x="86" y="132" width="28" height="26" rx="10" fill="${look.skin}"/>
      <ellipse cx="46" cy="104" rx="8" ry="12" fill="${look.skin}"/><ellipse cx="154" cy="104" rx="8" ry="12" fill="${look.skin}"/>
      <ellipse cx="100" cy="98" rx="52" ry="58" fill="${look.skin}"/>
      ${hairTop}${hairBun}
      ${face}
    </g>
  </svg>`;
}

/* =====================================================================
   ENGINE: builds the cards and handles the hover / tap / keyboard reaction
   ===================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const $ = id => document.getElementById(id);
  const grid = $('teamGrid');
  const yearEl = $('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // one picture layer: either a real <img> or a drawn placeholder
  function layer(kind, person, look, i, mood) {
    const box = document.createElement('div');
    box.className = 'face-layer face-' + kind;
    const showSvg = () => { box.innerHTML = avatarSVG(look, mood, i); };

    const src = mood === 'base' ? person.photo : person.reactionPhoto;
    if (src) {
      const img = document.createElement('img');
      img.src = src; img.alt = ''; img.loading = 'lazy'; img.draggable = false;
      img.className = 'face-layer';
      img.style.cssText = 'position:static;width:100%;height:100%;';
      img.addEventListener('error', showSvg);          // file missing? fall back to the drawn face
      box.appendChild(img);
    } else {
      showSvg();
    }
    return box;
  }

  TEAM.forEach((person, i) => {
    const look = LOOKS[i % LOOKS.length];

    const card = document.createElement('article');
    card.className = 'glass p-3 sm:p-4 text-center';
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', String((i % 4) * 80));

    // --- the face (a button so it works with a keyboard and on touch screens) ---
    const face = document.createElement('button');
    face.type = 'button';
    face.className = 'face';
    face.setAttribute('aria-pressed', 'false');
    face.setAttribute('aria-label', person.name + '. Hover, tap or focus to see their reaction.');
    if (person.photo && !person.reactionPhoto) face.classList.add('same-photo');

    const frame = document.createElement('div');
    frame.className = 'face-frame';
    frame.append(layer('base', person, look, i, 'base'), layer('react', person, look, i, 'react'));

    const emoji = document.createElement('span');
    emoji.className = 'react-emoji'; emoji.setAttribute('aria-hidden', 'true');
    emoji.textContent = person.emoji || '👀';

    face.append(frame, emoji);

    // --- reaction on/off ---
    const set = on => { face.classList.toggle('is-react', on); face.setAttribute('aria-pressed', String(on)); };
    let lastType = 'mouse';
    face.addEventListener('pointerdown', e => { lastType = e.pointerType; });
    face.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') set(true); });    // desktop hover
    face.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') set(false); });
    face.addEventListener('click', e => {                                                         // phone tap / keyboard Enter
      if (lastType !== 'mouse' || e.detail === 0) set(!face.classList.contains('is-react'));
    });
    face.addEventListener('focus', () => { if (face.matches(':focus-visible')) set(true); });     // keyboard Tab
    face.addEventListener('blur', () => set(false));

    // --- name + email ---
    const name = document.createElement('h3');
    name.className = 'font-display font-bold text-lg sm:text-xl mt-4';
    name.textContent = person.name;

    const mail = document.createElement('a');
    mail.className = 'email-link inline-block mt-1 text-xs sm:text-sm';
    mail.href = 'mailto:' + person.email;
    mail.textContent = '✉ ' + person.email;

    card.append(face, name, mail);
    grid.appendChild(card);
  });

  /* ---------- contact form (Formspree) ---------- */
  const form = $('contactForm');
  const status = $('formStatus');

  // The chatbot's "send our team your question" link arrives as about.html?q=...#contact: pre-fill the message
  try {
    const asked = new URLSearchParams(location.search).get('q');
    if (asked) $('message').value = 'Question for the LureBot team: ' + asked.slice(0, 200);
  } catch (e) {}

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (form.action.includes('YOUR_FORM_ID')) {
      status.className = 'text-sm text-center text-gold min-h-[1.25rem]';
      status.textContent = 'Form not connected yet: add your Formspree form ID in about.html.';
      return;
    }
    status.className = 'text-sm text-center text-slate-400 min-h-[1.25rem]';
    status.textContent = 'Sending…';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!res.ok) throw new Error('bad response');
      status.className = 'text-sm text-center text-aqua min-h-[1.25rem]';
      status.textContent = 'Thank you! Your message was sent.';
      form.reset();
    } catch (err) {
      status.className = 'text-sm text-center text-coral min-h-[1.25rem]';
      status.textContent = 'Something went wrong. Please try again later.';
    }
  });
});
