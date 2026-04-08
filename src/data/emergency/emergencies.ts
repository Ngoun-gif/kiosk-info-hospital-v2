// ==============================
// TYPES
// ==============================

export type EmergencyOverviewItem = {
  slug: 'local' | 'international'
  title: string
  titleKh: string
  description: string
  descriptionKh: string
  badge: string
  badgeKh: string
  primaryInfo: string
  secondaryInfo: string
  icon: string
}

export type EmergencyHotline = {
  id: number
  title: string
  titleKh: string
  number: string
  description: string
  descriptionKh: string
  icon: string
  highlight?: boolean
}

export type EmergencyLocation = {
  title: string
  titleKh: string
  building: string
  buildingKh: string
  floor: string
  floorKh: string
  room: string
  entrance: string
  entranceKh: string
  note: string
  noteKh: string
}

export type EmergencyServiceInfo = {
  id: number
  slug: string
  name: string
  nameKh: string
  description: string
  descriptionKh: string
  availability: string
  availabilityKh: string
  icon: string
}

export type EmergencyInstruction = {
  id: number
  text: string
  textKh: string
}

export type InternationalEmergencyContact = {
  id: number
  title: string
  titleKh: string
  phone: string
  description: string
  descriptionKh: string
}

export type InternationalEmergencyService = {
  id: number
  title: string
  titleKh: string
  description: string
  descriptionKh: string
}

// ==============================
// OVERVIEW (EmergencyPage)
// ==============================

export const emergencyOverview: EmergencyOverviewItem[] = [
  {
    slug: 'local',
    title: 'Local Emergency',
    titleKh: 'សង្គ្រោះបន្ទាន់ក្នុងស្រុក',
    description: 'Immediate help for urgent and life-threatening situations.',
    descriptionKh: 'ជំនួយភ្លាមៗសម្រាប់ស្ថានភាពបន្ទាន់ និងគ្រោះថ្នាក់ដល់ជីវិត។',
    badge: '24/7 Available',
    badgeKh: 'បើក ២៤/៧',
    primaryInfo: '119',
    secondaryInfo: 'Emergency Room ER-01',
    icon: 'shield-plus',
  },
  {
    slug: 'international',
    title: 'International Referral & Transfer',
    titleKh: 'បញ្ជូន និងផ្ទេរអ្នកជំងឺទៅក្រៅប្រទេស',
    description: 'Support for cross-border medical referral and evacuation.',
    descriptionKh: 'ជំនួយសម្រាប់ការបញ្ជូន និងផ្ទេរអ្នកជំងឺទៅក្រៅប្រទេស។',
    badge: 'Coordination Support',
    badgeKh: 'សេវាសម្របសម្រួល',
    primaryInfo: '+855 23 888 999',
    secondaryInfo: 'Asia Medical Network',
    icon: 'plane',
  },
]

// ==============================
// LOCAL EMERGENCY (Detail Page)
// ==============================

export const emergencyHotlines: EmergencyHotline[] = [
  {
    id: 1,
    title: 'Emergency Hotline',
    titleKh: 'លេខសង្គ្រោះបន្ទាន់',
    number: '119',
    description: 'Call immediately for urgent medical assistance.',
    descriptionKh: 'សូមទូរស័ព្ទភ្លាមៗ សម្រាប់ជំនួយវេជ្ជសាស្ត្របន្ទាន់។',
    icon: 'phone-call',
    highlight: true,
  },
  {
    id: 2,
    title: 'Ambulance Service',
    titleKh: 'សេវារថយន្តសង្គ្រោះ',
    number: '115',
    description: 'Request ambulance transport for emergency patients.',
    descriptionKh: 'ស្នើសុំរថយន្តសង្គ្រោះសម្រាប់អ្នកជំងឺបន្ទាន់។',
    icon: 'ambulance',
    highlight: true,
  },
  {
    id: 3,
    title: 'Hospital Main Line',
    titleKh: 'លេខទំនាក់ទំនងមន្ទីរពេទ្យ',
    number: '023 456 789',
    description: 'General hospital support and coordination.',
    descriptionKh: 'ការគាំទ្រទូទៅ និងការសម្របសម្រួល។',
    icon: 'phone',
  },
]

