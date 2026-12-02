# Workana Portfolio

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · GSAP + ScrollTrigger · Framer Motion · Three.js · Lenis

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Edit content

All copy and data live in `src/content/` — components never hard-code facts.

| File | What it controls |
| --- | --- |
| `site.ts` | Name, role, hero text, **availability indicator**, resume file, portrait, **contact links**, nav, hero stats |
| `skills.ts` | Expertise categories |
| `skillIcons.ts` | Icon and brand colour for each skill |
| `showcase.ts` | Project showcase (clips live in `public/work/<slug>.webm/.mp4/.webp`) |
| `experience.ts` | Career timeline |
| `projects.ts` | Selected work (instructions for adding projects are at the top of the file) |
| `education.ts` | Education, certifications, languages |

### Before publishing

1. **Contact links** — fill `site.contact.email`, `github`, `linkedin` in `src/content/site.ts`. Empty values are hidden.
2. **Contact form** — copy `.env.example` to `.env.local` and set either `RESEND_API_KEY` + `CONTACT_TO_EMAIL`, or `CONTACT_WEBHOOK_URL`. Until then the form validates but tells visitors delivery isn't set up.
3. **Availability** — set `site.availability.status` to `available`, `selective` or `unavailable`, and edit its label.
4. **Domain** — set `NEXT_PUBLIC_SITE_URL` for canonical URLs, sitemap and Open Graph.
5. **Project screenshots** — add an `image` to an entry in `projects.ts` to replace its illustrative visual.

## Assets

- `public/images/jonathan.png` — original portrait (served as AVIF/WebP by `next/image`; the photo is never altered, only overlaid).
- `public/images/og.jpg` — social share card built from the portrait.
- `public/resume.pdf` — the original resume, used for download and preview.

## Motion system

- `components/motion/ScrollReveals.tsx` — one orchestrator for `data-reveal` elements and `<SplitText>` headings.
- `components/cursor/Cursor.tsx` — custom cursor. Opt in with `data-cursor="link|button|nav|view|image|hidden"`, `data-cursor-label="…"` and `<Magnetic>`.
- `components/intro/Intro.tsx` — opener (once per session; skipped for reduced motion).
- Every effect respects `prefers-reduced-motion`. The cursor is disabled on touch devices, and canvas/WebGL loops pause when off screen.
