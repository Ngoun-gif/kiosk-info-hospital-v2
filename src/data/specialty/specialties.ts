// src/data/specialty/specialties.ts

import cardiovascularImage from '@/assets/images/specialties/cardiovascular.png'
import colorectalGeneralSurgeryImage from '@/assets/images/specialties/colorectal&general-surgery.png'
import dermatologyImage from '@/assets/images/specialties/dermatology.png'
import familyMedicineImage from '@/assets/images/specialties/family-medical.png'
import handSurgeryImage from '@/assets/images/specialties/hand-surgery.png'
import nephrologyImage from '@/assets/images/specialties/nephrology.png'
import oncologyImage from '@/assets/images/specialties/oncology.png'
import orthopaedicSurgeryImage from '@/assets/images/specialties/orthopaedic-surgery.png'
import respiratoryImage from '@/assets/images/specialties/respiratory.png'
import rheumatologyImage from '@/assets/images/specialties/rheumatology.png'
import urologyImage from '@/assets/images/specialties/urology.png'
import generalSurgeryImage from '@/assets/images/specialties/general-surgery.jpg'

/*
  👉 TEMP images (replace later with real ones if needed)
*/
import gastroenterologyImage from '@/assets/images/specialties/respiratory.png'
import neurosurgeryImage from '@/assets/images/specialties/orthopaedic-surgery.png'
import entImage from '@/assets/images/specialties/respiratory.png'
import aestheticMedicineImage from '@/assets/images/specialties/dermatology.png'
import plasticSurgeryImage from '@/assets/images/specialties/general-surgery.jpg'
import endocrinologyImage from '@/assets/images/specialties/nephrology.png'

import { specialtyLocales } from '@/locales/specialty'
import { specialtyDescriptionLocales } from '@/locales/specialtyDescription'

const specialtyEn = specialtyLocales.en
const specialtyDescriptionEn = specialtyDescriptionLocales.en

export type SpecialtyItem = {
  id: number
  slug: string
  name: string
  shortDescription: string
  description: string
  image: string
}

export const specialties: SpecialtyItem[] = [
  {
    id: 1,
    slug: 'cardiovascular',
    name: specialtyEn.cardiovascular,
    shortDescription: specialtyEn.cardiovascularShort,
    description: specialtyDescriptionEn.cardiovascularDescription,
    image: cardiovascularImage,
  },
  {
    id: 2,
    slug: 'colorectal-general-surgery',
    name: specialtyEn.colorectalGeneralSurgery,
    shortDescription: specialtyEn.colorectalGeneralSurgeryShort,
    description: specialtyDescriptionEn.colorectalGeneralSurgeryDescription,
    image: colorectalGeneralSurgeryImage,
  },
  {
    id: 3,
    slug: 'dermatology',
    name: specialtyEn.dermatology,
    shortDescription: specialtyEn.dermatologyShort,
    description: specialtyDescriptionEn.dermatologyDescription,
    image: dermatologyImage,
  },
  {
    id: 4,
    slug: 'family-medicine',
    name: specialtyEn.familyMedicine,
    shortDescription: specialtyEn.familyMedicineShort,
    description: specialtyDescriptionEn.familyMedicineDescription,
    image: familyMedicineImage,
  },
  {
    id: 5,
    slug: 'hand-surgery',
    name: specialtyEn.handSurgery,
    shortDescription: specialtyEn.handSurgeryShort,
    description: specialtyDescriptionEn.handSurgeryDescription,
    image: handSurgeryImage,
  },
  {
    id: 6,
    slug: 'nephrology',
    name: specialtyEn.nephrology,
    shortDescription: specialtyEn.nephrologyShort,
    description: specialtyDescriptionEn.nephrologyDescription,
    image: nephrologyImage,
  },
  {
    id: 7,
    slug: 'oncology',
    name: specialtyEn.oncology,
    shortDescription: specialtyEn.oncologyShort,
    description: specialtyDescriptionEn.oncologyDescription,
    image: oncologyImage,
  },
  {
    id: 8,
    slug: 'orthopaedic-surgery',
    name: specialtyEn.orthopaedicSurgery,
    shortDescription: specialtyEn.orthopaedicSurgeryShort,
    description: specialtyDescriptionEn.orthopaedicSurgeryDescription,
    image: orthopaedicSurgeryImage,
  },
  {
    id: 9,
    slug: 'respiratory',
    name: specialtyEn.respiratory,
    shortDescription: specialtyEn.respiratoryShort,
    description: specialtyDescriptionEn.respiratoryDescription,
    image: respiratoryImage,
  },
  {
    id: 10,
    slug: 'rheumatology',
    name: specialtyEn.rheumatology,
    shortDescription: specialtyEn.rheumatologyShort,
    description: specialtyDescriptionEn.rheumatologyDescription,
    image: rheumatologyImage,
  },
  {
    id: 11,
    slug: 'urology',
    name: specialtyEn.urology,
    shortDescription: specialtyEn.urologyShort,
    description: specialtyDescriptionEn.urologyDescription,
    image: urologyImage,
  },
  {
    id: 12,
    slug: 'general-surgery',
    name: specialtyEn.generalSurgery,
    shortDescription: specialtyEn.generalSurgeryShort,
    description: specialtyDescriptionEn.generalSurgeryDescription,
    image: generalSurgeryImage,
  },

  /* ===== NEW SPECIALTIES ===== */


]
