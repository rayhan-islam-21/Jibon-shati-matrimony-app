import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router';
import { FaEdit, FaEye, FaEnvelope, FaHeart, FaSignOutAlt, FaBars, FaTimes, FaHome } from 'react-icons/fa';
import toast, { Toaster } from 'react-hot-toast';
import useAuth from './../../Hooks/useAuth';

const DashboardLayout = () => {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success("Logged out successfully");
        setTimeout(() => {
            navigate('/');
        }, 2000);
      })
      .catch((err) => console.error(err));
  };

  const linkClasses = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-3 rounded-lg transition-colors duration-200 ${
      isActive ? 'bg-purple-600 text-white' : 'text-gray-700 hover:bg-purple-100'
    }`;

  // Close sidebar on link click (mobile)
  const handleLinkClick = () => {
    if (sidebarOpen) setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black opacity-50 z-20 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 bottom-0 z-30 w-64 bg-white shadow-md p-6 flex flex-col
          transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0 md:static md:flex
        `}
      >
        <h2 className="text-xl font-bold text-purple-700 mb-8">Dashboard</h2>
        <Toaster></Toaster>

        <nav className="flex flex-col gap-3 flex-grow">
          <NavLink to="edit-biodata" className={linkClasses} onClick={handleLinkClick}>
            <FaEdit /> Edit Biodata
          </NavLink>

          <NavLink to="view-biodata" className={linkClasses} onClick={handleLinkClick}>
            <FaEye /> View Biodata
          </NavLink>

          <NavLink to="my-contact-request" className={linkClasses} onClick={handleLinkClick}>
            <FaEnvelope /> My Contact Request
          </NavLink>

          <NavLink to="favourites" className={linkClasses} onClick={handleLinkClick}>
            <FaHeart /> Favourites Biodata
          </NavLink>
          <NavLink to="/" className={linkClasses} onClick={handleLinkClick}>
            <FaHome /> Navigate to  Home
          </NavLink>
        </nav>

        <button
          onClick={() => {
            handleLogout();
            if (sidebarOpen) setSidebarOpen(false);
          }}
          className="mt-auto flex items-center gap-2 px-4 py-3 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors duration-200"
        >
          <FaSignOutAlt /> Logout
        </button>
      </aside>

      {/* Main content */}
      <div className="flex-grow flex flex-col md:ml-0 justify-center">
        {/* Mobile header with menu button */}
        <header className="bg-white shadow-md p-4 flex items-center md:hidden">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-gray-700 focus:outline-none"
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
          <h1 className="ml-4 text-xl font-bold text-purple-700">Dashboard</h1>
        </header>

        {/* Content */}
        <main className=" md:p-6 p-3">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
