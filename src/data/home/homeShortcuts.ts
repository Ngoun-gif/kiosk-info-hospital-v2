import type { Component } from 'vue'
import {
  Building2,
  Stethoscope,
  HeartPulse,
  Newspaper,
  CalendarDays,
  MapPinned,
} from 'lucide-vue-next'

export type HomeShortcutItem = {
  id: number
  title: string
  description: string
  icon: Component
  to: string
}

export const homeShortcuts: HomeShortcutItem[] = [
  {
    id: 1,
    title: 'Departments',
    description: 'Browse hospital departments and specialty units.',
    icon: Building2,
    to: '/departments',
  },
  {
    id: 2,
    title: 'Doctors',
    description: 'Find doctors, specialists, and consultation information.',
    icon: Stethoscope,
    to: '/doctors',
  },
  {
    id: 3,
    title: 'Services',
    description: 'Explore medical services, care programs, and facilities.',
    icon: HeartPulse,
    to: '/services',
  },
  {
    id: 4,
    title: 'News / Announcements',
    description: 'Read the latest hospital updates and announcements.',
    icon: Newspaper,
    to: '/news',
  },
  {
    id: 5,
    title: 'Events',
    description: 'View health events, community activities, and schedules.',
    icon: CalendarDays,
    to: '/events',
  },
  {
    id: 6,
    title: 'Contact / Location',
    description: 'Get contact details, directions, and hospital location.',
    icon: MapPinned,
    to: '/contact',
  },
]