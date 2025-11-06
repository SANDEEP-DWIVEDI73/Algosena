import React, { useState } from "react";
import {
  GraduationCap,
  BookOpen,
  Briefcase,
  Home,
  MapPin,
  Utensils,
  Car,
  Phone,
  Calculator,
} from "lucide-react";
import backgroundImage from "../../assets/london-CRmEUe1m.png";

const TuitionLivingUAESection = () => {
  const [activeTab, setActiveTab] = useState<"tuition" | "living">("tuition");
  const accentColor = "#8cc63f";

  const tuitionFees = [
    {
      icon: <GraduationCap className="w-10 h-10 text-blue-600" />,
      degree: "Undergraduate (Bachelor’s)",
      fee: "AED 37,000 – AED 115,000",
      description: "Per year tuition fee range for undergraduate programs",
      color: "bg-blue-50 border-blue-200",
    },
    {
      icon: <BookOpen className="w-10 h-10 text-purple-600" />,
      degree: "Postgraduate (Master’s)",
      fee: "AED 48,000 – AED 135,000",
      description: "Per year tuition fee range for postgraduate programs",
      color: "bg-purple-50 border-purple-200",
    },
    {
      icon: <Briefcase className="w-10 h-10 text-[#8cc63f]" />,
      degree: "MBA / Executive Programs",
      fee: "AED 65,000 – AED 150,000",
      description: "Per year tuition fee range for MBA and executive programs",
      color: "bg-green-50 border-green-200",
    },
  ];

  const costBreakdown = {
    uae: {
      totalRange: "Approx. AED 48,000/year",
      visaRequirement: "Varies by program and emirate",
      items: [
        { icon: <Home className="w-5 h-5" />, category: "Accommodation (shared/private)", cost: "AED 1,500 – AED 3,500/month", annual: "AED 18,000 – AED 42,000" },
        { icon: <Utensils className="w-5 h-5" />, category: "Food & Groceries", cost: "AED 800 – AED 1,200/month", annual: "AED 9,600 – AED 14,400" },
        { icon: <Car className="w-5 h-5" />, category: "Transportation", cost: "AED 300 – AED 500/month", annual: "AED 3,600 – AED 6,000" },
        { icon: <Phone className="w-5 h-5" />, category: "Utilities & Internet", cost: "AED 300 – AED 600/month", annual: "AED 3,600 – AED 7,200" },
        { icon: <Calculator className="w-5 h-5" />, category: "Personal Expenses", cost: "AED 300 – AED 700/month", annual: "AED 3,600 – AED 8,400" },
      ],
    },
  };
  const data = costBreakdown.uae;

  return (
    <section
      className="py-16 bg-cover bg-center bg-no-repeat relative overflow-x-hidden"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="backdrop-blur-md py-12">
        <div className="container mx-auto px-6">
          {/* Title */}
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-black mb-3">
              Cost of <span className="text-[#8cc63f]">Studying & Living</span> in UAE
            </h2>
            <div className="w-16 h-[3px] bg-[#8cc63f] mx-auto mb-3"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Plan your UAE education budget with a breakdown of tuition and living expenses.
            </p>
          </div>

          {/* Toggle Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center mb-10 rounded-2xl max-w-md mx-auto bg-[#DFF5E3] w-full px-4 sm:px-12 py-2 gap-3">
            <button
              onClick={() => setActiveTab("tuition")}
              className={`w-full sm:w-auto px-6 py-2 rounded-full font-semibold transition-all duration-300 flex items-center justify-center whitespace-nowrap ${
                activeTab === "tuition"
                  ? "bg-[#8DC63F] text-white shadow"
                  : "text-[#2C2C2C] hover:text-[#8DC63F]"
              }`}
            >
              Tuition Fees
            </button>

            <button
              onClick={() => setActiveTab("living")}
              className={`w-full sm:w-auto px-6 py-2 rounded-full font-semibold transition-all duration-300 flex items-center justify-center whitespace-nowrap ${
                activeTab === "living"
                  ? "bg-[#C1272D] text-white shadow"
                  : "text-[#2C2C2C] hover:text-[#C1272D]"
              }`}
            >
              Living Expenses
            </button>
          </div>

          {/* Conditional Content */}
          {activeTab === "tuition" ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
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
              <div className="max-w-lg mx-auto bg-[#F9F9F9]/70 backdrop-blur-sm rounded-xl p-6 sm:p-8 border-2 border-[var(--accent)] shadow-xl" style={{ ["--accent" as any]: accentColor }}>
                {/* Total Cost */}
                <div className="text-center mb-6">
                  <MapPin className="w-8 h-8 mb-2" style={{ color: accentColor }} />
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

              {/* Key Insights */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 sm:p-8 shadow-lg border border-gray-200 mt-8">
                <h4 className="text-lg sm:text-xl font-bold text-[#2C2C2C] mb-4 text-center">
                  Key Insights
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  <InsightItem
                    icon={<Calculator className="w-6 h-6 text-[#2B6CB0]" />}
                    title="AED 48K/year"
                    description="Typical student budget range"
                    color="#2B6CB0"
                  />
                  <InsightItem
                    icon={<Briefcase className="w-6 h-6 text-[#C1272D]" />}
                    title="Work while studying"
                    description="Full–Time work can offset living expenses"
                    color="#C1272D"
                  />
                  <InsightItem
                    icon={<Home className="w-6 h-6 text-[#2C2C2C]" />}
                    title="Flexible Accommodation"
                    description="Options from shared flats to private studios"
                    color="#2C2C2C"
                  />
                </div>
              </div>

              {/* CTA */}
              <div className="text-center mt-10">
                <button className="bg-[#8cc63f] text-white px-6 py-4 w-full sm:w-auto rounded-full font-semibold text-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Estimate My UAE Budget
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

// Reusable Expense Item (responsive)
const ExpenseItem = ({ icon, title, monthly, annually }: any) => (
  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-gray-200 pb-3 pt-2">
    <div className="flex items-center gap-3 mb-1 sm:mb-0">
      <div className="bg-gray-100 p-2 rounded-full">{icon}</div>
      <span className="font-medium text-gray-800 break-words">{title}</span>
    </div>
    <div className="flex flex-col sm:items-end ml-9 sm:ml-0">
      <span className="text-gray-800 font-semibold">{monthly}</span>
      <span className="text-xs sm:text-sm text-gray-500">{annually}</span>
    </div>
  </div>
);

// Reusable Insight Item
type InsightItemProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
};
const InsightItem = ({ icon, title, description, color }: InsightItemProps) => (
  <div className="text-center">
    <div className="rounded-full p-3 w-12 h-12 mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: `${color}20` }}>
      {icon}
    </div>
    <h5 className="font-bold text-[#2C2C2C] mb-2 break-words">{title}</h5>
    <p className="text-sm text-gray-600">{description}</p>
  </div>
);

export default TuitionLivingUAESection;
