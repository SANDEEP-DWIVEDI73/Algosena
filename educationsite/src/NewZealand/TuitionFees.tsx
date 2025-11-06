import React, { useState } from 'react';
import {
  GraduationCap,
  BookOpen,
  Briefcase,
  FlaskConical,
  MapPin,
  Home,
  Utensils,
  Car,
  Phone,
} from 'lucide-react';

const TuitionLivingNewZealandSection = () => {
  const [activeTab, setActiveTab] = useState<'tuition' | 'living'>('tuition');

  // Tuition Fees Data
  const tuitionFees = [
    {
      icon: <GraduationCap className="w-10 h-10 text-blue-600" />,
      degree: 'Undergraduate',
      fee: '$25,000 – $45,000 NZD',
      description: "Per year for Bachelor's programs",
      color: 'bg-blue-50 border-blue-200',
    },
    {
      icon: <BookOpen className="w-10 h-10 text-purple-600" />,
      degree: 'Postgraduate',
      fee: '$27,000 – $40,000 NZD',
      description: "Per year for Master's programs",
      color: 'bg-purple-50 border-purple-200',
    },
    {
      icon: <Briefcase className="w-10 h-10 text-[#8cc63f]" />,
      degree: 'MBA',
      fee: '$31,000 – $50,000 NZD',
      description: 'Per year for business programs',
      color: 'bg-green-50 border-green-200',
    },
    {
      icon: <FlaskConical className="w-10 h-10 text-red-600" />,
      degree: 'PhD (International)',
      fee: '$7,500 – $10,000 NZD',
      description: 'Subsidized tuition for international students',
      color: 'bg-red-50 border-red-200',
    },
  ];

  // Cost of Living Data
  const costBreakdown = {
    newzealand: {
      totalRange: 'NZD $15,000 – $20,000',
      visaRequirement: 'NZD $20,000/year',
      items: [
        {
          icon: <Home className="w-5 h-5 text-gray-600" />,
          category: 'Accommodation (shared)',
          monthly: '$800 – $1,200/month',
          annually: '$10,000 – $14,000/year',
        },
        {
          icon: <Utensils className="w-5 h-5 text-gray-600" />,
          category: 'Food & Groceries',
          monthly: '$300 – $500/month',
          annually: '$3,600 – $6,000/year',
        },
        {
          icon: <Car className="w-5 h-5 text-gray-600" />,
          category: 'Transport',
          monthly: '$100 – $150/month',
          annually: '$1,200 – $1,800/year',
        },
        {
          icon: <Phone className="w-5 h-5 text-gray-600" />,
          category: 'Misc. (phone, internet)',
          monthly: '$50 – $100/month',
          annually: '$600 – $1,200/year',
        },
      ],
    },
  };
  const data = costBreakdown.newzealand;

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-black mb-3">
            Cost of <span className="text-[#8cc63f]">Studying</span> in New Zealand
          </h2>
          <div className="w-16 h-[3px] bg-[#8cc63f] mx-auto mb-3"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Plan your New Zealand education budget with a breakdown of tuition and living expenses.
          </p>
        </div>

        {/* Tab Switch */}
        <div className="flex flex-col sm:flex-row justify-center items-center mb-10 rounded-2xl max-w-md mx-auto bg-[#DFF5E3] w-full px-4 sm:px-12 py-2 gap-3">
          <button
            onClick={() => setActiveTab('tuition')}
            className={`w-full sm:w-auto px-6 py-2 rounded-full font-semibold transition-all duration-300 flex items-center justify-center whitespace-nowrap ${
              activeTab === 'tuition'
                ? 'bg-[#8DC63F] text-white shadow'
                : 'text-[#2C2C2C] hover:text-[#8DC63F]'
            }`}
          >
            <GraduationCap className="w-5 h-5 mr-2" />
            Tuition Fees
          </button>

          <button
            onClick={() => setActiveTab('living')}
            className={`w-full sm:w-auto px-6 py-2 rounded-full font-semibold transition-all duration-300 flex items-center justify-center whitespace-nowrap ${
              activeTab === 'living'
                ? 'bg-[#C1272D] text-white shadow'
                : 'text-[#2C2C2C] hover:text-[#C1272D]'
            }`}
          >
            <Home className="w-5 h-5 mr-2" />
            Living Expenses
          </button>
        </div>

        {/* Conditional Content */}
        {activeTab === 'tuition' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {tuitionFees.map((item, index) => (
              <div
                key={index}
                className={`${item.color} border-2 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center`}
              >
                <div className="flex justify-center mb-2">
                  <div className="p-2 bg-white rounded-full shadow-md">{item.icon}</div>
                </div>
                <div className="bg-[#8cc63f] text-white px-4 py-1 rounded-full text-sm font-bold mb-1 inline-block">
                  {item.degree}
                </div>
                <div className="text-lg font-bold text-gray-800 mb-1">{item.fee}</div>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="mb-10">
            <div className="max-w-lg mx-auto bg-white rounded-2xl p-8 border border-[#8DC63F] shadow-lg">
              {/* Total Cost */}
              <div className="flex flex-col items-center justify-center mb-6">
                <MapPin className="w-8 h-8 text-[#8DC63F] mb-2" />
                <div className="bg-[#F0FAF2] text-[#2C2C2C] text-3xl font-bold px-6 py-3 rounded-xl shadow-sm">
                  {data.totalRange} / year
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Minimum Proof for Visa: {data.visaRequirement}
                </p>
              </div>

              {/* Expense Breakdown */}
              <div className="space-y-4">
                {data.items.map((item, index) => (
                  <ExpenseItem
                    key={index}
                    icon={item.icon}
                    title={item.category}
                    monthly={item.monthly}
                    annually={item.annually}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

const ExpenseItem = ({ icon, title, monthly, annually }: any) => (
  <div className="flex flex-col border-b border-gray-200 pb-3 pt-2">
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
      {/* Icon + Title */}
      <div className="flex items-center gap-3 mb-1 sm:mb-0">
        <div className="bg-gray-100 p-2 rounded-full">
          {icon}
        </div>
        <span className="font-medium text-gray-800">{title}</span>
      </div>
      {/* Monthly + Annual together */}
      <div className="flex flex-col sm:items-end ml-9 sm:ml-0">
        <span className="text-gray-800 font-semibold">{monthly}</span>
        <span className="text-xs sm:text-sm text-gray-500">{annually}</span>
      </div>
    </div>
  </div>
);

export default TuitionLivingNewZealandSection;
