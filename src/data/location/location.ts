export type LocationInfo = {
  title: string
  titleKh: string
  description: string
  descriptionKh: string
  address: string
  addressKh: string
  phone: string
  email: string
  workingHours: string
  workingHoursKh: string
  mapEmbedUrl: string
}

export const locationInfo: LocationInfo = {
  title: 'Our Location',
  titleKh: 'ទីតាំងរបស់យើង',

  description:
    'Visit our hospital for quality healthcare services in a modern and comfortable environment.',
  descriptionKh:
    'សូមមកកាន់មន្ទីរពេទ្យរបស់យើង ដើម្បីទទួលបានសេវាសុខភាពដែលមានគុណភាព ក្នុងបរិយាកាសទំនើប និងមានផាសុខភាព។',

  address: '123 Health Street, Phnom Penh, Cambodia',
  addressKh: 'ផ្លូវសុខភាព ១២៣ ភ្នំពេញ ប្រទេសកម្ពុជា',

  phone: '+855 23 123 456',
  email: 'info@hospital.com',

  workingHours: 'Mon - Sun: 24 Hours',
  workingHoursKh: 'ចន្ទ - អាទិត្យ: បើក ២៤ ម៉ោង',

  mapEmbedUrl: 'https://www.google.com/maps?q=Phnom+Penh&output=embed',
}