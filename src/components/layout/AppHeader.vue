<template>
  <header
    class="relative overflow-hidden rounded-[5px] bg-gradient-to-r from-[#5a382d] via-[#674337] to-[#5a382d] p-6 text-white shadow-lg ring-1 ring-white/10"
    :class="currentLang === 'kh' ? 'font-khmer' : ''"
    :style="currentLang === 'kh' ? { fontFamily: '\'Kantumruy Pro\', sans-serif' } : {}"
  >
    <!-- background pattern -->
    <div class="absolute inset-0 opacity-10">
      <div class="grid h-full grid-cols-6">
        <div v-for="i in 48" :key="i" class="border border-white/20" />
      </div>
    </div>

    <!-- overlays -->
    <div class="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/20" />
    <div class="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/5" />
    <div class="absolute -right-16 top-10 h-36 w-36 rounded-full bg-white/10 blur-3xl" />
    <div class="absolute -left-10 bottom-10 h-28 w-28 rounded-full bg-[#8b5e4c]/20 blur-3xl" />

    <!-- content -->
    <div class="relative z-10 flex flex-col gap-6">
      <div class="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <!-- LEFT -->
        <div class="max-w-3xl">
          <p
            class="text-xs font-semibold uppercase tracking-[0.3em] text-white/70"
            :class="currentLang === 'kh' ? 'normal-case tracking-normal' : ''"
          >
            {{ t('hospitalTagline') || hospital.tagline }}
          </p>

          <h1
            class="mt-2 text-3xl font-bold leading-tight md:text-5xl"
            :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
          >
            {{ t('headerWelcome') }} {{ hospital.name }}
          </h1>

          <p
            class="mt-3 max-w-2xl text-sm leading-6 text-white/80 md:text-base"
            :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
          >
            {{ t('headerDescription') }}
          </p>
        </div>

        <!-- RIGHT (DATE CARD) -->
        <div
          class="min-w-[220px] rounded-[20px] border border-white/10 bg-white/10 px-5 py-4 text-center backdrop-blur md:text-right"
        >
          <p
            class="text-xs uppercase tracking-wider text-white/60"
            :class="currentLang === 'kh' ? 'normal-case tracking-normal' : ''"
          >
            {{ t('today') }}
          </p>

          <p
            class="mt-1 text-lg font-semibold md:text-xl"
            :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
          >
            {{ today }}
          </p>

          <p
            class="mt-2 text-sm text-white/70"
            :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
          >
            {{ currentTime }}
          </p>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { hospitalInfo as hospital } from '@/data/hospital'
import { useLanguageStore } from '@/stores/useLanguageStore'
import { useI18n } from '@/composables/useI18n'

const now = ref(new Date())
let timer: number | undefined

const langStore = useLanguageStore()
const { t, currentLang } = useI18n()

const khmerDays = ['ថ្ងៃអាទិត្យ', 'ថ្ងៃចន្ទ', 'ថ្ងៃអង្គារ', 'ថ្ងៃពុធ', 'ថ្ងៃព្រហស្បតិ៍', 'ថ្ងៃសុក្រ', 'ថ្ងៃសៅរ៍']

const khmerMonths = [
  'មករា',
  'កុម្ភៈ',
  'មិនា',
  'មេសា',
  'ឧសភា',
  'មិថុនា',
  'កក្កដា',
  'សីហា',
  'កញ្ញា',
  'តុលា',
  'វិច្ឆិកា',
  'ធ្នូ',
]

function toKhmerNumber(num: number | string) {
  const khmerDigits = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩']

  return num
    .toString()
    .split('')
    .map((char) => {
      const index = Number(char)
      return Number.isNaN(index) ? char : khmerDigits[index]
    })
    .join('')
}

const today = computed(() => {
  const date = now.value
  const dayIndex = date.getDay()
  const day = date.getDate()
  const monthIndex = date.getMonth()
  const year = date.getFullYear()

  if (langStore.current === 'kh') {
    return `${khmerDays[dayIndex]} ទី${toKhmerNumber(day)} ខែ${khmerMonths[monthIndex]} ឆ្នាំ${toKhmerNumber(year)}`
  }

  const enDay = date.toLocaleDateString('en-US', { weekday: 'long' })
  const enMonth = date.toLocaleDateString('en-US', { month: 'long' })

  return `${enDay} , ${day} , ${enMonth} , ${year}`
})

const currentTime = computed(() => {
  const date = now.value
  const hours24 = date.getHours()
  const minutes = date.getMinutes().toString().padStart(2, '0')

  // convert to 12h
  let hours12 = hours24 % 12
  if (hours12 === 0) hours12 = 12

  if (langStore.current === 'kh') {
    let period = ''

    if (hours24 >= 0 && hours24 <= 4) {
      period = 'ទៀភ្លឺ'
    } else if (hours24 >= 5 && hours24 <= 11) {
      period = 'ព្រឹក'
    } else if (hours24 >= 12 && hours24 <= 14) {
      period = 'ថ្ងៃត្រង់'
    } else if (hours24 >= 15 && hours24 <= 17) {
      period = 'រសៀល'
    } else {
      period = 'យប់'
    }

    return `${toKhmerNumber(hours12)}:${toKhmerNumber(minutes)} ${period}`
  }

  const ampm = hours24 >= 12 ? 'PM' : 'AM'

  return `${hours12.toString().padStart(2, '0')}:${minutes} ${ampm}`
})

onMounted(() => {
  timer = window.setInterval(() => {
    now.value = new Date()
  }, 1000)
})

onBeforeUnmount(() => {
  if (timer) {
    window.clearInterval(timer)
  }
})
</script>
