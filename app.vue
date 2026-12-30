<template>
  <div class="app-shell">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>

    <!-- Development Performance Monitor -->
    <SectionPerformanceMonitor />

    <!-- Single Scroll to Top Button -->
    <ScrollToTop />
  </div>
</template>

<script setup>
// Icon stylesheets are loaded globally via nuxt.config.ts head.link
</script>

<style>
/* Single root vertical scroll container: never set overflow-x: hidden on both html and body */
html {
  overflow-x: clip;
  min-height: 100%;
  background-color: #080b12;
}

body {
  margin: 0;
  min-height: 100%;
  overflow-x: clip;
  overflow-y: visible;
  display: block;
}

/* Sticky footer flex chain scoped inside #__nuxt -> .app-shell */
#__nuxt,
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
}

.app-shell {
  background-color: var(--gn-surface-page, #ffffff);
}

/* Page transition — smooth fade + subtle slide */
.page-enter-active,
.page-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (prefers-reduced-motion: reduce) {
  .page-enter-active,
  .page-leave-active {
    transition: none !important;
  }
}
</style>
