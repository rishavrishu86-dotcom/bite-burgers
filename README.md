# BITE 🍔 — Animated Burger Brand Site

**Live: [bite-burgers.vercel.app](https://bite-burgers.vercel.app)**

A high-animation restaurant landing site built with **Vue 3 + Vite + GSAP + Lenis**, created as a front-end animation study. Design inspired by the CRAV concept site by Anyflow Agency — rebuilt from scratch in Vue as a practice/portfolio project.

## Highlights

- **Custom cursor trail** — ingredient chips follow the mouse with staggered lag, threaded by an elastic line
- **Scroll storytelling** — GSAP ScrollTrigger + Lenis smooth scroll throughout
- **Plane on a route** — SVG motion-path flight that tracks the viewport with a smoothed scroll→path lookup; city cards reveal as the plane "delivers" to them
- **Sticker peel** — scroll-scrubbed fold-back effect with a mirrored backside flap
- **Googly eyes** that follow the cursor, jelly wave section dividers that stretch with scroll velocity
- **Word-pop headings** with per-word scale/stagger reveals
- **Cart + demo checkout** — client-side cart with a Stripe-style payment modal (demo mode, no real gateway)

## Run it

```bash
npm install
npm run dev   # http://localhost:5199
```

## Stack

Vue 3 (Composition API) · Vite · vue-router · GSAP (ScrollTrigger, MotionPath) · Lenis

## Pages

`/` home · `/menu` burgers + cart + checkout · `/spices` ingredients · `/contact`

---

Built by [Shashank Jamwal](https://github.com/Shashank181999). Demo content — not a real restaurant.
