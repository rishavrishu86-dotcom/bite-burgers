<script setup>
import { ref } from 'vue'
import { useGsap, gsap } from '../composables/useScroll.js'

const root = ref(null)

const toys = [
  { img: '/img/lettuce.webp', left: '12%', w: '11vw' },
  { img: '/img/tomato.webp', left: '34%', w: '9vw' },
  { img: '/img/cheese-logo.webp', left: '56%', w: '12vw' },
  { img: '/img/meat.webp', left: '80%', w: '13vw' },
]

useGsap(() => {
  const q = gsap.utils.selector(root.value)

  // giant BITE letters pop in
  gsap.from(q('.giant span'), {
    scale: 0,
    y: 80,
    transformOrigin: '50% 90%',
    stagger: 0.08,
    duration: 0.7,
    ease: 'back.out(1.8)',
    scrollTrigger: { trigger: q('.giant')[0], start: 'top 92%' },
  })

  // divider line draws in
  gsap.from(q('.rule'), {
    scaleX: 0,
    transformOrigin: '0 50%',
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: { trigger: root.value, start: 'top 85%' },
  })

  // ingredients get juggled up behind the BITE wordmark
  q('.toy').forEach((toy, i) => {
    gsap.to(toy, {
      keyframes: [
        { y: `-${28 + (i % 3) * 8}vh`, rotation: `+=${180 + i * 60}`, duration: 1 + i * 0.12, ease: 'power2.out' },
        { y: 0, rotation: `+=${140 + i * 40}`, duration: 0.9 + i * 0.1, ease: 'power2.in' },
      ],
      repeat: -1,
      repeatDelay: 0.4,
      delay: i * 0.35,
    })
  })
}, root)
</script>

<template>
  <footer ref="root" class="footer">
    <div class="top-row">
      <nav class="foot-links">
        <router-link to="/">Home</router-link>
        <router-link to="/menu">Burgers</router-link>
        <router-link to="/spices">Spices</router-link>
        <router-link to="/contact">Contact</router-link>
      </nav>
      <p class="copy">© 2026 BITE — All rights reserved</p>
    </div>

    <div class="rule" />
    <p class="tag">Smashed patties · toasted buns · est. 2025</p>

    <div class="crav-wrap">
      <div class="toys" aria-hidden="true">
        <img
          v-for="t in toys"
          :key="t.img"
          class="toy"
          :src="t.img"
          :style="{ left: t.left, width: `clamp(48px, ${t.w}, 190px)` }"
          alt=""
          draggable="false"
        />
      </div>
      <h2 class="giant" aria-label="BITE">
        <span>B</span><span>I</span><span>T</span><span>E</span>
      </h2>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--cream);
  padding: 3.5rem clamp(1.2rem, 3.5vw, 3rem) 0;
  overflow: hidden;
  position: relative;
}

.top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
  padding-bottom: 1rem;
}

.foot-links {
  display: flex;
  flex-wrap: wrap;
  gap: clamp(1rem, 2vw, 2rem);
  font-size: clamp(1.15rem, 1.6vw, 1.5rem);
  text-transform: uppercase;
}

.foot-links a:hover {
  color: var(--red);
}

.copy,
.tag {
  text-transform: uppercase;
  opacity: 0.8;
  font-size: clamp(1rem, 1.4vw, 1.3rem);
}

.rule {
  height: 2px;
  width: 100%;
  background: rgba(27, 27, 27, 0.2);
}

.tag {
  padding-top: 0.8rem;
}

.crav-wrap {
  position: relative;
  margin-top: clamp(3rem, 10vw, 9rem);
  min-height: 18vw;
}

.toys {
  position: absolute;
  inset: auto 0 0 0;
  height: 0;
  z-index: 2;
  pointer-events: none;
}

.toy {
  position: absolute;
  bottom: 0;
  transform: translateX(-50%);
  will-change: transform;
}

.giant {
  position: relative;
  z-index: 1;
  font-family: var(--font-hand);
  font-size: clamp(7rem, 26vw, 26rem);
  line-height: 0.62;
  text-align: center;
  color: var(--red);
  -webkit-text-stroke: clamp(3px, 0.5vw, 9px) #fffdf7;
  paint-order: stroke fill;
  transform: translateY(0.18em);
  user-select: none;
}

.giant span {
  display: inline-block;
}
</style>
