# Padma Aangmu Lama – Portfolio Book

A personal IT portfolio designed as a 3D sage-green hardcover book that
visitors open and flip through. Built with React, Vite, plain CSS and
Framer Motion (`motion`).

## Run it on your computer

You need **Node.js 20.19 or newer** (check with `node -v`).

```bash
npm install      # first time only: downloads React, Vite, Motion, icons and fonts
npm run dev      # starts the site at http://localhost:5173
```

Press `Ctrl + C` in the terminal to stop it.

Other commands:

| Command           | What it does                                              |
| ----------------- | --------------------------------------------------------- |
| `npm run build`   | Makes the final website in the `dist/` folder             |
| `npm run preview` | Shows that final build locally, exactly as visitors see it |
| `npm run lint`    | Checks the code for common mistakes                       |

## How to update your content

All text lives in `src/data/`. You never need to touch the components to
change what the book says.

| File                | What's inside                                   |
| ------------------- | ----------------------------------------------- |
| `personalInfo.js`   | Name, About text, interests, email, social links |
| `education.js`      | Education timeline and coursework               |
| `skills.js`         | Skill groups                                    |
| `projects.js`       | Projects (each gets its own page automatically) |
| `experience.js`     | Jobs and internships                            |
| `certifications.js` | Certificates                                    |

**Anything set to `'TODO'` is hidden on the live site.** While you run
`npm run dev`, missing social links still show as faded dashed icons so you
remember to fill them in.

Common updates:

- **Add a responsibility at Frontbase:** add a line to `responsibilities` in `experience.js`.
- **Add a project:** copy one block in `projects.js`. A new page appears by itself.
  Keep the total number of pages even (see `src/pages/bookLayout.js`).
- **Add your GitHub or demo link to a project:** replace `'TODO'` with the URL.
- **Change the page order:** edit the list in `src/pages/bookLayout.js`.
- **Change colours or fonts:** `src/styles/variables.css`.
- **Change your photo:** replace `src/assets/images/padma-portrait.webp`
  (portrait shape, 4:5, transparent or plain background).

## Project structure

```text
src/
├── assets/images/        your portrait
├── components/
│   ├── Book/             Book, Leaf (one sheet), Page, BookCover, BookSpine
│   ├── Navigation/       BookNavigation (buttons under the book)
│   └── common/           Button, SectionTitle, PhotoFrame
├── data/                 ← all your content
├── hooks/                useBookNavigation (page logic, keyboard), useIsMobile
├── pages/                one component per page + bookLayout.js (page order)
├── styles/               variables, global, book, pages, animations
├── App.jsx
└── main.jsx
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Sign in at vercel.com with GitHub and click **Add New → Project**.
3. Import the repository. Vercel detects Vite automatically
   (build command `npm run build`, output folder `dist`).
4. Click **Deploy**. Every later push to GitHub updates the site automatically.

## Contact form

The form has no server: when someone submits it, their email app opens with
the message ready, addressed to the email in `personalInfo.js`. To receive
messages directly instead, you can connect a free form service such as
Formspree later.

## Accessibility

- Keyboard: `←` `→` turn pages, `Home` closes the book, `End` jumps to the end.
- Hidden pages can't be reached with Tab; page changes are announced to screen readers.
- Respects the "reduce motion" setting: pages change instantly instead of flipping.
