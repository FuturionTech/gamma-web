<template>
  <div>
    <!-- Loading State -->
    <div v-if="homepageStore.loadingIndustries" class="row g-4">
      <div class="col-sm-6 col-lg-4" v-for="n in 6" :key="n">
        <div class="gn-card-static h-100 p-4">
          <Shimmer width="48px" height="48px" radius="10px" class="mb-3" />
          <Shimmer width="60%" height="1.25rem" pill class="mb-3" />
          <Shimmer width="100%" height="0.875rem" pill class="mb-2" />
          <Shimmer width="88%" height="0.875rem" pill class="mb-2" />
          <Shimmer width="72%" height="0.875rem" pill />
        </div>
      </div>
    </div>

    <!-- Industries Grid -->
    <div v-else class="row g-4">
      <div class="col-sm-6 col-lg-4" v-for="industry in displayIndustries" :key="industry.title">
        <IndustryCard
          :title="industry.title"
          :description="industry.description"
          :icon="industry.icon"
          :iconColor="industry.iconColor"
          link="/services#industry-focus"
          :linkText="$t('industries.exploreLabel')"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import IndustryCard from '~/components/shared/cards/IndustryCard.vue'
import Shimmer from '~/components/shared/utils/Shimmer.vue'
import { useHomepageStore } from '~/domains/homepage/stores/useHomepageStore'

const { t, locale } = useI18n()
const homepageStore = useHomepageStore()

const iconBootstrapMap: Record<string, string> = {
  'building-columns': 'bi-bank',
  'heart-pulse': 'bi-heart-pulse',
  'landmark': 'bi-building',
  'briefcase': 'bi-briefcase',
  'circle-dot': 'bi-globe2',
  'graduation-cap': 'bi-mortarboard',
  'bank': 'bi-bank',
  'hospital': 'bi-heart-pulse',
  'cog': 'bi-gear',
  'shopping-cart': 'bi-cart',
}

const iconColorMap: Record<string, string> = {
  '#6B7280': 'secondary',
  '#10B981': 'success',
  '#3B82F6': 'info',
  '#F59E0B': 'warning',
  '#8B5CF6': 'primary',
  '#EF4444': 'danger',
  '#EC4899': 'danger',
}

const industryKeys = ['banking', 'healthcare', 'government', 'education', 'business', 'ngo'] as const
const industryIcons = ['bi-bank', 'bi-heart-pulse', 'bi-building', 'bi-mortarboard', 'bi-briefcase', 'bi-globe2'] as const
const industryColors = ['primary', 'danger', 'info', 'success', 'warning', 'secondary'] as const

watch(locale, () => {
  homepageStore.fetchIndustries(6)
})

const displayIndustries = computed(() => {
  if (homepageStore.industries.length > 0) {
    return homepageStore.industries.slice(0, 6).map((ind) => ({
      title: ind.title,
      description: ind.short_description || ind.description || '',
      icon: iconBootstrapMap[ind.icon ?? ''] || 'bi-gear',
      iconColor: iconColorMap[ind.icon_color ?? ''] || 'primary',
    }))
  }
  return industryKeys.map((key, i) => ({
    title: t(`industries.${key}.title`),
    description: t(`industries.${key}.description`),
    icon: industryIcons[i],
    iconColor: industryColors[i],
  }))
})
</script>
