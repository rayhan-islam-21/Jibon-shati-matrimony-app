import React from "react";
import { UserCircle } from "lucide-react";

const WelcomeUser = () => {
  return (
    <div className="relative overflow-hidden h-screen flex justify-center items-center rounded-2xl p-8 shadow-xl bg-gradient-to-br from-purple-500 to-purple-700 text-white mb-8">
      {/* Icon and Heading */}
      <div className="flex items-center gap-4">
        <div className="bg-white/20 p-4 rounded-full">
          <UserCircle className="h-10 w-10 text-white" />
        </div>
        <div>
          <h1 className="text-xl md:text-4xl font-bold">
            Welcome to Your Dashboard 
          </h1>
          <p className="text-md md:text-lg text-white/90 mt-1">
            Manage your biodata, favourites, and contact requests with ease.
          </p>
        </div>
      </div>

      {/* Decorative Blur Circle */}
      <div className="absolute right-[-60px] bottom-[-60px] w-48 h-48 bg-white/10 rounded-full blur-2xl opacity-40"></div>
    </div>
  );
};

export default WelcomeUser;
