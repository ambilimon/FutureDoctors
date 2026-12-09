import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, ChevronDown, MessageCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import UniversityProfileCard from '@/components/UniversityProfileCard';
import UniversityImageCaption from '@/components/UniversityImageCaption';
import { formatFee, formatInr, universityProfiles, vietnamImage, vietnamImageCaption, vietnamImageCredit } from '@/data/universityProfiles';
import './university-profile.css';

const colleges = universityProfiles.filter(profile => profile.country === 'Vietnam');
const whatsapp = `https://wa.me/919901712001?text=${encodeURIComponent('Hello Future Doctors, I’d like to speak with an admissions expert about studying medicine in Vietnam. Please help me compare the universities, yearly fees, eligibility and application process.')}`;
const questions = [
  ['How are the yearly fees calculated?', 'Two consecutive semesters are combined into each study year. Where the sheet already quotes a first-year annual college-and-hostel package, that amount is counted once. Each university profile shows six annual rows.'],
  ['What is included in the quoted fees?', 'Nam Can Tho, Buon Ma Thuot and Duy Tan quote college fees separately from living costs. Health Sciences and Hong Bang include hostel in their first-year college package. Check each profile for the exact inclusions and additional costs.'],
  ['Are hostel and meal charges included in every yearly subtotal?', 'Only charges with a stated billing period are annualised. Unspecified periods and unquoted costs are flagged and excluded. Known subtotals are not all-inclusive budgets; request a complete quotation before making a payment.'],
  ['How do I confirm language, eligibility and professional registration?', 'Confirm the exact programme, teaching and clinical language, intake and admission requirements directly with the university. Check professional registration requirements with the regulator in the country where you intend to practise. Admission does not guarantee registration.'],
];

