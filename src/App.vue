<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import AppHeader from './components/layout/AppHeader.vue'
import { useLanguageStore } from '@/stores/useLanguageStore'
import { useIdle } from '@/composables/useIdle'

const langStore = useLanguageStore()
const route = useRoute()

const isSplashPage = computed(() => route.name === 'splash')

useIdle(30000)
</script>

<template>
  <div
    class="h-screen w-screen overflow-hidden bg-slate-100"
    :class="langStore.current === 'kh' ? 'font-khmer' : ''"
  >
    <div class="mx-auto flex h-full w-full max-w-[1080px] flex-col bg-slate-50">
      <!-- HEADER -->
      <div
        class="shrink-0 overflow-hidden transition-all duration-500 ease-out"
        :class="isSplashPage ? 'h-0 opacity-0' : 'h-[200px] opacity-100'"
      >
        <AppHeader />
      </div>

      <!-- CONTENT AREA -->
      <main class="relative min-h-0 flex-1 overflow-hidden bg-slate-50">
        <RouterView v-slot="{ Component, route: currentRoute }">
          <Transition name="page-crossfade">
            <component :is="Component" :key="currentRoute.fullPath" class="route-layer" />
          </Transition>
        </RouterView>
      </main>
    </div>
  </div>
</template>

<style scoped>
.route-layer {
  position: absolute;
  inset: 0;
}

.page-crossfade-enter-active,
.page-crossfade-leave-active {
  transition:
    opacity 320ms ease,
    transform 320ms ease;
}

.page-crossfade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.page-crossfade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.page-crossfade-enter-to,
.page-crossfade-leave-from {
  opacity: 1;
  transform: translateY(0);
}
</style>