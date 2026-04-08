<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import {
  House,
  Clock3,
  ShieldPlus,
  Plane,
} from 'lucide-vue-next'

import EmergencyHero from '@/components/modules/emergency/EmergencyHero.vue'
import LocalEmergencyDetail from '@/components/modules/emergency/LocalEmergencyDetail.vue'
import InternationalEmergencyDetail from '@/components/modules/emergency/InternationalEmergencyDetail.vue'
import { useI18n } from '@/composables/useI18n'
import { emergencyOverview } from '@/data/emergency/emergencies'

const route = useRoute()
const { currentLang } = useI18n()

const scrollContainer = ref<HTMLElement | null>(null)

const isUserActive = ref(false)
let activityTimer: number | null = null

const slug = computed(() => String(route.params.slug || 'local'))

function isKhmer() {
  return currentLang.value === 'kh'
}

function triggerActivity() {
  isUserActive.value = true

  if (activityTimer) clearTimeout(activityTimer)

  activityTimer = window.setTimeout(() => {
    isUserActive.value = false
  }, 3000)
}

function getText(en: string, kh: string) {
  return isKhmer() ? kh : en
}



function getOverviewIcon(icon: string) {
  switch (icon) {
    case 'plane':
      return Plane
    case 'shield-plus':
      return ShieldPlus
    default:
      return ShieldPlus
  }
}

const currentEmergencyItem = computed(() => {
  return emergencyOverview.find((item) => item.slug === slug.value) ?? null
})

const detailComponent = computed(() => {
  if (slug.value === 'international') return InternationalEmergencyDetail
  return LocalEmergencyDetail
})

onMounted(() => {
  const events = ['touchstart', 'click', 'mousemove', 'keydown']

  events.forEach((event) => {
    window.addEventListener(event, triggerActivity, { passive: true })
  })

  scrollContainer.value?.addEventListener('scroll', triggerActivity, { passive: true })

  triggerActivity()
})

onUnmounted(() => {
  const events = ['touchstart', 'click', 'mousemove', 'keydown']

  events.forEach((event) => {
    window.removeEventListener(event, triggerActivity)
  })

  scrollContainer.value?.removeEventListener('scroll', triggerActivity)

  if (activityTimer) clearTimeout(activityTimer)
})
</script>

<template>
  <section
    class="relative flex h-full flex-col overflow-hidden"
    :class="isKhmer() ? 'font-khmer' : ''"
  >
    <div class="shrink-0 space-y-4">
      <section class="flex items-center justify-between">
        <RouterLink
          to="/home"
          class="inline-flex items-center gap-2 rounded-full bg-[#674337] px-5 py-3 text-sm font-semibold text-white shadow transition duration-300 hover:opacity-95"
          :class="isUserActive ? 'opacity-100' : 'opacity-80'"
          @click="triggerActivity"
        >
          <House class="h-4 w-4" />
          {{ isKhmer() ? 'ត្រឡប់ទៅដើម' : 'Back to Home' }}
        </RouterLink>
      </section>

      <EmergencyHero />
    </div>

    <div
      ref="scrollContainer"
      class="mt-4 min-h-0 flex-1 overflow-y-auto pb-28"
    >
      <div class="space-y-6">
        <div
          v-if="currentEmergencyItem"
          class="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm"
        >
          <div class="relative overflow-hidden bg-gradient-to-br from-[#8b5e4c] via-[#674337] to-[#2b1a14] p-6 text-white">
            <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.10),transparent_30%)]" />

            <div class="absolute inset-0 opacity-10">
              <div class="grid h-full grid-cols-6">
                <div
                  v-for="i in 48"
                  :key="`emergency-detail-grid-${i}`"
                  class="border border-white/20"
                />
              </div>
            </div>

            <div class="relative flex items-start justify-between gap-4">
              <div class="max-w-xl">
                <div
                  class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/95"
                >
                  <Clock3 class="h-4 w-4" />
                  {{ getText(currentEmergencyItem.badge, currentEmergencyItem.badgeKh) }}
                </div>

                <h3
                  class="mt-5 text-2xl font-bold md:text-3xl"
                  :class="isKhmer() ? 'leading-relaxed' : ''"
                >
                  {{ getText(currentEmergencyItem.title, currentEmergencyItem.titleKh) }}
                </h3>

                <p
                  class="mt-3 max-w-2xl text-sm leading-6 text-white/85 md:text-base"
                  :class="isKhmer() ? 'leading-relaxed' : ''"
                >
                  {{ getText(currentEmergencyItem.description, currentEmergencyItem.descriptionKh) }}
                </p>
              </div>

              <div
                class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10"
              >
                <component
                  :is="getOverviewIcon(currentEmergencyItem.icon)"
                  class="h-7 w-7 text-white"
                />
              </div>
            </div>
          </div>

         
        </div>

        <component :is="detailComponent" />
      </div>
    </div>

    <div class="pointer-events-none absolute bottom-6 left-1/2 z-30 -translate-x-1/2">
      <RouterLink
        to="/emergency"
        class="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-green-700 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-green-800"
        :class="isUserActive ? 'opacity-100 scale-100' : 'opacity-80 scale-95'"
        @click="triggerActivity"
      >
        <House class="h-5 w-5" />
        {{ isKhmer() ? 'ត្រឡប់ក្រោយ' : 'Back to Emergency Services' }}
      </RouterLink>
    </div>
  </section>
</template>