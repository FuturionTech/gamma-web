<template>
  <div class="faq-page">
    <!-- ========================================
         HERO SECTION: Architectural Dark Stage
         ======================================== -->
    <section class="gn-hero-stage">
      <div class="container py-3 py-lg-4">
        <div class="row">
          <div class="col-lg-8 mx-auto text-center">
            <!-- Breadcrumb -->
            <nav aria-label="breadcrumb" class="mb-4 reveal-fade-up">
              <ol class="breadcrumb gn-breadcrumb justify-content-center mb-0">
                <li class="breadcrumb-item">
                  <NuxtLink to="/">
                    {{ $t('breadcrumbs.home') }}
                  </NuxtLink>
                </li>
                <li class="breadcrumb-item active" aria-current="page">
                  {{ $t('breadcrumbs.faq') }}
                </li>
              </ol>
            </nav>

            <!-- Title -->
            <h1 class="display-3 fw-bold text-white mb-3 tracking-tight reveal-fade-up-1">
              {{ $t('faq.pageTitle') }}
            </h1>

            <!-- Subtitle -->
            <p class="fs-5 text-white text-opacity-75 mb-4 pb-1 mx-auto leading-relaxed reveal-fade-up-2" style="max-width: 660px;">
              {{ $t('faq.subtitle') }}
            </p>

            <!-- Command Search Bar -->
            <div class="mx-auto reveal-fade-up-3" style="max-width: 600px;">
              <div class="search-bar-shell">
                <i class="bi bi-search search-bar-icon" aria-hidden="true"></i>
                <input
                  v-model="searchQuery"
                  type="text"
                  class="search-bar-input"
                  :placeholder="$t('faq.searchPlaceholder')"
                  :aria-label="$t('faq.searchPlaceholder')"
                />
                <button
                  v-if="searchQuery"
                  type="button"
                  @click="searchQuery = ''"
                  class="search-clear-btn"
                  aria-label="Clear search"
                >
                  <i class="bi bi-x-lg" aria-hidden="true"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================
         FAQ CONTENT
         ======================================== -->
    <section class="py-5 gn-band-alt position-relative">
      <div class="container py-3 py-lg-4 position-relative z-1">
        <!-- Category Filter Buttons (44px height, 8px radius) -->
        <div v-if="categories.length > 1" class="d-flex flex-wrap justify-content-center gap-2 mb-5 reveal-fade-up">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="filter-pill"
            :class="{ active: activeCategory === cat }"
            :aria-pressed="activeCategory === cat"
            @click="activeCategory = cat"
          >
            {{ cat === 'all' ? $t('faq.allCategories') : cat }}
          </button>
        </div>

        <div class="row justify-content-center">
          <div class="col-lg-9">
            <!-- Loading Shimmer -->
            <div v-if="faqStore.loading" class="faq-list">
              <div v-for="n in 5" :key="n" class="gn-card-static p-4 mb-3">
                <div class="d-flex align-items-center">
                  <Shimmer width="36px" height="36px" radius="8px" class="me-3 flex-shrink-0" />
                  <div class="flex-grow-1">
                    <Shimmer :width="`${68 + (n * 6) % 24}%`" height="1.25rem" radius="6px" />
                  </div>
                </div>
              </div>
            </div>

            <!-- Error State -->
            <div v-else-if="faqStore.error" class="text-center py-5">
              <div class="gn-card-static p-5 mx-auto reveal-fade-up" style="max-width: 520px;">
                <div class="gn-icon-well mx-auto mb-4">
                  <i class="bi bi-cloud-slash" aria-hidden="true"></i>
                </div>
                <h3 class="h4 fw-bold mb-2 faq-state-title">{{ $t('faq.errorTitle') }}</h3>
                <p class="faq-state-copy mb-4">{{ $t('faq.errorMessage') }}</p>
                <button type="button" class="gn-btn-primary gn-btn-sm mx-auto" @click="faqStore.fetchFaqs(20, locale)">
                  <i class="bi bi-arrow-clockwise" aria-hidden="true"></i>
                  <span>{{ $t('faq.retry') }}</span>
                </button>
              </div>
            </div>

            <!-- No FAQs -->
            <div v-else-if="faqStore.faqs.length === 0" class="text-center py-5 reveal-fade-up">
              <div class="gn-card-static p-5 mx-auto" style="max-width: 520px;">
                <div class="gn-icon-well mx-auto mb-4">
                  <i class="bi bi-chat-dots" aria-hidden="true"></i>
                </div>
                <h3 class="h4 fw-bold mb-0 faq-state-title">{{ $t('faq.noFaqs') }}</h3>
              </div>
            </div>

            <!-- No Search Results -->
            <div v-else-if="filteredFaqs.length === 0" class="text-center py-5 reveal-fade-up">
              <div class="gn-card-static p-5 mx-auto" style="max-width: 520px;">
                <div class="gn-icon-well mx-auto mb-4">
                  <i class="bi bi-search" aria-hidden="true"></i>
                </div>
                <h3 class="h4 fw-bold mb-2 faq-state-title">{{ $t('faq.noResults') }}</h3>
                <p class="faq-state-copy mb-4">{{ $t('faq.noResultsSubtitle', 'Try adjusting your search or category filter.') }}</p>
                <button type="button" class="gn-btn-outline gn-btn-sm mx-auto" @click="searchQuery = ''; activeCategory = 'all'">
                  {{ $t('faq.clearSearch') }}
                </button>
              </div>
            </div>

            <!-- FAQ Accordion -->
            <div v-else class="faq-list">
              <div
                v-for="(faq, index) in filteredFaqs"
                :key="faq.id"
                class="faq-item-v2 mb-3"
                :class="{ 'faq-item-active': activeIndex === index }"
                :style="{ '--delay': index * 0.04 + 's' }"
              >
                <button
                  :id="`faq-question-${faq.id}`"
                  type="button"
                  class="faq-question-v2 d-flex align-items-center w-100 text-start border-0 bg-transparent"
                  @click="toggleQuestion(index)"
                  :aria-expanded="activeIndex === index"
                  :aria-controls="`faq-answer-${faq.id}`"
                >
                  <span
                    class="faq-index-badge gn-mono-index me-3 flex-shrink-0"
                    :class="{ 'faq-index-active': activeIndex === index }"
                  >
                    {{ String(index + 1).padStart(2, '0') }}
                  </span>
                  <span class="faq-question-text fw-semibold flex-grow-1">{{ faq.question }}</span>
                  <span class="faq-chevron ms-3 flex-shrink-0" :class="{ rotated: activeIndex === index }" aria-hidden="true">
                    <i class="bi bi-plus-lg"></i>
                  </span>
                </button>

                <div
                  :id="`faq-answer-${faq.id}`"
                  role="region"
                  :aria-labelledby="`faq-question-${faq.id}`"
                  :aria-hidden="activeIndex !== index"
                  :inert="activeIndex !== index ? true : undefined"
                  class="faq-answer-v2"
                  :class="{ 'faq-answer-open': activeIndex === index }"
                >
                  <div class="faq-answer-wrap">
                    <div class="faq-answer-inner">
                      <div class="faq-answer-body" v-html="sanitize(faq.answer || faq.content)"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Results Count -->
            <p v-if="filteredFaqs.length > 0" class="faq-results-count gn-mono-index text-center mt-4 mb-0">
              {{ $t('faq.showingCount', { count: filteredFaqs.length, total: faqStore.faqs.length }) }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================
         CTA SECTION: Architectural Dark Stage
         ======================================== -->
    <section class="py-5 gn-band-page">
      <div class="container py-3 py-lg-4">
        <div class="gn-cta-stage p-4 p-md-5 text-center reveal-fade-up">
          <div class="py-3 py-md-4 mx-auto" style="max-width: 760px;">
            <div class="cta-icon-box mb-4 mx-auto">
              <i class="bi bi-chat-square-text text-white" aria-hidden="true"></i>
            </div>
            <h2 class="display-5 fw-bold text-white mb-3 tracking-tight">
              {{ $t('faq.sidebar.title') }}
            </h2>
            <p class="fs-5 text-white text-opacity-75 mb-4 pb-1 mx-auto" style="max-width: 640px;">
              {{ $t('faq.sidebar.description') }}
            </p>

            <div class="d-flex flex-column flex-sm-row gap-3 justify-content-center align-items-center">
              <NuxtLink to="/contact" class="gn-btn-primary px-4 px-sm-5">
                <i class="bi bi-calendar-check" aria-hidden="true"></i>
                <span>{{ $t('faq.sidebar.button') }}</span>
              </NuxtLink>
              <NuxtLink to="/services" class="gn-btn-ghost-light px-4 px-sm-5">
                {{ $t('services.page.ctaSecondary') }}
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useHead } from '#imports'
import Shimmer from '~/components/shared/utils/Shimmer.vue'
import { useFaqStore } from '~/domains/faq/stores/useFaqStore'