export default function MBBSVietnamPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="university-profile min-h-screen bg-background">
      <Helmet><title>Study Medicine in Vietnam · Universities & Yearly Fees | Future Doctors</title><meta name="description" content="Compare five universities in Vietnam with yearly college fees, hostel and meal costs, and clear USD/INR estimates. Talk to a Future Doctors admissions expert." /></Helmet>
      <Navbar />
      <main>
        <section className="profile-hero relative isolate flex items-center overflow-hidden bg-blue-950 text-white">
          <img src={vietnamImage} alt="Ha Long Bay, Vietnam — destination photograph, not a university campus" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-950/95 via-blue-950/75 to-blue-950/30" />
          <div className="container mx-auto px-4 py-12 md:py-16"><div className="profile-enter max-w-3xl">
            <Link to="/universities" className="mb-8 inline-flex items-center gap-2 text-sm text-blue-100 hover:text-white"><ArrowLeft size={15} aria-hidden="true" />Explore universities</Link>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">Future Doctors / Study destinations / Vietnam</p>
            <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">Study medicine<br />in Vietnam.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-blue-50">Five university options. Year-by-year fees. A clearer view of the costs before you choose.</p>
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row"><Button asChild size="lg" className="h-auto whitespace-normal rounded-full bg-blue-600 px-6 py-3.5 text-white hover:bg-blue-700"><a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />Talk to an Admissions Expert</a></Button><Button asChild variant="ghost" size="lg" className="rounded-full text-white hover:bg-white/10 hover:text-white"><a href="#universities">Explore Universities <ChevronDown aria-hidden="true" /></a></Button></div>
            <p className="mt-4 text-xs text-blue-200">Discuss your university options with our team on WhatsApp.</p>
          </div></div>
        </section>
        <UniversityImageCaption caption={vietnamImageCaption} credit={vietnamImageCredit} className="border-b border-gray-100 bg-white px-4 py-3 text-center text-[11px] leading-relaxed text-gray-500" />
        <section className="container mx-auto grid gap-8 border-b border-gray-200 px-4 py-14 md:grid-cols-[1fr_1.5fr] md:gap-16 md:py-20">
          <div><p className="profile-eyebrow">Start with a clear comparison</p><h2 className="heading-md mt-3">Your options.<br />Your yearly study budget.</h2></div>
          <div className="space-y-5 text-gray-600"><p className="text-lg leading-relaxed">Explore medical study options in Can Tho, Ho Chi Minh City, Buon Ma Thuot and Da Nang. Compare the supplied six-year fee schedules alongside each university’s programme information.</p><p>Confirm the exact degree, teaching and clinical language, eligibility and intake before applying. The INR estimates use the supplied sheets’ rate of US$1 = ₹80.</p><p className="text-sm">College fees, hostel, meals and mandatory first-year OTC charges are itemised separately. Flights and admission/service packages are excluded.</p></div>
        </section>
        <section id="universities" className="container mx-auto scroll-mt-24 px-4 py-14 md:py-20">
          <p className="profile-eyebrow">Find your university</p><h2 className="heading-md mb-4 mt-3">Five pathways to explore.</h2><p className="mb-8 max-w-2xl leading-relaxed text-gray-600">Open a profile for six yearly fee rows, known additional costs and a university-specific conversation with our admissions team.</p>
          <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">{colleges.map(profile => <UniversityProfileCard key={profile.id} profile={profile} />)}</div>
        </section>
        <section className="border-y border-blue-100 bg-blue-50/60"><div className="container mx-auto px-4 py-14 md:py-20">
          <p className="profile-eyebrow">Compare college fees</p><h2 className="heading-md mt-3">A yearly view, from the start.</h2><p className="mb-8 mt-4 max-w-2xl text-sm leading-relaxed text-gray-600">These figures cover the college-fee schedule. The first year includes hostel only where indicated. Open each profile for yearly known extras and subtotals.</p>
          <div className="overflow-x-auto rounded-xl border border-blue-100 bg-white" role="region" aria-label="Vietnam university fee comparison, scroll horizontally for all columns" tabIndex={0}>
            <table className="w-full min-w-[690px] text-left text-sm"><caption className="sr-only">Yearly Vietnam college fee comparison in USD</caption><thead className="bg-blue-50 text-blue-900"><tr><th scope="col" className="p-4">University</th><th scope="col" className="p-4 text-right">Year 1</th><th scope="col" className="p-4 text-right">Years 2–6 / year</th><th scope="col" className="p-4 text-right">Six-year college total</th></tr></thead><tbody>{colleges.map(profile => <tr key={profile.id} className="border-t border-gray-100 align-top"><th scope="row" className="p-4 font-normal"><Link to={`/university-details/${profile.id}`} className="font-medium text-blue-700 hover:underline">{profile.name}</Link><span className="mt-1 block text-xs text-gray-500">{profile.inclusion}</span></th><td className="whitespace-nowrap p-4 text-right">{formatFee(profile.firstYear.amount, 'USD')}<span className="mt-1 block text-xs text-gray-500">≈ {formatInr(profile.firstYear.inr)}</span></td><td className="whitespace-nowrap p-4 text-right">{formatFee(profile.semester.amount * 2, 'USD')}<span className="mt-1 block text-xs text-gray-500">≈ {formatInr(profile.semester.inr * 2)}</span></td><td className="whitespace-nowrap p-4 text-right font-semibold">{profile.total}<span className="mt-1 block text-xs font-normal text-gray-500">≈ {formatInr(profile.totalInr)}</span></td></tr>)}</tbody></table>
          </div><p className="mt-4 text-xs leading-relaxed text-gray-500">Supplied fee sheets, reviewed 09-12-2026 IST. Estimates use US$1 = ₹80; prevailing rates and university quotations may change. Scroll horizontally on smaller screens.</p>
        </div></section>
        <section className="container mx-auto grid gap-8 px-4 py-14 md:grid-cols-[1fr_1.5fr] md:gap-16 md:py-20"><div><p className="profile-eyebrow">Before you decide</p><h2 className="heading-md mt-3">Questions about<br />studying in Vietnam?</h2></div><Accordion type="single" collapsible>{questions.map(([question, answer], index) => <AccordionItem key={question} value={`vietnam-${index}`}><AccordionTrigger className="text-left text-base font-medium">{question}</AccordionTrigger><AccordionContent className="leading-relaxed text-gray-600">{answer}</AccordionContent></AccordionItem>)}</Accordion></section>
        <section className="bg-blue-950 text-white"><div className="container mx-auto flex flex-col items-start justify-between gap-8 px-4 py-14 md:flex-row md:items-center md:py-16"><div><p className="text-xs font-semibold uppercase tracking-widest text-blue-300">Talk through your options</p><h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Your questions.<br />A conversation with an expert.</h2><p className="mt-4 max-w-lg text-sm text-blue-100">Compare universities, yearly costs and your next steps.</p></div><Button asChild size="lg" className="h-auto whitespace-normal rounded-full bg-blue-600 px-7 py-4 text-white hover:bg-blue-700"><a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />Talk to an Admissions Expert</a></Button></div></section>
      </main>
      <Footer />
    </div>
  );
}
