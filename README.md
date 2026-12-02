# TSD Christmas Party 2026 – Invitations

Static, mobile-first invitation site (plain HTML/CSS/JS, no build step), deployed on Vercel from this repo.
One shared design, one content file per invitation.

## Structure

| Path | What it is |
| --- | --- |
| `index.html` | Guest invitation page (`/`): `<head>` with link-preview tags, loads the files below |
| `judges/index.html` | Judges invitation page (`/judges/`): same, plus `noindex`; loads `content/judges.js` |
| `shared/styles.css` | All styles (cover, opening, opened scene, program timeline, attire, closing) |
| `shared/script.js` | All behaviour: page markup, envelope opening, confetti, music, lights timeline, attire, `.ics` download |
| `content/guest.js` | **All guest text**: cover, card, program, people, attire, call time, calendar details |
| `content/judges.js` | **All judges text**: a copy of the guest content; differences are marked `JUDGES:` |
| `vercel.json` | `trailingSlash: true`, so `/judges` redirects to `/judges/` |
| `assets/` | Images (WebP), music, favicon, link-preview image (shared by every page) |

A design or behaviour change goes in `shared/` and applies to every invitation. Text, times, people and
calendar details go in the page's content file.

## Editing (in `content/guest.js` or `content/judges.js`)

- **Start time:** `callTime` (e.g. `'6:00 PM'`). It fills every `{callTime}` placeholder: the opened card
  ("6:00 PM Onwards"), the "Program Proper" header and the calendar start time.
- **Invitation text:** `copy` (cover, card, label, buttons). `"\n"` forces a line break.
- **Program:** `program.items`, one entry per card:
  `{ part: 'program', time: '', title: 'Power On!', segment: 'Program Proper: 1st Band Set' }`.
  Optional fields: `people: [{ name, role }]`, `items: [...]`, `sections: [{ label, people }]`,
  `badge: '...'` (highlighted pill) and `note: '...'` (short closing line).
  `part` is `'before'` or `'program'`; the headers are in `program.parts`. A title or segment containing
  "Raffle" gets the ticket icon, and the last card is the finale.
- **Program times:** stored per card, but `program.showProgramTimes: false` hides the Program Proper pills
  (only the Mass/Games times and the header show). `showItemTimes: false` hides all pills.
- **Ka-Voice:** spelling is `KA_VOICE` at the top of the content file; it is bold wherever it appears.
- **Attire:** `program.attire` (title, line, and the four `{ label, color }` shirts; colours are never shown as text).
- **Calendar (.ics):** `calendar` (title, date, start/end, time zone, venue, description, file name).
  The end time (11:00 PM) is an assumption because the invite says "Onwards".
- **Music:** `music` (file, volume, fade-in). The file itself is `assets/christmas.mp3`.
- **Link-preview text and image:** the `<head>` of `index.html` (preview bots don't run JavaScript, so these
  can't come from the content file). `og:url` and `og:image` must be absolute URLs (currently https://tsd-christmas-party-2026.vercel.app/).

### Judges page extras (`content/judges.js`)

- Cover: `copy.cover.script` + `copy.cover.scriptSub` ("You're Invited" / "to be part of our Judges!").
  A long second line shrinks slightly on its own so it stays clear of the seal and the disco ball.
- Ka-Voice card: `badge: 'Your Segment'` and the thank-you `note`.
- `program.programMode`: `'full'` (default). `'judgesOnly'` (only Ka-Voice + Opening, Messages, Finale)
  is a TODO and currently falls back to `'full'`.
- Calendar title: "TSD Christmas Party 2026 (Judges)".

## Colours

The main accent (blue) and the backdrop are CSS variables at the top of `shared/styles.css`
(`--accent`, `--accent-deep`, `--accent-glow`, `--backdrop`, `--backdrop-deep`).

## Assets

The Canva PNGs were exported with white backgrounds. They were cut out to transparent WebP, and the two
envelopes were split into layers for the animation:

- `envelope-pocket.webp` / `envelope-flap.webp`: the closed envelope cut along the top flap. The wax seal
  breaks along the flap edge, so the top half lifts away with the flap.
- `envelope-open-back.webp` / `envelope-open-pocket.webp`: the open envelope without its card. The card is
  HTML so its text stays editable.
- `seal-mask.webp`: the seal outline, used for the shimmer.
