<template>
  <div class="contact-page">
    <!-- Hero Section: Architectural Dark Stage -->
    <section class="gn-hero-stage">
      <div class="container py-3 py-lg-4">
        <div class="row align-items-center">
          <div class="col-lg-8 text-center text-lg-start">
            <!-- Breadcrumb -->
            <nav aria-label="breadcrumb" class="mb-4 reveal-fade-up">
              <ol class="breadcrumb gn-breadcrumb justify-content-center justify-content-lg-start mb-0">
                <li class="breadcrumb-item">
                  <NuxtLink to="/">
                    {{ $t('breadcrumbs.home') }}
                  </NuxtLink>
                </li>
                <li class="breadcrumb-item active" aria-current="page">
                  {{ $t('breadcrumbs.contact') }}
                </li>
              </ol>
            </nav>

            <!-- Page Title -->
            <h1 class="display-3 fw-bold text-white mb-3 tracking-tight reveal-fade-up-1">
              {{ $t('contact.pageTitle') }}
            </h1>
            <p class="fs-5 text-white text-opacity-75 mb-4 pb-1 leading-relaxed reveal-fade-up-2 max-w-560">
              {{ $t('contact.subtitle') }}
            </p>

            <!-- Quick Contact Tile -->
            <a :href="company.mailtoHref" class="contact-email-tile reveal-fade-up-3 text-decoration-none">
              <span class="contact-email-icon" aria-hidden="true">
                <i class="bi bi-envelope"></i>
              </span>
              <span class="text-start">
                <span class="contact-email-label d-block">{{ $t('contact.emailUs') }}</span>
                <span class="text-white fw-semibold">{{ company.email }}</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Contact Section -->
    <section class="py-5 gn-band-alt position-relative">
      <div class="container py-4 position-relative z-1">
        <div class="row g-4 g-lg-5 align-items-start">
          <!-- Contact Form Panel -->
          <div class="col-lg-7">
            <div class="gn-card-static p-4 p-md-5 reveal-fade-up">
              <div class="mb-4 pb-3 form-panel-header">
                <h2 class="h3 fw-bold tracking-tight mb-0 contact-heading">{{ $t('contact.form.title') }}</h2>
              </div>
              <ContactForm />
            </div>
          </div>

          <!-- Information Sidebar -->
          <div class="col-lg-5">
            <div class="sidebar-sticky reveal-fade-right">
              <!-- What to Expect -->
              <div class="gn-card-static p-4 p-md-5 mb-4">
                <h3 class="h5 fw-bold mb-4 tracking-tight d-flex align-items-center contact-heading">
                  <span class="indicator me-2" aria-hidden="true"></span>
                  <span>{{ $t('contact.whatToExpect.title') }}</span>
                </h3>

                <div class="expect-list">
                  <div class="expect-item d-flex align-items-start">
                    <div class="gn-icon-well gn-icon-well-sm me-3">
                      <i class="bi bi-lightning-charge" aria-hidden="true"></i>
                    </div>
                    <div>
                      <h4 class="h6 fw-bold mb-1 contact-heading">{{ $t('contact.whatToExpect.quickResponse') }}</h4>
                      <p class="contact-copy small mb-0">{{ $t('contact.whatToExpect.quickResponseDesc') }}</p>
                    </div>
                  </div>

                  <div class="expect-item d-flex align-items-start">
                    <div class="gn-icon-well gn-icon-well-sm me-3">
                      <i class="bi bi-calendar-check" aria-hidden="true"></i>
                    </div>
                    <div>
                      <h4 class="h6 fw-bold mb-1 contact-heading">{{ $t('contact.whatToExpect.freeConsultation') }}</h4>
                      <p class="contact-copy small mb-0">{{ $t('contact.whatToExpect.freeConsultationDesc') }}</p>
                    </div>
                  </div>

                  <div class="expect-item d-flex align-items-start">
                    <div class="gn-icon-well gn-icon-well-sm me-3">
                      <i class="bi bi-clock-history" aria-hidden="true"></i>
                    </div>
                    <div>
                      <h4 class="h6 fw-bold mb-1 contact-heading">{{ $t('contact.whatToExpect.duration') }}</h4>
                      <p class="contact-copy small mb-0">{{ $t('contact.whatToExpect.durationDesc') }}</p>
                    </div>
                  </div>

                  <div class="expect-item d-flex align-items-start">
                    <div class="gn-icon-well gn-icon-well-sm me-3">
                      <i class="bi bi-hand-thumbs-up" aria-hidden="true"></i>
                    </div>
                    <div>
                      <h4 class="h6 fw-bold mb-1 contact-heading">{{ $t('contact.whatToExpect.noObligation') }}</h4>
                      <p class="contact-copy small mb-0">{{ $t('contact.whatToExpect.noObligationDesc') }}</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Office & Hours -->
              <div class="row g-3">
                <div class="col-md-6 col-lg-12">
                  <div class="gn-card-static p-4">
                    <div class="d-flex align-items-center mb-3">
                      <div class="gn-icon-well gn-icon-well-sm me-3">
                        <i class="bi bi-geo-alt" aria-hidden="true"></i>
                      </div>
                      <h5 class="h6 fw-bold mb-0 contact-heading">{{ $t('contact.office.title') }}</h5>
                    </div>
                    <p class="contact-copy small mb-3">
                      {{ company.address.line1 }}<br>
                      {{ company.address.line2 }}, {{ company.address.country }}
                    </p>
                    <a :href="company.address.googleMapsUrl" target="_blank" rel="noopener noreferrer" class="office-link small fw-semibold d-inline-flex align-items-center gap-1">
                      <span>{{ $t('contact.office.getDirections') }}</span>
                      <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
                    </a>
                  </div>
                </div>

                <div class="col-md-6 col-lg-12">
                  <div class="gn-card-static p-4">
                    <div class="d-flex align-items-center mb-3">
                      <div class="gn-icon-well gn-icon-well-sm me-3">
                        <i class="bi bi-calendar3" aria-hidden="true"></i>
                      </div>
                      <h5 class="h6 fw-bold mb-0 contact-heading">{{ $t('contact.hours.title') }}</h5>
                    </div>
                    <div class="hour-row d-flex justify-content-between mb-2">
                      <span class="contact-copy small">{{ $t('contact.hours.weekdays') }}</span>
                      <span class="contact-heading fw-semibold small gn-mono-index">{{ $t('contact.hours.weekdaysTime') }}</span>
                    </div>
                    <div class="hour-row d-flex justify-content-between">
                      <span class="contact-copy small">{{ $t('contact.hours.weekends') }}</span>
                      <span class="contact-subtle small fw-semibold">{{ $t('contact.hours.closed') }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useHead } from '#imports'
