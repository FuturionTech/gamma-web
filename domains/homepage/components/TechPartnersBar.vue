<template>
  <section class="tech-partners-bar py-4">
    <div class="container">
      <!-- Section Title -->
      <p class="text-center tech-heading text-uppercase fw-semibold small mb-4 tracking-wide">
        {{ $t('homepage.techPartnersHeading') }}
      </p>

      <!-- Technology Badges -->
      <div class="d-flex flex-wrap justify-content-center align-items-center gap-2 gap-lg-3">
        <div
          v-for="(tech, index) in technologies"
          :key="tech.name"
          class="gn-chip tech-badge"
          :style="{ animationDelay: `${index * 60}ms` }"
        >
          <i :class="tech.icon" class="tech-icon" aria-hidden="true"></i>
          <span class="tech-name">{{ tech.name }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const technologies = [
  { name: 'AWS', icon: 'bi bi-cloud' },
  { name: 'Microsoft Azure', icon: 'bi bi-microsoft' },
  { name: 'Google Cloud', icon: 'bi bi-google' },
  { name: 'Databricks', icon: 'bi bi-braces' },
  { name: 'Snowflake', icon: 'bi bi-snow' },
  { name: 'Apache Spark', icon: 'bi bi-lightning-charge' },
  { name: 'Kubernetes', icon: 'bi bi-diagram-3' },
  { name: 'Docker', icon: 'bi bi-box' },
  { name: 'Terraform', icon: 'bi bi-layers' },
  { name: 'Python', icon: 'bi bi-filetype-py' },
  { name: 'TensorFlow', icon: 'bi bi-cpu' },
  { name: 'Power BI', icon: 'bi bi-bar-chart-line' },
]
</script>

<style scoped>
.tech-partners-bar {
  background: linear-gradient(180deg, #f8f7fc 0%, #f9fafb 100%);
  border-top: 1px solid rgba(0, 0, 0, 0.04);
  border-bottom: 1px solid rgba(0, 0, 0, 0.04);
}

.tech-heading {
  color: #4b5563;
}

.tracking-wide {
  letter-spacing: 0.1em;
}

.tech-badge {
  opacity: 1;
  animation: fadeInUp 0.4s ease both;
}

.tech-icon {
  font-size: 1.1rem;
  color: #4b5563;
  transition: color 0.3s ease;
}

.tech-badge:hover .tech-icon {
  color: #8b5cf6;
}

.tech-name {
  color: #4b5563;
  white-space: nowrap;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Dark mode support */
[data-bs-theme="dark"] .tech-partners-bar,
.dark-mode .tech-partners-bar {
  background: var(--gn-surface-alt, #0e1422);
  border-top-color: var(--gn-border, rgba(255, 255, 255, 0.09));
  border-bottom-color: var(--gn-border, rgba(255, 255, 255, 0.09));
}

[data-bs-theme="dark"] .tech-badge,
.dark-mode .tech-badge {
  background: var(--gn-surface-card, #121827);
  border-color: var(--gn-border, rgba(255, 255, 255, 0.09));
}

[data-bs-theme="dark"] .tech-badge:hover,
.dark-mode .tech-badge:hover {
  background: rgba(139, 92, 246, 0.14);
  border-color: var(--gn-border-accent, rgba(139, 92, 246, 0.45));
}

[data-bs-theme="dark"] .tech-heading,
.dark-mode .tech-heading {
  color: var(--gn-ink-subtle, #94a3b8);
}

[data-bs-theme="dark"] .tech-icon,
.dark-mode .tech-icon {
  color: var(--gn-ink-muted, #cbd5e1);
}

[data-bs-theme="dark"] .tech-name,
.dark-mode .tech-name {
  color: var(--gn-ink, #f8fafc);
}

/* Responsive */
@media (max-width: 575px) {
  .tech-badge {
    padding: 0.35rem 0.65rem !important;
  }

  .tech-name {
    font-size: 0.75rem;
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .tech-badge {
    animation: none !important;
    opacity: 1;
  }
}
</style>
