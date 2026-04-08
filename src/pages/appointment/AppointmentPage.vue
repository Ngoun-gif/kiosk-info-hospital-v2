<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { Search, ArrowRight, House, CalendarDays, Clock3, MapPin } from 'lucide-vue-next'

import noUserImage from '@/assets/images/doctors/no_user.png'
import AppointmentHero from '@/components/modules/appointment/AppointmentHero.vue'
import { appointments, type AppointmentStatus } from '@/data/appointment/appointments'
import { doctors } from '@/data/doctor/doctors'
import { specialties } from '@/data/specialty/specialties'
import { useI18n } from '@/composables/useI18n'

const { currentLang } = useI18n()

const search = ref('')
const scrollContainer = ref<HTMLElement | null>(null)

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

function getDoctorBySlug(slug: string) {
  return doctors.find((doctor) => doctor.slug === slug) ?? null
}

function getDoctorNameBySlug(slug: string) {
  return (
    'Dr. ' +
    slug
      .split('-')
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ')
  )
}

function getSpecialtyNameByDoctorSlug(slug: string) {
  const doctor = getDoctorBySlug(slug)
  if (!doctor) return ''

  const specialty = specialties.find((item) => item.slug === doctor.specialtySlug)
  if (!specialty) return ''

  if (currentLang.value !== 'kh') return specialty.name

  switch (specialty.slug) {
    case 'urology':
      return 'អ៊ូរ៉ូឡូស៊ី'
    case 'rheumatology':
      return 'រម៉ាទូឡូស៊ី'
    case 'orthopaedic-surgery':
      return 'វះកាត់ឆ្អឹង និងសន្លាក់'
    case 'respiratory':
      return 'ផ្លូវដង្ហើម'
    case 'oncology':
      return 'មហារីក'
    case 'hand-surgery':
      return 'វះកាត់ដៃ'
    case 'nephrology':
      return 'នេប្រូឡូស៊ី'
    case 'family-medicine':
      return 'វេជ្ជសាស្ត្រគ្រួសារ'
    case 'dermatology':
      return 'សើស្បែក'
    case 'colorectal-general-surgery':
      return 'វះកាត់ពោះវៀនធំ និងទូទៅ'
    case 'cardiovascular':
      return 'បេះដូង និងសរសៃឈាម'
    default:
      return specialty.name
  }
}

function getPatientName(item: { patientName: string; patientNameKh: string }) {
  return currentLang.value === 'kh' ? item.patientNameKh : item.patientName
}

function getStatusLabel(status: AppointmentStatus) {
  switch (status) {
    case 'scheduled':
      return currentLang.value === 'kh' ? 'បានកំណត់ពេល' : 'Scheduled'
    case 'checked_in':
      return currentLang.value === 'kh' ? 'បានមកដល់' : 'Checked In'
    case 'in_progress':
      return currentLang.value === 'kh' ? 'កំពុងពិនិត្យ' : 'In Progress'
    case 'completed':
      return currentLang.value === 'kh' ? 'បានបញ្ចប់' : 'Completed'
    case 'cancelled':
      return currentLang.value === 'kh' ? 'បានលុបចោល' : 'Cancelled'
    default:
      return status
  }
}

function getStatusClasses(status: AppointmentStatus) {
  switch (status) {
    case 'scheduled':
      return 'bg-sky-100 text-sky-700 ring-sky-200'
    case 'checked_in':
      return 'bg-amber-100 text-amber-700 ring-amber-200'
    case 'in_progress':
      return 'bg-violet-100 text-violet-700 ring-violet-200'
    case 'completed':
      return 'bg-emerald-100 text-emerald-700 ring-emerald-200'
    case 'cancelled':
      return 'bg-rose-100 text-rose-700 ring-rose-200'
    default:
      return 'bg-slate-100 text-slate-700 ring-slate-200'
  }
}

function formatDate(date: string) {
  const parsed = new Date(date)

  if (Number.isNaN(parsed.getTime())) {
    return date
  }

  return new Intl.DateTimeFormat(currentLang.value === 'kh' ? 'km-KH' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed)
}

