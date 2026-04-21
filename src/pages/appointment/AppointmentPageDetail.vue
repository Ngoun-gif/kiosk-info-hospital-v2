<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import {
  ArrowLeft,
  House,
  Stethoscope,
  UserRound,
  Phone,
  MapPin,
  BadgeCheck,
  FileText,
  CalendarRange,
} from 'lucide-vue-next'

import noUserImage from '@/assets/images/doctors/no_user.png'
import { appointments, type AppointmentStatus } from '@/data/appointment/appointments'
import { doctors, type DoctorScheduleDay } from '@/data/doctor/doctors'
import { specialties } from '@/data/specialty/specialties'
import { useI18n } from '@/composables/useI18n'

const route = useRoute()
const { currentLang } = useI18n()

const appointment = computed(() => {
  const slug = String(route.params.slug)
  return appointments.find((item) => item.slug === slug) ?? null
})

const doctor = computed(() => {
  const appt = appointment.value
  if (!appt) return null

  return doctors.find((item) => item.slug === appt.doctorSlug) ?? null
})

const specialty = computed(() => {
  if (!doctor.value) return null
  return specialties.find((item) => item.slug === doctor.value?.specialtySlug) ?? null
})

const relatedAppointments = computed(() => {
  if (!appointment.value) return []

  return appointments
    .filter(
      (item) =>
        item.slug !== appointment.value?.slug &&
        item.doctorSlug === appointment.value?.doctorSlug,
    )
    .slice(0, 3)
})

const weeklySchedule = computed(() => doctor.value?.weeklySchedule ?? [])

const scheduleDays = computed<DoctorScheduleDay[]>(() => [
  'mon',
  'tue',
  'wed',
  'thu',
  'fri',
  'sat',

])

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

function getDoctorNameBySlug(slug: string) {
  return (
    'Dr. ' +
    slug
      .split('-')
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ')
  )
}

