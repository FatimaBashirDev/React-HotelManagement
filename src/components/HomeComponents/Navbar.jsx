import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../Assets/logo.svg";

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 bg-[#391f14] h-[6rem] w-full flex justify-between items-center text-white text-[1.3rem] pl-6 pr-6 font-light font-sans tracking-wide lg:h-[5rem]">
      
      {/* LEFT SECTION */}
      <div className="flex items-center gap-10 md:text-[1rem]">
        <img
          src={logo}
          alt="logo"
          className="w-[8rem] h-[5rem] object-contain"
        />
        <span className="hidden lg:block">P: +10 (75) 657 5378</span>
        <span className="hidden lg:block">L: 66/A, Green Lane, NYC</span>
      </div>

      {/* DESKTOP LINKS */}
      <div className="hidden lg:flex items-center gap-10 md:text-[1rem]">
        {["Home", "Rooms", "About", "Blog", "Contact"].map((item) => (
          <Link
            key={item}
            to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
            className="relative text-white hover:text-[#fd8f5f] after:content-[''] after:block after:h-[2px] after:bg-[#fd8f5f] after:w-0 after:transition-all after:duration-300 after:mt-1 hover:after:w-full"
          >
            {item}
          </Link>
        ))}
        <button className="bg-[#a85432] px-[2.25rem] py-4 font-medium">
          Book Now
        </button>
      </div>

      {/* MOBILE HAMBURGER */}
      <div className="lg:hidden flex items-center">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="focus:outline-none"
        >
          {/* Hamburger Icon */}
          <div className="w-6 h-[2px] bg-white mb-1"></div>
          <div className="w-6 h-[2px] bg-white mb-1"></div>
          <div className="w-6 h-[2px] bg-white"></div>
        </button>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {isMobileMenuOpen && (
        <div className="absolute top-[6rem] left-0 w-full bg-[#391f14] flex flex-col items-center gap-6 py-6 lg:hidden text-[1.2rem]">
          {["Home", "Rooms", "About", "Blog", "Contact"].map((item) => (
            <Link
              key={item}
              to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              onClick={() => setIsMobileMenuOpen(false)}
              className="relative text-white hover:text-[#fd8f5f] after:content-[''] after:block after:h-[2px] after:bg-[#fd8f5f] after:w-0 after:transition-all after:duration-300 after:mt-1 hover:after:w-full"
            >
              {item}
            </Link>
          ))}
          <button className="bg-[#a85432] px-[2.25rem] py-4 font-medium">
            Book Now
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
