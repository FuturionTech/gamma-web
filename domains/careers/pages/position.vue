<template>
  <div class="position-page">
    <!-- Hero Section: Architectural Dark Stage -->
    <section class="gn-hero-stage">
      <div class="container py-3 py-lg-4">
        <div class="row">
          <div class="col-lg-10">
            <!-- Breadcrumb -->
            <nav aria-label="breadcrumb" class="mb-4">
              <ol class="breadcrumb gn-breadcrumb mb-0">
                <li class="breadcrumb-item">
                  <NuxtLink to="/">{{ $t('breadcrumbs.home') }}</NuxtLink>
                </li>
                <li class="breadcrumb-item">
                  <NuxtLink to="/careers">{{ $t('breadcrumbs.careers') }}</NuxtLink>
                </li>
                <li class="breadcrumb-item active" aria-current="page">{{ position?.title || $t('careers.position.title') }}</li>
              </ol>
            </nav>

            <div v-if="position">
              <h1 class="display-5 fw-bold text-white mb-3 tracking-tight">{{ position.title }}</h1>
              <div class="d-flex flex-wrap gap-2">
                <span class="gn-chip-dark">
                  <i class="bi bi-briefcase" aria-hidden="true"></i>
                  <span>{{ position.department }}</span>
                </span>
                <span class="gn-chip-dark">
                  <i class="bi bi-geo-alt" aria-hidden="true"></i>
                  <span>{{ position.location }}</span>
                </span>
                <span class="gn-chip-dark">
                  <i class="bi bi-clock" aria-hidden="true"></i>
                  <span>{{ position.type }}</span>
                </span>
                <span v-if="position.remote" class="gn-eyebrow-dark">
                  <i class="bi bi-wifi" aria-hidden="true"></i>
                  <span>{{ $t('careers.position.remoteAvailable') }}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Position Details & Application -->
    <section class="py-5 gn-band-alt" v-if="position">
      <div class="container py-3">
        <div class="row g-4 g-lg-5">
          <!-- Left Column: Job Details -->
          <div class="col-lg-8">
            <div class="gn-card-static p-4 mb-4">
              <h3 class="h5 fw-bold mb-3 pos-heading">{{ $t('careers.position.overview') }}</h3>
              <p class="pos-copy">{{ position.description }}</p>

              <div class="row g-3 mt-2">
                <div class="col-sm-6">
                  <div class="d-flex align-items-center">
                    <div class="gn-icon-well gn-icon-well-sm me-3">
                      <i class="bi bi-currency-dollar" aria-hidden="true"></i>
                    </div>
                    <div>
                      <small class="pos-meta d-block">{{ $t('careers.position.salaryRange') }}</small>
                      <strong class="pos-heading gn-mono-index">{{ position.salary }}</strong>
                    </div>
                  </div>
                </div>
                <div class="col-sm-6">
                  <div class="d-flex align-items-center">
                    <div class="gn-icon-well gn-icon-well-sm me-3">
                      <i class="bi bi-graph-up" aria-hidden="true"></i>
                    </div>
                    <div>
                      <small class="pos-meta d-block">{{ $t('careers.position.experience') }}</small>
                      <strong class="pos-heading">{{ position.experience }}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="gn-card-static p-4 mb-4">
              <h3 class="h5 fw-bold mb-3 pos-heading">{{ $t('careers.position.responsibilities') }}</h3>
              <ul class="list-unstyled mb-0">
                <li v-for="(responsibility, index) in position.responsibilities" :key="index" class="d-flex align-items-start gap-2 mb-2 pos-copy">
                  <i class="bi bi-check-circle pos-accent-icon mt-1 flex-shrink-0" aria-hidden="true"></i>
                  <span>{{ responsibility }}</span>
                </li>
              </ul>
            </div>

            <div class="gn-card-static p-4 mb-4">
              <h3 class="h5 fw-bold mb-3 pos-heading">{{ $t('careers.position.requirements') }}</h3>
              <ul class="list-unstyled mb-0">
                <li v-for="(requirement, index) in position.requirements" :key="index" class="d-flex align-items-start gap-2 mb-2 pos-copy">
                  <i class="bi bi-check-circle pos-accent-icon mt-1 flex-shrink-0" aria-hidden="true"></i>
                  <span>{{ requirement }}</span>
                </li>
              </ul>
            </div>

            <div class="gn-card-static p-4 mb-4" v-if="position.niceToHave && position.niceToHave.length">
              <h3 class="h5 fw-bold mb-3 pos-heading">{{ $t('careers.position.niceToHave') }}</h3>
              <ul class="list-unstyled mb-0">
                <li v-for="(nice, index) in position.niceToHave" :key="index" class="d-flex align-items-start gap-2 mb-2 pos-copy">
                  <i class="bi bi-plus-circle pos-accent-icon mt-1 flex-shrink-0" aria-hidden="true"></i>
                  <span>{{ nice }}</span>
                </li>
              </ul>
            </div>

            <div class="gn-card-static p-4">
              <h3 class="h5 fw-bold mb-3 pos-heading">{{ $t('careers.position.whatWeOffer') }}</h3>
              <div class="row g-3">
                <div v-for="(benefit, index) in position.benefits" :key="index" class="col-md-6">
                  <div class="d-flex align-items-start gap-2 pos-copy">
                    <i class="bi bi-check2-circle pos-accent-icon mt-1 flex-shrink-0" aria-hidden="true"></i>
                    <span>{{ benefit }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column: Application Card -->
          <div class="col-lg-4">
            <div class="gn-card-static p-4 sticky-panel">
              <h3 class="h5 fw-bold mb-4 pos-heading">{{ $t('careers.position.applyTitle') }}</h3>

              <div class="text-center">
                <div class="gn-icon-well mx-auto mb-3">
                  <i class="bi bi-envelope-paper" aria-hidden="true"></i>
                </div>
                <h5 class="fw-bold mb-2 pos-heading">{{ $t('careers.position.applyViaEmail') }}</h5>
                <p class="pos-copy small mb-4">
                  {{ $t('careers.position.applyDescription', { position: position.title }) }}
                </p>
                <a :href="mailtoLink" class="gn-btn-primary w-100 mb-3">
                  <i class="bi bi-envelope" aria-hidden="true"></i>
                  <span>{{ $t('careers.position.sendApplication') }}</span>
                </a>
                <p class="pos-meta small mb-0">
                  {{ $t('careers.position.applyInstructions') }}
                </p>
              </div>
            </div>

            <div class="gn-card-static p-4 mt-4">
              <h5 class="fw-bold mb-3 pos-heading">{{ $t('careers.position.whyJoinTitle') }}</h5>
              <ul class="list-unstyled mb-0">
                <li v-for="(item, idx) in tmList('careers.position.whyJoinItems')" :key="idx" class="d-flex align-items-start gap-2 pos-copy small" :class="{ 'mb-2': idx < 4 }">
                  <i class="bi bi-check2 pos-accent-icon mt-1 flex-shrink-0" aria-hidden="true"></i>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Position Not Found -->
    <section class="py-5 gn-band-page text-center" v-else>
      <div class="container py-5">
        <div class="gn-card-static p-5 mx-auto" style="max-width: 560px;">
          <div class="gn-icon-well mx-auto mb-3">
            <i class="bi bi-exclamation-circle" aria-hidden="true"></i>
          </div>
          <h2 class="h3 fw-bold mb-2 pos-heading">{{ $t('careers.position.notFound') }}</h2>
          <p class="pos-copy mb-4">
            {{ $t('careers.position.notFoundDescription') }}
          </p>
          <div class="d-flex flex-column flex-sm-row justify-content-center gap-3">
            <a :href="company.mailtoHref" class="gn-btn-primary gn-btn-sm">
              <i class="bi bi-envelope" aria-hidden="true"></i>
              <span>{{ $t('careers.position.sendUsResume') }}</span>
            </a>
            <NuxtLink to="/careers" class="gn-btn-outline gn-btn-sm">
              {{ $t('careers.position.backToCareers') }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { getPositionById, type JobPosition } from '~/domains/careers/data/positions'

const { tmList } = useI18n()
const route = useRoute()
const position = ref<JobPosition | undefined>()
const company = useCompanyInfo()

position.value = getPositionById(route.params.id as string)

const mailtoLink = computed(() => {
  if (!position.value) return company.mailtoHref
  const subject = encodeURIComponent(`Application: ${position.value.title}`)
  const body = encodeURIComponent(
    `Hi Gamma Neutral Consulting Careers Team,\n\nI am writing to express my interest in the ${position.value.title} position (${position.value.department}).\n\nPlease find my resume attached.\n\nBest regards`
  )
  return `${company.mailtoHref}?subject=${subject}&body=${body}`
})

const posTitle = position.value ? `${position.value.title} - Careers at Gamma Neutral Consulting` : 'Position - Gamma Neutral Consulting'
const posDescription = position.value
  ? `Apply for ${position.value.title} position at Gamma Neutral Consulting. ${position.value.summary}`
  : 'View job position details and apply at Gamma Neutral Consulting.'
useHead({
  title: posTitle,
  meta: [
    { name: 'description', content: posDescription },
  ],
})
usePageSeo({
  title: posTitle,
  description: posDescription,
  path: `/careers/${route.params.id}`,
})
useBreadcrumbSchema([
  { name: 'Home', url: '/' },
  { name: 'Careers', url: '/careers' },
  { name: position.value?.title || 'Position', url: `/careers/${route.params.id}` },
])
</script>

<style scoped>
.tracking-tight {
  letter-spacing: -0.025em;
}

.pos-heading {
  color: var(--gn-ink);
  letter-spacing: -0.015em;
}

.pos-copy {
  color: var(--gn-ink-muted);
  line-height: 1.65;
}

.pos-meta {
  color: var(--gn-ink-subtle);
}

.pos-accent-icon {
  color: var(--gn-accent-text);
}

@media (min-width: 992px) {
  .sticky-panel {
    position: sticky;
    top: 100px;
  }
}
</style>
