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
      <i class="bi bi-arrow-up scroll-arrow" aria-hidden="true"></i>
      <span class="scroll-progress-track" aria-hidden="true">
        <span class="scroll-progress-bar" :style="{ width: `${scrollProgress}%` }"></span>
      </span>
    </button>
  </transition>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const isVisible = ref(false)
const scrollProgress = ref(0)
const scrollThreshold = 320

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
  bottom: max(1rem, env(safe-area-inset-bottom, 0px));
  right: 1rem;
  width: 44px;
  height: 44px;
  padding: 0;
  background: #101626;
  border: 1px solid rgba(167, 139, 250, 0.4);
  border-radius: 8px;
  color: #f8fafc;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
  cursor: pointer;
  z-index: 1040;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

@media (min-width: 768px) {
  .scroll-to-top-btn {
    bottom: 1.75rem;
    right: 1.75rem;
  }
}

.scroll-arrow {
  position: relative;
  z-index: 2;
  font-size: 1.15rem;
  line-height: 1;
}

.scroll-progress-track {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3px;
  background: rgba(255, 255, 255, 0.08);
}

.scroll-progress-bar {
  display: block;
  height: 100%;
  background: #8b5cf6;
  transition: width 0.12s linear;
}

.scroll-to-top-btn:hover {
  background: #7c3aed;
  border-color: #7c3aed;
  color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(124, 58, 237, 0.35);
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
  transform: translateY(8px);
}

@media (prefers-reduced-motion: reduce) {
  .scroll-to-top-btn,
  .scroll-to-top-fade-enter-active,
  .scroll-to-top-fade-leave-active,
  .scroll-progress-bar {
    transition: none !important;
  }
}
</style>
