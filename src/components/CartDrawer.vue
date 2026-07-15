<script setup>
import { ref } from 'vue'
import { useCart } from '../store/cart.js'
import CheckoutModal from './CheckoutModal.vue'

const { state, count, total, remove, setQty } = useCart()
const payOpen = ref(false)

function checkout() {
  payOpen.value = true
}

function onPaid() {
  payOpen.value = false
  state.items.splice(0)
  state.open = false
}
</script>

<template>
  <Teleport to="body">
    <transition name="fade">
      <div v-if="state.open" class="overlay" @click="state.open = false" />
    </transition>

    <transition name="slide">
      <aside v-if="state.open" class="drawer">
        <header>
          <h3>Your cart <span class="count">{{ count }}</span></h3>
          <button class="close" @click="state.open = false">✕</button>
        </header>

        <div v-if="!state.items.length" class="empty">
          <img src="/img/fries.webp" alt="" />
          <p>Hungry? Add items to start your order.</p>
        </div>

        <ul v-else class="items">
          <li v-for="i in state.items" :key="i.id">
            <img :src="i.img" :alt="i.name" />
            <div class="info">
              <p class="name">{{ i.name }}</p>
              <p class="price">${{ (i.price * i.qty).toFixed(2) }}</p>
            </div>
            <div class="qty">
              <button @click="setQty(i.id, i.qty - 1)">−</button>
              <span>{{ i.qty }}</span>
              <button @click="setQty(i.id, i.qty + 1)">+</button>
            </div>
            <button class="rm" @click="remove(i.id)">✕</button>
          </li>
        </ul>

        <footer v-if="state.items.length">
          <p class="total">Total: <strong>${{ total.toFixed(2) }}</strong></p>
          <button class="btn-order checkout" @click="checkout">Checkout</button>
        </footer>
      </aside>
    </transition>

    <CheckoutModal :open="payOpen" :total="total" @close="payOpen = false" @paid="onPaid" />
  </Teleport>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(27, 27, 27, 0.5);
  z-index: 90;
}

.drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(420px, 92vw);
  background: var(--cream);
  z-index: 95;
  display: flex;
  flex-direction: column;
  padding: 1.4rem;
  box-shadow: -12px 0 40px rgba(27, 27, 27, 0.3);
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.2rem;
}

h3 {
  font-size: 2rem;
  color: var(--red);
}

.count {
  font-family: var(--font-hand);
  background: var(--gold);
  border-radius: 999px;
  padding: 0.1em 0.6em;
  font-size: 1.1rem;
  color: var(--ink);
  vertical-align: middle;
}

.close {
  font-size: 1.4rem;
}

.empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  opacity: 0.8;
  font-size: 1.25rem;
}

.empty img {
  width: 110px;
}

.items {
  list-style: none;
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.items li {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  background: #fff;
  border: 2px solid var(--ink);
  border-radius: 14px;
  padding: 0.6rem;
}

.items img {
  width: 56px;
  height: 56px;
  object-fit: contain;
}

.info {
  flex: 1;
}

.name {
  font-size: 1.15rem;
}

.price {
  color: var(--red);
  font-size: 1.05rem;
}

.qty {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.qty button {
  width: 26px;
  height: 26px;
  border-radius: 999px;
  background: var(--gold);
  border: 2px solid var(--ink);
  font-size: 1rem;
  line-height: 1;
}

.rm {
  opacity: 0.5;
}

footer {
  border-top: 3px dashed var(--ink);
  padding-top: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.total {
  font-size: 1.4rem;
}

.checkout {
  justify-content: center;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.35s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}
</style>
