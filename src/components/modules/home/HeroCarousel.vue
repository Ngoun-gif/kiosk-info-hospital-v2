<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { heroSlides, type HeroSlide } from '@/data/home/heroSlides'
import { useI18n } from '@/composables/useI18n'
import { messages } from '@/locales'

type TranslationKey = keyof typeof messages.en

const props = defineProps<{
  disableDrag?: boolean
}>()

const { t, currentLang } = useI18n()

const AUTO_DELAY = 4500
const SWIPE_THRESHOLD = 40

const autoplayTimer = ref<number | null>(null)
const imageErrors = ref<Record<number, boolean>>({})

const defaultSlide: HeroSlide = {
  id: 0,
  title: 'hero1Title',
  subtitle: 'hero1Subtitle',
  description: 'hero1Description',
  image: '',
  buttonText: 'hero1Button',
  buttonLink: '',
}

const safeSlides = computed<HeroSlide[]>(() => {
  return heroSlides.length ? heroSlides : [defaultSlide]
})

const current = ref(0)
const offsetX = ref(0)
const isDragging = ref(false)
const isSwiping = ref(false)
const hasDragged = ref(false)

const startX = ref(0)
const currentX = ref(0)

function handleImageError(index: number) {
  imageErrors.value[index] = true
}

function nextSlide() {
  if (safeSlides.value.length <= 1) return
  current.value = (current.value + 1) % safeSlides.value.length
}

function prevSlide() {
  if (safeSlides.value.length <= 1) return
  current.value = (current.value - 1 + safeSlides.value.length) % safeSlides.value.length
}

function goToSlide(index: number) {
  current.value = index
  restartAutoplay()
}

