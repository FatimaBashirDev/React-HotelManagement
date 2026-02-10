import React, { useRef, useState } from "react"
import HotelTop from "./HotelTop"
import HotelBottom from "./HotelBottom"

const Hotel = () => {
  return (
    <div className=" pt-20 pb-10 md:flex md:flex-col md:gap-16 md:pt-32 flex flex-col gap-8">
      {/* TOP */}
    <HotelTop/>

      {/* BOTTOM */}
     <HotelBottom/>
    </div>
  )
}

export default Hotel
