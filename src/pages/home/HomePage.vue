<script setup lang="ts">
import HeroCarousel from '@/components/modules/home/HeroCarousel.vue'
import KioskActionPanel from '@/components/modules/home/KioskActionPanel.vue'
</script>

<template>
  <section class="flex h-full flex-col overflow-hidden">
    <!-- HERO -->
    <HeroCarousel class="shrink-0 h-[380px]" />

    <!-- GAP -->
    <div class="h-2 shrink-0"></div>

    <!-- PANEL -->
    <KioskActionPanel class="min-h-0 flex-1" />
  </section>
</template>