const { sanitize } = useSanitize()
const { t, locale } = useI18n()
const faqStore = useFaqStore()

const faqTitle = 'FAQ | AI & Data Consulting Questions | Gamma Neutral Consulting'
const faqDescription = 'Answers to common questions about Gamma Neutral Consulting: our services, engagement process, and how we work with clients.'
useHead({
  title: faqTitle,
  meta: [
    { name: 'description', content: faqDescription },
    { name: 'keywords', content: 'FAQ, frequently asked questions, Artificial Intelligence consulting, AI consulting, data engineering, Gamma Neutral Consulting' },
    { name: 'author', content: 'Gamma Neutral Consulting Inc.' },
  ],
})
usePageSeo({
  title: faqTitle,
  description: faqDescription,
  path: '/faq',
})
useBreadcrumbSchema([
  { name: 'Home', url: '/' },
  { name: 'FAQ', url: '/faq' },
])

const activeIndex = ref(null)
const searchQuery = ref('')
const activeCategory = ref('all')

const toggleQuestion = (index) => {
  activeIndex.value = activeIndex.value === index ? null : index
}

const categories = computed(() => {
  const cats = faqStore.faqs
    .map((f) => f.category)
    .filter((c) => c && c.trim() !== '')
  const unique = [...new Set(cats)]
  return unique.length > 0 ? ['all', ...unique] : []
})

