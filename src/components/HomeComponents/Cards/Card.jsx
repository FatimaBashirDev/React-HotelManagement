import React from 'react'
const Card = ({img, className}) => {
  return (
   <div className='bg-white pt-20 flex flex-col gap-6 md:mt-20 md:min-w-[420px] md:mr-[-4rem] md:bg-[#fff7f3] '>
        <img src={img} alt="" className='h-[20rem] md:h-[16.31rem] w-full object-contain md:w-[100%]' />
        <div className='flex md:px-9'>
          <h1 className='text-[1.5rem] -mt-2 md:text-[1.25rem]'>
            Luctus ullamcorper mattis, pulvinar in<br className='lg:hidden'/>the dapibus.
          </h1>
          <p className='text-[#fd8f5f] font-sans md:mt-[-0.3rem]'>$450/Night</p>
        </div>
        <p className='text-[#391f14] font-sans font-light md:px-9'>Leather detail shoulder contrastic colour contour 
        stunning silhouette working peplum.</p>
      </div>
  )
}

export default Card