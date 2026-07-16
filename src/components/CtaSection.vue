<script setup>
import { ref } from 'vue'
import { useGsap, gsap, splitWords } from '../composables/useScroll.js'
import WaveEdge from './WaveEdge.vue'
import BlobButton from './BlobButton.vue'
import StickerPeel from './StickerPeel.vue'

const root = ref(null)

useGsap(() => {
  const q = gsap.utils.selector(root.value)
  const h = q('h2')[0]
  splitWords(h)
  gsap.fromTo(
    h.querySelectorAll('.rev-word > span'),
    { scale: 0, y: 60, transformOrigin: '50% 90%' },
    {
      scale: 1,
      y: 0,
      stagger: 0.09,
      duration: 0.7,
      ease: 'back.out(1.7)',
      scrollTrigger: { trigger: h, start: 'top 88%' },
    }
  )
  gsap.from(q('.cta-copy, .cta-btn'), {
    y: 50,
    opacity: 0,
    stagger: 0.12,
    duration: 0.7,
    ease: 'power3.out',
    scrollTrigger: { trigger: h, start: 'top 85%' },
  })
}, root)
</script>

<template>
  <section ref="root" class="cta">
    <WaveEdge fill="#ffd750" />

    <div class="cta-grid">
      <StickerPeel
        class="burger-boy"
        src="/img/burger-boy.webp"
        alt="Happy customer with a BITE burger"
      />

      <div class="cta-left">
        <p class="tilt-label">FEEL IT</p>
        <h2>feel the Change</h2>
        <p class="cta-copy">
          Smashed for the bold, built for the hungry — every crispy edge and
          juicy layer earns its place.
        </p>
        <div class="cta-btn">
          <BlobButton label="Order Now" />
        </div>
      </div>

      <div class="cta-photo">
        <img src="/img/cta.webp" alt="Smashed burger on a wooden board" loading="lazy" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta {
  position: relative;
  background: var(--cream);
  padding-top: clamp(8rem, 18vw, 18rem);
  overflow: clip;
}

.cta-grid {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(2rem, 4vw, 4rem);
  min-height: 100vh;
  padding: 0 clamp(1.2rem, 4vw, 4rem) clamp(3rem, 6vw, 6rem);
}

.burger-boy {
  position: absolute;
  left: 50%;
  bottom: 1vw;
  transform: translateX(-50%) rotate(-45deg);
  width: clamp(220px, 35vw, 560px);
  z-index: 10;
  pointer-events: none;
  filter: drop-shadow(0 14px 22px rgba(27, 27, 27, 0.3));
}

.cta-left {
  width: min(60vw, 700px);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: clamp(1rem, 2vw, 1.8rem);
}

.tilt-label {
  font-family: var(--font-display);
  color: var(--red);
  font-size: clamp(1.6rem, 3vw, 3rem);
  transform: rotate(-7deg);
  -webkit-text-stroke: clamp(2px, 0.3vw, 5px) #fffdf7;
  paint-order: stroke fill;
}

h2 {
  font-family: var(--font-hand);
  color: var(--red);
  text-transform: uppercase;
  font-size: clamp(3.4rem, 9vw, 9rem);
  line-height: 0.78;
  -webkit-text-stroke: clamp(3px, 0.45vw, 8px) #fffdf7;
  paint-order: stroke fill;
  max-width: 8ch;
}

.cta-copy {
  font-size: clamp(1.15rem, 1.8vw, 1.6rem);
  line-height: 1.1;
  max-width: 34ch;
}

.cta-photo {
  width: clamp(280px, 45vw, 760px);
  height: clamp(340px, 60vw, 900px);
  border-radius: 2vw;
  overflow: hidden;
  flex-shrink: 0;
}

.cta-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (max-width: 820px) {
  .cta-grid {
    flex-direction: column;
    min-height: 0;
  }

  .cta-left {
    width: 100%;
    align-items: center;
    text-align: center;
  }

  .cta-photo {
    width: 100%;
    height: 50vw;
    border-radius: 4vw;
  }

  .burger-boy {
    position: static;
    transform: rotate(-8deg);
    width: 60vw;
    margin-bottom: -6vw;
  }
}
</style>
