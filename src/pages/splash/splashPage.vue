<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { useLanguageStore } from '@/stores/useLanguageStore'
import { useI18n } from '@/composables/useI18n'
import { useKioskSession } from '@/composables/useKioskSession'
import { formatHospitalDate, formatHospitalTime } from '@/utils/khmerDateTime'

import services from '@/assets/images/splashes/services.png'

import doctors from '@/assets/images/splashes/doctors.png'
import specialist from '@/assets/images/splashes/specialist.png'
import emergency from '@/assets/images/splashes/emergency.png'
import news from '@/assets/images/splashes/news.png'
import contact from '@/assets/images/splashes/contact.png'

type SplashSlide = {
  image: string
  route: string
  labelEn: string
  labelKh: string
}

const router = useRouter()
const langStore = useLanguageStore()
const kioskSession = useKioskSession()
const { currentLang, t } = useI18n()

const slides: SplashSlide[] = [

  {
    image: services,
    route: '/services',
    labelEn: 'Services',
    labelKh: 'សេវាកម្ម',
  },
  {
    image: doctors,
    route: '/doctors',
    labelEn: 'Doctors',
    labelKh: 'វេជ្ជបណ្ឌិត',
  },
  {
    image: specialist,
    route: '/specialties',
    labelEn: 'Specialties',
    labelKh: 'ឯកទេស',
  },
  {
    image: emergency,
    route: '/emergency',
    labelEn: 'Emergency Room',
    labelKh: 'បន្ទប់សង្គ្រោះបន្ទាន់',
  },
  {
    image: news,
    route: '/news',
    labelEn: 'News',
    labelKh: 'ព័ត៌មាន',
  },
  {
    image: contact,
    route: '/contact',
    labelEn: 'Contact',
    labelKh: 'ទំនាក់ទំនង',
  },
]

const current = ref(0)
const currentSlide = computed(() => slides[current.value] ?? null)
const currentLabel = computed(() =>
  currentLang.value === 'kh'
    ? (currentSlide.value?.labelKh ?? '')
    : (currentSlide.value?.labelEn ?? ''),
)

const canResume = computed(() => kioskSession.hasResumeRoute())

const now = ref(new Date())
let clockTimer: number | undefined

const today = computed(() => formatHospitalDate(now.value, langStore.current))
const currentTime = computed(() => formatHospitalTime(now.value, langStore.current))

const AUTO_DELAY = 4000
const SWIPE_THRESHOLD = 60
const TRANSITION_MS = 520
const TRANSITION_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)'

const autoplayTimer = ref<number | null>(null)

const offsetX = ref(0)
const isDragging = ref(false)
const isSwiping = ref(false)
const hasDragged = ref(false)
const isAnimating = ref(false)

const startX = ref(0)
const currentX = ref(0)

function nextSlide() {
  current.value = (current.value + 1) % slides.length
}

function prevSlide() {
  current.value = (current.value - 1 + slides.length) % slides.length
}

function startAutoplay() {
  stopAutoplay()

  if (slides.length > 1) {
    autoplayTimer.value = window.setInterval(() => {
      if (isDragging.value || isAnimating.value) return
      runSlideChange(() => {
        nextSlide()
      }, false)
    }, AUTO_DELAY)
  }
}

function stopAutoplay() {
  if (autoplayTimer.value !== null) {
    window.clearInterval(autoplayTimer.value)
    autoplayTimer.value = null
  }
}

function pauseAutoplay() {
  stopAutoplay()
}

function resumeAutoplay() {
  if (!isDragging.value) {
    startAutoplay()
  }
}

function restartAutoplay() {
  startAutoplay()
}

function unlockAnimationLater() {
  window.setTimeout(() => {
    isAnimating.value = false
  }, TRANSITION_MS)
}

function runSlideChange(action: () => void, restart = true) {
  if (isAnimating.value || slides.length <= 1) return

  isAnimating.value = true
  action()

  if (restart) {
    restartAutoplay()
  }

  unlockAnimationLater()
}

function goToSlide(index: number) {
  if (index === current.value) return

  runSlideChange(() => {
    current.value = index
  })
}

function isInteractiveTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  return !!target.closest('button, a, input, textarea, select, [role="button"]')
}

function beginDrag(x: number) {
  if (slides.length <= 1 || isAnimating.value) return

  startX.value = x
  currentX.value = x
  offsetX.value = 0
  isDragging.value = true
  isSwiping.value = true
  hasDragged.value = false
  pauseAutoplay()
}

function moveDrag(x: number) {
  if (!isDragging.value) return
  currentX.value = x
  offsetX.value = currentX.value - startX.value
}

