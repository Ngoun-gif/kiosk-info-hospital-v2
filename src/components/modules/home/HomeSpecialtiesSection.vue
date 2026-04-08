<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight, Stethoscope } from 'lucide-vue-next'
import { homeSpecialties } from '@/data/home/homeSpecialties'
</script>

<template>
  <section class="space-y-5">
    <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <div class="flex items-center gap-2 text-[#674337]">
          <Stethoscope class="h-5 w-5" />
          <p class="text-sm font-semibold uppercase tracking-[0.22em]">
            Departments / Specialties
          </p>
        </div>

        <h2 class="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
          Explore Our Specialties
        </h2>

        <p class="mt-3 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
          Discover key medical departments and specialties designed to provide
          professional, modern, and patient-focused healthcare services.
        </p>
      </div>

      <RouterLink
        to="/departments"
        class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#674337] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
      >
        <span>View All Specialties</span>
        <ArrowRight class="h-4 w-4" />
      </RouterLink>
    </div>

    <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      <RouterLink
        v-for="item in homeSpecialties"
        :key="item.id"
        :to="item.to"
        class="group rounded-[28px] bg-white p-6 shadow-md ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
      >
        <div
          class="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#674337]/10 text-[#674337]"
        >
          <component :is="item.icon" class="h-7 w-7" />
        </div>

        <h3 class="mt-5 text-xl font-bold text-slate-900">
          {{ item.title }}
        </h3>

        <p class="mt-3 text-sm leading-7 text-slate-600">
          {{ item.description }}
        </p>

        <div class="mt-5 flex items-center gap-2 text-sm font-semibold text-[#674337]">
          <span>Learn More</span>
          <ArrowRight class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </RouterLink>
    </div>
  </section>
</template>