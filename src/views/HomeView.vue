<script setup>
import { ref } from 'vue'
import { useGsap, gsap, ScrollTrigger, splitWords, introDelay, intro } from '../composables/useScroll.js'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import WaveEdge from '../components/WaveEdge.vue'
import BlobButton from '../components/BlobButton.vue'
import CtaSection from '../components/CtaSection.vue'

gsap.registerPlugin(MotionPathPlugin)

const root = ref(null)

const cities = [
  { name: 'BERLIN', img: '/img/berlin.webp', style: { right: '5vw', top: '50vw', alignItems: 'flex-end' }, tilt: 7 },
  { name: 'LONDON', img: '/img/london.webp', style: { left: '35vw', top: '64vw' }, tilt: -7 },
  { name: 'NEW YORK', img: '/img/newyork.webp', style: { right: '20vw', top: '80vw', alignItems: 'flex-end' }, tilt: 12 },
  { name: 'SYDNEY', img: '/img/sydney.webp', style: { left: '15vw', top: '105vw' }, tilt: -12 },
  { name: 'TOKYO', img: '/img/tokyo.webp', style: { right: '14vw', top: '130vw', alignItems: 'flex-end' }, tilt: 6 },
]

const floaters = [
  { img: '/img/tomato.webp', style: { right: '15vw', top: '18vw', width: '18vw', zIndex: 1 }, drift: -60 },
  { img: '/img/cheese.webp', style: { left: '14vw', top: '37vw', width: '23vw', zIndex: 2 }, drift: -90 },
  { img: '/img/meat.webp', style: { right: '16vw', bottom: '-4vw', width: '20vw', zIndex: 3 }, drift: -120 },
  { img: '/img/lettuce.webp', style: { left: '15vw', top: '5vw', width: '24vw', zIndex: 4 }, drift: -70 },
]

let eyeHandler = null

