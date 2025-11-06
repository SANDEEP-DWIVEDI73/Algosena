import React, { useState } from 'react';
import {
  GraduationCap,
  BookOpen,
  Landmark,
  Home,
  Utensils,
  Car,
  Phone,
  Briefcase,
  MapPin,
  Calculator,
} from 'lucide-react';

const TuitionLivingGermanySection = () => {
  const [activeTab, setActiveTab] = useState<'tuition' | 'living'>('tuition');

  const accentColor = '#8cc63f';

  const tuitionFees = [
    {
      icon: <Landmark className="w-10 h-10 text-blue-600" />,
      degree: 'Public Universities',
      fee: 'Low or No Tuition Fees',
      description: "Most bachelor's & master's programs have minimal or zero fees",
      color: 'bg-blue-50 border-blue-200',
    },
    {
      icon: <GraduationCap className="w-10 h-10 text-[#8cc63f]" />,
      degree: 'Private Universities',
      fee: '€5,000 – €20,000 / semester',
      description: "Charged for bachelor's and master's programs",
      color: 'bg-green-50 border-green-200',
    },
    {
      icon: <BookOpen className="w-10 h-10 text-purple-600" />,
      degree: 'International Programs',
      fee: '€5,000 – €30,000 / semester',
      description: 'Specialized courses for global students',
      color: 'bg-purple-50 border-purple-200',
    },
  ];

  const costBreakdown = {
    germany: {
      totalRange: '€11,904/year',
      visaRequirement: '€992/month in a blocked account',
      items: [
        { icon: <Home className="w-5 h-5" />, category: 'Accommodation (shared)', cost: '€350 – €600/month', annual: '€4,200 – €7,200' },
        { icon: <Utensils className="w-5 h-5" />, category: 'Food & Groceries', cost: '€150 – €250/month', annual: '€1,800 – €3,000' },
        { icon: <Car className="w-5 h-5" />, category: 'Transport', cost: '€70 – €100/month', annual: '€840 – €1,200' },
        { icon: <Phone className="w-5 h-5" />, category: 'Misc. (phone, internet)', cost: '€30 – €50/month', annual: '€360 – €600' },
      ],
    },
  };
  const data = costBreakdown.germany;

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-black mb-3">
            Cost of <span className="text-[#8cc63f]">Studying & Living</span> in Germany 
          </h2>
          <div className="w-16 h-[3px] bg-[#8cc63f] mx-auto mb-3"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Plan your Germany education budget with a breakdown of tuition and living expenses.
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
            Living Expenses
          </button>
        </div>

        {/* Conditional Content */}
        {activeTab === 'tuition' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                <div className="bg-[#F0FAF2] text-[#2C2C2C] text-3xl font-bold px-6 py-3 rounded-xl shadow-sm text-center">
                  {data.totalRange}
                </div>
                <p className="text-sm sm:text-lg text-gray-700 mt-2 text-center break-words">
                  Minimum Proof for Visa: {data.visaRequirement}
                </p>
              </div>

              {/* Expense Breakdown */}
              <div className="space-y-4">
                {data.items.map((item, i) => (
                  <ExpenseItem
                    key={i}
                    icon={item.icon}
                    title={item.category}
                    monthly={item.cost}
                    annually={item.annual}
                  />
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="text-center mt-10">
              <button className="bg-[#8cc63f] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-lime-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
                Estimate My Germany Budget
              </button>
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

export default TuitionLivingGermanySection;
