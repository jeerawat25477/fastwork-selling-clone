# Selling page clone (learning exercise)

Reverse-engineered rebuild of the fastwork.com **Selling** page for an internship exercise.
Same kind of stack as the original: **SvelteKit + plain CSS animation** (no GSAP/Framer).
Logo, brand name, people and images are placeholders (Apple-style mark + SF Pro / system font).

```bash
npm install
npm run dev     # http://localhost:5173/selling
npm test        # unit tests (scroll progress helper)
npm run check   # svelte-check
```

- Analysis notes for the presentation: [docs/analysis.md](docs/analysis.md)
- Design & plan: [docs/superpowers/](docs/superpowers/)
- Change the brand name in `src/lib/brand.ts`.

Local learning project only — not affiliated with Fastwork and not meant to be deployed.
