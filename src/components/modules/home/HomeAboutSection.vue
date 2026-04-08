<script setup lang="ts">
import aboutImage from '@/assets/images/about/3.jpg'
import { Check, ShieldCheck, HeartHandshake } from 'lucide-vue-next'
</script>

<template>
  <section
    class="grid items-stretch gap-8 rounded-[28px] bg-white p-8 shadow-md ring-1 ring-slate-200 lg:grid-cols-2"
  >
    <!-- LEFT IMAGE -->
    <div class="relative h-full overflow-hidden rounded-[20px]">
      <img
        :src="aboutImage"
        alt="Doctor with patient"
        class="h-full w-full object-cover"
      />
    </div>

    <!-- RIGHT CONTENT -->
    <div class="flex flex-col justify-center">
      <p class="text-sm font-semibold uppercase tracking-[0.22em] text-[#2f6f6b]">
        Who We Are
      </p>

      <h2 class="mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
        We Provide Finest Patient Care & Amenities
      </h2>

      <p class="mt-4 text-base leading-8 text-slate-600">
        Experience comprehensive healthcare where your well-being comes first.
        We are dedicated to providing professional medical services with
        compassion, modern facilities, and patient-centered care.
      </p>

      <div class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div class="flex items-center gap-2 text-sm text-slate-700">
          <Check class="h-4 w-4 text-[#2f6f6b]" />
          <span>Patient-Centered Care</span>
        </div>

        <div class="flex items-center gap-2 text-sm text-slate-700">
          <Check class="h-4 w-4 text-[#2f6f6b]" />
          <span>Modern Technology</span>
        </div>

        <div class="flex items-center gap-2 text-sm text-slate-700">
          <Check class="h-4 w-4 text-[#2f6f6b]" />
          <span>Warm Environment</span>
        </div>

        <div class="flex items-center gap-2 text-sm text-slate-700">
          <Check class="h-4 w-4 text-[#2f6f6b]" />
          <span>Professional Doctors</span>
        </div>
      </div>

      <div class="mt-6 grid gap-4 sm:grid-cols-2">
        <div class="flex gap-3 rounded-2xl bg-[#f3f7f6] p-4">
          <ShieldCheck class="h-6 w-6 shrink-0 text-[#2f6f6b]" />
          <div>
            <h4 class="text-sm font-semibold text-slate-900">
              Professional & Trustworthy
            </h4>
            <p class="mt-1 text-xs leading-6 text-slate-600">
              High medical standards and professional healthcare services.
            </p>
          </div>
        </div>

        <div class="flex gap-3 rounded-2xl bg-[#f3f7f6] p-4">
          <HeartHandshake class="h-6 w-6 shrink-0 text-[#2f6f6b]" />
          <div>
            <h4 class="text-sm font-semibold text-slate-900">
              Warm & Caring
            </h4>
            <p class="mt-1 text-xs leading-6 text-slate-600">
              Friendly and supportive care for every patient.
            </p>
          </div>
        </div>
      </div>

      <div class="mt-6 flex flex-wrap items-center gap-4">
        <button
          class="rounded-full bg-[#2f6f6b] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Explore More
        </button>

        <p class="text-sm text-slate-500">
          Need help?
          <span class="font-semibold text-[#2f6f6b]">Book Appointment</span>
        </p>
      </div>
    </div>
  </section>
</template>