import React from 'react';
import { Link } from 'react-router';
import { CheckCircle } from 'lucide-react';

const PaymentSuccess = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-purple-100/10 ">
      <div className="bg-white shadow-xl rounded-2xl p-10 text-center max-w-md w-full">
        <CheckCircle className="text-green-500 w-16 h-16 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-green-600 mb-2">Payment Successful!</h1>
        <p className="text-gray-600 mb-6">
          Your contact request has been submitted and is awaiting admin approval.
        </p>

        <div className="flex flex-col gap-3">
          <Link
            to="/dashboard/my-contact-request"
            className="bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700 transition"
          >
            View My Requests
          </Link>

          <Link
            to="/"
            className="bg-gray-300 text-gray-800 py-2 px-6 rounded-lg hover:bg-gray-400 transition"
          >
            Go to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
