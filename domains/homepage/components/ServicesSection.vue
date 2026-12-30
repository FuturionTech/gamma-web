<template>
  <section class="py-5">
    <div class="container">
      <!-- Loading State -->
      <div v-if="homepageStore.loadingServices" class="row g-4">
        <div class="col-lg-4 col-md-6" v-for="n in 6" :key="n">
          <div class="card h-100 p-4 rounded-4 border-0 shadow-sm shimmer-card">
            <Shimmer width="56px" height="56px" radius="1rem" class="mb-4" />
            <Shimmer width="70%" height="1.5rem" pill class="mb-3" />
            <Shimmer width="100%" height="0.875rem" pill class="mb-2" />
            <Shimmer width="90%" height="0.875rem" pill class="mb-2" />
            <Shimmer width="80%" height="0.875rem" pill class="mb-4" />
            <div class="d-flex flex-wrap gap-2 mt-auto">
              <Shimmer v-for="f in 3" :key="f" width="60px" height="20px" pill />
            </div>
          </div>
        </div>
      </div>

      <!-- Services Grid -->
      <div v-else class="row g-4">
        <div class="col-lg-4 col-md-6" v-for="service in displayServices" :key="service.slug">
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

      <!-- CTA -->
      <div class="text-center mt-5">
        <NuxtLink to="/services" class="btn btn-primary btn-lg px-5 rounded-pill fw-semibold view-all-btn">
          <span>{{ t('services.viewAll') }}</span>
          <i class="bi bi-arrow-right ms-2" aria-hidden="true"></i>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ServiceCard from '~/components/shared/cards/ServiceCard.vue'
import Shimmer from '~/components/shared/utils/Shimmer.vue'
import { useHomepageStore } from '~/domains/homepage/stores/useHomepageStore'
import { getStaticServices } from '~/domains/services/data/staticServices'

const { t, locale } = useI18n()
const homepageStore = useHomepageStore()

const iconGradientMap: Record<string, string> = {
  brain: 'bg-gradient-primary',
  database: 'bg-gradient-info',
  cloud: 'bg-gradient-success',
  shield: 'bg-gradient-danger',
  chart: 'bg-gradient-warning',
  server: 'bg-gradient-purple',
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
}

function resolveIcon(icon: string | null | undefined): string {
  if (!icon) return 'bi bi-gear'
  if (icon.startsWith('bi-')) return `bi ${icon}`
  return iconBootstrapMap[icon] || 'bi bi-gear'
}

watch(locale, () => {
  homepageStore.fetchServices(6)
})

const displayServices = computed(() => {
  if (homepageStore.services.length > 0) {
    return homepageStore.services.slice(0, 6).map((s) => ({
      slug: s.slug,
      title: s.title,
      description: s.short_description || s.description,
      features: (s.features || []).map((f) => f.title),
      icon: resolveIcon(s.icon),
      gradientClass: iconGradientMap[s.icon ?? ''] || 'bg-gradient-primary',
      link: s.slug ? `/services/${s.slug}` : '',
    }))
  }
  return getStaticServices(locale.value)
})
</script>

<style scoped>
.view-all-btn {
  min-height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #7c3aed;
  border: none;
  color: #ffffff;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
}

.view-all-btn:hover {
  background-color: #6d28d9;
  transform: translateY(-2px);
  box-shadow: 0 10px 26px rgba(124, 58, 237, 0.35);
}
</style>
