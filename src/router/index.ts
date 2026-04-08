import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '@/pages/home/HomePage.vue'

// Services
import ServicePage from '@/pages/service/ServicePage.vue'
import ServiceDetailPage from '@/pages/service/ServiceDetailPage.vue'

// Specialties
import SpecialtiesPage from '@/pages/specialty/SpecialtiesPage.vue'
import SpecialtyDetailPage from '@/pages/specialty/SpecialtyDetailPage.vue'
// Splash
import SplashPage from '@/pages/splash/splashPage.vue'

import DoctorPage from '@/pages/doctor/DoctorPage.vue'
import DoctorDetailPage from '@/pages/doctor/DoctorPageDetail.vue'

import AppointmentPage from '@/pages/appointment/AppointmentPage.vue'
import AppointmentDetailPage from '@/pages/appointment/AppointmentPageDetail.vue'

import EmergencyPage from '@/pages/emergency/EmergencyPage.vue'
import EmergencyPageDetail from '@/pages/emergency/EmergencyPageDetail.vue'

import LocationPage from '@/pages/location/LocationPage.vue'

import ContactPage from '@/pages/contact/ContactPage.vue'

import NewsPage from '@/pages/news/NewsPage.vue'

import NewsDetailPage from '@/pages/news/NewsDetailPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'splash',
      component: SplashPage,
    },
    {
      path: '/home',
      name: 'home',
      component: HomePage,
    },

    // Services
    {
      path: '/services',
      name: 'services',
      component: ServicePage,
    },
    {
      path: '/services/:slug',
      name: 'service-detail',
      component: ServiceDetailPage,
    },

    // Specialties
    {
      path: '/specialties',
      name: 'specialties',
      component: SpecialtiesPage,
    },
    {
      path: '/specialties/:slug',
      name: 'specialty-detail',
      component: SpecialtyDetailPage,
    },

    // Specialties
    {
      path: '/doctors',
      name: 'doctors',
      component: DoctorPage,
    },
    {
      path: '/doctors/:slug',
      name: 'doctor-detail',
      component: DoctorDetailPage,
    },

    // Specialties
    {
      path: '/appointments',
      name: 'appointments',
      component: AppointmentPage,
    },
    {
      path: '/appointments/:slug',
      name: 'appointment-detail',
      component: AppointmentDetailPage,
    },
    {
      path: '/emergency',
      name: 'emergency',
      component: EmergencyPage,
    },
    {
      path: '/emergency/:slug',
      name: 'emergency-detail',
      component: EmergencyPageDetail,
    },
    {
      path: '/location',
      name: 'location',
      component: LocationPage,
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactPage,
    },

    {
      path: '/news',
      name: 'news',
      component: NewsPage,
    },

    {
      path: '/news/:slug',
      name: 'news-detail',
      component: NewsDetailPage,
    },
  ],
})

export default router
