import React from 'react';

const Brands = () => {
  return (
    <div className="py-16 bg-gradient-to-b from-gray-50 to-white"> {/* Increased padding and added a subtle gradient background */}
      {/* Heading */}
      <div className="text-center mb-12"> {/* Increased bottom margin for more space */}
        <p className="text-5xl md:text-5xl font-extrabold text-gray-900 leading-tight"> {/* Larger, bolder heading */}
          Our <span className='text-amber-500'>Trusted </span>Brands
        </p>
        <p className="text-lg text-gray-600 mt-4 max-w-xl mx-auto"> {/* Slightly larger and centered sub-text */}
          Collaborating with the industry's leading cycling brands to bring you the best.
        </p>
      </div>

      {/* Brand Logos */}
      <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-8 place-items-center"> {/* Increased max-width and gap */}
      <BrandLogo src="../dist/assets/ninety-one-cycles-logo-png_seeklogo-536047.png" alt="Brand 6" />
        <BrandLogo src="../dist/assets/Roadeo_Logo.png" alt="Brand 7" />
        <BrandLogo src="../dist/assets/W6N3sHdZ_400x400.jpg" alt="Brand 8" className="rounded-full" />
        <BrandLogo src="../dist/assets/bmw_logo_PNG19707.png" alt="Brand 9" className="rounded-full" /> 
        <BrandLogo src="../dist/assets/179931743-removebg-preview.png" alt="Brand 1" />
        <BrandLogo src="../dist/assets/Firebox-Bikes-Franchise.png" alt="Brand 2" />
        <BrandLogo src="../dist/assets/images-removebg-preview (1).png" alt="Brand 4" />
        <BrandLogo src="../dist/assets/images-removebg-preview.png" alt="Brand 5" />

      </div>
    </div>
  );
};

// Reusable BrandLogo component for consistent styling and hover effects
const BrandLogo = ({ src, alt, className = '' }) => (
  <div className="group relative p-4 flex items-center justify-center bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105">
    <img
      src={src}
      alt={alt}
      className={`h-20 object-contain grayscale group-hover:grayscale-0 transition-all duration-300 ${className}`} // Larger height, grayscale on default, color on hover
    />
    {/* Optional: Add a subtle overlay on hover for extra flair */}
    <div className="absolute inset-0 bg-indigo-50 opacity-0 group-hover:opacity-20 rounded-lg transition-opacity duration-300"></div>
  </div>
);

export default Brands;