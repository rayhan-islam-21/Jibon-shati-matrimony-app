import React from "react";
import { ShieldCheck } from "lucide-react";

const WelcomeAdmin = () => {
  return (
    <div className="relative overflow-hidden h-screen flex justify-center ite rounded-2xl p-8 shadow-xl bg-gradient-to-br from-purple-500 to-purple-600 text-white mb-8">
        
      {/* Icon and Heading */}
      <div className="flex items-center gap-4">
        <div className="bg-white/20 p-4 rounded-full">
          <ShieldCheck className="h-10 w-10 text-white" />
        </div>
        <div>
          <h1 className="text-xl md:text-4xl font-bold">
            Welcome to the Admin Dashboard
          </h1>
          <p className="text-md md:text-lg text-white/90 mt-1">
            Monitor and manage biodata statistics, premium requests, and more.
          </p>
        </div>
      </div>

      {/* Subtle gradient circle background */}
      <div className="absolute right-[-60px] bottom-[-60px] w-48 h-48 bg-white/10 rounded-full blur-2xl opacity-40"></div>
    </div>
  );
};

export default WelcomeAdmin;
