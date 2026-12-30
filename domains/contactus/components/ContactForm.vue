<template>
  <form @submit.prevent="handleSubmit" class="needs-validation" novalidate ref="formRef">
    <div class="row g-4">
      <!-- Name Inputs: Last Name / Nom de famille FIRST, First Name(s) / Prénom(s) SECOND (hydration-safe, no v-if branch) -->
      <div class="col-sm-6">
        <label class="form-label field-label mb-2" for="last_name">{{ $t('contact.form.lastName') }}</label>
        <input
          v-model="formData.last_name"
          type="text"
          autocomplete="family-name"
          class="form-control premium-input single-line-control shadow-none"
          id="last_name"
          :placeholder="$t('contact.form.lastNamePlaceholder')"
          required
        >
        <div class="invalid-feedback">{{ $t('contact.form.validation.lastName') }}</div>
      </div>

      <div class="col-sm-6">
        <label class="form-label field-label mb-2" for="first_name">{{ $t('contact.form.firstName') }}</label>
        <input
          v-model="formData.first_name"
          type="text"
          autocomplete="given-name"
          class="form-control premium-input single-line-control shadow-none"
          id="first_name"
          :placeholder="$t('contact.form.firstNamePlaceholder')"
          required
        >
        <div class="invalid-feedback">{{ $t('contact.form.validation.firstName') }}</div>
      </div>

      <!-- Email -->
      <div class="col-sm-6">
        <label class="form-label field-label mb-2" for="email">{{ $t('contact.form.email') }}</label>
        <input
          v-model="formData.email"
          type="email"
          autocomplete="email"
          class="form-control premium-input single-line-control shadow-none"
          id="email"
          :placeholder="$t('contact.form.emailPlaceholder')"
          required
        >
        <div class="invalid-feedback">{{ $t('contact.form.validation.email') }}</div>
      </div>

      <!-- Phone -->
      <div class="col-sm-6">
        <label class="form-label field-label mb-2" for="phone">{{ $t('contact.form.phone') }}</label>
        <input
          v-model="formData.phone"
          type="tel"
          autocomplete="tel"
          class="form-control premium-input single-line-control shadow-none"
          id="phone"
          :placeholder="$t('contact.form.phonePlaceholder')"
        >
      </div>

      <!-- Subject -->
      <div class="col-sm-6">
        <label class="form-label field-label mb-2" for="subject">
          {{ $t('contact.form.subject') }}
          <span class="text-muted fw-normal">({{ $t('contact.form.subjectOptional') }})</span>
        </label>
        <input
          v-model="formData.subject"
          type="text"
          class="form-control premium-input single-line-control shadow-none"
          id="subject"
          :placeholder="$t('contact.form.subjectPlaceholder')"
        >
      </div>

      <!-- Project Type: Custom 44px Floating Dropdown (replaces raw <select>) -->
      <div class="col-sm-6">
        <label class="form-label field-label mb-2" for="project_description">
          {{ $t('contact.form.projectType') }}
          <span class="text-muted fw-normal">({{ $t('contact.form.subjectOptional') }})</span>
        </label>
        <div class="custom-select-wrapper" ref="projectSelectRef">
          <button
            ref="projectTriggerRef"
            type="button"
            id="project_description"
            class="form-control premium-input single-line-control project-select-trigger shadow-none"
            :class="{ 'is-placeholder': !formData.project_type, 'is-open': isProjectMenuOpen }"
            :aria-expanded="isProjectMenuOpen"
            aria-haspopup="listbox"
            @click="isProjectMenuOpen = !isProjectMenuOpen"
            @keydown="handleTriggerKeydown"
          >
            <span class="text-truncate">{{ selectedProjectLabel }}</span>
            <i
              class="bi bi-chevron-down select-chevron flex-shrink-0 ms-2"
              :class="{ rotated: isProjectMenuOpen }"
              aria-hidden="true"
            ></i>
          </button>

          <Transition name="dropdown-pop">
            <div
              v-if="isProjectMenuOpen"
              class="project-select-menu"
              role="listbox"
              :aria-label="$t('contact.form.projectType')"
              @keydown="handleListboxKeydown"
            >
              <button
                v-for="(option, idx) in projectOptions"
                :key="option.value"
                :ref="(el) => setOptionRef(el, idx)"
                type="button"
                role="option"
                :aria-selected="formData.project_type === option.value"
                class="project-select-option"
                :class="{ selected: formData.project_type === option.value }"
                @click="selectProjectType(option.value)"
              >
                <span>{{ option.label }}</span>
                <i
                  v-if="formData.project_type === option.value"
                  class="bi bi-check2 text-primary ms-2"
                  aria-hidden="true"
                ></i>
              </button>
            </div>
          </Transition>
        </div>
      </div>

      <!-- Message -->
      <div class="col-sm-12">
        <label class="form-label field-label mb-2" for="message">{{ $t('contact.form.message') }}</label>
        <textarea
          v-model="formData.message"
          class="form-control premium-input message-textarea shadow-none"
          id="message"
          rows="5"
          :placeholder="$t('contact.form.messagePlaceholder')"
          required
        ></textarea>
        <div class="invalid-feedback">{{ $t('contact.form.validation.message') }}</div>
      </div>

      <!-- Submit Button -->
      <div class="col-sm-12 pt-2">
        <button
          type="submit"
          class="btn btn-primary-premium w-100 rounded-3 fw-bold shadow-sm submit-btn"
          :disabled="isSubmitting"
        >
          <span v-if="!isSubmitting" class="d-inline-flex align-items-center justify-content-center">
            <span>{{ $t('contact.form.send') }}</span>
            <i class="bi bi-send-fill ms-2" aria-hidden="true"></i>
          </span>
          <span v-else class="d-inline-flex align-items-center justify-content-center">
            <span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
            <span>{{ $t('contact.form.sending') }}</span>
          </span>
        </button>
      </div>
    </div>

    <!-- Success Message -->
    <div v-if="showSuccess" class="alert-premium-success mt-4 d-flex align-items-center" role="alert">
      <div class="alert-icon me-3">
        <i class="bi bi-check-circle-fill" aria-hidden="true"></i>
      </div>
      <div>
        <h5 class="h6 fw-bold mb-1">{{ $t('contact.form.successTitle') }}</h5>
        <p class="small mb-0 opacity-80">{{ $t('contact.form.success') }}</p>
      </div>
    </div>

    <!-- Error Message -->
    <div v-if="showError" class="alert-premium-danger mt-4 d-flex align-items-center" role="alert">
      <div class="alert-icon me-3">
        <i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>
      </div>
      <div>
        <h5 class="h6 fw-bold mb-1">{{ $t('contact.form.errorTitle') }}</h5>
        <p class="small mb-0 opacity-80">{{ errorMessage || $t('contact.form.error') }}</p>
      </div>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useContactStore } from '../stores/useContactStore'

