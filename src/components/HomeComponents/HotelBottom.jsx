import React, { useRef, useState } from "react"
import { CalendarDays, ChevronUp, ChevronDown } from "lucide-react"

const HotelBottom = () => {
   const checkInRef = useRef(null)
    const checkOutRef = useRef(null)
  
    const [checkIn, setCheckIn] = useState("")
    const [checkOut, setCheckOut] = useState("")
    const [open, setOpen] = useState(false)
    const [room, setRoom] = useState("")
    const [guestOpen, setGuestOpen] = useState(false)
    const [guest, setGuest] = useState("")
  return (
     <div
        className="px-6
          lg:pt-10 flex flex-col gap-6
          md:flex-row md:gap-10 md:px-6
          lg:px-[10rem] lg:justify-between
        "
      >
        {/* TEXT */}
        <div className="flex flex-col gap-6 md:flex md:flex-col md:gap-5 md:w-1/2 lg:w-auto">
          <h2 className="md:text-[2rem] text-[#a85432] font-serif">
            Luctus ullamcorper mattis,
            <br className="hidden md:block" />
            pulvinar
            <br className="block md:hidden" />
            dapibus.
          </h2>

          <p className="text-[#391f14] font-sans font-light pr-[2.3rem]">
            Leather detail shoulder contrastic colour
            <br className="hidden md:block" />
            contour stunning silhouette working peplum.
            <br className="hidden md:block" />
            Statement buttons cover-up tweaks patch.
          </p>
        </div>

        {/* FORM */}
        <form className="flex flex-col gap-5 md:w-1/2 lg:w-auto">
          <h2 className="md:text-[2rem] text-[#a85432] font-serif">
            Book A Room
          </h2>

          {/* CHECK IN */}
          <div className="relative">
            <input
              type="date"
              value={checkIn || ""}
              onChange={(e) => setCheckIn(e.target.value)}
              ref={checkInRef}
              className={`
                h-[3.4rem] w-full bg-white border border-gray-300
                px-4 pr-12 focus:outline-none appearance-none
                md:w-full lg:w-[30rem]
                ${!checkIn ? "text-transparent" : "text-gray-600"}
              `}
            />
            {!checkIn && (
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                Check In
              </span>
            )}
            <button
              type="button"
              onClick={() => checkInRef.current.showPicker()}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >
              <CalendarDays size={20} />
            </button>
          </div>

          {/* CHECK OUT */}
          <div className="relative">
            <input
              type="date"
              value={checkOut || ""}
              onChange={(e) => setCheckOut(e.target.value)}
              ref={checkOutRef}
              className={`
                h-[3.4rem] w-full bg-white border border-gray-300
                px-4 pr-12 focus:outline-none appearance-none
                md:w-full lg:w-[30rem]
                ${!checkOut ? "text-transparent" : "text-gray-600"}
              `}
            />
            {!checkOut && (
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                Check Out
              </span>
            )}
            <button
              type="button"
              onClick={() => checkOutRef.current.showPicker()}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >
              <CalendarDays size={20} />
            </button>
          </div>

          {/* ROOM */}
          <div className="relative">
            <div
              onClick={() => setOpen(!open)}
              className="h-[3.4rem] w-full bg-white border border-gray-300 px-4 flex items-center justify-between text-gray-500 cursor-pointer"
            >
              <span>{room || "Room"}</span>
              {open ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
            </div>

            {open && (
              <div className="absolute w-full border border-gray-300 bg-white mt-1 z-10">
                {["Room One", "Room Two", "Room Three"].map((item) => (
                  <div
                    key={item}
                    onClick={() => {
                      setRoom(item)
                      setOpen(false)
                    }}
                    className="px-4 py-3 text-gray-500 hover:bg-gray-100 cursor-pointer"
                  >
                    {item}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* GUEST */}
          <div className="relative">
            <div
              onClick={() => setGuestOpen(!guestOpen)}
              className="h-[3.4rem] w-full bg-white border border-gray-300 px-4 flex items-center justify-between text-gray-500 cursor-pointer"
            >
              <span>{guest || "Guests"}</span>
              {guestOpen ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
            </div>

            {guestOpen && (
              <div className="absolute w-full border border-gray-300 bg-white mt-1 z-10">
                {["Guest 1", "Guests 2", "Guests 3"].map((item) => (
                  <div
                    key={item}
                    onClick={() => {
                      setGuest(item)
                      setGuestOpen(false)
                    }}
                    className="px-4 py-3 text-gray-500 hover:bg-gray-100 cursor-pointer"
                  >
                    {item}
                  </div>
                ))}
              </div>
            )}
          </div>

          <button className="bg-[#a85432] py-5 text-white">
            Check Availability
          </button>
        </form>
      </div>
  )
}

export default HotelBottom