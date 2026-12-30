<template>
  <div class="d-flex flex-column flex-grow-1 layout-shell">
    <main class="page-wrapper flex-grow-1">
      <Header />
      <div class="container overflow-hidden py-5 mt-5 mb-2 mb-md-3 mb-lg-4 mb-xxl-5">
        <slot />
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup>
// Dark mode is handled synchronously in app.head + ThemeToggle component
</script>
