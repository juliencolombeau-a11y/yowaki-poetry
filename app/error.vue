<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const isNotFound = computed(() => props.error.statusCode === 404)
const title = computed(() => isNotFound.value ? 'Page introuvable' : 'Une erreur est survenue')
const message = computed(() => isNotFound.value
  ? 'La page demandée n’existe pas ou a été déplacée.'
  : 'Le site a rencontré un problème inattendu. Tu peux réessayer ou revenir à l’accueil.')

useSeoMeta({ title })

function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <NuxtLayout>
    <section class="error-page" aria-labelledby="error-title">
      <p class="text-overline mb-2">{{ error.statusCode }}</p>
      <h1 id="error-title" class="text-h4 text-sm-h3 mb-4">{{ title }}</h1>
      <p class="text-body-1 text-medium-emphasis mb-6">{{ message }}</p>
      <v-btn color="primary" prepend-icon="mdi-home" @click="goHome">Retour à l’accueil</v-btn>
    </section>
  </NuxtLayout>
</template>

<style scoped>
.error-page {
  max-width: 60ch;
  margin: 0 auto;
  padding: 2rem 0;
  text-align: center;
}
</style>
