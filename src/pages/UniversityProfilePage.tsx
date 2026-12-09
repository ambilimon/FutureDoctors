import UniversityImageCaption from '@/components/UniversityImageCaption';
import YearlyFeesTable from '@/components/YearlyFeesTable';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Check, ChevronDown, ExternalLink, MapPin, MessageCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { formatFee, formatInr, getProfileWhatsAppUrl, type UniversityProfile } from '@/data/universityProfiles';
import './university-profile.css';

export default function UniversityProfilePage({ profile }: { profile: UniversityProfile }) {
  const root = useRef<HTMLDivElement>(null);
  const whatsapp = getProfileWhatsAppUrl(profile);
  const callbackWhatsapp = getProfileWhatsAppUrl(profile, 'callback');
  const veterinary = profile.programme === 'Veterinary Medicine';
  const faqs = [
    { question: 'What does the first-year fee include?', answer: `The supplied sheet quotes ${formatFee(profile.firstYear.amount, profile.firstYear.currency)} for ${profile.inclusion.toLowerCase()}. Mandatory extras are listed separately below the fee schedule. This is not an all-inclusive cost.` },
    { question: 'Are these the final fees I will pay?', answer: 'These figures come from the supplied fee sheet. Currency rates, university fees and accommodation availability may change. Request a current, itemised quotation before making any payment. Flights and admission/service charges are excluded.' },
    { question: 'How do I check my eligibility and intake?', answer: 'Share your academic background and preferred intake with our counselling team on WhatsApp. Ask for the university’s current entry requirements, language requirements and application timeline before applying.' },
    { question: veterinary ? 'Is this an MBBS programme?' : 'Does admission guarantee professional registration?', answer: veterinary ? 'This profile is for Veterinary Medicine, which concerns animal health. It is separate from human medicine and MBBS pathways. Confirm veterinary licensing requirements in the country where you intend to practise.' : 'Admission does not guarantee professional registration. Confirm programme-specific requirements with the relevant medical regulator in the country where you intend to practise.' },
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
    const elements = root.current?.querySelectorAll('.profile-reveal') ?? [];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('profile-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [profile.id]);

  return (
    <div ref={root} className="university-profile min-h-screen bg-background pb-24 md:pb-0">
      <Helmet><title>{profile.name} · Fees & Admission | Future Doctors</title><meta name="description" content={`${profile.name}, ${profile.country}: explore ${profile.programme}, first-year fees, hostel inclusions and study costs. Talk to an admissions expert.`} /></Helmet>
      <Navbar />
      <main>
        <section className="profile-hero relative isolate flex items-center overflow-hidden bg-blue-950 text-white">
          <img src={profile.image} alt={profile.imageCaption} className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-950/95 via-blue-950/80 to-blue-950/30" />
          <div className="container mx-auto px-4 py-10 sm:py-14 lg:py-16">
            <Link to="/universities" className="profile-enter mb-7 inline-flex items-center gap-2 text-sm text-blue-100 hover:text-white"><ArrowLeft size={15} aria-hidden="true" />Explore universities</Link>
            <div className="profile-enter max-w-3xl">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">Future Doctors <span className="mx-2 text-blue-300/60">/</span> {profile.country} <span className="mx-2 text-blue-300/60">/</span> {profile.programme}</p>
              <h1 className={`font-semibold leading-[1.08] tracking-tight ${profile.name.length > 65 ? 'text-3xl sm:text-4xl lg:text-5xl' : 'text-4xl sm:text-5xl lg:text-6xl'}`}>{profile.name}</h1>
              <p className="mt-5 flex items-center gap-2 text-blue-100"><MapPin size={17} aria-hidden="true" />{profile.city}, {profile.country}</p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-50 sm:text-lg">{profile.introduction}</p>
              <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-auto whitespace-normal rounded-full bg-blue-600 px-6 py-3.5 text-white hover:bg-blue-700"><a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />Talk to an Admissions Expert</a></Button>
                <Button asChild variant="ghost" size="lg" className="rounded-full text-white hover:bg-white/10 hover:text-white"><a href="#fees">View Fee Breakdown <ChevronDown aria-hidden="true" /></a></Button>
              </div>
              <p className="mt-4 text-xs text-blue-200">Questions about fees, eligibility or applying? Chat with our team on WhatsApp.</p>
            </div>
          </div>
        </section>
        <UniversityImageCaption caption={profile.imageCaption} credit={profile.imageCredit} className="border-b border-gray-100 bg-white px-4 py-2 text-center text-[11px] text-gray-500" />

        <section aria-label="Programme at a glance" className="bg-white">
          <dl className="container mx-auto grid gap-6 px-4 py-8 sm:grid-cols-3 sm:gap-8 sm:py-10">
            <div><dt className="text-xs font-medium uppercase tracking-widest text-gray-500">First-year academic fees</dt><dd className="mt-2 text-2xl font-semibold text-blue-700">{formatFee(profile.firstYear.amount, profile.firstYear.currency)}</dd><dd className="mt-1 text-sm text-gray-500">{profile.inclusion}</dd></div>
            <div className="sm:border-l sm:border-gray-100 sm:pl-8"><dt className="text-xs font-medium uppercase tracking-widest text-gray-500">Programme</dt><dd className="mt-2 text-xl font-semibold text-gray-900">{profile.programme}</dd><dd className="mt-1 text-sm text-gray-500">{profile.schedule}</dd></div>
            <div className="sm:border-l sm:border-gray-100 sm:pl-8"><dt className="text-xs font-medium uppercase tracking-widest text-gray-500">Your next step</dt><dd className="mt-2 text-xl font-semibold text-gray-900">Check your fit</dd><dd className="mt-1 text-sm text-gray-500">Confirm eligibility, intake and current fees</dd></div>
          </dl>
        </section>

        <div className="container mx-auto px-4">
          <section className="profile-reveal grid gap-8 border-b border-gray-200 py-14 md:grid-cols-[1fr_1.5fr] md:gap-16 md:py-20">
            <div><p className="profile-eyebrow">A clearer starting point</p><h2 className="heading-md mt-3">Know the programme.<br />Plan with confidence.</h2></div>
            <div className="space-y-6 text-gray-600">
              <p className="text-lg leading-relaxed">{profile.teaching}</p>
              <p>{veterinary ? 'This is an animal-health pathway. Evaluate veterinary career and licensing requirements separately from human medicine.' : 'Compare the programme, language requirements and full study budget against your academic background and career plans.'}</p>
              <a href={profile.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-blue-700 hover:underline">View official programme information <ExternalLink size={15} aria-hidden="true" /></a>
            </div>
          </section>

          <section id="fees" className="profile-reveal scroll-mt-24 py-14 md:py-20">
            <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="profile-eyebrow">Understand your investment</p><h2 className="heading-md mt-3">{profile.yearlyFees ? 'Your fees, year by year.' : 'Your fees, clearly laid out.'}</h2></div><p className="max-w-sm text-sm leading-relaxed text-gray-500">Academic fees from the supplied sheet. INR figures are illustrative estimates, not live conversions.</p></div>
            <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[1.65fr_1fr]">
              <div className="min-w-0">
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                  <>{profile.yearlyFees ? <YearlyFeesTable name={profile.name} rows={profile.yearlyFees} /> : <table className="w-full text-left text-sm"><caption className="sr-only">{profile.name} academic fee schedule</caption><thead className="bg-blue-50 text-blue-900"><tr><th scope="col" className="p-4 font-medium">Study period</th><th scope="col" className="p-4 text-right font-medium">Fee</th></tr></thead><tbody>
                    {[profile.firstYear, profile.semester].map(row => <tr key={row.label} className="border-t border-gray-100"><th scope="row" className="p-4 font-normal leading-relaxed text-gray-600">{row.label}</th><td className="p-4 text-right"><span className="block font-semibold text-gray-900">{formatFee(row.amount, row.currency)}</span><span className="mt-1 block text-xs text-gray-500">≈ {formatInr(row.inr)}</span></td></tr>)}
                  </tbody></table>}</>
                  <div className="border-t border-blue-100 bg-blue-50 p-5"><p className="text-xs font-semibold uppercase tracking-widest text-blue-700">{profile.yearlyFees ? 'Six-year college fees' : 'Full supplied academic schedule'}</p><p className="mt-2 text-xl font-semibold text-blue-950">{profile.total}</p><p className="mt-1 text-sm text-blue-800">≈ {formatInr(profile.totalInr)} at the sheet’s rates</p><p className="mt-3 text-sm leading-relaxed text-gray-600">{profile.totalNote}</p>{profile.yearlyFees && <div className="mt-4 border-t border-blue-200 pt-4"><p className="text-xs font-semibold uppercase tracking-widest text-blue-700">Six-year known subtotal · not all-inclusive</p><p className="mt-2 text-xl font-semibold text-blue-950">{formatFee(profile.yearlyFees.reduce((sum, row) => sum + row.amount + row.knownExtras, 0), 'USD')}</p><p className="mt-1 text-sm text-blue-800">≈ {formatInr(profile.yearlyFees.reduce((sum, row) => sum + row.inr + row.knownExtras * 80, 0))}</p><p className="mt-3 text-sm leading-relaxed text-gray-600">{profile.yearlyBudgetNote}</p></div>}</div>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-gray-500">{profile.yearlyFees ? 'Scroll the yearly table horizontally on smaller screens. Known extras include only quoted costs with confirmed billing periods. ' : ''}{profile.exchangeNote} Payable amounts depend on prevailing rates. Confirm the university’s current quotation before payment.</p>
              </div>
              <aside className="rounded-xl bg-blue-950 p-6 text-white sm:p-8 lg:sticky lg:top-24">
                <MessageCircle size={27} className="mb-5 text-blue-300" aria-hidden="true" /><h3 className="text-2xl font-semibold">Let’s talk through<br />your options.</h3><p className="mb-6 mt-4 text-sm leading-relaxed text-blue-100">Understand the fees and additional costs before you decide.</p>
                <ul className="mb-7 space-y-3 text-sm text-blue-50">{['Confirm current university fees', 'Review your academic eligibility', 'Plan documents and next steps'].map(text => <li key={text} className="flex gap-2"><Check size={17} className="shrink-0 text-blue-300" aria-hidden="true" />{text}</li>)}</ul>
                <Button asChild className="h-auto w-full whitespace-normal rounded-full bg-blue-600 py-3 text-white hover:bg-blue-700"><a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />Talk to an Admissions Expert</a></Button><p className="mt-3 text-center text-xs text-blue-200">Chat on WhatsApp</p>
                <p className="mt-5 text-center text-sm"><a href={callbackWhatsapp} target="_blank" rel="noopener noreferrer" className="rounded-sm text-blue-100 underline decoration-blue-300/50 underline-offset-4 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Prefer a callback? Ask us on WhatsApp.</a></p>
              </aside>
            </div>

            <div className="mt-10 grid gap-10 md:grid-cols-2">
              <div><h3 className="mb-4 text-lg font-semibold text-gray-900">Additional charges to plan for</h3><ul className="divide-y divide-gray-200">{profile.extras.map(row => <li key={row.label} className="flex justify-between gap-5 py-3 text-sm"><span className="text-gray-600">{row.label}</span><span className="shrink-0 font-medium text-gray-900">{formatFee(row.amount, row.currency)}</span></li>)}</ul></div>
              <div><h3 className="mb-4 text-lg font-semibold text-gray-900">Accommodation & everyday costs</h3><ul className="space-y-3 text-sm leading-relaxed text-gray-600">{profile.living.map(text => <li key={text} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-blue-600" aria-hidden="true" />{text}</li>)}</ul><p className="mt-5 border-t border-gray-200 pt-4 text-xs leading-relaxed text-gray-500">Flights and admission/service charges are excluded. Request a complete, itemised quotation to understand your total budget.</p></div>
            </div>
            <p className="mt-8 text-xs text-gray-500">Fee source: {profile.sourceName} · reviewed 09-12-2026 IST. Supplied fee sheet; subject to confirmation.</p>
          </section>
        </div>

        <section className="profile-reveal border-y border-blue-100 bg-blue-50/60"><div className="container mx-auto px-4 py-14 md:py-20"><p className="profile-eyebrow">From research to a clear next step</p><h2 className="heading-md mt-3">Your application starts with a conversation.</h2><ol className="mt-10 grid gap-8 md:grid-cols-3">{[
          ['Share your background', 'Tell us your academic results, preferred programme and study budget.'],
          ['Confirm your options', 'Review the university’s current eligibility, language requirements, intake and fees.'],
          ['Prepare your application', 'Get a tailored document checklist and confirm the university’s application process.'],
        ].map(([title, detail], index) => <li key={title} className="border-t border-blue-200 pt-5"><span className="text-sm font-semibold text-blue-600">0{index + 1}</span><h3 className="mb-3 mt-4 text-lg font-semibold text-gray-900">{title}</h3><p className="text-sm leading-relaxed text-gray-600">{detail}</p></li>)}</ol></div></section>

        <section className="profile-reveal container mx-auto grid gap-8 px-4 py-14 md:grid-cols-[1fr_1.5fr] md:gap-16 md:py-20"><div><p className="profile-eyebrow">Before you decide</p><h2 className="heading-md mt-3">Good questions.<br />Clear answers.</h2></div><Accordion type="single" collapsible>{faqs.map((faq, index) => <AccordionItem key={faq.question} value={`faq-${index}`}><AccordionTrigger className="text-left text-base font-medium">{faq.question}</AccordionTrigger><AccordionContent className="leading-relaxed text-gray-600">{faq.answer}</AccordionContent></AccordionItem>)}</Accordion></section>

        <section className="bg-blue-950 text-white"><div className="container mx-auto flex flex-col items-start justify-between gap-8 px-4 py-14 md:flex-row md:items-center md:py-16"><div><p className="text-xs font-semibold uppercase tracking-widest text-blue-300">Your next chapter</p><h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Your questions.<br />A conversation with an expert.</h2><p className="mt-4 max-w-lg text-sm leading-relaxed text-blue-100">Discuss your university options and next steps with our team.</p></div><Button asChild size="lg" className="h-auto whitespace-normal rounded-full bg-blue-600 px-7 py-4 text-white hover:bg-blue-700"><a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />Talk to an Admissions Expert</a></Button></div></section>
      </main>
      <Footer />
      <div className="profile-mobile-cta fixed inset-x-0 bottom-0 z-40 border-t border-blue-100 bg-white/95 p-3 backdrop-blur md:hidden"><Button asChild className="h-12 w-full rounded-full bg-blue-600 text-white hover:bg-blue-700"><a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />Talk to an Expert</a></Button></div>
    </div>
  );
}
