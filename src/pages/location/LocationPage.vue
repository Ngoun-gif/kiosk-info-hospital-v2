<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import {
  House,
  MapPin,
  Phone,
  Mail,
  Navigation,
  ArrowRight,
} from 'lucide-vue-next'

import LocationHero from '@/components/modules/location/LocationHero.vue'
import { useI18n } from '@/composables/useI18n'
import { locationInfo } from '@/data/location/location'

const { currentLang } = useI18n()

const scrollContainer = ref<HTMLElement | null>(null)

const isUserActive = ref(false)
let activityTimer: number | null = null

function isKhmer() {
  return currentLang.value === 'kh'
}

function triggerActivity() {
  isUserActive.value = true

  if (activityTimer) {
    clearTimeout(activityTimer)
  }

  activityTimer = window.setTimeout(() => {
    isUserActive.value = false
  }, 3000)
}

function getText(en: string, kh: string) {
  return isKhmer() ? kh : en
}

function openGoogleMaps() {
  const query = encodeURIComponent(locationInfo.address)
  window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank')
}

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

  if (activityTimer) {
    clearTimeout(activityTimer)
  }
})
</script>

<template>
  <section
    class="relative flex h-full flex-col overflow-hidden"
    :class="isKhmer() ? 'font-khmer' : ''"
  >
    <div class="shrink-0 space-y-4">
      <LocationHero />
    </div>

    <div
      ref="scrollContainer"
      class="mt-4 min-h-0 flex-1 overflow-y-auto pb-28"
    >
      <section class="rounded-[28px] bg-white p-6 shadow-md ring-1 ring-slate-200">
        <div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              class="text-sm font-semibold uppercase tracking-[0.2em] text-[#674337]"
              :class="isKhmer() ? 'normal-case tracking-normal' : ''"
            >
              {{ getText('Location', 'ទីតាំង') }}
            </p>

            <h2
              class="mt-2 text-2xl font-bold text-slate-900 md:text-3xl"
              :class="isKhmer() ? 'leading-relaxed' : ''"
            >
              {{ getText('Hospital Location Overview', 'ព័ត៌មានសង្ខេបអំពីទីតាំងមន្ទីរពេទ្យ') }}
            </h2>

            <p
              class="mt-2 max-w-3xl text-sm leading-6 text-slate-500"
              :class="isKhmer() ? 'leading-relaxed' : ''"
            >
              {{
                getText(
                  'View the hospital address, contact details, working hours, and map location for easier access and visit planning.',
                  'មើលអាសយដ្ឋានមន្ទីរពេទ្យ ព័ត៌មានទំនាក់ទំនង ម៉ោងធ្វើការ និងផែនទីទីតាំង ដើម្បីងាយស្រួលក្នុងការមកទស្សនា និងរៀបចំការធ្វើដំណើរ។',
                )
              }}
            </p>
          </div>

          <div
            class="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-700"
          >
            <MapPin class="h-4 w-4" />
            {{ getText('1 Main Hospital Location', 'ទីតាំងមន្ទីរពេទ្យសំខាន់ ១') }}
          </div>
        </div>

        <div class="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
          <div class="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
            <div class="relative overflow-hidden bg-gradient-to-br from-[#8b5e4c] via-[#674337] to-[#2b1a14] p-6 text-white">
              <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.10),transparent_30%)]" />

              <div class="absolute inset-0 opacity-10">
                <div class="grid h-full grid-cols-6">
                  <div
                    v-for="i in 48"
                    :key="`location-grid-${i}`"
                    class="border border-white/20"
                  />
                </div>
              </div>

              <div class="relative flex items-start justify-between gap-4">
                <div class="max-w-xl">
                  <div
                    class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/95"
                  >
                    <Navigation class="h-4 w-4" />
                    {{ getText(locationInfo.title, locationInfo.titleKh) }}
                  </div>

                  <h3
                    class="mt-5 text-2xl font-bold md:text-3xl"
                    :class="isKhmer() ? 'leading-relaxed' : ''"
                  >
                    {{ getText('Find Our Hospital Easily', 'ស្វែងរកមន្ទីរពេទ្យរបស់យើងបានយ៉ាងងាយស្រួល') }}
                  </h3>

                  <p
                    class="mt-3 max-w-2xl text-sm leading-6 text-white/85 md:text-base"
                    :class="isKhmer() ? 'leading-relaxed' : ''"
                  >
                    {{ getText(locationInfo.description, locationInfo.descriptionKh) }}
                  </p>
                </div>

                <div
                  class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10"
                >
                  <MapPin class="h-7 w-7 text-white" />
                </div>
              </div>
            </div>

            <div class="p-6">
              <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div class="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                  <p class="text-sm text-slate-500">
                    {{ getText('Hospital Address', 'អាសយដ្ឋានមន្ទីរពេទ្យ') }}
                  </p>
                  <p
                    class="mt-2 text-lg font-semibold text-slate-900"
                    :class="isKhmer() ? 'leading-relaxed' : ''"
                  >
                    {{ getText(locationInfo.address, locationInfo.addressKh) }}
                  </p>
                </div>

                <div class="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                  <p class="text-sm text-slate-500">
                    {{ getText('Working Hours', 'ម៉ោងធ្វើការ') }}
                  </p>
                  <p
                    class="mt-2 text-lg font-semibold text-slate-900"
                    :class="isKhmer() ? 'leading-relaxed' : ''"
                  >
                    {{ getText(locationInfo.workingHours, locationInfo.workingHoursKh) }}
                  </p>
                </div>
              </div>

              <div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div class="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                  <div class="flex items-start gap-3">
                    <div class="mt-0.5 rounded-xl bg-green-100 p-2 text-green-700">
                      <Phone class="h-5 w-5" />
                    </div>

                    <div>
                      <p class="text-sm text-slate-500">
                        {{ getText('Phone', 'ទូរស័ព្ទ') }}
                      </p>
                      <p class="mt-2 text-lg font-semibold text-slate-900">
                        {{ locationInfo.phone }}
                      </p>
                    </div>
                  </div>
                </div>

                <div class="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                  <div class="flex items-start gap-3">
                    <div class="mt-0.5 rounded-xl bg-green-100 p-2 text-green-700">
                      <Mail class="h-5 w-5" />
                    </div>

                    <div>
                      <p class="text-sm text-slate-500">
                        {{ getText('Email', 'អ៊ីមែល') }}
                      </p>
                      <p class="mt-2 break-all text-lg font-semibold text-slate-900">
                        {{ locationInfo.email }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                class="mt-5 flex w-full items-center justify-between rounded-[20px] bg-green-700 px-5 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-green-800"
                @click="openGoogleMaps"
              >
                <span class="flex items-center gap-2">
                  <Navigation class="h-5 w-5" />
                  {{ getText('Open Location in Google Maps', 'បើកទីតាំងក្នុង Google Maps') }}
                </span>

                <ArrowRight class="h-5 w-5" />
              </button>
            </div>
          </div>

          <div class="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
            <div class="border-b border-slate-200 px-6 py-5">
              <h3
                class="text-xl font-bold text-slate-900"
                :class="isKhmer() ? 'leading-relaxed' : ''"
              >
                {{ getText('Map View', 'ផែនទីទីតាំង') }}
              </h3>

              <p
                class="mt-2 text-sm text-slate-500"
                :class="isKhmer() ? 'leading-relaxed' : ''"
              >
                {{
                  getText(
                    'Use the map below to view the hospital location and plan your route.',
                    'ប្រើផែនទីខាងក្រោមដើម្បីមើលទីតាំងមន្ទីរពេទ្យ និងរៀបចំផ្លូវធ្វើដំណើរ។',
                  )
                }}
              </p>
            </div>

            <div class="p-4">
              <div class="overflow-hidden rounded-[22px] ring-1 ring-slate-200">
                <iframe
                  :src="locationInfo.mapEmbedUrl"
                  class="h-[520px] w-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <div class="pointer-events-none absolute bottom-6 left-1/2 z-30 -translate-x-1/2">
      <RouterLink
        to="/home"
        class="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-green-700 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-green-800"
        :class="isUserActive ? 'opacity-100 scale-100' : 'opacity-80 scale-95'"
      >
        <House class="h-5 w-5" />
        {{ getText('Back to Home', 'ត្រឡប់ទៅដើម') }}
      </RouterLink>
    </div>
  </section>
</template>