useGsap(() => {
  const q = gsap.utils.selector(root.value)

  /* ---------- word pop helper: scale up from baseline, like the original ---------- */
  const popIn = (el, opts = {}) => {
    splitWords(el)
    gsap.fromTo(
      el.querySelectorAll('.rev-word > span'),
      { scale: 0, y: 60, transformOrigin: '50% 90%' },
      {
        scale: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: 'back.out(1.7)',
        ...opts,
      }
    )
  }

  /* ---------- HERO ---------- */
  // skip the intro only on a true mid-page reload — on route changes the
  // router hasn't scrolled to top yet, so scrollY here is stale
  const skipIntro = !intro.done && window.scrollY > window.innerHeight * 0.4
  const heroTl = gsap.timeline({ delay: skipIntro ? 0 : introDelay(1.2) })
  heroTl
    .from(q('.big-text'), { yPercent: 115, duration: 1.1, ease: 'power4.out' })
    .from(q('.hero-burger'), { y: -700, rotate: -20, ease: 'bounce.out', duration: 1.3 }, '-=0.55')
    .from(q('.hero-crav'), { yPercent: 120, ease: 'back.out(1.6)', duration: 0.8 }, '-=0.7')
    .from(q('.sticker'), { scale: 0, rotate: 25, stagger: 0.15, ease: 'back.out(2.2)', duration: 0.55 }, '-=0.5')
    .from(q('.hero-note'), { opacity: 0, y: 30, stagger: 0.1, duration: 0.6 }, '-=0.3')
    .call(() => {
      gsap.to(q('.hero-burger'), {
        y: '+=14',
        duration: 2.2,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      })
    })
  if (skipIntro) heroTl.progress(1)

  // on scroll the burger holds its spot on screen (its drift matches the
  // hero's exit exactly), so the BITE wordmark — layered above it — rises
  // up and swallows it before the hero's clip edge carries it away.
  // fromTo pins the start at -50 (the CSS centering translate, which GSAP
  // absorbs as yPercent), so a stale scroll position on route change can't
  // render the burger out of place at the top.
  gsap.fromTo(
    q('.hero-burger'),
    { yPercent: -50 },
    {
      yPercent: () => {
        // phones: just a little downward drift — enough life to feel
        // parallax without the burger chasing the next section
        if (window.innerWidth <= 820) return -20
        const heroH = q('.hero')[0].offsetHeight
        const burgerH = Math.max(q('.hero-burger')[0].offsetHeight, 300)
        return -50 + (heroH / burgerH) * 100
      },
      ease: 'none',
      scrollTrigger: {
        trigger: q('.hero')[0],
        start: 'top top',
        end: 'bottom top',
        scrub: 0.4,
        invalidateOnRefresh: true,
      },
    }
  )

  /* ---------- section headings pop on scroll ---------- */
  q('[data-pop]').forEach((h) => {
    popIn(h, { scrollTrigger: { trigger: h, start: 'top 88%' } })
  })
  q('[data-rise]').forEach((el) => {
    gsap.from(el, {
      y: 60,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%' },
    })
  })

  /* ---------- TOP CLASSIC photo grid ---------- */
  gsap.from(q('.grid-photo'), {
    y: 50,
    opacity: 0,
    stagger: 0.12,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: { trigger: q('.photo-grid')[0], start: 'top 90%' },
  })
  gsap.from(q('.selfie-sticker'), {
    scale: 0,
    rotate: 40,
    duration: 0.8,
    ease: 'back.out(1.8)',
    scrollTrigger: { trigger: q('.photo-grid')[0], start: 'top 80%' },
  })

  /* ---------- googly eyes follow the cursor ---------- */
  const eyes = q('.eye')
  const pupilMovers = q('.pupil').map((p) => ({
    x: gsap.quickTo(p, 'x', { duration: 0.3, ease: 'power2.out' }),
    y: gsap.quickTo(p, 'y', { duration: 0.3, ease: 'power2.out' }),
  }))
  eyeHandler = (e) => {
    eyes.forEach((eye, i) => {
      const r = eye.getBoundingClientRect()
      if (r.bottom < 0 || r.top > innerHeight) return
      const ang = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2))
      const dist = Math.min(r.width * 0.18, 14)
      pupilMovers[i].x(Math.cos(ang) * dist)
      pupilMovers[i].y(Math.sin(ang) * dist)
    })
  }
  window.addEventListener('mousemove', eyeHandler, { passive: true })

  /* ---------- floating ingredients parallax ---------- */
  q('.floater').forEach((f, i) => {
    gsap.to(f, {
      y: floaters[i].drift,
      ease: 'none',
      scrollTrigger: { trigger: q('.ingredients')[0], start: 'top bottom', end: 'bottom top', scrub: 1 },
    })
  })

  /* ---------- plane rides the dashed path, staying level with the viewport ---------- */
  const pathEl = q('.route-path')[0]
  const planeTween = gsap.to(q('.plane')[0], {
    motionPath: { path: pathEl, align: pathEl, alignOrigin: [0.5, 0.5], autoRotate: -90 },
    ease: 'none',
    paused: true,
  })
  // monotone lookup of the path's vertical position per progress step
  const SAMPLES = 240
  const totalLen = pathEl.getTotalLength()
  const yAtT = []
  let runningMax = -Infinity
  for (let i = 0; i <= SAMPLES; i++) {
    runningMax = Math.max(runningMax, pathEl.getPointAtLength((totalLen * i) / SAMPLES).y)
    yAtT.push(runningMax)
  }
  /* city cards stay hidden until the plane reaches their spot on the route */
  const cityCards = q('.city-card')
  const cardTweens = cityCards.map((card) =>
    gsap.fromTo(
      card,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(1.6)', paused: true }
    )
  )

  /*
   * Map scroll progress -> path progress so the plane stays near the viewport,
   * then smooth that mapping heavily so its speed never jumps: the raw inverse
   * has flat spots (long horizontal loops) that would make the plane sprint.
   */
  const M = 200
  let scrollToP = new Array(M + 1).fill(0)
  let yScale = 1
  const buildLookup = () => {
    const secH = q('.route')[0].offsetHeight
    const vh = window.innerHeight
    yScale = secH / 2176
    const raw = []
    for (let s = 0; s <= M; s++) {
      const ty = gsap.utils.clamp(-139, 2176, ((s / M) * (secH + vh) - 0.45 * vh) / yScale)
      let lo = 0
      let hi = SAMPLES
      while (lo < hi) {
        const mid = (lo + hi) >> 1
        if (yAtT[mid] < ty) lo = mid + 1
        else hi = mid
      }
      raw.push(lo / SAMPLES)
    }
    // the route must be fully flown by the time the section leaves the screen
    raw[M] = 1
    const W = 16
    for (let pass = 0; pass < 2; pass++) {
      const sm = raw.map((_, i) => {
        let sum = 0
        let n = 0
        for (let k = -W; k <= W; k++) {
          const j = i + k
          if (j >= 0 && j <= M) {
            sum += raw[j]
            n++
          }
        }
        return sum / n
      })
      for (let i = 0; i <= M; i++) raw[i] = sm[i]
    }
    raw[0] = 0
    raw[M] = 1
    for (let i = 1; i <= M; i++) raw[i] = Math.max(raw[i], raw[i - 1])
    scrollToP = raw
  }
  buildLookup()

  const proxy = { p: 0 }
  let targetP = 0

  ScrollTrigger.create({
    trigger: q('.takeaway')[0],
    start: 'top bottom',
    end: 'bottom top',
    onRefresh: buildLookup,
    onUpdate: (self) => {
      const idx = self.progress * M
      const i0 = Math.min(Math.floor(idx), M - 1)
      const f = idx - i0
      targetP = scrollToP[i0] * (1 - f) + scrollToP[i0 + 1] * f
    },
  })

  // per-frame glide toward the target progress — no restarts, no jumps
  const planeTick = () => {
    proxy.p += (targetP - proxy.p) * 0.07
    planeTween.progress(proxy.p)

    // the plane's actual height decides which cities have been "delivered"
    const planeY = yAtT[Math.round(proxy.p * SAMPLES)] * yScale
    cityCards.forEach((card, i) => {
      if (card.offsetTop <= planeY + 120) cardTweens[i].play()
      else cardTweens[i].reverse()
    })
  }
  gsap.ticker.add(planeTick)

  ScrollTrigger.refresh()

  return () => {
    gsap.ticker.remove(planeTick)
    window.removeEventListener('mousemove', eyeHandler)
  }
}, root)
</script>

