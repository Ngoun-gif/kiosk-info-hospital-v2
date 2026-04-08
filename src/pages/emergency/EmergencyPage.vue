<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import {
  House,
  ArrowRight,
  ShieldPlus,
  Plane,
  Clock3,
} from 'lucide-vue-next'

import EmergencyHero from '@/components/modules/emergency/EmergencyHero.vue'
import { useI18n } from '@/composables/useI18n'
import { emergencyOverview } from '@/data/emergency/emergencies'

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

function getOverviewRoute(slug: 'local' | 'international') {
  return slug === 'local' ? '/emergency/local' : '/emergency/international'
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

function getPrimaryTextClass() {
  return 'text-green-700'
}

function getLinkTextClass() {
  return 'text-green-700 group-hover:text-green-800'
}

function getArrowBoxClass() {
  return 'bg-green-900/10 text-green-700 group-hover:bg-green-700 group-hover:text-white'
}

const localEmergencyItem = computed(
  () => emergencyOverview.find((item) => item.slug === 'local') ?? null,
)

const internationalEmergencyItem = computed(
  () => emergencyOverview.find((item) => item.slug === 'international') ?? null,
)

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
      <EmergencyHero />
    </div>

    <div
      ref="scrollContainer"
      class="mt-4 min-h-0 flex-1 overflow-y-auto pb-28"
    >
      <section class="rounded-[28px] bg-white p-6 shadow-md ring-1 ring-slate-200">
        <div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              class="text-sm font-semibold uppercase tracking-[0.2em] text-green-700"
              :class="isKhmer() ? 'normal-case tracking-normal' : ''"
            >
              {{ getText('Emergency', 'សង្គ្រោះបន្ទាន់') }}
            </p>

            <h2
              class="mt-2 text-2xl font-bold text-slate-900 md:text-3xl"
              :class="isKhmer() ? 'leading-relaxed' : ''"
            >
              {{
                getText(
                  'Emergency Information Overview',
                  'ព័ត៌មានសង្ខេបអំពីសង្គ្រោះបន្ទាន់',
                )
              }}
            </h2>

            <p
              class="mt-2 max-w-3xl text-sm leading-6 text-slate-500"
              :class="isKhmer() ? 'leading-relaxed' : ''"
            >
              {{
                getText(
                  'Choose the type of emergency information you need: local urgent care or international referral and transfer support.',
                  'សូមជ្រើសរើសព័ត៌មានសង្គ្រោះបន្ទាន់ដែលអ្នកត្រូវការ៖ សង្គ្រោះបន្ទាន់ក្នុងស្រុក ឬសេវាបញ្ជូន និងផ្ទេរអ្នកជំងឺទៅក្រៅប្រទេស។',
                )
              }}
            </p>
          </div>

          <div
            class="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-700"
          >
            <Clock3 class="h-4 w-4" />
            {{ getText('2 Emergency Options', 'ជម្រើសសង្គ្រោះបន្ទាន់ ២ ប្រភេទ') }}
          </div>
        </div>

        <div class="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
          <RouterLink
            v-if="localEmergencyItem"
            :to="getOverviewRoute(localEmergencyItem.slug)"
            class="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl"
            @click="triggerActivity"
          >
            <div class="relative overflow-hidden bg-gradient-to-br from-[#8b5e4c] via-[#674337] to-[#2b1a14] p-6 text-white">
              <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.10),transparent_30%)]" />

              <div class="absolute inset-0 opacity-10">
                <div class="grid h-full grid-cols-6">
                  <div
                    v-for="i in 48"
                    :key="i"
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
                    {{ getText(localEmergencyItem.badge, localEmergencyItem.badgeKh) }}
                  </div>

                  <h3
                    class="mt-5 text-2xl font-bold md:text-3xl"
                    :class="isKhmer() ? 'leading-relaxed' : ''"
                  >
                    {{ getText(localEmergencyItem.title, localEmergencyItem.titleKh) }}
                  </h3>

                  <p
                    class="mt-3 max-w-2xl text-sm leading-6 text-white/85 md:text-base"
                    :class="isKhmer() ? 'leading-relaxed' : ''"
                  >
                    {{ getText(localEmergencyItem.description, localEmergencyItem.descriptionKh) }}
                  </p>
                </div>

                <div
                  class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10"
                >
                  <component
                    :is="getOverviewIcon(localEmergencyItem.icon)"
                    class="h-7 w-7 text-white"
                  />
                </div>
              </div>
            </div>

            <div class="p-6">
              <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div class="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                  <p class="text-sm text-slate-500">
                    {{ getText('Primary Contact', 'លេខទំនាក់ទំនងសំខាន់') }}
                  </p>
                  <p
                    class="mt-2 text-2xl font-bold"
                    :class="getPrimaryTextClass()"
                  >
                    {{ localEmergencyItem.primaryInfo }}
                  </p>
                </div>

                <div class="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                  <p class="text-sm text-slate-500">
                    {{ getText('Quick Info', 'ព័ត៌មានរហ័ស') }}
                  </p>
                  <p
                    class="mt-2 text-lg font-semibold text-slate-900"
                    :class="isKhmer() ? 'leading-relaxed' : ''"
                  >
                    {{ localEmergencyItem.secondaryInfo }}
                  </p>
                </div>
              </div>

              <div class="mt-5 flex items-center justify-between">
                <span
                  class="text-sm font-semibold transition"
                  :class="[getLinkTextClass(), isKhmer() ? 'leading-relaxed' : '']"
                >
                  {{ getText('View Local Emergency Details', 'មើលព័ត៌មានលម្អិតសង្គ្រោះបន្ទាន់ក្នុងស្រុក') }}
                </span>

                <div
                  class="flex h-10 w-10 items-center justify-center rounded-full transition"
                  :class="getArrowBoxClass()"
                >
                  <ArrowRight class="h-5 w-5" />
                </div>
              </div>
            </div>
          </RouterLink>

          <RouterLink
            v-if="internationalEmergencyItem"
            :to="getOverviewRoute(internationalEmergencyItem.slug)"
            class="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl"
            @click="triggerActivity"
          >
            <div class="relative overflow-hidden bg-gradient-to-br from-[#8b5e4c] via-[#674337] to-[#2b1a14] p-6 text-white">
              <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.10),transparent_30%)]" />

              <div class="absolute inset-0 opacity-10">
                <div class="grid h-full grid-cols-6">
                  <div
                    v-for="i in 48"
                    :key="i"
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
                    {{
                      getText(
                        internationalEmergencyItem.badge,
                        internationalEmergencyItem.badgeKh,
                      )
                    }}
                  </div>

                  <h3
                    class="mt-5 text-2xl font-bold md:text-3xl"
                    :class="isKhmer() ? 'leading-relaxed' : ''"
                  >
                    {{
                      getText(
                        internationalEmergencyItem.title,
                        internationalEmergencyItem.titleKh,
                      )
                    }}
                  </h3>

                  <p
                    class="mt-3 max-w-2xl text-sm leading-6 text-white/85 md:text-base"
                    :class="isKhmer() ? 'leading-relaxed' : ''"
                  >
                    {{
                      getText(
                        internationalEmergencyItem.description,
                        internationalEmergencyItem.descriptionKh,
                      )
                    }}
                  </p>
                </div>

                <div
                  class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10"
                >
                  <component
                    :is="getOverviewIcon(internationalEmergencyItem.icon)"
                    class="h-7 w-7 text-white"
                  />
                </div>
              </div>
            </div>

            <div class="p-6">
              <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div class="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                  <p class="text-sm text-slate-500">
                    {{ getText('Support Contact', 'លេខទំនាក់ទំនងគាំទ្រ') }}
                  </p>
                  <p
                    class="mt-2 text-2xl font-bold"
                    :class="getPrimaryTextClass()"
                  >
                    {{ internationalEmergencyItem.primaryInfo }}
                  </p>
                </div>

                <div class="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                  <p class="text-sm text-slate-500">
                    {{ getText('Quick Info', 'ព័ត៌មានរហ័ស') }}
                  </p>
                  <p
                    class="mt-2 text-lg font-semibold text-slate-900"
                    :class="isKhmer() ? 'leading-relaxed' : ''"
                  >
                    {{ internationalEmergencyItem.secondaryInfo }}
                  </p>
                </div>
              </div>

              <div class="mt-5 flex items-center justify-between">
                <span
                  class="text-sm font-semibold transition"
                  :class="[getLinkTextClass(), isKhmer() ? 'leading-relaxed' : '']"
                >
                  {{
                    getText(
                      'View International Referral Details',
                      'មើលព័ត៌មានលម្អិតអំពីការបញ្ជូន និងផ្ទេរទៅក្រៅប្រទេស',
                    )
                  }}
                </span>

                <div
                  class="flex h-10 w-10 items-center justify-center rounded-full transition"
                  :class="getArrowBoxClass()"
                >
                  <ArrowRight class="h-5 w-5" />
                </div>
              </div>
            </div>
          </RouterLink>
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