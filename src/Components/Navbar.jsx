import React, { useState } from "react";
import { FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi"; // Menu & Close icons
import logo from "../assets/A_logo_copy-removebg-preview.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: "HOME", path: "/" },
    { label: "SERVICE", path: "/services" },
    { label: "CONTACT", path: "/contact" }, // assuming you'll create this route later
  ];

  return (
    <nav className="flex justify-between items-center px-4 md:px-10 bg-black opacity-80 h-14 shadow-lg fixed top-0 left-0 w-full z-50">
      {/* Logo Group */}
      <div className="flex items-center gap-2 md:gap-4">
        <img src={logo} alt="Logo" className="h-10 w-auto" />
        <img src={logo} alt="Logo" className="h-10 w-auto" />
        <img src={logo} alt="Logo" className="h-10 w-auto" />
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-4 md:gap-10 text-white text-sm md:text-base font-medium tracking-wide">
        {menuItems.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className="relative group cursor-pointer transition-colors duration-300 hover:text-amber-400"
          >
            {item.label}
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        ))}

        {/* Instagram Icon */}
        <a
          href="https://www.instagram.com/a.a.a_cycle_mart?igsh=MTZieXFpZTA2dHlseA=="
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-amber-400 transition-colors duration-300"
        >
          <FaInstagram size={20} />
        </a>
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white focus:outline-none"
        >
          {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-14 left-0 w-full bg-black opacity-95 flex flex-col items-center py-6 space-y-6 md:hidden">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="text-white text-lg hover:text-amber-400 transition-colors"
            >
              {item.label}
            </Link>
          ))}

          {/* Instagram Icon */}
          <a
            href="https://www.instagram.com/a.a.a_cycle_mart?igsh=MTZieXFpZTA2dHlseA=="
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-amber-400 transition-colors"
          >
            <FaInstagram size={24} />
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
