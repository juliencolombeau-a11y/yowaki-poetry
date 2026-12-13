<script setup lang="ts">
interface Poem {
  id: number
  documentOrder: number
  title: string
  contentType: 'poem' | 'document'
  excerpt: string | null
  collection: string | null
  form: string | null
  meter: string | null
  rhymeScheme: string | null
  isCalligram: boolean
  languages: string[]
  themes: string[]
  image: {
    url: string
    originalFilename: string | null
  } | null
}

interface PoemsResponse {
  data: Poem[]
  pagination: {
    page: number
    pageSize: number
    total: number
    totalPages: number
  }
}

interface ReferencesResponse {
  collections: string[]
  forms: string[]
  stanzas: string[]
  themes: string[]
  meters: string[]
  rhymeSchemes: string[]
  languages: string[]
}

interface Suggestion {
  id: number
  title: string
  image: {
    url: string
    originalFilename: string | null
  }
}

const route = useRoute()
const router = useRouter()

function queryText(value: unknown) {
  return typeof value === 'string' ? value : ''
}

function queryPage(value: unknown) {
  const parsed = Number(value)
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1
}

const search = ref(queryText(route.query.search))
const searchDebounced = ref(search.value)
const collection = ref(queryText(route.query.collection))
const form = ref(queryText(route.query.form))
const language = ref(queryText(route.query.language))
const theme = ref(queryText(route.query.theme))
const meter = ref(queryText(route.query.meter))
const rhymeScheme = ref(queryText(route.query.rhymeScheme))
const contentType = ref(queryText(route.query.contentType))
const calligram = ref(route.query.calligram === 'true')
const sort = ref(queryText(route.query.sort) || 'date-desc')
const page = ref(queryPage(route.query.page))
const filtersExpanded = ref(true)

let searchTimer: ReturnType<typeof setTimeout> | undefined

const { data: references } = await useFetch<ReferencesResponse>('/api/poems/references')
const { data: suggestions, error: suggestionsError } = await useFetch<Suggestion[]>('/api/poems/suggestions', {
  default: () => [],
})
const query = computed(() => ({
  search: searchDebounced.value.trim() || undefined,
  collection: collection.value || undefined,
  form: form.value || undefined,
  language: language.value || undefined,
  theme: theme.value || undefined,
  meter: meter.value || undefined,
  rhymeScheme: rhymeScheme.value || undefined,
  contentType: contentType.value || undefined,
  calligram: calligram.value ? 'true' : undefined,
  sort: sort.value,
  page: page.value,
}))
const { data: response, status, error } = await useFetch<PoemsResponse>('/api/poems', {
  query,
  watch: [query],
  default: () => ({
    data: [],
    pagination: { page: 1, pageSize: 24, total: 0, totalPages: 0 },
  }),
})

const routeQuery = computed(() => {
  const next: Record<string, string> = {}
  if (searchDebounced.value.trim()) {
    next.search = searchDebounced.value.trim()
  }
  if (collection.value) {
    next.collection = collection.value
  }
  if (form.value) {
    next.form = form.value
  }
  if (language.value) {
    next.language = language.value
  }
  if (theme.value) {
    next.theme = theme.value
  }
  if (meter.value) {
    next.meter = meter.value
  }
  if (rhymeScheme.value) {
    next.rhymeScheme = rhymeScheme.value
  }
  if (contentType.value) {
    next.contentType = contentType.value
  }
  if (calligram.value) {
    next.calligram = 'true'
  }
  if (sort.value !== 'date-desc') {
    next.sort = sort.value
  }
  if (page.value > 1) {
    next.page = String(page.value)
  }
  return next
})

watch([collection, form, language, theme, meter, rhymeScheme, contentType, calligram, sort], () => {
  page.value = 1
})

watch(search, (value) => {
  if (searchTimer) {
    clearTimeout(searchTimer)
  }
  searchTimer = setTimeout(() => {
    searchDebounced.value = value
    page.value = 1
  }, 300)
})

watch(routeQuery, (next) => {
  router.replace({ query: next })
})

onBeforeUnmount(() => {
  if (searchTimer) {
    clearTimeout(searchTimer)
  }
})