<template>
  <div ref="root">
    <!-- HERO -->
    <section class="hero">
      <h1 class="hero-big" aria-label="The Burger">
        <span class="big-clip"><span class="big-text">THE BURGER</span></span>
      </h1>

      <img class="hero-burger" src="/img/burgerH.webp" alt="BITE smashed burger" />

      <span class="hero-crav" aria-hidden="true">BITE</span>

      <span class="sticker sticker-left">SMASHED<br />FRESH</span>
      <span class="sticker sticker-right">BOLD<br />FLAVOR</span>

      <p class="hero-note note-left">
        Smashed hot on the flat top, our prime patties lock in ultimate
        juiciness under a caramelized crust.
      </p>
      <p class="hero-note note-right">
        Topped with melted cheddar and our signature chili honey glaze —
        satisfying cravings since day one.
      </p>
    </section>

    <!-- TOP CLASSIC / ABOUT -->
    <section class="about">
      <p class="tilt-label" style="--tilt: -5deg">TOP CLASSIC</p>
      <h2 class="big-red" data-pop>juicy cheesy fully Loaded</h2>
      <p class="body-copy" data-rise>
        BITE is back and bolder than ever — honoring our roots with the full
        smashed experience, loaded hot and made fresh.
      </p>
      <div class="btn-row" data-rise>
        <BlobButton label="Order Now" />
      </div>

      <div class="photo-grid-wrap">
        <img class="selfie-sticker" src="/img/burgerselfie.webp" alt="" aria-hidden="true" />
        <div class="photo-grid">
          <div class="grid-photo" style="--rot: 5deg"><img src="/img/about-1.webp" alt="Chef smashing a patty" /></div>
          <div class="grid-photo" style="--rot: -5deg"><img src="/img/about-2.webp" alt="Melted cheese close-up" /></div>
          <div class="grid-photo" style="--rot: 8deg"><img src="/img/about-3.webp" alt="BITE restaurant" /></div>
        </div>
      </div>
    </section>

    <!-- FOOD THAT FEELS GOOD -->
    <div class="feelsgood">
      <WaveEdge fill="#f5e3cd" />
      <img class="corner-art art-fries" src="/img/fries.webp" alt="" aria-hidden="true" />
      <img class="corner-art art-burger" src="/img/burger.webp" alt="" aria-hidden="true" />

      <div class="fg-head">
        <p class="tilt-label fg-exp" style="--tilt: -8deg">EXPERIENCE</p>
        <h2 class="fg-title" data-pop>food that feels good</h2>
      </div>

      <div class="fg-row">
        <p class="fg-stats">450 kcal<br />High Protein<br />Fresh Ingredients</p>

        <div class="hands-wrap">
          <div class="eye-box eye-left">
            <svg class="brow" viewBox="0 0 182 80" fill="none"><path d="M7.2666 74.5742C7.2666 74.5742 45.7896 11.0167 85.7666 8.57418C128.957 5.93536 174.767 74.5742 174.767 74.5742" stroke="white" stroke-width="17" /></svg>
            <div class="eye"><div class="pupil" /></div>
          </div>
          <div class="eye-box eye-right">
            <svg class="brow flipped" viewBox="0 0 182 80" fill="none"><path d="M7.2666 74.5742C7.2666 74.5742 45.7896 11.0167 85.7666 8.57418C128.957 5.93536 174.767 74.5742 174.767 74.5742" stroke="white" stroke-width="17" /></svg>
            <div class="eye"><div class="pupil" /></div>
          </div>
          <img src="/img/burgerwithhands.webp" alt="Hands holding a BITE burger" />
          <p class="tilt-label fg-bold" style="--tilt: 15deg">BOLD FLAVOUR</p>
        </div>

        <p class="fg-stats right">100% Organic<br />Zero Guilt<br />True Taste</p>
      </div>
    </div>

    <!-- FULL-BLEED CHEESY BURGER DIVIDER -->
    <div class="divider">
      <WaveEdge fill="#f91814" />
      <WaveEdge fill="#f5e3cd" flip />
      <img src="/img/cheesyBurger.webp" alt="BITE signature cheesy burger" loading="lazy" />
    </div>

    <!-- INGREDIENTS -->
    <section class="ingredients">
      <p class="tilt-label center" style="--tilt: -7deg">PURE QUALITY</p>
      <div class="layer-lines">
        <p class="layer-line" data-pop>Every Layer</p>
        <p class="layer-line" data-pop>Packed With</p>
        <p class="layer-line" data-pop>Signature</p>
        <p class="layer-line" data-pop>Flavor</p>
      </div>
      <img
        v-for="(f, i) in floaters"
        :key="i"
        class="floater"
        :src="f.img"
        :style="f.style"
        alt=""
        aria-hidden="true"
      />
    </section>

    <!-- TAKE AWAY MAP -->
    <section class="takeaway">
      <WaveEdge fill="#f5e3cd" />

      <div class="route">
        <svg class="route-svg" viewBox="0 0 1728 2176" fill="none" preserveAspectRatio="none" aria-hidden="true">
          <path
            class="route-path"
            d="M500 -139C557 -139 1550.43 364.378 1610.6 653.93C1745.6 1303.59 -160.566 551.165 -11.7069 1197.36C117.259 1757.21 1470.1 925.826 1474.12 1502.33C1478.15 2080.14 63.7084 1375.34 -11.707 1896.78C-107.419 2558.55 1928.5 2042.5 1928.5 2042.5"
            stroke="#F4A804"
            stroke-opacity="0.5"
            stroke-width="10"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-dasharray="42 42"
          />
        </svg>

        <img class="plane" src="/img/plane.webp" alt="" aria-hidden="true" />

        <div class="ta-head">
          <p class="tilt-label" style="--tilt: -7deg">TAKE AWAY</p>
          <h2 class="ta-title" data-pop>QUALITY THAT TRAVELS WITH YOU</h2>
          <p class="ta-copy" data-rise>
            Freshly packed smash burgers, ready to ride wherever the craving
            hits — every layer stays hot and juicy from our flat-top to any
            corner of the globe.
          </p>
        </div>

        <div v-for="c in cities" :key="c.name" class="city-card" :style="c.style">
          <p class="city-name" :style="{ transform: `rotate(${c.tilt}deg)` }">{{ c.name }}˝</p>
          <div class="city-img"><img :src="c.img" :alt="`BITE take away in ${c.name}`" loading="lazy" /></div>
        </div>
      </div>
    </section>

    <CtaSection />
  </div>
