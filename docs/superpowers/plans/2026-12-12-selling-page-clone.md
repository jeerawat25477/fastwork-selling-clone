# Selling Page Clone Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild fastwork.com/selling as a local SvelteKit page with matching layout and CSS-driven animation, Apple-style logo/font.

**Architecture:** One SvelteKit route `/selling` composed of 7 section components. Animation is CSS keyframes + `position: sticky` scenes; the only JS is a scroll-progress helper that writes `--p` (0..1) on a section, plus IntersectionObserver for `is-visible` classes.

**Tech Stack:** SvelteKit 2 + Svelte 5, Vite, TypeScript, Vitest, plain CSS.

**Spec:** `docs/superpowers/specs/2026-12-12-selling-page-clone-design.md`

## Global Constraints
- No Fastwork logo, brand assets or real-person photos; placeholder images + made-up names.
- Font stack: `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", "Noto Sans Thai", sans-serif`.
- Dark section color `#131922` (rgb 19,25,34); top bar `#262626`.
- No animation libraries (GSAP, Framer, Lenis, Lottie).
- Respect `prefers-reduced-motion: reduce` (animations off, content visible).

## Review Focus
- Reduced motion: all content visible and static.
- Narrow viewport (375px): no horizontal scroll, sticky scenes still readable.
- Fast scroll / jump via hash (`#profile-showcase-*`): correct tab shown.
- Scroll progress clamps to 0..1 at page top/bottom.
- Images missing/slow: layout does not collapse (fixed aspect ratios).

---

### Task 1: Scaffold + tokens + scroll helper
**Files:** `package.json`, `src/app.html`, `src/lib/styles/tokens.css`, `src/lib/actions/scroll.ts`, `src/lib/actions/scroll.test.ts`, `src/lib/components/Logo.svelte`, `src/routes/+page.ts` (redirect to /selling), `src/routes/selling/+page.svelte`, `docs/analysis.md`
**Produces:** `progress(rect: {top:number; height:number}, viewportH: number): number` (0..1, clamped); Svelte actions `scrollProgress(node)` (sets `--p`) and `reveal(node)` (adds `is-visible`).
- [ ] Test `progress` : top=0,h=1000,vh=500 → 0; top=-500 → 1; top=-250 → 0.5; top=-9999 → 1; top=400 → 0.
- [ ] Run `npx vitest run` → FAIL; implement; → PASS.
- [ ] `npm run build` passes; commit.

### Task 2: Static layout of all 7 sections
**Files:** `src/lib/sections/{Hero,People,ProfileShowcase,Pain,Commission,Platform,AppBand}.svelte`, `src/lib/data/profiles.ts`, `static/placeholder/*`
- [ ] Copy text/structure from the live page per section (headings, tabs Sound Composer…Web Developer, stats).
- [ ] Check at 1280px and 375px in browser against original; `npm run build`; commit.

### Task 3: Animations
- [ ] Hero: ring of cards appear → cards fly from ring, copy-in, scroll-float, CTA orbit.
- [ ] ProfileShowcase: sticky; active tab from `--p`, hash links select tab, `profile-fade`.
- [ ] Pain notes stick, Commission underline draw + accent sweep, Platform shrink/shield dash, App band jiggle.
- [ ] Reduced-motion check; side-by-side compare with original; commit.
