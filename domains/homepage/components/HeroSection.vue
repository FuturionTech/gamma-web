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
      <div class="position-absolute top-0 start-0 w-100 h-100 hero-grid-overlay" aria-hidden="true"></div>
    </div>

    <!-- Main Content -->
    <div class="container position-relative" style="z-index: 10;">
      <div class="row min-vh-100 align-items-center hero-content-row">
        <div class="col-12 col-lg-8 col-xl-7 text-center text-lg-start">
          <!-- Eyebrow Badge -->
          <div class="d-inline-flex align-items-center mb-4">
            <span class="gn-eyebrow-dark hero-eyebrow-badge">
              <span class="status-dot" aria-hidden="true"></span>
              {{ $t('hero.badge') }}
            </span>
          </div>

          <!-- Main Heading (pure Vue interpolation, zero v-html hydration mismatch) -->
          <h1 class="display-hero text-white mb-4">
            {{ $t('hero.title1') }}<br>
            <span>{{ title2Prefix }}</span>
            <span class="hero-highlight">{{ $t('hero.titleHighlight') }}</span>
            <span v-if="title2Suffix">{{ title2Suffix }}</span>
          </h1>

          <!-- Subheading -->
          <p class="lead text-professional text-white text-opacity-75 mb-4 mb-lg-5 mx-auto mx-lg-0" style="max-width: 600px;">
            {{ $t('hero.subtitle') }}
          </p>

          <!-- CTA Buttons -->
          <div class="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start mb-4 mb-lg-5">
            <NuxtLink to="/contact" class="gn-btn-primary hero-cta-primary px-4 px-sm-5">
              <span>{{ $t('hero.ctaPrimary') }}</span>
              <i class="bi bi-arrow-right" aria-hidden="true"></i>
            </NuxtLink>
            <NuxtLink to="/about" class="gn-btn-ghost-light hero-cta-secondary px-4 px-sm-5">
              {{ $t('hero.ctaSecondary') }}
            </NuxtLink>
          </div>

          <!-- Trust Indicator -->
          <div class="d-inline-flex d-lg-flex">
            <p class="hero-tagline mb-0">{{ $t('hero.tagline') }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <a
      href="#services"
      class="position-absolute bottom-0 start-50 translate-middle-x pb-4 text-white text-decoration-none hero-scroll-link"
      style="z-index: 10;"
      aria-label="Scroll to services"
      @click.prevent="scrollToServices"
    >
      <i class="bi bi-chevron-double-down fs-5" aria-hidden="true"></i>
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
    const headerOffset = 76
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset
    window.scrollTo({ top, behavior: 'smooth' })
  }
}
</script>

<style scoped>
.hero-stage {
  background-color: #080b12;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.hero-bg-fallback {
  background: radial-gradient(circle at 75% 25%, rgba(124, 58, 237, 0.24) 0%, rgba(11, 15, 25, 0.94) 48%, #080b12 100%);
}

.hero-scrim {
  background: linear-gradient(
    90deg,
    rgba(8, 11, 18, 0.88) 0%,
    rgba(8, 11, 18, 0.72) 52%,
    rgba(8, 11, 18, 0.5) 100%
  );
}

.hero-grid-overlay {
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.022) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.022) 1px, transparent 1px);
  background-size: 48px 48px;
  pointer-events: none;
}

.hero-content-row {
  padding-top: 108px;
  padding-bottom: 4.5rem;
}

@media (max-width: 991.98px) {
  .hero-content-row {
    padding-top: 96px;
  }

  .hero-scrim {
    background: linear-gradient(
      180deg,
      rgba(8, 11, 18, 0.78) 0%,
      rgba(8, 11, 18, 0.82) 100%
    );
  }
}

.hero-eyebrow-badge {
  border-radius: 6px;
}

.hero-highlight {
  color: #a78bfa;
}

.hero-tagline {
  border-left: 2px solid #8b5cf6;
  padding-left: 0.75rem;
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
  font-size: 0.8125rem;
  letter-spacing: 0.03em;
  color: rgba(255, 255, 255, 0.76);
  text-align: left;
}

.hero-scroll-link {
  min-width: 44px;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  opacity: 0.65;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.hero-scroll-link:hover {
  opacity: 1;
  transform: translate(-50%, 3px);
}

.object-fit-cover {
  object-fit: cover;
  width: 100%;
  height: 100%;
}

.status-dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  background: #10b981;
  border-radius: 50%;
  flex-shrink: 0;
}

@media (prefers-reduced-motion: reduce) {
  .hero-scroll-link {
    transition: none !important;
  }
}
</style>
