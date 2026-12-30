<template>
  <div class="careers-page">
    <!-- Hero Section: Architectural Dark Stage -->
    <section class="gn-hero-stage">
      <div class="container py-3 py-lg-4">
        <div class="row">
          <div class="col-lg-10 col-xl-9">
            <!-- Breadcrumb -->
            <nav aria-label="breadcrumb" class="mb-4">
              <ol class="breadcrumb gn-breadcrumb mb-0">
                <li class="breadcrumb-item">
                  <NuxtLink to="/">{{ $t('breadcrumbs.home') }}</NuxtLink>
                </li>
                <li class="breadcrumb-item">
                  <NuxtLink to="/about">{{ $t('careers.breadcrumbAbout') }}</NuxtLink>
                </li>
                <li class="breadcrumb-item active" aria-current="page">{{ $t('careers.breadcrumbCareers') }}</li>
              </ol>
            </nav>

            <h1 class="display-4 fw-bold text-white mb-3 tracking-tight">{{ $t('careers.pageTitle') }}</h1>
            <p class="fs-5 text-white text-opacity-75 mb-0" style="max-width: 700px;">
              {{ $t('careers.subtitle') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Join Us -->
    <section class="py-5 gn-band-page">
      <div class="container py-4">
        <div class="text-center mb-5">
          <div class="gn-eyebrow mb-3">{{ $t('careers.whyJoin.badge') }}</div>
          <h2 class="h2 fw-bold mb-2 careers-heading">{{ $t('careers.whyJoin.title') }}</h2>
          <p class="fs-6 careers-copy mx-auto mb-0" style="max-width: 700px;">
            {{ $t('careers.whyJoin.subtitle') }}
          </p>
        </div>

        <div class="row g-4">
          <div class="col-md-6 col-lg-4">
            <div class="gn-card h-100 p-4">
              <div class="gn-icon-well mb-3">
                <i class="bi bi-graph-up" aria-hidden="true"></i>
              </div>
              <h5 class="fw-bold mb-2 careers-heading">{{ $t('careers.whyJoin.careerGrowth.title') }}</h5>
              <p class="careers-copy small mb-0">
                {{ $t('careers.whyJoin.careerGrowth.description') }}
              </p>
            </div>
          </div>

          <div class="col-md-6 col-lg-4">
            <div class="gn-card h-100 p-4">
              <div class="gn-icon-well mb-3">
                <i class="bi bi-heart" aria-hidden="true"></i>
              </div>
              <h5 class="fw-bold mb-2 careers-heading">{{ $t('careers.whyJoin.workLife.title') }}</h5>
              <p class="careers-copy small mb-0">
                {{ $t('careers.whyJoin.workLife.description') }}
              </p>
            </div>
          </div>

          <div class="col-md-6 col-lg-4">
            <div class="gn-card h-100 p-4">
              <div class="gn-icon-well mb-3">
                <i class="bi bi-trophy" aria-hidden="true"></i>
              </div>
              <h5 class="fw-bold mb-2 careers-heading">{{ $t('careers.whyJoin.impactful.title') }}</h5>
              <p class="careers-copy small mb-0">
                {{ $t('careers.whyJoin.impactful.description') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Open Positions -->
    <section class="py-5 gn-band-alt">
      <div class="container py-4">
        <div class="text-center mb-5">
          <div class="gn-eyebrow mb-3">
            <i class="bi bi-briefcase" aria-hidden="true"></i>
            <span>{{ $t('careers.openPositions.badge', 'Open Positions') }}</span>
          </div>
          <h2 class="h2 fw-bold mb-2 careers-heading">{{ $t('careers.openPositions.title', 'Current Opportunities') }}</h2>
          <p class="fs-6 careers-copy mx-auto mb-0" style="max-width: 600px;">
            {{ $t('careers.openPositions.subtitle', 'Join our team and help shape the future of data and AI consulting.') }}
          </p>
        </div>

        <!-- Shimmer Loading State -->
        <div v-if="careersStore.loading" class="row g-4 justify-content-center">
          <div class="col-lg-8">
            <div v-for="n in 4" :key="n" class="gn-card-static p-4 mb-3">
              <div class="d-flex justify-content-between align-items-start mb-3">
                <div class="flex-grow-1">
                  <Shimmer width="65%" height="1.5rem" radius="6px" class="mb-3" />
                  <Shimmer :width="`${35 + (n * 10) % 25}%`" height="0.875rem" radius="6px" />
                </div>
                <Shimmer width="90px" height="28px" radius="6px" />
              </div>
              <div class="d-flex flex-wrap gap-2 mt-3">
                <Shimmer width="120px" height="28px" radius="6px" />
                <Shimmer width="140px" height="28px" radius="6px" />
                <Shimmer width="100px" height="28px" radius="6px" />
              </div>
              <Shimmer width="100%" height="0.875rem" radius="6px" class="mt-3 mb-2" />
              <Shimmer width="85%" height="0.875rem" radius="6px" />
            </div>
          </div>
        </div>

        <!-- Error State -->
        <div v-else-if="careersStore.error" class="text-center py-4">
          <div class="gn-card-static p-5 mx-auto" style="max-width: 560px;">
            <div class="gn-icon-well mx-auto mb-3">
              <i class="bi bi-cloud-slash" aria-hidden="true"></i>
            </div>
            <h3 class="h5 fw-bold mb-2 careers-heading">{{ $t('careers.errorTitle', 'Unable to Load Positions') }}</h3>
            <p class="careers-copy mb-4">{{ $t('careers.errorMessage', 'We could not retrieve our current openings. Please try again.') }}</p>
            <button type="button" class="gn-btn-primary gn-btn-sm mx-auto" @click="careersStore.fetchPositions()">
              <i class="bi bi-arrow-clockwise" aria-hidden="true"></i>
              <span>{{ $t('careers.retry', 'Retry') }}</span>
            </button>
          </div>
        </div>

        <!-- No Current Openings -->
        <div v-else-if="careersStore.positions.length === 0" class="row justify-content-center">
          <div class="col-lg-7">
            <div class="gn-card-static p-4 p-md-5 text-center">
              <div class="gn-icon-well mx-auto mb-4">
                <i class="bi bi-briefcase" aria-hidden="true"></i>
              </div>
              <h3 class="h3 fw-bold mb-3 careers-heading">{{ $t('careers.noOpenings.title') }}</h3>
              <p class="fs-6 careers-copy mb-3 mx-auto" style="max-width: 560px;">
                {{ $t('careers.noOpenings.description') }}
              </p>
              <p class="careers-copy small mb-4">
                {{ $t('careers.noOpenings.resumePrompt') }}
              </p>
              <a :href="company.mailtoHref" class="gn-btn-primary px-4 px-sm-5">
                <i class="bi bi-envelope" aria-hidden="true"></i>
                <span>{{ $t('careers.noOpenings.sendResume') }}</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Job Listings -->
        <div v-else class="row g-4 justify-content-center">
          <div class="col-lg-8">
            <NuxtLink
              v-for="position in careersStore.positions"
              :key="position.id"
              :to="`/careers/${position.id}`"
              class="gn-card p-4 mb-3 text-decoration-none d-block job-card"
            >
              <div class="d-flex justify-content-between align-items-start gap-3 mb-2">
                <h3 class="h5 fw-bold mb-0 job-card-title">{{ position.title }}</h3>
                <span v-if="position.is_remote" class="gn-eyebrow flex-shrink-0">
                  <i class="bi bi-wifi" aria-hidden="true"></i>
                  <span>{{ $t('careers.remote', 'Remote') }}</span>
                </span>
              </div>
              <div class="d-flex flex-wrap gap-2 mt-3 mb-3">
                <span class="gn-chip">
                  <i class="bi bi-building" aria-hidden="true"></i>
                  <span>{{ position.department }}</span>
                </span>
                <span class="gn-chip">
                  <i class="bi bi-geo-alt" aria-hidden="true"></i>
                  <span>{{ position.location }}</span>
                </span>
                <span class="gn-chip">
                  <i class="bi bi-clock" aria-hidden="true"></i>
                  <span>{{ formatJobType(position.job_type) }}</span>
                </span>
              </div>
              <p class="careers-copy small mb-0 lh-base job-description">
                {{ truncate(position.description, 180) }}
              </p>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section: Architectural Dark Stage -->
    <section class="py-5 gn-band-page">
      <div class="container py-3 py-lg-4">
        <div class="gn-cta-stage p-4 p-md-5 text-center">
          <div class="py-3 py-md-4 mx-auto" style="max-width: 720px;">
            <h2 class="display-5 fw-bold text-white mb-3 tracking-tight">{{ $t('careers.stayConnected.title') }}</h2>
            <p class="fs-5 text-white text-opacity-75 mb-4">
              {{ $t('careers.stayConnected.subtitle') }}
            </p>
            <div class="d-flex flex-column flex-sm-row justify-content-center gap-3">
              <a :href="company.mailtoHref" class="gn-btn-primary px-4 px-sm-5">
                <i class="bi bi-envelope" aria-hidden="true"></i>
                <span>{{ $t('careers.stayConnected.sendResume') }}</span>
              </a>
              <NuxtLink to="/contact" class="gn-btn-ghost-light px-4 px-sm-5">
                {{ $t('careers.stayConnected.bookCall') }}
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { watch, onMounted } from 'vue'
import Shimmer from '~/components/shared/utils/Shimmer.vue'
import { useCareersStore } from '~/domains/careers/stores/useCareersStore'

const { $trackEvent } = useNuxtApp()
const { locale } = useI18n()
const company = useCompanyInfo()
const careersStore = useCareersStore()

const formatJobType = (type: string): string => {
  const map: Record<string, string> = {
    FULL_TIME: 'Full-time',
    PART_TIME: 'Part-time',
    CONTRACT: 'Contract',
    INTERNSHIP: 'Internship',
    FREELANCE: 'Freelance',
  }
  return map[type] || type.replace(/_/g, ' ')
}

const truncate = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).replace(/\s+\S*$/, '') + '...'
}

onMounted(() => {
  careersStore.fetchPositions()
  $trackEvent('careers_page_view')
})

watch(locale, () => {
  careersStore.fetchPositions()
})

const careersTitle = 'Careers | AI & Data Jobs Toronto | Gamma Neutral Consulting'
const careersDescription = 'Join Gamma Neutral Consulting. We are building a team of experienced consultants in data engineering, ML operations, cloud architecture, and cybersecurity in Toronto.'
useHead({
  title: careersTitle,
  meta: [
    { name: 'description', content: careersDescription },
    { name: 'keywords', content: 'Gamma Neutral Consulting careers, Toronto tech jobs, data engineering careers, Artificial Intelligence consulting jobs, AI consulting jobs' },
  ],
})
usePageSeo({
  title: careersTitle,
  description: careersDescription,
  path: '/careers',
})
useBreadcrumbSchema([
  { name: 'Home', url: '/' },
  { name: 'Careers', url: '/careers' },
])
</script>

<style scoped>
.tracking-tight {
  letter-spacing: -0.025em;
}

.careers-heading {
  color: var(--gn-ink);
  letter-spacing: -0.02em;
}

.careers-copy {
  color: var(--gn-ink-muted);
  line-height: 1.65;
}

.job-card-title {
  color: var(--gn-ink);
  transition: color 0.15s ease;
}

.job-card:hover .job-card-title {
  color: var(--gn-accent-text);
}

.job-description {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@media (max-width: 767.98px) {
  .display-4 {
    font-size: 2rem;
  }

  .display-5 {
    font-size: 1.75rem;
  }
}
</style>
