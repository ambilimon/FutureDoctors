import type { University } from './universities';

export type FeeCurrency = 'EUR' | 'RUB' | 'USD';
export interface FeeRow {
  label: string;
  amount: number;
  currency: FeeCurrency;
  inr: number;
}
export interface YearlyFeeRow extends FeeRow {
  knownExtras: number;
  knownExtrasNote: string;
}
export interface UniversityProfile {
  id: string;
  name: string;
  country: 'Bulgaria' | 'Russia' | 'Vietnam';
  city: string;
  programme: 'Medicine' | 'General Medicine' | 'Veterinary Medicine';
  image: string;
  imageCaption: string;
  imageCredit?: { author: string; sourceUrl: string; licenseUrl?: string; changes?: string };
  yearlyFees?: YearlyFeeRow[];
  yearlyBudgetNote?: string;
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

const otc: FeeRow = { label: 'Mandatory first-year OTC charge', amount: 300, currency: 'USD', inr: 0 };
const rubExchange = 'Sheet estimates: RUB 1 = ₹1 in year 1; RUB 1 = ₹0.90 in subsequent years.';

export const vietnamImage = '/UNIVERSITY IMAGES/VIETNAM/ha-long-bay.jpg';
export const vietnamImageCaption = 'Ha Long Bay, Vietnam · destination photograph, not campus';
export const vietnamImageCredit = {
  author: 'Thomas Hirsch / Ravn',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Halong_Bay_in_Vietnam.jpg',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
};

interface VietnamUniversityInput {
  id: string;
  name: string;
  city: string;
  image?: string;
  imageCaption?: string;
  imageCredit?: UniversityProfile['imageCredit'];
  first: number;
  later: number;
  total: number;
  otc: number;
  firstYearHostel?: boolean;
  teaching: string;
  introduction: string;
  officialUrl: string;
  sourceName: string;
  living: string[];
  annualLiving: (year: number) => number;
  annualLivingNote: (year: number) => string;
  budgetNote: string;
}

function createVietnamProfile(input: VietnamUniversityInput): UniversityProfile {
  return {
    id: input.id, name: input.name, city: input.city, country: 'Vietnam', programme: 'Medicine',
    image: input.image ?? vietnamImage,
    imageCaption: input.imageCaption ?? vietnamImageCaption,
    imageCredit: input.imageCredit ?? vietnamImageCredit,
    introduction: input.introduction, teaching: input.teaching,
    schedule: '6-year fee schedule · confirm programme details',
    inclusion: input.firstYearHostel ? 'College fees + first-year hostel' : 'College fees only',
    firstYear: { label: `Year 1 · college fees${input.firstYearHostel ? ' + hostel' : ''}`, amount: input.first, currency: 'USD', inr: input.first * 80 },
    semester: { label: 'Each semester · semesters 3–12', amount: input.later / 2, currency: 'USD', inr: input.later * 40 },
    semesterCount: 10,
    yearlyFees: Array.from({ length: 6 }, (_, index) => {
      const year = index + 1;
      const amount = year === 1 ? input.first : input.later;
      return {
        label: `Year ${year}${year === 1 && input.firstYearHostel ? ' · hostel included' : ''}`,
        amount, currency: 'USD', inr: amount * 80,
        knownExtras: input.annualLiving(year) + (year === 1 ? input.otc : 0),
        knownExtrasNote: input.annualLivingNote(year) + (year === 1 ? ` Mandatory first-year OTC: US$${input.otc}.` : ''),
      };
    }),
    yearlyBudgetNote: input.budgetNote,
    total: `USD ${input.total.toLocaleString('en-IN')}`, totalInr: input.total * 80,
    totalNote: `Six-year college-fee schedule total.${input.firstYearHostel ? ' Includes hostel in year 1 only.' : ''} Additional costs are separate.`,
    extras: [{ label: 'Mandatory first-year OTC charge', amount: input.otc, currency: 'USD', inr: input.otc * 80 }],
    living: input.living,
    exchangeNote: 'Sheet estimate: USD 1 = ₹80. Annual college fees combine two semesters; first-year annual packages are counted once.',
    officialUrl: input.officialUrl, sourceName: input.sourceName,
  };
}

const vietnamInputs: VietnamUniversityInput[] = [
  {
    id: '52', name: 'Nam Can Tho University', city: 'Can Tho', first: 7650, later: 5450, total: 34900, otc: 300,
    image: '/UNIVERSITY IMAGES/VIETNAM/nam-can-tho-university.jpg',
    imageCaption: 'Nam Can Tho University main gate, Can Tho',
    imageCredit: {
      author: 'RobertTran.04',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:C%E1%BB%95ng_Ch%C3%ADnh.gif',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      changes: 'converted from the original GIF to JPEG, then color-graded for catalog display',
    },
    introduction: 'Explore medicine in Can Tho with college fees shown year by year, so you can see the higher first-year amount and plan for the years ahead.',
    teaching: 'The university lists an international medicine pathway in English. Confirm the applicable intake and clinical language requirements.',
    officialUrl: 'https://nctu.edu.vn/eng/international-programs/international-medicine', sourceName: 'NAM CAN THO UNIVERSITY.pdf',
    living: ['Mess: US$1,200 (≈ ₹96,000); billing period not specified.', 'Hostel: US$600 (≈ ₹48,000); billing period not specified.'],
    annualLiving: () => 0,
    annualLivingNote: () => 'Hostel and mess excluded: billing periods need confirmation.',
    budgetNote: 'Hostel and mess billing periods are unspecified. Known yearly subtotals exclude both until confirmed.',
  },
  {
    id: '53', name: 'University of Health Sciences, VNU-HCM', city: 'Ho Chi Minh City', first: 7000, later: 5600, total: 35000, otc: 250, firstYearHostel: true,
    image: '/UNIVERSITY IMAGES/VIETNAM/university-of-health-sciences.jpg',
    imageCaption: 'University of Health Sciences, VNU-HCM · official campus architectural rendering',
    imageCredit: {
      author: 'University of Health Sciences, VNU-HCM',
      sourceUrl: 'https://www.uhsvnu.edu.vn/en',
    },
    introduction: 'Consider medicine at the University of Health Sciences, VNU-HCM, with a first-year college-and-hostel package and subsequent college fees separated clearly.',
    teaching: 'Confirm the teaching language, international programme availability and clinical language requirements for your intended intake directly with the university.',
    officialUrl: 'https://www.uhsvnu.edu.vn/en', sourceName: 'UNIVERSITY OF HEALTH SCIENCES.pdf',
    living: ['Mess: US$1,200/year (≈ ₹96,000/year).', 'Hostel is included in the first-year package.', 'From year 2, the sheet quotes US$600 for hostel but does not specify its billing period. Confirm before annualising.'],
    annualLiving: () => 1200,
    annualLivingNote: year => year === 1 ? 'Mess: US$1,200/year; hostel already included in college package.' : 'Mess: US$1,200/year. Later hostel excluded: confirm billing period.',
    budgetNote: 'First-year hostel is included once. Year 2–6 subtotals exclude later hostel charges because the US$600 billing period is unspecified.',
  },
  {
    id: '54', name: 'Buon Ma Thuot Medical University', city: 'Buon Ma Thuot', first: 4500, later: 4500, total: 27000, otc: 300,
    image: '/UNIVERSITY IMAGES/VIETNAM/buon-ma-thuot-medical-university.jpg',
    imageCaption: 'Buon Ma Thuot Medical University · campus courtyard',
    imageCredit: {
      author: 'Tuyensinh247 · BMU university listing',
      sourceUrl: 'https://diemthi.tuyensinh247.com/images/simages/BMU.jpg',
    },
    introduction: 'Explore a medical pathway in Buon Ma Thuot with consistent yearly college fees and a separately itemised accommodation-and-meals package.',
    teaching: 'The university advertises a six-year Doctor of Medicine programme in English. Confirm the requirements for your intended intake.',
    officialUrl: 'https://internationalstudents.bmu.edu.vn/', sourceName: 'BUON MA THOUT MEDICAL UNIVERSITY.pdf',
    living: ['AC accommodation, breakfast, lunch, dinner, library access, electricity and amenities: US$1,250/semester.', 'Annual accommodation-and-meals equivalent: US$2,500 (≈ ₹2,00,000), calculated as two semesters.'],
    annualLiving: () => 2500, annualLivingNote: () => 'Accommodation + meals: US$1,250 × 2 semesters = US$2,500/year.',
    budgetNote: 'Known subtotals include college fees, the quoted accommodation-and-meals package and first-year OTC. Flights, services and other unquoted costs remain excluded.',
  },
  {
    id: '55', name: 'Duy Tan University', city: 'Da Nang', first: 5700, later: 5700, total: 34200, otc: 300,
    image: '/UNIVERSITY IMAGES/VIETNAM/duy-tan-university.jpg',
    imageCaption: 'Duy Tan University campus, 120 Hoàng Minh Thảo, Da Nang',
    imageCredit: {
      author: 'Truyenthong.wkp',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Duy_Tan_University.jpg',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      changes: 'resized from the 3889×2184 original to 1600 px wide, recompressed, and color-graded for catalog display',
    },
    introduction: 'Plan your medical studies in Da Nang with a six-year college-fee schedule and a separately quoted annual accommodation-and-meals package.',
    teaching: 'The university has a Faculty of Medicine. Confirm the teaching language, programme duration and clinical requirements for your intended international intake.',
    officialUrl: 'https://duytan.edu.vn/the-faculty-of-medicine/the-faculty-of-medicine-664', sourceName: 'DUY TAN UNIVERSITY VIETNAM.pdf',
    living: ['AC accommodation, breakfast, lunch, dinner, library access, electricity and amenities: US$2,500/year (≈ ₹2,00,000/year).'],
    annualLiving: () => 2500, annualLivingNote: () => 'Accommodation + meals: US$2,500/year.',
    budgetNote: 'Known subtotals include college fees, the quoted accommodation-and-meals package and first-year OTC. Flights, services and other unquoted costs remain excluded.',
  },
  {
    id: '56', name: 'Hong Bang International University', city: 'Ho Chi Minh City', first: 7000, later: 5600, total: 35000, otc: 250, firstYearHostel: true,
    image: '/UNIVERSITY IMAGES/VIETNAM/hong-bang-international-university.jpg',
    imageCaption: 'Hong Bang International University building, Ho Chi Minh City',
    imageCredit: {
      author: 'Congnamphuong',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:HIU_University.jpg',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      changes: 'resized from the 3008×4512 original so the long edge is 1600 px, recompressed, and color-graded for catalog display',
    },
    introduction: 'Explore Hong Bang’s international medicine pathway with a clear view of first-year college-and-hostel fees and the separate costs in later years.',
    teaching: 'The university lists a six-year International Medical Doctor programme taught in English. Confirm the applicable intake and clinical language requirements.',
    officialUrl: 'https://hiu.vn/en/medical-doctor-program/', sourceName: 'HONGBANG INTERNATIONAL UNIVERSITY.pdf',
    living: ['Private hostel is included in the first-year package.', 'Mess for year 1: US$1,200 (≈ ₹96,000). Later-year mess fees are not stated.', 'Hostel from year 2: US$600/year (≈ ₹48,000/year).'],
    annualLiving: year => year === 1 ? 1200 : 600,
    annualLivingNote: year => year === 1 ? 'First-year mess: US$1,200; private hostel already included.' : 'Hostel: US$600/year. Later-year meals are unquoted and excluded.',
    budgetNote: 'First-year private hostel is included once. Later-year subtotals include hostel but exclude meals, which the sheet does not quote for years 2–6.',
  },
];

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
    image: '/UNIVERSITY IMAGES/RUSSIA/north-western-state-medical-university.jpg',
    imageCaption: "North-Western State Medical University · campus building, Saint Petersburg",
    imageCredit: {
      author: "Blezbrait",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B0%D0%B2%D0%B8%D0%BB%D1%8C%D0%BE%D0%BD_1-3_%D0%A1%D0%97%D0%93%D0%9C%D0%A3.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      changes: 'resized to a maximum edge of 1600 px and recompressed',
    },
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
    image: '/UNIVERSITY IMAGES/RUSSIA/stavropol-state-medical-university.jpg',
    imageCaption: "Stavropol State Medical University · main building, 310 Mira Street",
    imageCredit: {
      author: "User:A.Tanchugin",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%D0%A1%D1%82%D0%B0%D0%B2%D1%80%D0%BE%D0%BF%D0%BE%D0%BB%D1%8C%D1%81%D0%BA%D0%B8%D0%B9_%D0%B3%D0%BE%D1%81%D1%83%D0%B4%D0%B0%D1%80%D1%81%D1%82%D0%B2%D0%B5%D0%BD%D0%BD%D1%8B%D0%B9_%D0%BC%D0%B5%D0%B4%D0%B8%D1%86%D0%B8%D0%BD%D1%81%D0%BA%D0%B8%D0%B9_%D1%83%D0%BD%D0%B8%D0%B2%D0%B5%D1%80%D1%81%D0%B8%D1%82%D0%B5%D1%82.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      changes: 'resized to a maximum edge of 1600 px and recompressed',
    },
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
    image: '/UNIVERSITY IMAGES/RUSSIA/chechen-state-university.jpg',
    imageCaption: "Chechen State University · campus, Grozny",
    imageCredit: {
      author: "User:Станислав Гайдук",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Chesu.jpg",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      changes: 'resized to a maximum edge of 1600 px and recompressed',
    },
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
    image: '/UNIVERSITY IMAGES/RUSSIA/saint-petersburg-veterinary-medicine.jpg',
    imageCaption: "Saint Petersburg State University of Veterinary Medicine · historic campus, Chernigovskaya Street",
    imageCredit: {
      author: "Екатерина Борисова",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%D0%A7%D0%B5%D1%80%D0%BD%D0%B8%D0%B3%D0%BE%D0%B2%D1%81%D0%BA%D0%B0%D1%8F_5_(%D0%9B%D0%B8%D0%B3%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_293).jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      changes: 'resized to a maximum edge of 1600 px and recompressed',
    },
    introduction: 'A dedicated veterinary pathway in Russia for students interested in animal health. Explore the supplied tuition and hostel schedule before planning your application.',
    teaching: 'The university advertises Veterinary Medicine in Russian and English. Confirm availability for your chosen intake.',
    schedule: 'Fee schedule through semester 10', inclusion: 'Tuition + hostel',
    firstYear: { label: 'First year · tuition + hostel', amount: 616500, currency: 'RUB', inr: 616500 },
    semester: { label: 'Each semester · semesters 3–10', amount: 235000, currency: 'RUB', inr: 211500 }, semesterCount: 8,
    total: 'RUB 24,96,500', totalInr: 2308500, totalNote: 'Supplied tuition + hostel schedule total through semester 10. Confirm official programme duration with the university.',
    extras: [otc], living: ['Hostel is included in the supplied academic fee schedule.', 'Food and day-to-day living costs are not itemised in the sheet.'],
    exchangeNote: rubExchange, officialUrl: 'https://spbguvmums.ru/eng', sourceName: 'SAINT PETERSBURG STATE UNIVERSITY VETERINARY UPDATED 25-08-2026.pdf',
  },
  ...vietnamInputs.map(createVietnamProfile),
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
