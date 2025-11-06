import React from 'react';
import { GraduationCap } from 'lucide-react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import lincolnLogo from '../../assets/logo_universities/NewZeland/LINCOLN.jpg';
import masseyLogo from '../../assets/logo_universities/NewZeland/MASSEY.jpg';
import waikatoLogo from '../../assets/logo_universities/NewZeland/WAIKATO.png';
import aucklandLogo from '../../assets/logo_universities/NewZeland/auckland.jpg';
import autLogo from '../../assets/logo_universities/NewZeland/auckland.png';   // AUT
import canterburyLogo from '../../assets/logo_universities/NewZeland/canterbury.png';
import otagoLogo from '../../assets/logo_universities/NewZeland/otago.jpg';
import wellingtonLogo from '../../assets/logo_universities/NewZeland/wellington.jpg';

const TopUniversity = () => {
  const nzUniversityList = [
    { university: "University of Auckland", location: "Auckland", rank: "#65", logo: aucklandLogo },
    { university: "University of Otago", location: "Dunedin", rank: "#206", logo: otagoLogo },
    { university: "Victoria University of Wellington", location: "Wellington", rank: "#241", logo: wellingtonLogo },
    { university: "University of Canterbury", location: "Christchurch", rank: "#256", logo: canterburyLogo },
    { university: "Massey University", location: "Multiple", rank: "#250–300", logo: masseyLogo },
    { university: "University of Waikato", location: "Hamilton", rank: "#301–350", logo: waikatoLogo },
    { university: "Lincoln University", location: "Lincoln", rank: "#407", logo: lincolnLogo },
    { university: "Auckland University of Technology (AUT)", location: "Auckland", rank: "#407", logo: autLogo },
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ]
  };

  return (
    <section className="py-10 sm:py-16 bg-[#F9F9F9]">
      <div className="container mx-auto px-4 sm:px-6 md:px-10">
        <h3 className="text-2xl md:text-4xl font-bold text-black mb-3 text-center">
          Top <span className="text-[#8cc63f]"> New Zealand </span> Institutions You Should Know
        </h3>
        <div className="w-16 h-[3px] bg-[#8cc63f] mx-auto mb-8"></div>

        <Slider {...settings}>
          {nzUniversityList.map((uni, i) => (
            <div key={i} className="px-3">
              <div className="bg-white border border-gray-100 p-6 rounded-xl shadow-sm hover:shadow-md transition duration-300 h-56 flex flex-col items-center justify-center">
                
                {/* Logo */}
                <div className="h-24 w-24 flex items-center justify-center mb-4">
                  <img
                    src={uni.logo}
                    alt={uni.university}
                    className="h-full w-full object-contain"
                  />
                </div>

                {/* University name */}
                <div className="flex items-center mb-2">
                 
                  <h4 className="font-semibold text-[#2C2C2C] text-center">{uni.university}</h4>
                </div>

                {/* Extra Info */}
                
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default TopUniversity;
