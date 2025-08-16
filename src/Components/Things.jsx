import React from 'react';

// Images
import A1 from '../assets/old-items/IMG20241129093414.jpg';
import A2 from '../assets/old-items/IMG20241129093942.jpg';
import A3 from '../assets/old-items/IMG20241129094439.jpg';
import A4 from '../assets/old-items/IMG20241129094636.jpg';
import A5 from '../assets/old-items/IMG20241129094723.jpg';
import A6 from '../assets/old-items/IMG20241129095253.jpg';

const images = [A1, A2, A3, A4, A5, A6];

const Things = () => {
  return (
    <section className="bg-white py-12 px-4 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((img, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-xl shadow-sm hover:shadow-lg group transition-all duration-300"
          >
            <img
              src={img}
              alt={`Item ${index + 1}`}
              className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Things;
