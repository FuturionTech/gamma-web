<template>
  <NuxtLink
    v-if="link"
    :to="link"
    class="industry-card industry-card-linkable card h-100 p-4 rounded-4 shadow-sm text-decoration-none"
  >
    <div class="d-flex flex-column h-100">
      <div class="industry-icon-wrapper mb-3" :class="iconBgClass">
        <i v-if="icon" :class="`${icon} ${iconColorClass}`" aria-hidden="true"></i>
        <component v-else-if="svgIcon" :is="svgIcon" />
      </div>

      <h4 class="h5 fw-bold mb-3 industry-title">{{ title }}</h4>
      <p class="text-muted mb-4">{{ description }}</p>

      <span class="industry-link-label fw-semibold d-inline-flex align-items-center mt-auto">
        <span>{{ linkText || $t('industries.exploreLabel') }}</span>
        <i class="bi bi-arrow-right ms-2 industry-arrow" aria-hidden="true"></i>
      </span>
    </div>
  </NuxtLink>

  <div v-else class="industry-card card h-100 p-4 rounded-4 shadow-sm">
    <div class="d-flex flex-column h-100">
      <div class="industry-icon-wrapper mb-3" :class="iconBgClass">
        <i v-if="icon" :class="`${icon} ${iconColorClass}`" aria-hidden="true"></i>
        <component v-else-if="svgIcon" :is="svgIcon" />
      </div>

      <h4 class="h5 fw-bold mb-3 industry-title">{{ title }}</h4>
      <p class="text-muted mb-0">{{ description }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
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

const iconBgClass = computed(() => `bg-${props.iconColor} bg-opacity-10`)
const iconColorClass = computed(() => `text-${props.iconColor}`)
</script>

<style scoped>
.industry-card {
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  border: 1px solid #e2e8f0;
  cursor: default;
  display: flex;
  flex-direction: column;
}

.industry-card-linkable {
  cursor: pointer;
}

.industry-card-linkable:hover {
  transform: translateY(-4px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08) !important;
  border-color: rgba(124, 58, 237, 0.35);
}

.industry-title {
  color: var(--bs-heading-color, #0f172a);
}

.industry-icon-wrapper {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
  flex-shrink: 0;
  transition: transform 0.25s ease;
}

.industry-card-linkable:hover .industry-icon-wrapper {
  transform: scale(1.06);
}

.industry-link-label {
  color: #7c3aed;
  font-size: 0.875rem;
  min-height: 24px;
}

.industry-arrow {
  transition: transform 0.2s ease;
}

.industry-card-linkable:hover .industry-arrow {
  transform: translateX(4px);
}

[data-bs-theme="dark"] .industry-card {
  background: rgba(255, 255, 255, 0.04) !important;
  border: 1px solid rgba(255, 255, 255, 0.09) !important;
}

[data-bs-theme="dark"] .industry-card-linkable:hover {
  box-shadow: 0 15px 30px rgba(139, 92, 246, 0.16) !important;
  border-color: rgba(139, 92, 246, 0.45) !important;
}

[data-bs-theme="dark"] .industry-title {
  color: #ffffff !important;
}

[data-bs-theme="dark"] .industry-card .text-muted {
  color: rgba(255, 255, 255, 0.74) !important;
}

[data-bs-theme="dark"] .industry-link-label {
  color: #a78bfa;
}

.industry-card:focus-visible {
  outline: 2px solid #8b5cf6;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .industry-card,
  .industry-icon-wrapper,
  .industry-arrow {
    transition: none !important;
  }
}
</style>
