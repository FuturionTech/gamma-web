<template>
  <transition name="scroll-to-top-fade">
    <button
      v-if="isVisible"
      @click="scrollToTop"
      class="scroll-to-top-btn"
      type="button"
      aria-label="Scroll to top"
      :title="`${Math.round(scrollProgress)}% scrolled`"
    >
      <svg class="progress-ring" viewBox="0 0 48 48" aria-hidden="true">
        <circle
          class="progress-ring-bg"
          stroke-width="2"
          fill="transparent"
          r="22"
          cx="24"
          cy="24"
        />
        <circle
          class="progress-ring-fill"
          :style="{ strokeDasharray: `${scrollProgress * 1.382} 138.2` }"
          stroke-width="2"
          fill="transparent"
          r="22"
          cx="24"
          cy="24"
        />
      </svg>
      <i class="bi bi-arrow-up-short scroll-arrow" aria-hidden="true"></i>
    </button>
  </transition>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const isVisible = ref(false)
const scrollProgress = ref(0)
const scrollThreshold = 300

let ticking = false
const checkScroll = () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const scrollTop = window.scrollY
      const docHeight = Math.max(
        document.documentElement.scrollHeight - document.documentElement.clientHeight,
        1,
      )

      isVisible.value = scrollTop > scrollThreshold
      scrollProgress.value = Math.min(Math.max((scrollTop / docHeight) * 100, 0), 100)
      ticking = false
    })
    ticking = true
  }
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', checkScroll, { passive: true })
  checkScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', checkScroll)
})
</script>

<style scoped>
.scroll-to-top-btn {
  position: fixed;
  bottom: max(1.25rem, calc(env(safe-area-inset-bottom, 0px) + 0.75rem));
  right: 1.25rem;
  width: 44px;
  height: 44px;
  padding: 0;
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  border: none;
  border-radius: 50%;
  color: #ffffff;
  font-size: 1.5rem;
  box-shadow: 0 4px 18px rgba(124, 58, 237, 0.35), 0 2px 8px rgba(0, 0, 0, 0.2);
  cursor: pointer;
  z-index: 1040;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
}

@media (min-width: 768px) {
  .scroll-to-top-btn {
    bottom: 2rem;
    right: 2rem;
    width: 48px;
    height: 48px;
  }
}

.progress-ring {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
  pointer-events: none;
}

.progress-ring-bg {
  stroke: rgba(255, 255, 255, 0.22);
}

.progress-ring-fill {
  stroke: #ffffff;
  stroke-linecap: round;
  transition: stroke-dasharray 0.15s ease;
}

.scroll-arrow {
  position: relative;
  z-index: 2;
  font-size: 1.5rem;
  line-height: 1;
}

.scroll-to-top-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 22px rgba(124, 58, 237, 0.45);
}

.scroll-to-top-btn:focus-visible {
  outline: 2px solid #c4b5fd;
  outline-offset: 2px;
}

.scroll-to-top-fade-enter-active,
.scroll-to-top-fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.scroll-to-top-fade-enter-from,
.scroll-to-top-fade-leave-to {
  opacity: 0;
  transform: translateY(12px) scale(0.9);
}

@media (prefers-reduced-motion: reduce) {
  .scroll-to-top-btn,
  .scroll-to-top-fade-enter-active,
  .scroll-to-top-fade-leave-active,
  .progress-ring-fill {
    transition: none !important;
  }
}
</style>
