<template>
  <section class="position-relative min-vh-100 overflow-hidden bg-dark hero-stage">
    <!-- Video Background with CSS gradient fallback -->
    <div class="position-absolute top-0 start-0 w-100 h-100 hero-bg-fallback">
      <video
        class="position-absolute top-0 start-0 w-100 h-100 object-fit-cover opacity-50"
        autoplay
        muted
        loop
        playsinline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/assets/videos/toronto_drone_footage.mp4" type="video/mp4">
      </video>
      <div class="position-absolute top-0 start-0 w-100 h-100 hero-scrim"></div>
    </div>

    <!-- Main Content -->
    <div class="container position-relative" style="z-index: 10;">
      <div class="row min-vh-100 align-items-center hero-content-row">
        <div class="col-12 col-lg-8 col-xl-7 text-center text-lg-start">
          <!-- Badge — desktop only -->
          <div class="d-none d-lg-inline-flex align-items-center mb-4">
            <span class="hero-eyebrow-pill">
              <span class="pulse-dot me-2" aria-hidden="true"></span>
              {{ $t('hero.badge') }}
            </span>
          </div>

          <!-- Main Heading (pure Vue interpolation — zero v-html hydration mismatch) -->
          <h1 class="display-hero text-white mb-4">
            {{ $t('hero.title1') }}<br>
            <span>{{ title2Prefix }}</span>
            <span class="hero-highlight">{{ $t('hero.titleHighlight') }}</span>
            <span v-if="title2Suffix">{{ title2Suffix }}</span>
          </h1>

          <!-- Subheading -->
          <p class="lead text-professional text-white text-opacity-75 mb-4 mb-lg-5" style="max-width: 620px;">
            {{ $t('hero.subtitle') }}
          </p>

          <!-- CTA Buttons -->
          <div class="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start mb-4 mb-lg-5">
            <NuxtLink to="/contact" class="btn btn-primary btn-lg px-4 px-sm-5 rounded-pill hero-cta-primary">
              <span>{{ $t('hero.ctaPrimary') }}</span>
              <i class="bi bi-arrow-right ms-2" aria-hidden="true"></i>
            </NuxtLink>
            <NuxtLink to="/about" class="btn btn-outline-light btn-lg px-4 px-sm-5 rounded-pill hero-cta-secondary">
              {{ $t('hero.ctaSecondary') }}
            </NuxtLink>
          </div>

          <!-- Trust Indicator -->
          <div>
            <p class="text-white text-opacity-75 mb-3">{{ $t('hero.tagline') }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <a
      href="#services"
      class="position-absolute bottom-0 start-50 translate-middle-x pb-4 text-white text-decoration-none animate-bounce hero-scroll-link"
      style="z-index: 10;"
      aria-label="Scroll to services"
      @click.prevent="scrollToServices"
    >
      <i class="bi bi-chevron-double-down fs-4" aria-hidden="true"></i>
    </a>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()

const SENTINEL = '__GN_HIGHLIGHT__'

const title2Parts = computed(() => {
  const full = t('hero.title2', { highlight: SENTINEL })
  const idx = full.indexOf(SENTINEL)
  if (idx === -1) return { prefix: `${full} `, suffix: '' }
  return {
    prefix: full.slice(0, idx),
    suffix: full.slice(idx + SENTINEL.length),
  }
})

const title2Prefix = computed(() => title2Parts.value.prefix)
const title2Suffix = computed(() => title2Parts.value.suffix)

const scrollToServices = () => {
  const el = document.getElementById('services')
  if (el) {
    const headerOffset = 80
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset
    window.scrollTo({ top, behavior: 'smooth' })
  }
}
</script>

<style scoped>
.hero-stage {
  background-color: #080b12;
}

.hero-bg-fallback {
  background: radial-gradient(circle at 75% 25%, rgba(124, 58, 237, 0.25) 0%, rgba(15, 23, 42, 0.92) 45%, #080b12 100%);
}

.hero-scrim {
  background: linear-gradient(180deg, rgba(8, 11, 18, 0.45) 0%, rgba(8, 11, 18, 0.65) 100%);
}

.hero-content-row {
  padding-top: 104px;
  padding-bottom: 4.5rem;
}

@media (max-width: 991.98px) {
  .hero-content-row {
    padding-top: 96px;
  }
}

.hero-eyebrow-pill {
  display: inline-flex;
  align-items: center;
  padding: 0.45rem 1rem;
  border-radius: 100px;
  background: rgba(139, 92, 246, 0.16);
  border: 1px solid rgba(167, 139, 250, 0.35);
  color: #e9d5ff;
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.hero-highlight {
  color: #a78bfa;
}

.hero-cta-primary,
.hero-cta-secondary {
  min-height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
}

.hero-cta-primary {
  background-color: #7c3aed;
  border-color: #7c3aed;
  color: #ffffff;
}

.hero-cta-primary:hover {
  background-color: #6d28d9;
  border-color: #6d28d9;
  transform: translateY(-2px);
  box-shadow: 0 10px 26px rgba(124, 58, 237, 0.4);
}

.hero-cta-secondary:hover {
  transform: translateY(-2px);
}

.hero-scroll-link {
  min-width: 44px;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.object-fit-cover {
  object-fit: cover;
  width: 100%;
  height: 100%;
}

.pulse-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  background: #10b981;
  border-radius: 50%;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
  50% { box-shadow: 0 0 0 8px rgba(16, 185, 129, 0); }
}

.animate-bounce {
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: translateY(0) translateX(-50%); }
  40% { transform: translateY(-8px) translateX(-50%); }
  60% { transform: translateY(-4px) translateX(-50%); }
}

@media (prefers-reduced-motion: reduce) {
  .pulse-dot,
  .animate-bounce {
    animation: none !important;
  }
}
</style>
