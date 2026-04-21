<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useI18n } from '@/composables/useI18n'

/* card fill images */
import servicesCover from '@/assets/images/menu/1.png'
import specialtiesCover from '@/assets/images/menu/2.png'
import doctorsCover from '@/assets/images/menu/3.png'
import locationCover from '@/assets/images/menu/5.png'
import emergencyCover from '@/assets/images/menu/6.png'
import contactCover from '@/assets/images/menu/7.png'
import newsCover from '@/assets/images/menu/8.png'

type TranslationKey =
  | 'services'
  | 'specialties'
  | 'doctorsNav'
  | 'appointments'
  | 'emergency'
  | 'location'
  | 'contact'
  | 'news'

type ActionItem = {
  titleKey: TranslationKey
  coverImage: string
  route: string
}

const router = useRouter()
const { t, currentLang } = useI18n()

const actions: ActionItem[] = [
  { titleKey: 'services', coverImage: servicesCover, route: '/services' },
  { titleKey: 'specialties', coverImage: specialtiesCover, route: '/specialties' },
  { titleKey: 'doctorsNav', coverImage: doctorsCover, route: '/doctors' },

  { titleKey: 'emergency', coverImage: emergencyCover, route: '/emergency' },
  { titleKey: 'contact', coverImage: contactCover, route: '/contact' },
  { titleKey: 'location', coverImage: locationCover, route: '/location' },
  { titleKey: 'news', coverImage: newsCover, route: '/news' }, // ✅ last card
]

function goTo(route: string) {
  router.push(route)
}
</script>

<template>
  <section
    class="flex h-full w-full"
    :class="currentLang === 'kh' ? 'font-khmer' : ''"
  >
    <div
      class="relative flex h-full w-full flex-1 overflow-hidden rounded-[5px] bg-white text-[#674337] shadow-lg ring-1 ring-black/5"
    >
      <div class="relative z-10 flex h-full w-full flex-col px-5 py-5 md:px-6 md:py-6">

        <!-- Header -->
        <div class="shrink-0 text-center">
          <h2
            class="mt-2 text-3xl font-extrabold leading-tight md:text-5xl"
            :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
          >
            {{ t('hospitalInfoTitle') }}
          </h2>

          <p
            class="mt-2 text-xs leading-5 text-gray-600 md:text-sm"
            :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
          >
            {{ t('hospitalInfoDescription') }}
          </p>
        </div>

        <!-- Grid -->
        <div class="mt-4 grid min-h-0 flex-1 grid-cols-2 auto-rows-fr gap-3">
          <button
            v-for="(item, index) in actions"
            :key="item.titleKey"
            type="button"
            :class="[
              'group relative flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white px-3 py-3 text-center shadow-md transition duration-200 active:scale-[0.96] hover:-translate-y-0.5 hover:shadow-lg',
              index === actions.length - 1 && actions.length % 2 !== 0
                ? 'col-span-2 flex justify-center'
                : ''
            ]"
            @click="goTo(item.route)"
          >
            <!-- underline -->
            <div class="absolute bottom-0 left-0 h-[7px] w-full bg-[#674337]" />

            <!-- content wrapper -->
            <div
              :class="index === actions.length - 1 && actions.length % 2 !== 0
                ? 'w-1/2 mx-auto h-full flex flex-col'
                : 'h-full flex flex-col'"
            >
              <h3
                class="shrink-0 text-center text-lg font-bold leading-tight tracking-wide text-[#674337] md:text-3xl"
                :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
              >
                {{ t(item.titleKey) }}
              </h3>

              <div
                class="relative mt-2 min-h-0 flex-1 overflow-hidden rounded-lg border border-gray-200 bg-gray-50"
              >
                <img
                  :src="item.coverImage"
                  :alt="String(t(item.titleKey))"
                  class="h-full w-full object-cover object-center transition duration-300 group-hover:scale-105"
                />

                <div class="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/20" />
              </div>
            </div>
          </button>
        </div>

      </div>
    </div>
  </section>
</template>
