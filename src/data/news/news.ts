export type NewsItem = {
  id: number
  slug: string
  title: string
  titleKh: string
  summary: string
  summaryKh: string
  content: string
  contentKh: string
  category: string
  categoryKh: string
  date: string
  image: string
  featured?: boolean
}

export const newsItems: NewsItem[] = [
  {
    id: 1,
    slug: 'new-cardiology-services',
    title: 'New Cardiology Services Available',
    titleKh: 'សេវាជំងឺបេះដូងថ្មីបានដាក់ឱ្យប្រើប្រាស់',
    summary:
      'Our hospital has expanded cardiology services with modern diagnostic support and specialist care.',
    summaryKh:
      'មន្ទីរពេទ្យរបស់យើងបានពង្រីកសេវាជំងឺបេះដូង ជាមួយនឹងការគាំទ្រវិនិច្ឆ័យទំនើប និងការថែទាំពីគ្រូពេទ្យឯកទេស។',
    content:
      'Our hospital is pleased to introduce expanded cardiology services for patients who require heart screening, consultation, diagnosis, and follow-up care. With improved equipment and experienced specialists, patients can now access more complete cardiovascular care in a comfortable and professional environment.',
    contentKh:
      'មន្ទីរពេទ្យរបស់យើងមានសេចក្តីរីករាយក្នុងការដាក់ឱ្យប្រើប្រាស់សេវាជំងឺបេះដូងដែលបានពង្រីក សម្រាប់អ្នកជំងឺដែលត្រូវការការពិនិត្យបេះដូង ការពិគ្រោះយោបល់ ការវិនិច្ឆ័យ និងការតាមដានបន្ទាប់។ ដោយមានឧបករណ៍កាន់តែទំនើប និងគ្រូពេទ្យឯកទេសមានបទពិសោធន៍ អ្នកជំងឺអាចទទួលបានការថែទាំបេះដូងកាន់តែពេញលេញក្នុងបរិយាកាសមានផាសុខភាព និងវិជ្ជាជីវៈ។',
    category: 'Hospital Update',
    categoryKh: 'ព័ត៌មានថ្មីពីមន្ទីរពេទ្យ',
    date: '12 Mar 2026',
    image: new URL('@/assets/images/news/1.png', import.meta.url).href,
    featured: true,
  },
  {
    id: 2,
    slug: 'health-check-promotion',
    title: 'Special Health Check Promotion',
    titleKh: 'កម្មវិធីពិនិត្យសុខភាពពិសេស',
    summary:
      'Patients can now access selected health screening packages through our special promotion period.',
    summaryKh:
      'អ្នកជំងឺអាចទទួលបានកញ្ចប់ពិនិត្យសុខភាពជ្រើសរើស តាមរយៈកម្មវិធីពិសេសរបស់យើង។',
    content:
      'To encourage preventive care, our hospital is offering a special health check promotion for selected screening packages. This program is designed to help patients monitor their health early and conveniently with guidance from our medical team.',
    contentKh:
      'ដើម្បីលើកទឹកចិត្តការថែទាំបង្ការ មន្ទីរពេទ្យរបស់យើងកំពុងផ្តល់កម្មវិធីពិសេសសម្រាប់កញ្ចប់ពិនិត្យសុខភាពជ្រើសរើស។ កម្មវិធីនេះត្រូវបានរៀបចំឡើង ដើម្បីជួយឱ្យអ្នកជំងឺតាមដានសុខភាពបានមុនពេល និងយ៉ាងងាយស្រួល ជាមួយនឹងការណែនាំពីក្រុមគ្រូពេទ្យរបស់យើង។',
    category: 'Promotion',
    categoryKh: 'កម្មវិធីពិសេស',
    date: '20 Mar 2026',
    image: new URL('@/assets/images/news/2.png', import.meta.url).href,
  },
  {
    id: 3,
    slug: 'international-patient-support',
    title: 'Improved Support for International Patients',
    titleKh: 'ការគាំទ្រកាន់តែប្រសើរសម្រាប់អ្នកជំងឺអន្តរជាតិ',
    summary:
      'Our hospital continues to improve referral, transfer, and communication support for international patients.',
    summaryKh:
      'មន្ទីរពេទ្យរបស់យើងបន្តពង្រឹងការគាំទ្រផ្នែកបញ្ជូន ផ្ទេរ និងទំនាក់ទំនង សម្រាប់អ្នកជំងឺអន្តរជាតិ។',
    content:
      'International patients and families can now benefit from improved support services, including clearer communication, referral assistance, and transfer coordination. Our hospital remains committed to making healthcare access easier and more convenient for patients from abroad.',
    contentKh:
      'អ្នកជំងឺអន្តរជាតិ និងគ្រួសាររបស់ពួកគេ អាចទទួលបានសេវាគាំទ្រដែលប្រសើរឡើង រួមមានការទំនាក់ទំនងកាន់តែច្បាស់ ការជួយសម្រួលការបញ្ជូន និងការសម្របសម្រួលការផ្ទេរ។ មន្ទីរពេទ្យរបស់យើងបន្តប្តេជ្ញាធ្វើឱ្យការចូលប្រើសេវាសុខភាពកាន់តែងាយស្រួល និងមានភាពងាយស្រួលសម្រាប់អ្នកជំងឺមកពីបរទេស។',
    category: 'Patient Service',
    categoryKh: 'សេវាអ្នកជំងឺ',
    date: '02 Apr 2026',
    image: new URL('@/assets/images/news/3.png', import.meta.url).href,
  },
  {
    id: 4,
    slug: 'new-pediatric-consultation-room',
    title: 'New Pediatric Consultation Room Opened',
    titleKh: 'បន្ទប់ពិគ្រោះជំងឺកុមារថ្មីបានបើកដំណើរការ',
    summary:
      'A new consultation room for children has been opened to provide a more comfortable environment for young patients and families.',
    summaryKh:
      'បន្ទប់ពិគ្រោះថ្មីសម្រាប់កុមារត្រូវបានបើកដំណើរការ ដើម្បីផ្តល់បរិយាកាសកាន់តែមានផាសុខភាពសម្រាប់កុមារ និងគ្រួសារ។',
    content:
      'Our hospital has opened a new pediatric consultation room designed to improve comfort, privacy, and convenience for children and their families. The room supports pediatric checkups, follow-up visits, and routine consultations in a friendly setting.',
    contentKh:
      'មន្ទីរពេទ្យរបស់យើងបានបើកបន្ទប់ពិគ្រោះជំងឺកុមារថ្មី ដែលត្រូវបានរៀបចំឡើងដើម្បីបង្កើនភាពមានផាសុខភាព ភាពឯកជន និងភាពងាយស្រួលសម្រាប់កុមារ និងគ្រួសារ។ បន្ទប់នេះគាំទ្រការពិនិត្យកុមារ ការតាមដានបន្ទាប់ និងការពិគ្រោះទូទៅក្នុងបរិយាកាសមិត្តភាព។',
    category: 'Facility Update',
    categoryKh: 'ព័ត៌មានអំពីបរិក្ខារ',
    date: '08 Apr 2026',
    image: new URL('@/assets/images/news/4.png', import.meta.url).href,
  },
  {
    id: 5,
    slug: 'extended-laboratory-hours',
    title: 'Extended Laboratory Service Hours',
    titleKh: 'ម៉ោងសេវាកម្មមន្ទីរពិសោធន៍ត្រូវបានពង្រីក',
    summary:
      'Laboratory services are now available for longer hours to better support patient schedules and same-day testing needs.',
    summaryKh:
      'ម៉ោងសេវាកម្មមន្ទីរពិសោធន៍ឥឡូវត្រូវបានពង្រីក ដើម្បីគាំទ្រកាលវិភាគអ្នកជំងឺ និងតម្រូវការធ្វើតេស្តក្នុងថ្ងៃតែមួយ។',
    content:
      'To better serve patients, our laboratory department now operates with extended service hours. This improvement helps patients complete blood tests, sample collection, and routine examinations more conveniently before or after appointments.',
    contentKh:
      'ដើម្បីបម្រើអ្នកជំងឺឱ្យកាន់តែប្រសើរ ផ្នែកមន្ទីរពិសោធន៍របស់យើងឥឡូវដំណើរការជាមួយម៉ោងសេវាកម្មដែលបានពង្រីក។ ការកែលម្អនេះជួយឱ្យអ្នកជំងឺអាចបំពេញការធ្វើតេស្តឈាម ការយកសំណាក និងការពិនិត្យទូទៅបានយ៉ាងងាយស្រួល មុនឬបន្ទាប់ពីការណាត់ជួប។',
    category: 'Service Update',
    categoryKh: 'ព័ត៌មានអាប់ដេតសេវាកម្ម',
    date: '15 Apr 2026',
    image: new URL('@/assets/images/news/5.png', import.meta.url).href,
  },
  {
    id: 6,
    slug: 'women-health-awareness-week',
    title: 'Women’s Health Awareness Week',
    titleKh: 'សប្ដាហ៍យល់ដឹងអំពីសុខភាពស្ត្រី',
    summary:
      'The hospital is promoting women’s health awareness with consultations, screening information, and educational support.',
    summaryKh:
      'មន្ទីរពេទ្យកំពុងលើកកម្ពស់ការយល់ដឹងអំពីសុខភាពស្ត្រី តាមរយៈការពិគ្រោះ ព័ត៌មានអំពីការត្រួតពិនិត្យ និងការគាំទ្រផ្នែកអប់រំ។',
    content:
      'As part of Women’s Health Awareness Week, our hospital is sharing educational information and encouraging regular health screening. Patients can receive guidance from our medical team on prevention, checkups, and early monitoring for common health concerns.',
    contentKh:
      'ក្នុងឱកាសសប្ដាហ៍យល់ដឹងអំពីសុខភាពស្ត្រី មន្ទីរពេទ្យរបស់យើងកំពុងចែករំលែកព័ត៌មានផ្នែកអប់រំ និងលើកទឹកចិត្តឱ្យមានការត្រួតពិនិត្យសុខភាពជាប្រចាំ។ អ្នកជំងឺអាចទទួលបានការណែនាំពីក្រុមគ្រូពេទ្យអំពីការបង្ការ ការពិនិត្យ និងការតាមដានដំបូងសម្រាប់បញ្ហាសុខភាពទូទៅ។',
    category: 'Health Campaign',
    categoryKh: 'យុទ្ធនាការសុខភាព',
    date: '22 Apr 2026',
    image: new URL('@/assets/images/news/6.png', import.meta.url).href,
  },
  {
    id: 7,
    slug: 'new-radiology-equipment-installed',
    title: 'New Radiology Equipment Installed',
    titleKh: 'ឧបករណ៍រូបភាពវេជ្ជសាស្ត្រថ្មីត្រូវបានដំឡើង',
    summary:
      'Our radiology unit has been upgraded with new equipment to support clearer imaging and more efficient examinations.',
    summaryKh:
      'ផ្នែករូបភាពវេជ្ជសាស្ត្ររបស់យើងត្រូវបានធ្វើបច្ចុប្បន្នភាពជាមួយឧបករណ៍ថ្មី ដើម្បីគាំទ្រការថតរូបកាន់តែច្បាស់ និងការពិនិត្យកាន់តែមានប្រសិទ្ធភាព។',
    content:
      'The hospital has installed new radiology equipment to improve imaging quality and workflow efficiency. This upgrade supports doctors in diagnosis and helps patients receive examinations in a smoother and more timely manner.',
    contentKh:
      'មន្ទីរពេទ្យបានដំឡើងឧបករណ៍រូបភាពវេជ្ជសាស្ត្រថ្មី ដើម្បីបង្កើនគុណភាពរូបភាព និងប្រសិទ្ធភាពក្នុងការងារ។ ការកែលម្អនេះជួយគ្រូពេទ្យក្នុងការវិនិច្ឆ័យ និងជួយឱ្យអ្នកជំងឺទទួលបានការពិនិត្យយ៉ាងរលូន និងទាន់ពេលវេលាជាងមុន។',
    category: 'Technology Update',
    categoryKh: 'ព័ត៌មានបច្ចេកវិទ្យា',
    date: '28 Apr 2026',
    image: new URL('@/assets/images/news/7.png', import.meta.url).href,
  },
  {
    id: 8,
    slug: 'doctor-appointment-support-improved',
    title: 'Doctor Appointment Support Improved',
    titleKh: 'ការគាំទ្រសម្រាប់ការណាត់ជួបគ្រូពេទ្យត្រូវបានកែលម្អ',
    summary:
      'Patients can now receive clearer appointment guidance and faster assistance from our hospital support team.',
    summaryKh:
      'អ្នកជំងឺឥឡូវអាចទទួលបានការណែនាំច្បាស់ជាងមុនអំពីការណាត់ជួប និងជំនួយរហ័សជាងមុនពីក្រុមគាំទ្ររបស់មន្ទីរពេទ្យ។',
    content:
      'Our hospital has improved appointment support services to make scheduling and follow-up easier for patients. With better coordination and communication, patients can now access doctor appointment information more clearly and conveniently.',
    contentKh:
      'មន្ទីរពេទ្យរបស់យើងបានកែលម្អសេវាគាំទ្រការណាត់ជួប ដើម្បីធ្វើឱ្យការកំណត់ពេល និងការតាមដានបន្ទាប់កាន់តែងាយស្រួលសម្រាប់អ្នកជំងឺ។ ដោយមានការសម្របសម្រួល និងទំនាក់ទំនងកាន់តែប្រសើរ អ្នកជំងឺឥឡូវអាចទទួលបានព័ត៌មានអំពីការណាត់ជួបគ្រូពេទ្យយ៉ាងច្បាស់ និងងាយស្រួលជាងមុន។',
    category: 'Patient Service',
    categoryKh: 'សេវាអ្នកជំងឺ',
    date: '05 May 2026',
    image: new URL('@/assets/images/news/8.png', import.meta.url).href,
  },
  {
    id: 9,
    slug: 'emergency-response-training',
    title: 'Emergency Response Training Conducted',
    titleKh: 'ការបណ្តុះបណ្តាលឆ្លើយតបគ្រាអាសន្នត្រូវបានអនុវត្ត',
    summary:
      'Hospital staff participated in emergency response training to strengthen coordination, safety, and patient care readiness.',
    summaryKh:
      'បុគ្គលិកមន្ទីរពេទ្យបានចូលរួមបណ្តុះបណ្តាលឆ្លើយតបគ្រាអាសន្ន ដើម្បីពង្រឹងការសម្របសម្រួល សុវត្ថិភាព និងភាពត្រៀមខ្លួនក្នុងការថែទាំអ្នកជំងឺ។',
    content:
      'A hospital-wide emergency response training session was conducted to improve readiness and teamwork in urgent situations. The training focused on patient safety, staff coordination, and proper response procedures during emergency events.',
    contentKh:
      'វគ្គបណ្តុះបណ្តាលឆ្លើយតបគ្រាអាសន្នទូទាំងមន្ទីរពេទ្យត្រូវបានអនុវត្ត ដើម្បីបង្កើនភាពត្រៀមខ្លួន និងការងារជាក្រុមក្នុងស្ថានភាពបន្ទាន់។ ការបណ្តុះបណ្តាលនេះផ្តោតលើសុវត្ថិភាពអ្នកជំងឺ ការសម្របសម្រួលរវាងបុគ្គលិក និងនីតិវិធីឆ្លើយតបត្រឹមត្រូវក្នុងពេលមានហេតុការណ៍អាសន្ន។',
    category: 'Hospital Activity',
    categoryKh: 'សកម្មភាពមន្ទីរពេទ្យ',
    date: '11 May 2026',
    image: new URL('@/assets/images/news/9.png', import.meta.url).href,
  },
  {
    id: 10,
    slug: 'community-health-education-session',
    title: 'Community Health Education Session',
    titleKh: 'វគ្គអប់រំសុខភាពសហគមន៍',
    summary:
      'Our medical team held a health education session to share practical guidance on prevention and healthy daily habits.',
    summaryKh:
      'ក្រុមគ្រូពេទ្យរបស់យើងបានរៀបចំវគ្គអប់រំសុខភាព ដើម្បីចែករំលែកការណែនាំអំពីការបង្ការ និងទម្លាប់រស់នៅប្រចាំថ្ងៃដែលមានសុខភាពល្អ។',
    content:
      'The hospital recently organized a community health education session focused on prevention, early awareness, and healthy lifestyle practices. Participants received practical guidance from healthcare professionals on maintaining better health in daily life.',
    contentKh:
      'មន្ទីរពេទ្យបានរៀបចំវគ្គអប់រំសុខភាពសហគមន៍មួយថ្មីៗនេះ ដែលផ្តោតលើការបង្ការ ការយល់ដឹងដំបូង និងការអនុវត្តរបៀបរស់នៅដែលមានសុខភាពល្អ។ អ្នកចូលរួមទទួលបានការណែនាំជាក់ស្តែងពីអ្នកជំនាញសុខាភិបាលអំពីការថែរក្សាសុខភាពឱ្យកាន់តែប្រសើរនៅក្នុងជីវិតប្រចាំថ្ងៃ។',
    category: 'Community Outreach',
    categoryKh: 'សកម្មភាពសហគមន៍',
    date: '18 May 2026',
    image: new URL('@/assets/images/news/10.png', import.meta.url).href,
  },
]