export const emergencyLocation: EmergencyLocation = {
  title: 'Emergency Location',
  titleKh: 'ទីតាំងសង្គ្រោះបន្ទាន់',
  building: 'Main Building',
  buildingKh: 'អគារចម្បង',
  floor: 'Ground Floor',
  floorKh: 'ជាន់ផ្ទាល់ដី',
  room: 'ER-01',
  entrance: 'Emergency Entrance',
  entranceKh: 'ច្រកចូលសង្គ្រោះបន្ទាន់',
  note: 'Please go directly to the emergency entrance for urgent cases.',
  noteKh: 'សូមទៅកាន់ច្រកចូលសង្គ្រោះបន្ទាន់ដោយផ្ទាល់។',
}

export const emergencyServices: EmergencyServiceInfo[] = [
  {
    id: 1,
    slug: 'emergency-department',
    name: 'Emergency Department',
    nameKh: 'ផ្នែកសង្គ្រោះបន្ទាន់',
    description: 'Immediate care for life-threatening conditions.',
    descriptionKh: 'ថែទាំភ្លាមៗសម្រាប់ស្ថានភាពគ្រោះថ្នាក់។',
    availability: '24 Hours',
    availabilityKh: '២៤ ម៉ោង',
    icon: 'shield-plus',
  },
  {
    id: 2,
    slug: 'trauma-care',
    name: 'Trauma Care',
    nameKh: 'ផ្នែករបួសធ្ងន់',
    description: 'Support for severe injuries and accidents.',
    descriptionKh: 'សម្រាប់របួសធ្ងន់ និងគ្រោះថ្នាក់។',
    availability: '24/7',
    availabilityKh: '២៤/៧',
    icon: 'activity',
  },
  {
    id: 3,
    slug: 'icu',
    name: 'ICU',
    nameKh: 'ICU',
    description: 'Critical monitoring and life support.',
    descriptionKh: 'តាមដាន និងថែទាំជំងឺធ្ងន់។',
    availability: '24/7',
    availabilityKh: '២៤/៧',
    icon: 'heart-pulse',
  },
]

export const emergencyInstructions: EmergencyInstruction[] = [
  {
    id: 1,
    text: 'Call emergency hotline immediately.',
    textKh: 'សូមហៅលេខសង្គ្រោះបន្ទាន់ភ្លាមៗ។',
  },
  {
    id: 2,
    text: 'Go to emergency entrance.',
    textKh: 'ទៅកាន់ច្រកសង្គ្រោះបន្ទាន់។',
  },
  {
    id: 3,
    text: 'Inform staff clearly.',
    textKh: 'ជូនដំណឹងបុគ្គលិកឲ្យច្បាស់។',
  },
]

// ==============================
// INTERNATIONAL EMERGENCY
// ==============================

export const internationalContacts: InternationalEmergencyContact[] = [
  {
    id: 1,
    title: 'International Support Center',
    titleKh: 'មជ្ឈមណ្ឌលគាំទ្រអន្តរជាតិ',
    phone: '+855 23 888 999',
    description: 'Coordination for overseas treatment.',
    descriptionKh: 'សម្រាប់ការព្យាបាលក្រៅប្រទេស។',
  },
  {
    id: 2,
    title: 'Medical Evacuation',
    titleKh: 'ផ្ទេរអ្នកជំងឺ',
    phone: '+855 23 777 888',
    description: 'Emergency transfer to other countries.',
    descriptionKh: 'ផ្ទេរអ្នកជំងឺទៅក្រៅប្រទេស។',
  },
]

export const internationalServices: InternationalEmergencyService[] = [
  {
    id: 1,
    title: 'Hospital Referral',
    titleKh: 'បញ្ជូនទៅមន្ទីរពេទ្យ',
    description: 'Referral to partner hospitals in Asia.',
    descriptionKh: 'បញ្ជូនទៅមន្ទីរពេទ្យដៃគូ។',
  },
  {
    id: 2,
    title: 'Air Ambulance',
    titleKh: 'យន្តហោះសង្គ្រោះ',
    description: 'Air transfer service.',
    descriptionKh: 'សេវាយន្តហោះសង្គ្រោះ។',
  },
  {
    id: 3,
    title: 'Insurance Support',
    titleKh: 'ជំនួយធានារ៉ាប់រង',
    description: 'Help with documents and approval.',
    descriptionKh: 'ជួយឯកសារ និងការអនុម័ត។',
  },
]