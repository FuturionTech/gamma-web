<template>
  <div class="theme-toggle-wrapper">
    <button
      @click="toggleTheme"
      class="theme-toggle-btn"
      type="button"
      :title="`Switch to ${isDark ? 'light' : 'dark'} mode`"
      aria-label="Toggle theme"
    >
      <svg v-if="!isDark" class="theme-icon" width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm0 1a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0zm0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13zm8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5zM3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8zm10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0zm-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0zm9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707zM4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708z"/>
      </svg>
      <svg v-else class="theme-icon" width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M6 .278a.768.768 0 0 1 .08.858 7.208 7.208 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277.527 0 1.04-.055 1.533-.16a.787.787 0 0 1 .81.316.733.733 0 0 1-.031.893A8.349 8.349 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.752.752 0 0 1 6 .278z"/>
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

const isDark = ref(false)
let mediaQuery: MediaQueryList | null = null

const applyTheme = (dark: boolean, persist = false) => {
  const html = document.documentElement
  const mode = dark ? 'dark' : 'light'
  html.setAttribute('data-bs-theme', mode)
  html.classList.toggle('dark-mode', dark)
  html.classList.toggle('light-mode', !dark)
  if (persist) {
    localStorage.setItem('theme', mode)
  }
  window.dispatchEvent(new CustomEvent('theme-changed', { detail: { isDark: dark } }))
}

const toggleTheme = () => {
  isDark.value = !isDark.value
  applyTheme(isDark.value, true)
}

const handleSystemChange = (e: MediaQueryListEvent) => {
  if (!localStorage.getItem('theme')) {
    isDark.value = e.matches
    applyTheme(e.matches, false)
  }
}

const handleExternalThemeChange = (e: Event) => {
  const custom = e as CustomEvent<{ isDark: boolean }>
  if (typeof custom.detail?.isDark === 'boolean' && custom.detail.isDark !== isDark.value) {
    isDark.value = custom.detail.isDark
  }
}

onMounted(() => {
  const attr = document.documentElement.getAttribute('data-bs-theme')
  if (attr === 'dark' || attr === 'light') {
    isDark.value = attr === 'dark'
  } else {
    const saved = localStorage.getItem('theme')
    if (saved === 'dark' || saved === 'light') {
      isDark.value = saved === 'dark'
    } else {
      isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    applyTheme(isDark.value, false)
  }

  mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  mediaQuery.addEventListener('change', handleSystemChange)
  window.addEventListener('theme-changed', handleExternalThemeChange)
})

onBeforeUnmount(() => {
  mediaQuery?.removeEventListener('change', handleSystemChange)
  window.removeEventListener('theme-changed', handleExternalThemeChange)
})
</script>

<style scoped>
.theme-toggle-wrapper {
  display: inline-flex;
  align-items: center;
}

.theme-toggle-btn {
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 255, 255, 0.9);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-sizing: border-box;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
  padding: 0;
}

.theme-toggle-btn:hover {
  background: rgba(139, 92, 246, 0.16);
  border-color: rgba(167, 139, 250, 0.5);
  color: #ffffff;
  transform: translateY(-1px);
}

.theme-toggle-btn:focus-visible {
  outline: 2px solid #8b5cf6;
  outline-offset: 2px;
}

.theme-icon {
  width: 18px;
  height: 18px;
  display: block;
}

@media (prefers-reduced-motion: reduce) {
  .theme-toggle-btn {
    transition: none !important;
  }
}
</style>

<style>
.dark-mode,
[data-bs-theme="dark"] {
  --bs-body-bg: #0b0f19;
  --bs-body-color: #e5e7eb;
  --bs-border-color: rgba(255, 255, 255, 0.1);
  --bs-card-bg: #121826;
  --bs-tertiary-bg: rgba(255, 255, 255, 0.04);
}

.dark-mode .text-dark,
[data-bs-theme="dark"] .text-dark {
  color: #e5e7eb !important;
}

body,
.navbar,
.card,
.btn,
.footer,
.mobile-overlay,
.badge {
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
}
</style>
