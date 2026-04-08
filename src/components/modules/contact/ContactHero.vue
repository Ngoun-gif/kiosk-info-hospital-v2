<script setup lang="ts">
import { heroSlide } from '@/data/contact/heroSlide'

const heroImage = heroSlide[0]?.image || ''
</script>

<template>
  <section
    class="relative overflow-hidden rounded-[5px] shadow-lg ring-1 ring-slate-200"
  >
    <img
      :src="heroImage"
      alt="Contact Hero"
      class="h-[380px] w-full object-cover"
    />
  </section>
</template>