const filteredFaqs = computed(() => {
  let results = faqStore.faqs

  if (activeCategory.value !== 'all') {
    results = results.filter((f) => f.category === activeCategory.value)
  }

  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase()
    results = results.filter(
      (f) =>
        f.question.toLowerCase().includes(query) ||
        f.answer.toLowerCase().includes(query)
    )
  }

  return results
})

watch(searchQuery, () => {
  activeIndex.value = null
})

watch(activeCategory, () => {
  activeIndex.value = null
})

watch(locale, (nextLocale) => {
  activeIndex.value = null
  searchQuery.value = ''
  activeCategory.value = 'all'
  faqStore.fetchFaqs(20, nextLocale)
})

onMounted(() => {
  faqStore.fetchFaqs(20, locale.value)
})
</script>

<style scoped>
.tracking-tight {
  letter-spacing: -0.025em;
}

.leading-relaxed {
  line-height: 1.65;
}

/* Command Search Bar (48px, 8px architectural radius) */
.search-bar-shell {
  display: flex;
  align-items: center;
  min-height: 48px;
  height: 48px;
  padding: 0 0.25rem 0 1rem;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.18);
  transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
}

.search-bar-shell:focus-within {
  background: rgba(255, 255, 255, 0.1);
  border-color: #8b5cf6;
  box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.22);
}

.search-bar-icon {
  color: rgba(255, 255, 255, 0.55);
  font-size: 0.95rem;
  flex-shrink: 0;
}

.search-bar-input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  background: transparent;
  color: #ffffff;
  font-size: 0.95rem;
  padding: 0 0.75rem;
  outline: 2px solid transparent;
}

.search-bar-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.search-clear-btn {
  width: 44px;
  height: 44px;
  min-width: 44px;
  border: 0;
  background: transparent;
  color: rgba(255, 255, 255, 0.7);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  cursor: pointer;
}

.search-clear-btn:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.08);
}

.search-clear-btn:focus-visible {
  outline: 2px solid #8b5cf6;
  outline-offset: -2px;
}

