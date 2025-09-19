import React from "react";
import old from "/assets/old.jpg";
import newcycle from "/assets/new cycle1.jpg";
import repair from "/assets/repair.jpg";
import components from "/assets/components.jpg";
import retro from "/assets/retro.jpg";

const Service = () => {
  const sections = [
    {
      title: "New Cycle",
      text: "Get the latest models of bicycles with advanced technology and premium designs. Our new cycle selection ensures you ride in comfort, style, and performance tailored to your needs.",
      image: newcycle,
      
    },
    {
      title: "Second hand Cycle",
      text: "We offer a curated collection of pre-owned bicycles that have been carefully checked and refurbished. Each old cycle tells a story and rides smoothly like new, offering style and affordability.",
      image: old,
    },
    {
      title: "Repair Services",
      text: "From regular maintenance to repairs and custom tuning, our expert technicians provide top-notch cycle services ensuring your ride stays in perfect condition.",
      image: repair,
    },
    {
      title: "Components",
      text: "Explore a wide range of high-quality new cycle components including tires, gears, brakes, and more. Upgrade your bicycle with the best parts for optimal performance.",
      image: components,
    },
    {
      title: "Retro Products",
      text: "Discover vintage and retro Products that blend nostalgia with functionality. Perfect for enthusiasts who appreciate timeless designs and classic aesthetics.",
      image: retro,
    },
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-blue-950 via-gray-900 to-black overflow-hidden">
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-8 sm:py-12 mt-10">
        
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center text-amber-500  items-center drop-shadow-lg mb-12">
          Our Services
        </h2>

        {/* Sections */}
        <div className="space-y-12">
          {sections.map((section, index) => (
            <section
              key={index}
              className="backdrop-blur-lg bg-gradient-to-tr from-blue-900/70 via-gray-800/70 to-cyan-900/70 
                         rounded-xl p-6 hover:scale-105 transform transition-transform duration-300 
                         shadow-2xl border border-amber-500/20"
            >
              <div
                className={`flex flex-col md:flex-row items-center gap-6 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <img
                  src={section.image}
                  alt={section.title}
                  className="w-full md:w-1/3 rounded-lg border-4 border-amber-400 hover:shadow-xl transition-all duration-300"
                />
                <div className="flex-1">
                  <h3 className="text-2xl sm:text-3xl font-extrabold mb-2 text-amber-300  inline-block pb-1">
                    {section.title}
                  </h3>
                  <hr className="mb-5 border-gray-600" />
                  <p className="text-gray-200 leading-relaxed text-base">
                    {section.text}
                  </p>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Service;
