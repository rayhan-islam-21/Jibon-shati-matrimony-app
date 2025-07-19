import React from 'react';
import { FaUserPlus, FaSearch, FaComments, FaHeart } from 'react-icons/fa';

const steps = [
  {
    icon: <FaUserPlus className="text-purple-600 w-12 h-12 mx-auto mb-4" />,
    title: 'Create Your Profile',
    description:
      'Sign up and build your detailed biodata to showcase your personality and preferences.',
  },
  {
    icon: <FaSearch className="text-purple-600 w-12 h-12 mx-auto mb-4" />,
    title: 'Search Matches',
    description:
      'Explore profiles filtered by your preferred criteria like age, location, and more.',
  },
  {
    icon: <FaComments className="text-purple-600 w-12 h-12 mx-auto mb-4" />,
    title: 'Connect & Chat',
    description:
      'Send messages and interact securely with your potential life partners.',
  },
  {
    icon: <FaHeart className="text-purple-600 w-12 h-12 mx-auto mb-4" />,
    title: 'Find Your Match',
    description:
      'Meet your perfect match and start your journey towards a happy married life.',
  },
];

const HowitWorks = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-12 bg-white rounded-lg  mt-12">
      <h2 className="text-3xl font-semibold text-center text-gray-800 mb-10">
        How It Works
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {steps.map((step, index) => (
          <div
            key={index}
            className="text-center p-6 border border-black/10 rounded-lg hover:shadow-lg transition-shadow duration-300"
          >
            {step.icon}
            <h3 className="text-xl font-semibold mb-2 text-gray-700">
              {step.title}
            </h3>
            <p className="text-gray-600 text-sm">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowitWorks;
