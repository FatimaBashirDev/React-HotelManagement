import React from 'react'
import hotel from "../../Assets/hotel.webp"
import playbutton from "../../Assets/play-button.svg"
const HotelTop = () => {
  return (
     <div className="px-3 relative flex flex-col justify-center items-center font-serif text-white lg:px-0 lg:pt-0">
            <div className="absolute flex justify-center items-center gap-3">
              <div className="w-[4rem] h-[4rem] rounded-full border border-white flex justify-center">
                <img src={playbutton} alt="" className="w-[3rem]" />
              </div>
              <h1 className="text-3xl font-bold">Hotel Preview</h1>
            </div>
    
            <img
              src={hotel}
              alt=""
              className="
                h-[20rem]
                md:h-[26rem]
                lg:h-[35.31rem]
                w-full object-cover
                md:px-6
                lg:px-[10rem]
              "
            />
          </div>
  )
}

export default HotelTop