import ContactForm from '~/domains/contactus/components/ContactForm'

const company = useCompanyInfo()

const contactTitle = 'Contact Us | Book a Discovery Call | Gamma Neutral Consulting'
const contactDescription = 'Book a discovery call with Gamma Neutral Consulting. Tell us about your data and AI challenges, and we will outline a practical path forward.'
useHead({
  title: contactTitle,
  meta: [
    { name: 'description', content: contactDescription },
    { name: 'keywords', content: 'contact Gamma Neutral Consulting, Artificial Intelligence consulting Toronto, AI consulting, data consulting discovery call, book consultation' },
    { name: 'author', content: 'Gamma Neutral Consulting Inc.' },
  ],
})
usePageSeo({
  title: contactTitle,
  description: contactDescription,
  path: '/contact',
})
useBreadcrumbSchema([
  { name: 'Home', url: '/' },
  { name: 'Contact', url: '/contact' },
])
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: contactTitle,
      description: contactDescription,
      url: 'https://gammaneutral.com/contact',
      isPartOf: { '@id': 'https://gammaneutral.com/#website' },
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

.max-w-560 {
  max-width: 560px;
}

.contact-email-tile {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 52px;
  padding: 0.5rem 1.15rem 0.5rem 0.5rem;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.14);
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.contact-email-tile:hover {
  border-color: rgba(167, 139, 250, 0.5);
  background: rgba(139, 92, 246, 0.12);
}

.contact-email-icon {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: #7c3aed;
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.95rem;
}

.contact-email-label {
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: rgba(255, 255, 255, 0.55);
  line-height: 1.2;
}

.form-panel-header {
  border-bottom: 1px solid var(--gn-border);
}

.contact-heading {
  color: var(--gn-ink);
}

.contact-copy {
  color: var(--gn-ink-muted);
  line-height: 1.55;
}

.contact-subtle {
  color: var(--gn-ink-subtle);
}

.sidebar-sticky {
  position: sticky;
  top: 100px;
}

.indicator {
  width: 8px;
  height: 8px;
  background: var(--gn-accent);
  border-radius: 2px;
  display: inline-block;
}

.expect-list {
  display: flex;
  flex-direction: column;
}

.expect-item {
  padding: 1rem 0;
  border-top: 1px solid var(--gn-border);
}

.expect-item:first-child {
  padding-top: 0;
  border-top: none;
}

.expect-item:last-child {
  padding-bottom: 0;
}

.office-link {
  color: var(--gn-accent-text);
  text-decoration: none;
  min-height: 36px;
}

.office-link:hover {
  color: var(--gn-accent-text-hover);
  text-decoration: underline;
}

.reveal-fade-up,
.reveal-fade-up-1,
.reveal-fade-up-2,
.reveal-fade-up-3,
.reveal-fade-right {
  opacity: 1;
  animation: contactReveal 0.4s ease-out both;
}

@keyframes contactReveal {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 991.98px) {
  .max-w-560 {
    margin: 0 auto;
  }
}

@media (max-width: 767.98px) {
  .display-3 {
    font-size: 2.25rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .reveal-fade-up,
  .reveal-fade-up-1,
  .reveal-fade-up-2,
  .reveal-fade-up-3,
  .reveal-fade-right {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
</style>
