import React from 'react'
import { IoHomeOutline } from "react-icons/io5";
import { MdOutlineTabletMac } from "react-icons/md";
import { MdOutlineEmail } from "react-icons/md";
const GetInTouch = () => {
  return (
    <div className='px-3 flex flex-col  gap-[1rem] lg:px-[10rem] lg:gap-[1rem]'>
      <h2 className='font-serif text-[1.68rem] font-medium' >Get in Touch</h2>
      {/* mainContent */}
  <div className='flex flex-col gap-8 lg:flex-row lg:justify-between lg:gap-0'>
        {/* left */}
  <div className='flex flex-col gap-8 text-[0.8125rem]'>
        <textarea name="" id="" placeholder='Enter Message' className='w-full h-[15rem] lg:w-[48.125rem] lg:h-[11.5375rem] border-[0.02rem] border-[#e5e6e9] pl-4 pt-4'>

      </textarea>
      <div className='flex flex-col gap-8 lg:justify-between lg:gap-0 lg:flex-row'>
        <input type="text" placeholder='Enter your name' className='w-[100%] lg:w-[48%] h-[3rem] border-[0.02rem] border-[#e5e6e9] pl-4 text-[0.8125rem]'/>
        <input type="Email" placeholder='Email' className='w-[100%] lg:w-[48%] h-[3rem] border-[0.02rem] border-[#e5e6e9] pl-4 text-[0.8125rem]'/>
      </div>
      <input type="text" placeholder='Enter Subject' className='h-[3rem] border-[0.02rem] border-[#e5e6e9] pl-4 text-[0.8125rem]'/>
      <button className='w-[40%] border border-[#fd8f5f] lg:w-[17%] text-[#fd8f5f] py-[1.1rem] font-serif tracking-wider hover:text-white hover:bg-[#fd8f5f] transition duration-75'>SEND</button>
  </div>
  {/* right */}
  <div className='flex flex-col gap-7'>
    {/* box1 */}
    <div className='flex gap-4'>
      <span className='text-[1.68rem] text-[#8f9195]'><IoHomeOutline /></span>
      <div className='flex flex-col'>
        <span className='font-serif text-[0.9rem] font-thin'>Buttonwood, California.</span>
        <span className='text-[#8a8a8a] font-normal text-[1rem] '>Rosemead, CA 91770</span>
      </div>
    </div>
        {/* box2 */}
    <div className='flex gap-4'>
      <span className='text-[1.68rem] text-[#8f9195] '><MdOutlineTabletMac /></span>
      <div className='flex flex-col'>
        <span className='font-serif text-[0.9rem] font-thin'>+1 253 565 2365</span>
        <span className='text-[#8a8a8a] font-normal text-[1rem]'>Mon to Fri 9am to 6pm</span>
      </div>
    </div>
      {/* box3 */}
    <div className='flex gap-4'>
      <span className='text-[1.68rem] text-[#8f9195]'><MdOutlineEmail /></span>
      <div className='flex flex-col'>
        <span className='font-serif text-[0.9rem] font-thin'>support@colorlib.com</span>
        <span className='text-[#8a8a8a] font-normal text-[1rem]'>Send us your query anytime!</span>
      </div>
    </div>
  </div>
  </div>

    </div>
  )
}

export default GetInTouch