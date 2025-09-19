import React from "react";
import { FiMail, FiPhone, FiMapPin, FiClock, FiInstagram} from "react-icons/fi";
import {  FaWhatsapp } from "react-icons/fa";


const Contact = () => {
  return (
    <div className="relative min-h-screen text-white overflow-hidden bg-gradient-to-b from-gray-900 via-gray-800 to-black">
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 md:px-12 py-12">
        {/* Title */}
        <h2 className="text-3xl mt-10 sm:text-4xl md:text-5xl font-extrabold text-center text-amber-400 mb-12 drop-shadow-[0_0_15px_#f59e0b]">
          Contact Us
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact Details */}
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <FiMail className="text-amber-400 text-3xl" />
              <div>
                <h4 className="text-xl font-semibold">Email</h4>
                <p className="text-gray-300">akashkanna76@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FiPhone className="text-amber-400 text-3xl" />
              <div>
                <h4 className="text-xl font-semibold">Phone</h4>
                <p className="text-gray-300">+91 94439 71436</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FiMapPin className="text-amber-400 text-3xl" />
              <div>
                <h4 className="text-xl font-semibold">Address</h4>
                <p className="text-gray-300">
                  AAA cycle mart ,Alangulam, Tenkasi, Tamil Nadu - 627808
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FiClock className="text-amber-400 text-3xl" />
              <div>
                <h4 className="text-xl font-semibold">Working Hours</h4>
                <p className="text-gray-300">All days : 9:00 AM - 9:00 PM</p>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex gap-6 mt-4">
            {/* Instagram */}
            <a
                href="#"
                className="text-gray-300 hover:text-amber-400 transition-colors text-2xl"
            >
                <FiInstagram />
            </a>

            <a
                href="https://wa.me/9443971436" // replace with your WhatsApp number
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-green-400 transition-colors text-2xl"
            >
                <FaWhatsapp />
                </a>

            </div>

          </div>

          {/* Map / Illustration */}
          <div className="backdrop-blur-lg bg-white/5 p-6 rounded-xl shadow-lg flex items-center justify-center">
          <iframe
                title="A.A.A Cycle Mart Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d391.59646470417905!2d77.43968670680976!3d8.885642798167178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0425acc8965b13%3A0x7a3597cdcccfd1e6!2sA.A.A%20Cycle%20Mart!5e0!3m2!1sen!2sin!4v1695112345678!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
