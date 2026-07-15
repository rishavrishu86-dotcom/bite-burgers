<script setup>
import { ref, onMounted } from 'vue'
import Preloader from './components/Preloader.vue'
import NavBar from './components/NavBar.vue'
import FooterSection from './components/FooterSection.vue'
import CartDrawer from './components/CartDrawer.vue'
import CursorTrail from './components/CursorTrail.vue'
import { initLenis } from './composables/useScroll.js'

const loaded = ref(false)

onMounted(() => {
  initLenis()
})
</script>

<template>
  <Preloader @done="loaded = true" />
  <CursorTrail />
  <NavBar />
  <main :class="{ ready: loaded }">
    <router-view />
  </main>
  <FooterSection />
  <CartDrawer />
</template>

<style scoped>
main {
  min-height: 100vh;
}
</style>
