import { serviceDescriptions } from './serviceDescription'

export type ServiceLocaleItem = {
  name: string
  shortDescription: string
  description: string
}

export const serviceLocales = {
  en: {
    'wellness-health-screening': {
      name: 'Wellness Health Screening',
      shortDescription:
        'Preventive health checkups for early detection and overall wellness.',
      description: serviceDescriptions.en['wellness-health-screening'],
    },
    endoscopy: {
      name: 'Endoscopy',
      shortDescription:
        'Diagnostic endoscopic procedures performed with precision and care.',
      description: serviceDescriptions.en.endoscopy,
    },
    telemedicine: {
      name: 'Telemedicine',
      shortDescription:
        'Convenient remote medical consultation and follow-up care.',
      description: serviceDescriptions.en.telemedicine,
    },
    'medical-referral-evacuation': {
      name: 'Medical Referral & Evacuation',
      shortDescription:
        'Coordinated patient referral and emergency medical transfer support.',
      description: serviceDescriptions.en['medical-referral-evacuation'],
    },
    laboratory: {
      name: 'Laboratory',
      shortDescription:
        'Reliable diagnostic testing and clinical laboratory services.',
      description: serviceDescriptions.en.laboratory,
    },
    radiology: {
      name: 'Radiology',
      shortDescription:
        'Imaging services for accurate diagnosis and treatment planning.',
      description: serviceDescriptions.en.radiology,
    },
    cardiology: {
      name: 'Cardiology',
      shortDescription:
        'Heart care services for diagnosis, monitoring, and treatment.',
      description: serviceDescriptions.en.cardiology,
    },
  },

  kh: {
    'wellness-health-screening': {
      name: 'ពិនិត្យសុខភាពទូទៅ',
      shortDescription:
        'សេវាពិនិត្យសុខភាពបង្ការ ដើម្បីរកឃើញបញ្ហាសុខភាពឱ្យបានឆាប់។',
      description: serviceDescriptions.kh['wellness-health-screening'],
    },
    endoscopy: {
      name: 'ការឆ្លុះពោះវៀន',
      shortDescription:
        'ការពិនិត្យដោយឧបករណ៍ឆ្លុះ ដោយមានភាពត្រឹមត្រូវ និងសុវត្ថិភាព។',
      description: serviceDescriptions.kh.endoscopy,
    },
    telemedicine: {
      name: 'ពិគ្រោះវេជ្ជសាស្ត្រពីចម្ងាយ',
      shortDescription:
        'ពិគ្រោះជាមួយវេជ្ជបណ្ឌិតពីចម្ងាយ ងាយស្រួល និងរហ័ស។',
      description: serviceDescriptions.kh.telemedicine,
    },
    'medical-referral-evacuation': {
      name: 'បញ្ជូន និងជម្លៀសអ្នកជំងឺ',
      shortDescription:
        'សម្របសម្រួលការបញ្ជូន និងជម្លៀសអ្នកជំងឺក្នុងករណីបន្ទាន់។',
      description: serviceDescriptions.kh['medical-referral-evacuation'],
    },
    laboratory: {
      name: 'មន្ទីរពិសោធន៍',
      shortDescription:
        'សេវាវិភាគ និងតេស្តវេជ្ជសាស្ត្រដោយភាពជឿជាក់។',
      description: serviceDescriptions.kh.laboratory,
    },
    radiology: {
      name: 'ផ្នែករូបភាពវេជ្ជសាស្ត្រ',
      shortDescription:
        'សេវាថតរូបភាពសម្រាប់រោគវិនិច្ឆ័យ និងការព្យាបាល។',
      description: serviceDescriptions.kh.radiology,
    },
    cardiology: {
      name: 'បេះដូង',
      shortDescription:
        'ការពិនិត្យ និងព្យាបាលជំងឺបេះដូង និងសរសៃឈាម។',
      description: serviceDescriptions.kh.cardiology,
    },
  },
} as const