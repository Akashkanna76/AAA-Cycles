import React from 'react';
import { FaInstagram } from 'react-icons/fa'; // Import Instagram icon
import logo from '../assets/A_logo_copy-removebg-preview.png';

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-4 md:px-10 bg-black opacity-80 h-14 shadow-lg fixed top-0 left-0 w-full z-50">
      {/* Logo Group */}
      <div className="flex items-center gap-2 md:gap-4">
        <img src={logo} alt="Logo" className="h-10 w-auto" />
        <img src={logo} alt="Logo" className="h-10 w-auto" />
        <img src={logo} alt="Logo" className="h-10 w-auto" />
      </div>

      {/* Menu */}
      <div className="flex items-center gap-4 md:gap-10 text-white text-sm md:text-base font-medium tracking-wide">
        {['HOME', 'SERVICE', 'ABOUT'].map((item, index) => (
          <p
            key={index}
            className="relative group cursor-pointer transition-colors duration-300 hover:text-amber-400"
          >
            {item}
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
          </p>
        ))}

        {/* Instagram Icon */}
        <a
          href="https://www.instagram.com/YOUR_PAGE_HERE"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-amber-400 transition-colors duration-300"
        >
          <FaInstagram size={20} />
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
