import { reactive, computed } from 'vue'

const state = reactive({
  items: [], // { id, name, price, img, qty }
  open: false,
})

export function useCart() {
  const count = computed(() => state.items.reduce((n, i) => n + i.qty, 0))
  const total = computed(() =>
    state.items.reduce((n, i) => n + i.qty * i.price, 0)
  )

  function add(item) {
    const found = state.items.find((i) => i.id === item.id)
    if (found) found.qty++
    else state.items.push({ ...item, qty: 1 })
  }

  function remove(id) {
    const idx = state.items.findIndex((i) => i.id === id)
    if (idx > -1) state.items.splice(idx, 1)
  }

  function setQty(id, qty) {
    const item = state.items.find((i) => i.id === id)
    if (!item) return
    item.qty = Math.max(0, qty)
    if (item.qty === 0) remove(id)
  }

  return { state, count, total, add, remove, setQty }
}
