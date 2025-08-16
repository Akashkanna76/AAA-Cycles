import React from 'react';
import { FiPhoneCall } from 'react-icons/fi';

const BuyNowStrip = () => {
  const handleCall = () => {
    window.location.href = 'tel:9443971436';
  };

  return (
    <div className="bg-amber-500 text-white px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
      <p className="text-lg sm:text-xl font-semibold">
        Want to buy a product? Call us now!
      </p>
      <button
        onClick={handleCall}
        className="inline-flex items-center gap-2 bg-white text-amber-600 text-base sm:text-lg font-bold px-6 py-3 rounded-full shadow-md hover:scale-105 hover:shadow-lg transition-all duration-300"
      >
        <FiPhoneCall size={20} />
        Call Now
      </button>
    </div>
  );
};

export default BuyNowStrip;
