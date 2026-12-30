<template>
  <div class="privacy-page">
    <!-- Hero Section -->
    <section class="gn-hero-stage legal-hero">
      <div class="container py-3 py-lg-4">
        <nav aria-label="breadcrumb" class="mb-3">
          <ol class="breadcrumb gn-breadcrumb mb-0">
            <li class="breadcrumb-item"><NuxtLink to="/">{{ $t('breadcrumbs.home') }}</NuxtLink></li>
            <li class="breadcrumb-item active" aria-current="page">{{ $t('terms.breadcrumb') }}</li>
          </ol>
        </nav>
        <h1 class="display-4 fw-bold text-white mb-3">{{ $t('terms.pageTitle') }}</h1>
        <span class="gn-chip-dark">{{ $t('terms.effectiveDate') }}</span>
      </div>
    </section>

    <!-- Main Content — locale-specific -->
    <section class="content-section">
      <div class="container">
        <div class="content-wrapper">
          <component :is="contentComponent" :key="locale" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useHead } from '#imports'
import TermsContentEn from '~/domains/privacy-policy/components/TermsContentEn.vue'
import TermsContentFr from '~/domains/privacy-policy/components/TermsContentFr.vue'

const { locale } = useI18n()

// Pick content component based on active locale
const contentComponent = computed(() =>
  locale.value === 'fr' ? TermsContentFr : TermsContentEn
)

useHead(() => ({
  title: locale.value === 'fr'
    ? "Conditions d'utilisation - Gamma Neutral Consulting"
    : 'Terms and Conditions - Gamma Neutral Consulting',
  meta: [
    {
      name: 'description',
      content:
        locale.value === 'fr'
          ? "Conditions d'utilisation de Gamma Neutral Consulting Inc. Découvrez nos modalités de service, conditions de paiement, droits de propriété intellectuelle et ententes juridiques."
          : 'Terms and Conditions for Gamma Neutral Consulting Inc. Learn about our service terms, payment conditions, intellectual property rights, and legal agreements.',
    },
    { name: 'author', content: 'Gamma Neutral Consulting Inc.' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
    { name: 'robots', content: 'index, follow' },
  ],
}))

usePageSeo({
  title: locale.value === 'fr' ? "Conditions d'utilisation | Gamma Neutral Consulting" : 'Terms and Conditions | Gamma Neutral Consulting',
  description: locale.value === 'fr' ? "Conditions d'utilisation de Gamma Neutral Consulting Inc." : 'Terms and Conditions for Gamma Neutral Consulting Inc.',
  path: '/terms-of-service',
})
</script>

<style lang="scss">
@use '~/domains/privacy-policy/styles/legal-page.scss';
</style>
