import React from 'react';
import boy1 from '../../Assets/boy1.png';
import boy2 from '../../Assets/boy2.png';
const Secondsection = () => {
  return (
    <div className='px-[0.7rem] font-medium pt-[4rem] text-[#391f14] md:pt-[6.8rem] text-[1rem] text-left md:text-[2rem] font-serif bg-[#f5f5f5] md:flex md:flex-col md:items-center md:pl-[1.1rem]'>

      {/* Heading */}
      <h2 className='text-center'>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit tellus,
        <br className='lg:block hidden' />
        luctus ullamcorper
        <br className='md:hidden sm:block' />
        mattis, pulvinar dapibus.
      </h2>

      {/* Main Content */}
      <div className='mt-[3rem] flex flex-col md:flex-row md:gap-12 lg:gap-60 lg:mt-[5rem] md:w-full md:max-w-[1200px]'>

        {/* Left */}
        <div className='flex flex-col gap-6 md:gap-8 mb-[1.7rem]'>
          <h2 className='text-[#a85432]'>
            Ullamcorper mattis,
            <br className='hidden md:block' />
            pulvinar dapibus.
          </h2>

          <p className='text-[#64676c] text-[0.85rem] sm:text-[1rem] md:text-[1.1rem] lg:text-[1rem] font-thin font-sans'>
            Leather detail shoulder contrastic colour
            <br className='hidden lg:block' />
            contour stunning silhouette working
            <br className='hidden md:block' />
            peplum.
            <br className='hidden lg:block' />
            Statement buttons cover-up tweaks patch.
          </p>

          <button className='text-white bg-[#a85432] px-6 py-3 md:px-8 md:py-4 md:text-[1.3rem] w-max font-sans'>
            Learn More
          </button>
        </div>

        {/* Right */}
        <div className='flex justify-center md:w-[50%] lg:relative'>
          <img
            src={boy1}
            alt=""
            className='h-[20rem] md:h-[24rem] lg:h-[33.56rem] w-full object-contain'
          />

          <img
            src={boy2}
            alt=""
            className='hidden lg:block absolute lg:top-[17rem] lg:left-[17.55rem] lg:h-[20rem]'
          />
        </div>

      </div>
    </div>
  );
};

export default Secondsection;
