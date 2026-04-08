<!-- src/pages/specialty/SpecialtyDetailPage.vue -->
<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { ArrowLeft, House, Stethoscope } from 'lucide-vue-next'
import { specialties } from '@/data/specialty/specialties'
import { useI18n } from '@/composables/useI18n'

const route = useRoute()
const { t, currentLang } = useI18n()

const specialty = computed(() =>
  specialties.find((item) => item.slug === String(route.params.slug)) ?? null
)

const relatedSpecialties = computed(() => {
  const currentSpecialty = specialty.value

  if (!currentSpecialty) return []

  return specialties
    .filter((item) => item.slug !== currentSpecialty.slug)
    .slice(0, 3)
})

const isUserActive = ref(false)
let activityTimer: number | null = null

function triggerActivity() {
  isUserActive.value = true

  if (activityTimer) {
    clearTimeout(activityTimer)
  }

  activityTimer = window.setTimeout(() => {
    isUserActive.value = false
  }, 1500)
}

function getSpecialtyName(item: { slug: string; name: string }): string {
  switch (item.slug) {
    case 'cardiovascular':
      return String(t('cardiovascular'))
    case 'colorectal-general-surgery':
      return String(t('colorectalGeneralSurgery'))
    case 'dermatology':
      return String(t('dermatology'))
    case 'family-medicine':
      return String(t('familyMedicine'))
    case 'hand-surgery':
      return String(t('handSurgery'))
    case 'nephrology':
      return String(t('nephrology'))
    case 'oncology':
      return String(t('oncology'))
    case 'orthopaedic-surgery':
      return String(t('orthopaedicSurgery'))
    case 'respiratory':
      return String(t('respiratory'))
    case 'rheumatology':
      return String(t('rheumatology'))
    case 'urology':
      return String(t('urology'))
    default:
      return item.name
  }
}

function getSpecialtyShort(item: {
  slug: string
  shortDescription: string
}): string {
  switch (item.slug) {
    case 'cardiovascular':
      return String(t('cardiovascularShort'))
    case 'colorectal-general-surgery':
      return String(t('colorectalGeneralSurgeryShort'))
    case 'dermatology':
      return String(t('dermatologyShort'))
    case 'family-medicine':
      return String(t('familyMedicineShort'))
    case 'hand-surgery':
      return String(t('handSurgeryShort'))
    case 'nephrology':
      return String(t('nephrologyShort'))
    case 'oncology':
      return String(t('oncologyShort'))
    case 'orthopaedic-surgery':
      return String(t('orthopaedicSurgeryShort'))
    case 'respiratory':
      return String(t('respiratoryShort'))
    case 'rheumatology':
      return String(t('rheumatologyShort'))
    case 'urology':
      return String(t('urologyShort'))
    default:
      return item.shortDescription
  }
}

function getSpecialtyDescription(item: {
  slug: string
  description: string
}): string {
  switch (item.slug) {
    case 'cardiovascular':
      return String(t('cardiovascularDescription'))
    case 'colorectal-general-surgery':
      return String(t('colorectalGeneralSurgeryDescription'))
    case 'dermatology':
      return String(t('dermatologyDescription'))
    case 'family-medicine':
      return String(t('familyMedicineDescription'))
    case 'hand-surgery':
      return String(t('handSurgeryDescription'))
    case 'nephrology':
      return String(t('nephrologyDescription'))
    case 'oncology':
      return String(t('oncologyDescription'))
    case 'orthopaedic-surgery':
      return String(t('orthopaedicSurgeryDescription'))
    case 'respiratory':
      return String(t('respiratoryDescription'))
    case 'rheumatology':
      return String(t('rheumatologyDescription'))
    case 'urology':
      return String(t('urologyDescription'))
    default:
      return item.description
  }
}

onMounted(() => {
  const events = ['touchstart', 'click', 'mousemove', 'keydown', 'scroll']

  events.forEach((event) => {
    window.addEventListener(event, triggerActivity, { passive: true })
  })

  triggerActivity()
})

onUnmounted(() => {
  const events = ['touchstart', 'click', 'mousemove', 'keydown', 'scroll']

  events.forEach((event) => {
    window.removeEventListener(event, triggerActivity)
  })

  if (activityTimer) {
    clearTimeout(activityTimer)
  }
})
</script>

