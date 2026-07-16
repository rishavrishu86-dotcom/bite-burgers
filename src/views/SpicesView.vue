<script setup>
import { ref } from 'vue'
import { useGsap, gsap, splitWords, introDelay } from '../composables/useScroll.js'
import CtaSection from '../components/CtaSection.vue'

const root = ref(null)

const layers = [
  { name: 'Freshly Greens', img: '/img/lettuceimg.webp', copy: 'Crisp, cold and snapped the same morning it hits your bun.' },
  { name: 'Juicy Tomatoes', img: '/img/tomatoimg.webp', copy: 'Sun-ripened for natural sweetness that balances the smoke.' },
  { name: 'Creamy Cheese', img: '/img/cheeseimg.webp', copy: 'Rich and slow-melted so it folds into every single bite.' },
  { name: 'Perfect Patty', img: '/img/tikki.webp', copy: 'Smashed hard, seared fast — juicy inside, crusted outside.' },
  { name: 'Artisan Bun', img: '/img/bun.webp', copy: 'Soft, toasted and strong enough to carry the whole stack.' },
]

useGsap(() => {
  const q = gsap.utils.selector(root.value)

  q('[data-reveal]').forEach((h, i) => {
    splitWords(h)
    gsap.to(h.querySelectorAll('.rev-word > span'), {
      y: 0,
      stagger: 0.06,
      duration: 0.85,
      ease: 'power4.out',
      delay: i === 0 ? introDelay(1.2) : 0,
      scrollTrigger: i === 0 ? undefined : { trigger: h, start: 'top 85%' },
    })
  })

  gsap.fromTo(
    q('.farm-img'),
    { scale: 1.15 },
    {
      scale: 1,
      ease: 'none',
      scrollTrigger: { trigger: q('.farm')[0], start: 'top bottom', end: 'bottom top', scrub: 1 },
    }
  )

  q('.spice-card').forEach((card, i) => {
    gsap.from(card, {
      y: 100,
      opacity: 0,
      rotate: i % 2 ? 4 : -4,
      duration: 0.8,
      ease: 'back.out(1.5)',
      scrollTrigger: { trigger: card, start: 'top 88%' },
    })
  })
}, root)
</script>

<template>
  <div ref="root">
    <section class="spice-hero">
      <p class="eyebrow">WHAT'S INSIDE</p>
      <h1 data-reveal>simple things done right</h1>
      <p class="body-copy">
        Our ingredient list is short on purpose — and we obsess over every
        single thing on it.
      </p>
      <img class="hero-spices" src="/img/spices.webp" alt="BITE spices" />
    </section>

    <section class="farm">
      <div class="farm-grid">
        <div class="farm-img-wrap">
          <img class="farm-img" src="/img/farmtobite.webp" alt="From farm to bite" loading="lazy" />
        </div>
        <div>
          <h2 data-reveal>from farm to bite</h2>
          <p class="body-copy">
            Nothing here was picked off a supplier list at random. Every
            ingredient earns its place — where it grows, why it matters, and
            what it adds to the stack.
          </p>
          <router-link to="/menu" class="btn-order">Order Now</router-link>
        </div>
      </div>
    </section>

    <section class="story">
      <h2 data-reveal>A story in every bite.</h2>
      <p class="body-copy center">From fresh farms to your hands — every layer matters.</p>
      <div class="cards">
        <article v-for="l in layers" :key="l.name" class="spice-card">
          <img :src="l.img" :alt="l.name" loading="lazy" />
          <h3>{{ l.name }}</h3>
          <p>{{ l.copy }}</p>
        </article>
      </div>
    </section>

    <CtaSection />
  </div>
</template>

<style scoped>
section {
  padding: clamp(4rem, 9vw, 7rem) clamp(1.2rem, 5vw, 4rem);
}

.body-copy {
  font-size: clamp(1.15rem, 1.7vw, 1.4rem);
  max-width: 52ch;
  margin: 1.4rem 0 2rem;
  opacity: 0.85;
}

.body-copy.center {
  margin-inline: auto;
  text-align: center;
}

.spice-hero {
  padding-top: clamp(9rem, 16vw, 12rem);
  text-align: center;
  background: radial-gradient(circle at 50% 10%, rgba(249, 24, 20, 0.12), transparent 55%), var(--cream);
}

.spice-hero h1 {
  font-size: clamp(3rem, 8.5vw, 7.5rem);
  color: var(--brown);
}

.spice-hero .body-copy {
  margin-inline: auto;
}

.hero-spices {
  max-width: min(680px, 88vw);
  margin: 1.5rem auto 0;
  filter: drop-shadow(0 24px 34px rgba(27, 27, 27, 0.25));
}

.farm {
  background: var(--green);
  color: var(--cream);
}

.farm-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(2rem, 5vw, 4rem);
  align-items: center;
  max-width: 1300px;
  margin-inline: auto;
}

.farm h2 {
  font-size: clamp(2.8rem, 6.5vw, 5.5rem);
  color: var(--gold);
}

.farm-img-wrap {
  border-radius: 26px;
  overflow: hidden;
  border: 4px solid var(--ink);
  box-shadow: 0 12px 0 var(--ink);
}

.farm-img {
  width: 100%;
  will-change: transform;
}

.story h2 {
  text-align: center;
  font-size: clamp(2.8rem, 7vw, 6rem);
  color: var(--red);
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.8rem;
  max-width: 1300px;
  margin: 3rem auto 0;
}

.spice-card {
  background: #fff;
  border: 3px solid var(--ink);
  border-radius: 22px;
  box-shadow: 0 8px 0 var(--ink);
  padding: 1.6rem;
  text-align: center;
}

.spice-card img {
  height: 110px;
  object-fit: contain;
  margin: 0 auto 1rem;
}

.spice-card h3 {
  font-size: 1.7rem;
  color: var(--brown);
  margin-bottom: 0.4rem;
}

.spice-card p {
  font-size: 1.1rem;
  opacity: 0.8;
}

@media (max-width: 820px) {
  .farm-grid {
    grid-template-columns: 1fr;
  }
}
</style>
