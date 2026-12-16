export interface NavLinkItem {
  href: string
  label: string
  className?: string
}

export type TrustIconVariant = 'experience' | 'deliveries' | 'rating'

export interface TrustCardItem {
  id: string
  variantClass: 'trust-card-rose' | 'trust-card-mint' | 'trust-card-lavender'
  icon: TrustIconVariant
  metric: string
  line?: string
  subline?: string
  starsLabel?: string
  ratingLine?: string
}

export type CareIconVariant =
  | 'pregnancy'
  | 'laparoscopy'
  | 'fibroid'
  | 'ovarian'
  | 'reproductive'
  | 'mtp'

export interface CareAreaItem {
  num: string
  title: string
  description: string
  procedures: string[]
  themeClass:
    | 'care-pink'
    | 'care-mint'
    | 'care-lavender'
    | 'care-yellow'
    | 'care-blue'
    | 'care-peach'
  icon: CareIconVariant
}

export type FaqIconVariant =
  | 'book'
  | 'location'
  | 'timings'
  | 'records'
  | 'timeSlot'
  | 'confirm'

export interface FaqItem {
  id: string
  question: string
  answer: string
  icon: FaqIconVariant
}

export const CLINIC_INFO = {
  doctorName: 'Dr. Anchal Goel',
  roleLabel: "WOMEN'S HEALTH SPECIALIST",
  specialty: 'Obstetrics & Gynaecology',
  credentialsShort: 'MBBS, MS, DNB',
  credentialsBullets: 'MBBS · MS · DNB',
  hospital: 'Sarvodaya Hospital, Mathura',
  hospitalShort: 'Sarvodaya Hospital',
  location: 'Mathura, Uttar Pradesh',
  opdDays: 'Monday – Friday',
  opdHours: '10:00 AM – 5:00 PM',
  opdSummary: 'OPD Timings: Mon – Fri, 10:00 AM – 5:00 PM',
  opdSummaryShort: 'Mon – Fri, 10:00 AM – 5:00 PM',
} as const

export const WHATSAPP_APPOINTMENT_URL =
  'https://wa.me/917351009747?text=Hello%2C%20I%20would%20like%20to%20request%20an%20appointment%20with%20Dr.%20Anchal%20Goel.'

export const WHATSAPP_BASE_URL = 'https://wa.me/917351009747'

export const INSTAGRAM_URL = 'https://www.instagram.com/anchal0401/'

export const NAV_LINKS: NavLinkItem[] = [
  { href: '#hero', label: 'Home', className: 'nav-home' },
  { href: '#about', label: 'The Doctor' },
  { href: '#care', label: 'Specialities' },
  { href: '#faq', label: 'FAQs' },
]

export const TRUST_CARDS: TrustCardItem[] = [
  {
    id: 'experience',
    variantClass: 'trust-card-rose',
    icon: 'experience',
    metric: '15+',
    line: 'Years of Clinical Experience',
    subline: "Across Women's Healthcare",
  },
  {
    id: 'deliveries',
    variantClass: 'trust-card-mint',
    icon: 'deliveries',
    metric: '100+',
    line: 'Deliveries',
    subline: 'Pregnancy & Childbirth Care',
  },
  {
    id: 'rating',
    variantClass: 'trust-card-lavender',
    icon: 'rating',
    metric: '5.0/5',
    starsLabel: '5 out of 5 stars',
    ratingLine: 'Google Rating · 22 Reviews',
  },
]

export const QUALIFICATIONS: string[] = [
  'MBBS',
  'MS – Obstetrics & Gynaecology',
  'DNB – Obstetrics & Gynaecology',
]

export const CARE_AREAS: CareAreaItem[] = [
  {
    num: '01',
    title: 'Pregnancy & Childbirth',
    description: 'Care during pregnancy and childbirth, including:',
    procedures: ['Normal Delivery', 'Caesarean Section'],
    themeClass: 'care-pink',
    icon: 'pregnancy',
  },
  {
    num: '02',
    title: 'Laparoscopic & Diagnostic Procedures',
    description: 'Minimally invasive and diagnostic gynaecological procedures:',
    procedures: ['Laparoscopy', 'Diagnostic Hysteroscopy'],
    themeClass: 'care-mint',
    icon: 'laparoscopy',
  },
  {
    num: '03',
    title: 'Fibroid & Uterine Surgery',
    description: 'Surgical options for fibroids and other uterine conditions:',
    procedures: [
      'Open Fibroid Removal Surgery',
      'Myomectomy',
      'Hysterectomy',
      'Laparoscopic Hysterectomy',
    ],
    themeClass: 'care-lavender',
    icon: 'fibroid',
  },
  {
    num: '04',
    title: 'Ovarian Surgery',
    description: 'Surgical care for ovarian conditions:',
    procedures: ['Open Ovarian Cyst Surgery'],
    themeClass: 'care-yellow',
    icon: 'ovarian',
  },
  {
    num: '05',
    title: 'Reproductive Health Procedures',
    description: 'Procedures related to reproductive health:',
    procedures: ['Tubal Ligation Reversal'],
    themeClass: 'care-blue',
    icon: 'reproductive',
  },
  {
    num: '06',
    title: 'Medical Termination of Pregnancy',
    description: 'Information and consultation about MTP options and care.',
    procedures: ['Medical Termination of Pregnancy (MTP)'],
    themeClass: 'care-peach',
    icon: 'mtp',
  },
]

export const CONSULTATION_REASONS: string[] = [
  'Pregnancy Consultation',
  'Gynaecological Consultation',
  'Surgical Consultation',
  'Other / Not Sure',
]

export const TIME_SLOTS: string[] = [
  '10 AM – 11 AM',
  '11 AM – 12 PM',
  '12 PM – 1 PM',
  '1 PM – 2 PM',
  '2 PM – 3 PM',
  '3 PM – 4 PM',
  '4 PM – 5 PM',
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'book',
    icon: 'book',
    question: 'How can I book an appointment?',
    answer:
      'You can submit the appointment request form on this page or contact us through WhatsApp. Your appointment will be confirmed once the team checks availability.',
  },
  {
    id: 'location',
    icon: 'location',
    question: 'Where does Dr. Anchal Goel consult?',
    answer:
      'Dr. Anchal Goel consults at Sarvodaya Hospital, Mathura. Please confirm the exact department or clinic location with the hospital before visiting.',
  },
  {
    id: 'timings',
    icon: 'timings',
    question: 'What are the OPD days and timings?',
    answer:
      'The stated OPD schedule is Monday to Friday, 10:00 AM to 5:00 PM. Please confirm availability for your preferred date before visiting.',
  },
  {
    id: 'records',
    icon: 'records',
    question: 'What should I bring to my consultation?',
    answer:
      'If available, bring previous prescriptions, relevant test reports and medical records that may help during your consultation.',
  },
  {
    id: 'time-slot',
    icon: 'timeSlot',
    question: 'Can I request a preferred appointment time?',
    answer:
      'Yes. Select your preferred date and time slot in the appointment request form. The team will check availability and contact you to confirm.',
  },
  {
    id: 'confirmation',
    icon: 'confirm',
    question: 'Is my appointment confirmed after submitting the online form?',
    answer:
      'No. Submitting the form sends an appointment request. Your appointment is confirmed only after the team contacts you and confirms the available slot.',
  },
]
