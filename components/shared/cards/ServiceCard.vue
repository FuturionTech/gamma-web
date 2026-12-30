<template>
  <NuxtLink
    v-if="link"
    :to="link"
    class="service-card service-card-linkable h-100 text-decoration-none"
    @click="onCardClick"
  >
    <div class="service-card-inner h-100 d-flex flex-column">
      <div class="d-flex align-items-start justify-content-between mb-4">
        <div class="icon-orb">
          <component v-if="svgIcon" :is="svgIcon" />
          <i v-else-if="icon" :class="icon" class="service-icon-i" aria-hidden="true"></i>
        </div>
        <i class="bi bi-arrow-up-right service-corner-arrow" aria-hidden="true"></i>
      </div>

      <h3 class="h5 fw-bold mb-2 card-title-text">{{ title }}</h3>
      <p class="card-desc-text mb-4">{{ description }}</p>

      <ul v-if="features && features.length > 0" class="list-unstyled mb-0 pt-1">
        <li
          class="d-flex align-items-center mb-2"
          v-for="(feature, idx) in features"
          :key="idx"
        >
          <span class="feature-dot me-2 flex-shrink-0" aria-hidden="true"></span>
          <span class="feature-text">{{ feature }}</span>
        </li>
      </ul>

      <div class="learn-more-box mt-auto pt-3">
        <span class="learn-more-btn">
          {{ learnMoreLabel || $t('services.learnMore') }}
          <i class="bi bi-arrow-right ms-2 learn-more-arrow" aria-hidden="true"></i>
        </span>
      </div>
    </div>
  </NuxtLink>

  <div v-else class="service-card h-100">
    <div class="service-card-inner h-100 d-flex flex-column">
      <div class="mb-4">
        <div class="icon-orb">
          <component v-if="svgIcon" :is="svgIcon" />
          <i v-else-if="icon" :class="icon" class="service-icon-i" aria-hidden="true"></i>
        </div>
      </div>

      <h3 class="h5 fw-bold mb-2 card-title-text">{{ title }}</h3>
      <p class="card-desc-text mb-4">{{ description }}</p>

      <ul v-if="features && features.length > 0" class="list-unstyled mb-0 pt-1">
        <li
          class="d-flex align-items-center mb-2"
          v-for="(feature, idx) in features"
          :key="idx"
        >
          <span class="feature-dot me-2 flex-shrink-0" aria-hidden="true"></span>
          <span class="feature-text">{{ feature }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
const { $trackEvent } = useNuxtApp()

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  features: {
    type: Array as () => string[],
    default: () => [],
  },
  svgIcon: {
    type: [Object, Function] as any,
    default: null,
  },
  icon: {
    type: String,
    default: '',
  },
  gradientClass: {
    type: String,
    default: 'bg-gradient-primary',
  },
  link: {
    type: String,
    default: '',
  },
  learnMoreLabel: {
    type: String,
    default: '',
  },
})

const onCardClick = () => {
  $trackEvent('service_card_click', { service: props.title })
}
</script>

<style scoped>
.service-card {
  background: var(--gn-surface-card);
  border: 1px solid var(--gn-border);
  border-radius: 12px;
  padding: 1.75rem;
  box-shadow: var(--gn-shadow-card);
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease, background-color 0.2s ease;
  cursor: default;
  display: flex;
  flex-direction: column;
}

.service-card-linkable {
  cursor: pointer;
}

.service-card:hover {
  transform: translateY(-2px);
  border-color: var(--gn-border-accent);
  box-shadow: var(--gn-shadow-card-hover);
}

.icon-orb {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--gn-accent-soft-bg);
  border: 1px solid var(--gn-accent-soft-border);
  color: var(--gn-accent-text);
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.service-card:hover .icon-orb {
  background: var(--gn-accent);
  border-color: var(--gn-accent);
  color: #ffffff;
}

.service-icon-i {
  font-size: 1.25rem;
  line-height: 1;
}

.service-corner-arrow {
  font-size: 1rem;
  color: var(--gn-ink-subtle);
  transition: color 0.2s ease, transform 0.2s ease;
}

.service-card:hover .service-corner-arrow {
  color: var(--gn-accent-text);
  transform: translate(2px, -2px);
}

.card-title-text {
  color: var(--gn-ink);
  letter-spacing: -0.02em;
  line-height: 1.3;
}

.card-desc-text {
  color: var(--gn-ink-muted);
  font-size: 0.925rem;
  line-height: 1.6;
}

.feature-dot {
  width: 5px;
  height: 5px;
  background: var(--gn-border-strong);
  border-radius: 2px;
  transition: background-color 0.2s ease;
}

.feature-text {
  color: var(--gn-ink-muted);
  font-size: 0.84rem;
  font-weight: 500;
}

.service-card:hover .feature-dot {
  background: var(--gn-accent);
}

.learn-more-box {
  margin-top: 1.25rem;
  border-top: 1px solid var(--gn-border);
}

.learn-more-btn {
  color: var(--gn-accent-text);
  font-weight: 600;
  font-size: 0.84rem;
  display: inline-flex;
  align-items: center;
  transition: color 0.2s ease;
}

.learn-more-arrow {
  font-size: 0.95rem;
  transition: transform 0.2s ease;
}

.service-card:hover .learn-more-arrow {
  transform: translateX(3px);
}

.service-card:focus-visible {
  outline: 2px solid #8b5cf6;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .service-card,
  .icon-orb,
  .service-corner-arrow,
  .feature-dot,
  .learn-more-btn,
  .learn-more-arrow {
    transition: none !important;
  }

  .service-card:hover {
    transform: none !important;
  }
}
</style>