const { $trackEvent } = useNuxtApp()
const { t, locale } = useI18n()

interface ContactFormData {
  first_name: string
  last_name: string
  email: string
  phone: string
  subject: string
  project_type: string
  message: string
}

const contactStore = useContactStore()
const formRef = ref<HTMLFormElement | null>(null)
const projectSelectRef = ref<HTMLElement | null>(null)
const projectTriggerRef = ref<HTMLButtonElement | null>(null)
const optionRefs = ref<Array<HTMLButtonElement | null>>([])
const isProjectMenuOpen = ref(false)
let statusTimer: ReturnType<typeof setTimeout> | null = null

const clearStatusTimer = () => {
  if (statusTimer) {
    clearTimeout(statusTimer)
    statusTimer = null
  }
}

const setOptionRef = (el: any, idx: number) => {
  optionRefs.value[idx] = el as HTMLButtonElement | null
}

const formData = ref<ContactFormData>({
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  subject: '',
  project_type: '',
  message: '',
})

const projectOptions = computed(() => [
  { value: 'ai-ml', label: t('contact.form.projectOptions.aiMl') },
  { value: 'data-engineering', label: t('contact.form.projectOptions.dataEngineering') },
  { value: 'cloud-migration', label: t('contact.form.projectOptions.cloudMigration') },
  { value: 'cybersecurity', label: t('contact.form.projectOptions.cybersecurity') },
  { value: 'business-intelligence', label: t('contact.form.projectOptions.bi') },
  { value: 'big-data', label: t('contact.form.projectOptions.bigData') },
  { value: 'other', label: t('contact.form.projectOptions.other') },
])

