<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { gsap, ScrollTrigger } from '../composables/useScroll.js'

const props = defineProps({
  src: { type: String, required: true },
  alt: { type: String, default: '' },
  /* how much of the sticker is folded back when fully peeled (0..1) */
  peel: { type: Number, default: 0.55 },
})

const root = ref(null)
const mainImg = ref(null)
const flap = ref(null)
const flapImg = ref(null)
let st

function apply(p) {
  const h = root.value.offsetHeight
  const fold = Math.max(0, p * props.peel * h)
  mainImg.value.style.clipPath = `inset(${fold}px 0 0 0)`
  flap.value.style.top = `${fold}px`
  flap.value.style.height = `${fold}px`
  flapImg.value.style.top = `${fold}px`
  flapImg.value.style.height = `${h}px`
}

onMounted(() => {
  apply(1)
  st = ScrollTrigger.create({
    trigger: root.value,
    start: 'top 95%',
    end: 'center 55%',
    scrub: 0.6,
    onUpdate: (self) => apply(1 - self.progress),
    onRefresh: (self) => apply(1 - self.progress),
  })
})

onBeforeUnmount(() => st && st.kill())
</script>

<template>
  <div ref="root" class="peel">
    <img ref="mainImg" class="peel-main" :src="src" :alt="alt" draggable="false" />
    <div ref="flap" class="peel-flap">
      <img ref="flapImg" class="peel-flap-img" :src="src" alt="" draggable="false" />
    </div>
  </div>
</template>

<style scoped>
.peel {
  position: relative;
  line-height: 0;
}

.peel-main {
  width: 100%;
  height: auto;
  display: block;
  will-change: clip-path;
}

.peel-flap {
  position: absolute;
  left: 0;
  right: 0;
  overflow: hidden;
  pointer-events: none;
  filter: drop-shadow(0 8px 10px rgba(0, 0, 0, 0.35));
}

.peel-flap-img {
  position: absolute;
  left: 0;
  width: 100%;
  transform: scaleY(-1);
  transform-origin: top;
  /* backside of the sticker: washed out and bright */
  filter: brightness(1.75) saturate(0.35) contrast(0.85);
}
</style>
