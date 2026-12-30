<template>
  <div class="process-step-card h-100">
    <!-- Top Row: Mono Index Badge -->
    <div class="d-flex align-items-center justify-content-between mb-3">
      <div class="step-number-wrapper">
        <span class="gn-mono-index">{{ formattedStep }}</span>
      </div>
      <i v-if="icon" :class="`${icon} step-icon`" aria-hidden="true"></i>
      <component v-else-if="svgIcon" :is="svgIcon" />
    </div>

    <!-- Title -->
    <h4 class="h5 fw-bold mb-2 step-title">{{ title }}</h4>

    <!-- Description -->
    <p class="step-desc small mb-3">{{ description }}</p>

    <!-- Sub-items/Features (optional) -->
    <ul v-if="items && items.length > 0" class="list-unstyled mb-0 small step-items mt-auto pt-3">
      <li
        class="d-flex align-items-start mb-2"
        v-for="(item, idx) in items"
        :key="idx"
      >
        <i class="bi bi-check2 step-check me-2 flex-shrink-0 mt-1" aria-hidden="true"></i>
        <span>{{ item }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  stepNumber: {
    type: [String, Number],
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  items: {
    type: Array,
    default: () => [],
  },
  icon: {
    type: String,
    default: '',
  },
  svgIcon: {
    type: [Object, Function],
    default: null,
  },
  badgeColor: {
    type: String,
    default: 'gradient',
    validator: (value) => ['gradient', 'primary', 'success', 'warning', 'danger', 'info', 'dark'].includes(value),
  },
})

const formattedStep = computed(() => {
  const n = Number(props.stepNumber)
  return Number.isFinite(n) ? String(n).padStart(2, '0') : String(props.stepNumber)
})
</script>

<style scoped>
.process-step-card {
  display: flex;
  flex-direction: column;
  text-align: left;
  padding: 1.5rem;
  background: var(--gn-surface-card);
  border: 1px solid var(--gn-border);
  border-radius: 12px;
  box-shadow: var(--gn-shadow-card);
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.process-step-card:hover {
  transform: translateY(-2px);
  border-color: var(--gn-border-accent);
  box-shadow: var(--gn-shadow-card-hover);
}

.step-number-wrapper {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: var(--gn-accent-soft-bg);
  border: 1px solid var(--gn-accent-soft-border);
  color: var(--gn-accent-text);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
}

.step-icon {
  font-size: 1.15rem;
  color: var(--gn-ink-subtle);
}

.step-title {
  color: var(--gn-ink);
  letter-spacing: -0.02em;
}

.step-desc {
  color: var(--gn-ink-muted);
  line-height: 1.6;
}

.step-items {
  border-top: 1px solid var(--gn-border);
  color: var(--gn-ink-muted);
}

.step-items li:last-child {
  margin-bottom: 0 !important;
}

.step-check {
  color: var(--gn-accent-text);
}

.process-step-card:focus-visible {
  outline: 2px solid #8b5cf6;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .process-step-card {
    transition: none !important;
  }

  .process-step-card:hover {
    transform: none !important;
  }
}
</style>
