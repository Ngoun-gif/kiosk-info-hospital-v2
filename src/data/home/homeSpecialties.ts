import type { Component } from 'vue'
import {
  HeartPulse,
  Scissors,
  Sparkles,
  HousePlus,
  Brain,
  Baby,
  Bone,
  Eye,
} from 'lucide-vue-next'

export type HomeSpecialtyItem = {
  id: number
  title: string
  description: string
  icon: Component
  to: string
}

export const homeSpecialties: HomeSpecialtyItem[] = [
  {
    id: 1,
    title: 'Cardiology',
    description:
      'Heart care, cardiovascular checkups, diagnosis, and treatment for heart-related conditions.',
    icon: HeartPulse,
    to: '/departments/cardiology',
  },
  {
    id: 2,
    title: 'Surgery',
    description:
      'General and specialized surgical care supported by modern facilities and experienced teams.',
    icon: Scissors,
    to: '/departments/surgery',
  },
  {
    id: 3,
    title: 'Dermatology',
    description:
      'Skin, hair, and nail care including consultations, treatments, and preventive support.',
    icon: Sparkles,
    to: '/departments/dermatology',
  },
  {
    id: 4,
    title: 'Family Medicine',
    description:
      'Primary care for individuals and families, including routine checkups and long-term health support.',
    icon: HousePlus,
    to: '/departments/family-medicine',
  },
  {
    id: 5,
    title: 'Neurology',
    description:
      'Care for brain, nerve, and neurological conditions with focused medical evaluation and treatment.',
    icon: Brain,
    to: '/departments/neurology',
  },
  {
    id: 6,
    title: 'Pediatrics',
    description:
      'Compassionate healthcare services for infants, children, and adolescents in a friendly environment.',
    icon: Baby,
    to: '/departments/pediatrics',
  },
  {
    id: 7,
    title: 'Orthopedics',
    description:
      'Bone, joint, and musculoskeletal care for injuries, recovery, and mobility improvement.',
    icon: Bone,
    to: '/departments/orthopedics',
  },
  {
    id: 8,
    title: 'Ophthalmology',
    description:
      'Eye care services including vision assessments, consultations, and treatment support.',
    icon: Eye,
    to: '/departments/ophthalmology',
  },
]