function clearFilters() {
  if (searchTimer) {
    clearTimeout(searchTimer)
  }
  search.value = ''
  searchDebounced.value = ''
  collection.value = ''
  form.value = ''
  language.value = ''
  theme.value = ''
  meter.value = ''
  rhymeScheme.value = ''
  contentType.value = ''
  calligram.value = false
  sort.value = 'date-desc'
  page.value = 1
}

useSeoMeta({
  title: 'Accueil',
  description: 'Bienvenue dans les créations de Yowaki : poèmes, sonnets, calligrammes et documents à parcourir.',
})
</script>

<template>
  <main>
    <section class="mb-8" aria-labelledby="accueil-title">
      <p class="text-overline mb-1">Le recueil</p>
      <h1 id="accueil-title" class="text-h3 text-sm-h2 mb-3">Yowaki — créations diverses</h1>
      <p class="text-body-1 text-medium-emphasis welcome-text mb-6">
        Bienvenue dans les créations de Yowaki : poèmes, sonnets, calligrammes et documents à parcourir.
        Utilisez la recherche et les filtres pour explorer le recueil par collection, forme, thème, métrique ou langue.
      </p>
      <v-img
        src="https://res.cloudinary.com/dqc9sksg/image/upload/f_auto,q_auto/c_crop,w_1920,h_540,x_0,y_150/v1790426661/Bandeau_site_de_po%C3%A8mes_Yowaki.png"
        alt="Bandeau illustré des créations de Yowaki"
        :aspect-ratio="32 / 9"
        cover
        rounded="xl"
      />
    </section>

    <section class="mb-8" aria-labelledby="suggestions-title">
      <h2 id="suggestions-title" class="text-h4 mb-4">Suggestions</h2>
      <v-alert v-if="suggestionsError" type="error" variant="tonal" class="mb-4">
        Impossible de charger les suggestions.
      </v-alert>
      <v-alert v-else-if="suggestions?.length === 0" type="info" variant="tonal" class="mb-4">
        Aucune suggestion pour le moment : ajoutez une illustration à un poème depuis l’administration.
      </v-alert>
      <v-row v-else>
        <v-col v-for="poem in suggestions" :key="poem.id" cols="12" sm="6" lg="4">
          <v-card class="h-100 d-flex flex-column" rounded="xl" elevation="2">
            <v-card-item>
              <v-card-title class="text-wrap">{{ poem.title }}</v-card-title>
            </v-card-item>
            <v-img
              :src="cloudinaryImageUrl(poem.image.url, 480)"
              :alt="poem.image.originalFilename || poem.title"
              height="240"
              contain
            />
            <v-card-actions class="mt-auto">
              <v-btn :to="`/poems/${poem.id}`" color="primary" variant="text" append-icon="mdi-arrow-right">
                Lire le poème
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <v-text-field
      v-model="search"
      label="Rechercher"
      placeholder="Titre, texte, extrait ou collection"
      prepend-inner-icon="mdi-magnify"
      clearable
      hide-details
      class="mb-4"
    />

    <v-card variant="tonal" class="mb-8">
      <v-card-text>
        <v-btn
          variant="text"
          block
          class="justify-space-between"
          :aria-expanded="filtersExpanded"
          aria-controls="poem-filters"
          :append-icon="filtersExpanded ? 'mdi-chevron-up' : 'mdi-chevron-down'"
          @click="filtersExpanded = !filtersExpanded"
        >
          Filtres
        </v-btn>
        <v-expand-transition>
          <div v-show="filtersExpanded" id="poem-filters">
            <v-row align="center" class="mt-1">
              <v-col cols="12" sm="4">
                <v-select v-model="collection" :items="references?.collections" label="Collection" clearable hide-details />
              </v-col>
              <v-col cols="12" sm="4">
                <v-select v-model="form" :items="references?.forms" label="Forme" clearable hide-details />
              </v-col>
              <v-col cols="12" sm="4">
                <v-select v-model="language" :items="references?.languages" label="Langue" clearable hide-details />
              </v-col>
            </v-row>
            <v-row align="center" class="mt-1">
              <v-col cols="12" sm="4">
                <v-select v-model="theme" :items="references?.themes" label="Thème" clearable hide-details />
              </v-col>
              <v-col cols="12" sm="4">
                <v-select v-model="meter" :items="references?.meters" label="Métrique" clearable hide-details />
              </v-col>
              <v-col cols="12" sm="4">
                <v-select v-model="rhymeScheme" :items="references?.rhymeSchemes" label="Schéma de rimes" clearable hide-details />
              </v-col>
            </v-row>
            <v-row align="center" class="mt-1">
              <v-col cols="12" sm="4">
                <v-select
                  v-model="contentType"
                  :items="[
                    { title: 'Poème', value: 'poem' },
                    { title: 'Document PDF', value: 'document' },
                  ]"
                  label="Type de contenu"
                  clearable
                  hide-details
                />
              </v-col>
              <v-col cols="12" sm="4">
                <v-checkbox v-model="calligram" label="Calligrammes" hide-details class="calligram-filter" />
              </v-col>
              <v-col cols="12" sm="4">
                <v-select
