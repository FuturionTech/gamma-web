<template>
  <div class="services-page">
    <!-- ========================================
         HERO SECTION: Architectural Dark Stage
         ======================================== -->
    <section class="gn-hero-stage">
      <div class="container py-3 py-lg-4">
        <!-- Breadcrumb -->
        <nav aria-label="breadcrumb" class="mb-4 reveal-fade-up">
          <ol class="breadcrumb gn-breadcrumb justify-content-center mb-0">
            <li class="breadcrumb-item">
              <NuxtLink to="/">
                {{ $t('breadcrumbs.home') }}
              </NuxtLink>
            </li>
            <li class="breadcrumb-item active" aria-current="page">
              {{ $t('breadcrumbs.services') }}
            </li>
          </ol>
        </nav>

        <div class="row">
          <div class="col-lg-8 mx-auto text-center">
            <!-- Title -->
            <h1 class="display-3 fw-bold text-white mb-4 tracking-tight reveal-fade-up-1">
              {{ $t('services.page.title') }}
            </h1>

            <!-- Subtitle -->
            <p class="fs-5 text-white text-opacity-75 mb-0 mx-auto leading-relaxed reveal-fade-up-2" style="max-width: 720px;">
              {{ $t('services.page.subtitle') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================
         SERVICES GRID
         ======================================== -->
    <section class="py-5 gn-band-page position-relative">
      <div class="container py-4 py-lg-5 position-relative z-1">
        <SectionHeader
          :title="$t('services.page.coreServicesTitle')"
          :subtitle="$t('services.page.coreServicesSubtitle')"
          headingSize="display-5"
          maxWidth="700px"
          class="reveal-fade-up"
        />

        <!-- Loading Skeletons -->
        <div v-if="servicesStore.loading" class="services-grid">
          <div class="services-grid-item" v-for="n in 6" :key="n">
            <div class="gn-card-static h-100 w-100 p-4">
              <Shimmer width="48px" height="48px" radius="10px" class="mb-4" />
              <Shimmer width="70%" height="1.5rem" pill class="mb-3" />
              <Shimmer width="90%" height="0.875rem" pill class="mb-2" />
              <Shimmer width="80%" height="0.875rem" pill class="mb-4" />
              <div class="d-flex flex-wrap gap-2 mt-auto">
                <Shimmer v-for="f in 3" :key="f" width="60px" height="24px" pill />
              </div>
            </div>
          </div>
        </div>

        <!-- Service Cards with Stagger -->
        <div v-else class="services-grid">
          <div
            class="reveal-card services-grid-item"
            v-for="(service, index) in services"
            :key="index"
            :style="{ '--delay': index * 0.08 + 's' }"
          >
            <ServiceCard
              :title="service.title"
              :description="service.description"
              :features="service.features"
              :icon="service.icon"
              :gradientClass="service.gradientClass"
              :link="service.link"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================
         OUR APPROACH: Precision Timeline
         ======================================== -->
    <section class="py-5 gn-band-alt position-relative overflow-hidden">
      <div class="container py-4 py-lg-5 position-relative z-1">
        <SectionHeader
          :title="$t('services.page.approachTitle')"
          :subtitle="$t('services.page.approachSubtitle')"
          headingSize="display-5"
          maxWidth="700px"
        />

        <div class="approach-grid position-relative mt-5">
          <!-- Connection Line (Desktop) -->
          <div class="approach-line d-none d-lg-block" aria-hidden="true"></div>

          <div class="row g-4">
            <div
              v-for="(step, index) in approachSteps"
              :key="index"
              class="col-sm-6 col-lg"
            >
              <div class="approach-step-v2 gn-card h-100 p-4 text-start">
                <div class="d-flex align-items-center justify-content-between mb-3">
                  <span class="step-badge gn-mono-index">
                    {{ String(index + 1).padStart(2, '0') }}
                  </span>
                  <div class="gn-icon-well gn-icon-well-sm">
                    <i :class="`bi ${step.icon}`" aria-hidden="true"></i>
                  </div>
                </div>

                <h5 class="fw-bold mb-2 step-heading">{{ step.title }}</h5>
                <p class="step-copy small mb-0">{{ step.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================
         INDUSTRY FOCUS
         ======================================== -->
    <section id="industry-focus" class="py-5 gn-band-page position-relative overflow-hidden industry-focus-section">
      <div class="container py-4 py-lg-5">
        <SectionHeader
          :title="$t('services.page.industryFocusTitle')"
          :subtitle="$t('services.page.industryFocusSubtitle')"
          headingSize="display-5"
          maxWidth="720px"
        />

        <!-- Industry Cards -->
        <div class="row g-4 mb-5">
          <div
            v-for="industry in industries"
            :key="industry.key"
            class="col-sm-6 col-lg-4"
          >
            <div class="industry-card-v2 gn-card h-100 p-4">
              <div class="d-flex align-items-center mb-3">
                <div class="gn-icon-well industry-icon-orb me-3">
                  <i :class="`bi ${industry.icon}`" aria-hidden="true"></i>
                </div>
                <h5 class="fw-bold mb-0 industry-heading">{{ $t(`industries.${industry.key}.title`) }}</h5>
              </div>
              <p class="industry-copy small mb-0">{{ $t(`industries.${industry.key}.description`) }}</p>
            </div>
          </div>
        </div>

        <!-- Compliance Frameworks Chips -->
        <div class="text-center pt-3">
          <p class="compliance-label mb-3">
            {{ $t('services.page.complianceLabel') }}
          </p>
          <div class="d-flex flex-wrap justify-content-center gap-2">
            <span
              v-for="framework in complianceFrameworks"
              :key="framework"
              class="gn-chip framework-chip"
            >
              {{ framework }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================
         CTA SECTION: Architectural Dark Stage
         ======================================== -->
    <section class="py-5 gn-band-alt">
      <div class="container py-3 py-lg-4">
        <div class="gn-cta-stage p-4 p-md-5 text-center">
          <div class="py-3 py-md-4">
            <h2 class="display-5 fw-bold text-white mb-3 tracking-tight px-md-5">
              {{ $t('services.page.ctaTitle') }}
            </h2>
            <p class="fs-5 text-white text-opacity-75 mb-4 pb-2 mx-auto px-md-5" style="max-width: 740px;">
              {{ $t('services.page.ctaSubtitle') }}
            </p>

            <div class="d-flex flex-column flex-sm-row gap-3 justify-content-center align-items-center">
              <NuxtLink to="/contact" class="gn-btn-primary px-4 px-sm-5" @click="$trackEvent('cta_click', { location: 'services_cta', label: 'schedule_consultation' })">
                <i class="bi bi-calendar-check" aria-hidden="true"></i>
                <span>{{ $t('services.page.ctaPrimary') }}</span>
              </NuxtLink>
              <NuxtLink to="/about" class="gn-btn-ghost-light px-4 px-sm-5">
                {{ $t('services.page.ctaSecondary') }}
              </NuxtLink>
            </div>

            <div class="mt-4 d-flex align-items-center justify-content-center gap-2 text-white text-opacity-50 small">
              <i class="bi bi-info-circle" aria-hidden="true"></i>
              <span>{{ $t('services.page.ctaNoCommitment') }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useHead } from '#imports'
import ServiceCard from '~/components/shared/cards/ServiceCard.vue'
import SectionHeader from '~/components/shared/sections/SectionHeader.vue'
import Shimmer from '~/components/shared/utils/Shimmer.vue'
import { useServicesStore } from '~/domains/services/stores/useServicesStore'
import { getStaticServices } from '~/domains/services/data/staticServices'

const { $trackEvent } = useNuxtApp()
const { t, locale } = useI18n()
const route = useRoute()
const servicesStore = useServicesStore()

const isIndustriesRoute = computed(() => route.path.includes('/industries'))

onMounted(async () => {
  servicesStore.fetchServices(20)
  if (isIndustriesRoute.value && !route.hash) {
    await nextTick()
    const el = document.getElementById('industry-focus')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
})

watch(locale, () => {
  servicesStore.fetchServices(20)
})

const svcTitle = computed(() =>
  isIndustriesRoute.value
    ? 'Industries We Serve | Gamma Neutral Consulting, Toronto'
    : 'AI, Data & Cloud Consulting Services | Gamma Neutral Consulting, Toronto',
)
const svcDescription =
  'From AI and ML engineering to data architecture, cloud migration, cybersecurity, and business intelligence: consulting that moves from pilot to production.'
useHead(() => ({
  title: svcTitle.value,
  meta: [
    { name: 'description', content: svcDescription },
    { name: 'keywords', content: 'Artificial Intelligence consulting, AI consulting, data engineering, cloud migration, cybersecurity, business intelligence, MLOps, data architecture, Toronto' },
    { name: 'author', content: 'Gamma Neutral Consulting Inc.' },
  ],
}))
usePageSeo({
  title: () => svcTitle.value,
  description: svcDescription,
  path: () => (isIndustriesRoute.value ? '/industries' : '/services'),
})
useBreadcrumbSchema([
  { name: 'Home', url: '/' },
  { name: 'Services', url: '/services' },
])

const iconGradientMap: Record<string, string> = {
  brain: 'bg-gradient-primary',
  database: 'bg-gradient-info',
  cloud: 'bg-gradient-success',
  shield: 'bg-gradient-danger',
  chart: 'bg-gradient-warning',
  server: 'bg-gradient-purple',
  clipboard: 'bg-gradient-dark',
  'bi-cpu': 'bg-gradient-primary',
  'bi-database': 'bg-gradient-info',
  'bi-cloud': 'bg-gradient-success',
  'bi-shield-check': 'bg-gradient-danger',
  'bi-bar-chart': 'bg-gradient-warning',
  'bi-hdd-stack': 'bg-gradient-purple',
}

const iconBootstrapMap: Record<string, string> = {
  brain: 'bi bi-cpu',
  database: 'bi bi-database',
  cloud: 'bi bi-cloud',
  shield: 'bi bi-shield-check',
  chart: 'bi bi-bar-chart',
  server: 'bi bi-hdd-stack',
  clipboard: 'bi bi-clipboard-data',
}

function resolveIcon(icon: string | null | undefined): string {
  if (!icon) return 'bi bi-gear'
  if (icon.startsWith('bi-')) return `bi ${icon}`
  return iconBootstrapMap[icon] || 'bi bi-gear'
}

const buildServiceLink = (slug: string | undefined | null) => {
  if (!slug) return ''
  return `/services/${slug}`
}

const services = computed(() => {
  if (servicesStore.services.length > 0) {
    return servicesStore.services.map((s) => ({
      title: s.title,
      description: s.short_description || s.description,
      icon: resolveIcon(s.icon),
      gradientClass: iconGradientMap[s.icon ?? ''] || 'bg-gradient-primary',
      features: (s.features || []).map((f) => f.title),
      link: buildServiceLink(s.slug),
    }))
  }
  return getStaticServices(locale.value)
})

const industries = [
  { key: 'banking', icon: 'bi-bank' },
  { key: 'healthcare', icon: 'bi-heart-pulse' },
  { key: 'government', icon: 'bi-building' },
  { key: 'education', icon: 'bi-mortarboard' },
  { key: 'business', icon: 'bi-briefcase' },
  { key: 'ngo', icon: 'bi-globe2' },
]

const complianceFrameworks = ['OSFI', 'PIPEDA', 'PHIPA', 'SOC 2', 'ISO 27001', 'GDPR', 'HIPAA']

const approachKeys = ['discovery', 'design', 'development', 'deployment', 'support'] as const
const approachIcons = ['bi-search', 'bi-palette', 'bi-code-slash', 'bi-rocket-takeoff', 'bi-headset'] as const

const approachSteps = computed(() =>
  approachKeys.map((key, i) => ({
    title: t(`approach.${key}.title`),
    description: t(`approach.${key}.description`),
    icon: approachIcons[i],
  })),
)
</script>

<style scoped>
.tracking-tight {
  letter-spacing: -0.025em;
}

.leading-relaxed {
  line-height: 1.65;
}

/* Services Grid */
.services-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 576px) {
  .services-grid {
    grid-template-columns: repeat(2, 1fr);
    grid-auto-rows: 1fr;
  }
}

@media (min-width: 992px) {
  .services-grid {
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: 1fr;
  }
}

.services-grid-item {
  display: flex;
  min-width: 0;
}

.services-grid-item > :deep(.service-card),
.services-grid-item > .gn-card-static {
  width: 100%;
}

.industry-focus-section {
  scroll-margin-top: 84px;
}

.reveal-fade-up,
.reveal-fade-up-1,
.reveal-fade-up-2,
.reveal-card {
  opacity: 1;
  animation: revealIn 0.4s ease-out both;
  animation-delay: var(--delay, 0s);
}

@keyframes revealIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .reveal-fade-up,
  .reveal-fade-up-1,
  .reveal-fade-up-2,
  .reveal-card {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}

/* Approach Steps */
.approach-line {
  position: absolute;
  top: 44px;
  left: 8%;
  right: 8%;
  height: 1px;
  background: var(--gn-border-accent);
  z-index: 0;
}

.approach-step-v2 {
  position: relative;
  z-index: 1;
}

.step-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 34px;
  height: 30px;
  padding: 0 0.5rem;
  border-radius: 6px;
  font-size: 0.78rem;
  background: var(--gn-surface-alt);
  border: 1px solid var(--gn-border);
  color: var(--gn-accent-text);
}

.step-heading {
  color: var(--gn-ink);
  letter-spacing: -0.02em;
  font-size: 1.05rem;
}

.step-copy {
  color: var(--gn-ink-muted);
  line-height: 1.6;
}

/* Industry Focus */
.industry-icon-orb {
  width: 44px;
  height: 44px;
  font-size: 1.15rem;
}

.industry-heading {
  color: var(--gn-ink);
  letter-spacing: -0.02em;
  font-size: 1.05rem;
}

.industry-copy {
  color: var(--gn-ink-muted);
  line-height: 1.6;
}

.compliance-label {
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--gn-accent-text);
}

.framework-chip {
  font-weight: 600;
  color: var(--gn-ink);
}

@media (max-width: 767.98px) {
  .display-3 {
    font-size: 2.25rem;
  }

  .display-5 {
    font-size: 1.75rem;
  }
}
</style>
