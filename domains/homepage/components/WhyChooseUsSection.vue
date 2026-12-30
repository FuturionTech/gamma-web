<template>
  <!-- Benefits Section -->
  <section class="py-5 position-relative overflow-hidden why-choose-us-section">
    <div class="container py-4 py-lg-5 position-relative z-1">
      <div class="row align-items-center g-5">
        <!-- Left Content -->
        <div class="col-lg-6 pe-lg-4">
          <h2 class="display-5 fw-bold mb-3 tracking-tight">
            {{ $t('whyChooseUs.title') }}
            <span class="brand-text">{{ $t('whyChooseUs.brandName') }}</span>
          </h2>
          <p class="lead mb-4 section-subtitle">
            {{ $t('whyChooseUs.subtitle') }}
          </p>

          <!-- Benefits Grid -->
          <div class="row g-3 mb-4">
            <div class="col-sm-6" v-for="benefit in benefits" :key="benefit.title">
              <BenefitCard
                :title="benefit.title"
                :description="benefit.description"
                :icon="benefit.icon"
                :iconColor="benefit.iconColor"
              />
            </div>
          </div>

          <!-- CTA -->
          <div class="cta-group pt-2">
            <NuxtLink to="/contact" class="gn-btn-primary interactive-btn">
              <span>{{ $t('whyChooseUs.ctaPrimary') }}</span>
              <i class="bi bi-arrow-right" aria-hidden="true"></i>
            </NuxtLink>
            <NuxtLink to="/about" class="link-hover-fx text-decoration-none learn-more-link">
              <span>{{ $t('whyChooseUs.ctaSecondary') }}</span>
              <i class="bi bi-arrow-right link-icon" aria-hidden="true"></i>
            </NuxtLink>
          </div>
        </div>

        <!-- Right Visual: Architectural Systems Panel -->
        <div class="col-lg-6">
          <div class="approach-panel gn-card-static p-4 p-sm-5">
            <div class="d-flex align-items-center mb-4 pb-3 panel-header">
              <div class="gn-icon-well me-3">
                <i class="bi bi-diagram-3" aria-hidden="true"></i>
              </div>
              <div>
                <h5 class="mb-1 fw-bold panel-title">{{ $t('whyChooseUs.approach.title') }}</h5>
                <div class="panel-subtitle small">{{ $t('whyChooseUs.approach.subtitle') }}</div>
              </div>
            </div>

            <!-- Domain Architecture Diagram -->
            <div class="chart-container p-4 mb-4 position-relative">
              <div class="chart-track d-none d-sm-block" aria-hidden="true"></div>
              <div class="nodes-grid position-relative z-1">
                <div class="service-node text-center">
                  <div class="icon-orb mb-2">
                    <i class="bi bi-cpu" aria-hidden="true"></i>
                  </div>
                  <span class="node-label">{{ $t('whyChooseUs.approach.ai') }}</span>
                </div>
                <div class="service-node text-center">
                  <div class="icon-orb mb-2">
                    <i class="bi bi-database" aria-hidden="true"></i>
                  </div>
                  <span class="node-label">{{ $t('whyChooseUs.approach.data') }}</span>
                </div>
                <div class="service-node text-center">
                  <div class="icon-orb mb-2">
                    <i class="bi bi-cloud" aria-hidden="true"></i>
                  </div>
                  <span class="node-label">{{ $t('whyChooseUs.approach.cloud') }}</span>
                </div>
                <div class="service-node text-center">
                  <div class="icon-orb mb-2">
                    <i class="bi bi-shield-check" aria-hidden="true"></i>
                  </div>
                  <span class="node-label">{{ $t('whyChooseUs.approach.security') }}</span>
                </div>
                <div class="service-node text-center">
                  <div class="icon-orb mb-2">
                    <i class="bi bi-bar-chart-line" aria-hidden="true"></i>
                  </div>
                  <span class="node-label">{{ $t('whyChooseUs.approach.bi') }}</span>
                </div>
              </div>
            </div>

            <!-- Focus Areas -->
            <p class="panel-desc mb-0">
              {{ $t('whyChooseUs.approach.description') }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import BenefitCard from '~/components/shared/cards/BenefitCard.vue'

const { t } = useI18n()

const benefits = computed(() => [
  {
    title: t('whyChooseUs.expertTeam.title'),
    description: t('whyChooseUs.expertTeam.description'),
    icon: 'bi-people',
    iconColor: 'primary',
  },
  {
    title: t('whyChooseUs.tailoredSolutions.title'),
    description: t('whyChooseUs.tailoredSolutions.description'),
    icon: 'bi-sliders2',
    iconColor: 'primary',
  },
  {
    title: t('whyChooseUs.industryExpertise.title'),
    description: t('whyChooseUs.industryExpertise.description'),
    icon: 'bi-building-check',
    iconColor: 'primary',
  },
  {
    title: t('whyChooseUs.provenMethodologies.title'),
    description: t('whyChooseUs.provenMethodologies.description'),
    icon: 'bi-patch-check',
    iconColor: 'primary',
  },
])
</script>

<style scoped>
.tracking-tight {
  letter-spacing: -0.025em;
}

.brand-text {
  color: var(--gn-accent-text);
}

.section-subtitle {
  color: var(--gn-ink-muted);
  font-size: 1.075rem;
  line-height: 1.65;
}

.cta-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.25rem;
}

.link-hover-fx {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 44px;
  color: var(--gn-accent-text);
  font-weight: 600;
  font-size: 0.9375rem;
  transition: color 0.2s ease;
}

.link-hover-fx:hover {
  color: var(--gn-accent-text-hover);
}

.link-hover-fx .link-icon {
  transition: transform 0.2s ease;
}

.link-hover-fx:hover .link-icon {
  transform: translateX(3px);
}

/* Right Systems Panel */
.panel-header {
  border-bottom: 1px solid var(--gn-border);
}

.panel-title {
  color: var(--gn-ink);
  letter-spacing: -0.02em;
}

.panel-subtitle {
  color: var(--gn-ink-subtle);
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
  font-size: 0.78rem;
}

.panel-desc {
  color: var(--gn-ink-muted);
  font-size: 0.9375rem;
  line-height: 1.65;
}

.chart-container {
  background-color: var(--gn-surface-alt);
  background-image: radial-gradient(var(--gn-border-strong) 1px, transparent 1px);
  background-size: 20px 20px;
  border: 1px solid var(--gn-border);
  border-radius: 10px;
}

.chart-track {
  position: absolute;
  top: 48px;
  left: 12%;
  right: 12%;
  height: 1px;
  background: var(--gn-border-accent);
  z-index: 0;
}

.nodes-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0.75rem;
  align-items: start;
}

@media (max-width: 575.98px) {
  .nodes-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.icon-orb {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--gn-surface-card);
  border: 1px solid var(--gn-border-strong);
  color: var(--gn-accent-text);
  font-size: 1.2rem;
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.service-node:hover .icon-orb {
  background: var(--gn-accent);
  border-color: var(--gn-accent);
  color: #ffffff;
  transform: translateY(-2px);
}

.node-label {
  display: block;
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--gn-ink-muted);
  letter-spacing: 0.02em;
}

@media (prefers-reduced-motion: reduce) {
  .icon-orb,
  .link-hover-fx,
  .link-hover-fx .link-icon {
    transition: none !important;
  }

  .service-node:hover .icon-orb {
    transform: none !important;
  }
}
</style>