function getSpecialtyName(item: { slug: string; name: string }) {
  if (currentLang.value !== 'kh') return item.name

  switch (item.slug) {
    case 'cardiovascular':
      return 'បេះដូង និងសរសៃឈាម'
    case 'colorectal-general-surgery':
      return 'វះកាត់ពោះវៀនធំ និងទូទៅ'
    case 'dermatology':
      return 'សើស្បែក'
    case 'family-medicine':
      return 'វេជ្ជសាស្ត្រគ្រួសារ'
    case 'hand-surgery':
      return 'វះកាត់ដៃ'
    case 'nephrology':
      return 'នេប្រូឡូស៊ី'
    case 'oncology':
      return 'មហារីក'
    case 'orthopaedic-surgery':
      return 'វះកាត់ឆ្អឹង និងសន្លាក់'
    case 'respiratory':
      return 'ផ្លូវដង្ហើម'
    case 'rheumatology':
      return 'រម៉ាទូឡូស៊ី'
    case 'urology':
      return 'អ៊ូរ៉ូឡូស៊ី'
    case 'gastroenterology':
      return 'ក្រពះ និងពោះវៀន'
    case 'neurosurgery':
      return 'វះកាត់ប្រព័ន្ធប្រសាទ'
    case 'ent':
      return 'ត្រចៀក ច្រមុះ បំពង់ក'
    case 'aesthetic-medicine':
      return 'សម្រស់វេជ្ជសាស្ត្រ'
    case 'plastic-surgery':
      return 'វះកាត់កែសម្ផស្ស'
    case 'endocrinology':
      return 'អង់ដូគ្រីន'
    default:
      return item.name
  }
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

function getPatientGenderLabel(gender: 'male' | 'female') {
  if (currentLang.value === 'kh') {
    return gender === 'male' ? 'ប្រុស' : 'ស្រី'
  }

  return gender === 'male' ? 'Male' : 'Female'
}

function getPatientName() {
  if (!appointment.value) return ''
  return currentLang.value === 'kh'
    ? appointment.value.patientNameKh
    : appointment.value.patientName
}

function formatDate(date: string) {
  const parsed = new Date(date)

  if (Number.isNaN(parsed.getTime())) {
    return date
  }

  return new Intl.DateTimeFormat(currentLang.value === 'kh' ? 'km-KH' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(parsed)
}

function getDayLabel(day: DoctorScheduleDay) {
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
    v-if="appointment"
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
          {{ currentLang === 'kh' ? 'ត្រឡប់ទៅដើម' : 'Back to Home' }}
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
              {{
                specialty
                  ? getSpecialtyName(specialty)
                  : currentLang === 'kh'
                    ? 'ការណាត់ជួប'
                    : 'Appointment'
              }}
            </div>

            <h1
              class="mt-5 text-3xl font-bold leading-tight md:text-5xl"
              :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
            >
              {{ getPatientName() }}
            </h1>

            <p
              class="mt-3 text-lg font-semibold text-white/90 md:text-xl"
              :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
            >
              {{ doctor ? getDoctorNameBySlug(doctor.slug) : '-' }}
            </p>

            <p
              class="mt-4 max-w-2xl text-sm leading-7 text-white/80 md:text-base"
              :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
            >
              {{
                currentLang === 'kh'
                  ? `លេខណាត់ជួប ${appointment.code} · ${getStatusLabel(appointment.status)}`
                  : `Appointment ${appointment.code} · ${getStatusLabel(appointment.status)}`
              }}
            </p>

            <div class="mt-5">
              <span
                class="inline-flex rounded-full px-4 py-2 text-sm font-semibold ring-1"
                :class="getStatusClasses(appointment.status)"
              >
                {{ getStatusLabel(appointment.status) }}
              </span>
            </div>
          </div>

          <div class="relative min-h-[280px] overflow-hidden rounded-[20px] lg:min-h-full">
            <img
              :src="doctor?.image || noUserImage"
              :alt="doctor ? getDoctorNameBySlug(doctor.slug) : 'Doctor'"
              class="h-full w-full object-cover"
              @error="($event.target as HTMLImageElement).src = noUserImage"
            />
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
              {{ currentLang === 'kh' ? 'ព័ត៌មានការណាត់ជួប' : 'Appointment Overview' }}
            </p>

            <h2
              class="mt-2 text-2xl font-bold text-slate-900"
              :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
            >
              {{ appointment.code }}
            </h2>

            <p
              class="mt-4 text-sm leading-7 text-slate-600 md:text-base"
              :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
            >
              {{
                currentLang === 'kh'
                  ? 'ទំព័រនេះបង្ហាញព័ត៌មានលម្អិតអំពីអ្នកជំងឺ វេជ្ជបណ្ឌិត ឯកទេស កាលបរិច្ឆេទ ម៉ោង និងទីតាំងបន្ទប់ពិនិត្យ។'
                  : 'This page shows the complete appointment information including patient, doctor, specialty, date, time, and consultation room details.'
              }}
            </p>
          </article>

          <article class="rounded-[28px] bg-white p-8 shadow-md ring-1 ring-slate-200">
            <div class="flex items-center gap-3">
              <div
                class="flex h-11 w-11 items-center justify-center rounded-full bg-[#674337]/10 text-[#674337]"
              >
                <CalendarRange class="h-5 w-5" />
              </div>

              <div>
                <p
                  class="text-sm font-semibold uppercase tracking-[0.2em] text-[#674337]"
                  :class="currentLang === 'kh' ? 'normal-case tracking-normal' : ''"
                >
                  {{
                    currentLang === 'kh'
                      ? 'កាលវិភាគប្រចាំសប្ដាហ៍របស់វេជ្ជបណ្ឌិត'
                      : 'Doctor Weekly Schedule'
                  }}
                </p>
              </div>
            </div>

            <div class="mt-6 overflow-hidden rounded-[22px] border border-slate-200">
              <div class="overflow-x-auto">
                <table class="min-w-full border-collapse">
                  <thead>
                  <tr class="bg-slate-100">
                    <th
                      class="w-[120px] min-w-[120px] border-b border-r border-slate-200 px-4 py-4 text-left text-sm font-bold text-slate-700"
                    >
                      {{ currentLang === 'kh' ? 'ម៉ោង' : 'Time Slot' }}
                    </th>
                    <th
                      v-for="day in scheduleDays"
                      :key="day"
                      class="border-b border-r border-slate-200 px-4 py-4 text-center text-sm font-bold text-slate-700 last:border-r-0"
                      :class="currentLang === 'kh' ? 'font-khmer' : ''"
                    >
                      {{ getDayLabel(day) }}
                    </th>
                  </tr>
                  </thead>

                  <tbody>
                  <tr v-for="slot in weeklySchedule" :key="slot.time" class="bg-white">
                    <td
                      class="border-b border-r border-slate-200 px-4 py-4 text-sm font-semibold text-slate-800"
                    >
                      {{ slot.time }}
                    </td>

                    <td
                      v-for="day in scheduleDays"
                      :key="`${slot.time}-${day}`"
                      class="border-b border-r border-slate-200 px-4 py-4 text-center last:border-r-0"
                    >
                      <div class="flex justify-center">
                          <span
                            v-if="slot.availability[day]"
                            class="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700"
                          >
                            {{ currentLang === 'kh' ? 'មានវេន' : 'Available' }}
                          </span>
                      </div>
                    </td>
                  </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </article>

          <article
            v-if="appointment.note"
            class="rounded-[28px] bg-white p-8 shadow-md ring-1 ring-slate-200"
          >
            <div class="flex items-center gap-3">
              <div
                class="flex h-11 w-11 items-center justify-center rounded-full bg-[#674337]/10 text-[#674337]"
              >
                <FileText class="h-5 w-5" />
              </div>

              <div>
                <p
                  class="text-sm font-semibold uppercase tracking-[0.2em] text-[#674337]"
                  :class="currentLang === 'kh' ? 'normal-case tracking-normal' : ''"
                >
                  {{ currentLang === 'kh' ? 'កំណត់សម្គាល់' : 'Appointment Note' }}
                </p>
              </div>
            </div>

            <p
              class="mt-4 text-sm leading-7 text-slate-600 md:text-base"
              :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
            >
              {{ appointment.note }}
            </p>
          </article>
        </div>

        <aside class="space-y-6">
          <section class="rounded-[28px] bg-white p-6 shadow-md ring-1 ring-slate-200">
            <p
              class="text-sm font-semibold uppercase tracking-[0.2em] text-[#674337]"
              :class="currentLang === 'kh' ? 'normal-case tracking-normal' : ''"
            >
              {{ currentLang === 'kh' ? 'ព័ត៌មានលម្អិត' : 'Appointment Details' }}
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
                    <UserRound class="h-4 w-4" />
                  </div>

                  <div>
                    <p class="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                      {{ currentLang === 'kh' ? 'ភេទ និងអាយុ' : 'Gender & Age' }}
                    </p>
                    <p
                      class="mt-1 text-sm font-semibold text-slate-900"
                      :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
                    >
                      {{ getPatientGenderLabel(appointment.patientGender) }} ·
                      {{ appointment.patientAge }}
                      {{ currentLang === 'kh' ? 'ឆ្នាំ' : 'Years' }}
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
                      {{ currentLang === 'kh' ? 'លេខទូរស័ព្ទ' : 'Phone Number' }}
                    </p>
                    <p
                      class="mt-1 text-sm font-semibold text-slate-900"
                      :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
                    >
                      {{ appointment.patientPhone }}
                    </p>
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
                      {{ currentLang === 'kh' ? 'បន្ទប់ និងជាន់' : 'Room & Floor' }}
                    </p>
                    <p
                      class="mt-1 text-sm font-semibold text-slate-900"
                      :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
                    >
                      {{
                        currentLang === 'kh'
                          ? `${appointment.roomKh} · ${appointment.floorKh}`
                          : `${appointment.room} · ${appointment.floor}`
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
                    <BadgeCheck class="h-4 w-4" />
                  </div>

                  <div>
                    <p class="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                      {{ currentLang === 'kh' ? 'កាលបរិច្ឆេទ' : 'Date' }}
                    </p>
                    <p
                      class="mt-1 text-sm font-semibold text-slate-900"
                      :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
                    >
                      {{ formatDate(appointment.date) }} · {{ appointment.time }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section
            v-if="relatedAppointments.length"
            class="rounded-[28px] bg-white p-6 shadow-md ring-1 ring-slate-200"
          >
            <p
              class="text-sm font-semibold uppercase tracking-[0.2em] text-[#674337]"
              :class="currentLang === 'kh' ? 'normal-case tracking-normal' : ''"
            >
              {{ currentLang === 'kh' ? 'ការណាត់ជួបពាក់ព័ន្ធ' : 'Related Appointments' }}
            </p>

            <div class="mt-4 space-y-4">
              <RouterLink
                v-for="item in relatedAppointments"
                :key="item.id"
                :to="`/appointments/${item.slug}`"
                class="flex items-center gap-4 rounded-[18px] border border-slate-200 p-4 transition hover:border-[#674337]/30 hover:bg-slate-50"
              >
                <img
                  :src="doctor?.image || noUserImage"
                  :alt="doctor ? getDoctorNameBySlug(doctor.slug) : 'Doctor'"
                  class="h-16 w-16 rounded-2xl object-cover"
                  @error="($event.target as HTMLImageElement).src = noUserImage"
                />

                <div class="min-w-0">
                  <h3
                    class="truncate font-semibold text-slate-900"
                    :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
                  >
                    {{ currentLang === 'kh' ? item.patientNameKh : item.patientName }}
                  </h3>

                  <p
                    class="mt-1 text-sm text-slate-500"
                    :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
                  >
                    {{ item.code }} · {{ item.time }}
                  </p>
                </div>
              </RouterLink>
            </div>
          </section>
        </aside>
      </section>
    </div>

    <div class="pointer-events-none fixed bottom-6 left-1/2 z-40 -translate-x-1/2">
      <RouterLink
        to="/appointments"
        class="pointer-events-auto mt-6 inline-flex items-center gap-2 rounded-full bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
        :class="isUserActive ? 'opacity-95' : 'opacity-100'"
      >
        <ArrowLeft class="h-5 w-5" />
        {{ currentLang === 'kh' ? 'ត្រឡប់ទៅការណាត់ជួប' : 'Back to Appointments' }}
      </RouterLink>
    </div>
  </section>

  <section
    v-else
    class="rounded-[28px] bg-white px-6 py-16 text-center shadow-md ring-1 ring-slate-200"
    :class="currentLang === 'kh' ? 'font-khmer' : ''"
  >
    <h2 class="text-2xl font-bold text-slate-900">
      {{ currentLang === 'kh' ? 'រកមិនឃើញការណាត់ជួប' : 'Appointment Not Found' }}
    </h2>

    <p class="mt-3 text-sm text-slate-500">
      {{
        currentLang === 'kh'
          ? 'ការណាត់ជួបដែលអ្នកកំពុងស្វែងរកមិនមានក្នុងប្រព័ន្ធទេ។'
          : 'The appointment you are looking for is not available in the system.'
      }}
    </p>

    <RouterLink
      to="/appointments"
      class="pointer-events-auto mt-6 inline-flex items-center gap-2 rounded-full bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
    >
      <House class="h-4 w-4" />
      {{ currentLang === 'kh' ? 'ត្រឡប់ទៅការណាត់ជួប' : 'Back to Appointments' }}
    </RouterLink>
  </section>
</template>
