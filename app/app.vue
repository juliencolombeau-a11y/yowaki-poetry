<script setup lang="ts">
useHead({
  htmlAttrs: { lang: 'fr' },
  titleTemplate: '%s | Yowaki - créations diverses',
  meta: [
    { name: 'theme-color', content: '#A84618' },
    { name: 'description', content: 'Quelques créations au fil du criterium.' },
  ],
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
