import React, { useState } from 'react';
import { Search, FileText, CheckCircle, ClipboardCheck } from 'lucide-react';

const AdmissionVisaSection = () => {
  const [activeTab, setActiveTab] = useState<'admission' | 'studentVisa'>('admission');

  const admissionSteps = [
    {
      icon: <Search className="w-8 h-8 text-sky-600" />,
      title: "Research & Choose Program",
      description:
        "Identify NZQA-accredited institutions and courses; review entry requirements (academic transcripts, English-language scores).",
      bg: "bg-sky-50",
    },
    {
      icon: <FileText className="w-8 h-8 text-purple-600" />,
      title: "Prepare Your Application",
      description:
        "Gather Marksheets and transcripts, English test results, CV/portfolio, statement of purpose.",
      bg: "bg-purple-50",
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-[#8cc63f]" />,
      title: "Receive Offer of Place",
      description:
        "Receive conditional or unconditional offer from the institution.",
      bg: "bg-green-50",
    },
    {
      icon: <ClipboardCheck className="w-8 h-8 text-yellow-600" />,
      title: "Confirm Your Place",
      description:
        "Sign and return the Offer Acceptance Form, pay first year tuition fee and obtain payment confirmation receipt.",
      bg: "bg-yellow-50",
    },
  ];

  const studentVisaSteps = [
    {
      title: 'Check Eligibility',
      description:
        'Ensure you have a valid 1st year Tuition fees payment receipt, fulfill requirements of funds, health insurance, and meet character & medical requirements.',
      bg: 'bg-green-50',
    },
    {
      title: 'Gather Documents',
      description:
        'Valid passport, First Year Tuition Fee Receipt, bank statements, insurance proof, police clearance certificate.',
      bg: 'bg-violet-50',
    },
    {
      title: 'Apply Online',
      description:
        'Complete Form INZ 1012, upload documents, and pay NZD 295 visa fee.',
      bg: 'bg-sky-50',
    },
    {
      title: 'After Submission',
      description:
        '4–8 weeks for processing; receive visa grant (e-visa confirmation).',
      bg: 'bg-yellow-50',
    },
    {
      title: 'Arrival & Enrolment',
      description:
        'Arrive 1–2 weeks before orientation; check in with your institution’s International Office; attend orientation sessions.',
      bg: 'bg-orange-50',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-black mb-3">
            <span className="text-[#8cc63f]">Admission & Visa</span>- Documents and Process for Studying in New Zealand
          </h2>
          <div className="w-16 h-[3px] bg-[#8cc63f] mx-auto mb-3"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Step-by-step guide to your New Zealand education journey
          </p>
        </div>

        {/* Toggle Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center mb-10 rounded-2xl max-w-md mx-auto bg-[#DFF5E3] w-full px-4 sm:px-12 py-2 gap-3">
          <button
            onClick={() => setActiveTab('admission')}
            className={`w-full sm:w-auto px-6 py-2 rounded-full font-semibold transition-all duration-300 flex items-center justify-center whitespace-nowrap ${
              activeTab === 'admission'
                ? 'bg-[#8DC63F] text-white shadow'
                : 'text-[#2C2C2C] hover:text-[#8DC63F]'
            }`}
          >
            Documents
          </button>

          <button
            onClick={() => setActiveTab('studentVisa')}
            className={`w-full sm:w-auto px-6 py-2 rounded-full font-semibold transition-all duration-300 flex items-center justify-center whitespace-nowrap ${
              activeTab === 'studentVisa'
                ? 'bg-[#C1272D] text-white shadow'
                : 'text-[#2C2C2C] hover:text-[#C1272D]'
            }`}
          >
           Visa Process
          </button>
        </div>

        {/* Admission Steps */}
        {activeTab === 'admission' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {admissionSteps.map((step, index) => (
              <div
                key={index}
                className={`${step.bg} border border-gray-200 p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-1`}
              >
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-white p-3 rounded-full shadow-md">
                    {step.icon}
                  </div>
                </div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2 text-center">
                  {step.title}
                </h4>
                <p className="text-sm text-gray-600 text-center">{step.description}</p>
              </div>
            ))}
          </div>
        )}

        {/* Student Visa Steps */}
        {activeTab === 'studentVisa' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {studentVisaSteps.map((step, index) => (
              <div
                key={index}
                className={`rounded-xl shadow-md p-6 transition duration-300 hover:shadow-xl ${step.bg}`}
              >
                <h4 className="text-lg font-semibold text-gray-800 mb-2">{step.title}</h4>
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <button className="px-8 py-4 rounded-full font-bold text-lg bg-[#8DC63F] hover:bg-[#C1272D] text-white transition-all duration-300 shadow-md hover:shadow-xl">
            {activeTab === 'admission' ? 'Talk to an Expert Advisor' : 'Get Visa Guidance Now'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default AdmissionVisaSection;
