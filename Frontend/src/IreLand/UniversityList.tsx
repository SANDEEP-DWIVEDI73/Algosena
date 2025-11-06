import React from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import trinity from '../../assets/logo_universities/Ireland/trinty.png';
import ucd from '../../assets/logo_universities/Ireland/ucd.jpg';
import ucc from '../../assets/logo_universities/Ireland/ucc.png';
import galway from '../../assets/logo_universities/Ireland/Galway.png'
import limerick from '../../assets/logo_universities/Ireland/limerick.png';
import dcu from '../../assets/logo_universities/Ireland/Dcu.png';
import maynooth from '../../assets/logo_universities/Ireland/maynooth.png';
import tudublin from '../../assets/logo_universities/Ireland/dublin.png';
import nci from '../../assets/logo_universities/Ireland/nci.png'
import tus from '../../assets/logo_universities/Ireland/tus.png';
import mtu from '../../assets/logo_universities/Ireland/mtu.png';
import atu from '../../assets/logo_universities/Ireland/atu.png';
import dbs from '../../assets/logo_universities/Ireland/Dublin Business School.png';
import griffith from '../../assets/logo_universities/Ireland/Griffith College.png';
import ibat from '../../assets/logo_universities/Ireland/ibat.png';

const IrelandUniversitiesSection: React.FC = () => {
  const universities = [
    { name: "Trinity College Dublin", img: trinity },
    { name: "University College Dublin", img: ucd },
    { name: "University College Cork", img: ucc },
    { name: "University of Galway", img: galway },
    { name: "University of Limerick", img: limerick },
    { name: "Dublin City University", img: dcu },
    { name: "Maynooth University", img: maynooth },
    { name: "Technological University Dublin", img: tudublin },
    { name: "National College of Ireland", img: nci },
     { name: "TUS: Midlands Midwest", img: tus },
     { name: "Munster Technological University", img: mtu },
     { name: "Atlantic Technological University", img: atu },
    { name: "Dublin Business School", img: dbs },
    { name: "Griffith College", img: griffith },
    { name: "IBAT College Dublin", img: ibat },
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
    <section className="py-10 sm:py-16 bg-[#F9F9F9] ">
      <div className="container mx-auto px-4 sm:px-6 md:px-2  max-w-7xl mx-auto">
        <div className="text-center mb-6 sm:mb-10">
          <h2 className="text-2xl md:text-4xl font-bold text-black mb-3">
            Top Ireland <span className="text-[#8cc63f]">Institutes</span> You Should Know 🎓
          </h2>
          <div className="w-16 h-[3px] bg-[#8cc63f] mx-auto mb-3"></div>
          {/* <p className="text-gray-600 max-w-xl sm:max-w-3xl mx-auto text-sm sm:text-base">
            Discover Ireland’s leading institutions known for academic excellence, research, and vibrant student life.
          </p> */}
        </div>

        {/* Carousel */}
        <Slider {...settings}>
          {universities.map((uni, index) => (
            <div key={index} className="px-2 sm:px-4">
              <div className="bg-white backdrop-blur-lg border border-gray-200 shadow-sm p-6 sm:p-8 flex flex-col items-center justify-center transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg h-48 sm:h-56 w-full max-w-[280px] sm:max-w-[320px] mx-auto rounded-xl">
                {/* Logo container */}
                <div className="h-36 w-36 sm:h-28 sm:w-28">
                  <div className="bg-white h-full w-full flex items-center justify-center">
                    <img
                      src={uni.img}
                      alt={uni.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>

                {/* University name */}
                <h3 className="mt-2 text-sm sm:text-base font-semibold text-[#2C2C2C] text-center">
                  {uni.name}
                </h3>

                {/* Optional extra info */}
                {/* <p className="text-xs sm:text-sm text-gray-600 text-center mt-1">{uni.main}</p>
                <p className="text-xs sm:text-sm text-[#C1272D] font-medium text-center mt-1">{uni.perk}</p> */}
              </div>
            </div>
          ))}
        </Slider>


        {/* CTA Button */}
        <div className="text-center mt-10 sm:mt-12">
          <button className="bg-[#8cc63f] hover:bg-green text-white font-bold py-2 sm:py-3 px-6 sm:px-8 rounded-full text-sm sm:text-lg transition-all duration-300 shadow-md">
            Find Your Ireland University Match
          </button>
        </div>
      </div>
    </section>
  );
};

export default IrelandUniversitiesSection;
