import React from 'react';

// Import images
import heroCycles from '/assets/hero-cycles-logo-png_seeklogo-474845.png';
import firefoxBikes from '/assets/firefox-bikes-logo-png_seeklogo-288274-removebg-preview.png';
import brand8 from '/assets/images-removebg-preview (3).png';
import brand9 from '/assets/images-removebg-preview (2).png';
import avonCycles from '/assets/Avon_cycles_logo.png';
import brand2 from '/assets/179931743-removebg-preview.png';
import brand4 from '/assets/images-removebg-preview.png';
import brand5 from '/assets/images-removebg-preview (1).png';

const Brands = () => {
  return (
    <div className="py-16 bg-gradient-to-b from-gray-50 to-white">
      {/* Heading */}
      <div className="text-center mb-12">
        <p className="text-5xl md:text-5xl font-extrabold text-gray-900 leading-tight">
          Our <span className="text-amber-500">Trusted </span>Brands
        </p>
        <p className="text-lg text-gray-600 mt-4 max-w-xl mx-auto">
          Collaborating with the industry's leading cycling brands to bring you the best.
        </p>
      </div>

      {/* Brand Logos */}
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-10 place-items-center">
        <BrandLogo src={heroCycles} alt="Hero Cycles" />
        <BrandLogo src={firefoxBikes} alt="Firefox Bikes" />
        <BrandLogo src={brand8} alt="Brand 8" className="rounded-full" />
        <BrandLogo src={brand9} alt="Brand 9" className="rounded-full" />
        <BrandLogo src={avonCycles} alt="Avon Cycles" />
        <BrandLogo src={brand2} alt="Brand 2" />
        <BrandLogo src={brand4} alt="Brand 4" />
        <BrandLogo src={brand5} alt="Brand 5" />
      </div>
    </div>
  );
};

// BrandLogo with uniform height, flexible width
const BrandLogo = ({ src, alt, className = '' }) => (
  <div className="p-4 flex items-center justify-center bg-white rounded-lg shadow-md">
    <img
      src={src}
      alt={alt}
      className={`h-40 w-40 object-contain ${className}`} // uniform height, keeps aspect ratio
    />
  </div>
);

export default Brands;
