# Selling page clone — design (short)

## Intent
Internship exercise (Day 3): reverse-engineer https://fastwork.com/selling and rebuild it as close as
possible in UI and animation, using the same kind of stack. Result is shown in a presentation
(task 3.3) together with how AI was used, so the analysis notes matter as much as the code.

## Goals
- Same stack as the original: **SvelteKit + hand-written CSS** (keyframes, `position: sticky`
  scroll scenes, CSS `animation-timeline`), small JS (IntersectionObserver / scroll progress).
- All 7 sections laid out: Hero, People, Profile showcase, Pain, Commission, Platform, App band.
- Hero and Profile showcase animated in the most detail.
- `docs/analysis.md` records what was found (stack, sections, animations, tokens).

## Non-goals / anti-goals
- No Fastwork logo, brand assets, or photos of real people. Logo = own simple Apple-style mark;
  font = Apple system stack (`-apple-system, "SF Pro Display", ...`).
- Placeholder images and made-up names.
- Local only; not deployed publicly.
- Other pages, auth, real app-download, i18n switch logic.

## Approaches
1. **SvelteKit + CSS (chosen)** — matches the original's libs, which the exercise asks for.
2. Next.js + Tailwind + Framer Motion — familiar, but not "the same lib"; dropped.
3. Plain HTML/CSS — simplest, but loses the component/route structure of the original.

## Findings from the original (2026-12-12)
- Built with SvelteKit (`/_app/immutable/`, `svelte-xxxx` classes). No GSAP/Lenis/Lottie/canvas.
- ~60 CSS keyframes (e.g. `ring-appear`, `card-from-ring`, `copy-in`, `scroll-float`,
  `profile-fade`, `pain-note-stick`, `commission-underline-draw`, `commission-accent-sweep`).
- Sticky scenes: hero, profile showcase, pain, commission.
- Colors: white light sections; dark sections `rgb(19,25,34)`; top bar `rgb(38,38,38)`.
- Section heights (desktop): hero track 1536, future 3583, profile 3162, pain 2383,
  commission 1055, platform 1848, app band 766.

## Left to the builder
Exact timings/easing per section, image sourcing for placeholders, responsive breakpoints.
