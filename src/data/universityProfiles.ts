import type { University } from './universities';

export type FeeCurrency = 'EUR' | 'RUB' | 'USD';
export interface FeeRow {
  label: string;
  amount: number;
  currency: FeeCurrency;
  inr: number;
}
export interface UniversityProfile {
  id: string;
  name: string;
  country: 'Bulgaria' | 'Russia';
  city: string;
  programme: 'Medicine' | 'General Medicine' | 'Veterinary Medicine';
  image: string;
  imageCaption: string;
  introduction: string;
  teaching: string;
  schedule: string;
  inclusion: string;
  firstYear: FeeRow;
  semester: FeeRow;
  semesterCount: number;
  total: string;
  totalInr: number;
  totalNote: string;
  extras: FeeRow[];
  living: string[];
  exchangeNote: string;
  officialUrl: string;
  sourceName: string;
}

const russianImage = '/UNIVERSITY IMAGES/RUSSIA/Russia.jpg';
const russianCaption = 'Destination photograph: Moscow, Russia. Not a campus photograph.';
const otc: FeeRow = { label: 'Mandatory first-year OTC charge', amount: 300, currency: 'USD', inr: 0 };
const rubExchange = 'Sheet estimates: RUB 1 = ₹1 in year 1; RUB 1 = ₹0.90 in subsequent years.';

export const universityProfiles: UniversityProfile[] = [
  {
    id: '27', name: 'Medical University Pleven', country: 'Bulgaria', city: 'Pleven', programme: 'Medicine',
    image: '/UNIVERSITY IMAGES/BULGARIA/PLEVEN.jpg', imageCaption: 'Medical University Pleven · campus',
    introduction: 'Explore a six-year Medicine programme in English in Pleven, with a clear view of tuition, accommodation and the costs to plan for.',
    teaching: 'English, with compulsory Bulgarian language classes for clinical communication.',
    schedule: '6-year Medicine programme', inclusion: 'Tuition only',
    firstYear: { label: 'First year · tuition', amount: 9000, currency: 'EUR', inr: 855000 },
    semester: { label: 'Each semester · semesters 3–12', amount: 4500, currency: 'EUR', inr: 427500 }, semesterCount: 10,
    total: 'EUR 54,000', totalInr: 5130000, totalNote: 'Six-year tuition total. Accommodation, living costs and other charges are separate.',
    extras: [
      { label: 'Mandatory first-year administrative OTC', amount: 2500, currency: 'EUR', inr: 237500 },
      { label: 'Registration · non-refundable', amount: 50, currency: 'EUR', inr: 4750 },
      { label: 'Entry exams · non-refundable', amount: 200, currency: 'EUR', inr: 19000 },
      { label: 'Translation, legislation & NACID', amount: 300, currency: 'EUR', inr: 28500 },
    ],
    living: ['Hostel: EUR 250/month, subject to availability', 'Food: EUR 150–200/month, self-cooking', 'Internet: EUR 30/month', 'Transport: EUR 50/month'],
    exchangeNote: 'Sheet estimate: EUR 1 = ₹95.',
    officialUrl: 'https://mu-pleven.bg/index.php/en/admission/specialty-medicine/6422-medical-university-pleven-offers-a-full-time-six-year-course-of-training-in-the-specialty-of-medicine-which-is-structured-in-the-following-way',
    sourceName: 'MEDICAL UNIVERSITY OF PLEVEN.pdf',
  },
  {
    id: '48', name: 'North-Western State Medical University named after I.I. Mechnikov', country: 'Russia', city: 'Saint Petersburg', programme: 'General Medicine',
    image: russianImage, imageCaption: russianCaption,
    introduction: 'Consider General Medicine in Saint Petersburg. The supplied fee schedule combines tuition and hostel costs, making the academic budget easier to compare.',
    teaching: 'An English-medium General Medicine programme is listed by the university. Confirm the applicable intake and clinical language requirements.',
    schedule: 'Fee schedule through semester 12', inclusion: 'Tuition + hostel',
    firstYear: { label: 'First year · tuition + hostel', amount: 690000, currency: 'RUB', inr: 690000 },
    semester: { label: 'Each semester · semesters 3–12', amount: 296000, currency: 'RUB', inr: 266400 }, semesterCount: 10,
    total: 'RUB 36,50,000', totalInr: 3354000, totalNote: 'Supplied tuition + hostel schedule total. Living costs and other charges are separate.',
    extras: [otc], living: ['Hostel is included in the supplied academic fee schedule.', 'Food and day-to-day living costs are not itemised in the sheet.'],
    exchangeNote: rubExchange, officialUrl: 'https://szgmu.ru/eng/m/603/', sourceName: 'NORTH WESTERN STATE MEDICAL UNIVERSITY.pdf',
  },
  {
    id: '49', name: 'Stavropol State Medical University', country: 'Russia', city: 'Stavropol', programme: 'General Medicine',
    image: russianImage, imageCaption: russianCaption,
    introduction: 'Plan your medical studies in Stavropol with government hostel costs included in the supplied schedule. First-year and later-semester fees use different currencies.',
    teaching: 'Confirm the teaching language and clinical language requirements for your chosen intake with the university.',
    schedule: 'Fee schedule through semester 12', inclusion: 'Tuition + government hostel',
    firstYear: { label: 'First year · tuition + government hostel', amount: 490000, currency: 'RUB', inr: 490000 },
    semester: { label: 'Each semester · semesters 3–12', amount: 2600, currency: 'USD', inr: 208000 }, semesterCount: 10,
    total: 'RUB 4,90,000 + USD 26,000', totalInr: 2570000, totalNote: 'Derived full-schedule estimate. The sheet’s USD 26,000 subtotal covers semesters 3–12 only; it excludes the first year.',
    extras: [{ ...otc, inr: 24000 }], living: ['Government hostel is included in the supplied academic fee schedule.', 'Food and day-to-day living costs are not itemised in the sheet.'],
    exchangeNote: 'Sheet estimates: RUB 1 = ₹1; USD 1 = ₹80. The schedule changes from RUB in year 1 to USD in later semesters.',
    officialUrl: 'https://eng.stgmu.ru/student/sub-11/', sourceName: 'STAVROPOL STATE MEDICAL UNIVERSITY.pdf',
  },
  {
    id: '50', name: 'Chechen State University', country: 'Russia', city: 'Grozny', programme: 'General Medicine',
    image: russianImage, imageCaption: russianCaption,
    introduction: 'Explore the Medical Institute at Chechen State University, with tuition and private furnished hostel fees shown together in the supplied schedule.',
    teaching: 'Confirm the teaching language and clinical language requirements for your chosen intake with the university.',
    schedule: 'Fee schedule through semester 12', inclusion: 'Tuition + private furnished hostel',
    firstYear: { label: 'First year · tuition + private furnished hostel', amount: 480000, currency: 'RUB', inr: 480000 },
    semester: { label: 'Each semester · semesters 3–12', amount: 184000, currency: 'RUB', inr: 165600 }, semesterCount: 10,
    total: 'RUB 23,20,000', totalInr: 2136000, totalNote: 'Supplied tuition + private furnished hostel schedule total. Living costs and other charges are separate.',
    extras: [otc], living: ['Private furnished hostel is included in the supplied academic fee schedule.', 'Food and day-to-day living costs are not itemised in the sheet.'],
    exchangeNote: rubExchange, officialUrl: 'https://www.chesu.ru/en/medicine-institute', sourceName: 'CHECHEN STATE MEDICAL UNIVERSITY.pdf',
  },
  {
    id: '51', name: 'Saint Petersburg State University of Veterinary Medicine', country: 'Russia', city: 'Saint Petersburg', programme: 'Veterinary Medicine',
    image: russianImage, imageCaption: russianCaption,
    introduction: 'A dedicated veterinary pathway in Russia for students interested in animal health. Explore the supplied tuition and hostel schedule before planning your application.',
    teaching: 'The university advertises Veterinary Medicine in Russian and English. Confirm availability for your chosen intake.',
    schedule: 'Fee schedule through semester 10', inclusion: 'Tuition + hostel',
    firstYear: { label: 'First year · tuition + hostel', amount: 616500, currency: 'RUB', inr: 616500 },
    semester: { label: 'Each semester · semesters 3–10', amount: 235000, currency: 'RUB', inr: 211500 }, semesterCount: 8,
    total: 'RUB 24,96,500', totalInr: 2308500, totalNote: 'Supplied tuition + hostel schedule total through semester 10. Confirm official programme duration with the university.',
    extras: [otc], living: ['Hostel is included in the supplied academic fee schedule.', 'Food and day-to-day living costs are not itemised in the sheet.'],
    exchangeNote: rubExchange, officialUrl: 'https://spbguvmums.ru/eng', sourceName: 'SAINT PETERSBURG STATE UNIVERSITY VETERINARY UPDATED 25-08-2026.pdf',
  },
];

