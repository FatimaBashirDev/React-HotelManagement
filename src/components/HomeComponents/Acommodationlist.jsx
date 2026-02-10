import React from "react";
import { FaCamera } from "react-icons/fa"; 
import list1 from "../../Assets/list1.png";
import list2 from "../../Assets/list2.png";
import list3 from "../../Assets/list3.png";
import list4 from "../../Assets/list4.png";
import list5 from "../../Assets/list5.png";

const AccommodationList = () => {
  const images = [list1, list2, list3, list4, list5];

  return (
    <div className="bg-[#fff7f3] text-black flex justify-center  flex-wrap md:flex-nowrap">
      {images.map((img, index) => (
        <div
          key={index}
          className={`
            relative w-[calc(50%)] h-[15.84rem] group overflow-hidden cursor-pointer
            ${index > 1 ? "hidden md:block" : ""}
          `}
        >
          {/* Image */}
          <img
            src={img}
            alt={`Accommodation ${index + 1}`}
            className="w-full h-full object-cover object-right transition-transform duration-500 group-hover:scale-110"
          />

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <FaCamera className="text-white text-2xl" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default AccommodationList;
