import React, { useState } from "react";
import { TfiAngleLeft, TfiAngleRight } from "react-icons/tfi";

const AccommodationBanner = () => {
  const [index, setIndex] = useState(0);

  const scrollLeft = () => setIndex(0);
  const scrollRight = () => setIndex(1);

  return (
    <div className="relative mt-16 bg-[#fff7f3] overflow-hidden px-4 md:px-[1.8rem] pl-10">

      {/* LEFT BUTTON */}
      <button
        onClick={scrollLeft}
        className="absolute left-4 md:left-20 top-1/2 -translate-y-1/2 z-10 text-[#391f14] flex items-center justify-center text-3xl font-thin"
      >
        <TfiAngleLeft />
      </button>

      {/* RIGHT BUTTON */}
      <button
        onClick={scrollRight}
        className="absolute right-4 md:right-20 top-1/2 -translate-y-1/2 z-10 text-[#391f14] flex items-center justify-center text-3xl font-thin"
      >
        <TfiAngleRight />
      </button>

      {/* VIEWPORT */}
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {/* ===== FIRST ROW ===== */}
          <div className="w-full shrink-0 flex flex-col md:flex-row justify-center gap-10 md:gap-20 py-10 md:py-20">
            {/* LEFT CARD */}
            <div className="flex flex-col gap-4 md:gap-6 w-full md:w-[40%] p-4 md:p-6">
              <h2 className="text-[#a85432] text-[1.6rem] md:text-[2rem] font-semibold">
                Luxury Stay
              </h2>
              <p className="text-[#391f14] text-[1rem] md:text-[1.2rem]">
                Leather detail shoulder contrasting colour<br className="hidden lg:block" />
                contour stunning silhouette working peplum.<br className="hidden lg:block" />
                Statement buttons cover-up tweaks patch.
              </p>
              <p className="text-[#391f14] font-semibold">- Omeka Lotus</p>
            </div>

            {/* RIGHT CARD */}
            <div className="flex flex-col gap-4 md:gap-6 w-full md:w-[40%] p-4 md:p-6">
              <h2 className="text-[#a85432] text-[1.6rem] md:text-[2rem] font-semibold">
                Delicious Food
              </h2>
              <p className="text-[#391f14] text-[1rem] md:text-[1.2rem]">
                Leather detail shoulder contrasting colour<br className="hidden lg:block" />
                contour stunning silhouette working peplum.<br className="hidden lg:block" />
                Statement buttons cover-up tweaks patch.
              </p>
              <p className="text-[#391f14] font-semibold">- Omeka Lotus</p>
            </div>
          </div>

          {/* ===== SECOND ROW ===== */}
          <div className="w-full shrink-0 flex flex-col md:flex-row justify-center gap-10 md:gap-20 py-10 md:py-20">
            {/* LEFT CARD */}
            <div className="flex flex-col gap-4 md:gap-6 w-full md:w-[40%] p-4 md:p-6 md:pl-3">
              <h2 className="text-[#a85432] text-[1.6rem] md:text-[2rem] font-semibold">
                Second Row
              </h2>
              <p className="text-[#391f14] text-[1rem] md:text-[1.2rem]">
                Leather detail shoulder contrasting colour<br className="hidden lg:block" />
                contour stunning silhouette working peplum.<br className="hidden lg:block" />
                Statement buttons cover-up tweaks patch.
              </p>
              <p className="text-[#391f14] font-semibold">- Omeka Lotus</p>
            </div>

            {/* RIGHT CARD */}
            <div className="flex flex-col gap-4 md:gap-6 w-full md:w-[40%] p-4 md:p-6">
              <h2 className="text-[#a85432] text-[1.6rem] md:text-[2rem] font-semibold">
                Second Row
              </h2>
              <p className="text-[#391f14] text-[1rem] md:text-[1.2rem]">
                Leather detail shoulder contrasting colour<br className="hidden lg:block" />
                contour stunning silhouette working peplum.<br className="hidden lg:block" />
                Statement buttons cover-up tweaks patch.
              </p>
              <p className="text-[#391f14] font-semibold">- Omeka Lotus</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccommodationBanner;