export const getUniversityProfile = (id: string | number | undefined) =>
  universityProfiles.find(profile => profile.id === String(id));

export const formatFee = (amount: number, currency: FeeCurrency) =>
  `${currency === 'EUR' ? '€' : currency === 'USD' ? 'US$' : 'RUB '}${amount.toLocaleString('en-IN')}`;
export const formatInr = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;
export const getProfileWhatsAppUrl = (
  profile: UniversityProfile,
  intent: 'chat' | 'callback' = 'chat',
) => {
  const university = `${profile.name}, ${profile.country} (${profile.programme})`;
  const message = intent === 'callback'
    ? `Hello Future Doctors, I’d like an expert callback about ${university}. Please help me arrange a suitable time.`
    : `Hello Future Doctors, I’d like to speak with an admissions expert about ${university}. Please help me understand the fees, eligibility and application process.`;
  return `https://wa.me/919901712001?text=${encodeURIComponent(message)}`;
};

export const profileCatalogueEntries: University[] = universityProfiles.map(profile => ({
  id: profile.id, name: profile.name, country: profile.country, city: profile.city,
  description: profile.introduction,
  tuitionFee: { amount: profile.firstYear.amount, currency: profile.firstYear.currency },
  duration: profile.id === '27' ? '6 years' : 'Confirm programme duration',
  language: profile.id === '27' || profile.id === '48' ? 'English' : 'Confirm with university',
  recognition: [], facilities: profile.id === '27' ? [] : ['Hostel'], image: profile.image,
  hostelAvailable: true, intake: [], category: profile.programme === 'Veterinary Medicine' ? 'Veterinary' : 'Medical',
}));
