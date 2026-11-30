# LureLock – how to customize it

## Files (keep ALL of them in the same folder, with these exact names)

| File | What it is |
|---|---|
| `index.html` | Home page |
| `spot.html` + `spot.js` | "Spot the Scam" game page and its logic |
| `quiz.html` + `quiz.js` | "Real or Phishing?" game page and its logic |
| `about.html` + `about.js` | About & Contact page: story, the team of 8, feedback form |
| `team/` | Put the team's photos here (see section 2c) |
| `dive.js` | The "Dive deeper" videos on Home: narrators, scripts, video links (section 2e) |
| `videos/` | Optional: your video files and thumbnails |
| `chatbot.js` | The LureBot chat bubble: all its topics, quick replies and keywords (section 2d) |
| `theme.js` | Colors and fonts for the WHOLE site (edit once, every page updates) |
| `lurelock.css` | Styles shared by every page (menu, cards, waves, logo) |
| `lurelock.js` | Shared behavior: the draggable menu and page transitions |

Open `index.html` to start. If a file is missing or misnamed, a red banner appears at the bottom telling you which one.

---

## 1. Edit the Spot the Scam messages  (`spot.js`, the `CASES` list)

A case is a message split into parts:

```js
{
  kind: 'sms', label: '💬 SMS · +63 9•• ••• 1234',
  intro: 'A text arrives while you are waiting for an online order.',
  parts: [
    S('[FastShip PH]', 'Why this part is fine'),              // innocent decoy (tapping it = false alarm)
    ' is on hold due to an ',                                  // plain text (not tappable)
    F('unpaid fee of ₱25', 'Tiny surprise fee', 'Why it is a red flag'),  // red flag
  ]
}
```

- `F(text, title, why)` = a real red flag. `S(text, why)` = a harmless part that looks tappable.
- Use `\n` for a new line. Add a case by copying a `{ ... }` block and adding a comma after the previous one.
- Keep brands fictional and use `.example` domains so nothing points at real companies.
- Every case should have at least one `S(...)` decoy, otherwise players can just tap everything.

## 2. Tune the scoring  (`spot.js`, the `GAME` block at the top)

| Setting | Meaning |
|---|---|
| `pointsPerFlag` | Points for each flag found |
| `falseAlarmPenalty` | Points lost for tapping something harmless |
| `maxCombo` | Streak multiplier cap (consecutive correct taps) |
| `perfectBonus` | Bonus for a case with every flag found and no false alarms |

The result rank (Phish-proof, Sharp eyes, ...) is set in `showResults()`: change the `85`, `60`, `35` percentages there.

## 2b. Edit the Real or Phishing? messages  (`quiz.js`)

At the top of `quiz.js`, `QUIZ` sets the round (`perRound: 10`, `realCount: 5`, `swipeDistance`) and `MESSAGES` is the pool the game draws from.
Each round picks `realCount` genuine messages and the rest phishing, then shuffles them, so keep **at least** that many of each in the pool.

```js
{ kind: 'sms',                      // 'sms' | 'email' | 'chat'
  from: 'RoadPass',
  body: 'RoadPass: Unpaid toll balance of ₱37.50. Pay today: ',
  link: 'roadpass-pay.example/toll', // optional link chip (not clickable)
  attach: 'file.html',               // optional attachment chip
  answer: 'phish',                   // 'real' or 'phish'
  why: 'One or two sentences explaining the verdict.',
  clues: ['Small "fee" bait', 'Unknown link'] }   // little tags under the explanation
```

Good practice: make the real messages genuinely realistic (no link, tells you to use the official app), otherwise players learn "no link = real" instead of the actual clues. Keep brands fictional and use `.example` domains.

## 2c. Team photos, names and emails  (`about.js`, the `TEAM` list)

```js
{ name: 'Carl', email: 'carl@yourmail.com',
  photo: 'team/carl-smile.jpg',          // normal face
  reactionPhoto: 'team/carl-curious.jpg', // face shown when hovered/tapped
  emoji: '🤔' }                           // pops out of the corner on hover
```

1. Put the image files in the `team` folder and write their paths in `photo` / `reactionPhoto`.
2. Photos work best square (about 600×600) with the face centered.
3. No `photo` yet? A cartoon placeholder with a smile → curious reaction is shown. A wrong file name quietly falls back to it too.
4. Only one photo for someone? Leave `reactionPhoto: ''`: the photo tilts and zooms and the emoji still pops.
5. The reaction triggers on mouse hover, on tap (phones), and on keyboard focus.

To change the pop animation, search `facePop` and `emojiPop` in the `<style>` block of `about.html`.
The story on that page (the 4 timeline steps and the intro paragraph) is plain HTML. Edit the text directly.

### Make the contact form really send emails
1. Create a free form at formspree.io and copy its ID (the part after `/f/`).
2. In `about.html`, replace `YOUR_FORM_ID` in the `<form action="https://formspree.io/f/YOUR_FORM_ID">` line.
Until then the form shows "Form not connected yet" instead of sending.

## 2d. The chatbot, LureBot  (`chatbot.js`)

A floating 💬 bubble on every page. It is rule-based: no AI, no API key, no server. Everything it can say is the `topics` list in `chatbot.js`:

```js
{
  id: 'otp',
  quickReply: '🔢 Someone asked for my OTP',   // the tappable button (null = no button)
  keywords: ['otp', 'verification code', 'pin'], // typed questions containing these land here
  answer: '**Never share an OTP...**\nSecond line, [a link](spot.html).',
  next: ['got-scammed', 'passwords']           // follow-up buttons shown after this answer
}
```

