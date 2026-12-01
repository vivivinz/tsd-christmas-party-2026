# TSD Christmas Party 2026 – Invitation

Static, mobile-first invitation site (plain HTML/CSS/JS, no build step).

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page structure + link-preview (Open Graph) tags |
| `styles.css` | Cover, opening animation, opened scene, sound button |
| `script.js` | `CONTENT` object (all invitation copy), opening sequence, confetti, music |
| `program.js` | **Program timeline**: `PROGRAM` array (times/titles/acts), `ACTS`, `PROGRAM_COPY`, rendering |
| `program.css` | Program timeline styles ("Wired for Greatness" lights) |
| `assets/` | Images (WebP), music, favicon, preview image, calendar file |

## Editing

- **Invitation text:** edit the `CONTENT` object at the top of `script.js`.
- **Program:** edit the `PROGRAM` array at the top of `program.js`, one entry per card:
  `{ part: 'program', time: '', title: 'Power On!', segment: 'Program Proper: 1st Band Set' }`.
  `part` is `'before'` (Before the Program) or `'program'` (Program Proper). Add `items: [...]` for
  sub-items, which show as a list when long and as chips when short. An empty `time` hides the pill;
  `SHOW_ITEM_TIMES = false` hides them all. The header texts (e.g. "6:00 PM Onwards") are in `PARTS`.
  A title or segment containing "Raffle" gets the ticket icon, and the last card is the finale.
- **Attire swatches:** the `ATTIRE` object in `program.js` (title, line, and the four `{ label, color }` swatches).
  Cards with a segment listed in `PLAYFUL_SEGMENTS` (Games) get the playful style; `sections` adds labelled
  mini-blocks of people inside a card (e.g. the Ka-Voice judges).
- **Colours:** the main accent (blue) is set by `--accent`, `--accent-deep` and `--accent-glow` at the top of
  `styles.css`. Everything drawn in code follows them; the PNG artwork keeps its own colours.
- **Ka-Voice:** its spelling is the `KA_VOICE` constant in `program.js`; it is shown in bold wherever it appears.
- **Program times:** the estimated times are stored in `PROGRAM`, but `SHOW_PROGRAM_TIMES = false` hides them so only
  the Mass time and "6:00 PM Onwards" show.
- **Link-preview text and image:** the `<head>` of `index.html`. `og:url` and `og:image` must be absolute
  URLs: they currently point to `https://vivivinz.github.io/tsd-christmas-party-2026/`. Change them if you
  publish elsewhere.
- **Calendar event:** `assets/tsd-christmas-party-2026.ics` (Dec 18 2026, 6:00–11:00 PM, Asia/Manila).
  The end time is an assumption because the invite says "6:00 PM Onwards".
- **Music:** replace `assets/christmas.mp3`. Volume and fade-in time are in `CONTENT.music`.

## Deploy

**GitHub Pages:** Settings → Pages → Deploy from a branch → pick the branch and `/ (root)`.
**Netlify:** drag the folder into the Netlify dashboard (no build command, publish directory = root).

## Assets

The Canva PNGs were exported with white backgrounds. They were cut out to transparent WebP, and the two
envelopes were split into layers for the animation:

- `envelope-pocket.webp` / `envelope-flap.webp`: the closed envelope cut along the top flap. The wax seal
  breaks along the flap edge, so the top half lifts away with the flap.
- `envelope-open-back.webp` / `envelope-open-pocket.webp`: the open envelope without its card. The card is
  HTML so its text stays editable.
- `seal-mask.webp`: the seal outline, used for the shimmer.
