<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import {
  ArrowLeft,
  House,
  Stethoscope,
  BriefcaseMedical,
  Languages,
  MapPin,
  Clock3,
  BadgeCheck,
  Phone,
} from 'lucide-vue-next'

import { doctors } from '@/data/doctor/doctors'
import { doctorLocales } from '@/locales/doctor'
import { specialties } from '@/data/specialty/specialties'
import { useI18n } from '@/composables/useI18n'

const route = useRoute()
const { t, currentLang } = useI18n()

type LangKey = 'en' | 'kh'

type DoctorLocaleItem = {
  name: string
  position: string
  qualification: string
  shortBio: string
  description: string
  room: string
  workingHours: string
  skills: readonly string[]
}

const doctor = computed(() =>
  doctors.find((item) => item.slug === String(route.params.slug)),
)

const localeDoctor = computed<DoctorLocaleItem | null>(() => {
  if (!doctor.value) return null

  const lang = (currentLang.value === 'kh' ? 'kh' : 'en') as LangKey
  return doctorLocales[lang][doctor.value.slug as keyof typeof doctorLocales[typeof lang]] ?? null
})

const specialty = computed(() => {
  if (!doctor.value) return null
  return specialties.find((item) => item.slug === doctor.value?.specialtySlug) ?? null
})

const weeklySchedule = computed(() => doctor.value?.weeklySchedule ?? [])

const scheduleDays = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const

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

function getSpecialtyName(item: { slug: string; name: string }) {
  if (currentLang.value !== 'kh') return item.name

  switch (item.slug) {
    case 'cardiovascular':
      return t('cardiovascular')
    case 'colorectal-general-surgery':
      return t('colorectalGeneralSurgery')
    case 'dermatology':
      return t('dermatology')
    case 'family-medicine':
      return t('familyMedicine')
    case 'hand-surgery':
      return t('handSurgery')
    case 'nephrology':
      return t('nephrology')
    case 'oncology':
      return t('oncology')
    case 'orthopaedic-surgery':
      return t('orthopaedicSurgery')
    case 'respiratory':
      return t('respiratory')
    case 'rheumatology':
      return t('rheumatology')
    case 'urology':
      return t('urology')
    default:
      return item.name
  }
}

function getLanguageLabel(language: string) {
  if (currentLang.value !== 'kh') return language

  switch (language) {
    case 'Khmer':
      return 'ខ្មែរ'
    case 'English':
      return 'អង់គ្លេស'
    case 'Chinese':
      return 'ចិន'
    case 'Japanese':
      return 'ជប៉ុន'
    case 'Korean':
      return 'កូរ៉េ'
    case 'Vietnamese':
      return 'វៀតណាម'
    case 'Thai':
      return 'ថៃ'
    case 'Hindi':
      return 'ហិណ្ឌី'
    default:
      return language
  }
}

