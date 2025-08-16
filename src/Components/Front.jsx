import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import frontImage from '../assets/front.jpg';
import cycleImage from '../assets/cycle.png';

const Front = () => {
  useEffect(() => {
    AOS.init({
      duration: 2000,
      once: true,
    });
  }, []);

  return (
    <div className="relative">
      {/* Background with gradient overlay */}
      <div
        className="flex flex-col md:flex-row justify-between items-center bg-center bg-cover min-h-screen px-6 md:px-16 py-10 gap-10 relative"
        style={{ backgroundImage: `url(${frontImage})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-20 z-0"></div>

        {/* Text Section */}
        <div
          className="w-full md:w-1/2 flex flex-col justify-center items-center md:items-start text-center md:text-left z-10 backdrop-blur-sm bg-white/10 rounded-xl p-6 shadow-xl"
          data-aos="fade-right"
        >
          <p className="font-bold text-5xl sm:text-6xl md:text-6xl lg:text-7xl text-amber-400 leading-tight  drop-shadow-[0_0_20px_#f59e0b]">
            "Pedal with Passion."
          </p>
          <p className="text-lg sm:text-xl md:text-2xl font-semibold text-white mt-4 md:mt-6 max-w-lg drop-shadow-md">
            A huge collection of second hand cycles that feel brand new.
          </p>
        </div>

        {/* Image Section */}
        <div
          className="w-full md:w-1/2 flex justify-center items-center z-10"
          data-aos="fade-left"
        >
          <img
            src={cycleImage}
            alt="Cycle"
            className="h-[300px] sm:h-[350px] md:h-[450px] lg:h-[500px] w-auto animate-float"
          />
        </div>
      </div>

      {/* Floating animation keyframes */}
      <style>{`
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </div>
  );
};

export default Front;