const selectedProjectLabel = computed(() => {
  const match = projectOptions.value.find((o) => o.value === formData.value.project_type)
  return match ? match.label : t('contact.form.projectTypePlaceholder')
})

const closeProjectMenu = (restoreFocus = false) => {
  isProjectMenuOpen.value = false
  if (restoreFocus) {
    nextTick(() => projectTriggerRef.value?.focus())
  }
}

const selectProjectType = (value: string) => {
  formData.value.project_type = value
  closeProjectMenu(true)
}

const focusOption = (idx: number) => {
  const count = projectOptions.value.length
  if (!count) return
  const clamped = (idx + count) % count
  nextTick(() => optionRefs.value[clamped]?.focus())
}

const handleTriggerKeydown = (e: KeyboardEvent) => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    isProjectMenuOpen.value = true
    const currentIdx = projectOptions.value.findIndex((o) => o.value === formData.value.project_type)
    const targetIdx = e.key === 'ArrowDown'
      ? (currentIdx >= 0 ? currentIdx : 0)
      : (currentIdx >= 0 ? currentIdx : projectOptions.value.length - 1)
    focusOption(targetIdx)
  } else if (e.key === 'Escape' && isProjectMenuOpen.value) {
    e.preventDefault()
    closeProjectMenu(true)
  }
}

const handleListboxKeydown = (e: KeyboardEvent) => {
  const activeIdx = optionRefs.value.findIndex((el) => el === document.activeElement)
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    focusOption(activeIdx + 1)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    focusOption(activeIdx - 1)
  } else if (e.key === 'Home') {
    e.preventDefault()
    focusOption(0)
  } else if (e.key === 'End') {
    e.preventDefault()
    focusOption(projectOptions.value.length - 1)
  } else if (e.key === 'Escape') {
    e.preventDefault()
    closeProjectMenu(true)
  }
}

const handleOutsideClick = (e: MouseEvent) => {
  if (projectSelectRef.value && !projectSelectRef.value.contains(e.target as Node)) {
    isProjectMenuOpen.value = false
  }
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isProjectMenuOpen.value) {
    closeProjectMenu(true)
  }
}

onMounted(() => {
  document.addEventListener('click', handleOutsideClick)
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  clearStatusTimer()
  document.removeEventListener('click', handleOutsideClick)
  document.removeEventListener('keydown', handleKeydown)
})

const isSubmitting = ref(false)
const showSuccess = ref(false)
const showError = ref(false)
const errorMessage = ref('')

const handleSubmit = async () => {
  const form = formRef.value
  if (!form || !form.checkValidity()) {
    form?.classList.add('was-validated')
    return
  }

  isSubmitting.value = true
  showSuccess.value = false
  showError.value = false
  errorMessage.value = ''

  const submittedSubject = formData.value.subject || null
  const submittedProjectType = formData.value.project_type || null

  try {
    await contactStore.sendContactRequest({
      ...formData.value,
      locale: locale.value,
    })

    formData.value = {
      first_name: '',
      last_name: '',
      email: '',
      phone: '',
      subject: '',
      project_type: '',
      message: '',
    }

    form.classList.remove('was-validated')
    isProjectMenuOpen.value = false
    showSuccess.value = true

    $trackEvent('contact_form_submit', {
      subject: submittedSubject,
      project_type: submittedProjectType,
    })

    clearStatusTimer()
    statusTimer = setTimeout(() => {
      showSuccess.value = false
    }, 6000)
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Failed to send your message. Please try again.'
    showError.value = true

    clearStatusTimer()
    statusTimer = setTimeout(() => {
      showError.value = false
      errorMessage.value = ''
    }, 6000)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.field-label {
  font-size: 0.78rem;
  font-weight: 600;
  color: #334155;
  display: block;
}

/* Uniform 44px outer height parity across all single-line controls */
.single-line-control {
  height: 44px;
  min-height: 44px;
  max-height: 44px;
  box-sizing: border-box;
  line-height: 1.2;
}

.premium-input {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 0 14px;
  font-size: 0.9375rem;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
  color: #0f172a;
}

.message-textarea {
  padding: 12px 14px;
  min-height: 128px;
  resize: vertical;
}

.premium-input:focus,
.project-select-trigger.is-open {
  border-color: #7c3aed;
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.14) !important;
  outline: none;
}

.premium-input::placeholder {
  color: #94a3b8;
  font-weight: 400;
}

/* Custom floating dropdown */
.custom-select-wrapper {
  position: relative;
}

.project-select-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  text-align: left;
  cursor: pointer;
}

