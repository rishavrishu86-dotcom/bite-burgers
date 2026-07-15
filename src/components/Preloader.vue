<script setup>
import { ref, onMounted } from 'vue'
import { gsap, intro } from '../composables/useScroll.js'

const emit = defineEmits(['done'])
const root = ref(null)
const show = ref(true)

onMounted(() => {
  const tl = gsap.timeline({
    onComplete: () => {
      show.value = false
      intro.done = true
      emit('done')
    },
  })
  tl.to(root.value.querySelector('.pre-text'), {
    opacity: 1,
    duration: 0.25,
  })
    .to(root.value.querySelector('.pre-burger'), {
      scale: 1,
      rotate: 0,
      ease: 'back.out(2)',
      duration: 0.45,
    }, '<')
    .to(root.value.querySelector('.pre-burger'), {
      y: -12,
      repeat: 1,
      yoyo: true,
      duration: 0.2,
      ease: 'power1.inOut',
    })
    .to(root.value, {
      yPercent: -100,
      duration: 0.55,
      ease: 'power3.inOut',
      delay: 0.05,
    })
})
</script>

<template>
  <div v-if="show" ref="root" class="preloader">
    <img class="pre-burger" src="/img/burger.webp" alt="" />
    <p class="pre-text">PREPARING ARTISAN KITCHEN...</p>
  </div>
</template>

<style scoped>
.preloader {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: var(--red);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
}

.pre-burger {
  width: clamp(120px, 18vw, 220px);
  transform: scale(0) rotate(-30deg);
  filter: drop-shadow(0 20px 30px rgba(0, 0, 0, 0.35));
}

.pre-text {
  color: var(--cream);
  font-family: var(--font-hand);
  font-size: clamp(1rem, 2vw, 1.4rem);
  letter-spacing: 0.4em;
  opacity: 0;
}
</style>
