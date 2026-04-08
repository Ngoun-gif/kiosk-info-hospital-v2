import wellnessImage from '@/assets/images/services/wellness-health-screening.png'
import endoscopyImage from '@/assets/images/services/endoscopy.png'
import telemedicineImage from '@/assets/images/services/telemedicine.png'
import referralImage from '@/assets/images/services/medical-referral-evacuation.png'
import laboratoryImage from '@/assets/images/services/laboratory.png'
import radiologyImage from '@/assets/images/services/radiology.png'
import cardiologyImage from '@/assets/images/services/cardiology.png'

export type ServiceSlug =
  | 'wellness-health-screening'
  | 'endoscopy'
  | 'telemedicine'
  | 'medical-referral-evacuation'
  | 'laboratory'
  | 'radiology'
  | 'cardiology'

export type ServiceItem = {
  id: number
  slug: ServiceSlug
  image: string
}

export const services: ServiceItem[] = [
  {
    id: 1,
    slug: 'wellness-health-screening',
    image: wellnessImage,
  },
  {
    id: 2,
    slug: 'endoscopy',
    image: endoscopyImage,
  },
  {
    id: 3,
    slug: 'telemedicine',
    image: telemedicineImage,
  },
  {
    id: 4,
    slug: 'medical-referral-evacuation',
    image: referralImage,
  },
  {
    id: 5,
    slug: 'laboratory',
    image: laboratoryImage,
  },
  {
    id: 6,
    slug: 'radiology',
    image: radiologyImage,
  },
  {
    id: 7,
    slug: 'cardiology',
    image: cardiologyImage,
  },
]