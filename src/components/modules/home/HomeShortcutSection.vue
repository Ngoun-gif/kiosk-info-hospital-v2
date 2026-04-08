<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight } from 'lucide-vue-next'
import { homeShortcuts } from '@/data/home/homeShortcuts'
</script>

<template>
  <section class="space-y-5">
    <div class="px-1">
      <p class="text-sm font-semibold uppercase tracking-[0.22em] text-[#674337]">
        Quick Access
      </p>

      <h2 class="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
        Shortcut Cards
      </h2>

      <p class="mt-3 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
        Select a section to quickly find the information you need.
      </p>
    </div>

    <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      <RouterLink
        v-for="item in homeShortcuts"
        :key="item.id"
        :to="item.to"
        class="group rounded-[28px] bg-white p-7 shadow-md ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
      >
        <div class="flex h-full flex-col">
          <div
            class="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#674337]/10 text-[#674337]"
          >
            <component :is="item.icon" class="h-7 w-7" />
          </div>

          <div class="mt-6">
            <h3 class="text-2xl font-bold text-slate-900">
              {{ item.title }}
            </h3>

            <p class="mt-3 text-base leading-7 text-slate-600">
              {{ item.description }}
            </p>
          </div>

          <div class="mt-6 flex items-center gap-2 text-sm font-semibold text-[#674337]">
            <span>Open Section</span>
            <ArrowRight class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </div>
      </RouterLink>
    </div>
  </section>
</template>