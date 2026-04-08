<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import {
  House,
  Phone,
  Mail,
  MapPin,
  Clock3,
  Headphones,
  ArrowRight,
} from 'lucide-vue-next'

import ContactHero from '@/components/modules/contact/ContactHero.vue'
import { useI18n } from '@/composables/useI18n'
import { contactInfo } from '@/data/contact/contact'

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
      <ContactHero />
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
              {{ getText('Contact', 'ទំនាក់ទំនង') }}
            </p>

            <h2
              class="mt-2 text-2xl font-bold text-slate-900 md:text-3xl"
              :class="isKhmer() ? 'leading-relaxed' : ''"
            >
              {{ getText('Contact Information Overview', 'ព័ត៌មានសង្ខេបអំពីទំនាក់ទំនង') }}
            </h2>

            <p
              class="mt-2 max-w-3xl text-sm leading-6 text-slate-500"
              :class="isKhmer() ? 'leading-relaxed' : ''"
            >
              {{ getText(contactInfo.description, contactInfo.descriptionKh) }}
            </p>
          </div>

          <div
            class="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-700"
          >
            <Headphones class="h-4 w-4" />
            {{ getText('Hospital Support', 'ជំនួយពីមន្ទីរពេទ្យ') }}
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
                    :key="`contact-grid-${i}`"
                    class="border border-white/20"
                  />
                </div>
              </div>

              <div class="relative flex items-start justify-between gap-4">
                <div class="max-w-xl">
                  <div
                    class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/95"
                  >
                    <Headphones class="h-4 w-4" />
                    {{ getText(contactInfo.title, contactInfo.titleKh) }}
                  </div>

                  <h3
                    class="mt-5 text-2xl font-bold md:text-3xl"
                    :class="isKhmer() ? 'leading-relaxed' : ''"
                  >
                    {{ getText('Get in Touch With Our Team', 'ទាក់ទងមកកាន់ក្រុមការងាររបស់យើង') }}
                  </h3>

                  <p
                    class="mt-3 max-w-2xl text-sm leading-6 text-white/85 md:text-base"
                    :class="isKhmer() ? 'leading-relaxed' : ''"
                  >
                    {{ getText(contactInfo.description, contactInfo.descriptionKh) }}
                  </p>
                </div>

                <div
                  class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10"
                >
                  <Phone class="h-7 w-7 text-white" />
                </div>
              </div>
            </div>

            <div class="p-6">
              <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div class="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                  <p class="text-sm text-slate-500">
                    {{ getText('Hotline', 'ខ្សែទូរស័ព្ទ') }}
                  </p>
                  <p
                    class="mt-2 text-2xl font-bold text-green-700"
                    :class="isKhmer() ? 'leading-relaxed' : ''"
                  >
                    {{ getText(contactInfo.hotline, contactInfo.hotlineKh) }}
                  </p>
                </div>

                <div class="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                  <p class="text-sm text-slate-500">
                    {{ getText('Phone Number', 'លេខទូរស័ព្ទ') }}
                  </p>
                  <p class="mt-2 text-lg font-semibold text-slate-900">
                    {{ contactInfo.phone }}
                  </p>
                </div>
              </div>

              <div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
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
                        {{ contactInfo.email }}
                      </p>
                    </div>
                  </div>
                </div>

                <div class="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                  <div class="flex items-start gap-3">
                    <div class="mt-0.5 rounded-xl bg-green-100 p-2 text-green-700">
                      <Clock3 class="h-5 w-5" />
                    </div>

                    <div>
                      <p class="text-sm text-slate-500">
                        {{ getText('Working Hours', 'ម៉ោងធ្វើការ') }}
                      </p>
                      <p
                        class="mt-2 text-lg font-semibold text-slate-900"
                        :class="isKhmer() ? 'leading-relaxed' : ''"
                      >
                        {{ getText(contactInfo.workingHours, contactInfo.workingHoursKh) }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="mt-4 rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                <div class="flex items-start gap-3">
                  <div class="mt-0.5 rounded-xl bg-green-100 p-2 text-green-700">
                    <MapPin class="h-5 w-5" />
                  </div>

                  <div>
                    <p class="text-sm text-slate-500">
                      {{ getText('Address', 'អាសយដ្ឋាន') }}
                    </p>
                    <p
                      class="mt-2 text-lg font-semibold text-slate-900"
                      :class="isKhmer() ? 'leading-relaxed' : ''"
                    >
                      {{ getText(contactInfo.address, contactInfo.addressKh) }}
                    </p>
                  </div>
                </div>
              </div>

              <div class="mt-5 flex items-center justify-between">
                <span
                  class="text-sm font-semibold text-green-700"
                  :class="isKhmer() ? 'leading-relaxed' : ''"
                >
                  {{ getText('Hospital Contact & Support', 'ទំនាក់ទំនង និងការគាំទ្រពីមន្ទីរពេទ្យ') }}
                </span>

                <div
                  class="flex h-10 w-10 items-center justify-center rounded-full bg-green-900/10 text-green-700"
                >
                  <ArrowRight class="h-5 w-5" />
                </div>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-6">
            <div class="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
              <div class="flex items-start gap-4">
                <div class="rounded-2xl bg-green-100 p-3 text-green-700">
                  <Phone class="h-6 w-6" />
                </div>
                <div>
                  <p class="text-sm text-slate-500">
                    {{ getText('Call Us', 'ហៅមកយើង') }}
                  </p>
                  <h3 class="mt-2 text-2xl font-bold text-slate-900">
                    {{ contactInfo.phone }}
                  </h3>
                </div>
              </div>
            </div>

            <div class="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
              <div class="flex items-start gap-4">
                <div class="rounded-2xl bg-green-100 p-3 text-green-700">
                  <Mail class="h-6 w-6" />
                </div>
                <div>
                  <p class="text-sm text-slate-500">
                    {{ getText('Email Support', 'អ៊ីមែលគាំទ្រ') }}
                  </p>
                  <h3 class="mt-2 break-all text-xl font-bold text-slate-900">
                    {{ contactInfo.email }}
                  </h3>
                </div>
              </div>
            </div>

            <div class="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
              <div class="flex items-start gap-4">
                <div class="rounded-2xl bg-green-100 p-3 text-green-700">
                  <Clock3 class="h-6 w-6" />
                </div>
                <div>
                  <p class="text-sm text-slate-500">
                    {{ getText('Open Hours', 'ម៉ោងបើក') }}
                  </p>
                  <h3
                    class="mt-2 text-xl font-bold text-slate-900"
                    :class="isKhmer() ? 'leading-relaxed' : ''"
                  >
                    {{ getText(contactInfo.workingHours, contactInfo.workingHoursKh) }}
                  </h3>
                </div>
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