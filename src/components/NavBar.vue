<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useCart } from '../store/cart.js'

const { count, state } = useCart()
const scrolled = ref(false)
const menuOpen = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 40
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="nav" :class="{ scrolled }">
    <router-link to="/" class="logo">BITE</router-link>

    <div class="right">
      <button class="cart-btn" @click="state.open = true" aria-label="Open cart">
        🍔
        <span v-if="count" class="badge">{{ count }}</span>
      </button>
      <router-link to="/menu" class="pill pill-red">BURGERS</router-link>
      <button class="pill pill-line" @click="menuOpen = !menuOpen">
        MENU
        <span class="bars" :class="{ open: menuOpen }">
          <span /><span /><span />
        </span>
      </button>
    </div>

    <transition name="menu">
      <nav v-if="menuOpen" class="dropdown">
        <router-link to="/" @click="menuOpen = false">Home</router-link>
        <router-link to="/menu" @click="menuOpen = false">Burgers</router-link>
        <router-link to="/spices" @click="menuOpen = false">Our Spices</router-link>
        <router-link to="/contact" @click="menuOpen = false">Contact</router-link>
        <p class="est">Est. 2025 — Dubai, UAE</p>
      </nav>
    </transition>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.1rem clamp(1.2rem, 3.5vw, 3rem);
  transition: background 0.3s ease, box-shadow 0.3s ease;
}

.nav.scrolled {
  background: color-mix(in srgb, var(--cream) 92%, transparent);
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 20px rgba(27, 27, 27, 0.12);
}

.logo {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 3.5vw, 3rem);
  line-height: 1;
  color: var(--red);
  z-index: 60;
}

.right {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  z-index: 60;
}

.pill {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-family: var(--font-hand);
  font-size: clamp(1.05rem, 1.4vw, 1.3rem);
  letter-spacing: 0.12em;
  padding: 0.65rem 1.6rem;
  border-radius: 999px;
  transition: transform 0.15s ease;
}

.pill:hover {
  transform: scale(1.05);
}

.pill-red {
  background: var(--red);
  color: var(--cream);
}

.pill-line {
  border: 2px solid var(--ink);
  color: var(--ink);
  background: transparent;
}

.nav.scrolled .pill-line {
  background: var(--cream);
}

.bars {
  display: inline-flex;
  flex-direction: column;
  gap: 4px;
  width: 20px;
}

.bars span {
  height: 2.5px;
  background: var(--ink);
  border-radius: 2px;
  transition: transform 0.25s ease, opacity 0.25s ease, width 0.25s ease;
}

.bars span:nth-child(2) {
  width: 70%;
}

.bars.open span:nth-child(1) {
  transform: translateY(6.5px) rotate(45deg);
}

.bars.open span:nth-child(2) {
  opacity: 0;
}

.bars.open span:nth-child(3) {
  transform: translateY(-6.5px) rotate(-45deg);
}

.cart-btn {
  position: relative;
  font-size: 1.5rem;
}

.badge {
  position: absolute;
  top: -6px;
  right: -10px;
  background: var(--red);
  color: var(--cream);
  border-radius: 999px;
  font-size: 0.75rem;
  min-width: 18px;
  height: 18px;
  display: grid;
  place-items: center;
  padding: 0 4px;
}

.dropdown {
  position: absolute;
  top: calc(100% + 0.4rem);
  right: clamp(1.2rem, 3.5vw, 3rem);
  width: min(320px, 91vw);
  background: var(--red);
  border-radius: 18px;
  padding: 1.6rem 1.8rem;
  box-shadow: 0 14px 44px rgba(27, 27, 27, 0.28);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  transform-origin: 100% 0%;
  z-index: 55;
}

.dropdown a {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 2.4vw, 2.3rem);
  line-height: 1.1;
  text-transform: uppercase;
  color: var(--cream);
  transition: color 0.2s ease, transform 0.2s ease;
  width: fit-content;
}

.dropdown a:hover {
  color: var(--mustard);
  transform: scale(1.05);
}

.dropdown .est {
  margin-top: 1rem;
  padding-top: 0.9rem;
  border-top: 1px solid rgba(245, 227, 205, 0.25);
  color: rgba(245, 227, 205, 0.85);
  font-size: 0.95rem;
  text-transform: uppercase;
  letter-spacing: 0.2em;
}

.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: scale(0.3);
}
</style>
