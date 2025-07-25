import React from "react";
import { FaHeart } from "react-icons/fa";

const AboutUs = () => {
  return (
    <section className="min-h-screen bg-white/90 rounded-2xl py-12 px-4 md:px-8 lg:px-16">
      <div className="max-w-5xl mx-auto text-center">
        <div className="flex justify-center items-center mb-4 text-purple-600 text-4xl">
          <FaHeart />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          About <span className="text-purple-600">JibonShathi</span>
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed text-balance">
          At <strong>JibonShathi</strong>, we believe that every story begins with a connection.
          Our mission is to provide a trusted and simple platform where individuals can find their life partners
          based on compatibility, values, and respect. Whether you're searching for love, companionship,
          or a meaningful relationship — your journey starts here.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 text-left">
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Why Choose Us?</h3>
            <ul className="list-disc list-inside text-gray-600">
              <li>Verified biodatas & profiles</li>
              <li>User-friendly and safe platform</li>
              <li>Smart matching algorithms</li>
              <li>Free to explore — premium when you're ready</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Our Vision</h3>
            <p className="text-gray-600">
              To become Bangladesh’s most trusted matrimony platform, creating real stories and lifelong bonds by connecting people based on more than just preferences — we aim to connect hearts.
            </p>
          </div>
        </div>

        <div className="mt-10">
          <p className="text-sm text-gray-500 italic">“Because every heart deserves a perfect companion.”</p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
