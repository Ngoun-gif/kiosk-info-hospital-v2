<script setup lang="ts">
import { PhoneCall, Ambulance, Phone, MapPin, ShieldPlus, Activity, HeartPulse } from 'lucide-vue-next'
import {
  emergencyHotlines,
  emergencyLocation,
  emergencyServices,
  emergencyInstructions,
} from '@/data/emergency/emergencies'
import { useI18n } from '@/composables/useI18n'

const { currentLang } = useI18n()

function isKhmer() {
  return currentLang.value === 'kh'
}

function getText(en: string, kh: string) {
  return isKhmer() ? kh : en
}

function getHotlineIcon(icon: string) {
  switch (icon) {
    case 'phone-call': return PhoneCall
    case 'ambulance': return Ambulance
    case 'phone': return Phone
    default: return Phone
  }
}

function getServiceIcon(icon: string) {
  switch (icon) {
    case 'shield-plus': return ShieldPlus
    case 'activity': return Activity
    case 'heart-pulse': return HeartPulse
    default: return ShieldPlus
  }
}
</script>

<template>
  <section class="rounded-[28px] bg-white p-6 shadow-md ring-1 ring-slate-200">

    <!-- TITLE -->
    <h2 class="text-2xl font-bold text-slate-900">
      {{ getText('Local Emergency', 'សង្គ្រោះបន្ទាន់ក្នុងស្រុក') }}
    </h2>

    <!-- HOTLINES -->
    <div class="mt-6 grid gap-6 md:grid-cols-3">
      <div
        v-for="item in emergencyHotlines"
        :key="item.id"
        class="rounded-[24px] border p-5"
        :class="item.highlight ? 'bg-green-50 border-green-200' : 'bg-white border-slate-200'"
      >
        <component :is="getHotlineIcon(item.icon)" class="h-6 w-6 text-green-700" />

        <h3 class="mt-3 text-2xl font-bold text-green-700">
          {{ item.number }}
        </h3>

        <p class="mt-2 text-sm text-slate-600">
          {{ getText(item.description, item.descriptionKh) }}
        </p>
      </div>
    </div>

    <!-- LOCATION -->
    <div class="mt-8 rounded-[24px] border border-slate-200 p-5 bg-slate-50">
      <div class="flex items-center gap-2">
        <MapPin class="h-5 w-5 text-green-700" />
        <h3 class="font-bold text-slate-900">
          {{ getText(emergencyLocation.title, emergencyLocation.titleKh) }}
        </h3>
      </div>

      <p class="mt-2 text-sm text-slate-600">
        {{ getText(emergencyLocation.building, emergencyLocation.buildingKh) }},
        {{ getText(emergencyLocation.floor, emergencyLocation.floorKh) }}
      </p>
    </div>

    <!-- SERVICES -->
    <div class="mt-8 grid gap-6 md:grid-cols-3">
      <div
        v-for="item in emergencyServices"
        :key="item.id"
        class="rounded-[24px] border border-slate-200 p-5"
      >
        <component :is="getServiceIcon(item.icon)" class="h-6 w-6 text-green-700" />

        <h4 class="mt-3 font-bold text-slate-900">
          {{ getText(item.name, item.nameKh) }}
        </h4>

        <p class="mt-2 text-sm text-slate-600">
          {{ getText(item.description, item.descriptionKh) }}
        </p>
      </div>
    </div>

    <!-- INSTRUCTIONS -->
    <div class="mt-8">
      <h3 class="font-bold text-slate-900">
        {{ getText('Emergency Steps', 'ជំហានសង្គ្រោះបន្ទាន់') }}
      </h3>

      <ul class="mt-4 space-y-2">
        <li
          v-for="item in emergencyInstructions"
          :key="item.id"
          class="flex gap-3"
        >
          <span class="font-bold text-green-700">{{ item.id }}.</span>
          <span class="text-sm text-slate-600">
            {{ getText(item.text, item.textKh) }}
          </span>
        </li>
      </ul>
    </div>

  </section>
</template>