v-model="sort" :items="[
                  { title: 'Date : plus récent → plus ancien', value: 'date-desc' },
                  { title: 'Date : plus ancien → plus récent', value: 'date-asc' },
                  { title: 'Nom (A-Z)', value: 'title-asc' },
                  { title: 'Nom (Z-A)', value: 'title-desc' },
                ]" label="Trier par" hide-details />
              </v-col>
            </v-row>
            <v-btn variant="text" prepend-icon="mdi-filter-off" @click="clearFilters">Réinitialiser</v-btn>
          </div>
        </v-expand-transition>
      </v-card-text>
    </v-card>

    <div class="d-flex align-center justify-space-between mb-4">
      <span class="text-body-2 text-medium-emphasis">{{ response?.pagination.total ?? 0 }} résultat(s)</span>
    </div>

    <v-alert v-if="error" type="error" class="mb-4">Le catalogue est momentanément indisponible.</v-alert>
    <v-progress-linear v-else-if="status === 'pending'" indeterminate color="primary" class="mb-4" />
    <v-alert v-else-if="response?.data.length === 0" type="info" variant="tonal">
      Aucun poème ne correspond à votre recherche.
    </v-alert>

    <v-row v-else>
      <v-col v-for="poem in response?.data" :key="poem.id" cols="12" sm="6" lg="4">
        <v-card :to="`/poems/${poem.id}`" class="h-100 d-flex flex-column" rounded="xl" elevation="2">
          <v-img
            v-if="poem.image"
            :src="cloudinaryImageUrl(poem.image.url, 640)"
            :alt="poem.image.originalFilename || poem.title"
            height="180"
            cover
          />
          <v-card-item>
            <v-card-title class="text-wrap">{{ poem.title }}</v-card-title>
            <v-card-subtitle v-if="poem.collection">{{ poem.collection }}</v-card-subtitle>
          </v-card-item>
          <v-card-text class="flex-grow-1">
            <div class="d-flex flex-wrap ga-2 mb-3">
              <v-chip v-if="poem.contentType === 'document'" size="small" color="secondary">PDF</v-chip>
              <v-chip v-if="poem.form" size="small">{{ poem.form }}</v-chip>
              <v-chip v-if="poem.meter" size="small" variant="outlined">{{ poem.meter }}</v-chip>
              <v-chip
                v-for="themeName in poem.themes.slice(0, 2)"
                :key="themeName"
                size="small"
                color="secondary"
                variant="tonal"
              >
                {{ themeName }}
              </v-chip>
            </div>
            <p class="text-body-2 text-medium-emphasis line-clamp-4 mb-0">{{ poem.excerpt }}</p>
          </v-card-text>
          <v-card-actions>
            <span class="text-primary font-weight-medium d-inline-flex align-center">
              {{ poem.contentType === 'document' ? 'Ouvrir le document' : 'Lire le poème' }}
              <v-icon icon="mdi-arrow-right" size="small" class="ml-1" />
            </span>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <div v-if="response && response.pagination.totalPages > 1" class="d-flex justify-center mt-8">
      <v-pagination v-model="page" :length="response.pagination.totalPages" :total-visible="5" />
    </div>
  </main>
</template>

<style scoped>
.calligram-filter :deep(.v-label) {
  white-space: nowrap;
}

.welcome-text {
  max-width: 70ch;
}

.line-clamp-4 {
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
