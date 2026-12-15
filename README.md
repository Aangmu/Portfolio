# Padma Aangmu Lama — Portfolio

My personal portfolio: a pink, magazine-style one-page site with a big script
name, a cut-out portrait, burgundy accents, paper notes, tape and polaroids.

**Stack:** React 19 · Vite · plain CSS · Framer Motion · JavaScript (no TypeScript)
**Code:** everything is in `src/editorial/`. `src/main.jsx` loads the fonts and starts the site.

(An earlier "antique book" version was removed from this project on 15 Dec 2026.)

A pink, magazine-style one-page site: big script name, the cut-out portrait,
burgundy accents, paper notes, tape and polaroids.

## Run it

```bash
npm install    # first time only
npm run dev    # then open http://localhost:5173
npm run build  # makes the live website in dist/
npm run preview
```

## Sections

| No. | Section | Look |
|---|---|---|
| 01 | Hero | pink, script "Padma", portrait in the middle, fact notes |
| 02 | My Creative Journey | ivory, timeline (side-to-side on computers, top-to-bottom on phones) |
| 03 | A Little Bit of Everything I Love | charcoal, five focus cards |
| 04 | Things I Work With | blush, torn notes that open to show the skills |
| 05 | Things I've Built & Explored | ivory, polaroid collage plus "Open the case study" |
| — | Where I've Been Learning | **hidden** while `experience.js` is empty |
| 06 | The Learning Chapters | mauve, record cards |
| 07 | Let's Create Something Meaningful. | pink postcard, "Until the next chapter." |
| — | Footer | charcoal, script name, back to top |

Section numbers count themselves, so they stay in order when Experience is added.

## Where to change content (`src/editorial/data/`)

| File | What's in it |
|---|---|
| `profile.js` | name, tagline, identity tags, facts, email, LinkedIn, GitHub, portrait |
| `journey.js` | the five timeline moments |
| `focus.js` | the five "What I do" cards |
| `skills.js` | skill groups (Testing is empty: *to add*) |
| `projects.js` | the two case studies: screenshots, GitHub and demo links are *to add* |
| `experience.js` | empty on purpose; an example is in the comments |
| `education.js` | B.Sc., +2 and SEE (years for +2 and SEE are *to add*) |

Styles: `src/editorial/styles/variables.css` has the colours, fonts and type sizes.

## Decisions

- **Frontbase is not shown anywhere** (no Experience, no Journey). The Experience
  section and its menu link turn on automatically once something is added to `experience.js`.
- **"QA Intern" is left out** of the identity tags. To add it: one word in `profile.js` → `identity`.
- Nothing is made up. Missing things show as small *to add* labels.
- The reference image in the brief didn't arrive, so the look follows the written direction.

## Checked

- Widths 1920, 1440, 1366, 1280, 1100, 1024, 768, 390, 360: no sideways scrolling, no console errors.
- Keyboard: skip link, phone menu (Esc closes it and focus returns to the button), skill notes and case studies open with Enter.
- Reduced motion: animations switch off.

## Still to do

- Project screenshots, GitHub and demo links
- Testing skills
- Years for +2 and SEE