</template>

<style scoped>
/* ============ shared bits ============ */
.tilt-label {
  font-family: var(--font-display);
  color: var(--red);
  text-transform: uppercase;
  font-size: clamp(1.6rem, 2.8vw, 2.8rem);
  line-height: 0.9;
  transform: rotate(var(--tilt, -6deg));
  -webkit-text-stroke: clamp(2px, 0.3vw, 5px) #fffdf7;
  paint-order: stroke fill;
  width: fit-content;
}

.tilt-label.center {
  margin-inline: auto;
}

.body-copy {
  font-size: clamp(1.15rem, 1.7vw, 1.5rem);
  line-height: 1.1;
  max-width: 60ch;
  margin-inline: auto;
}

/* ============ HERO ============ */
.hero {
  height: 100svh;
  min-height: 640px;
  position: relative;
  background: var(--cream);
  overflow: hidden;
}

.hero-big {
  position: absolute;
  top: 44%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100vw;
  text-align: center;
  z-index: 1;
  pointer-events: none;
}

.big-clip {
  display: block;
  overflow: hidden;
  padding-block: 0.1em;
}

.big-text {
  display: inline-block;
  font-family: var(--font-hand);
  font-size: clamp(6rem, 21.5vw, 24rem);
  line-height: 0.9;
  white-space: nowrap;
  letter-spacing: -0.01em;
  color: var(--red);
  -webkit-text-stroke: clamp(4px, 0.6vw, 10px) #fffdf7;
  paint-order: stroke fill;
  transform: scaleY(1.35);
  transform-origin: center;
  filter: drop-shadow(0 6px 0 rgba(27, 27, 27, 0.12));
}

