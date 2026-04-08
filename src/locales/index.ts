// src/locales/index.ts
import { doctorLocales } from './doctor'
import { serviceLocales } from './service'
import { specialtyLocales } from './specialty'
import { specialtyDescriptionLocales } from './specialtyDescription'

export const messages = {
  en: {
    doctors: doctorLocales.en,
    serviceItems: serviceLocales.en,
    ...specialtyLocales.en,
    ...specialtyDescriptionLocales.en,

    servicesPageLabel: 'Service Directory',
    servicesPageTitle: 'Our Services',
    servicesPageDescription:
      'Explore the healthcare services available for diagnosis, treatment, prevention, and patient support.',
    serviceViewDetails: 'View Details',
    serviceTypeLabel: 'Service',
    serviceBadge: 'Healthcare Service',
    noServicesFound: 'No services found',
    noServicesFoundDescription: 'Try searching with a different keyword.',
    backToServices: 'Back to Services',

    hospitalHealthcare: 'Hospital Healthcare',
    hospitalInfoTitle: 'Explore Hospital Information',
    hospitalInfoDescription:
      'Choose a quick action below to find doctors, explore services, navigate the hospital, or get assistance quickly.',
    touchToContinue: 'Touch a section to continue',

    services: 'Services',
    servicesSubtitle: 'Explore care & support',

    specialties: 'Specialties',
    specialtiesSubtitle:
      'Explore our medical specialties designed to provide expert care across a wide range of health needs.',

    doctorsNav: 'Doctors',
    doctorsSubtitle: 'Find doctors & specialists',

    appointments: 'Appointments',
    appointmentsSubtitle: 'Schedules & booking info',

    location: 'Location',
    locationSubtitle: 'Navigate the hospital',

    emergency: 'Emergency',
    emergencySubtitle: 'Urgent help & ER details',

    contact: 'Contact',
    contactSubtitle: 'Reception & information',

    news: 'News',
    newsSubtitle: 'Latest updates & activities',

    hospitalTagline: 'Hospital Information Kiosk',
    headerWelcome: 'Welcome to',
    headerDescription:
      'Find services, specialties, and doctors and hospital information.',
    today: 'Today',
    langEnglish: 'ENGLISH',
    langKhmer: 'KHMER',

    hero1Title: 'Welcome to CA Health',
    hero1Subtitle: 'Modern Healthcare Experience',
    hero1Description:
      'Step into a bright and welcoming hospital environment designed for comfort, efficiency, and high-quality patient care.',
    hero1Button: 'Explore Services',

    hero2Title: 'Professional Medical Team',
    hero2Subtitle: 'Trusted Doctors & Specialists',
    hero2Description:
      'Our experienced team of doctors and nurses are dedicated to providing compassionate and professional healthcare services.',
    hero2Button: 'Meet Our Doctors',

    hero3Title: 'Advanced Medical Technology',
    hero3Subtitle: 'Innovation in Healthcare',
    hero3Description:
      'We use modern medical equipment and advanced technology to deliver accurate diagnosis and effective treatments.',
    hero3Button: 'View Specialties',

    hero4Title: 'Friendly Patient Services',
    hero4Subtitle: 'Care You Can Trust',
    hero4Description:
      'Our patient support team ensures a smooth and comfortable experience from registration to consultation.',
    hero4Button: 'Contact Us',

    hero5Title: 'Personalized Patient Care',
    hero5Subtitle: 'Your Health Matters',
    hero5Description:
      'We focus on building strong relationships with patients to provide personalized and attentive healthcare services.',
    hero5Button: 'Learn More',

    hero6Title: 'Visit Our Modern Facility',
    hero6Subtitle: 'Accessible & Comfortable',
    hero6Description:
      'Our hospital is designed with modern architecture and easy access to ensure a seamless visit for all patients.',
    hero6Button: 'Get Directions',

    backToHome: 'Back to Home',
    backToMain: 'Back',

    doctorsPageLabel: 'Our Doctors',
    doctorsPageTitle: 'Meet Our Medical Specialists',
    doctorsPageDescription:
      'Browse our experienced doctors across different specialties and find the right medical professional for your needs.',
    searchDoctorsPlaceholder: 'Search doctors, specialty, or skills...',
    doctorBadge: 'Doctor',
    doctorViewDetails: 'View Details',
    noDoctorsFound: 'No doctors found',
    noDoctorsFoundDescription:
      'Try another keyword to find a doctor, specialty, or skill.',
  },

  kh: {
    doctors: doctorLocales.kh,
    serviceItems: serviceLocales.kh,
    ...specialtyLocales.kh,
    ...specialtyDescriptionLocales.kh,

    servicesPageLabel: 'បញ្ជីសេវាកម្ម',
    servicesPageTitle: 'សេវាកម្មរបស់យើង',
    servicesPageDescription:
      'ស្វែងរកសេវាកម្មថែទាំសុខភាពសម្រាប់ការពិនិត្យ រោគវិនិច្ឆ័យ ការព្យាបាល ការការពារ និងការគាំទ្រអ្នកជំងឺ។',
    serviceViewDetails: 'មើលព័ត៌មានលម្អិត',
    serviceTypeLabel: 'សេវាកម្ម',
    serviceBadge: 'សេវាកម្មសុខាភិបាល',
    noServicesFound: 'មិនមានសេវាកម្មដែលត្រូវគ្នាទេ',
    noServicesFoundDescription: 'សូមសាកល្បងស្វែងរកដោយប្រើពាក្យផ្សេង។',
    backToServices: 'ត្រឡប់ទៅសេវាកម្ម',

    hospitalHealthcare: 'សេវាសុខាភិបាលមន្ទីរពេទ្យ',
    hospitalInfoTitle: 'ស្វែងរកព័ត៌មានមន្ទីរពេទ្យ',
    hospitalInfoDescription:
      'សូមជ្រើសរើសមុខងារខាងក្រោម ដើម្បីស្វែងរកវេជ្ជបណ្ឌិត ស្វែងយល់ពីសេវាកម្ម រុករកទីតាំងក្នុងមន្ទីរពេទ្យ ឬទទួលជំនួយបានយ៉ាងឆាប់រហ័ស។',
    touchToContinue: 'សូមប៉ះលើផ្នែកណាមួយដើម្បីបន្ត',

    services: 'សេវាកម្ម',
    servicesSubtitle: 'ស្វែងយល់ពីការថែទាំ និងការគាំទ្រ',

    specialties: 'ឯកទេសវេជ្ជសាស្ត្រ',
    specialtiesSubtitle: 'ផ្នែក និងជំនាញឯកទេស',

    doctorsNav: 'វេជ្ជបណ្ឌិត',
    doctorsSubtitle: 'ស្វែងរកវេជ្ជបណ្ឌិត និងអ្នកឯកទេស',

    appointments: 'ការណាត់ជួប',
    appointmentsSubtitle: 'ព័ត៌មានកាលវិភាគ និងការកក់',

    location: 'ទីតាំង / ផែនទី',
    locationSubtitle: 'រុករកទីតាំងក្នុងមន្ទីរពេទ្យ',

    emergency: 'សង្គ្រោះបន្ទាន់',
    emergencySubtitle: 'ជំនួយបន្ទាន់ និងព័ត៌មាន ER',

    contact: 'ទំនាក់ទំនង',
    contactSubtitle: 'ទទួលភ្ញៀវ និងព័ត៌មានទូទៅ',

    news: 'ព័ត៌មាន',
    newsSubtitle: 'ព័ត៌មានថ្មីៗ និងសកម្មភាព',

    hospitalTagline: 'ប្រព័ន្ធព័ត៌មានមន្ទីរពេទ្យ',
    headerWelcome: 'សូមស្វាគមន៍មកកាន់',
    headerDescription:
      'ស្វែងរកផ្នែក វេជ្ជបណ្ឌិត សេវាកម្ម និងព័ត៌មានមន្ទីរពេទ្យបានយ៉ាងងាយស្រួលតាមរយៈប្រព័ន្ធព័ត៌មាននេះ។',
    today: 'ថ្ងៃនេះ',
    langEnglish: 'ភាសាអង់គ្លេស',
    langKhmer: 'ភាសាខ្មែរ',

    hero1Title: 'សូមស្វាគមន៍មកកាន់ CA Health',
    hero1Subtitle: 'បទពិសោធន៍សុខាភិបាលទំនើប',
    hero1Description:
      'ចូលមកកាន់បរិយាកាសមន្ទីរពេទ្យដែលទំនើប ស្រស់ស្អាត និងផ្តល់ភាពងាយស្រួលសម្រាប់អ្នកជំងឺ។',
    hero1Button: 'ស្វែងរកសេវាកម្ម',

    hero2Title: 'ក្រុមវេជ្ជបណ្ឌិតជំនាញ',
    hero2Subtitle: 'វេជ្ជបណ្ឌិតដែលអាចទុកចិត្តបាន',
    hero2Description:
      'ក្រុមវេជ្ជបណ្ឌិត និងគិលានុបដ្ឋាយិកាដែលមានបទពិសោធន៍ និងផ្តល់សេវាកម្មដោយការយកចិត្តទុកដាក់។',
    hero2Button: 'ជួបវេជ្ជបណ្ឌិត',

    hero3Title: 'បច្ចេកវិទ្យាវេជ្ជសាស្ត្រទំនើប',
    hero3Subtitle: 'ភាពច្នៃប្រឌិតក្នុងសុខាភិបាល',
    hero3Description:
      'យើងប្រើប្រាស់ឧបករណ៍ទំនើបសម្រាប់ការវិនិច្ឆ័យ និងព្យាបាលដែលមានប្រសិទ្ធភាព។',
    hero3Button: 'មើលឯកទេស',

    hero4Title: 'សេវាកម្មមិត្តភាព',
    hero4Subtitle: 'ការថែទាំដែលអ្នកអាចទុកចិត្តបាន',
    hero4Description:
      'ក្រុមការងារយើងធានាថាអ្នកនឹងមានបទពិសោធន៍ល្អចាប់ពីការចុះឈ្មោះរហូតដល់ពិនិត្យព្យាបាល។',
    hero4Button: 'ទាក់ទងយើង',

    hero5Title: 'ការថែទាំផ្ទាល់ខ្លួន',
    hero5Subtitle: 'សុខភាពអ្នកសំខាន់',
    hero5Description:
      'យើងផ្តោតលើការថែទាំផ្ទាល់ខ្លួន និងទំនាក់ទំនងល្អជាមួយអ្នកជំងឺ។',
    hero5Button: 'ស្វែងយល់បន្ថែម',

    hero6Title: 'មន្ទីរពេទ្យទំនើប',
    hero6Subtitle: 'ងាយស្រួល និងមានផាសុខភាព',
    hero6Description:
      'រចនាបថទំនើប និងងាយស្រួលសម្រាប់អ្នកជំងឺទាំងអស់។',
    hero6Button: 'រកទីតាំង',

    backToHome: 'ត្រឡប់ទៅទំព័រដើម',
    backToMain: 'ត្រឡប់ក្រោយ',

    doctorsPageLabel: 'វេជ្ជបណ្ឌិតរបស់យើង',
    doctorsPageTitle: 'ជួបជាមួយអ្នកឯកទេសវេជ្ជសាស្ត្រ',
    doctorsPageDescription:
      'ស្វែងរកវេជ្ជបណ្ឌិតដែលមានបទពិសោធន៍របស់យើងតាមឯកទេសផ្សេងៗ និងជ្រើសរើសអ្នកជំនាញដែលសមស្របសម្រាប់តម្រូវការរបស់អ្នក។',
    searchDoctorsPlaceholder: 'ស្វែងរកវេជ្ជបណ្ឌិត ឯកទេស ឬជំនាញ...',
    doctorBadge: 'វេជ្ជបណ្ឌិត',
    doctorViewDetails: 'មើលព័ត៌មានលម្អិត',
    noDoctorsFound: 'មិនមានវេជ្ជបណ្ឌិតដែលត្រូវគ្នាទេ',
    noDoctorsFoundDescription:
      'សូមសាកល្បងពាក្យស្វែងរកផ្សេង ដើម្បីស្វែងរកវេជ្ជបណ្ឌិត ឯកទេស ឬជំនាញ។',
  },
} as const