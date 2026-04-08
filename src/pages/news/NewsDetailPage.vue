<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { House, Newspaper, ArrowLeft, CalendarDays } from 'lucide-vue-next'

import { newsItems } from '@/data/news/news'
import { useI18n } from '@/composables/useI18n'

const route = useRoute()
const { currentLang } = useI18n()

const newsItem = computed(() =>
  newsItems.find((item) => item.slug === route.params.slug) ?? null,
)

const relatedNews = computed(() => {
  if (!newsItem.value) return []

  return newsItems
    .filter((item) => item.slug !== newsItem.value?.slug)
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

function isKhmer() {
  return currentLang.value === 'kh'
}

function getText(en: string, kh: string) {
  return isKhmer() ? kh : en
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
    v-if="newsItem"
    class="relative space-y-8 pb-28"
    :class="isKhmer() ? 'font-khmer' : ''"
  >
    <section class="flex items-center justify-between">
      <RouterLink
        to="/home"
        class="inline-flex items-center gap-2 rounded-full bg-[#674337] px-5 py-3 text-sm font-semibold text-white shadow transition hover:opacity-95"
      >
        <House class="h-4 w-4" />
        {{ getText('Back to Home', 'ត្រឡប់ទៅដើម') }}
      </RouterLink>
    </section>

    <section
      class="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#5a382d] via-[#674337] to-[#5a382d] p-6 text-white shadow-lg ring-1 ring-white/10"
    >
      <div class="absolute inset-0 opacity-10">
        <div class="grid h-full grid-cols-6">
          <div
            v-for="i in 48"
            :key="i"
            class="border border-white/20"
          />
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
            <Newspaper class="h-4 w-4" />
            {{ getText(newsItem.category, newsItem.categoryKh) }}
          </div>

          <h1
            class="mt-5 text-3xl font-bold leading-tight md:text-5xl"
            :class="isKhmer() ? 'leading-relaxed' : ''"
          >
            {{ getText(newsItem.title, newsItem.titleKh) }}
          </h1>

          <p
            class="mt-4 max-w-2xl text-sm leading-7 text-white/80 md:text-base"
            :class="isKhmer() ? 'leading-relaxed' : ''"
          >
            {{ getText(newsItem.summary, newsItem.summaryKh) }}
          </p>

          <div class="mt-5 inline-flex items-center gap-2 text-sm text-white/85">
            <CalendarDays class="h-4 w-4" />
            {{ newsItem.date }}
          </div>
        </div>

        <div class="relative min-h-[280px] overflow-hidden rounded-[20px] lg:min-h-full">
          <img
            :src="newsItem.image"
            :alt="getText(newsItem.title, newsItem.titleKh)"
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
          :class="isKhmer() ? 'normal-case tracking-normal' : ''"
        >
          {{ getText('News Detail', 'ព័ត៌មានលម្អិត') }}
        </p>

        <h2
          class="mt-2 text-2xl font-bold text-slate-900"
          :class="isKhmer() ? 'leading-relaxed' : ''"
        >
          {{ getText(newsItem.title, newsItem.titleKh) }}
        </h2>

        <p
          class="mt-4 text-sm leading-7 text-slate-600 md:text-base"
          :class="isKhmer() ? 'leading-relaxed' : ''"
        >
          {{ getText(newsItem.content, newsItem.contentKh) }}
        </p>
      </article>

      <aside class="space-y-6">
        <section class="rounded-[28px] bg-white p-6 shadow-md ring-1 ring-slate-200">
          <p
            class="text-sm font-semibold uppercase tracking-[0.2em] text-[#674337]"
            :class="isKhmer() ? 'normal-case tracking-normal' : ''"
          >
            {{ getText('Related News', 'ព័ត៌មានពាក់ព័ន្ធ') }}
          </p>

          <div class="mt-4 space-y-4">
            <RouterLink
              v-for="item in relatedNews"
              :key="item.id"
              :to="`/news/${item.slug}`"
              class="block rounded-[18px] border border-slate-200 p-4 transition hover:border-[#674337]/30 hover:bg-slate-50"
            >
              <h3
                class="font-semibold text-slate-900"
                :class="isKhmer() ? 'leading-relaxed' : ''"
              >
                {{ getText(item.title, item.titleKh) }}
              </h3>

              <p
                class="mt-1 text-sm text-slate-500"
                :class="isKhmer() ? 'leading-relaxed' : ''"
              >
                {{ getText(item.summary, item.summaryKh) }}
              </p>

              <div class="mt-3 inline-flex items-center gap-2 text-xs font-medium text-[#674337]">
                <CalendarDays class="h-3.5 w-3.5" />
                {{ item.date }}
              </div>
            </RouterLink>
          </div>
        </section>
      </aside>
    </section>

    <div class="pointer-events-none fixed bottom-6 left-1/2 z-40 -translate-x-1/2">
      <RouterLink
        to="/news"
        class="pointer-events-auto mt-6 inline-flex items-center gap-2 rounded-full bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
        :class="isUserActive ? 'opacity-95' : 'opacity-100'"
      >
        <ArrowLeft class="h-5 w-5" />
        {{ getText('Back to News', 'ត្រឡប់ទៅព័ត៌មាន') }}
      </RouterLink>
    </div>
  </section>

  <section
    v-else
    class="rounded-[28px] bg-white px-6 py-16 text-center shadow-md ring-1 ring-slate-200"
    :class="isKhmer() ? 'font-khmer' : ''"
  >
    <h2 class="text-2xl font-bold text-slate-900">
      {{ getText('News not found', 'រកមិនឃើញព័ត៌មាន') }}
    </h2>

    <p class="mt-3 text-sm text-slate-500">
      {{ getText('The news article you are looking for is not available.', 'ព័ត៌មានដែលអ្នកកំពុងស្វែងរកមិនមានទេ។') }}
    </p>

    <RouterLink
      to="/news"
      class="pointer-events-auto mt-6 inline-flex items-center gap-2 rounded-full bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
    >
      <House class="h-4 w-4" />
      {{ getText('Back to News', 'ត្រឡប់ទៅព័ត៌មាន') }}
    </RouterLink>
  </section>
</template>