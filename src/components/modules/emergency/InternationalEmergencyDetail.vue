<script setup lang="ts">
import { Phone, Plane, Building2, ShieldCheck } from 'lucide-vue-next'
import {
  internationalContacts,
  internationalServices,
} from '@/data/emergency/emergencies'
import { useI18n } from '@/composables/useI18n'

const { currentLang } = useI18n()

function isKhmer() {
  return currentLang.value === 'kh'
}

function getText(en: string, kh: string) {
  return isKhmer() ? kh : en
}

function getServiceIcon(index: number) {
  switch (index) {
    case 0: return Building2
    case 1: return Plane
    case 2: return ShieldCheck
    default: return Plane
  }
}
</script>

<template>
  <section class="rounded-[28px] bg-white p-6 shadow-md ring-1 ring-slate-200">

    <!-- TITLE -->
    <h2 class="text-2xl font-bold text-slate-900">
      {{ getText('International Referral & Transfer', 'បញ្ជូនទៅក្រៅប្រទេស') }}
    </h2>

    <!-- CONTACTS -->
    <div class="mt-6 grid gap-6 md:grid-cols-2">
      <div
        v-for="item in internationalContacts"
        :key="item.id"
        class="rounded-[24px] border border-slate-200 p-5"
      >
        <Phone class="h-6 w-6 text-sky-700" />

        <h3 class="mt-3 text-xl font-bold text-sky-700">
          {{ item.phone }}
        </h3>

        <p class="mt-2 text-sm text-slate-600">
          {{ getText(item.description, item.descriptionKh) }}
        </p>
      </div>
    </div>

    <!-- SERVICES -->
    <div class="mt-8 grid gap-6 md:grid-cols-3">
      <div
        v-for="(item, index) in internationalServices"
        :key="item.id"
        class="rounded-[24px] border border-slate-200 p-5"
      >
        <component :is="getServiceIcon(index)" class="h-6 w-6 text-sky-700" />

        <h4 class="mt-3 font-bold text-slate-900">
          {{ getText(item.title, item.titleKh) }}
        </h4>

        <p class="mt-2 text-sm text-slate-600">
          {{ getText(item.description, item.descriptionKh) }}
        </p>
      </div>
    </div>

    <!-- INFO NOTE -->
    <div class="mt-8 rounded-[24px] bg-sky-50 border border-sky-200 p-5">
      <p class="text-sm text-slate-700">
        {{
          getText(
            'Our team supports international patient transfer, referral, and coordination with hospitals across Asia.',
            'ក្រុមការងារយើងគាំទ្រការផ្ទេរអ្នកជំងឺ និងសម្របសម្រួលជាមួយមន្ទីរពេទ្យនៅអាស៊ី។'
          )
        }}
      </p>
    </div>

  </section>
</template>