**Add a new question in 3 steps**
1. Find a `slot-1` … `slot-6` placeholder near the bottom of the list (or copy any topic).
2. Fill in `quickReply`, `keywords` and `answer`, then change `enabled: false` to `enabled: true`.
3. To show its button on the opening screen, add its id to `startReplies` at the top. To show it after other answers, add its id to their `next` list.

**Good to know**
- Matching: each topic scores 1 point per keyword word found, so `'send money'` (2) beats `'money'` (1). On a tie, the topic listed first wins.
- A `*` at the end of a keyword matches word endings: `'scam*'` also catches scammed, scammer, scams.
- Add Taglish and spelling variants as extra keywords (`'nascam'`, `'paano mag report'`).
- Formatting inside `answer`: `**bold**`, `[text](page.html)` or `[text](https://...)`, `\n` for a new line, `• ` for bullets.
- If nothing matches, the bot shows `BOT.fallback` and links to the contact form with the question pre-filled, so you can see what people are asking and add it as a new topic.
- The conversation is remembered while moving between pages (this tab only). The ↻ button restarts it.
- **Watery dragging**: drag the 💬 bubble, or the chat window's top bar, anywhere. It glides on the same spring physics as the menu, squishes like jelly, docks to the nearest side on drop and remembers its spot. The window sits above/below/beside the bubble so it never covers it (and shrinks on small phones). Keyboard: focus the bubble and press **Shift + arrow keys**.
- Drag settings: the spring numbers (`stiffness`, `damping`, `stretch`, `snapDistance`) are shared with the menu in `CONFIG.dock` (`lurelock.js`), so editing them changes both. Chat-only options are in the `BOT.drag` block at the top of `chatbot.js`.
- The bubble's look is in `lurelock.css` (search `CHATBOT`).
- Before relying on the reporting answer, re-check the agencies' official pages and the 1326 hotline, because contact details change.

**Upgrading later to a real AI (optional)**: the only place that decides what to answer is `findTopic()` + `ask()`. You could call a small serverless function (Netlify/Vercel) that holds your Gemini key, and keep these rule-based topics as the fallback. Never put an API key directly in this file.

## 2e. Home videos, "Dive deeper"  (`dive.js`, the `DIVE` list)

Six chapters (intro, 4 narrators, ending). Each entry:

```js
{ kind: 'guide', zone: 'Shallows', title: 'Scammers follow you everywhere',
  video: 'https://youtu.be/XXXXXXXXXXX',   // or 'videos/narrator2.mp4' or a Vimeo link ('' = "coming soon")
  poster: 'videos/narrator2.jpg',          // optional thumbnail
  who: { name: 'Carl', role: 'Everyday scams', photo: 'team/carl.jpg' },  // photo '' = placeholder
  script: [ 'Paragraph one...', 'Paragraph two...' ] }
```

- Fill the narrators' `name` and `photo` for chapters 2 to 5. Chapters 1 and 5 (`intro` / `outro`) show a LureLock badge; the ending has buttons to the two games.
- **Light on data**: nothing loads until a visitor taps ▶ (files use `preload="none"`, YouTube uses the privacy domain), only one video plays at a time, and it pauses when scrolled away. Keep MP4s small (720p, ideally under ~15 MB) or use YouTube.
- The side depth meter (0 m → `DIVE_CFG.maxDepth`) shows on wide screens only.
- The script is also readable under "Read the script", so the page works for people who can't play audio.
- To change the order, titles or zones, just edit the list. The section's heading is in `index.html` (`id="dive"`).

## 3. Colors and fonts  (`theme.js`)
Change a hex value and every `text-aqua`, `bg-abyss`, `text-coral`... updates on all pages.
Shared CSS (`lurelock.css`) and the game page also use raw hex codes (aqua = `#4de1ff`, coral = `#ff5a5f`, gold = `#ffc857`); search for those to restyle fully.

## 4. The curved logo  (`index.html`)
Edit the words inside the two `<textPath>` tags (`LURE` top, `LOCK` bottom).
Adjust `letter-spacing` on the parent `<text>` if the length changes; nudge `startOffset` by ~1% to re-center.
Text size is `.emblem-text { font-size }` in `lurelock.css`.

## 5. Tune the draggable menu  (`lurelock.js`, the `CONFIG.dock` block)

| Setting | What it does |
|---|---|
| `startPosition` | First-visit position (`'top-center'`, `'bottom-right'`, `'left-middle'`, ...) |
| `stiffness` | Higher = follows your finger faster; lower = floatier |
| `damping` | Higher = settles fast; lower = wobbles longer (more "water") |
| `stretch` / `maxStretch` | The jelly squish while moving (`0` = off) |
| `snapDistance` | Magnet toward screen edges (`0` = off) |
| `rememberPosition` | The menu stays where the visitor left it on every page |

If you change `startPosition` and nothing happens, your browser remembered the old spot:
focus the ⋮⋮ handle and press **Home**, or clear the site's data.

## 6. Add a page to the menu
1. Copy `quiz.html` to a new name (for example `tips.html`) and set `<body data-page="tips">`.
2. In **every** page's menu (`<ul class="dock-list">`), add a link with `href="tips.html"` and `data-target="tips"`.
   (The menu is repeated in each HTML file. That's normal for a plain static site.)

## 7. Publishing
It is a static site: drag the folder into Netlify Drop, or push it to GitHub and enable GitHub Pages / Vercel.
