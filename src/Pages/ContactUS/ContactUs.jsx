import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const ContactUs = () => {
  return (
    <section className="bg-white/90 rounded-2xl min-h-screen py-12 px-4 md:px-8 lg:px-16">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-6">
          Contact <span className="text-purple-600">Us</span>
        </h2>
        <p className="text-center text-gray-600 mb-10">
          We'd love to hear from you. Whether you have a question, feedback, or just want to say hello.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="space-y-6 text-gray-700">
            <div className="flex items-start space-x-4">
              <FaPhoneAlt className="text-purple-600 text-xl mt-1" />
              <div>
                <h4 className="font-semibold">Phone</h4>
                <p>+880 1234 567 890</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <FaEnvelope className="text-purple-600 text-xl mt-1" />
              <div>
                <h4 className="font-semibold">Email</h4>
                <p>support@jibonshathi.com</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <FaMapMarkerAlt className="text-purple-600 text-xl mt-1" />
              <div>
                <h4 className="font-semibold">Location</h4>
                <p>Dhaka, Bangladesh</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
              required
            />
            <textarea
              placeholder="Your Message"
              rows={5}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
              required
            ></textarea>
            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
