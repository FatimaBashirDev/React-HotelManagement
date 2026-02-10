import React, { useRef } from 'react'
import Card from './Cards/Card'
import bed1 from '../../Assets/bed1.png'
import bed2 from '../../Assets/bed2.png'
import bed4 from '../../Assets/bed4.png'
import bed5 from '../../Assets/bed5.png'
const Slider = () => {
  const sliderRef = useRef(null)

  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -300,
      behavior: 'smooth',
    })
  }

  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 300,
      behavior: 'smooth',
    })
  }

  return (
    <div className='relative box-border pt-10 px-[0.7rem] text-[#391f14] bg-[#fff7f3] text-[1rem] font-serif md:pt-48 md:pb-11 pl-4'>
      <h2 className='text-center md:text-[2rem]'>
        Luctus ullamcorper mattis, pulvinar<br />dapibus.
      </h2>

      {/* LEFT BUTTON */}
      <button
        onClick={scrollLeft}
        className='hidden md:absolute md:left-2 md:top-[63%] md:z-10 md: bg-[#fff7f3] md: text-[#391f14] md:w-10 md:h-10 md:rounded-full md:shadow-md md:flex md:items-center md: justify-center'
      >
        ‹
      </button>

      {/* RIGHT BUTTON */}
      <button
        onClick={scrollRight}
        className='hidden md:absolute md:right-2 md:top-[63%] md:z-10 md: bg-[#fff7f3] md: text-[#391f14] md:w-10 md:h-10 md:rounded-full md:shadow-md md:flex md:items-center md: justify-center'
      >
        ›
      </button>

      {/* SLIDER */}
      <div
        ref={sliderRef}
        className='
          flex
        md:gap-3
        md:ml-[-0.7rem]
          overflow-x-hidden
          scroll-smooth
          mt-10
        '
      >
        <div><Card img={bed1} className="lg:shrink-0" /></div>
        <div className='hidden lg:block'><Card img={bed2} className="lg:shrink-0" /></div>
        <div className='hidden md:block'><Card img={bed5} className="lg:shrink-0" /></div>
        <div className='hidden md:block'><Card img={bed4} className="lg:shrink-0" /></div>
        <div className='hidden md:block'><Card img={bed5} className="lg:shrink-0" /></div>
        <div className='hidden md:block'><Card img={bed1} className="lg:shrink-0" /></div>
        <div className='hidden md:block'><Card img={bed2} className="lg:shrink-0" /></div>
        <div className='hidden md:block'><Card img={bed5} className="lg:shrink-0" /></div>
      </div>
    </div>
  )
}

export default Slider
