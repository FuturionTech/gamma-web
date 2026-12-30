<template>
  <div class="lang-selector" ref="dropdownEl">
    <button
      class="lang-toggle"
      type="button"
      :aria-expanded="isOpen"
      :aria-label="`Language: ${locale.toUpperCase()}`"
      @click.stop="isOpen = !isOpen"
    >
      <img
        :key="locale"
        :src="flagSrc(locale)"
        width="18"
        height="13"
        :alt="locale.toUpperCase()"
        class="lang-flag"
      >
      <span>{{ locale.toUpperCase() }}</span>
      <i class="bi bi-chevron-down lang-chevron" :class="{ 'lang-chevron-open': isOpen }" aria-hidden="true"></i>
    </button>
    <Transition name="lang-dropdown">
      <div v-if="isOpen" class="lang-menu" role="menu">
        <button
          class="lang-option"
          type="button"
          role="menuitem"
          v-for="lang in otherLocales"
          :key="lang.code"
          @click="switchLocale(lang.code)"
        >
          <img
            :key="lang.code"
            :src="flagSrc(lang.code)"
            width="18"
            height="13"
            :alt="lang.code.toUpperCase()"
            class="lang-flag"
          >
          <span>{{ lang.code.toUpperCase() }}</span>
        </button>
      </div>
    </Transition>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'

const emit = defineEmits<{
  (e: 'switched', code: string): void
}>()

const { locale, setLocale, availableLocales } = useI18n()
const dropdownEl = ref<HTMLElement | null>(null)
const isOpen = ref(false)

const flagSrc = (code: string) =>
  code === 'fr' ? '/assets/img/flags/fr.png' : '/assets/img/flags/en.png'

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('keydown', handleKeydown)
})

const handleClickOutside = (e: Event) => {
  if (dropdownEl.value && !dropdownEl.value.contains(e.target as Node)) {
    isOpen.value = false
  }
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isOpen.value) {
    isOpen.value = false
  }
}

const otherLocales = computed(() =>
  availableLocales.value
    .map((code: string) => ({ code }))
    .filter((l: { code: string }) => l.code !== locale.value),
)

const switchLocale = (code: string) => {
  setLocale(code)
  isOpen.value = false
  emit('switched', code)
}
</script>

<style scoped>
.lang-selector {
  position: relative;
}

.lang-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  min-height: 44px;
  height: 44px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.9);
  padding: 0 0.75rem;
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
  box-sizing: border-box;
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
}

.lang-toggle:hover {
  border-color: rgba(255, 255, 255, 0.35);
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
}

.lang-toggle:focus-visible {
  outline: 2px solid #8b5cf6;
  outline-offset: 2px;
}

.lang-flag {
  display: block;
  width: 18px;
  height: 13px;
  object-fit: cover;
  border-radius: 2px;
  flex-shrink: 0;
}

.lang-chevron {
  font-size: 0.65rem;
  transition: transform 0.2s ease;
  opacity: 0.7;
}

.lang-chevron-open {
  transform: rotate(180deg);
}

.lang-menu {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  background: #141624;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 10px;
  padding: 0.35rem;
  min-width: 100%;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45);
  z-index: 1100;
}

.lang-option {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  min-height: 44px;
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.85);
  padding: 0 0.75rem;
  font-size: 0.8125rem;
  font-weight: 600;
  border-radius: 7px;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.lang-option:hover {
  background: rgba(139, 92, 246, 0.18);
  color: #ffffff;
}

.lang-dropdown-enter-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.lang-dropdown-leave-active {
  transition: opacity 0.1s ease, transform 0.1s ease;
}

.lang-dropdown-enter-from,
.lang-dropdown-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
