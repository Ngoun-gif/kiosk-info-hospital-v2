<template>
  <section
    class="relative overflow-hidden rounded-[5px] shadow-lg ring-1 ring-slate-200"
  >
    <!-- IMAGE -->
    <img
      :src="heroImage"
      alt="Service Hero"
      class="h-[380px] w-full object-cover"
    />
  </section>
</template>

<script setup lang="ts">
import { heroSlide } from '@/data/service/heroSlide'
// 👉 change this image to your service hero image
const heroImage = heroSlide[0]?.image || ''
</script>