function endDrag() {
  if (!isDragging.value) return

  const diffX = currentX.value - startX.value

  if (diffX <= -SWIPE_THRESHOLD) {
    isDragging.value = false
    isSwiping.value = false
    offsetX.value = 0
    hasDragged.value = true
    runSlideChange(() => {
      nextSlide()
    })
    return
  }

  if (diffX >= SWIPE_THRESHOLD) {
    isDragging.value = false
    isSwiping.value = false
    offsetX.value = 0
    hasDragged.value = true
    runSlideChange(() => {
      prevSlide()
    })
    return
  }

  offsetX.value = 0
  isDragging.value = false
  isSwiping.value = false
  resumeAutoplay()
}

function cancelDrag() {
  offsetX.value = 0
  isDragging.value = false
  isSwiping.value = false
  resumeAutoplay()
}

function onTouchStart(event: TouchEvent) {
  if (isInteractiveTarget(event.target)) return

  const touch = event.touches[0]
  if (!touch) return
  beginDrag(touch.clientX)
}

function onTouchMove(event: TouchEvent) {
  const touch = event.touches[0]
  if (!touch) return
  moveDrag(touch.clientX)
}

function onTouchEnd() {
  endDrag()
}

function onTouchCancel() {
  cancelDrag()
}

function onMouseDown(event: MouseEvent) {
  if (event.button !== 0) return
  if (isInteractiveTarget(event.target)) return

  beginDrag(event.clientX)
}

function onMouseMove(event: MouseEvent) {
  moveDrag(event.clientX)
}

function onMouseUp() {
  endDrag()
}

function handleMouseLeave() {
  if (isDragging.value) {
    endDrag()
  } else {
    resumeAutoplay()
  }
}

function goHome() {
  if (hasDragged.value) {
    hasDragged.value = false
    return
  }

  const resumeRoute = kioskSession.consumeResumeRoute()

  if (resumeRoute) {
    router.push(resumeRoute)
    return
  }

  const slide = slides[current.value]
  if (!slide) return

  router.push(slide.route)
}

function handlePrevClick() {
  runSlideChange(() => {
    prevSlide()
  })
}

function handleNextClick() {
  runSlideChange(() => {
    nextSlide()
  })
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    goHome()
  }

  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    handlePrevClick()
  }

  if (event.key === 'ArrowRight') {
    event.preventDefault()
    handleNextClick()
  }
}

function getSlideTranslate(index: number) {
  const lastIndex = slides.length - 1
  let relative = index - current.value

  if (current.value === lastIndex && index === 0) {
    relative = 1
  }

  if (current.value === 0 && index === lastIndex) {
    relative = -1
  }

  let dragOffset = 0

  if (isDragging.value) {
    if (index === current.value) {
      dragOffset = offsetX.value
    } else if (offsetX.value < 0 && relative === 1) {
      dragOffset = offsetX.value
    } else if (offsetX.value > 0 && relative === -1) {
      dragOffset = offsetX.value
    }
  }

  return `translate3d(calc(${relative * 100}% + ${dragOffset}px), 0, 0)`
}

function getSlideZIndex(index: number) {
  const lastIndex = slides.length - 1
  const isCurrent = index === current.value
  const isNext = (current.value === lastIndex && index === 0) || index === current.value + 1
  const isPrev = (current.value === 0 && index === lastIndex) || index === current.value - 1

  if (isCurrent) return 3
  if (isDragging.value && (isNext || isPrev)) return 2
  return 1
}

