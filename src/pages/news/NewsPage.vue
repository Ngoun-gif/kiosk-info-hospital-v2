<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { House, Newspaper, ArrowRight } from 'lucide-vue-next'

import NewsHero from '@/components/modules/news/NewsHero.vue'
import { useI18n } from '@/composables/useI18n'
import { newsItems } from '@/data/news/news'

const { currentLang } = useI18n()

const scrollContainer = ref<HTMLElement | null>(null)

const isUserActive = ref(false)
let activityTimer: number | null = null

function isKhmer() {
  return currentLang.value === 'kh'
}

function triggerActivity() {
  isUserActive.value = true

  if (activityTimer) {
    clearTimeout(activityTimer)
  }

  activityTimer = window.setTimeout(() => {
    isUserActive.value = false
  }, 3000)
}

function getText(en: string, kh: string) {
  return isKhmer() ? kh : en
}

const featuredNews = computed(
  () => newsItems.find((item) => item.featured) ?? newsItems[0] ?? null,
)

const otherNews = computed(() =>
  newsItems.filter((item) => item.slug !== featuredNews.value?.slug),
)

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
    :class="isKhmer() ? 'font-khmer' : ''"
  >
    <div class="shrink-0 space-y-4">
      <NewsHero />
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
              :class="isKhmer() ? 'normal-case tracking-normal' : ''"
            >
              {{ getText('News', 'ព័ត៌មាន') }}
            </p>

            <h2
              class="mt-2 text-2xl font-bold text-slate-900 md:text-3xl"
              :class="isKhmer() ? 'leading-relaxed' : ''"
            >
              {{ getText('Hospital News Overview', 'ព័ត៌មានសង្ខេបអំពីមន្ទីរពេទ្យ') }}
            </h2>

            <p
              class="mt-2 max-w-3xl text-sm leading-6 text-slate-500"
              :class="isKhmer() ? 'leading-relaxed' : ''"
            >
              {{
                getText(
                  'Stay updated with the latest hospital announcements, service updates, and patient care news.',
                  'ទទួលបានព័ត៌មានថ្មីៗអំពីសេចក្តីជូនដំណឹង ការអាប់ដេតសេវាកម្ម និងព័ត៌មានអំពីការថែទាំអ្នកជំងឺពីមន្ទីរពេទ្យ។',
                )
              }}
            </p>
          </div>

          <div
            class="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-700"
          >
            <Newspaper class="h-4 w-4" />
            {{ getText(`${newsItems.length} News Updates`, `${newsItems.length} ព័ត៌មានថ្មី`) }}
          </div>
        </div>

        <div class="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <RouterLink
            v-if="featuredNews"
            :to="`/news/${featuredNews.slug}`"
            class="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl"
            @click="triggerActivity"
          >
            <div class="relative overflow-hidden bg-[#674337] p-6 text-white">
              <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.10),transparent_30%)]" />

              <div class="absolute inset-0 opacity-10">
                <div class="grid h-full grid-cols-6">
                  <div
                    v-for="i in 48"
                    :key="`featured-news-grid-${i}`"
                    class="border border-white/20"
                  />
                </div>
              </div>

              <div class="relative flex items-start justify-between gap-4">
                <div class="max-w-xl">
                  <div
                    class="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white"
                  >
                    <Newspaper class="h-4 w-4" />
                    {{ getText(featuredNews.category, featuredNews.categoryKh) }}
                  </div>

                  <h3
                    class="mt-5 text-2xl font-bold md:text-3xl"
                    :class="isKhmer() ? 'leading-relaxed' : ''"
                  >
                    {{ getText(featuredNews.title, featuredNews.titleKh) }}
                  </h3>

                  <p
                    class="mt-3 max-w-2xl text-sm leading-6 text-white/80 md:text-base"
                    :class="isKhmer() ? 'leading-relaxed' : ''"
                  >
                    {{ getText(featuredNews.summary, featuredNews.summaryKh) }}
                  </p>
                </div>

                <div
                  class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10"
                >
                  <Newspaper class="h-7 w-7 text-white" />
                </div>
              </div>
            </div>

            <div class="p-6">
              <div class="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                <p class="text-sm text-slate-500">
                  {{ getText('Published Date', 'កាលបរិច្ឆេទផ្សាយ') }}
                </p>
                <p class="mt-2 text-lg font-semibold text-slate-900">
                  {{ featuredNews.date }}
                </p>
              </div>

              <div class="mt-5 flex items-center justify-between">
                <span
                  class="text-sm font-semibold text-green-700 transition group-hover:text-green-800"
                  :class="isKhmer() ? 'leading-relaxed' : ''"
                >
                  {{ getText('Read Full News', 'អានព័ត៌មានពេញ') }}
                </span>

                <div
                  class="flex h-10 w-10 items-center justify-center rounded-full bg-green-900/10 text-green-700 transition group-hover:bg-green-700 group-hover:text-white"
                >
                  <ArrowRight class="h-5 w-5" />
                </div>
              </div>
            </div>
          </RouterLink>

          <div class="grid grid-cols-1 gap-4">
            <RouterLink
              v-for="item in otherNews"
              :key="item.id"
              :to="`/news/${item.slug}`"
              class="group overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              @click="triggerActivity"
            >
              <div class="relative overflow-hidden bg-[#674337] p-5 text-white">
                <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.10),transparent_30%)]" />

                <div class="absolute inset-0 opacity-10">
                  <div class="grid h-full grid-cols-6">
                    <div
                      v-for="i in 48"
                      :key="`news-card-${item.id}-grid-${i}`"
                      class="border border-white/20"
                    />
                  </div>
                </div>

                <div class="relative flex items-start justify-between gap-4">
                  <div class="max-w-xl min-w-0">
                    <div
                      class="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white"
                    >
                      <Newspaper class="h-3.5 w-3.5" />
                      {{ getText(item.category, item.categoryKh) }}
                    </div>

                    <h3
                      class="mt-4 text-lg font-bold"
                      :class="isKhmer() ? 'leading-relaxed' : ''"
                    >
                      {{ getText(item.title, item.titleKh) }}
                    </h3>

                    <p
                      class="mt-2 text-sm leading-6 text-white/80"
                      :class="isKhmer() ? 'leading-relaxed' : ''"
                    >
                      {{ getText(item.summary, item.summaryKh) }}
                    </p>
                  </div>

                  <div
                    class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10"
                  >
                    <Newspaper class="h-5 w-5 text-white" />
                  </div>
                </div>
              </div>

              <div class="p-5">
                <div class="rounded-[18px] border border-slate-200 bg-slate-50 p-4">
                  <p class="text-sm text-slate-500">
                    {{ getText('Published Date', 'កាលបរិច្ឆេទផ្សាយ') }}
                  </p>
                  <p class="mt-2 text-base font-semibold text-slate-900">
                    {{ item.date }}
                  </p>
                </div>

                <div class="mt-4 flex items-center justify-between">
                  <span
                    class="text-sm font-semibold text-green-700 transition group-hover:text-green-800"
                    :class="isKhmer() ? 'leading-relaxed' : ''"
                  >
                    {{ getText('Read Full News', 'អានព័ត៌មានពេញ') }}
                  </span>

                  <div
                    class="flex h-10 w-10 items-center justify-center rounded-full bg-green-900/10 text-green-700 transition group-hover:bg-green-700 group-hover:text-white"
                  >
                    <ArrowRight class="h-5 w-5" />
                  </div>
                </div>
              </div>
            </RouterLink>
          </div>
        </div>
      </section>
    </div>

    <div class="pointer-events-none absolute bottom-6 left-1/2 z-30 -translate-x-1/2">
      <RouterLink
        to="/home"
        class="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-green-700 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-green-800"
        :class="isUserActive ? 'opacity-100 scale-100' : 'opacity-80 scale-95'"
      >
        <House class="h-5 w-5" />
        {{ getText('Back to Home', 'ត្រឡប់ទៅដើម') }}
      </RouterLink>
    </div>
  </section>
</template>