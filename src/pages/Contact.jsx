import React from 'react'
import hero from '../Assets/heroContact.png'
import GetInTouch from '../components/ContactComponents/GetInTouch'
import HotelTop from '../components/HomeComponents/HotelTop'
import Footer from '../components/HomeComponents/Footer'
const Contact = () => {
  return (
    <div className='tracking-wide'>
        <div className="flex flex-col lg:flex-row relative tracking-wide">
                    {/* LEFT */}
                    <div className="w-full lg:w-[65%] bg-[#391f14] h-[25rem] lg:h-auto md:h-[40rem]"></div>
            
                    {/* MIhttp://localhost:5174/DDLE TEXT */}
                    <div className="absolute left-6 top-24 lg:left-[10.3rem] lg:top-[13.25rem] text-left lg:text-left text-white">
                      {/* Small screens text left aligned with padding */}
                      <h1 className="font-serif font-semibold text-[2rem] sm:text-[4rem] md:text-[5rem] lg:text-[5rem] leading-tight">
                       Contact Us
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
                    </div>
            
                    {/* RIGHT IMAGE */}
                    <div className="hidden lg:block w-full">
                      <img src={hero} alt="" className="w-[912.6rem] h-[33.25rem] object-cover" />
                    </div>
                  </div>
        {/* Get in touch */}
      <div className='flex flex-col py-[10rem] gap-[5rem] pt-[5rem] lg:pt-[10rem] lg:px-0'>
          <HotelTop/>
  <GetInTouch/>
      </div>
      <Footer/>
    </div>
  )
}

export default Contact