.hero-burger {
  position: absolute;
  left: 50%;
  top: 47%;
  transform: translate(-50%, -50%);
  width: clamp(280px, 40vw, 640px);
  z-index: 2;
  filter: drop-shadow(0 34px 44px rgba(27, 27, 27, 0.32));
  will-change: transform;
}

.hero-crav {
  position: absolute;
  left: 50%;
  bottom: -1.5vw;
  transform: translateX(-50%);
  z-index: 3;
  font-family: var(--font-display);
  font-size: clamp(5rem, 15vw, 17rem);
  line-height: 1;
  color: var(--mustard);
  -webkit-text-stroke: clamp(3px, 0.45vw, 8px) #fffdf7;
  paint-order: stroke fill;
  pointer-events: none;
}

.sticker {
  position: absolute;
  z-index: 4;
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 2.8vw, 2.8rem);
  line-height: 0.9;
  text-align: center;
  text-transform: uppercase;
  color: #e09600;
  -webkit-text-stroke: clamp(3px, 0.4vw, 7px) #fffdf7;
  paint-order: stroke fill;
  filter: drop-shadow(0 4px 6px rgba(27, 27, 27, 0.18));
  pointer-events: none;
}

.sticker-left {
  top: 16%;
  left: 14%;
  transform: rotate(15deg);
}

.sticker-right {
  top: 52%;
  right: 9%;
  transform: rotate(-15deg);
}

.hero-note {
  position: absolute;
  bottom: 4.5%;
  z-index: 4;
  max-width: 30ch;
  font-size: clamp(1rem, 1.5vw, 1.45rem);
  line-height: 1.05;
}

.note-left {
  left: clamp(1.2rem, 2.5vw, 2.5rem);
}

.note-right {
  right: clamp(1.2rem, 2.5vw, 2.5rem);
  text-align: right;
}

/* ============ TOP CLASSIC ============ */
.about {
  position: relative;
  z-index: 10;
  text-align: center;
  padding: clamp(3rem, 6vw, 6rem) 0 0;
  overflow: clip;
}

.tilt-label + .big-red {
  margin-top: 0.1em;
}

.about .tilt-label {
  margin-inline: auto;
  position: relative;
  z-index: 2;
}

