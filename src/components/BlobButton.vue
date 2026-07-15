<script setup>
defineProps({
  to: { type: String, default: '/menu' },
  label: { type: String, default: 'Order Now' },
})
</script>

<template>
  <router-link :to="to" class="blob-btn">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      viewBox="-10 -10 602 475"
      preserveAspectRatio="none"
      class="blob-svg"
      aria-hidden="true"
    >
      <path
        stroke="#ffffff"
        stroke-width="10"
        fill="#F91914"
        d="M310.777 0.20434C424.154 2.91791 540.733 50.9739 574.176 159.34C606.479 264.014 533.962 365.999 442.064 425.623C364.995 475.626 270.863 455.893 193.524 406.309C93.8313 342.395 -27.3608 259.503 5.48889 145.729C40.0621 25.9857 186.179 -2.77783 310.777 0.20434Z"
        class="blob-path"
      />
    </svg>
    <span class="blob-label">{{ label }}</span>
  </router-link>
</template>

<style scoped>
.blob-btn {
  position: relative;
  display: block;
  width: fit-content;
  cursor: pointer;
  user-select: none;
  transition: transform 0.2s ease;
}

.blob-btn:hover {
  transform: scale(1.05) rotate(-2deg);
}

.blob-btn:hover .blob-path {
  fill: #1b1b1b;
}

.blob-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

.blob-path {
  transition: fill 0.2s ease;
}

.blob-label {
  position: relative;
  z-index: 1;
  display: inline-block;
  color: #fff;
  font-family: var(--font-hand);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-size: clamp(1.3rem, 2vw, 1.8rem);
  padding: clamp(1rem, 1.5vw, 1.6rem) clamp(2.6rem, 4vw, 4.2rem);
}
</style>
