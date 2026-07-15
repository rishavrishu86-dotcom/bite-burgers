<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { gsap } from '../composables/useScroll.js'

const root = ref(null)
const chips = [
  { img: '/img/lettuce.webp', lag: 0.15 },
  { img: '/img/tomato.webp', lag: 0.3 },
  { img: '/img/cheese-logo.webp', lag: 0.45 },
  { img: '/img/meat.webp', lag: 0.6 },
]

let movers = []
let onMove
let drawLine

onMounted(() => {
  if (window.matchMedia('(hover: none)').matches) return
  const els = [...root.value.querySelectorAll('.chip')]
  const line = root.value.querySelector('.link-line')

  movers = els.map((el, i) => ({
    x: gsap.quickTo(el, 'x', { duration: chips[i].lag, ease: 'power3.out' }),
    y: gsap.quickTo(el, 'y', { duration: chips[i].lag, ease: 'power3.out' }),
  }))

  onMove = (e) => {
    movers.forEach((m) => {
      m.x(e.clientX)
      m.y(e.clientY)
    })
  }
  window.addEventListener('mousemove', onMove, { passive: true })

  // white line threading through the trailing chips
  drawLine = () => {
    const pts = els
      .map((el) => `${gsap.getProperty(el, 'x')},${gsap.getProperty(el, 'y')}`)
      .join(' ')
    line.setAttribute('points', pts)
  }
  gsap.ticker.add(drawLine)
})

onBeforeUnmount(() => {
  onMove && window.removeEventListener('mousemove', onMove)
  drawLine && gsap.ticker.remove(drawLine)
})
</script>

<template>
  <div ref="root" class="trail" aria-hidden="true">
    <svg class="line-svg">
      <polyline
        class="link-line"
        fill="none"
        stroke="#fff"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
    <div v-for="(c, i) in chips" :key="c.img" class="chip" :style="{ zIndex: 100 - i }">
      <img :src="c.img" alt="" draggable="false" />
    </div>
  </div>
</template>

<style scoped>
.trail {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 200;
}

@media (hover: none) {
  .trail {
    display: none;
  }
}

.line-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.chip {
  position: absolute;
  left: 0;
  top: 0;
  width: clamp(28px, 2.2vw, 44px);
  height: clamp(28px, 2.2vw, 44px);
  margin: -14px 0 0 -14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(0, 0, 0, 0.2);
  display: grid;
  place-items: center;
}

.chip img {
  width: 70%;
  height: 70%;
  object-fit: contain;
  user-select: none;
}
</style>
