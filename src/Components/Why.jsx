import React from 'react';
import { TbBike } from 'react-icons/tb';              // Clean cycle icon
import { RiMoneyDollarCircleLine } from 'react-icons/ri'; // Pricing/value icon
import { HiOutlineShieldCheck } from 'react-icons/hi';    // Guarantee/verified icon

const features = [
  {
    title: "Vast Second-Hand Selection",
    desc: "Discover the widest range of pre-owned bicycles, from road warriors to city cruisers, all carefully inspected to meet your needs.",
    icon: <TbBike size={32} />,
    color: "sky",
  },
  {
    title: "Unbeatable Value",
    desc: "Get premium quality bicycles without the premium price tag. Our affordable options make cycling accessible to everyone.",
    icon: <RiMoneyDollarCircleLine size={32} />,
    color: "emerald",
  },
  {
    title: "Guaranteed Quality",
    desc: "Every second-hand bicycle undergoes a rigorous multi-point inspection by certified mechanics, ensuring top performance and safety.",
    icon: <HiOutlineShieldCheck size={32} />,
    color: "orange",
  },
];

const Why = () => {
  return (
    <section className="py-20 px-6 sm:px-10 lg:px-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-tight">
            Why Choose <span className="text-amber-500">Us</span>
          </h2>
          <p className="mt-4 text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Experience the joy of cycling with quality, affordability, and peace of mind.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-md"
            >
              <div
                className={`flex items-center bg-amber-500 justify-center h-16 w-16 rounded-full bg-${feature.color}-100 text-${feature.color}-600 mb-6 mx-auto`}
              >
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-center text-gray-800 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-center text-gray-600 dark:text-gray-300">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Why;
