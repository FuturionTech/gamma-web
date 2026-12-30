<template>
  <div class="about-page">
    <!-- Hero Section: Architectural Dark Stage -->
    <section class="gn-hero-stage">
      <div class="container py-3 py-lg-4">
        <div class="row align-items-center">
          <div class="col-lg-10 mx-auto text-center">
            <!-- Breadcrumb -->
            <nav aria-label="breadcrumb" class="mb-4">
              <ol class="breadcrumb gn-breadcrumb justify-content-center mb-0">
                <li class="breadcrumb-item">
                  <NuxtLink to="/">{{ $t('breadcrumbs.home') }}</NuxtLink>
                </li>
                <li class="breadcrumb-item active" aria-current="page">{{ $t('breadcrumbs.about') }}</li>
              </ol>
            </nav>

            <!-- Location / Founding Eyebrow -->
            <div class="about-hero-pill gn-eyebrow-dark mb-3">
              <i class="bi bi-geo-alt" aria-hidden="true"></i>
              <span>{{ $t('about.heroBadge') }}</span>
            </div>

            <h1 class="display-4 text-white fw-bold mb-2 tracking-tight">
              {{ $t('about.pageTitle') }}
            </h1>

            <p class="fs-5 about-badge-line fw-semibold mb-3">
              {{ $t('about.badge') }}
            </p>

            <p class="fs-5 text-white text-opacity-75 mb-4 mx-auto" style="max-width: 720px;">
              {{ $t('about.intro') }}
            </p>

            <!-- Point of View Editorial Callout -->
            <div class="pov-callout p-4 mb-4 mx-auto text-start" style="max-width: 840px;">
              <h3 class="h6 text-white fw-bold mb-2 d-flex align-items-center gap-2">
                <i class="bi bi-compass pov-icon" aria-hidden="true"></i>
                <span>{{ $t('about.pointOfView.title') }}</span>
              </h3>
              <p class="text-white text-opacity-75 mb-0 small leading-relaxed">
                {{ $t('about.pointOfView.content') }}
              </p>
            </div>

            <!-- CTAs -->
            <div class="d-flex flex-column flex-sm-row gap-3 justify-content-center align-items-center">
              <NuxtLink to="/contact" class="gn-btn-light px-4">
                <i class="bi bi-calendar-check" aria-hidden="true"></i>
                <span>{{ $t('about.ctaPrimary') }}</span>
              </NuxtLink>
              <NuxtLink to="/services" class="gn-btn-ghost-light px-4">
                <i class="bi bi-grid-3x3-gap" aria-hidden="true"></i>
                <span>{{ $t('about.ctaSecondary') }}</span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Company Overview -->
    <section class="py-5 gn-band-page position-relative overflow-hidden">
      <div class="container py-4 py-lg-5 position-relative z-1">
        <div class="row align-items-start g-5">
          <!-- Left Text Content -->
          <div class="col-lg-6">
            <div class="pe-lg-4">
              <div class="gn-eyebrow mb-3">
                <i class="bi bi-building" aria-hidden="true"></i>
                <span>{{ $t('about.companyOverview.badge') }}</span>
              </div>
              <h2 class="display-5 fw-bold mb-3 tracking-tight about-heading">
                {{ $t('about.companyOverview.title') }}
              </h2>
              <p class="fs-5 mb-4 lh-lg about-body-text">
                <strong class="about-strong">{{ $t('about.companyOverview.company') }}</strong> {{ $t('about.companyOverview.description', { company: '' }).trim() }}
              </p>

              <!-- Company Details Card -->
              <div class="gn-card-static p-4">
                <div class="row g-4">
                  <div class="col-sm-6">
                    <div class="d-flex align-items-start">
                      <div class="gn-icon-well gn-icon-well-sm me-3">
                        <i class="bi bi-pin-map" aria-hidden="true"></i>
                      </div>
                      <div>
                        <small class="about-meta-label d-block mb-1">{{ $t('about.companyOverview.headquarters') }}</small>
                        <strong class="fs-6 d-block lh-sm about-strong">{{ company.address.line1 }}<br/>{{ company.address.line2 }}</strong>
                      </div>
                    </div>
                  </div>
                  <div class="col-sm-6">
                    <div class="d-flex align-items-start">
                      <div class="gn-icon-well gn-icon-well-sm me-3">
                        <i class="bi bi-calendar-check" aria-hidden="true"></i>
                      </div>
                      <div>
                        <small class="about-meta-label d-block mb-1">{{ $t('about.companyOverview.incorporated') }}</small>
                        <strong class="fs-6 d-block lh-sm about-strong gn-mono-index">{{ $t('about.companyOverview.incorporatedDate') }}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Values Grid (Equal-height 2x2) -->
          <div class="col-lg-6">
            <div class="row g-4">
              <div class="col-sm-6">
                <div class="gn-card p-4 h-100">
                  <div class="gn-icon-well mb-3">
                    <i class="bi bi-shield-check" aria-hidden="true"></i>
                  </div>
                  <h5 class="fw-bold mb-2 about-heading">{{ $t('about.values.rigor') }}</h5>
                  <p class="about-body-text small mb-0 lh-base">{{ $t('about.values.rigorDesc') }}</p>
                </div>
              </div>
              <div class="col-sm-6">
                <div class="gn-card p-4 h-100">
                  <div class="gn-icon-well mb-3">
                    <i class="bi bi-lightbulb" aria-hidden="true"></i>
                  </div>
                  <h5 class="fw-bold mb-2 about-heading">{{ $t('about.values.clarity') }}</h5>
                  <p class="about-body-text small mb-0 lh-base">{{ $t('about.values.clarityDesc') }}</p>
                </div>
              </div>
              <div class="col-sm-6">
                <div class="gn-card p-4 h-100">
                  <div class="gn-icon-well mb-3">
                    <i class="bi bi-people" aria-hidden="true"></i>
                  </div>
                  <h5 class="fw-bold mb-2 about-heading">{{ $t('about.values.partnership') }}</h5>
                  <p class="about-body-text small mb-0 lh-base">{{ $t('about.values.partnershipDesc') }}</p>
                </div>
              </div>
              <div class="col-sm-6">
                <div class="gn-card p-4 h-100">
                  <div class="gn-icon-well mb-3">
                    <i class="bi bi-graph-up-arrow" aria-hidden="true"></i>
                  </div>
                  <h5 class="fw-bold mb-2 about-heading">{{ $t('about.values.impact') }}</h5>
                  <p class="about-body-text small mb-0 lh-base">{{ $t('about.values.impactDesc') }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- How We Work -->
    <section class="py-5 gn-band-alt">
      <div class="container py-4">
        <div class="text-center mb-5">
          <h2 class="h2 fw-bold mb-2 about-heading">{{ $t('about.howWeWork.title') }}</h2>
          <p class="fs-6 about-body-text mx-auto mb-0" style="max-width: 620px;">
            {{ $t('about.howWeWork.subtitle') }}
          </p>
        </div>

        <div class="row g-4">
          <div class="col-md-6 col-lg-3" v-for="(step, idx) in workSteps" :key="step.key">
            <div class="capability-card gn-card h-100 p-4">
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="gn-icon-well gn-icon-well-sm">
                  <i :class="`bi ${step.icon}`" aria-hidden="true"></i>
                </div>
                <span class="gn-mono-index step-index">{{ String(idx + 1).padStart(2, '0') }}</span>
              </div>
              <h4 class="h5 fw-bold mb-2 about-heading">{{ $t(`about.howWeWork.${step.key}.title`) }}</h4>
              <p class="about-body-text small mb-0 lh-base">
                {{ $t(`about.howWeWork.${step.key}.description`) }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team / Growing Team Section -->
    <section class="py-5 gn-band-page">
      <div class="container py-4">
        <div class="text-center mb-4">
          <h2 class="h2 fw-bold mb-2 about-heading">{{ $t('about.team.title') }}</h2>
          <p class="fs-6 about-body-text mx-auto mb-0" style="max-width: 600px;">
            {{ $t('about.team.subtitle') }}
          </p>
        </div>

        <div class="row justify-content-center">
          <div class="col-lg-8">
            <div class="gn-card-static growing-team-card p-4 p-lg-5 text-center">
              <div class="gn-icon-well mx-auto mb-3">
                <i class="bi bi-people" aria-hidden="true"></i>
              </div>
              <h3 class="h4 fw-bold mb-2 about-heading">{{ $t('about.growingTeam.title') }}</h3>
              <p class="about-body-text fs-6 mb-4 mx-auto" style="max-width: 560px;">
                {{ $t('about.growingTeam.description') }}
              </p>
              <NuxtLink to="/careers" class="gn-btn-outline gn-btn-sm">
                <i class="bi bi-briefcase" aria-hidden="true"></i>
                <span>{{ $t('about.growingTeam.cta') }}</span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Final CTA: Architectural Dark Stage -->
    <section class="py-5 gn-band-alt">
      <div class="container py-3 py-lg-4">
        <div class="gn-cta-stage p-4 p-md-5 text-center">
          <div class="py-3 py-md-4 mx-auto" style="max-width: 760px;">
            <h2 class="display-5 fw-bold text-white mb-3 tracking-tight">
              {{ $t('about.ctaBottom.title') }}
            </h2>
            <p class="fs-5 text-white text-opacity-75 mb-4">
              {{ $t('about.ctaBottom.subtitle') }}
            </p>
            <div class="d-flex flex-column flex-sm-row gap-3 justify-content-center align-items-center">
              <NuxtLink to="/contact" class="gn-btn-primary px-4 px-sm-5">
                <i class="bi bi-calendar-check" aria-hidden="true"></i>
                <span>{{ $t('about.ctaBottom.ctaPrimary') }}</span>
              </NuxtLink>
              <NuxtLink to="/services" class="gn-btn-ghost-light px-4 px-sm-5">
                <i class="bi bi-grid-3x3-gap" aria-hidden="true"></i>
                <span>{{ $t('about.ctaBottom.ctaSecondary') }}</span>
              </NuxtLink>
            </div>
            <p class="text-white text-opacity-50 mt-4 mb-0 small">
              {{ $t('about.ctaBottom.noCommitment') }}
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const company = useCompanyInfo()

const workSteps = [
  { key: 'discoveryWorkshops', icon: 'bi-search' },
  { key: 'architectureDecisions', icon: 'bi-diagram-3' },
  { key: 'iterativeDelivery', icon: 'bi-arrow-repeat' },
  { key: 'knowledgeTransfer', icon: 'bi-book' },
]

const aboutTitle = 'About Us | AI & Data Consulting Firm Toronto | Gamma Neutral Consulting'
const aboutDescription = 'Gamma Neutral Consulting bridges the gap between AI prototypes and production systems. Engineering discipline for data and AI consulting in Toronto.'
useHead({
  title: aboutTitle,
  meta: [
    { name: 'description', content: aboutDescription },
    { name: 'keywords', content: 'Artificial Intelligence consulting Toronto, AI consulting, data engineering firm, about Gamma Neutral Consulting, data consulting Canada' },
  ],
})
usePageSeo({
  title: aboutTitle,
  description: aboutDescription,
  path: '/about',
})
useBreadcrumbSchema([
  { name: 'Home', url: '/' },
  { name: 'About', url: '/about' },
])
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: aboutTitle,
      description: aboutDescription,
      url: 'https://gammaneutral.com/about',
      isPartOf: { '@id': 'https://gammaneutral.com/#website' },
      about: { '@id': 'https://gammaneutral.com/#organization' },
    }),
  }],
})
</script>

<style scoped>
.tracking-tight {
  letter-spacing: -0.025em;
}

.leading-relaxed {
  line-height: 1.65;
}

.about-hero-pill {
  background: rgba(139, 92, 246, 0.16);
  border: 1px solid rgba(167, 139, 250, 0.34);
  color: #e9d5ff;
}

.about-badge-line {
  color: #a78bfa;
}

.pov-callout {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-left: 3px solid #8b5cf6;
  border-radius: 12px;
}

.pov-icon {
  color: #a78bfa;
}

.about-heading {
  color: var(--gn-ink);
  letter-spacing: -0.02em;
}

.about-strong {
  color: var(--gn-ink);
}

.about-body-text {
  color: var(--gn-ink-muted);
}

.about-meta-label {
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--gn-ink-subtle);
}

.step-index {
  font-size: 0.85rem;
  color: var(--gn-accent-text);
}

.growing-team-card {
  border-color: var(--gn-border-accent);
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
