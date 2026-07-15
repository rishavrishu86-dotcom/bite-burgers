<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { gsap, getLenis } from '../composables/useScroll.js'

const props = defineProps({
  fill: { type: String, default: '#f5e3cd' },
  flip: { type: Boolean, default: false },
})

const svg = ref(null)
let handler

onMounted(() => {
  // jelly: the wave stretches with scroll velocity and springs back
  gsap.set(svg.value, { transformOrigin: props.flip ? '50% 100%' : '50% 0%' })
  const toScale = gsap.quickTo(svg.value, 'scaleY', { duration: 0.5, ease: 'elastic.out(1, 0.5)' })
  const lenis = getLenis()
  if (!lenis) return
  handler = (e) => toScale(1 + Math.min(Math.abs(e.velocity) / 60, 0.6))
  lenis.on('scroll', handler)
})

onBeforeUnmount(() => {
  const lenis = getLenis()
  if (lenis && handler) lenis.off('scroll', handler)
})
</script>

<template>
  <div class="wave" :class="flip ? 'wave-bottom' : 'wave-top'">
    <svg
      ref="svg"
      class="jelly"
      width="100%"
      viewBox="0 0 1536 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        v-if="!flip"
        d="M1536,0 H-1 V155 S184.32,45 460.8,175 S860.16,85 1121.28,160 S1413.12,129.890194 1536,80.109806 V0"
        :fill="fill"
      />
      <path
        v-else
        d="M1536,300 H-1 V135.938398 S184.32,65.938398 460.8,154.530801 S860.16,105 1121.28,137 S1413.12,105 1536,105 V300"
        :fill="fill"
      />
    </svg>
  </div>
</template>

<style scoped>
.wave {
  position: absolute;
  left: 0;
  right: 0;
  z-index: 5;
  overflow-x: clip;
  pointer-events: none;
}

.wave-top {
  top: 0;
}

.wave-bottom {
  bottom: -0.5vw;
}

.jelly {
  display: block;
  width: 100%;
  height: clamp(90px, 16vw, 300px);
  will-change: transform;
}
</style>
