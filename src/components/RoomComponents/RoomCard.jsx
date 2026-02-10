import React from 'react'
import card1 from '../../Assets/roomcard1.png'
import card2 from '../../Assets/roomcard2.png'
import card3 from '../../Assets/roomcard3.png'
import card4 from '../../Assets/roomcard4.png'
const RoomCard = () => {
  return (
    <div className='px-3 pt-[5rem] md:pt-[6.8rem] lg:px-[10rem] flex flex-col lg:gap-[6.8rem]'>
   
      {/* Heading */}
      <h2 className='text-center md:text-[2rem]  text-[#391f14] font-medium font-serif'>
       Luctus ullamcorper mattis, pulvinar<br /> dapibus.
      </h2>
      {/* mainContent */}
    <div className='pt-[5rem] lg:pt-0 flex justify-between flex-wrap '>
        <div className='flex flex-col gap-5 pb-12'>
        <img src={card1} alt="" className='lg:h-[25.71rem] w-[33.75rem]' />
        <div className='flex gap-24'>
          <h1 className='font-serif'>
            Luctus ullamcorper mattis, pulvinar in<br className='lg:hidden'/> the dapibus.
          </h1>
          <p className='text-[#fd8f5f] font-sans '>$450/Night</p>
        </div>
        <p className='text-[#391f14] font-sans font-light '>Leather detail shoulder contrastic colour contour 
        stunning silhouette working <br />peplum.</p>
      </div>
      {/* 2ndcard */}
           <div className='flex flex-col gap-5 pb-10'>
        <img src={card2} alt="" className='lg:h-[25.71rem] w-[33.75rem]' />
        <div className='flex gap-24'>
          <h1 className='font-serif'>
            Luctus ullamcorper mattis, pulvinar in<br className='lg:hidden'/> the dapibus.
          </h1>
          <p className='text-[#fd8f5f] font-sans '>$450/Night</p>
        </div>
        <p className='text-[#391f14] font-sans font-light '>Leather detail shoulder contrastic colour contour 
        stunning silhouette working <br />peplum.</p>
      </div>
      {/* third card */}
        <div className='flex flex-col gap-5 pb-10'>
        <img src={card3} alt="" className='lg:h-[25.71rem] w-[33.75rem]' />
        <div className='flex gap-24'>
          <h1 className='font-serif'>
            Luctus ullamcorper mattis, pulvinar in<br className='lg:hidden'/> the dapibus.
          </h1>
          <p className='text-[#fd8f5f] font-sans '>$450/Night</p>
        </div>
        <p className='text-[#391f14] font-sans font-light '>Leather detail shoulder contrastic colour contour 
        stunning silhouette working <br />peplum.</p>
      </div>
      {/* fourth card */}
      <div className='flex flex-col gap-5 pb-10'>
        <img src={card4} alt="" className='lg:h-[25.71rem] w-[33.75rem]' />
        <div className='flex gap-24'>
          <h1 className='font-serif'>
            Luctus ullamcorper mattis, pulvinar in<br className='lg:hidden'/> the dapibus.
          </h1>
          <p className='text-[#fd8f5f] font-sans '>$450/Night</p>
        </div>
        <p className='text-[#391f14] font-sans font-light '>Leather detail shoulder contrastic colour contour 
        stunning silhouette working <br />peplum.</p>
      </div>
    </div>
      
    </div>
  )
}

export default RoomCard