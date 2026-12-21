# SIARE Bangkok 2027

Responsive, multi-page conference website built with React 18, Vite 5, Tailwind CSS 3, React Router, Framer Motion and Lucide React.

## Run locally (Windows / macOS / Linux)

1. Extract this ZIP and open the `grcf-bangkok` folder in VS Code.
2. Install Node.js 20+ (Node.js 22 LTS recommended).
3. Open the terminal in the project folder and run:

```bash
npm install
npm run dev
```

Open the localhost URL printed by Vite.

Production:

```bash
npm run build
npm run preview
```

Deploy the contents of `dist/` to a static host. Hash-based navigation is used so refreshes work without server rewrites. The included `dist/` is a prebuilt release; serve it over HTTP rather than opening index.html directly.

## Folder structure

```
grcf-bangkok/
  public/assets/
    images/               Locally stored Bangkok hero illustration
    logos/                Original PDF logo assets
    previous-programme.txt
  src/
    components/           Header, footer, heroes, cards and enquiry form
    data/conference.js    Editable conference content and lists
    pages/                Home, About, Partners, Tracks, Committee,
                          Programme, Call for Papers, Registration,
                          Paper submission enquiry, Venue, Contact
    App.jsx               App layout and routes
    main.jsx              React entry point
    index.css             Tailwind layers and site theme
  index.html
  package.json
  package-lock.json
  tailwind.config.js
  postcss.config.js
  vite.config.js
  dist/                   Prebuilt website
```

## Content and functionality

- Event name and theme adapted from the supplied *Professional Conference Handbook GRCF Bangkok 2026(1).pdf*.
- User supplied venue: Ambassador Hotel Bangkok, and dates: 4–5 May. Year **2027** assumed as the next upcoming May.
- Academic logos are extracted from handbook pages 1 and 2. Names that are not clearly legible are labelled as academic partner emblems; verify these labels before publishing.
- The October 2026 institutions, speakers, committee and papers are historical references, not guaranteed May 2027 participants. The May agenda is illustrative, not official.
- Old meeting IDs and access credentials are intentionally not republished. No registration fees, deadlines, publication guarantees or confirmed 2027 speakers have been invented.
- Registration, paper and contact forms validate fields, generate email drafts and provide a mailto link/copyable draft. No backend, payment gateway, upload service or automatic sending is configured. This is a frontend website.
- The venue map opens a Google Maps search for the named hotel; hotel address, meeting room and booking conditions require confirmation.
- Hero illustration: generated with ImageGen, locally stored at `public/assets/images/bangkok.webp`. Prompt: photorealistic premium editorial travel photography of Bangkok Chao Phraya River and Wat Arun at golden blue hour, modern skyline, sophisticated deep blue and warm gold, wide landscape with details concentrated right and darker left for text; no text, logos or watermark. It is illustrative, not an actual hotel photograph.

## Before launch

Confirm event year, exact venue details, institutional permissions, 2027 speakers/committee and programme; replace provisional details in `src/data/conference.js`. Confirm contact routes, fees, dates, submission policy and publication options. Integrate a secure backend if you want direct registrations, manuscript uploads, payment processing or email delivery.
