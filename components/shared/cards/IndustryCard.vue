<template>
  <NuxtLink
    v-if="link"
    :to="link"
    class="industry-card industry-card-linkable h-100 text-decoration-none"
  >
    <div class="d-flex flex-column h-100">
      <div class="d-flex align-items-start justify-content-between mb-3">
        <div class="industry-icon-wrapper">
          <i v-if="icon" :class="icon" aria-hidden="true"></i>
          <component v-else-if="svgIcon" :is="svgIcon" />
        </div>
        <i class="bi bi-arrow-up-right industry-corner-arrow" aria-hidden="true"></i>
      </div>

      <h4 class="h5 fw-bold mb-2 industry-title">{{ title }}</h4>
      <p class="industry-desc mb-4">{{ description }}</p>

      <div class="industry-footer mt-auto pt-3">
        <span class="industry-link-label fw-semibold d-inline-flex align-items-center">
          <span>{{ linkText || $t('industries.exploreLabel') }}</span>
          <i class="bi bi-arrow-right ms-2 industry-arrow" aria-hidden="true"></i>
        </span>
      </div>
    </div>
  </NuxtLink>

  <div v-else class="industry-card h-100">
    <div class="d-flex flex-column h-100">
      <div class="industry-icon-wrapper mb-3">
        <i v-if="icon" :class="icon" aria-hidden="true"></i>
        <component v-else-if="svgIcon" :is="svgIcon" />
      </div>

      <h4 class="h5 fw-bold mb-2 industry-title">{{ title }}</h4>
      <p class="industry-desc mb-0">{{ description }}</p>
    </div>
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
  link: {
    type: String,
    default: '',
  },
  linkText: {
    type: String,
    default: '',
  },
  iconColor: {
    type: String,
    default: 'primary',
    validator: (value) =>
      ['primary', 'success', 'warning', 'danger', 'info', 'secondary', 'dark'].includes(value),
  },
})
</script>

<style scoped>
.industry-card {
  background: var(--gn-surface-card);
  border: 1px solid var(--gn-border);
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: var(--gn-shadow-card);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  cursor: default;
  display: flex;
  flex-direction: column;
}

.industry-card-linkable {
  cursor: pointer;
}

.industry-card-linkable:hover {
  transform: translateY(-2px);
  box-shadow: var(--gn-shadow-card-hover);
  border-color: var(--gn-border-accent);
}

.industry-title {
  color: var(--gn-ink);
  letter-spacing: -0.02em;
}

.industry-desc {
  color: var(--gn-ink-muted);
  font-size: 0.92rem;
  line-height: 1.6;
}

.industry-icon-wrapper {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: var(--gn-accent-soft-bg);
  border: 1px solid var(--gn-accent-soft-border);
  color: var(--gn-accent-text);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  flex-shrink: 0;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.industry-card-linkable:hover .industry-icon-wrapper {
  background: var(--gn-accent);
  border-color: var(--gn-accent);
  color: #ffffff;
}

.industry-corner-arrow {
  font-size: 0.95rem;
  color: var(--gn-ink-subtle);
  transition: color 0.2s ease, transform 0.2s ease;
}

.industry-card-linkable:hover .industry-corner-arrow {
  color: var(--gn-accent-text);
  transform: translate(2px, -2px);
}

.industry-footer {
  border-top: 1px solid var(--gn-border);
}

.industry-link-label {
  color: var(--gn-accent-text);
  font-size: 0.84rem;
  min-height: 24px;
}

.industry-arrow {
  transition: transform 0.2s ease;
}

.industry-card-linkable:hover .industry-arrow {
  transform: translateX(3px);
}

.industry-card:focus-visible {
  outline: 2px solid #8b5cf6;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .industry-card,
  .industry-icon-wrapper,
  .industry-corner-arrow,
  .industry-arrow {
    transition: none !important;
  }

  .industry-card-linkable:hover {
    transform: none !important;
  }
}
</style>