/* Category Filter Buttons (44px, 8px radius, crisp contrast) */
.filter-pill {
  min-height: 44px;
  height: 44px;
  padding: 0 1.15rem;
  border-radius: 8px;
  background: var(--gn-surface-card);
  border: 1px solid var(--gn-border-strong);
  color: var(--gn-ink-muted);
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.filter-pill:hover {
  border-color: var(--gn-accent);
  color: var(--gn-ink);
  background: var(--gn-accent-soft-bg);
}

.filter-pill.active {
  background: var(--gn-accent);
  border-color: var(--gn-accent);
  color: #ffffff;
}

.filter-pill:focus-visible {
  outline: 2px solid #8b5cf6;
  outline-offset: 2px;
}

/* FAQ Accordion Rows (12px radius, explicit 1px border) */
.faq-item-v2 {
  background: var(--gn-surface-card);
  border: 1px solid var(--gn-border);
  border-radius: 12px;
  box-shadow: var(--gn-shadow-card);
  overflow: hidden;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  opacity: 1;
  animation: reveal-faq 0.4s ease-out var(--delay) both;
}

@keyframes reveal-faq {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.faq-item-v2:hover {
  border-color: var(--gn-border-accent);
  box-shadow: var(--gn-shadow-card-hover);
}

.faq-item-active {
  border-color: var(--gn-accent) !important;
  box-shadow: 0 8px 24px -8px rgba(124, 58, 237, 0.18);
}

.faq-question-v2 {
  min-height: 68px;
  padding: 1.15rem 1.35rem;
  cursor: pointer;
}

.faq-question-v2:focus-visible {
  outline: 2px solid #8b5cf6;
  outline-offset: -2px;
}

.faq-question-text {
  color: var(--gn-ink);
  font-size: 1.05rem;
  line-height: 1.4;
  letter-spacing: -0.015em;
}

.faq-index-badge {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--gn-surface-alt);
  border: 1px solid var(--gn-border);
  color: var(--gn-accent-text);
  font-size: 0.82rem;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.faq-index-active {
  background: var(--gn-accent);
  border-color: var(--gn-accent);
  color: #ffffff;
}

.faq-chevron {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  border: 1px solid var(--gn-border);
  background: var(--gn-surface-alt);
  color: var(--gn-ink-subtle);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  transition: transform 0.2s ease, color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
}

.faq-chevron.rotated {
  transform: rotate(45deg);
  color: #ffffff;
  background: var(--gn-accent);
  border-color: var(--gn-accent);
}

.faq-answer-v2 {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 0.28s ease, opacity 0.22s ease;
}

.faq-answer-open {
  grid-template-rows: 1fr;
  opacity: 1;
}

.faq-answer-wrap {
  min-height: 0;
  overflow: hidden;
}

.faq-answer-inner {
  padding: 1rem 1.35rem 1.35rem 4.6rem;
  border-top: 1px solid var(--gn-border);
}

.faq-answer-body {
  color: var(--gn-ink-muted);
  font-size: 0.95rem;
  line-height: 1.7;
}

.faq-answer-body :deep(p:last-child) {
  margin-bottom: 0;
}

.faq-results-count {
  font-size: 0.78rem;
  color: var(--gn-ink-subtle);
}

.faq-state-title {
  color: var(--gn-ink);
}

.faq-state-copy {
  color: var(--gn-ink-muted);
}

.cta-icon-box {
  width: 56px;
  height: 56px;
  background: rgba(139, 92, 246, 0.16);
  border: 1px solid rgba(167, 139, 250, 0.32);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.reveal-fade-up,
.reveal-fade-up-1,
.reveal-fade-up-2,
.reveal-fade-up-3 {
  opacity: 1;
  animation: faqReveal 0.4s ease-out both;
}

@keyframes faqReveal {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 767.98px) {
  .display-3 {
    font-size: 2.25rem;
  }

  .faq-question-v2 {
    padding: 1rem;
  }

  .faq-answer-inner {
    padding: 0.9rem 1rem 1.15rem 1rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .faq-item-v2,
  .reveal-fade-up,
  .reveal-fade-up-1,
  .reveal-fade-up-2,
  .reveal-fade-up-3 {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }

  .faq-chevron,
  .faq-answer-v2,
  .filter-pill,
  .search-bar-shell {
    transition: none !important;
  }
}
</style>
