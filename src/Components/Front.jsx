import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import cycleImage from '../assets/cycle.png';
import video from '/public/assets/bg.mp4'; 

const Front = () => {
  useEffect(() => {
    AOS.init({
      duration: 2000,
      once: true,
    });
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src={video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      {/* Content */}
      <div className="flex justify-center items-center min-h-screen px-4 sm:px-6">
  <div
    className="w-full max-w-4xl flex flex-col justify-center items-center text-center 
               backdrop-blur-sm bg-white/10 rounded-xl p-6 sm:p-8 md:p-12 shadow-xl"
    data-aos="fade-up"
  >
    <p className="font-playfair font-extrabold italic text-4xl sm:text-5xl md:text-6xl lg:text-7xl 
                  bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 
                  text-transparent bg-clip-text leading-tight text-center">
      Pedal with Passion.
    </p>

    <p className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-200 mt-4 md:mt-6 
                  max-w-full sm:max-w-lg mx-auto drop-shadow-lg transition-transform transform 
                  hover:scale-105 hover:text-white duration-300 text-center">
      A huge collection of second-hand cycles that feel brand new.
    </p>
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
