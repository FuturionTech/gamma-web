<template>
  <div class="header-root">
  <header
    class="navbar navbar-expand-lg fixed-top"
    :class="[navbarClasses]"
    data-bs-theme="dark"
  >
    <div class="container">
      <!-- Navbar brand (Logo) -->
      <HeaderLogo />

      <!-- Mobile: hamburger only -->
      <button
        ref="mobileToggleRef"
        class="mobile-menu-toggle d-lg-none"
        :class="{ 'is-hidden': isMobileOpen }"
        type="button"
        :aria-expanded="isMobileOpen"
        aria-label="Toggle navigation"
        @click="isMobileOpen = !isMobileOpen"
      >
        <span class="toggle-bar" :class="{ open: isMobileOpen }"></span>
      </button>

      <!-- Desktop navigation -->
      <nav class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav mx-auto">
          <HomeMenu />
          <li class="nav-item">
            <NuxtLink class="nav-link fw-semibold" to="/about">{{ $t('nav.about') }}</NuxtLink>
          </li>
          <li class="nav-item">
            <NuxtLink class="nav-link fw-semibold" to="/careers">{{ $t('nav.careers') }}</NuxtLink>
          </li>
          <li class="nav-item">
            <NuxtLink class="nav-link fw-semibold" to="/faq">{{ $t('breadcrumbs.faq') }}</NuxtLink>
          </li>
        </ul>

        <!-- Desktop CTA and Language -->
        <div class="d-none d-lg-flex align-items-center gap-2">
          <ThemeToggle />
          <LanguageSelector />
          <NuxtLink class="btn btn-primary header-cta-btn" to="/contact">
            <i class="ai-phone-call fs-sm me-2" aria-hidden="true"></i>
            <span>{{ $t('nav.bookCall') }}</span>
          </NuxtLink>
        </div>
      </nav>
    </div>
  </header>

  <!-- Fullscreen Mobile Menu Overlay (sibling of <header>, no Teleport needed) -->
  <Transition name="mobile-menu">
      <div v-if="isMobileOpen" class="mobile-overlay" role="dialog" aria-modal="true" aria-label="Navigation menu">
        <!-- Top bar: close button only -->
        <div class="mobile-overlay-header">
          <HeaderLogo :theme="'dark'" @click="closeMobileMenu" />
          <button ref="mobileCloseRef" type="button" class="mobile-close-btn" @click="closeMobileMenu" aria-label="Close menu">
            <i class="bi bi-x-lg" aria-hidden="true"></i>
          </button>
        </div>

        <!-- Content -->
        <div class="mobile-overlay-content">
          <nav class="mobile-nav">
            <NuxtLink
              v-for="(link, i) in mobileLinks"
              :key="link.to"
              :to="link.to"
              class="mobile-nav-link"
              :style="{ animationDelay: `${0.04 + i * 0.05}s` }"
              @click="isMobileOpen = false"
            >
              <span class="mobile-nav-icon"><i :class="link.icon" aria-hidden="true"></i></span>
              <span>{{ $t(link.label) }}</span>
            </NuxtLink>
          </nav>

          <div class="mobile-cta" :style="{ animationDelay: `${0.04 + mobileLinks.length * 0.05}s` }">
            <NuxtLink class="btn btn-primary btn-lg rounded-3 px-4 w-100 mobile-cta-btn" to="/contact" @click="isMobileOpen = false">
              <i class="bi bi-calendar-check me-2" aria-hidden="true"></i>
              {{ $t('nav.bookCall') }}
            </NuxtLink>
          </div>
        </div>

        <!-- Bottom: theme + language + tagline -->
        <div class="mobile-overlay-footer">
          <div class="mobile-preferences">
            <div class="mobile-pref-item" @click.stop>
              <ThemeToggle />
            </div>
            <div class="mobile-pref-divider"></div>
            <div class="mobile-pref-item" @click.stop>
              <LanguageSelector @switched="isMobileOpen = false" />
            </div>
          </div>
          <p class="mobile-tagline">Gamma Neutral Consulting Inc.</p>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import HomeMenu from './menus/HomeMenu.vue'
