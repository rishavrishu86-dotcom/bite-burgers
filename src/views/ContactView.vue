<script setup>
import { ref } from 'vue'
import { useGsap, gsap, splitWords, introDelay } from '../composables/useScroll.js'
import CtaSection from '../components/CtaSection.vue'

const root = ref(null)
const sent = ref(false)
const form = ref({ name: '', email: '', message: '' })

function submit() {
  sent.value = true
  setTimeout(() => {
    sent.value = false
    form.value = { name: '', email: '', message: '' }
  }, 2500)
}

useGsap(() => {
  const q = gsap.utils.selector(root.value)
  const h = q('h1')[0]
  splitWords(h)
  gsap.to(h.querySelectorAll('.rev-word > span'), {
    y: 0,
    stagger: 0.08,
    duration: 1,
    ease: 'power4.out',
    delay: introDelay(1.2),
  })
  gsap.from(q('.contact-card'), {
    y: 80,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    delay: introDelay(1.2) + 0.4,
  })
  gsap.from(q('.selfie'), {
    x: 120,
    rotate: 10,
    opacity: 0,
    duration: 0.9,
    ease: 'back.out(1.4)',
    delay: introDelay(1.2) + 0.5,
  })
}, root)
</script>

<template>
  <div ref="root">
    <section class="contact">
      <p class="eyebrow">SAY HELLO</p>
      <h1>GOT A CRAVING? LET'S TALK</h1>

      <div class="contact-grid">
        <form class="contact-card" @submit.prevent="submit">
          <label>
            Name
            <input v-model="form.name" type="text" placeholder="Your name" required />
          </label>
          <label>
            Email
            <input v-model="form.email" type="email" placeholder="you@email.com" required />
          </label>
          <label>
            Message
            <textarea v-model="form.message" rows="5" placeholder="Tell us what you're craving..." required />
          </label>
          <button class="btn-order" type="submit">
            {{ sent ? 'Sent! We\'ll be in touch 🍔' : 'SEND CRAVING' }}
          </button>
        </form>

        <img class="selfie" src="/img/burgerselfie.webp" alt="Burger selfie" />
      </div>
    </section>

    <CtaSection />
  </div>
</template>

<style scoped>
.contact {
  padding: clamp(9rem, 16vw, 12rem) clamp(1.2rem, 5vw, 4rem) clamp(4rem, 8vw, 6rem);
  text-align: center;
  background: radial-gradient(circle at 70% 20%, rgba(255, 215, 80, 0.3), transparent 50%), var(--cream);
  overflow: hidden;
}

h1 {
  font-size: clamp(2.8rem, 8vw, 7rem);
  color: var(--red);
  -webkit-text-stroke: 2px var(--ink);
  max-width: 14ch;
  margin: 0.5rem auto 3rem;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: clamp(2rem, 5vw, 4rem);
  align-items: center;
  max-width: 1200px;
  margin-inline: auto;
  text-align: left;
}

.contact-card {
  background: #fff;
  border: 3px solid var(--ink);
  border-radius: 26px;
  box-shadow: 0 10px 0 var(--ink);
  padding: clamp(1.6rem, 3vw, 2.6rem);
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

label {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  font-size: 1.15rem;
  letter-spacing: 0.05em;
}

input,
textarea {
  font-family: var(--font-hand);
  font-size: 1.15rem;
  padding: 0.8rem 1rem;
  border: 2px solid var(--ink);
  border-radius: 14px;
  background: var(--cream);
  outline: none;
  resize: vertical;
}

input:focus,
textarea:focus {
  border-color: var(--red);
}

.btn-order {
  justify-content: center;
}

.selfie {
  max-width: min(420px, 80vw);
  margin-inline: auto;
  filter: drop-shadow(0 24px 34px rgba(27, 27, 27, 0.28));
}

@media (max-width: 820px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
}
</style>
