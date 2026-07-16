import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { onMounted, onBeforeUnmount } from 'vue'

gsap.registerPlugin(ScrollTrigger)

// phone browsers collapse/expand their URL bar while scrolling, firing
// resize events — refreshing every ScrollTrigger mid-scroll makes pinned
// and scrubbed elements visibly jump. Ignore those resizes on touch.
ScrollTrigger.config({ ignoreMobileResize: true })

let lenis = null

/* intro gating: pages wait for the preloader only on the very first load */
export const intro = { done: false }

export function introDelay(firstLoad = 1.6) {
  return intro.done ? 0.15 : firstLoad
}

export function initLenis() {
  if (lenis) return lenis
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
  return lenis
}

export function getLenis() {
  return lenis
}

/* Split an element's text into word spans for staggered reveals */
export function splitWords(el) {
  if (!el || el.dataset.split) return
  el.dataset.split = '1'
  const words = el.textContent.trim().split(/\s+/)
  el.innerHTML = words
    .map((w) => `<span class="rev-word"><span>${w}</span></span>`)
    .join(' ')
}

/* Register a GSAP context scoped to a component root, auto-cleaned on unmount */
export function useGsap(fn, rootRef) {
  let ctx
  onMounted(() => {
    ctx = gsap.context(fn, rootRef?.value)
    ScrollTrigger.refresh()
  })
  onBeforeUnmount(() => ctx && ctx.revert())
}

export { gsap, ScrollTrigger }
