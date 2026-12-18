<template>
  <a
    :href="href"
    class="home-panel group relative block overflow-hidden rounded-2xl shadow-2xl"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <!-- Background: image if provided, otherwise gradient -->
    <img v-if="image" :src="image" :alt="title" class="absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:blur-sm group-hover:scale-105" />
    <div v-else class="absolute inset-0 bg-gradient-to-br" :class="gradient"></div>
    <div class="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-500"></div>

    <!-- Division label (always visible, top area) -->
    <div class="absolute top-1/2 -translate-y-1/2 left-0 right-0 px-4 text-center z-10 transition-all duration-500 md:group-hover:top-5 md:group-hover:translate-y-0">
      <h2 class="text-2xl sm:text-2xl lg:text-3xl font-bold text-white drop-shadow-lg">
        {{ title }}
      </h2>
    </div>

    <!-- Hover reveal box (animates up from bottom) -->
    <div
      class="absolute bottom-0 left-0 right-0 z-10 p-4 transform transition-all duration-500 ease-out"
      :class="[
        'hidden md:block',
        'md:translate-y-full md:opacity-0',
        'md:group-hover:translate-y-0 md:group-hover:opacity-100'
      ]"
    >
      <div class="bg-black/70 backdrop-blur-sm rounded-xl p-4 border border-white/10">
        <p class="text-white/80 text-sm leading-relaxed mb-3">
          {{ description }}
        </p>
        <span
          class="inline-flex items-center gap-2 text-white px-6 py-2.5 rounded-lg font-semibold text-sm transition-colors shadow-md"
          :style="{ backgroundColor: buttonColor, '--hover-color': buttonHoverColor }"
          @mouseenter="($event.target as HTMLElement).style.backgroundColor = buttonHoverColor"
          @mouseleave="($event.target as HTMLElement).style.backgroundColor = buttonColor"
        >
          Explore {{ buttonLabel || title }}
          <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </span>
      </div>
    </div>
  </a>
</template>

<script setup lang="ts">
import { ref } from 'vue';

withDefaults(defineProps<{
  title: string;
  description: string;
  href: string;
  gradient: string;
  image?: string;
  /** Shorter name for the "Explore …" button (defaults to title) */
  buttonLabel?: string;
  buttonColor?: string;
  buttonHoverColor?: string;
}>(), {
  buttonColor: '#1e7d1e',
  buttonHoverColor: '#2ca02c',
});

const isHovered = ref(false);
</script>

<style scoped>
.home-panel {
  height: 24vh;
  min-height: 160px;
}

@media (min-width: 640px) {
  .home-panel {
    height: 32vh;
    min-height: 220px;
  }
}

/* Desktop: 3 x 2 grid fills the screen below the header */
@media (min-width: 1024px) {
  .home-panel {
    height: calc((85vh - 5rem) / 2);
    height: calc((85dvh - 5rem) / 2);
    min-height: 280px;
  }
}
</style>