.project-select-trigger.is-placeholder {
  color: #94a3b8;
}

.select-chevron {
  font-size: 0.75rem;
  color: #64748b;
  transition: transform 0.2s ease;
}

.select-chevron.rotated {
  transform: rotate(180deg);
}

.project-select-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  margin: 0;
  padding: 0.35rem;
  list-style: none;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.14);
  z-index: 60;
  max-height: 280px;
  overflow-y: auto;
}

.project-select-option {
  width: 100%;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 0.75rem;
  background: transparent;
  border: none;
  border-radius: 7px;
  color: #0f172a;
  font-size: 0.9rem;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.project-select-option:hover,
.project-select-option:focus-visible {
  background: rgba(124, 58, 237, 0.08);
  color: #6d28d9;
  outline: none;
}

.project-select-option.selected {
  background: rgba(124, 58, 237, 0.1);
  color: #6d28d9;
  font-weight: 600;
}

.dropdown-pop-enter-active,
.dropdown-pop-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.dropdown-pop-enter-from,
.dropdown-pop-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

/* Submit button */
.submit-btn {
  min-height: 48px;
  height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.btn-primary-premium {
  background: var(--gn-accent, #7c3aed);
  border: 1px solid var(--gn-accent, #7c3aed);
  border-radius: 8px !important;
  color: #ffffff;
  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}

.btn-primary-premium:hover:not(:disabled) {
  background: var(--gn-accent-hover, #6d28d9);
  border-color: var(--gn-accent-hover, #6d28d9);
  transform: translateY(-1px);
  box-shadow: 0 10px 20px rgba(124, 58, 237, 0.25) !important;
  color: #ffffff;
}

/* Alerts */
.alert-premium-success {
  background: rgba(16, 185, 129, 0.06);
  border: 1px solid rgba(16, 185, 129, 0.25);
  border-radius: 12px;
  padding: 1rem 1.25rem;
  color: #065f46;
}

.alert-premium-danger {
  background: rgba(239, 68, 68, 0.06);
  border: 1px solid rgba(239, 68, 68, 0.25);
  border-radius: 12px;
  padding: 1rem 1.25rem;
  color: #991b1b;
}

.alert-icon {
  font-size: 1.4rem;
  line-height: 1;
}

.invalid-feedback {
  font-size: 0.78rem;
  font-weight: 500;
  margin-top: 0.35rem;
}

/* Dark mode */
[data-bs-theme="dark"] .field-label {
  color: #cbd5e1;
}

[data-bs-theme="dark"] .premium-input {
  background: rgba(255, 255, 255, 0.04);
  border-color: rgba(255, 255, 255, 0.14);
  color: #ffffff;
}

[data-bs-theme="dark"] .premium-input:focus,
[data-bs-theme="dark"] .project-select-trigger.is-open {
  background: rgba(255, 255, 255, 0.07);
  border-color: #a78bfa;
}

[data-bs-theme="dark"] .project-select-menu {
  background: #141826;
  border-color: rgba(255, 255, 255, 0.14);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.55);
}

[data-bs-theme="dark"] .project-select-option {
  color: #e2e8f0;
}

[data-bs-theme="dark"] .project-select-option:hover,
[data-bs-theme="dark"] .project-select-option.selected {
  background: rgba(139, 92, 246, 0.2);
  color: #ffffff;
}

[data-bs-theme="dark"] .alert-premium-success {
  background: rgba(16, 185, 129, 0.12);
  color: #34d399;
}

[data-bs-theme="dark"] .alert-premium-danger {
  background: rgba(239, 68, 68, 0.12);
  color: #f87171;
}
</style>
