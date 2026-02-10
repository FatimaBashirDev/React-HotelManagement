import React from "react";
import Secondsection from "../components/HomeComponents/Secondsection";
import hero from "../Assets/hero.png";
import Slider from "../components/HomeComponents/Slider";
import Hotel from "../components/HomeComponents/Hotel";
import Acommadation from "../components/HomeComponents/Cards/Acommadation";
import accommodation1 from "../Assets/acommodation1.png";
import accommodation2 from "../Assets/acommodation2.png";
import accommodation3 from "../Assets/acommodation3.png";
import AccommodationBanner from "../components/HomeComponents/AccommodationBanner";
import Acommodationlist from "../components/HomeComponents/Acommodationlist";
import Footer from "../components/HomeComponents/Footer";
const Home = ({ img }) => {
  return (
    <div className=" text-white tracking-wide">
      {/* HERO SECTION */}
      <div className="flex flex-col lg:flex-row relative">
        {/* LEFT */}
        <div className="w-full lg:w-[30%] bg-[#391f14] h-[25rem] lg:h-auto md:h-[40rem]"></div>

        {/* MIhttp://localhost:5174/DDLE TEXT */}
        <div className="absolute left-6 top-24 lg:left-[10.3rem] lg:top-[13.25rem] text-left lg:text-left">
          {/* Small screens text left aligned with padding */}
          <h1 className="font-serif font-semibold text-[2rem] sm:text-[4rem] md:text-[5rem] lg:text-[5rem] leading-tight">
            World Class <br />
            Accommodation
          </h1>
          <p className="text-[1rem] sm:text-[1.125rem] md:text-[1.25rem] md:-mt-4 font-medium mt-5 sm:pt-10">
            Discover a hotel that defines
            <span className="hidden md:inline">
              <br />a new{" "}
            </span>
            <span className="md:hidden">
              {" "}
              a new <br />{" "}
            </span>
            dimension of luxury.
          </p>
          <button className="bg-[#a85432] px-[2rem] sm:px-[2.5rem] md:px-[2.55rem] py-[1rem] sm:py-[1.25rem] md:py-[1rem] font-medium text-[1rem] sm:text-[1.25rem] md:text-[1.3rem] mt-6 md:mt-9">
            View More
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hidden lg:block w-full">
          <img src={hero} alt="" className="w-full h-[55rem] object-cover" />
        </div>
      </div>
      {/* second section */}
      <Secondsection />
      {/* Slider */}
      <Slider />
      {/* Hotel Preview */}
      <Hotel />
         <div className="px-3 pt-28 flex flex-col gap-6 md:gap-0 md:flex-row md:flex-wrap lg:flex-nowrap lg:flex-row lg:px-[10rem] lg:gap-0">
        <Acommadation img={accommodation1} />{" "}
        <Acommadation img={accommodation2} />{" "}
        <Acommadation img={accommodation3} />{" "}
      </div>
        <AccommodationBanner/>
    <Acommodationlist/>
    <Footer/>
    </div>
  );
};

export default Home;
