<script setup lang="ts">
const config = useRuntimeConfig()
const route = useRoute()
const siteUrl = String(config.public.siteUrl || '').replace(/\/$/, '')
const canonicalUrl = computed(() => {
  const path = route.path === '/' ? '/' : route.path.replace(/\/$/, '')
  return `${siteUrl}${path}`
})

useHead({
  htmlAttrs: { lang: 'fr' },
  titleTemplate: '%s | Yowaki - créations diverses',
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/icons/icon-32.png' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/icons/apple-touch-icon.png' },
    { rel: 'manifest', href: '/site.webmanifest' },
    { rel: 'canonical', href: canonicalUrl },
  ],
  meta: [
    { name: 'theme-color', content: '#A84618' },
    { name: 'description', content: 'Quelques créations au fil du criterium.' },
    { name: 'application-name', content: 'Yowaki' },
    { name: 'apple-mobile-web-app-title', content: 'Yowaki' },
    { property: 'og:site_name', content: 'Yowaki — créations diverses' },
    { property: 'og:locale', content: 'fr_FR' },
    { property: 'og:type', content: 'website' },
    { property: 'og:image', content: `${siteUrl}/og-image.jpg` },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: 'Bandeau illustré des créations de Yowaki' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ],
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
