<script setup lang="ts">
interface HeaderSparkle {
  left: string
  top: string
  duration: string
  delay: string
  driftX: string
  driftY: string
}

const sparkles = ref<HeaderSparkle[]>([])

onMounted(() => {
  sparkles.value = Array.from({ length: 18 }, () => ({
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    duration: `${3 + Math.random() * 4}s`,
    delay: `${Math.random() * -7}s`,
    driftX: `${(Math.random() - 0.5) * 16}px`,
    driftY: `${(Math.random() - 0.5) * 10}px`,
  }))
})
</script>

<template>
  <v-app theme="light">
    <v-app-bar color="primary" elevation="2">
      <div class="sparkle-layer" aria-hidden="true">
        <span
          v-for="(sparkle, index) in sparkles"
          :key="index"
          class="header-sparkle"
          :style="{
            left: sparkle.left,
            top: sparkle.top,
            '--sparkle-duration': sparkle.duration,
            '--sparkle-delay': sparkle.delay,
            '--sparkle-x': sparkle.driftX,
            '--sparkle-y': sparkle.driftY,
          }"
        />
      </div>
      <v-container class="d-flex align-center px-3 px-sm-4 navigation-content">
        <v-toolbar-title class="font-weight-bold navigation-title">Yowaki - créations diverses</v-toolbar-title>
        <v-btn to="/" icon="mdi-home" aria-label="Accueil" variant="text" class="d-sm-none" />
        <v-btn to="/" variant="text" prepend-icon="mdi-home" class="d-none d-sm-flex">Accueil</v-btn>
        <v-btn
          to="/admin"
          icon="mdi-lock-outline"
          aria-label="Administration"
          title="Administration"
          variant="text"
          size="small"
          class="admin-access"
        />
      </v-container>
    </v-app-bar>

    <v-main>
      <v-container class="py-6 py-sm-10 px-3 px-sm-6">
        <slot />
      </v-container>
    </v-main>
  </v-app>
</template>

<style scoped>
.sparkle-layer {
  position: absolute;
  z-index: 0;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.navigation-content {
  position: relative;
  z-index: 1;
  min-width: 0;
}

.header-sparkle {
  position: absolute;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: rgba(255, 238, 198, 0.9);
  box-shadow: 0 0 5px 1px rgba(255, 238, 198, 0.4);
  animation: sparkle-drift var(--sparkle-duration) ease-in-out var(--sparkle-delay) infinite alternate;
}

.header-sparkle::after {
  position: absolute;
  inset: -2px 1px;
  background: rgba(255, 248, 226, 0.55);
  content: '';
  transform: rotate(45deg) scaleX(0.35);
}

@keyframes sparkle-drift {
  0% {
    opacity: 0.15;
    transform: translate3d(0, 0, 0) scale(0.65);
  }

  50% {
    opacity: 0.75;
    transform: translate3d(var(--sparkle-x), var(--sparkle-y), 0) scale(1);
  }

  100% {
    opacity: 0.3;
    transform: translate3d(0, 0, 0) scale(0.75);
  }
}

.navigation-title {
  min-width: 0;
  overflow: hidden;
  font-size: 0.9rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.admin-access {
  opacity: 0.7;
  transition: opacity 0.15s ease;
}

.admin-access:hover,
.admin-access:focus-visible {
  opacity: 1;
}

@media (min-width: 600px) {
  .navigation-title {
    font-size: 1.25rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .header-sparkle {
    animation: none;
    opacity: 0.25;
  }
}
</style>
