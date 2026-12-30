<template>
  <div class="service-detail-page">
    <!-- ========================================
         HERO: Architectural Dark Stage
         ======================================== -->
    <section class="gn-hero-stage service-detail-hero">
      <div class="container py-3 py-lg-4">
        <!-- Breadcrumb -->
        <nav aria-label="breadcrumb" class="mb-4">
          <ol class="breadcrumb gn-breadcrumb mb-0">
            <li class="breadcrumb-item">
              <NuxtLink to="/">
                {{ $t('breadcrumbs.home') }}
              </NuxtLink>
            </li>
            <li class="breadcrumb-item">
              <NuxtLink to="/services">
                {{ $t('breadcrumbs.services') }}
              </NuxtLink>
            </li>
            <li class="breadcrumb-item active" aria-current="page">
              {{ detail?.name || slug }}
            </li>
          </ol>
        </nav>

        <div class="row align-items-center">
          <div class="col-lg-10">
            <!-- Tagline badge -->
            <div v-if="detail?.hero?.tagline" class="gn-eyebrow-dark mb-3">
              <i :class="`bi ${detail.icon || 'bi-cpu'}`" aria-hidden="true"></i>
              <span>{{ detail.hero.tagline }}</span>
            </div>

            <!-- Headline -->
            <h1 class="hero-headline text-white fw-bold mb-3">
              {{ detail?.hero?.headline || detail?.name }}
            </h1>

            <!-- Subheadline -->
            <p class="hero-subheadline text-white text-opacity-75 mb-4">
              {{ detail?.hero?.subheadline || detail?.howWeDeliver?.description }}
            </p>

            <!-- Dual CTAs -->
            <div class="d-flex flex-column flex-sm-row gap-3 mb-2">
              <NuxtLink to="/contact" class="gn-btn-light px-4">
                <i class="bi bi-calendar-check" aria-hidden="true"></i>
                <span>{{ detail?.hero?.ctaPrimary || $t('services.details.ctaContact') }}</span>
              </NuxtLink>
              <a href="#methodology" class="gn-btn-ghost-light px-4">
                <i class="bi bi-compass" aria-hidden="true"></i>
                <span>{{ detail?.hero?.ctaSecondary || $t('services.details.viewApproach') }}</span>
              </a>
            </div>

            <!-- Stats Row -->
            <div v-if="detail?.hero?.stats && detail.hero.stats.length" class="hero-stats row g-3 g-lg-4 mt-3">
              <div
                v-for="(stat, i) in detail.hero.stats"
                :key="i"
                class="col-6 col-lg-3"
              >
                <div class="stat-card">
                  <div class="stat-value gn-mono-index">{{ stat.value }}</div>
                  <div class="stat-label">{{ stat.label }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Loading State -->
    <template v-if="loading && !detail">
      <section class="gn-hero-stage">
        <div class="container py-3 py-lg-4">
          <nav aria-label="breadcrumb" class="mb-4">
            <Shimmer width="200px" height="1.25rem" radius="6px" />
          </nav>
          <div class="row align-items-center">
            <div class="col-lg-10">
              <Shimmer width="180px" height="1.75rem" radius="6px" class="mb-3" />
              <Shimmer width="65%" height="3.5rem" radius="8px" class="mb-3" />
              <Shimmer width="80%" height="1.5rem" radius="6px" class="mb-4" />
              <div class="d-flex gap-3">
                <Shimmer width="180px" height="48px" radius="8px" />
                <Shimmer width="180px" height="48px" radius="8px" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="py-5 gn-band-alt">
        <div class="container py-4">
          <div class="row g-5 align-items-start">
            <div class="col-lg-5">
              <Shimmer width="120px" height="1.5rem" radius="6px" class="mb-3" />
              <Shimmer width="80%" height="2.25rem" radius="8px" class="mb-4" />
              <Shimmer width="100%" height="1.15rem" radius="6px" class="mb-2" />
              <Shimmer width="90%" height="1.15rem" radius="6px" />
            </div>
            <div class="col-lg-7">
              <div class="challenge-grid">
                <div v-for="n in 3" :key="n" class="challenge-item">
                  <Shimmer width="36px" height="2rem" radius="6px" />
                  <Shimmer width="100%" height="1.5rem" radius="6px" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </template>

    <!-- Not Found State -->
    <section v-else-if="!detail && !loading" class="py-5 gn-band-page">
      <div class="container py-5 text-center">
        <div class="gn-icon-well mx-auto mb-3">
          <i class="bi bi-exclamation-circle" aria-hidden="true"></i>
        </div>
        <h2 class="mt-2 mb-3">{{ $t('services.details.notFound') }}</h2>
        <NuxtLink to="/services" class="gn-btn-primary">
          <i class="bi bi-arrow-left" aria-hidden="true"></i>
          <span>{{ $t('services.details.backToServices') }}</span>
        </NuxtLink>
      </div>
    </section>

    <template v-else-if="detail">
      <!-- ========================================
           THE CHALLENGE: Sticky Narrative + Ruled Points
           ======================================== -->
      <section v-if="detail.challenge" class="py-5 gn-band-alt">
        <div class="container py-4">
          <div class="row g-5 align-items-start">
            <div class="col-lg-5 challenge-narrative">
              <div class="gn-eyebrow mb-3">
                <i class="bi bi-exclamation-diamond" aria-hidden="true"></i>
                <span>{{ $t('services.details.sectionLabels.challenge') }}</span>
              </div>
              <h2 class="h2 fw-bold mb-3 detail-section-heading">{{ detail.challenge.title }}</h2>
              <p class="fs-6 detail-section-lead mb-0">{{ detail.challenge.description }}</p>
            </div>
            <div class="col-lg-7">
              <div class="challenge-grid">
                <div
                  v-for="(point, i) in detail.challenge.painPoints"
                  :key="i"
                  class="challenge-item"
                >
                  <div class="challenge-number gn-mono-index">{{ String(i + 1).padStart(2, '0') }}</div>
                  <p class="mb-0 challenge-text">{{ point }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ========================================
           HOW WE DELIVER: Solution Overview
           ======================================== -->
      <section class="py-5 gn-band-page">
        <div class="container py-4">
          <div class="row">
            <div class="col-lg-10 mx-auto">
              <div class="section-header text-center mb-5">
                <div class="gn-eyebrow mb-3">
                  <i class="bi bi-rocket-takeoff" aria-hidden="true"></i>
                  <span>{{ $t('services.details.sectionLabels.solution') }}</span>
                </div>
                <h2 class="h2 fw-bold mb-3 detail-section-heading">{{ detail.howWeDeliver.title }}</h2>
                <p class="fs-6 detail-section-lead mx-auto" style="max-width: 720px;">
                  {{ detail.howWeDeliver.description }}
                </p>
              </div>
              <div class="row g-3">
                <div
                  v-for="(item, i) in detail.howWeDeliver.items"
                  :key="i"
                  class="col-md-6"
                >
                  <div class="detail-item">
                    <i class="bi bi-check-circle-fill detail-check me-3" aria-hidden="true"></i>
                    <span class="detail-item-text">{{ item }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ========================================
           CAPABILITIES MATRIX
           ======================================== -->
      <section v-if="detail.capabilities" class="py-5 gn-band-alt">
        <div class="container py-4">
          <div class="section-header text-center mb-5">
            <div class="gn-eyebrow mb-3">
              <i class="bi bi-grid-3x3-gap" aria-hidden="true"></i>
              <span>{{ $t('services.details.sectionLabels.capabilities') }}</span>
            </div>
            <h2 class="h2 fw-bold mb-3 detail-section-heading">{{ detail.capabilities.title }}</h2>
          </div>
          <div class="row g-4">
            <div
              v-for="(group, i) in detail.capabilities.groups"
              :key="i"
              class="col-md-6 col-lg-4"
            >
              <div class="capability-card gn-card">
                <div class="capability-header">
                  <div class="gn-icon-well gn-icon-well-sm">
                    <i :class="`bi ${group.icon || 'bi-gear'}`" aria-hidden="true"></i>
                  </div>
                  <h4 class="capability-title">{{ group.name }}</h4>
                </div>
                <ul class="capability-list">
                  <li v-for="(item, j) in group.items" :key="j">
                    <i class="bi bi-arrow-right-short" aria-hidden="true"></i>
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ========================================
           OUR APPROACH: Methodology Timeline
           ======================================== -->
      <section id="methodology" class="py-5 gn-band-page">
        <div class="container py-4">
          <div class="row">
            <div class="col-lg-10 mx-auto">
              <div class="section-header text-center mb-5">
                <div class="gn-eyebrow mb-3">
                  <i class="bi bi-diagram-3" aria-hidden="true"></i>
                  <span>{{ $t('services.details.sectionLabels.methodology') }}</span>
                </div>
                <h2 class="h2 fw-bold mb-3 detail-section-heading">{{ detail.ourApproach.title }}</h2>
                <p class="fs-6 detail-section-lead mx-auto" style="max-width: 720px;">
                  {{ detail.ourApproach.description }}
                </p>
              </div>
              <div class="approach-timeline">
                <div
                  v-for="(item, i) in detail.ourApproach.items"
                  :key="i"
                  class="approach-step-item gn-card"
                >
                  <div class="approach-number gn-mono-index">{{ String(i + 1).padStart(2, '0') }}</div>
                  <div class="approach-content">
                    <h5 v-if="typeof item === 'object'" class="fw-bold mb-2 detail-card-heading">{{ item.title }}</h5>
                    <p v-if="typeof item === 'object'" class="mb-0 detail-card-copy">{{ item.description }}</p>
                    <div v-else class="fw-semibold detail-card-heading">{{ item }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ========================================
           INDUSTRY APPLICATIONS
           ======================================== -->
      <section v-if="detail.industryApplications" class="py-5 gn-band-alt">
        <div class="container py-4">
          <div class="section-header text-center mb-5">
            <div class="gn-eyebrow mb-3">
              <i class="bi bi-building" aria-hidden="true"></i>
              <span>{{ $t('services.details.sectionLabels.industries') }}</span>
            </div>
            <h2 class="h2 fw-bold mb-3 detail-section-heading">{{ detail.industryApplications.title }}</h2>
            <p class="fs-6 detail-section-lead mx-auto" style="max-width: 720px;">
              {{ detail.industryApplications.description }}
            </p>
          </div>
          <div class="row g-4">
            <div
              v-for="(industry, i) in detail.industryApplications.industries"
              :key="i"
              class="col-md-6 col-lg-4"
            >
              <div class="industry-app-card gn-card">
                <div class="gn-icon-well mb-3">
                  <i :class="`bi ${industry.icon || 'bi-building'}`" aria-hidden="true"></i>
                </div>
                <h4 class="h5 fw-bold mb-2 detail-card-heading">{{ industry.name }}</h4>
                <p class="detail-card-copy small mb-4">{{ industry.description }}</p>
                <ul class="industry-usecase-list">
                  <li v-for="(useCase, j) in industry.useCases" :key="j">
                    <i class="bi bi-check2" aria-hidden="true"></i>
                    <span>{{ useCase }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ========================================
           TECHNOLOGY STACK
           ======================================== -->
      <section class="py-5 gn-band-page">
        <div class="container py-4">
          <div class="row">
            <div class="col-lg-10 mx-auto">
              <div class="section-header text-center mb-5">
                <div class="gn-eyebrow mb-3">
                  <i class="bi bi-tools" aria-hidden="true"></i>
                  <span>{{ $t('services.details.sectionLabels.techStack') }}</span>
                </div>
                <h2 class="h2 fw-bold mb-3 detail-section-heading">{{ detail.technologies.title }}</h2>
                <p class="fs-6 detail-section-lead mx-auto" style="max-width: 720px;">
                  {{ detail.technologies.description }}
                </p>
              </div>
              <div class="d-flex flex-wrap justify-content-center gap-2">
                <span
                  v-for="(item, i) in detail.technologies.items"
                  :key="i"
                  class="gn-chip tech-badge"
                >
                  <i class="bi bi-terminal" aria-hidden="true"></i>
                  <span>{{ item }}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ========================================
           BUSINESS IMPACT
           ======================================== -->
      <section class="py-5 gn-band-alt">
        <div class="container py-4">
          <div class="row">
            <div class="col-lg-10 mx-auto">
              <div class="section-header text-center mb-5">
                <div class="gn-eyebrow mb-3">
                  <i class="bi bi-graph-up-arrow" aria-hidden="true"></i>
                  <span>{{ $t('services.details.sectionLabels.impact') }}</span>
                </div>
                <h2 class="h2 fw-bold mb-3 detail-section-heading">{{ detail.businessImpact.title }}</h2>
                <p class="fs-6 detail-section-lead mx-auto" style="max-width: 720px;">
                  {{ detail.businessImpact.description }}
                </p>
              </div>
              <div class="row g-3">
                <div
                  v-for="(item, i) in detail.businessImpact.items"
                  :key="i"
                  class="col-md-6 col-lg-4"
                >
                  <div class="impact-card gn-card">
                    <div class="gn-icon-well gn-icon-well-sm mb-3">
                      <i :class="`bi ${impactIcons[i % impactIcons.length]}`" aria-hidden="true"></i>
                    </div>
                    <p class="mb-0 detail-card-copy small">{{ item }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ========================================
           WHY CHOOSE US: Differentiators
           ======================================== -->
      <section v-if="detail.differentiators" class="py-5 gn-band-page">
        <div class="container py-4">
          <div class="row">
            <div class="col-lg-10 mx-auto">
              <div class="section-header text-center mb-5">
                <div class="gn-eyebrow mb-3">
                  <i class="bi bi-award" aria-hidden="true"></i>
                  <span>{{ $t('services.details.sectionLabels.whyUs') }}</span>
                </div>
                <h2 class="h2 fw-bold mb-3 detail-section-heading">{{ detail.differentiators.title }}</h2>
              </div>
              <div class="row g-4">
                <div
                  v-for="(diff, i) in detail.differentiators.points"
                  :key="i"
                  class="col-md-6"
                >
                  <div class="diff-card gn-card">
                    <div class="gn-icon-well">
                      <i :class="`bi ${diff.icon || 'bi-check-circle'}`" aria-hidden="true"></i>
                    </div>
                    <div class="diff-content">
                      <h5 class="fw-bold mb-2 detail-card-heading">{{ diff.title }}</h5>
                      <p class="detail-card-copy small mb-0">{{ diff.description }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ========================================
           CLOSING CTA: Architectural Dark Stage
           ======================================== -->
      <section class="py-5 gn-band-alt">
        <div class="container py-3 py-lg-4">
          <div class="gn-cta-stage p-4 p-md-5 text-center">
            <div class="py-3 py-md-4 mx-auto" style="max-width: 780px;">
              <h2 class="display-5 fw-bold text-white mb-3">{{ detail.closing.title }}</h2>
              <p class="fs-5 text-white text-opacity-75 mb-4 pb-1 mx-auto" style="max-width: 680px;">
                {{ detail.closing.subtitle }}
              </p>
              <div class="d-flex flex-column flex-sm-row gap-3 justify-content-center align-items-center">
                <NuxtLink to="/contact" class="gn-btn-primary px-4 px-sm-5">
                  <i class="bi bi-calendar-check" aria-hidden="true"></i>
                  <span>{{ $t('services.details.ctaContact') }}</span>
                </NuxtLink>
                <NuxtLink to="/services" class="gn-btn-ghost-light px-4 px-sm-5">
                  <i class="bi bi-grid-3x3-gap" aria-hidden="true"></i>
                  <span>{{ $t('services.details.ctaLearnAll') }}</span>
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useHead } from '#imports'
import type { LegacyServiceDetail as ServiceDetail } from '~/composables/useServiceDetail'
import { getStaticServiceDetail } from '~/domains/services/data/staticServices'
import Shimmer from '~/components/shared/utils/Shimmer.vue'

const { t, locale } = useI18n()
const route = useRoute()

// Extract slug from route params (dynamic route: /services/[slug])
const slug = computed(() => String(route.params.slug || ''))

// Curated icons for business impact items (cycled by index)
const impactIcons = [
  'bi-lightning-charge-fill',
  'bi-graph-up-arrow',
  'bi-shield-check',
  'bi-person-heart',
  'bi-trophy-fill',
  'bi-file-earmark-check',
]

// Fetch service detail from the gamma-api GraphQL endpoint with bilingual static fallback.
const { detail: apiDetail, loading, error } = useServiceDetail(slug)

const detail = computed<ServiceDetail | null>(() => {
  if (apiDetail.value) return apiDetail.value
  return getStaticServiceDetail(slug.value, locale.value)
})

// SEO meta: reactive getters so tags update once GraphQL or locale changes
useHead(() => ({
  title: detail.value
    ? `${detail.value.name} | Gamma Neutral Consulting`
    : 'Service | Gamma Neutral Consulting',
  meta: [
    {
      name: 'description',
      content:
        detail.value?.hero?.subheadline ||
        detail.value?.howWeDeliver?.description ||
        '',
    },
    { name: 'author', content: 'Gamma Neutral Consulting Inc.' },
  ],
}))

usePageSeo({
  title: () => detail.value ? `${detail.value.name} | Gamma Neutral Consulting` : 'Service | Gamma Neutral Consulting',
  description: () => detail.value?.hero?.subheadline || detail.value?.howWeDeliver?.description || '',
  path: () => `/services/${slug.value}`,
})

// Breadcrumb — reactive via watch so the name populates after fetch
const breadcrumbItems = computed(() => [
  { name: 'Home', url: '/' },
  { name: 'Services', url: '/services' },
  { name: detail.value?.name || slug.value, url: `/services/${slug.value}` },
])
useBreadcrumbSchema(breadcrumbItems.value)
watch(breadcrumbItems, (items) => useBreadcrumbSchema(items), { deep: true })

// Service JSON-LD schema
useHead(() => {
  if (!detail.value) return {}
  const siteUrl = 'https://gammaneutral.com'
  return {
    script: [{
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: detail.value.name,
        description: detail.value.hero?.subheadline || detail.value.howWeDeliver?.description || '',
        url: `${siteUrl}/services/${slug.value}`,
        provider: { '@id': `${siteUrl}/#organization` },
        areaServed: [
          { '@type': 'Country', name: 'Canada' },
          { '@type': 'Country', name: 'United States' },
        ],
        category: 'Information Technology Consulting',
      }),
    }],
  }
})
</script>

<style scoped>
/* ========================================
   HERO
   ======================================== */
.service-detail-hero {
  padding-bottom: 4.25rem;
}

.hero-headline {
  font-size: clamp(2rem, 4.2vw, 3.35rem);
  line-height: 1.12;
  letter-spacing: -0.025em;
}

.hero-subheadline {
  font-size: 1.1rem;
  line-height: 1.65;
  max-width: 660px;
}

/* Hero Stats */
.stat-card {
  padding: 1.25rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 12px;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.stat-value {
  font-size: clamp(1.5rem, 2.8vw, 2.1rem);
  color: #ffffff;
  line-height: 1.1;
  margin-bottom: 0.35rem;
}

.stat-label {
  color: rgba(255, 255, 255, 0.72);
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

/* ========================================
   SECTION HEADERS & TYPOGRAPHY
   ======================================== */
.section-header {
  max-width: 900px;
  margin: 0 auto;
}

.detail-section-heading {
  color: var(--gn-ink);
  letter-spacing: -0.025em;
}

.detail-section-lead {
  color: var(--gn-ink-muted);
  line-height: 1.65;
}

.detail-card-heading {
  color: var(--gn-ink);
  letter-spacing: -0.015em;
}

.detail-card-copy {
  color: var(--gn-ink-muted);
  line-height: 1.6;
}

/* ========================================
   CHALLENGE SECTION
   ======================================== */
@media (min-width: 992px) {
  .challenge-narrative {
    position: sticky;
    top: 108px;
  }
}

.challenge-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.875rem;
}

.challenge-item {
  display: flex;
  align-items: flex-start;
  gap: 1.15rem;
  padding: 1.25rem 1.4rem;
  background: var(--gn-surface-card);
  border: 1px solid var(--gn-border);
  border-left: 3px solid var(--gn-accent);
  border-radius: 12px;
  box-shadow: var(--gn-shadow-card);
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.challenge-item:hover {
  border-color: var(--gn-border-accent);
  border-left-color: var(--gn-accent);
  box-shadow: var(--gn-shadow-card-hover);
  transform: translateY(-2px);
}

.challenge-number {
  font-size: 0.95rem;
  color: var(--gn-accent-text);
  background: var(--gn-accent-soft-bg);
  border: 1px solid var(--gn-accent-soft-border);
  border-radius: 6px;
  min-width: 36px;
  height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.challenge-text {
  color: var(--gn-ink);
  line-height: 1.6;
}

/* ========================================
   HOW WE DELIVER: Detail items
   ======================================== */
.detail-item {
  display: flex;
  align-items: flex-start;
  padding: 1.1rem 1.25rem;
  background: var(--gn-surface-card);
  border: 1px solid var(--gn-border);
  border-radius: 12px;
  box-shadow: var(--gn-shadow-card);
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
  height: 100%;
}

.detail-item:hover {
  border-color: var(--gn-border-accent);
  box-shadow: var(--gn-shadow-card-hover);
  transform: translateY(-2px);
}

.detail-check {
  color: var(--gn-accent-text);
  font-size: 1.1rem;
  flex-shrink: 0;
  margin-top: 2px;
}

.detail-item-text {
  color: var(--gn-ink);
  line-height: 1.55;
}

/* ========================================
   CAPABILITIES MATRIX
   ======================================== */
.capability-card {
  padding: 1.5rem;
  height: 100%;
}

.capability-header {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  margin-bottom: 1.15rem;
  padding-bottom: 1.15rem;
  border-bottom: 1px solid var(--gn-border);
}

.capability-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--gn-ink);
  letter-spacing: -0.015em;
  margin: 0;
}

.capability-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.capability-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.45rem;
  padding: 0.4rem 0;
  font-size: 0.9rem;
  color: var(--gn-ink-muted);
}

.capability-list i {
  color: var(--gn-accent-text);
  font-size: 1rem;
  flex-shrink: 0;
  line-height: 1.4;
}

/* ========================================
   APPROACH TIMELINE
   ======================================== */
.approach-timeline {
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  max-width: 840px;
  margin: 0 auto;
}

.approach-step-item {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  padding: 1.4rem 1.6rem;
}

.approach-number {
  font-size: 0.95rem;
  color: var(--gn-accent-text);
  background: var(--gn-accent-soft-bg);
  border: 1px solid var(--gn-accent-soft-border);
  border-radius: 8px;
  min-width: 42px;
  height: 42px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.approach-content {
  flex: 1;
}

/* ========================================
   INDUSTRY APPLICATIONS
   ======================================== */
.industry-app-card {
  padding: 1.6rem;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.industry-usecase-list {
  list-style: none;
  padding: 0;
  margin: auto 0 0;
}

.industry-usecase-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  padding: 0.5rem 0;
  font-size: 0.875rem;
  color: var(--gn-ink-muted);
  border-top: 1px solid var(--gn-border);
}

.industry-usecase-list li:first-child {
  border-top: none;
  padding-top: 0;
}

.industry-usecase-list i {
  color: var(--gn-accent-text);
  font-size: 1rem;
  flex-shrink: 0;
  line-height: 1.35;
}

/* ========================================
   TECHNOLOGY STACK
   ======================================== */
.tech-badge {
  color: var(--gn-ink);
}

.tech-badge i {
  color: var(--gn-accent-text);
  font-size: 0.8rem;
}

/* ========================================
   IMPACT CARDS
   ======================================== */
.impact-card {
  padding: 1.5rem;
  text-align: center;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

/* ========================================
   DIFFERENTIATORS
   ======================================== */
.diff-card {
  display: flex;
  align-items: flex-start;
  gap: 1.15rem;
  padding: 1.5rem;
  height: 100%;
}

.diff-content {
  flex: 1;
}

/* ========================================
   RESPONSIVE
   ======================================== */
@media (max-width: 991.98px) {
  .challenge-grid {
    padding-top: 1rem;
  }
}

@media (max-width: 767.98px) {
  .hero-headline {
    font-size: 1.95rem;
  }

  .approach-step-item {
    flex-direction: column;
    gap: 0.75rem;
  }

  .diff-card {
    flex-direction: column;
  }
}

@media (prefers-reduced-motion: reduce) {
  .detail-item,
  .challenge-item {
    transition: none !important;
  }

  .detail-item:hover,
  .challenge-item:hover {
    transform: none !important;
  }
}
</style>
