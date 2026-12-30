<template>
  <!-- Process Section -->
  <section class="py-5 gn-band-page">
    <div class="container py-3 py-lg-4">
      <!-- Section Header -->
      <div class="text-center mb-5">
        <h2 class="display-5 fw-bold process-section-title">{{ $t('process.title') }}</h2>
        <p class="process-section-subtitle mb-0">{{ $t('process.subtitle') }}</p>
      </div>

      <!-- Process Steps using ProcessStepCard -->
      <div class="row g-4 mb-5">
        <div class="col-md-6 col-lg-4" v-for="step in displaySteps" :key="step.title">
          <ProcessStepCard
            :stepNumber="step.stepNumber"
            :title="step.title"
            :description="step.description"
            :items="step.items"
            :badgeColor="step.badgeColor"
          />
        </div>

        <!-- Results Card -->
        <div class="col-md-6 col-lg-4">
          <div class="h-100 results-card">
            <div class="d-flex align-items-center justify-content-between mb-3">
              <div class="results-badge">
                <i class="bi bi-trophy" aria-hidden="true"></i>
              </div>
              <span class="gn-mono-index results-index">06</span>
            </div>

            <h4 class="h5 fw-bold mb-2 results-title">{{ resultsData.title }}</h4>
            <p class="results-desc small mb-3">
              {{ resultsData.description }}
            </p>

            <ul class="list-unstyled mb-0 small results-items mt-auto pt-3">
              <li
                class="d-flex align-items-start mb-2"
                v-for="(item, idx) in resultsData.items"
                :key="idx"
              >
                <i class="bi bi-arrow-right results-arrow me-2 flex-shrink-0 mt-1" aria-hidden="true"></i>
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- CTA Button -->
      <div class="text-center">
        <NuxtLink to="/contact" class="gn-btn-primary px-4 px-sm-5 process-cta-btn">
          <span>{{ $t('process.cta') }}</span>
          <i class="bi bi-arrow-right" aria-hidden="true"></i>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import SectionHeader from '~/components/shared/sections/SectionHeader.vue'
import ProcessStepCard from '~/components/shared/cards/ProcessStepCard.vue'
import { useHomepageStore } from '~/domains/homepage/stores/useHomepageStore'

const { t, tmList, locale } = useI18n()
const homepageStore = useHomepageStore()

// Badge color mapping by step_number (or fallback by index)
const stepBadgeColors: Record<number, string> = {
  1: 'primary',
  2: 'gradient',
  3: 'info',
  4: 'warning',
  5: 'success',
}

// i18n-driven static fallback keys
const staticStepKeys = ['discovery', 'solutionDesign', 'development', 'deployment', 'support'] as const
const staticStepColors = ['primary', 'gradient', 'info', 'warning', 'success'] as const

// Re-fetch when locale changes
watch(locale, () => {
  homepageStore.fetchProcessSteps()
})

// First 5 steps (excluding Results which is step 6, rendered separately)
const displaySteps = computed(() => {
  const apiSteps = homepageStore.processSteps.filter(s => s.step_number <= 5)

  if (apiSteps.length > 0) {
    return apiSteps
      .sort((a, b) => a.step_number - b.step_number)
      .map(step => ({
        stepNumber: step.step_number,
        title: step.title,
        description: step.short_description || step.description || '',
        items: step.items
          .sort((a, b) => a.order - b.order)
          .map(item => item.title),
        badgeColor: stepBadgeColors[step.step_number] || 'primary',
      }))
  }

  // i18n fallback
  return staticStepKeys.map((key, i) => ({
    stepNumber: i + 1,
    title: t(`process.${key}.title`),
    description: t(`process.${key}.description`),
    items: tmList(`process.${key}.items`),
    badgeColor: staticStepColors[i],
  }))
})

// Results card — step 6 from API or i18n fallback
const resultsData = computed(() => {
  const resultsStep = homepageStore.processSteps.find(s => s.step_number === 6)

  if (resultsStep) {
    return {
      title: resultsStep.title,
      description: resultsStep.short_description || resultsStep.description || '',
      items: resultsStep.items
        .sort((a, b) => a.order - b.order)
        .map(item => item.title),
    }
  }

  // i18n fallback
  return {
    title: t('process.results.title'),
    description: t('process.results.description'),
    items: [
      t('process.results.fasterTime'),
      t('process.results.reducedCosts'),
      t('process.results.improvedQuality'),
      t('process.results.competitiveAdvantage'),
    ],
  }
})
</script>

<style scoped>
.process-section-title {
  color: var(--gn-ink);
  letter-spacing: -0.025em;
}

.process-section-subtitle {
  color: var(--gn-ink-muted);
}

.results-card {
  display: flex;
  flex-direction: column;
  text-align: left;
  padding: 1.5rem;
  background: var(--gn-surface-card);
  border: 1px solid var(--gn-border-accent);
  border-radius: 12px;
  box-shadow: var(--gn-shadow-card);
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.results-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--gn-shadow-accent-hover);
}

.results-badge {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: var(--gn-accent);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
}

.results-index {
  font-size: 0.85rem;
  color: var(--gn-accent-text);
}

.results-title {
  color: var(--gn-ink);
  letter-spacing: -0.02em;
}

.results-desc {
  color: var(--gn-ink-muted);
  line-height: 1.6;
}

.results-items {
  border-top: 1px solid var(--gn-border);
  color: var(--gn-ink-muted);
}

.results-items li:last-child {
  margin-bottom: 0 !important;
}

.results-arrow {
  color: var(--gn-accent-text);
}

.process-cta-btn {
  min-height: 48px;
}

@media (prefers-reduced-motion: reduce) {
  .results-card {
    transition: none !important;
  }

  .results-card:hover {
    transform: none !important;
  }
}
</style>
