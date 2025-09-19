import React from 'react';

const About = () => {
  return (
    <div className="relative min-h-screen py-16 px-4 sm:px-12 md:px-16 lg:px-20 space-y-16 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">

      {/* Title */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-amber-400 text-center mb-12 tracking-wide">
        About Us
      </h2>

      {/* Sections */}
      <div className="space-y-16">

        {/* Our Story */}
        <section className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 sm:p-10 md:p-12 hover:scale-105 transform transition-transform duration-300 shadow-lg border border-amber-500">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <img
              src="https://picsum.photos/id/105/600/400"
              alt="Our Story"
              className="w-full md:w-1/3 rounded-xl border-2 border-amber-500 hover:shadow-2xl transition-all duration-300"
            />
            <div className="md:w-2/3 text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4 text-amber-400 border-b-2 border-amber-500 inline-block tracking-tight">
                Our Story
              </h3>
              <p className="text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed">
                We started with a passion for cycling and a vision to provide high-quality bicycles and services to everyone. Our goal is to make cycling accessible, fun, and sustainable.
              </p>
            </div>
          </div>
        </section>

        {/* Our Mission */}
        <section className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 sm:p-10 md:p-12 hover:scale-105 transform transition-transform duration-300 shadow-lg border border-amber-500">
          <div className="flex flex-col md:flex-row-reverse items-center gap-8">
            <img
              src="https://picsum.photos/id/106/600/400"
              alt="Our Mission"
              className="w-full md:w-1/3 rounded-xl border-2 border-amber-500 hover:shadow-2xl transition-all duration-300"
            />
            <div className="md:w-2/3 text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4 text-amber-400 border-b-2 border-amber-500 inline-block tracking-tight">
                Our Mission
              </h3>
              <p className="text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed">
                Our mission is to offer quality bicycles and accessories while promoting a healthy, active lifestyle. We strive to serve our customers with excellence and dedication.
              </p>
            </div>
          </div>
        </section>

        {/* Our Vision */}
        <section className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 sm:p-10 md:p-12 hover:scale-105 transform transition-transform duration-300 shadow-lg border border-amber-500">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <img
              src="https://picsum.photos/id/107/600/400"
              alt="Our Vision"
              className="w-full md:w-1/3 rounded-xl border-2 border-amber-500 hover:shadow-2xl transition-all duration-300"
            />
            <div className="md:w-2/3 text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4 text-amber-400 border-b-2 border-amber-500 inline-block tracking-tight">
                Our Vision
              </h3>
              <p className="text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed">
                We envision a community where cycling is more than a hobby—it’s a way of life. Our aim is to support and inspire cyclists of all ages to explore, enjoy, and embrace cycling.
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default About;
