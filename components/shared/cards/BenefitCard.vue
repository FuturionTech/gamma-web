<template>
  <div class="benefit-card">
    <div class="benefit-icon-wrapper mb-3">
      <i v-if="icon" :class="icon" aria-hidden="true"></i>
      <component v-else-if="svgIcon" :is="svgIcon" />
    </div>

    <h4 class="h6 fw-bold mb-2 benefit-title">{{ title }}</h4>
    <p class="benefit-desc small mb-0">{{ description }}</p>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    default: '',
  },
  svgIcon: {
    type: [Object, Function],
    default: null,
  },
  iconColor: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'success', 'warning', 'danger', 'info', 'secondary'].includes(value),
  },
})
</script>

<style scoped>
.benefit-card {
  padding: 1.25rem;
  background: var(--gn-surface-card);
  border: 1px solid var(--gn-border);
  border-radius: 12px;
  box-shadow: var(--gn-shadow-card);
  height: 100%;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.benefit-card:hover {
  border-color: var(--gn-border-accent);
  box-shadow: var(--gn-shadow-card-hover);
  transform: translateY(-2px);
}

.benefit-icon-wrapper {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: var(--gn-accent-soft-bg);
  border: 1px solid var(--gn-accent-soft-border);
  color: var(--gn-accent-text);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.15rem;
}

.benefit-title {
  color: var(--gn-ink);
  letter-spacing: -0.015em;
  font-size: 0.98rem;
  line-height: 1.35;
}

.benefit-desc {
  color: var(--gn-ink-muted);
  line-height: 1.55;
  font-size: 0.85rem;
}

@media (prefers-reduced-motion: reduce) {
  .benefit-card {
    transition: none !important;
  }

  .benefit-card:hover {
    transform: none !important;
  }
}
</style>