function getDayLabel(day: string) {
  if (currentLang.value === 'kh') {
    switch (day) {
      case 'mon':
        return 'ច័ន្ទ'
      case 'tue':
        return 'អង្គារ'
      case 'wed':
        return 'ពុធ'
      case 'thu':
        return 'ព្រហស្បតិ៍'
      case 'fri':
        return 'សុក្រ'
      case 'sat':
        return 'សៅរ៍'
      case 'sun':
        return 'អាទិត្យ'
      default:
        return day
    }
  }

  switch (day) {
    case 'mon':
      return 'Mon'
    case 'tue':
      return 'Tue'
    case 'wed':
      return 'Wed'
    case 'thu':
      return 'Thu'
    case 'fri':
      return 'Fri'
    case 'sat':
      return 'Sat'
    case 'sun':
      return 'Sun'
    default:
      return day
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
    v-if="doctor && localeDoctor"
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

    <div class="mt-4 min-h-0 flex-1 overflow-y-auto pb-2">
      <div class="space-y-8">
        <section
          class="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#5a382d] via-[#674337] to-[#5a382d] p-6 text-white shadow-lg ring-1 ring-white/10"
        >


          <div class="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/20" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/5" />

          <div class="absolute -right-16 top-10 h-36 w-36 rounded-full bg-white/10 blur-3xl" />
          <div class="absolute -left-10 bottom-10 h-28 w-28 rounded-full bg-[#8b5e4c]/20 blur-3xl" />

          <div class="relative z-10 grid gap-0 lg:grid-cols-2">
            <div class="flex flex-col justify-center p-8 md:p-10">


              <h1
                class="mt-5 text-3xl font-bold leading-tight md:text-5xl"
                :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
              >
                {{ localeDoctor.name }}
              </h1>

              <div
                class="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white/90 ring-1 ring-white/20"
              >
                <Stethoscope class="h-4 w-4" />
                {{ specialty ? getSpecialtyName(specialty) : t('doctors') }}
              </div>

              <p
                class="mt-4 max-w-2xl text-sm leading-7 text-white/80 md:text-base"
                :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
              >
                {{ localeDoctor.shortBio }}
              </p>
            </div>

            <div class="relative min-h-[280px] overflow-hidden rounded-[20px] lg:min-h-full">
              <img :src="doctor.image" :alt="localeDoctor.name" class="h-full w-full object-cover" />
              <div class="absolute inset-0 bg-black/20" />
            </div>
          </div>
        </section>

        <section class="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div class="space-y-8">
            <article class="rounded-[28px] bg-white p-8 shadow-md ring-1 ring-slate-200">
              <p
                class="text-sm font-semibold uppercase tracking-[0.2em] text-[#674337]"
                :class="currentLang === 'kh' ? 'normal-case tracking-normal' : ''"
              >
                {{ currentLang === 'kh' ? 'ប្រវត្តិរូបវេជ្ជបណ្ឌិត' : 'Doctor Profile' }}
              </p>

              <h2
                class="mt-2 text-2xl font-bold text-slate-900"
                :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
              >
                {{ localeDoctor.qualification }}
              </h2>

              <p
                class="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600 md:text-base"
                :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
                style="text-align: justify"
              >
                {{ localeDoctor.description }}
              </p>
            </article>

            <article class="rounded-[28px] bg-white p-8 shadow-md ring-1 ring-slate-200">
              <div class="flex items-center gap-3">
                <div
                  class="flex h-11 w-11 items-center justify-center rounded-full bg-[#674337]/10 text-[#674337]"
                >
                  <BadgeCheck class="h-5 w-5" />
                </div>

                <div>
                  <p
                    class="text-sm font-semibold uppercase tracking-[0.2em] text-[#674337]"
                    :class="currentLang === 'kh' ? 'normal-case tracking-normal' : ''"
                  >
                    {{ currentLang === 'kh' ? 'ជំនាញ' : 'Skills & Expertise' }}
                  </p>
                </div>
              </div>

              <div class="mt-6 flex flex-wrap gap-3">
                <span
                  v-for="skill in localeDoctor.skills"
                  :key="skill"
                  class="inline-flex rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-200"
                  :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
                >
                  {{ skill }}
                </span>
              </div>
            </article>
          </div>

          <aside class="space-y-6">
            <section class="rounded-[28px] bg-white p-6 shadow-md ring-1 ring-slate-200">
              <p
                class="text-sm font-semibold uppercase tracking-[0.2em] text-[#674337]"
                :class="currentLang === 'kh' ? 'normal-case tracking-normal' : ''"
              >
                {{ currentLang === 'kh' ? 'ព័ត៌មានវេជ្ជបណ្ឌិត' : 'Doctor Information' }}
              </p>

              <div class="mt-5 space-y-4">
                <div class="rounded-[18px] border border-slate-200 p-4">
                  <div class="flex items-start gap-3">
                    <div
                      class="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#674337]/10 text-[#674337]"
                    >
                      <Stethoscope class="h-4 w-4" />
                    </div>

                    <div>
                      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                        {{ currentLang === 'kh' ? 'ឯកទេស' : 'Specialty' }}
                      </p>
                      <p
                        class="mt-1 text-sm font-semibold text-slate-900"
                        :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
                      >
                        {{ specialty ? getSpecialtyName(specialty) : '-' }}
                      </p>
                    </div>
                  </div>
                </div>

                <div class="rounded-[18px] border border-slate-200 p-4">
                  <div class="flex items-start gap-3">
                    <div
                      class="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#674337]/10 text-[#674337]"
                    >
                      <BriefcaseMedical class="h-4 w-4" />
                    </div>

                    <div>
                      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                        {{ currentLang === 'kh' ? 'បទពិសោធន៍' : 'Experience' }}
                      </p>
                      <p
                        class="mt-1 text-sm font-semibold text-slate-900"
                        :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
                      >
                        {{
                          currentLang === 'kh'
                            ? `${doctor.experience} ឆ្នាំ`
                            : `${doctor.experience} Years`
                        }}
                      </p>
                    </div>
                  </div>
                </div>

                <div class="rounded-[18px] border border-slate-200 p-4">
                  <div class="flex items-start gap-3">
                    <div
                      class="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#674337]/10 text-[#674337]"
                    >
                      <Languages class="h-4 w-4" />
                    </div>

                    <div>
                      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                        {{ currentLang === 'kh' ? 'ភាសា' : 'Languages' }}
                      </p>

                      <div class="mt-2 flex flex-wrap gap-2">
                        <span
                          v-for="language in doctor.languages"
                          :key="language"
                          class="inline-flex rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 ring-1 ring-slate-200"
                        >
                          {{ getLanguageLabel(language) }}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="rounded-[18px] border border-slate-200 p-4">
                  <div class="flex items-start gap-3">
                    <div
                      class="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#674337]/10 text-[#674337]"
                    >
                      <MapPin class="h-4 w-4" />
                    </div>

                    <div>
                      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                        {{ currentLang === 'kh' ? 'បន្ទប់ពិនិត្យ' : 'Room' }}
                      </p>
                      <p
                        class="mt-1 text-sm font-semibold text-slate-900"
                        :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
                      >
                        {{ localeDoctor.room }}
                      </p>
                    </div>
                  </div>
                </div>
                <div class="rounded-[18px] border border-slate-200 p-4">
                  <div class="flex items-start gap-3">
                    <div
                      class="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#674337]/10 text-[#674337]"
                    >
                      <Phone class="h-4 w-4" />
                    </div>

                    <div>
                      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                        {{ currentLang === 'kh' ? 'ទូរស័ព្ទ' : 'Phone' }}
                      </p>
                      <p
                        class="mt-1 text-sm font-semibold text-slate-900"
                        :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
                      >
                        {{ doctor.telephone }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </aside>
        </section>

        <section>
          <div class="rounded-[28px] bg-white p-6 shadow-md ring-1 ring-slate-200">
            <div class="flex items-center gap-3">
              <div
                class="flex h-11 w-11 items-center justify-center rounded-full bg-[#674337]/10 text-[#674337]"
              >
                <Clock3 class="h-5 w-5" />
              </div>

              <p
                class="text-sm font-semibold uppercase tracking-[0.2em] text-[#674337]"
                :class="currentLang === 'kh' ? 'normal-case tracking-normal' : ''"
              >
                {{
                  currentLang === 'kh'
                    ? 'កាលវិភាគប្រចាំសប្ដាហ៍'
                    : 'Doctor Weekly Schedule'
                }}
              </p>
            </div>

            <div class="mt-5 rounded-[20px] border border-slate-200 overflow-hidden">
              <table class="w-full border-collapse">

                <!-- HEADER -->
                <thead class="bg-slate-100">
                <tr>
                  <th
                    class="w-[120px] border-b border-r border-slate-200 px-[10px] py-[10px] text-left text-[14px] font-semibold text-slate-700"
                  >
                    {{ currentLang === 'kh' ? 'ម៉ោង' : 'Time' }}
                  </th>

                  <th
                    v-for="day in scheduleDays"
                    :key="day"
                    class="border-b border-r border-slate-200 px-[10px] py-[10px] text-center text-[14px] font-semibold text-slate-700 last:border-r-0"
                  >
                    {{ getDayLabel(day) }}
                  </th>
                </tr>
                </thead>

                <!-- BODY -->
                <tbody>
                <tr v-for="slot in weeklySchedule" :key="slot.time">
                  <td
                    class="border-b border-r border-slate-200 px-[10px] py-[10px] text-[14px] font-semibold text-slate-800"
                  >
                    {{ slot.time }}
                  </td>

                  <td
                    v-for="day in scheduleDays"
                    :key="`${slot.time}-${day}`"
                    class="border-b border-r border-slate-200 px-[8px] py-[10px] text-center last:border-r-0"
                  >
          <span
            v-if="slot.availability[day]"
            class="inline-flex rounded-full bg-emerald-100 px-2 py-[3px] text-[11px] font-semibold text-emerald-700"
          >
            {{ currentLang === 'kh' ? 'មានវេន' : 'Available' }}
          </span>
                  </td>
                </tr>
                </tbody>

              </table>
            </div>
          </div>
        </section>
      </div>
    </div>

    <div class="pointer-events-none fixed bottom-6 left-1/2 z-40 -translate-x-1/2">
      <RouterLink
        to="/doctors"
        class="pointer-events-auto mt-6 inline-flex items-center gap-2 rounded-full bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
        :class="isUserActive ? 'opacity-95' : 'opacity-100'"
      >
        <ArrowLeft class="h-5 w-5" />
        {{ currentLang === 'kh' ? 'ត្រឡប់ទៅវេជ្ជបណ្ឌិត' : 'Back to Doctors' }}
      </RouterLink>
    </div>
  </section>

  <section
    v-else
    class="rounded-[28px] bg-white px-6 py-16 text-center shadow-md ring-1 ring-slate-200"
    :class="currentLang === 'kh' ? 'font-khmer' : ''"
  >
    <h2 class="text-2xl font-bold text-slate-900">
      {{ currentLang === 'kh' ? 'រកមិនឃើញវេជ្ជបណ្ឌិត' : 'Doctor Not Found' }}
    </h2>

    <p class="mt-3 text-sm text-slate-500">
      {{
        currentLang === 'kh'
          ? 'វេជ្ជបណ្ឌិតដែលអ្នកកំពុងស្វែងរកមិនមានក្នុងប្រព័ន្ធទេ។'
          : 'The doctor you are looking for is not available in the system.'
      }}
    </p>

    <RouterLink
      to="/doctors"
      class="pointer-events-auto mt-6 inline-flex items-center gap-2 rounded-full bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
    >
      <House class="h-4 w-4" />
      {{ currentLang === 'kh' ? 'ត្រឡប់ទៅវេជ្ជបណ្ឌិត' : 'Back to Doctors' }}
    </RouterLink>
  </section>
</template>