const filteredAppointments = computed(() => {
  const keyword = search.value.trim().toLowerCase()

  if (!keyword) return appointments

  return appointments.filter((appointment) => {
    const patientName = appointment.patientName.toLowerCase()
    const patientNameKh = appointment.patientNameKh.toLowerCase()
    const appointmentCode = appointment.code.toLowerCase()
    const appointmentSlug = appointment.slug.toLowerCase()
    const phone = appointment.patientPhone.toLowerCase()
    const room = appointment.room.toLowerCase()
    const doctorName = getDoctorNameBySlug(appointment.doctorSlug).toLowerCase()
    const specialtyName = getSpecialtyNameByDoctorSlug(appointment.doctorSlug).toLowerCase()
    const status = getStatusLabel(appointment.status).toLowerCase()

    return (
      patientName.includes(keyword) ||
      patientNameKh.includes(keyword) ||
      appointmentCode.includes(keyword) ||
      appointmentSlug.includes(keyword) ||
      phone.includes(keyword) ||
      room.includes(keyword) ||
      doctorName.includes(keyword) ||
      specialtyName.includes(keyword) ||
      status.includes(keyword)
    )
  })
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

  if (activityTimer) {
    clearTimeout(activityTimer)
  }
})
</script>

<template>
  <section
    class="relative flex h-full flex-col overflow-hidden"
    :class="currentLang === 'kh' ? 'font-khmer' : ''"
  >
    <div class="shrink-0 space-y-4">
      <AppointmentHero />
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
              :class="currentLang === 'kh' ? 'normal-case tracking-normal' : ''"
            >
              {{ currentLang === 'kh' ? 'ការណាត់ជួប' : 'Appointments' }}
            </p>

            <h2
              class="mt-2 text-2xl font-bold text-slate-900 md:text-3xl"
              :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
            >
              {{ currentLang === 'kh' ? 'បញ្ជីការណាត់ជួបអ្នកជំងឺ' : 'Patient Appointment List' }}
            </h2>

            <p
              class="mt-2 max-w-2xl text-sm leading-6 text-slate-500"
              :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
            >
              {{
                currentLang === 'kh'
                  ? 'បង្ហាញព័ត៌មានការណាត់ជួបរួមមានវេជ្ជបណ្ឌិត ឯកទេស កាលបរិច្ឆេទ ម៉ោង ស្ថានភាព និងបន្ទប់ពិនិត្យ។'
                  : 'Browse appointment details including doctor, specialty, date, time, status, and consultation room.'
              }}
            </p>
          </div>
        </div>

        <div class="mt-6">
          <div class="relative max-w-md">
            <Search class="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              v-model="search"
              type="text"
              class="w-full rounded-full border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-sm text-slate-700 outline-none transition focus:border-[#674337]/40 focus:bg-white"
              :placeholder="
                currentLang === 'kh'
                  ? 'ស្វែងរកតាមឈ្មោះអ្នកជំងឺ វេជ្ជបណ្ឌិត ឬលេខណាត់ជួប'
                  : 'Search by patient, doctor, or appointment code'
              "
              @focus="triggerActivity"
              @input="triggerActivity"
            />
          </div>
        </div>

        <div
          v-if="filteredAppointments.length"
          class="mt-8 grid grid-cols-1 gap-6 pb-4 md:grid-cols-2 xl:grid-cols-3"
        >
          <RouterLink
            v-for="appointment in filteredAppointments"
            :key="appointment.id"
            :to="`/appointments/${appointment.slug}`"
            class="group overflow-hidden rounded-[28px] border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1"
          >
            <!-- ✅ TOP LINE -->
            <div class="h-[7px] w-full bg-[#674337]" />

            <!-- image -->
            <div class="relative h-60 overflow-hidden border-b border-slate-100">
              <img
                :src="getDoctorBySlug(appointment.doctorSlug)?.image || noUserImage"
                class="absolute inset-0 h-full w-full object-cover blur-2xl scale-110 opacity-50"
                aria-hidden="true"
              />

              <div class="absolute inset-0 bg-white/25 backdrop-blur-sm" />

              <div class="absolute inset-0 p-4">
                <div class="relative flex h-full w-full items-end justify-center overflow-hidden rounded-[22px] bg-white/30 ring-1 ring-white/50 backdrop-blur-md">
                  <img
                    :src="getDoctorBySlug(appointment.doctorSlug)?.image || noUserImage"
                    :alt="getDoctorNameBySlug(appointment.doctorSlug)"
                    class="h-full w-full object-contain object-center p-3 transition duration-500 group-hover:scale-[1.04]"
                    @error="($event.target as HTMLImageElement).src = noUserImage"
                  />

                  <div class="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/15 to-transparent" />
                </div>
              </div>

              <!-- badge -->
              <div class="absolute left-4 top-4 flex flex-wrap gap-2">
                <span class="inline-flex rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#674337] shadow-sm">
                  {{ currentLang === 'kh' ? 'ការណាត់ជួប' : 'Appointment' }}
                </span>

                <span
                  class="inline-flex rounded-full px-3 py-1 text-xs font-semibold shadow-sm ring-1"
                  :class="getStatusClasses(appointment.status)"
                >
                  {{ getStatusLabel(appointment.status) }}
                </span>
              </div>
            </div>

            <!-- content -->
            <div class="p-5">
              <div class="flex items-start justify-between gap-4">
                <div class="min-w-0">
                  <h3
                    class="truncate text-lg font-bold text-slate-900 transition-colors duration-300 group-hover:text-[#674337]"
                  >
                    {{ getPatientName(appointment) }}
                  </h3>

                  <p class="mt-1 text-sm font-medium text-[#674337]">
                    {{ getDoctorNameBySlug(appointment.doctorSlug) }}
                  </p>
                </div>

                <div
                  class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#674337]/10 text-[#674337] transition-all duration-300 group-hover:bg-[#674337] group-hover:text-white"
                >
                  <ArrowRight class="h-5 w-5" />
                </div>
              </div>

              <p class="mt-2 text-sm text-slate-500">
                {{ getSpecialtyNameByDoctorSlug(appointment.doctorSlug) }}
              </p>

              <div class="mt-4 space-y-2 text-sm text-slate-600">
                <div class="flex items-center gap-2">
                  <CalendarDays class="h-4 w-4 text-slate-400" />
                  <span>{{ formatDate(appointment.date) }}</span>
                </div>

                <div class="flex items-center gap-2">
                  <Clock3 class="h-4 w-4 text-slate-400" />
                  <span>{{ appointment.time }}</span>
                </div>

                <div class="flex items-center gap-2">
                  <MapPin class="h-4 w-4 text-slate-400" />
                  <span>
                    {{
                      currentLang === 'kh'
                        ? `${appointment.roomKh} · ${appointment.floorKh}`
                        : `${appointment.room} · ${appointment.floor}`
                    }}
                  </span>
                </div>
              </div>

              <div class="mt-5 flex items-center justify-between">
                <span class="text-sm font-semibold text-[#674337] transition-colors duration-300 group-hover:text-[#5a382d]">
                  {{ currentLang === 'kh' ? 'មើលព័ត៌មានលម្អិត' : 'View Details' }}
                </span>

                <span class="text-xs uppercase tracking-[0.2em] text-slate-400">
                  {{ appointment.code }}
                </span>
              </div>
            </div>
          </RouterLink>
        </div>

        <div
          v-else
          class="mt-8 rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center"
        >
          <div
            class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#674337]/10 text-[#674337]"
          >
            <Search class="h-6 w-6" />
          </div>

          <h3 class="mt-4 text-lg font-bold text-slate-900">
            {{ currentLang === 'kh' ? 'រកមិនឃើញការណាត់ជួប' : 'No Appointments Found' }}
          </h3>

          <p class="mt-2 text-sm text-slate-500">
            {{
              currentLang === 'kh'
                ? 'សូមសាកល្បងពាក្យស្វែងរកផ្សេងទៀត។'
                : 'Please try another search keyword.'
            }}
          </p>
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
        {{ currentLang === 'kh' ? 'ត្រឡប់ទៅដើម' : 'Back to Home' }}
      </RouterLink>
    </div>
  </section>
</template>