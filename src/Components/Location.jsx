import React from 'react';

const Location = () => {
  return (
    <div className="w-full px-4 py-10 bg-gray-100">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
        Visit Our Store
      </h2>
      <div className="flex justify-center">
        <div className="w-full md:w-3/4 lg:w-2/3 h-[400px] shadow-lg rounded-md overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d286.5196064617442!2d77.44203332024033!3d8.885695217338274!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0425acc8965b13%3A0x7a3597cdcccfd1e6!2sA.A.A%20cycle%20mart!5e1!3m2!1sen!2sin!4v1749059086444!5m2!1sen!2sin"
            width="100%"
            height="100%"
            className="border-0"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Location;
