import React from 'react'

const Acommadation = ({img}) => {
  return (
    <div className='px-3 flex flex-col gap-6 text-[#391f14] 
                    md:w-[50%] lg:w-[28rem] md:gap-6 md:pb-10'>
      <img src={img} alt="" className='
        h-[20rem] 
        md:h-[20rem]      
        lg:h-[20.43rem] 
        lg:w-[26rem] object-cover
      '/>
      <h2 className='font-serif text-xl text-[1.5rem]'>Beautiful Accommodation</h2>
      <p className='font-sans font-light text-sm md:text-base'>
        Leather detail shoulder contrasting colour contour stunning silhouette working peplum. Statement buttons cover-up tweaks patch.
      </p>
    </div>
  )
}

export default Acommadation