function startAutoplay() {
  stopAutoplay()

  if (safeSlides.value.length > 1) {
    autoplayTimer.value = window.setInterval(() => {
      nextSlide()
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

function isInteractiveTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  return !!target.closest('button, a, input, textarea, select, [role="button"]')
}

/* swipe / drag */
function beginDrag(x: number) {
  if (props.disableDrag || safeSlides.value.length <= 1) return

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
    nextSlide()
    hasDragged.value = true
  } else if (diffX >= SWIPE_THRESHOLD) {
    prevSlide()
    hasDragged.value = true
  }

  offsetX.value = 0
  isDragging.value = false
  isSwiping.value = false
  restartAutoplay()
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

function onMouseLeave() {
  if (isDragging.value) {
    endDrag()
  }
}

function handlePrevClick() {
  prevSlide()
  restartAutoplay()
}

function handleNextClick() {
  nextSlide()
  restartAutoplay()
}

function handleButtonClick(event: MouseEvent) {
  if (hasDragged.value) {
    event.preventDefault()
    event.stopPropagation()
    hasDragged.value = false
    return
  }

  restartAutoplay()
}

function getSlideTranslate(index: number) {
  const lastIndex = safeSlides.value.length - 1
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

  return `translateX(calc(${relative * 100}% + ${dragOffset}px))`
}

function getSlideZIndex(index: number) {
  const lastIndex = safeSlides.value.length - 1
  const isCurrent = index === current.value
  const isNext = (current.value === lastIndex && index === 0) || index === current.value + 1
  const isPrev = (current.value === 0 && index === lastIndex) || index === current.value - 1

  if (isCurrent) return 3
  if (isDragging.value && (isNext || isPrev)) return 2
  return 1
}

onMounted(() => {
  startAutoplay()
  window.addEventListener('mousemove', onMouseMove)
  window.addEventListener('mouseup', onMouseUp)
})

onBeforeUnmount(() => {
  stopAutoplay()
  window.removeEventListener('mousemove', onMouseMove)
  window.removeEventListener('mouseup', onMouseUp)
})
</script>

<template>
  <section
    class="hero-carousel relative select-none overflow-hidden rounded-[5px] bg-white shadow-lg ring-1 ring-slate-200"
    :class="currentLang === 'kh' ? 'font-khmer' : ''"
    :style="currentLang === 'kh' ? { fontFamily: '\'Kantumruy Pro\', sans-serif' } : {}"
    @mouseenter="pauseAutoplay"
    @mouseleave="resumeAutoplay"
  >
    <div
      class="hero-carousel-track relative h-[30vh] min-h-[220px] max-h-[360px] w-full overflow-hidden"
      @touchstart="onTouchStart"
      @touchmove.prevent="onTouchMove"
      @touchend="onTouchEnd"
      @touchcancel="onTouchCancel"
      @mousedown="onMouseDown"
      @mouseleave="onMouseLeave"
    >
      <div
        v-for="(slide, index) in safeSlides"
        :key="slide.id"
        class="absolute inset-0 h-full w-full bg-slate-200"
        :style="{
          transform: getSlideTranslate(index),
          transition: isSwiping ? 'none' : 'transform 450ms ease',
          zIndex: getSlideZIndex(index),
        }"
      >
        <img
          v-if="slide.image && !imageErrors[index]"
          :src="slide.image"
          :alt="t(slide.title as TranslationKey)"
          class="pointer-events-none absolute inset-0 h-full w-full object-cover"
          draggable="false"
          loading="eager"
          decoding="async"
          @dragstart.prevent
          @error="handleImageError(index)"
        />

        <div
          v-else
          class="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-[#5a382d] via-[#674337] to-[#5a382d]"
        >
          <div class="px-6 text-center text-white">
            <p
              class="text-sm text-white/70"
              :class="
                currentLang === 'kh'
                  ? 'normal-case tracking-normal leading-relaxed'
                  : 'uppercase tracking-[0.2em]'
              "
            >
              Image unavailable
            </p>

            <h3
              class="mt-2 text-2xl font-bold"
              :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
            >
              {{ t(slide.title as TranslationKey) }}
            </h3>
          </div>
        </div>

        <div class="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-black/15" />
        <div
          class="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
        />

        <div class="relative z-10 flex h-full items-end px-6 py-7 md:px-10 md:py-10">
          <div class="max-w-[720px]">
            <p
              v-if="slide.subtitle"
              class="inline-flex rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm"
              :class="
                currentLang === 'kh'
                  ? 'normal-case tracking-normal leading-relaxed'
                  : 'uppercase tracking-[0.22em]'
              "
            >
              {{ t(slide.subtitle as TranslationKey) }}
            </p>

            <div class="mt-7 flex flex-wrap items-center gap-4">
              <RouterLink
                v-if="slide.buttonLink"
                :to="slide.buttonLink"
                class="rounded-2xl bg-white px-7 py-4 text-sm font-semibold text-slate-900 shadow-md transition hover:-translate-y-0.5 hover:shadow-xl md:px-8 md:py-4 md:text-base"
                @click="handleButtonClick"
              >
                {{ t((slide.buttonText || 'learnMore') as TranslationKey) }}
              </RouterLink>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        class="absolute left-4 top-1/2 z-20 inline-flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
        @click.stop="handlePrevClick"
      >
        <ChevronLeft class="h-6 w-6" />
      </button>

      <button
        type="button"
        class="absolute right-4 top-1/2 z-20 inline-flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
        @click.stop="handleNextClick"
      >
        <ChevronRight class="h-6 w-6" />
      </button>

      <div class="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        <button
          v-for="(slide, index) in safeSlides"
          :key="slide.id"
          type="button"
          class="h-2.5 rounded-full transition-all duration-300"
          :class="index === current ? 'w-8 bg-white' : 'w-2.5 bg-white/50 hover:bg-white/70'"
          @click.stop="goToSlide(index)"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-carousel {
  overscroll-behavior-x: contain;
}

.hero-carousel,
.hero-carousel * {
  -webkit-user-drag: none;
  user-select: none;
}

.hero-carousel-track {
  touch-action: none;
}
</style>