onMounted(() => {
  kioskSession.clearExpiredResume()

  clockTimer = window.setInterval(() => {
    now.value = new Date()
  }, 1000)

  startAutoplay()
  window.addEventListener('mousemove', onMouseMove)
  window.addEventListener('mouseup', onMouseUp)
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  if (clockTimer) window.clearInterval(clockTimer)
  stopAutoplay()
  window.removeEventListener('mousemove', onMouseMove)
  window.removeEventListener('mouseup', onMouseUp)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <section
    class="relative h-full w-full cursor-pointer overflow-hidden select-none"
    :class="currentLang === 'kh' ? 'font-khmer' : ''"
    @click="goHome"
    @touchstart="onTouchStart"
    @touchmove.prevent="onTouchMove"
    @touchend="onTouchEnd"
    @touchcancel="onTouchCancel"
    @mousedown="onMouseDown"
    @mouseenter="pauseAutoplay"
    @mouseleave="handleMouseLeave"
  >
    <div class="absolute inset-0 h-full w-full overflow-hidden">
      <div
        v-for="(slide, index) in slides"
        :key="`${slide.route}-${index}`"
        class="absolute inset-0 h-full w-full will-change-transform"
        :style="{
          transform: getSlideTranslate(index),
          transition: isSwiping ? 'none' : `transform ${TRANSITION_MS}ms ${TRANSITION_EASING}`,
          zIndex: getSlideZIndex(index),
        }"
      >
        <img
          :src="slide.image"
          :alt="currentLang === 'kh' ? slide.labelKh : slide.labelEn"
          class="pointer-events-none absolute inset-0 h-full w-full object-cover"
          draggable="false"
        />
      </div>
    </div>

    <div class="absolute inset-0 bg-black/35 transition-opacity duration-500" />

    <div class="absolute left-1/2 top-6 z-20 -translate-x-1/2">
      <div
        class="min-w-[340px] rounded-[20px] border border-white/25 bg-green-900/85 px-8 py-5 text-center text-white shadow-lg ring-1 ring-white/25 backdrop-blur-md"
      >
        <p
          class="text-sm uppercase tracking-wider text-white/80"
          :class="currentLang === 'kh' ? 'normal-case tracking-normal' : ''"
        >
          {{ t('today') }}
        </p>

        <p
          class="mt-2 text-xl font-semibold md:text-2xl"
          :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
        >
          {{ today }}
        </p>

        <p
          class="mt-3 text-base text-white/90 md:text-lg"
          :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
        >
          {{ currentTime }}
        </p>
      </div>
    </div>

    <button
      type="button"
      class="absolute left-4 top-1/2 z-20 inline-flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition duration-300 hover:bg-white/20"
      @click.stop="handlePrevClick"
    >
      <ChevronLeft class="h-6 w-6" />
    </button>

    <button
      type="button"
      class="absolute right-4 top-1/2 z-20 inline-flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition duration-300 hover:bg-white/20"
      @click.stop="handleNextClick"
    >
      <ChevronRight class="h-6 w-6" />
    </button>

    <div class="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-5">
      <div
        v-if="canResume"
        class="rounded-full border border-white/20 bg-black/25 px-6 py-3 text-center text-white/95 shadow-lg backdrop-blur-md"
      >
        <p
          class="text-sm font-semibold md:text-base"
          :class="currentLang === 'kh' ? 'leading-relaxed' : 'tracking-wide'"
        >
          {{
            currentLang === 'kh'
              ? 'ចុចដើម្បីបន្តពីទំព័រមុន'
              : 'Touch to continue where you left off'
          }}
        </p>
      </div>

      <div
        class="animate-pulse rounded-full border border-white/20 bg-black/25 px-6 py-3 text-center text-white/95 shadow-lg backdrop-blur-md"
      >
        <p
          :key="`${current}-${currentLang}`"
          class="text-sm font-semibold md:text-base"
          :class="currentLang === 'kh' ? 'leading-relaxed' : 'tracking-wide'"
        >
          {{ currentLabel }}
        </p>
      </div>

      <div class="flex items-center gap-3">
        <button
          v-for="(_, index) in slides"
          :key="index"
          type="button"
          class="rounded-full transition-all duration-300"
          :class="
            index === current ? 'h-3.5 w-9 bg-white' : 'h-3.5 w-3.5 bg-white/50 hover:bg-white/80'
          "
          @click.stop="goToSlide(index)"
        />
      </div>

      <div class="mt-2 flex flex-wrap justify-center gap-4">
        <button
          type="button"
          class="rounded-2xl px-7 py-4 text-sm font-semibold text-white transition md:px-8 md:py-4 md:text-base"
          :class="[
            langStore.current === 'kh' ? 'normal-case tracking-normal' : 'tracking-wide',
            langStore.current === 'en'
              ? 'bg-green-900/85 ring-1 ring-white/25 shadow-lg'
              : 'bg-white/10 hover:bg-white/20',
          ]"
          @click.stop="langStore.setLanguage('en')"
        >
          {{ t('langEnglish') }}
        </button>

        <button
          type="button"
          class="rounded-2xl px-7 py-4 text-sm font-semibold text-white transition duration-300 md:px-8 md:py-4 md:text-base"
          :class="[
            langStore.current === 'kh' ? 'normal-case tracking-normal' : 'tracking-wide',
            langStore.current === 'kh'
              ? 'bg-green-900/85 ring-1 ring-white/25 shadow-lg'
              : 'bg-white/10 hover:bg-white/20',
          ]"
          @click.stop="langStore.setLanguage('kh')"
        >
          {{ t('langKhmer') }}
        </button>
      </div>
    </div>
  </section>
</template>
