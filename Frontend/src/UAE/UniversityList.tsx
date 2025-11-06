import React from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import birmingham from "../../assets/logo_universities/UAE/Birmingham Dubai.png";
import heriot from "../../assets/logo_universities/UAE/Heriot-Watt.jpg";
import middlesex from "../../assets/logo_universities/UAE/Middlesex.png";
import murdoch from "../../assets/logo_universities/UAE/Murdoch.jpg";
import spjain from "../../assets/logo_universities/UAE/Global Management.png";
import manipal from "../../assets/logo_universities/UAE/Manipal.jpg";
import wollongong from "../../assets/logo_universities/UAE/Wollongong Dubai.png";
import amity from "../../assets/logo_universities/UAE/Amity.png";

const UAEUniversitiesSection: React.FC = () => {
  const universities = [
    { name: "University of Birmingham Dubai", img: birmingham },
    { name: "Heriot-Watt University Dubai", img: heriot },
    { name: "Middlesex University Dubai", img: middlesex },
    { name: "Murdoch University Dubai", img: murdoch },
    { name: "SP Jain School of Global Management", img: spjain },
    { name: "Manipal Academy Dubai", img: manipal },
    { name: "University of Wollongong Dubai", img: wollongong },
    { name: "Amity University Dubai", img: amity },
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ]
  };

  return (
    <section className="py-10 sm:py-16 bg-[#F9F9F9]  max-w-7xl mx-auto">
      <div className="container mx-auto px-4 sm:px-6 md:px-5">
        <div className="text-center mb-6 sm:mb-10">
          <h2 className="text-2xl md:text-4xl font-bold text-black mb-3">
            Top <span className="text-[#8cc63f]">Institutions</span> You Should Know
          </h2>
          <div className="w-16 h-[3px] bg-[#8cc63f] mx-auto mb-3"></div>
          {/* <p className="text-gray-600 max-w-xl sm:max-w-3xl mx-auto text-sm sm:text-base">
            The UAE is home to several highly ranked institutions that attract students from around the globe.
          </p> */}
        </div>

        {/* Carousel */}
        <Slider {...settings}>
          {universities.map((uni, index) => (
            <div key={index} className="px-2 sm:px-4">
              <div className="bg-white backdrop-blur-lg border border-gray-200 shadow-sm p-6 sm:p-8 flex flex-col items-center justify-center transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg h-48 sm:h-56 w-full max-w-[280px] sm:max-w-[320px] mx-auto rounded-xl">
                <div className="h-36 w-36 sm:h-28 sm:w-28">
                  <div className="bg-white h-full w-full flex items-center justify-center">
                    <img
                      src={uni.img}
                      alt={uni.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-[#2C2C2C] text-center">{uni.name}</h3>
                {/* <p className="text-xs sm:text-sm text-gray-600 text-center mt-1">{uni.main}</p>
                <p className="text-xs sm:text-sm text-[#C1272D] font-medium text-center mt-1">{uni.perk}</p> */}
              </div>
            </div>
          ))}
        </Slider>

        {/* CTA Button */}
        <div className="text-center mt-10 sm:mt-12">
          <button className="bg-[#8DC63F] hover:bg-[#7cb532] text-white font-bold py-2 sm:py-3 px-6 sm:px-8 rounded-full text-sm sm:text-lg transition-all duration-300 shadow-md">
            Get your UAE University Match
          </button>
        </div>
      </div>
    </section>
  );
};

export default UAEUniversitiesSection;
