<template>
  <div class="d-flex flex-column flex-grow-1 layout-shell">
    <main class="page-wrapper flex-grow-1">
      <Header />
      <slot />
    </main>
    <Footer />
  </div>
</template>

<script setup>
useSchemaOrg()
</script>
