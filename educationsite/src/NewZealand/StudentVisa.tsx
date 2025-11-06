import { Clock, Calendar, GraduationCap, Briefcase, Info } from 'lucide-react';
import React, { useState } from 'react';

const VisaInfoSection = () => {
  const [activeTab, setActiveTab] = useState<'student' | 'poststudy'>('student');

  const studyWorkRights = [
    {
      level: "International Students in New Zealand",
      studyLimit: "Up to 25 hours per week",
      holidayLimit: "Full-time",
      color: "from-[#F0FFF4] to-white border-[#CDEFD4]"
    }
  ];

  const postStudyVisas = [
    {
      title: 'Post-Study Work Visa',
      eligibility:
        'Completed an NZQA-approved qualification: Degree (Level 7+) or Level 7 or below on the eligible list.',
      duration: 'Up to 3 years for degrees (Level 7+); equal to study time for Level 7 or below.',
      rights: 'Any employer (degrees); Related field only (non-degree)',
      bg: 'bg-gradient-to-br from-green-100 to-white',
    },
    {
      title: 'Work to Residence Visa',
      eligibility:
        'Hold a Post-Study Work Visa and meet Green List or Skilled Migrant criteria.',
      duration: 'Initial 30-month work visa, then residence.',
      rights: 'Any employer',
      bg: 'bg-gradient-to-br from-purple-100 to-white',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-4xl font-bold text-black mb-3">
            Working Rights <span className="text-[#8cc63f]">in New Zealand</span> for International Students
          </h2>  
          <div className="w-16 h-[3px] bg-[#8cc63f] mx-auto mb-3"></div>

          {/* Toggle Buttons */}
          <div className="flex justify-center items-center gap-2 sm:gap-4 mb-10 bg-white rounded-2xl p-2 max-w-xl mx-auto shadow-md flex-wrap sm:flex-nowrap">
            <button
              onClick={() => setActiveTab('student')}
              className={`w-full sm:w-auto px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center justify-center whitespace-nowrap ${
                activeTab === 'student'
                  ? 'bg-[#8DC63F] text-white shadow'
                  : 'text-[#2C2C2C] hover:text-[#8DC63F]'
              }`}
            >
              <GraduationCap className="w-5 h-5 mr-2" />
              While Studying
            </button>
            <button
              onClick={() => setActiveTab('poststudy')}
              className={`w-full sm:w-auto px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center justify-center whitespace-nowrap ${
                activeTab === 'poststudy'
                  ? 'bg-[#C1272D] text-white shadow'
                  : 'text-[#2C2C2C] hover:text-[#C1272D]'
              }`}
            >
              <Briefcase className="w-5 h-5 mr-2" />
              After Graduation
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'student' ? (
          <div className="space-y-10 ">
            <div className="flex justify-center">
              {studyWorkRights.map((item, index) => (
                <div
                  key={index}
                  className={`bg-gradient-to-br ${item.color} border-2 rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300`}
                >
                  <h4 className="text-xl font-bold text-[#2C2C2C] mb-6 text-center">{item.level}</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm">
                      <div className="flex items-center">
                        <Clock className="w-6 h-6 text-[#8DC63F] mr-3" />
                        <span className="text-[#2C2C2C] font-medium">During Study Periods</span>
                      </div>
                      <span className="text-[#2C2C2C] font-bold text-lg pl-4">{item.studyLimit}</span>
                    </div>
                    <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm">
                      <div className="flex items-center">
                        <Calendar className="w-6 h-6 text-[#8DC63F] mr-3" />
                        <span className="text-[#2C2C2C] font-medium">During Holidays/Breaks </span>
                      </div>
                      <span className="text-[#2C2C2C] font-bold text-lg">{item.holidayLimit}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

        
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {postStudyVisas.map((visa, index) => (
              <div
                key={index}
                className={`rounded-xl p-6 shadow-md hover:shadow-lg transition duration-300 ${visa.bg}`}
              >
                <h4 className="text-xl font-bold text-gray-800 mb-3">
                  {visa.title}
                </h4>
                <p className="text-sm text-gray-700 mb-2">
                  <span className="font-semibold">Eligibility: </span>
                  {visa.eligibility}
                </p>
                <p className="text-sm text-gray-700 mb-2">
                  <span className="font-semibold">Duration: </span>
                  {visa.duration}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Work Rights: </span>
                  {visa.rights}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default VisaInfoSection;