.big-red {
  font-family: var(--font-hand);
  color: var(--red);
  text-transform: uppercase;
  font-size: clamp(3.4rem, 10.5vw, 10.5rem);
  line-height: 0.8;
  max-width: 13ch;
  margin-inline: auto;
  -webkit-text-stroke: clamp(4px, 0.62vw, 11px) #fffdf7;
  paint-order: stroke fill;
}

.about .body-copy {
  width: min(90%, 45vw);
  margin-top: 2vw;
}

.btn-row {
  display: flex;
  justify-content: center;
  margin: 2vw 0 4vw;
}

.photo-grid-wrap {
  position: relative;
  padding: 0 10vw 6vw;
}

.selfie-sticker {
  position: absolute;
  top: -13vw;
  left: 5vw;
  width: clamp(120px, 15vw, 260px);
  z-index: 20;
  transform: rotate(-8deg);
  filter: drop-shadow(0 10px 14px rgba(27, 27, 27, 0.35));
  transition: transform 0.25s ease;
}

.selfie-sticker:hover {
  transform: rotate(2deg) scale(1.06);
}

.photo-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1vw;
  max-width: 70vw;
  margin-inline: auto;
}

.grid-photo {
  height: 25vw;
  border-radius: 4%;
  overflow: hidden;
  transform: rotate(var(--rot));
  transition: transform 0.3s ease;
}

.grid-photo:hover {
  transform: rotate(0deg) scale(1.03);
}

.grid-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* ============ FEELS GOOD ============ */
.feelsgood {
  position: relative;
  background: var(--red);
  margin-top: -8vw;
  padding: clamp(10rem, 22vw, 22rem) 0 clamp(3rem, 6vw, 6rem);
  overflow: hidden;
}

.corner-art {
  position: absolute;
  z-index: 20;
  filter: drop-shadow(0 10px 14px rgba(0, 0, 0, 0.3));
  transition: transform 0.25s ease;
}

.corner-art:hover {
  transform: rotate(-6deg) scale(1.07);
}

.art-fries {
  top: 14vw;
  left: 5vw;
  width: clamp(90px, 14vw, 240px);
}

.art-burger {
  top: 26vw;
  right: 2vw;
  width: clamp(110px, 18vw, 300px);
}

.fg-head {
  position: relative;
  text-align: center;
}

.fg-exp {
  margin: 0 auto 2vw;
  color: var(--red);
  font-size: clamp(1.8rem, 3vw, 3rem);
  -webkit-text-stroke: clamp(3px, 0.4vw, 7px) #fffdf7;
  paint-order: stroke fill;
  filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.2));
}

.fg-title {
  font-family: var(--font-hand);
  color: var(--cream);
  text-transform: uppercase;
  font-size: clamp(3.4rem, 10vw, 10rem);
  line-height: 0.78;
  max-width: 10ch;
  margin-inline: auto;
}

.fg-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-top: 1vw;
}

.fg-stats {
  color: var(--cream);
  font-size: clamp(1.1rem, 1.9vw, 1.7rem);
  text-transform: uppercase;
  line-height: 1.1;
  white-space: nowrap;
  padding: 0 1vw 2vw;
}

.fg-stats.right {
  text-align: right;
}

.hands-wrap {
  position: relative;
  width: 66vw;
  translate: 0 4vw;
}

.hands-wrap > img {
  width: 100%;
  position: relative;
  z-index: 1;
}

.eye-box {
  position: absolute;
  top: 2%;
  z-index: 2;
  width: 7vw;
  text-align: center;
}

.eye-left {
  left: 36%;
  translate: -50% 0;
}

.eye-right {
  right: 36%;
  translate: 50% 0;
}

.brow {
  width: 7vw;
  margin: 0 auto 0.6vw;
  display: block;
}

.brow.flipped {
  transform: scaleX(-1);
}

.eye {
  width: 6vw;
  height: 9vw;
  margin-inline: auto;
  background: #fff;
  border-radius: 50%/60%;
  display: grid;
  place-items: center;
  overflow: hidden;
}

.pupil {
  width: 2.2vw;
  height: 3vw;
  border-radius: 50%/55%;
  background: #000;
}

.fg-bold {
  position: absolute;
  z-index: 3;
  bottom: 9vw;
  right: 9vw;
  width: 11vw;
  color: #e09600;
  text-align: center;
  font-size: clamp(1.4rem, 2.6vw, 2.6rem);
}

