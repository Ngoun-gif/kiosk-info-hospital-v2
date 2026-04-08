<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  Stethoscope,
  PhoneCall,
  CalendarCheck,
} from 'lucide-vue-next'

const features = [
  {
    id: 1,
    title: 'Find a Doctor',
    description:
      'Browse our medical team and find the right specialist for your needs.',
    icon: Stethoscope,
    to: '/doctors',
    action: 'View All Doctors',
  },
  {
    id: 2,
    title: '24/7 Support',
    description:
      'We are committed to delivering continuous healthcare services and support.',
    icon: PhoneCall,
    to: '/contact',
    action: 'Contact Us',
  },
  {
    id: 3,
    title: 'Book an Appointment',
    description:
      'Schedule your visit easily and get personalized healthcare support.',
    icon: CalendarCheck,
    to: '/appointments',
    action: 'Request Appointment',
  },
]
</script>

<template>
  <section class="grid gap-6 md:grid-cols-3">
    <RouterLink
      v-for="item in features"
      :key="item.id"
      :to="item.to"
      class="group rounded-[20px] bg-[#eaf3f2] p-6 text-center transition duration-300 hover:-translate-y-1 hover:shadow-md"
    >
      <!-- Icon -->
      <div
        class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#2f6f6b] shadow-sm"
      >
        <component :is="item.icon" class="h-6 w-6" />
      </div>

      <!-- Title -->
      <h3 class="mt-4 text-lg font-semibold text-slate-900">
        {{ item.title }}
      </h3>

      <!-- Description -->
      <p class="mt-2 text-sm leading-6 text-slate-600">
        {{ item.description }}
      </p>

      <!-- Action -->
      <div
        class="mt-4 text-sm font-semibold text-[#2f6f6b] transition group-hover:underline"
      >
        {{ item.action }} →
      </div>
    </RouterLink>
  </section>
</template>