import LanguageSelector from './selectors/LanguageSelector.vue'
import ThemeToggle from './selectors/ThemeToggle.vue'
import HeaderLogo from './logo/HeaderLogo.vue'

const { isScrolled, closeMenu } = useNavbar()
const route = useRoute()

const isMobileOpen = ref(false)
const mobileToggleRef = ref(null)
const mobileCloseRef = ref(null)

const closeMobileMenu = () => {
  if (!isMobileOpen.value) return
  isMobileOpen.value = false
  nextTick(() => {
    mobileToggleRef.value?.focus()
  })
}

const handleGlobalKeydown = (e) => {
  if (e.key === 'Escape' && isMobileOpen.value) {
    closeMobileMenu()
  }
}

const mobileLinks = [
  { to: '/', label: 'nav.home', icon: 'bi bi-house' },
  { to: '/services', label: 'nav.services', icon: 'bi bi-grid' },
  { to: '/about', label: 'nav.about', icon: 'bi bi-people' },
  { to: '/careers', label: 'nav.careers', icon: 'bi bi-briefcase' },
  { to: '/faq', label: 'breadcrumbs.faq', icon: 'bi bi-chat-dots' },
]

const isHomePage = computed(() => route.path === '/')

const navbarClasses = computed(() => {
  return isHomePage.value
    ? (isScrolled.value ? 'navbar-scrolled' : 'navbar-transparent')
    : 'navbar-scrolled navbar-solid'
})

watch(() => route.path, () => {
  isMobileOpen.value = false
  closeMenu()
})

watch(isMobileOpen, (open) => {
  if (import.meta.client) {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) {
      nextTick(() => {
        mobileCloseRef.value?.focus()
      })
    }
  }
})

onMounted(() => {
  document.addEventListener('keydown', handleGlobalKeydown)
})

onBeforeUnmount(() => {
  if (import.meta.client) {
    document.body.style.overflow = ''
    document.removeEventListener('keydown', handleGlobalKeydown)
  }
})
</script>

<style>
.navbar.fixed-top {
  transition: background-color 0.25s ease, box-shadow 0.25s ease;
  min-height: 76px;
}

.navbar.navbar-transparent {
  background-color: rgba(8, 11, 18, 0.72) !important;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.08) !important;
}

