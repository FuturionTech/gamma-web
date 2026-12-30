<template>
  <footer class="footer" data-bs-theme="dark">
    <div class="container">
      <!-- Main Footer Content -->
      <div class="row g-4 g-lg-5 pb-4 pb-lg-5">
        <!-- Brand + tagline + email -->
        <div class="col-12 col-lg-4 mb-2 mb-lg-0">
          <HeaderLogo :theme="'dark'" class="mb-3" />
          <p class="footer-text mb-4">
            {{ $t('footer.tagline') }}
          </p>

          <a
            :href="company.mailtoHref"
            class="footer-email-link d-inline-flex align-items-center gap-2"
          >
            <span class="footer-email-icon" aria-hidden="true">
              <i class="bi bi-envelope"></i>
            </span>
            <span>{{ company.email }}</span>
          </a>
        </div>

        <!-- Services -->
        <div class="col-6 col-md-4 col-lg-3">
          <h6 class="footer-heading">{{ $t('footer.services') }}</h6>
          <ul class="footer-links">
            <li v-for="item in serviceNavItems" :key="item.key">
              <NuxtLink :to="item.link">{{ item.label }}</NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Company -->
        <div class="col-6 col-md-4 col-lg-2">
          <h6 class="footer-heading">{{ $t('footer.company') }}</h6>
          <ul class="footer-links">
            <li><NuxtLink to="/about">{{ $t('footer.companyItems.about') }}</NuxtLink></li>
            <li><NuxtLink to="/services">{{ $t('footer.services') }}</NuxtLink></li>
            <li><NuxtLink to="/careers">{{ $t('footer.companyItems.careers') }}</NuxtLink></li>
            <li><NuxtLink to="/faq">{{ $t('footer.companyItems.faq') }}</NuxtLink></li>
            <li><NuxtLink to="/contact">{{ $t('footer.companyItems.contact') }}</NuxtLink></li>
          </ul>
        </div>

        <!-- Contact (full-width on mobile so email & address never break mid-word) -->
        <div class="col-12 col-md-4 col-lg-3">
          <h6 class="footer-heading">{{ $t('footer.contactInfo') }}</h6>
          <ul class="footer-links footer-contact">
            <li>
              <i class="bi bi-geo-alt me-2 footer-icon" aria-hidden="true"></i>
              <span>{{ company.address.line1 }}, {{ company.address.line2 }}</span>
            </li>
            <li>
              <i class="bi bi-envelope me-2 footer-icon" aria-hidden="true"></i>
              <a :href="company.mailtoHref">{{ company.email }}</a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Divider -->
      <div class="footer-divider"></div>

      <!-- Powered By -->
      <div class="footer-powered-by">
        <a
          href="https://futurion.tech"
          target="_blank"
          rel="noopener noreferrer"
          class="powered-by-pill"
        >
          {{ $t('footer.poweredBy') }} <span class="powered-by-brand">Futurion</span>
        </a>
      </div>

      <!-- Footer Bottom -->
      <div class="footer-bottom">
        <p class="footer-copyright">
          &copy; {{ new Date().getFullYear() }} {{ $t('footer.copyright') }}
        </p>
        <nav class="footer-bottom-nav" aria-label="Legal">
          <NuxtLink to="/privacy-policy">{{ $t('footer.privacyPolicy') }}</NuxtLink>
          <NuxtLink to="/terms-of-service">{{ $t('footer.termsOfService') }}</NuxtLink>
        </nav>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import HeaderLogo from '~/components/logo/HeaderLogo.vue'

const { t } = useI18n()
const company = useCompanyInfo()

const serviceNavItems = computed(() => [
  { key: 'ai', label: t('footer.servicesItems.ai'), link: '/services/ai-intelligent-systems' },
  { key: 'dataEngineering', label: t('footer.servicesItems.dataEngineering'), link: '/services/data-engineering-platforms' },
  { key: 'cloud', label: t('footer.servicesItems.cloud'), link: '/services/cloud-strategy-engineering' },
  { key: 'cybersecurity', label: t('footer.servicesItems.cybersecurity'), link: '/services/cybersecurity' },
  { key: 'bi', label: t('footer.servicesItems.bi'), link: '/services/business-intelligence' },
  { key: 'bigData', label: t('footer.servicesItems.bigData'), link: '/services/big-data' },
])
</script>

