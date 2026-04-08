<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { useLanguageStore } from '@/stores/useLanguageStore'
import { useI18n } from '@/composables/useI18n'
import { formatHospitalDate, formatHospitalTime } from '@/utils/khmerDateTime'

import welcome from '@/assets/images/splashes/welcome.png'
import patient from '@/assets/images/splashes/patient.png'
import laboratory from '@/assets/images/splashes/laboratory.png'
import services from '@/assets/images/splashes/services.png'
import environment from '@/assets/images/splashes/environment.png'

const router = useRouter()
const langStore = useLanguageStore()
const { currentLang, t } = useI18n()

const slides = [welcome, patient, laboratory, services, environment]
const current = ref(0)
const now = ref(new Date())

let clockTimer: number | undefined
let slideTimer: number | undefined

const today = computed(() => formatHospitalDate(now.value, langStore.current))
const currentTime = computed(() => formatHospitalTime(now.value, langStore.current))

function nextSlide() {
  current.value = (current.value + 1) % slides.length
}

function prevSlide() {
  current.value = (current.value - 1 + slides.length) % slides.length
}

function goToSlide(index: number) {
  current.value = index
  restartSlideTimer()
}

function restartSlideTimer() {
  if (slideTimer) {
    window.clearInterval(slideTimer)
  }

  slideTimer = window.setInterval(() => {
    nextSlide()
  }, 4000)
}

/* swipe / drag */
const startX = ref(0)
const currentX = ref(0)
const offsetX = ref(0)
const isDragging = ref(false)
const isSwiping = ref(false)
const hasSwiped = ref(false)
const swipeThreshold = 40

function beginDrag(x: number) {
  startX.value = x
  currentX.value = x
  offsetX.value = 0
  isDragging.value = true
  isSwiping.value = true
  hasSwiped.value = false
}

function moveDrag(x: number) {
  if (!isDragging.value) return
  currentX.value = x
  offsetX.value = currentX.value - startX.value
}

function endDrag() {
  if (!isDragging.value) return

  const diffX = currentX.value - startX.value

  if (diffX <= -swipeThreshold) {
    nextSlide()
    hasSwiped.value = true
  } else if (diffX >= swipeThreshold) {
    prevSlide()
    hasSwiped.value = true
  }

  offsetX.value = 0
  isDragging.value = false
  isSwiping.value = false
  restartSlideTimer()
}

function cancelDrag() {
  offsetX.value = 0
  isDragging.value = false
  isSwiping.value = false
}

function onTouchStart(event: TouchEvent) {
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
  beginDrag(event.clientX)
}

function onMouseMove(event: MouseEvent) {
  moveDrag(event.clientX)
}

function onMouseUp() {
  endDrag()
}

function onMouseLeave() {
  if (isDragging.value) {
    endDrag()
  }
}

function goHome() {
  if (hasSwiped.value) {
    hasSwiped.value = false
    return
  }

  router.push('/home')
}

function handlePrevClick() {
  prevSlide()
  restartSlideTimer()
}

function handleNextClick() {
  nextSlide()
  restartSlideTimer()
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    goHome()
  }
}

function getSlideTranslate(index: number) {
  const lastIndex = slides.length - 1
  let relative = index - current.value

  /**
   * Forward loop:
   * when current is last slide, place first slide immediately on the right
   * so last -> first still looks like moving forward
   */
  if (current.value === lastIndex && index === 0) {
    relative = 1
  }

  /**
   * Backward loop:
   * when current is first slide, place last slide immediately on the left
   * so first -> last still looks like moving backward
   */
  if (current.value === 0 && index === lastIndex) {
    relative = -1
  }

  /**
   * While dragging, move the current slide and the immediate target slide together.
   * This avoids other far slides crossing through the screen.
   */
  let dragOffset = 0

  if (isDragging.value) {
    if (index === current.value) {
      dragOffset = offsetX.value
    } else if (offsetX.value < 0 && relative === 1) {
      // dragging left -> next slide enters from right
      dragOffset = offsetX.value
    } else if (offsetX.value > 0 && relative === -1) {
      // dragging right -> previous slide enters from left
      dragOffset = offsetX.value
    }
  }

  return `translateX(calc(${relative * 100}% + ${dragOffset}px))`
}

onMounted(() => {
  clockTimer = window.setInterval(() => {
    now.value = new Date()
  }, 1000)

  restartSlideTimer()
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  if (clockTimer) window.clearInterval(clockTimer)
  if (slideTimer) window.clearInterval(slideTimer)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <section
    class="relative h-full w-full cursor-pointer overflow-hidden select-none"
    :class="currentLang === 'kh' ? 'font-khmer' : ''"
    @click="goHome"
    @touchstart="onTouchStart"
    @touchmove="onTouchMove"
    @touchend="onTouchEnd"
    @touchcancel="onTouchCancel"
    @mousedown="onMouseDown"
    @mousemove="onMouseMove"
    @mouseup="onMouseUp"
    @mouseleave="onMouseLeave"
  >
    <!-- BACKGROUND SLIDER -->
    <div class="absolute inset-0 h-full w-full overflow-hidden">
      <img
        v-for="(img, index) in slides"
        :key="index"
        :src="img"
        class="absolute inset-0 h-full w-full object-cover"
        :style="{
          transform: getSlideTranslate(index),
          transition: isSwiping ? 'none' : 'transform 450ms ease',
        }"
        draggable="false"
      />
    </div>

    <!-- OVERLAY -->
    <div class="absolute inset-0 bg-black/35" />

    <!-- DATE / TIME -->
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

    <!-- PREVIOUS -->
    <button
      type="button"
      class="absolute left-4 top-1/2 z-20 inline-flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
      @click.stop="handlePrevClick"
    >
      <ChevronLeft class="h-6 w-6" />
    </button>

    <!-- NEXT -->
    <button
      type="button"
      class="absolute right-4 top-1/2 z-20 inline-flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
      @click.stop="handleNextClick"
    >
      <ChevronRight class="h-6 w-6" />
    </button>

    <!-- BOTTOM CONTROLS -->
    <div class="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-5">
      <!-- CONTINUE HINT -->
      <div
        class="animate-pulse rounded-full border border-white/20 bg-black/25 px-6 py-3 text-center text-white/95 shadow-lg backdrop-blur-md"
      >
        <p
          class="text-sm font-semibold md:text-base"
          :class="currentLang === 'kh' ? 'leading-relaxed' : 'tracking-wide'"
        >
          {{ currentLang === 'kh' ? 'ចុចកន្លែងណាក៏បាន ដើម្បីបន្ត' : 'Tap anywhere to continue' }}
        </p>
      </div>

      <!-- DOTS -->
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

      <!-- LANGUAGE -->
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
          class="rounded-2xl px-7 py-4 text-sm font-semibold text-white transition md:px-8 md:py-4 md:text-base"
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
