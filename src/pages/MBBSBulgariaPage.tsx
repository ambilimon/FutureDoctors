import { useEffect } from "react";
import MBBSCountryTemplate from "@/templates/MBBSCountryTemplate";

const MBBSBulgariaPage = () => {
  // Country-specific data
  const countryData = {
    countryName: "Bulgaria",
    heroImage: "/UNIVERSITY IMAGES/BULGARIA/Bulgaria.jpeg",
    countryDescription: [
      "Bulgaria has become a premier destination for international students seeking quality medical education at affordable costs. As a member of the European Union, Bulgarian medical degrees are recognized globally, offering students a prestigious qualification that opens doors to medical practice worldwide.",
      "With a rich history of medical education dating back over a century, Bulgarian universities offer a blend of traditional medical teaching and modern medical technologies. Medical programs are taught entirely in English, eliminating language barriers for international students while maintaining European standards of education."
    ],
    degreeAwarded: "M.D. (Doctor of Medicine) - EU Recognized",
    duration: "6 years (including clinical rotations)",
    teachingMedium: "English",
    eligibilityCriteria: "50% in PCB (Physics, Chemistry, Biology) in 12th",
    advantages: [
      { text: "EU-recognized medical degrees with global acceptance" },
      { text: "Pleven tuition of €9,000 per year in the supplied fee sheet" },
      { text: "English medium instruction throughout the program" },
      { text: "Pleven admission includes Biology and Chemistry entry exams" },
      { text: "Modern infrastructure and state-of-the-art facilities" },
      { text: "Safe and friendly environment for international students" },
      { text: "Opportunity to work in EU countries after graduation" },
      { text: "Low cost of living (€300-400 per month)" }
    ],
    colleges: [
    {
      id: 27,
      name: "Medical University Pleven",
      country: "Bulgaria",
      city: "Pleven",
      tuitionFee: 9000,
        currency: "EUR",
      image: "/UNIVERSITY IMAGES/BULGARIA/PLEVEN.jpg",
        facilities: ["Modern Laboratories", "Digital Library", "Simulation Center", "University Hospital", "Research Centers"],
      rating: 4.3,
        description: "Modern medical university with European standards of education and advanced facilities."
      }
    ],
    admissionProcess: [
                  {
                    step: "Document Preparation",
                    desc: "Prepare necessary documents including high school certificates, transcripts, passport, and passport-sized photographs."
                  },
                  {
                    step: "Application Submission",
                    desc: "Apply directly to the university or through an authorized representative with all required documents."
                  },
                  {
                    step: "Entrance Examination",
                    desc: "Medical University Pleven requires Biology and Chemistry entry exams. Confirm the applicable requirements for your intake."
                  },
                  {
                    step: "Acceptance Letter",
                    desc: "Upon successful application review, the university issues an acceptance letter required for visa application."
                  },
                  {
                    step: "Visa Application",
                    desc: "Apply for a student visa at the Bulgarian embassy with the acceptance letter, medical insurance, and financial statements."
                  },
                  {
                    step: "Travel & Enrollment",
                    desc: "Travel to Bulgaria and complete the formal enrollment process at the university."
                  }
    ],
    eligibilityItems: [
      { text: "Minimum 50% marks in Physics, Chemistry, and Biology in 12th grade (10+2)" },
      { text: "NEET qualification (for Indian students)" },
      { text: "Minimum age of 17 years" },
      { text: "Good health condition" },
      { text: "Valid passport" }
    ],
    documents: [
      { text: "10th & 12th Mark Sheets" },
      { text: "NEET Score Card (for Indian students)" },
      { text: "Valid Passport (minimum 1 year validity)" },
      { text: "Passport-sized Photographs" },
      { text: "Birth Certificate" },
      { text: "Medical Fitness Certificate" },
      { text: "Student Visa" },
      { text: "Health Insurance" },
      { text: "Police Clearance Certificate" }
    ],
    feeStructure: [
      { name: "Tuition Fee (per year)", cost: "9,000 EUR (Pleven supplied sheet)" },
      { name: "Hostel Fee (per month)", cost: "250 EUR/month (Pleven supplied sheet)" },
      { name: "Food Expenses (per month)", cost: "150 - 200 EUR (Pleven supplied sheet)" },
      { name: "Other charges", cost: "See Pleven profile for itemised mandatory extras" },
      { name: "Tuition Total for 6 Years", cost: "54,000 EUR tuition only (Pleven supplied sheet)", isHighlighted: true }
    ],
    faqs: [
      {
        question: "Is MBBS from Bulgaria recognized in India?",
        answer: "Yes, MBBS degrees from Bulgarian universities are recognized by the National Medical Commission (NMC) in India. Graduates need to qualify the NEXT (National Exit Test) to practice medicine in India after completing their degree."
      },
      {
        question: "What is the cost of studying MBBS in Bulgaria?",
        answer: "The supplied Pleven sheet quotes €9,000 per year for tuition, with hostel and living expenses charged separately. Confirm current fees before applying."
      },
      {
        question: "Is NEET required for MBBS admission in Bulgaria?",
        answer: "According to NMC guidelines, Indian students must qualify in NEET to study MBBS abroad. While Bulgarian universities do not require NEET scores for admission, Indian students need a valid NEET qualification to be eligible for practice in India after graduation."
      },
      {
        question: "What are the opportunities after completing MBBS from Bulgaria?",
        answer: "After completing MBBS from Bulgaria, graduates can pursue postgraduate studies in European countries, work in EU hospitals, or return to India to practice medicine after clearing the NEXT exam. The EU-recognized degree offers global opportunities in healthcare."
      }
    ]
  };

  return <MBBSCountryTemplate {...countryData} />;
};

export default MBBSBulgariaPage; 