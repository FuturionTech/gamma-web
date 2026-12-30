<template>
  <div class="d-flex align-items-center justify-content-center">
    <NuxtLink class="navbar-brand pe-sm-3" to="/">
      <span class="logo-wrapper flex-shrink-0 me-2 position-relative d-inline-flex align-items-center">
        <span class="logo-text">
          <span class="fw-bold fs-3 logo-gamma">Gamma</span>
          <span class="fw-light fs-3 logo-neutral">Neutral</span>
          <span class="fw-light fs-4 logo-consulting">Consulting</span>
        </span>
      </span>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
defineProps({
  theme: {
    type: String,
    default: 'dark',
  },
})
</script>

<style scoped>
.logo-text {
  font-family: 'Arial', sans-serif;
  letter-spacing: -1px;
  display: inline-flex;
  align-items: baseline;
}

.logo-gamma {
  color: #ffffff;
}

.logo-neutral {
  color: rgba(255, 255, 255, 0.82);
}

.logo-consulting {
  color: #a78bfa;
  margin-left: 0.35rem;
  letter-spacing: 0;
  font-weight: 500 !important;
}

@media (max-width: 991px) {
  .logo-consulting {
    font-size: 1.15rem !important;
  }
}

@media (max-width: 768px) {
  .logo-text .fs-3 {
    font-size: 1.4rem !important;
  }
  .logo-consulting {
    font-size: 1rem !important;
    margin-left: 0.25rem;
  }
}

@media (max-width: 576px) {
  .logo-text .fs-3 {
    font-size: 1.1rem !important;
  }
  .logo-consulting {
    font-size: 0.85rem !important;
  }
}
</style>