/* ============ CHEESY DIVIDER ============ */
.divider {
  position: relative;
  height: 160vh;
  width: 100%;
}

.divider > img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* ============ INGREDIENTS ============ */
.ingredients {
  position: relative;
  padding: clamp(3rem, 5vw, 5rem) 2.5vw clamp(5rem, 9vw, 9rem);
}

.layer-lines {
  display: flex;
  flex-direction: column;
  gap: 1vw;
  margin-top: 3vw;
}

.layer-line {
  font-family: var(--font-hand);
  color: var(--red);
  text-transform: uppercase;
  text-align: center;
  font-size: clamp(3rem, 9.5vw, 9.5rem);
  line-height: 0.78;
  -webkit-text-stroke: clamp(3px, 0.45vw, 8px) #fffdf7;
  paint-order: stroke fill;
  position: relative;
  z-index: 5;
}

.floater {
  position: absolute;
  height: auto;
  will-change: transform;
  filter: drop-shadow(0 16px 22px rgba(27, 27, 27, 0.22));
}

/* ============ TAKE AWAY ============ */
.takeaway {
  position: relative;
  background: var(--gold);
  overflow: hidden;
}

.route {
  position: relative;
  height: 163vw;
  width: 100%;
}

.route-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.plane {
  position: absolute;
  left: 0;
  top: 0;
  width: 15vw;
  z-index: 2;
  pointer-events: none;
  will-change: transform;
  backface-visibility: hidden;
}

.ta-head {
  position: relative;
  z-index: 10;
  padding-top: 20vw;
  padding-left: 2.5vw;
  display: flex;
  flex-direction: column;
  gap: 2vw;
}

.ta-head .tilt-label {
  color: #e09600;
}

.ta-title {
  font-family: var(--font-hand);
  color: #fff;
  font-size: clamp(3rem, 9vw, 9rem);
  line-height: 0.85;
  width: 80vw;
  -webkit-text-stroke: clamp(3px, 0.4vw, 7px) var(--mustard);
  paint-order: stroke fill;
}

.ta-copy {
  width: min(90%, 30vw);
  font-size: clamp(1.1rem, 1.7vw, 1.5rem);
  line-height: 1.1;
}

.city-card {
  position: absolute;
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: 1.5vw;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.city-card:hover {
  transform: scale(1.08) rotate(-2deg);
}

.city-name {
  font-family: var(--font-display);
  color: var(--red);
  text-transform: uppercase;
  font-size: clamp(1.6rem, 2.8vw, 2.8rem);
  line-height: 0.9;
  -webkit-text-stroke: clamp(2px, 0.25vw, 4px) #fffdf7;
  paint-order: stroke fill;
}

.city-img {
  width: 14vw;
  height: 17vw;
  border-radius: 1vw;
  overflow: hidden;
}

.city-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* ============ mobile ============ */
@media (max-width: 820px) {
  /* phones: heading fully readable on top, burger below it */
  .hero-big {
    top: 29%;
  }

  .big-text {
    font-size: 19vw;
  }

  .hero-burger {
    top: 55%;
    width: min(68vw, 400px);
  }

  .sticker-left {
    top: 12%;
  }

  .sticker-right {
    top: 58%;
  }

  .note-right {
    display: none;
  }

  .note-left {
    right: clamp(1.2rem, 3.5vw, 3.5rem);
    bottom: 17%;
    text-align: center;
    max-width: none;
  }

  .about .body-copy {
    width: 90%;
  }

  .photo-grid {
    max-width: 92vw;
  }

  .grid-photo {
    height: 34vw;
  }

  .fg-row {
    flex-direction: column;
    align-items: center;
    gap: 6vw;
  }

  .hands-wrap {
    width: 100vw;
  }

  .divider {
    height: 70vh;
  }

  .route {
    height: auto;
    padding-bottom: 10vw;
  }

  .route-svg,
  .plane {
    display: none;
  }

  .ta-copy {
    width: 90%;
  }

  .city-card {
    position: relative;
    inset: auto !important;
    align-items: center !important;
    margin: 8vw auto;
  }

  .city-img {
    width: 60vw;
    height: 40vw;
    border-radius: 4vw;
  }
}
</style>