.navbar.navbar-solid,
.navbar.navbar-scrolled {
  background-color: #080b12 !important;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.08), 0 4px 20px rgba(0, 0, 0, 0.36) !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}

.navbar .nav-link {
  position: relative;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 0.9rem !important;
  color: rgba(255, 255, 255, 0.78) !important;
  font-size: 0.9375rem;
  transition: color 0.15s ease;
}

.navbar .nav-link:hover,
.navbar .nav-link.router-link-active {
  color: #ffffff !important;
}

.navbar .nav-link.router-link-active::after {
  content: '';
  position: absolute;
  left: 0.9rem;
  right: 0.9rem;
  bottom: 0.45rem;
  height: 2px;
  border-radius: 2px;
  background-color: #8b5cf6;
}

.header-cta-btn {
  min-height: 44px;
  height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 1.25rem;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  color: #ffffff;
  background-color: #7c3aed !important;
  border: 1px solid #7c3aed !important;
  white-space: nowrap;
  box-sizing: border-box;
  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.header-cta-btn:hover {
  background-color: #6d28d9 !important;
  border-color: #6d28d9 !important;
  transform: translateY(-1px);
}

/* ================================
   HAMBURGER TOGGLE
   ================================ */
.mobile-menu-toggle {
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  z-index: 1060;
  transition: opacity 0.15s ease, border-color 0.2s ease, background-color 0.2s ease;
}

.mobile-menu-toggle.is-hidden {
  opacity: 0;
  pointer-events: none;
}

.mobile-menu-toggle:hover {
  border-color: rgba(255, 255, 255, 0.4);
  background: rgba(255, 255, 255, 0.08);
}

.toggle-bar {
  position: relative;
  width: 20px;
  height: 2px;
  background: #ffffff;
  border-radius: 2px;
  transition: background 0.2s ease;
}

.toggle-bar::before,
.toggle-bar::after {
  content: '';
  position: absolute;
  left: 0;
  width: 100%;
  height: 2px;
  background: #ffffff;
  border-radius: 2px;
  transition: transform 0.25s ease, top 0.25s ease;
}

.toggle-bar::before { top: -6px; }
.toggle-bar::after { top: 6px; }

.toggle-bar.open { background: transparent; }
.toggle-bar.open::before { top: 0; transform: rotate(45deg); }
.toggle-bar.open::after { top: 0; transform: rotate(-45deg); }

/* ================================
   FULLSCREEN MOBILE OVERLAY
   ================================ */
.mobile-overlay {
  position: fixed;
  inset: 0;
  z-index: 1070;
  background: #080b12;
  display: flex;
  flex-direction: column;
}

.mobile-menu-enter-active {
  transition: opacity 0.2s ease;
}

.mobile-menu-leave-active {
  transition: opacity 0.15s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
}

.mobile-overlay-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.25rem;
  min-height: 76px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.mobile-close-btn {
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 8px;
  color: #ffffff;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.mobile-close-btn:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.25);
}

.mobile-overlay-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 1.5rem;
  max-width: 380px;
  margin: 0 auto;
  width: 100%;
  overflow-y: auto;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-bottom: 1.75rem;
}

.mobile-overlay .mobile-nav-link {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  min-height: 48px;
  padding: 0.65rem 1rem;
  color: rgba(255, 255, 255, 0.86) !important;
  text-decoration: none;
  font-size: 1.075rem;
  font-weight: 600;
  border-radius: 8px;
  border: 1px solid transparent;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
  animation: mobileSlideIn 0.2s ease-out both;
}

.mobile-overlay .mobile-nav-link:hover,
.mobile-overlay .mobile-nav-link:focus,
.mobile-overlay .mobile-nav-link.router-link-active {
  color: #ffffff !important;
  background: rgba(139, 92, 246, 0.16);
  border-color: rgba(139, 92, 246, 0.3);
}

.mobile-overlay .mobile-nav-link.router-link-active .mobile-nav-icon {
  background: rgba(139, 92, 246, 0.3);
  color: #e9d5ff;
}

.mobile-overlay .mobile-nav-icon {
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.9);
  font-size: 1rem;
  flex-shrink: 0;
}

.mobile-cta {
  animation: mobileSlideIn 0.2s ease-out both;
}

.mobile-overlay .mobile-cta-btn {
  min-height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px !important;
  background: #7c3aed !important;
  color: #ffffff !important;
  border: 1px solid #7c3aed;
  font-weight: 600;
  font-size: 1rem;
}

.mobile-overlay .mobile-cta-btn:hover {
  background: #6d28d9 !important;
  color: #ffffff !important;
}

.mobile-overlay-footer {
  padding: 1rem 1.25rem max(1.25rem, env(safe-area-inset-bottom, 0px));
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  text-align: center;
}

.mobile-preferences {
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 0.45rem 0.75rem;
  margin-bottom: 0.85rem;
}

.mobile-pref-item {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 0.75rem;
}

.mobile-pref-divider {
  width: 1px;
  height: 28px;
  background: rgba(255, 255, 255, 0.12);
}

.mobile-tagline {
  color: rgba(255, 255, 255, 0.45);
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  margin: 0;
}

@keyframes mobileSlideIn {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.mobile-nav-link:focus-visible,
.mobile-close-btn:focus-visible {
  outline: 2px solid #8b5cf6;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .mobile-nav-link,
  .mobile-cta,
  .mobile-menu-enter-active,
  .mobile-menu-leave-active {
    animation: none !important;
    transition: none !important;
    opacity: 1;
    transform: none;
  }
}
</style>
