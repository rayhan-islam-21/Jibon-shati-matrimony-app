import React from 'react';
import Login from './Login';
import loginpic from '../../assets/login.jpg';

const Loginpage = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      <div
        className="flex flex-col md:flex-row items-center justify-between bg-white rounded-2xl shadow-2xl max-w-6xl w-full "

      >
        {/* Login Section */}
        <div className="w-full md:w-1/2 h-full flex items-center justify-center">
          <Login />
        </div>

        {/* Image Section */}
        <div className="w-full md:w-1/2 h-full md:block">
          <img
            src={loginpic}
            alt="Login Visual"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Loginpage;
