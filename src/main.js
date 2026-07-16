import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import HomeView from './views/HomeView.vue'
import MenuView from './views/MenuView.vue'
import SpicesView from './views/SpicesView.vue'
import ContactView from './views/ContactView.vue'
import { getLenis } from './composables/useScroll.js'
import './style.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/menu', component: MenuView },
    { path: '/spices', component: SpicesView },
    { path: '/contact', component: ContactView },
  ],
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash }
    // jump Lenis too — a native scroll alone leaves its internal position
    // (and every ScrollTrigger scrub) stuck at the previous page's scroll
    getLenis()?.scrollTo(0, { immediate: true, force: true })
    return { top: 0 }
  },
})

createApp(App).use(router).mount('#app')
