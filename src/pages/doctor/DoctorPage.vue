<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import noUserImage from '@/assets/images/doctors/no_user.png'
import DoctorHero from '@/components/modules/doctor/DoctorHero.vue'
import { Search, ArrowRight, House, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { doctors } from '@/data/doctor/doctors'
import { specialties } from '@/data/specialty/specialties'
import { useI18n } from '@/composables/useI18n'

const { t, currentLang } = useI18n()

const search = ref('')
const sliderRef = ref<HTMLElement | null>(null)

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

function getDoctorText(
  slug: string,
  field:
    | 'name'
    | 'position'
    | 'qualification'
    | 'shortBio'
    | 'description'
    | 'room'
    | 'workingHours'
    | 'phone',
) {
  return String(t(`doctors.${slug}.${field}`))
}

function getDoctorSkills(slug: string) {
  const value = t(`doctors.${slug}.skills`)
  return Array.isArray(value) ? value : []
}

function getSpecialtyNameBySlug(slug: string) {
  const specialty = specialties.find((item) => item.slug === slug)
  if (!specialty) return ''

  if (currentLang.value !== 'kh') return specialty.name

  switch (specialty.slug) {
    case 'urology':
      return String(t('urology'))
    case 'rheumatology':
      return String(t('rheumatology'))
    case 'orthopaedic-surgery':
      return String(t('orthopaedicSurgery'))
    case 'respiratory':
      return String(t('respiratory'))
    case 'oncology':
      return String(t('oncology'))
    case 'hand-surgery':
      return String(t('handSurgery'))
    case 'nephrology':
      return String(t('nephrology'))
    case 'family-medicine':
      return String(t('familyMedicine'))
    case 'dermatology':
      return String(t('dermatology'))
    case 'colorectal-general-surgery':
      return String(t('colorectalGeneralSurgery'))
    case 'cardiovascular':
      return String(t('cardiovascular'))
    default:
      return specialty.name
  }
}

const filteredDoctors = computed(() => {
  const keyword = search.value.trim().toLowerCase()

  if (!keyword) return doctors

  return doctors.filter((doctor) => {
    const name = getDoctorText(doctor.slug, 'name').toLowerCase()
    const position = getDoctorText(doctor.slug, 'position').toLowerCase()
    const shortBio = getDoctorText(doctor.slug, 'shortBio').toLowerCase()
    const specialty = getSpecialtyNameBySlug(doctor.specialtySlug).toLowerCase()
    const skills = getDoctorSkills(doctor.slug)

    return (
      name.includes(keyword) ||
      position.includes(keyword) ||
      shortBio.includes(keyword) ||
      specialty.includes(keyword) ||
      skills.some((skill) => skill.toLowerCase().includes(keyword))
    )
  })
})

function scrollSlider(direction: 'left' | 'right') {
  if (!sliderRef.value) return

  const container = sliderRef.value
  const card = container.querySelector('a') as HTMLElement

  if (!card) return

  const gap = 24 // Tailwind gap-6 = 24px
  const cardWidth = card.offsetWidth + gap

  container.scrollBy({
    left: direction === 'left' ? -cardWidth : cardWidth,
    behavior: 'smooth',
  })

  triggerActivity()
}

onMounted(() => {
  const events = ['touchstart', 'click', 'mousemove', 'keydown']

  events.forEach((event) => {
    window.addEventListener(event, triggerActivity, { passive: true })
  })

  triggerActivity()
})

onUnmounted(() => {
  const events = ['touchstart', 'click', 'mousemove', 'keydown']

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
    class="relative flex h-full min-h-0 flex-col overflow-hidden"
    :class="currentLang === 'kh' ? 'font-khmer' : ''"
  >
    <div class="shrink-0 space-y-4">
      <DoctorHero />
    </div>

    <div class="mt-4 min-h-0 flex-1 overflow-hidden">
      <section
        class="flex h-full min-h-0 flex-col rounded-[28px] bg-white p-6 shadow-md ring-1 ring-slate-200"
      >
        <div class="flex shrink-0 flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              class="text-sm font-semibold uppercase tracking-[0.2em] text-[#674337]"
              :class="currentLang === 'kh' ? 'normal-case tracking-normal' : ''"
            >
              {{ t('doctorsPageLabel') }}
            </p>

            <h2
              class="mt-2 text-2xl font-bold text-slate-900 md:text-3xl"
              :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
            >
              {{ t('doctorsPageTitle') }}
            </h2>

            <p
              class="mt-2 max-w-2xl text-sm leading-6 text-slate-500"
              :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
            >
              {{ t('doctorsPageDescription') }}
            </p>
          </div>
        </div>

        <div class="mt-6 shrink-0 flex items-center justify-between gap-4">
          <div class="relative max-w-md flex-1">
            <Search class="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              v-model="search"
              type="text"
              class="w-full rounded-full border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-sm text-slate-700 outline-none transition focus:border-[#674337]/40 focus:bg-white"
              :placeholder="String(t('searchDoctorsPlaceholder'))"
              @focus="triggerActivity"
              @input="triggerActivity"
            />
          </div>

          <div
            v-if="filteredDoctors.length"
            class="hidden shrink-0 items-center gap-3 md:flex"
          >
            <button
              type="button"
              class="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-[#674337] hover:bg-[#674337] hover:text-white"
              @click="scrollSlider('left')"
            >
              <ChevronLeft class="h-5 w-5" />
            </button>

            <button
              type="button"
              class="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-[#674337] hover:bg-[#674337] hover:text-white"
              @click="scrollSlider('right')"
            >
              <ChevronRight class="h-5 w-5" />
            </button>
          </div>
        </div>

        <div v-if="filteredDoctors.length" class="mt-8 min-h-0 flex-1 overflow-hidden">
          <div
            ref="sliderRef"
            class="flex h-full gap-6 overflow-x-auto overflow-y-hidden scroll-smooth pb-4 pr-6 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            @scroll="triggerActivity"
          >
            <RouterLink
              v-for="doctor in filteredDoctors"
              :key="doctor.id"
              :to="`/doctors/${doctor.slug}`"
              class="group relative flex h-full min-h-0 w-[99.9%] min-w-[99.9%] flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1"
            >
              <div class="absolute bottom-0 left-0 z-20 h-[7px] w-full bg-[#674337]" />

              <div class="relative h-[48%] shrink-0 overflow-hidden border-b border-slate-100">
                <img
                  :src="doctor.image || noUserImage"
                  class="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl"
                  aria-hidden="true"
                />

                <div class="absolute inset-0 bg-white/25 backdrop-blur-sm" />

                <div class="absolute inset-0 p-4">
                  <div
                    class="relative flex h-full w-full items-end justify-center overflow-hidden rounded-[22px] bg-white/30 ring-1 ring-white/50 backdrop-blur-md"
                  >
                    <img
                      :src="doctor.image || noUserImage"
                      :alt="getDoctorText(doctor.slug, 'name')"
                      class="h-full w-full object-contain object-center p-3 transition duration-500 group-hover:scale-[1.04]"
                      @error="($event.target as HTMLImageElement).src = noUserImage"
                    />

                    <div class="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/15 to-transparent" />
                  </div>
                </div>

                <div class="absolute left-4 top-4">
                  <span
                    class="inline-flex rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#674337] shadow-sm"
                  >
                    {{ t('doctorBadge') }}
                  </span>
                </div>
              </div>

              <div class="flex min-h-0 flex-1 flex-col p-6">
                <div class="flex items-start justify-between gap-4">
                  <div>
                    <h3
                      class="text-2xl font-bold text-slate-900 transition-colors duration-300 group-hover:text-[#674337] md:text-3xl"
                      :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
                    >
                      {{ getDoctorText(doctor.slug, 'name') }}
                    </h3>

                    <p
                      class="mt-1 text-base font-medium text-[#674337] md:text-lg"
                      :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
                    >
                      {{ getDoctorText(doctor.slug, 'position') }}
                    </p>
                  </div>

                  <div
                    class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#674337]/10 text-[#674337] transition-all duration-300 group-hover:bg-[#674337] group-hover:text-white"
                  >
                    <ArrowRight class="h-5 w-5" />
                  </div>
                </div>

                <p
                  class="mt-4 text-base leading-7 text-slate-500 md:text-lg"
                  :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
                >
                  {{ getDoctorText(doctor.slug, 'shortBio') }}
                </p>

                <div class="mt-4 flex flex-wrap gap-2">
                  <span
                    v-for="skill in getDoctorSkills(doctor.slug).slice(0, 3)"
                    :key="skill"
                    class="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 md:text-sm"
                  >
                    {{ skill }}
                  </span>
                </div>

                <div class="mt-auto flex items-center justify-between pt-6">
                  <span class="text-base font-semibold text-[#674337]">
                    {{ t('doctorViewDetails') }}
                  </span>

                  <span
                    class="text-xs uppercase tracking-[0.2em] text-slate-400"
                    :class="currentLang === 'kh' ? 'normal-case tracking-normal' : ''"
                  >
                    {{ getSpecialtyNameBySlug(doctor.specialtySlug) }}
                  </span>
                </div>
              </div>
            </RouterLink>
          </div>
        </div>

        <div
          v-else
          class="mt-8 flex flex-1 items-center justify-center overflow-hidden"
        >
          <div
            class="w-full rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center"
          >
            <div
              class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#674337]/10 text-[#674337]"
            >
              <Search class="h-6 w-6" />
            </div>

            <h3 class="mt-4 text-lg font-bold text-slate-900">
              {{ t('noDoctorsFound') }}
            </h3>

            <p class="mt-2 text-sm text-slate-500">
              {{ t('noDoctorsFoundDescription') }}
            </p>
          </div>
        </div>
      </section>
    </div>

    <div class="pointer-events-none absolute bottom-6 left-1/2 z-30 -translate-x-1/2">
      <RouterLink
        to="/home"
        class="pointer-events-auto mt-6 inline-flex items-center gap-2 rounded-full bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
        :class="isUserActive ? 'opacity-95' : 'opacity-100'"
      >
        <House class="h-5 w-5" />
        {{ t('backToHome') }}
      </RouterLink>
    </div>
  </section>
</template>