<template>
  <section
    v-if="specialty"
    class="relative flex h-full flex-col overflow-hidden pb-28"
    :class="currentLang === 'kh' ? 'font-khmer' : ''"
  >
    <div class="shrink-0 space-y-4">
      <section class="flex items-center justify-between">
        <RouterLink
          to="/home"
          class="inline-flex items-center gap-2 rounded-full bg-[#674337] px-5 py-3 text-sm font-semibold text-white shadow transition hover:opacity-95"
        >
          <House class="h-4 w-4" />
          {{ t('backToHome') }}
        </RouterLink>
      </section>
    </div>

    <div class="mt-4 min-h-0 flex-1 space-y-8 overflow-y-auto pb-2">
      <section
        class="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#5a382d] via-[#674337] to-[#5a382d] p-6 text-white shadow-lg ring-1 ring-white/10"
      >
        <div class="absolute inset-0 opacity-10">
          <div class="grid h-full grid-cols-6">
            <div v-for="i in 48" :key="i" class="border border-white/20" />
          </div>
        </div>

        <div class="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/20" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/5" />

        <div class="absolute -right-16 top-10 h-36 w-36 rounded-full bg-white/10 blur-3xl" />
        <div class="absolute -left-10 bottom-10 h-28 w-28 rounded-full bg-[#8b5e4c]/20 blur-3xl" />

        <div class="relative z-10 grid gap-0 lg:grid-cols-2">
          <div class="flex flex-col justify-center p-8 md:p-10">
            <div
              class="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white/90 ring-1 ring-white/20"
            >
              <Stethoscope class="h-4 w-4" />
              {{ t('specialtyBadge') }}
            </div>

            <h1
              class="mt-5 text-3xl font-bold leading-tight md:text-5xl"
              :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
            >
              {{ getSpecialtyName(specialty) }}
            </h1>

            <p
              class="mt-4 max-w-2xl text-sm leading-7 text-white/80 md:text-base"
              :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
            >
              {{ getSpecialtyShort(specialty) }}
            </p>
          </div>

          <div class="relative min-h-[280px] overflow-hidden rounded-[20px] lg:min-h-full">
            <img
              :src="specialty.image"
              :alt="getSpecialtyName(specialty)"
              class="h-full w-full object-cover"
            />
            <div class="absolute inset-0 bg-black/20" />
          </div>
        </div>
      </section>

      <section class="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <article class="rounded-[28px] bg-white p-8 shadow-md ring-1 ring-slate-200">
          <p
            class="text-sm font-semibold uppercase tracking-[0.2em] text-[#674337]"
            :class="currentLang === 'kh' ? 'normal-case tracking-normal' : ''"
          >
            {{ t('specialtyTypeLabel') }}
          </p>

          <h2
            class="mt-2 text-2xl font-bold text-slate-900"
            :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
          >
            {{ getSpecialtyName(specialty) }}
          </h2>

          <div
            class="mt-4 whitespace-pre-line text-justify text-sm leading-7 text-slate-600 md:text-base"
            :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
          >
            {{ getSpecialtyDescription(specialty) }}
          </div>
        </article>

        <aside class="space-y-6">
          <section class="rounded-[28px] bg-white p-6 shadow-md ring-1 ring-slate-200">
            <p
              class="text-sm font-semibold uppercase tracking-[0.2em] text-[#674337]"
              :class="currentLang === 'kh' ? 'normal-case tracking-normal' : ''"
            >
              {{ t('specialties') }}
            </p>

            <div class="mt-4 space-y-4">
              <RouterLink
                v-for="item in relatedSpecialties"
                :key="item.id"
                :to="`/specialties/${item.slug}`"
                class="block rounded-[18px] border border-slate-200 p-4 transition hover:border-[#674337]/30 hover:bg-slate-50"
              >
                <h3
                  class="font-semibold text-slate-900"
                  :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
                >
                  {{ getSpecialtyName(item) }}
                </h3>

                <p
                  class="mt-1 text-sm text-slate-500"
                  :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
                >
                  {{ getSpecialtyShort(item) }}
                </p>
              </RouterLink>
            </div>
          </section>
        </aside>
      </section>
    </div>

    <div class="pointer-events-none fixed bottom-6 left-1/2 z-40 -translate-x-1/2">
      <RouterLink
        to="/specialties"
        class="pointer-events-auto mt-6 inline-flex items-center gap-2 rounded-full bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
        :class="isUserActive ? 'opacity-95' : 'opacity-100'"
      >
        <ArrowLeft class="h-5 w-5" />
        {{ t('backToSpecialties') }}
      </RouterLink>
    </div>
  </section>

  <section
    v-else
    class="rounded-[28px] bg-white px-6 py-16 text-center shadow-md ring-1 ring-slate-200"
    :class="currentLang === 'kh' ? 'font-khmer' : ''"
  >
    <h2 class="text-2xl font-bold text-slate-900">
      {{ t('noSpecialtiesFound') }}
    </h2>

    <p class="mt-3 text-sm text-slate-500">
      {{ t('noSpecialtiesFoundDescription') }}
    </p>

    <RouterLink
      to="/specialties"
      class="pointer-events-auto mt-6 inline-flex items-center gap-2 rounded-full bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
    >
      <House class="h-4 w-4" />
      {{ t('backToSpecialties') }}
    </RouterLink>
  </section>
</template>