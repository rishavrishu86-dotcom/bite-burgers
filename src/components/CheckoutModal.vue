<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  total: { type: Number, default: 0 },
})
const emit = defineEmits(['close', 'paid'])

const step = ref('form') // form | processing | success
const email = ref('')
const cardName = ref('')
const cardNumber = ref('')
const expiry = ref('')
const cvc = ref('')

watch(
  () => props.open,
  (v) => {
    if (v) step.value = 'form'
  }
)

function formatCard(e) {
  const digits = e.target.value.replace(/\D/g, '').slice(0, 16)
  cardNumber.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ')
}

function formatExpiry(e) {
  const digits = e.target.value.replace(/\D/g, '').slice(0, 4)
  expiry.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
}

function formatCvc(e) {
  cvc.value = e.target.value.replace(/\D/g, '').slice(0, 4)
}

function pay() {
  step.value = 'processing'
  setTimeout(() => {
    step.value = 'success'
    setTimeout(() => {
      emit('paid')
      email.value = cardName.value = cardNumber.value = expiry.value = cvc.value = ''
    }, 1600)
  }, 1500)
}
</script>

<template>
  <Teleport to="body">
    <transition name="fade">
      <div v-if="open" class="pay-overlay" @click.self="step === 'form' && emit('close')">
        <div class="pay-card">
          <header>
            <span class="brand">BITE</span>
            <span class="demo-pill">DEMO MODE — no real charge</span>
            <button v-if="step === 'form'" class="close" @click="emit('close')">✕</button>
          </header>

          <!-- card form -->
          <form v-if="step === 'form'" class="pay-form" @submit.prevent="pay">
            <label>
              Email
              <input v-model="email" type="email" placeholder="you@email.com" required />
            </label>

            <label>
              Card information
              <div class="card-box">
                <div class="card-row">
                  <input
                    :value="cardNumber"
                    inputmode="numeric"
                    placeholder="1234 1234 1234 1234"
                    required
                    @input="formatCard"
                  />
                  <span class="brands">💳</span>
                </div>
                <div class="card-split">
                  <input
                    :value="expiry"
                    inputmode="numeric"
                    placeholder="MM / YY"
                    required
                    @input="formatExpiry"
                  />
                  <input
                    :value="cvc"
                    inputmode="numeric"
                    placeholder="CVC"
                    required
                    @input="formatCvc"
                  />
                </div>
              </div>
            </label>

            <label>
              Name on card
              <input v-model="cardName" type="text" placeholder="Full name" required />
            </label>

            <button class="pay-btn" type="submit">Pay ${{ total.toFixed(2) }}</button>
            <p class="fine">Powered by a pretend payment gateway — swap in real Stripe keys later.</p>
          </form>

          <!-- processing -->
          <div v-else-if="step === 'processing'" class="pay-state">
            <span class="spinner" />
            <p>Processing payment…</p>
          </div>

          <!-- success -->
          <div v-else class="pay-state">
            <span class="check">✓</span>
            <p class="big">Payment successful!</p>
            <p>Your burgers are hitting the flat-top 🍔</p>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
.pay-overlay {
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(27, 27, 27, 0.55);
  display: grid;
  place-items: center;
  padding: 1rem;
}

.pay-card {
  width: min(440px, 94vw);
  background: #fff;
  border: 3px solid var(--ink);
  border-radius: 22px;
  box-shadow: 0 12px 0 var(--ink);
  padding: 1.5rem 1.6rem 1.6rem;
}

header {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-bottom: 1.2rem;
}

.brand {
  font-family: var(--font-display);
  font-size: 1.7rem;
  color: var(--red);
}

.demo-pill {
  background: var(--gold);
  border: 2px solid var(--ink);
  border-radius: 999px;
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  padding: 0.2rem 0.7rem;
  white-space: nowrap;
}

.close {
  margin-left: auto;
  font-size: 1.1rem;
  opacity: 0.6;
}

.pay-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

label {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 1.05rem;
  letter-spacing: 0.04em;
}

input {
  font-family: var(--font-hand);
  font-size: 1.1rem;
  padding: 0.7rem 0.9rem;
  border: 2px solid var(--ink);
  border-radius: 12px;
  background: var(--cream);
  outline: none;
  width: 100%;
}

input:focus {
  border-color: var(--red);
}

.card-box {
  border: 2px solid var(--ink);
  border-radius: 12px;
  overflow: hidden;
}

.card-box input {
  border: none;
  border-radius: 0;
  background: var(--cream);
}

.card-row {
  position: relative;
  border-bottom: 2px solid var(--ink);
}

.brands {
  position: absolute;
  right: 0.8rem;
  top: 50%;
  translate: 0 -50%;
}

.card-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.card-split input:first-child {
  border-right: 2px solid var(--ink);
}

.pay-btn {
  background: var(--red);
  color: #fff;
  font-family: var(--font-hand);
  font-size: 1.25rem;
  letter-spacing: 0.06em;
  padding: 0.85rem;
  border-radius: 999px;
  border: 2px solid var(--ink);
  box-shadow: 0 5px 0 var(--ink);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.pay-btn:hover {
  transform: translateY(2px);
  box-shadow: 0 3px 0 var(--ink);
}

.fine {
  font-size: 0.85rem;
  text-align: center;
  opacity: 0.55;
}

.pay-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.8rem;
  padding: 2.2rem 0 1.6rem;
  text-align: center;
  font-size: 1.15rem;
}

.spinner {
  width: 44px;
  height: 44px;
  border-radius: 999px;
  border: 4px solid rgba(27, 27, 27, 0.15);
  border-top-color: var(--red);
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.check {
  width: 54px;
  height: 54px;
  border-radius: 999px;
  background: var(--green);
  color: #fff;
  font-size: 1.8rem;
  display: grid;
  place-items: center;
  border: 3px solid var(--ink);
}

.big {
  font-size: 1.45rem;
  color: var(--green);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
