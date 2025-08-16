import React from 'react';
import { FaInstagram, FaFacebookF } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#0f0f0f] text-gray-300 pt-16 pb-8 px-4 sm:px-6 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-12">

        {/* AAA Cycle Intro */}
        <div>
          <h3 className="text-2xl font-extrabold mb-3 text-amber-400">AAA Cycle</h3>
          <p className="text-sm mb-2 text-gray-400">
            <strong className="text-white">AAA Cycle</strong> is your one-stop destination for high-quality bicycles and accessories, offering both new and expertly refurbished models.
          </p>
          <p className="text-sm mb-4 text-gray-400">
            Located in <strong className="text-white">Tenkasi</strong>, we are committed to making cycling accessible, affordable, and enjoyable for riders of all ages.
          </p>
          <div className="flex gap-4 text-gray-400 mt-2">
            <a href="#"><FaInstagram size={20} className="hover:text-pink-500 transition duration-300" /></a>
            <a href="#"><FaFacebookF size={20} className="hover:text-blue-500 transition duration-300" /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-amber-400">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#home" className="hover:text-amber-400 transition-all duration-300">Home</a></li>
            <li><a href="#service" className="hover:text-amber-400 transition-all duration-300">Service</a></li>
            <li><a href="#about" className="hover:text-amber-400 transition-all duration-300">About Us</a></li>
            <li><a href="#contact" className="hover:text-amber-400 transition-all duration-300">Contact</a></li>
            <li><a href="#faq" className="hover:text-amber-400 transition-all duration-300">FAQ</a></li>
            <li><a href="#shop" className="hover:text-amber-400 transition-all duration-300">Cycle Shop Near Me</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500">
        <p>© {new Date().getFullYear()} <strong className="text-white">AAA Cycle</strong>. All rights reserved.</p>
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="mt-4 sm:mt-0 p-2 bg-amber-500 text-white rounded-full shadow hover:bg-amber-600 transition transform hover:-translate-y-1"
        >
          ↑
        </button>
      </div>
    </footer>
  );
};

export default Footer;
