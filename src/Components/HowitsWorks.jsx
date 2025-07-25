import React from "react";
import { FaUserPlus, FaSearch, FaHeart } from "react-icons/fa";
import { MdConnectWithoutContact } from "react-icons/md";
import { Network } from "lucide-react";

const steps = [
  {
    icon: FaUserPlus,
    title: "Create Your Profile",
    description:
      "Sign up and build your detailed biodata to showcase your personality and preferences.",
    color: "from-purple-500 to-purple-700",
  },
  {
    icon: FaSearch,
    title: "Search Matches",
    description:
      "Explore profiles filtered by your preferred criteria like age, location, and more.",
    color: "from-blue-500 to-blue-700",
  },
  {
    icon: MdConnectWithoutContact,
    title: "Send Contact Requests",
    description:
      "Send contact requests and interact securely with your potential life partners.",
    color: "from-green-500 to-green-700",
  },
  {
    icon: FaHeart,
    title: "Find Your Match",
    description:
      "Meet your perfect match and start your journey towards a happy married life.",
    color: "from-pink-500 to-pink-700",
  },
];

const HowItWorks = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="md:text-4xl text-3xl font-bold text-center text-purple-600 flex items-center justify-center gap-2 mb-4 md:mb-16">
        <Network size={32} /> How It Works
      </h2>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-1/2 hidden md:flex transform -translate-x-1/2 h-full border-l-4 border-purple-400 z-0"></div>

        <div className="space-y-3 relative z-10">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLeft = index % 2 === 0;

            return (
              <div
                key={index}
                className={`md:flex md:items-center ${
                  isLeft ? "md:justify-start" : "md:justify-end"
                }`}
              >
                <div
                  className={`relative md:w-1/2 px-6 py-4`}
                  style={{
                    order: isLeft ? 1 : 2,
                  }}
                >
                  <div
                    className={`bg-gradient-to-br ${step.color} text-white rounded-2xl shadow-lg p-6 transition-transform hover:scale-[1.02]`}
                  >
                    <div className="mb-3">
                      <Icon size={32} />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-sm">{step.description}</p>
                  </div>
                </div>

                {/* Dot */}
                <div className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-purple-500 border-4 border-white absolute left-1/2 transform -translate-x-1/2 z-20">
                  <span className="text-white font-semibold text-sm">{index + 1}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
