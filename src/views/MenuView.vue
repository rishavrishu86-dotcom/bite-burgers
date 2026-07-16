<script setup>
import { ref } from 'vue'
import { useGsap, gsap, splitWords, introDelay } from '../composables/useScroll.js'
import { useCart } from '../store/cart.js'
import CtaSection from '../components/CtaSection.vue'

const root = ref(null)
const { add, state } = useCart()

const burgers = [
  { id: 1, name: 'Classic Burger', price: 16, img: '/img/1b.webp', time: '10–12 min', bun: 'Brioche', patty: 'Beef', spice: 'Mild', kcal: 720, protein: '32g' },
  { id: 2, name: 'Spicy Jalapeño Burger', price: 18, img: '/img/2b.webp', time: '12–14 min', bun: 'Brioche', patty: 'Beef', spice: 'Hot', kcal: 810, protein: '34g' },
  { id: 3, name: 'Bacon Cheese Burger', price: 21, img: '/img/3b.webp', time: '12–15 min', bun: 'Brioche', patty: 'Beef', spice: 'Mild', kcal: 900, protein: '37g' },
  { id: 4, name: 'Veggie Delight Burger', price: 15, img: '/img/4b.webp', time: '10–12 min', bun: 'Sesame', patty: 'Veggie', spice: 'Mild', kcal: 620, protein: '17g' },
  { id: 5, name: 'BBQ Ranch Burger', price: 19, img: '/img/5b.webp', time: '12–14 min', bun: 'Brioche', patty: 'Beef', spice: 'Medium', kcal: 870, protein: '36g' },
  { id: 6, name: 'Mushroom Swiss Burger', price: 20, img: '/img/6b.webp', time: '12–14 min', bun: 'Brioche', patty: 'Beef', spice: 'Mild', kcal: 830, protein: '33g' },
]

function addToCart(b) {
  add({ id: b.id, name: b.name, price: b.price, img: b.img })
  state.open = true
}

useGsap(() => {
  const q = gsap.utils.selector(root.value)
  const h1 = q('h1')[0]
  splitWords(h1)
  gsap.to(h1.querySelectorAll('.rev-word > span'), {
    y: 0,
    stagger: 0.07,
    duration: 1,
    ease: 'power4.out',
    delay: introDelay(1.2),
  })

  gsap.from(q('.card'), {
    y: 90,
    opacity: 0,
    stagger: 0.1,
    duration: 0.7,
    ease: 'power3.out',
    scrollTrigger: { trigger: q('.grid')[0], start: 'top 80%' },
  })
}, root)
</script>

<template>
  <div ref="root">
    <section class="menu-hero">
      <h1>Eat like you mean it</h1>
    </section>

    <section class="picks">
      <p class="eyebrow">THE BEST</p>
      <div class="head-row">
        <h2>Our Finest Burger Picks</h2>
        <span class="count-pill">{{ burgers.length }} items</span>
      </div>

      <div class="grid">
        <article v-for="b in burgers" :key="b.id" class="card" @click="addToCart(b)">
          <div class="img-wrap">
            <img :src="b.img" :alt="b.name" loading="lazy" />
          </div>

          <div class="quick">
            <p class="quick-title">Quick details</p>
            <ul>
              <li>⏱ {{ b.time }}</li>
              <li>Bun · {{ b.bun }}</li>
              <li>Patty · {{ b.patty }}</li>
              <li>Spice · {{ b.spice }}</li>
            </ul>
            <p class="nutrition">Calories: {{ b.kcal }} · Protein: {{ b.protein }}</p>
          </div>

          <footer>
            <h3>{{ b.name }}</h3>
            <div class="buy">
              <span class="price">${{ b.price }}</span>
              <button class="add" @click.stop="addToCart(b)">Add +</button>
            </div>
          </footer>
        </article>
      </div>
    </section>

    <CtaSection />
  </div>
</template>

<style scoped>
.menu-hero {
  padding: clamp(9rem, 18vw, 13rem) 1.5rem clamp(3rem, 6vw, 5rem);
  text-align: center;
  background: radial-gradient(circle at 50% 0%, rgba(244, 168, 4, 0.25), transparent 60%), var(--cream);
}

.menu-hero h1 {
  font-size: clamp(3rem, 9vw, 8rem);
  color: var(--red);
  -webkit-text-stroke: 2px var(--ink);
}

.picks {
  padding: clamp(2rem, 5vw, 4rem) clamp(1.2rem, 5vw, 4rem) clamp(4rem, 8vw, 6rem);
  max-width: 1400px;
  margin-inline: auto;
}

.head-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  margin: 0.5rem 0 2.5rem;
}

.head-row h2 {
  font-size: clamp(2.4rem, 5.5vw, 4.5rem);
  color: var(--brown);
}

.count-pill {
  background: var(--gold);
  border: 2px solid var(--ink);
  border-radius: 999px;
  padding: 0.3rem 1.1rem;
  font-size: 1.1rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}

.card {
  background: #fff;
  border: 3px solid var(--ink);
  border-radius: 24px;
  box-shadow: 0 10px 0 var(--ink);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease;
  cursor: pointer;
}

.card:active {
  transform: translateY(2px) scale(0.99);
}

.card:hover {
  transform: translateY(-6px);
}

.img-wrap {
  background: radial-gradient(circle at 50% 60%, rgba(255, 215, 80, 0.5), transparent 70%), var(--mustard);
  display: grid;
  place-items: center;
  padding: 1.4rem;
}

.img-wrap img {
  height: 190px;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.card:hover .img-wrap img {
  transform: scale(1.08) rotate(-3deg);
}

.quick {
  padding: 1rem 1.4rem 0;
  font-size: 1.05rem;
}

.quick-title {
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-size: 0.85rem;
  opacity: 0.6;
  margin-bottom: 0.4rem;
}

.quick ul {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 1rem;
}

.nutrition {
  margin-top: 0.5rem;
  color: var(--green);
}

footer {
  margin-top: auto;
  padding: 1rem 1.4rem 1.4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

footer h3 {
  font-size: 1.5rem;
  color: var(--maroon);
}

.buy {
  display: flex;
  align-items: center;
  gap: 0.7rem;
}

.price {
  font-family: var(--font-display);
  font-size: 1.6rem;
  color: var(--red);
}

.add {
  background: var(--red);
  color: var(--cream);
  border: 2px solid var(--ink);
  border-radius: 999px;
  padding: 0.45rem 1.1rem;
  font-size: 1.05rem;
  box-shadow: 0 4px 0 var(--ink);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.add:hover {
  transform: translateY(2px);
  box-shadow: 0 2px 0 var(--ink);
}
</style>
