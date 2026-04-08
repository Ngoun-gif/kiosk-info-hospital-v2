<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useI18n } from '@/composables/useI18n'

/* images */
import servicesImg from '@/assets/icons/menu/1.png'
import specialtiesImg from '@/assets/icons/menu/2.png'
import doctorsImg from '@/assets/icons/menu/3.png'
import appointmentsImg from '@/assets/icons/menu/4.png'
import locationImg from '@/assets/icons/menu/5.png'
import emergencyImg from '@/assets/icons/menu/6.png'
import contactImg from '@/assets/icons/menu/contact.png'
import newsImg from '@/assets/icons/menu/news.png'

type TranslationKey =
  | 'services'
  | 'specialties'
  | 'doctorsNav'
  | 'appointments'
  | 'location'
  | 'emergency'
  | 'contact'
  | 'news'

type ActionItem = {
  titleKey: TranslationKey
  image: string
  route: string
}

const router = useRouter()
const { t, currentLang } = useI18n()

const actions: ActionItem[] = [
  { titleKey: 'services', image: servicesImg, route: '/services' },
  { titleKey: 'specialties', image: specialtiesImg, route: '/specialties' },
  { titleKey: 'doctorsNav', image: doctorsImg, route: '/doctors' },
  { titleKey: 'appointments', image: appointmentsImg, route: '/appointments' },
  { titleKey: 'location', image: locationImg, route: '/location' },
  { titleKey: 'emergency', image: emergencyImg, route: '/emergency' },
  { titleKey: 'contact', image: contactImg, route: '/contact' },
  { titleKey: 'news', image: newsImg, route: '/news' },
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
      class="relative flex h-full w-full flex-1 overflow-hidden rounded-[5px] bg-gradient-to-br from-[#5a382d] via-[#674337] to-[#3e261f] shadow-lg ring-1 ring-white/10"
    >
      <!-- background grid -->
      <div class="absolute inset-0 opacity-10">
        <div class="grid h-full grid-cols-6">
          <div v-for="i in 48" :key="i" class="border border-white/20" />
        </div>
      </div>

      <!-- overlays -->
      <div class="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/20" />
      <div class="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/5" />

      <!-- content -->
      <div class="relative z-10 flex h-full w-full flex-col px-5 py-5 text-white md:px-6 md:py-6">
        <!-- header -->
        <div class="shrink-0 text-center">
          
          <h2
            class="mt-2 text-3xl font-extrabold leading-tight md:text-5xl"
            :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
          >
            {{ t('hospitalInfoTitle') }}
          </h2>

          <p
            class="mt-2 text-xs leading-5 text-white/80 md:text-sm"
            :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
          >
            {{ t('hospitalInfoDescription') }}
          </p>
        </div>

        <!-- grid -->
        <div class="mt-4 grid min-h-0 flex-1 grid-cols-2 grid-rows-4 gap-3">
          <button
            v-for="item in actions"
            :key="item.titleKey"
            type="button"
            class="group relative flex h-full min-h-0 flex-col items-center justify-between overflow-hidden 
            rounded-xl border border-white/20 
            bg-gradient-to-br from-[#8b5e4c] via-[#674337] to-[#2b1a14] 
            px-5 py-5 text-center 
            shadow-[0_0_25px_rgba(255,255,255,0.15)] 
            ring-1 ring-white/10 
            transition duration-300 
            hover:shadow-[0_0_35px_rgba(255,255,255,0.35)] 
            hover:border-white/40 
            hover:-translate-y-1 
            active:scale-[0.96]"
            @click="goTo(item.route)"
          >
            <!-- glow -->
            <div class="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/15 opacity-90" />

            <div class="relative z-10 flex h-full w-full flex-col items-center justify-between">
              <!-- title -->
              <h3
                 class="text-xl font-bold md:text-3xl leading-tight tracking-wide"
                :class="currentLang === 'kh' ? 'leading-relaxed' : ''"
              >
                {{ t(item.titleKey) }}
              </h3>

              <div class="flex-1" />

              <!-- image -->
              <div class="flex items-center justify-center">
                <img
                  :src="item.image"
                  :alt="String(t(item.titleKey))"
                  class="h-20 w-20 object-contain transition-transform duration-200 group-hover:scale-110 md:h-40 md:w-40"
                />
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>