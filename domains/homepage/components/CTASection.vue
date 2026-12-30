<template>
  <!-- CTA Section: Architectural Dark Stage -->
  <section class="py-5 gn-band-page">
    <div class="container">
      <div class="gn-cta-stage py-5 px-4 px-sm-5">
        <div class="text-center px-2 px-sm-0 py-3 py-md-4 py-lg-5">
          <h2 class="display-4 fw-bold text-white mb-3 cta-title">{{ $t('cta.title') }}</h2>
          <p class="text-white text-opacity-75 fs-lg pb-4 mb-0 mx-auto" style="max-width: 680px;">
            {{ $t('cta.subtitle') }}
          </p>
          <NuxtLink class="gn-btn-primary px-4 px-sm-5 cta-action-btn" to="/contact" @click="onCtaClick">
            <span>{{ $t('cta.button') }}</span>
            <i class="bi bi-arrow-right" aria-hidden="true"></i>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const { $trackEvent } = useNuxtApp()

const onCtaClick = () => {
  $trackEvent('cta_click', { location: 'homepage_cta', label: 'schedule_consultation' })
}
</script>

<style scoped>
.cta-title {
  letter-spacing: -0.025em;
}

.cta-action-btn {
  min-height: 48px;
}

@media (max-width: 768px) {
  .cta-title {
    font-size: 2rem;
  }
}

@media (max-width: 576px) {
  .cta-title {
    font-size: 1.75rem;
  }

  .fs-lg {
    font-size: 1rem;
  }
}
</style>
