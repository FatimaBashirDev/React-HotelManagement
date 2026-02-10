import React from "react";
import recentpost1 from "../../Assets/recentpost1.png";
import recentpost2 from "../../Assets/recentpost2.png";
import recentpost3 from "../../Assets/recentpost3.png";
import recentpost4 from "../../Assets/recentpost4.png";
import InstaFeed1 from "../../Assets/InstaFeed1.png";
import InstaFeed2 from "../../Assets/InstaFeed2.png";
import InstaFeed3 from "../../Assets/InstaFeed3.png";
import InstaFeed4 from "../../Assets/InstaFeed4.png";
import InstaFeed5 from "../../Assets/InstaFeed5.png";
import InstaFeed6 from "../../Assets/InstaFeed6.png";
import { IoSearchOutline } from "react-icons/io5";
const BlogRight = () => {
  return (
    <div className="pt-[5rem] px-3 lg:pt-0 lg:px-0 lg:w-[23.125rem] flex flex-col gap-8">
      {/* keyword */}
      <div className="bg-[#fbf9ff] flex flex-col p-9 justify-center items-center gap-5">
        <div className="flex justify-center">
       <input
  type="text"
  placeholder="Search Keyword"
  className="
   w-[17rem] 
    py-4 text-[0.8125rem]
    font-medium
    pl-4 
    border-[0.05rem] border-[#f0e9ff]
  "
/>
          <button className="bg-[#fd8f5f] text-white text-[1.3rem] px-[0.7rem] hover:bg-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer hover:text-white">
            <IoSearchOutline />
          </button>
        </div>
        <button className="py-[1.125rem] bg-white w-[19.6rem] border-[0.05rem] border-[#fd8f5f] text-[#fd8f5f] tracking-widest font-serif font-thin text-[0.8rem] hover:bg-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer hover:text-white">
          SEARCH
        </button>
      </div>
      {/* category */}
      <div className="bg-[#fbf9ff] flex flex-col p-9 gap-8">
        {/* top div */}
        <div className="flex flex-col gap-4">
          <h2 className="text-[#2d2d2d] font-serif text-[1.2rem] font-thin">
            Category
          </h2>
          <hr />
        </div>
        {/* bottom div */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4">
            <h3 className="text-[0.84rem] font-medium tracking-wider text-[#10285d] hover:text-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer">
              Restaurant food(37)
            </h3>
            <hr />
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-[0.84rem] font-medium tracking-wider text-[#10285d] hover:text-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer">
              Travel news(10)
            </h3>
            <hr />
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-[0.84rem] font-medium tracking-wider text-[#10285d] hover:text-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer">
              Modern technology(03)
            </h3>
            <hr />
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-[0.84rem] font-medium tracking-wider text-[#10285d] hover:text-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer">
              Product(11)
            </h3>
            <hr />
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-[0.84rem] font-medium tracking-wider text-[#10285d] hover:text-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer">
              Inspiration21
            </h3>
            <hr />
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-[0.84rem] font-medium tracking-wider text-[#10285d] hover:text-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer">
              Health Care (21)09
            </h3>
            <hr />
          </div>
        </div>
      </div>
      {/* Recent Posts */}
      <div className="bg-[#fbf9ff] flex flex-col p-9 gap-8">
        {/* top div */}
        <div className="flex flex-col gap-4">
          <h2 className="text-[#2d2d2d] font-serif text-[1.2rem] font-thin">
            Recent Post
          </h2>
          <hr />
        </div>
        {/* bottom div */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-row gap-6 ">
            <img src={recentpost1} alt="" />
            <div className="flex flex-col">
              <span className="text-[#2d2d2d] text-[1rem] font-serif hover:text-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer">
                From life was you fish...
              </span>
              <span className="text-[#10285d] text-[0.846rem] font-medium">
                January 12, 2019
              </span>
            </div>
          </div>
          {/* post2 */}
          <div className="flex flex-row gap-6 ">
            <img src={recentpost2} alt="" />
            <div className="flex flex-col">
              <span className="text-[#2d2d2d] text-[1rem] font-serif hover:text-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer">
                The Amazing Hubble
              </span>
              <span className="text-[#10285d] text-[0.846rem] font-medium">
                02 Hours ago
              </span>
            </div>
          </div>
          {/* post3 */}
          <div className="flex flex-row gap-6 ">
            <img src={recentpost3} alt="" />
            <div className="flex flex-col">
              <span className="text-[#2d2d2d] text-[1rem] font-serif hover:text-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer">
                Astronomy Or Astrology
              </span>
              <span className="text-[#10285d] text-[0.846rem] font-medium">
                03 Hours ago
              </span>
            </div>
          </div>
          {/* post4 */}
          <div className="flex flex-row gap-6 ">
            <img src={recentpost4} alt="" />
            <div className="flex flex-col">
              <span className="text-[#2d2d2d] text-[1rem] font-serif hover:text-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer">
                Asteroids telescope
              </span>
              <span className="text-[#10285d] text-[0.846rem] font-medium">
                01 Hours ago
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Tag Clouds */}
      <div className="bg-[#fbf9ff] flex flex-col p-9 gap-8">
        {/* top div */}
        <div className="flex flex-col gap-4">
          <h2 className="text-[#2d2d2d] font-serif text-[1.2rem] font-thin">
            Tag Clouds
          </h2>
          <hr />
        </div>
        {/* bottom div */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            {/* button div1 */}
            <div className="flex gap-2">
              <button className="bg-white border-[0.05rem] border-[#f0e9ff] w-[5rem] text-[0.85rem] text-[#888888] font-medium h-8 hover:bg-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer hover:text-white">
                project
              </button>
              <button className="bg-white border-[0.05rem] border-[#f0e9ff] w-[5rem] text-[0.85rem] text-[#888888] font-medium h-8 hover:bg-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer hover:text-white">
                love
              </button>
              <button className="bg-white border-[0.05rem] border-[#f0e9ff] w-[6rem] text-[0.85rem] text-[#888888] font-medium h-8 hover:bg-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer hover:text-white">
                technology
              </button>
            </div>
            {/* button div2 */}
            <div className="flex gap-2">
              <button className="bg-white border-[0.05rem] border-[#f0e9ff] w-[5rem] text-[0.85rem] text-[#888888] font-medium h-8 hover:bg-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer hover:text-white">
                travel
              </button>
              <button className="bg-white border-[0.05rem] border-[#f0e9ff] w-[6rem] text-[0.85rem] text-[#888888] font-medium h-8 hover:bg-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer hover:text-white">
                restaurant
              </button>
              <button className="bg-white border-[0.05rem] border-[#f0e9ff] w-[6rem] text-[0.85rem] text-[#888888] font-medium h-8 hover:bg-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer hover:text-white">
                life style
              </button>
            </div>
            {/* button div3 */}
            <div className="flex gap-2">
              <button className="bg-white border-[0.05rem] border-[#f0e9ff] w-[5rem] text-[0.85rem] text-[#888888] font-medium h-8 hover:bg-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer hover:text-white">
                design
              </button>
              <button className="bg-white border-[0.05rem] border-[#f0e9ff] w-[5rem] text-[0.85rem] text-[#888888] font-medium h-8 hover:bg-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer hover:text-white">
                illustration
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Instagram Feeds */}
      <div className="bg-[#fbf9ff] flex flex-col p-9 gap-8">
        {/* top div */}
        <div className="flex flex-col gap-4">
          <h2 className="text-[#2d2d2d] font-serif text-[1.2rem] font-thin">
            Instagram Feeds
          </h2>
          <hr />
        </div>
        {/* bottom div */}
        <div className="flex flex-col gap-5 translate-x-[-0.6rem] lg:translate-x-[0]">
          <div className="flex flex-col gap-2">
            {/* button div1 */}
            <div className="flex gap-2 lg:gap-4 ">
              <img src={InstaFeed1} alt="" />
              <img src={InstaFeed2} alt="" />
              <img src={InstaFeed3} alt="" />
            </div>
            {/* button div2 */}
            <div className="flex gap-2 lg:gap-4">
              <img src={InstaFeed4} alt="" />
              <img src={InstaFeed5} alt="" />
              <img src={InstaFeed6} alt="" />
            </div>
          </div>
        </div>
      </div>
      {/* Newsletter */}
      <div className="bg-[#fbf9ff] flex flex-col p-9 gap-8">
        {/* top div */}
        <div className="flex flex-col gap-4">
          <h2 className="text-[#2d2d2d] font-serif text-[1.2rem] font-thin">
            Newsletter
          </h2>
          <hr />
        </div>
        {/* bottom div */}
        <div className="flex flex-col gap-5">
          
            <input
              type="text"
              placeholder="Enter Email"
              className="py-4 text-[0.8125rem] font-medium pl-4 border-[0.05rem]  border-[#f0e9ff] w-full"
            />
          
          <button className="py-[1.125rem] bg-white w-[16.43rem] lg:w-[18.6rem] border-[0.05rem] border-[#fd8f5f] text-[#fd8f5f] tracking-widest font-serif font-thin text-[0.8rem] hover:bg-[#fd8f5f] transition duration-200 ease-in-out cursor-pointer hover:text-white">
            SEARCH
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogRight;
