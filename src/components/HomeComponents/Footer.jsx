import React from 'react'
import logo2 from '../../Assets/logo2_footer.svg'
import { FaTwitterSquare } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaPinterestSquare } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
const Footer = () => {
  return (
   <div className='px-12 bg-[#fff7f3] flex flex-col text-[#5e5e5e] text-[0.9rem] gap-11 pb-5 lg:px-0'>
     <div className='text-[#5e5e5e]  flex-col text-[0.9rem] font-medium flex lg:px-[10rem] py-[7rem] justify-between gap-11 lg:gap-0 lg:flex-row'>
      {/* column1 */}
      <div className='flex flex-col gap-8'>
     <img src={logo2} alt="" className='w-[8.5rem] h-[1.375rem]' />
     <p>Leather detail shoulder contrastic colour<br />contour stunning silhouette working peplum. Statement<br className='hidden lg:block'/>buttons cover-up tweaks patch.</p>
     <div className='flex gap-3 text-[1.2rem] text-[#a85432]'>
      <FaTwitterSquare />
      <FaFacebookSquare />
      <FaLinkedin />
      <FaPinterestSquare />
     </div>
      </div>
      {/* column2 */}
      <div className='flex flex-col gap-7'>
        <h3 className='font-serif font-semibold text-[#391f14]'>Navigation</h3>
        <div className='flex flex-col gap-3 text-[#391f14]'>
          <a href="">About</a>
          <a href="">Our Rooms</a>
          <a href="">Book A Room</a>
          <a href="">Blog</a>
          <a href="">Privacy & Policy</a>
          <a href="">Contact</a>
        </div>
      </div>
      {/* column3 */}
      <div className='flex flex-col gap-7'>
<h3 className='font-serif font-semibold text-[#391f14]'>Address</h3>
<p>76/A, Green Lane, Dhanmondi, NYC</p>
<div className='flex flex-col gap-3 text-[#fd8f5f]'>
  <p className='text-[1.5rem]'>10 (87) 738-3940</p>
  <p>contact@carwash.com</p>
</div>
      </div>
      
    </div>
<div className='flex flex-col items-center text-center gap-2
                lg:flex-row lg:justify-center lg:items-center lg:gap-2'>
  
  {/* First line */}
  <p className='flex items-center gap-1'>
    Copyright ©2026 All rights reserved | 
    <FaHeart className='text-[1rem] lg:text-[1rem] text-[#fd8f5f]' />
  </p>

  {/* Second line */}
  <p>This template is made with by Colorlib</p>

</div>


   </div>
  )
}

export default Footer