<style scoped>
.footer {
  background: #080b12 !important;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 3.5rem 0 max(1.75rem, env(safe-area-inset-bottom, 0px));
  overflow-x: clip;
  margin-bottom: 0;
}

.footer-heading {
  color: #ffffff;
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
  font-weight: 600;
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 1rem;
}

.footer-text {
  color: rgba(255, 255, 255, 0.72);
  font-size: 0.9rem;
  line-height: 1.65;
  max-width: 320px;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  margin-bottom: 0.3rem;
}

.footer-links a {
  color: rgba(255, 255, 255, 0.72);
  text-decoration: none;
  font-size: 0.875rem;
  line-height: 1.4;
  padding: 0.35rem 0;
  min-height: 36px;
  display: inline-flex;
  align-items: center;
  transition: color 0.2s ease, transform 0.2s ease;
}

.footer-links a:hover {
  color: #ffffff;
  transform: translateX(3px);
}

.footer-contact li {
  display: flex;
  align-items: flex-start;
  color: rgba(255, 255, 255, 0.72);
  font-size: 0.875rem;
  line-height: 1.5;
  margin-bottom: 0.65rem;
}

.footer-contact a {
  color: rgba(255, 255, 255, 0.78);
  min-height: auto;
  padding: 0;
}

.footer-contact a:hover {
  color: #ffffff;
  transform: none;
}

.footer-icon {
  color: #a78bfa;
  flex-shrink: 0;
  margin-top: 2px;
}

.footer-email-link {
  color: rgba(255, 255, 255, 0.92) !important;
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  min-height: 44px;
  padding: 0 0.9rem 0 0.5rem;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.03);
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
  white-space: nowrap;
}

.footer-email-link:hover {
  color: #ffffff;
  border-color: rgba(139, 92, 246, 0.55);
  background: rgba(139, 92, 246, 0.14);
}

.footer-email-icon {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  background: rgba(139, 92, 246, 0.22);
  color: #c4b5fd;
  font-size: 0.8rem;
  flex-shrink: 0;
}

.footer-divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
  margin-bottom: 1.5rem;
}

.footer-powered-by {
  display: flex;
  justify-content: center;
  margin-bottom: 1.25rem;
}

.powered-by-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 40px;
  padding: 0 0.95rem;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.72) !important;
  font-size: 0.8rem;
  text-decoration: none;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.powered-by-pill:hover {
  background: rgba(139, 92, 246, 0.12);
  border-color: rgba(139, 92, 246, 0.35);
  color: #ffffff;
}

.powered-by-brand {
  color: #a78bfa;
  font-weight: 700;
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
}

.footer-copyright {
  color: rgba(255, 255, 255, 0.56);
  font-size: 0.8125rem;
  margin: 0;
}

.footer-bottom-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.25rem;
}

.footer-bottom-nav a {
  color: rgba(255, 255, 255, 0.62);
  text-decoration: none;
  font-size: 0.8125rem;
  min-height: 36px;
  display: inline-flex;
  align-items: center;
  transition: color 0.2s ease;
}

.footer-bottom-nav a:hover {
  color: #ffffff;
}

@media (max-width: 991.98px) {
  .footer {
    padding-top: 2.75rem;
  }
}

@media (max-width: 767.98px) {
  .footer {
    padding-bottom: max(5rem, calc(env(safe-area-inset-bottom, 0px) + 4.5rem));
  }

  .footer-text {
    max-width: none;
  }

  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }

  .footer-bottom-nav {
    justify-content: center;
  }
}

.footer-links a:focus-visible,
.footer-email-link:focus-visible,
.footer-bottom-nav a:focus-visible,
.powered-by-pill:focus-visible {
  outline: 2px solid #8b5cf6;
  outline-offset: 2px;
  border-radius: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .footer-links a,
  .footer-email-link,
  .footer-bottom-nav a,
  .powered-by-pill {
    transition: none !important;
  }
}
</style>
