<script setup>
import { ref, onUnmounted } from 'vue'

const active = ref(false)
let timeout
function climb() {
  active.value = true
  clearTimeout(timeout)
  timeout = setTimeout(() => { active.value = false }, 6500)
}
onUnmounted(() => clearTimeout(timeout))
</script>

<template>
  <h1>
    <button class="signature" :class="{ active }" @pointerenter="climb" @click="climb" @focus="climb">
      Zehao<span>.</span>L
      <svg aria-hidden="true" viewBox="0 0 64 140" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round">
        <path class="ladder" d="M4 134L30 39 M19 134L45 39 M7 122h15 M11 109h15 M14 96h15 M18 83h15 M21 70h15 M25 57h15 M28 44h15"/>
        <g class="person">
          <circle cx="34" cy="13" r="6" fill="currentColor"/>
          <path d="M33 21Q28 29 31 37" stroke-width="8"/>
          <path d="M31 23l-10 3 -3 -9 M34 23l7 -3 3 -11" class="arms"/>
          <path class="scarf" d="M36 19q-9 -3 -13 0l-9 -4" stroke-width="4"/>
          <g class="steps" stroke-width="3">
            <path d="M31 37l-8 6 -1 12h4"/>
            <path d="M32 37l8 6 -2 12h4"/>
          </g>
          <g class="sit" stroke-width="3">
            <path d="M31 37l10 2M31 37l18 1M32 23l-6 10 -5 4M34 23l5 8 6 3" />
            <path d="M41 39v13h4"/>
            <path d="M49 38v13h4"/>
          </g>
        </g>
      </svg>
    </button>
  </h1>
</template>

<style scoped>
h1 { margin: 0; font: bold clamp(58px, 7vw, 82px)/1 'Times New Roman', serif }
.signature { position: relative; font: inherit; letter-spacing: -.04em; color: inherit }
span, .scarf { color: var(--accent) }
svg { pointer-events: none; position: absolute; bottom: .15em; left: -.06em; width: .45em; opacity: 0; transition: opacity .3s }
.active svg { opacity: 1 }
.active .ladder { animation: hide .4s 1.65s forwards }
.active .person { animation: climb 1.6s ease-in-out both }
.active .arms, .active .steps { animation: hide .08s 1.45s forwards }
.sit { opacity: 0 }
.active .sit { animation: show .08s 1.45s forwards }
.active .steps path, .active .sit path:nth-child(n+2) { transform-box: fill-box; transform-origin: top center; animation: swing .26s ease-in-out infinite alternate }
.active .sit path:nth-child(n+2) { animation-duration: .64s }
.active .steps path:last-child, .active .sit path:last-child { animation-direction: alternate-reverse }
@keyframes climb {
  from { transform: translate(-17px, 77px) }
  25% { transform: translate(-12px, 59px) }
  50% { transform: translate(-5px, 37px) }
  85% { transform: translate(4px, -4px) }
  to { transform: translate(8px, 2px) }
}
@keyframes swing { from { transform: rotate(-32deg) } to { transform: rotate(24deg) } }
@keyframes hide { to { opacity: 0 } }
@keyframes show { to { opacity: 1 } }
@media (max-width: 740px) { h1 { font-size: min(16vw, 68px) } }
@media (prefers-reduced-motion: reduce) {
  .active svg * { animation: none !important }
  .ladder, .arms, .steps { display: none }
  .sit { opacity: 1 }
}
</style>
