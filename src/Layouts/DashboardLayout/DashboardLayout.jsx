import React, { useState, useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router";
import {
  FaEdit,
  FaEye,
  FaEnvelope,
  FaHeart,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaHome,
  FaUsers,
  FaCheckCircle,
  FaMarker,
} from "react-icons/fa";
import { RiAdminFill } from "react-icons/ri";
import toast, { Toaster } from "react-hot-toast";
import useAuth from "../../Hooks/useAuth";
import useAxiosSecret from "../../Hooks/useAxiosSecret";
import { useQuery } from "@tanstack/react-query";
import { RiHistoryLine } from "react-icons/ri";


const DashboardLayout = () => {
  const { user, logOut } = useAuth();
  const axiosSecure = useAxiosSecret();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { data: role, isLoading: roleLoading } = useQuery({
    queryKey: ["user-role", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/role/${user.email}`);
      return res.data.role;
    },
    onError: () => {
      toast.error("Failed to fetch user role");
    },
  });

  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success("Logged out successfully");
      })
      .catch((err) => console.error(err));
  };

  const linkClasses = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-3 rounded-lg transition-colors duration-200 ${
      isActive
        ? "bg-purple-600 text-white"
        : "text-gray-700 hover:bg-purple-100"
    }`;

  const handleLinkClick = () => {
    if (sidebarOpen) setSidebarOpen(false);
  };

  const renderUserLinks = () => (
    <>
      <NavLink
        to="edit-biodata"
        className={linkClasses}
        onClick={handleLinkClick}
      >
        <FaEdit /> Edit Biodata
      </NavLink>
      <NavLink
        to="view-biodata"
        className={linkClasses}
        onClick={handleLinkClick}
      >
        <FaEye /> View Biodata
      </NavLink>
      <NavLink
        to="my-contact-request"
        className={linkClasses}
        onClick={handleLinkClick}
      >
        <FaEnvelope /> My Contact Request
      </NavLink>
      <NavLink
        to="got-married"
        className={linkClasses}
        onClick={handleLinkClick}
      >
        <FaMarker></FaMarker> Got Married
      </NavLink>
      <NavLink
        to="favourite-biodata"
        className={linkClasses}
        onClick={handleLinkClick}
      >
        <FaHeart /> Favourites Biodata
      </NavLink>
      <NavLink to="/" className={linkClasses} onClick={handleLinkClick}>
        <FaHome /> Go Back to Home
      </NavLink>
    </>
  );

  const renderAdminLinks = () => (
    <>
      <NavLink
        to="admindashboard"
        className={linkClasses}
        onClick={handleLinkClick}
      >
        <RiAdminFill /> Admin Dashboard
      </NavLink>
      <NavLink
        to="manage-users"
        className={linkClasses}
        onClick={handleLinkClick}
      >
        <FaUsers /> Manage Users
      </NavLink>
      <NavLink
        to="approve-premium"
        className={linkClasses}
        onClick={handleLinkClick}
      >
        <FaCheckCircle /> Approved Premium
      </NavLink>
      <NavLink
        to="aprove-contact-request"
        className={linkClasses}
        onClick={handleLinkClick}
      >
        <FaCheckCircle size={21} /> Approved Contact Request
      </NavLink>
      <NavLink
        to="success-story"
        className={linkClasses}
        onClick={handleLinkClick}
      >
        <RiHistoryLine size={20} /> Success Story
      </NavLink>
      <NavLink to="/" className={linkClasses} onClick={handleLinkClick}>
        <FaHome /> Go Back to Home
      </NavLink>
    </>
  );

  return (
    <div className="min-h-screen flex bg-gray-100">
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
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static md:flex
        `}
      >
        <div className="flex justify-center gap-2">
          <FaHeart className="text-3xl text-purple-700"></FaHeart>
          <h2 className="text-xl font-bold text-purple-700 mb-8">Dashboard</h2>
        </div>

        <nav className="flex flex-col gap-3 flex-grow">
          {roleLoading || role === undefined ? (
            <div className="flex justify-center py-10">
              <div className="w-8 h-8 border-4 border-purple-600 border-dashed rounded-full animate-spin"></div>
            </div>
          ) : role === "admin" ? (
            renderAdminLinks()
          ) : (
            renderUserLinks()
          )}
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

      {/* Main Content */}
      <div className="flex-grow flex flex-col md:ml-0 ">
        {/* Mobile Header */}
        <header className="bg-white shadow-md p-4 flex justify-start items-center md:hidden">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-gray-700 focus:outline-none"
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
          <h1 className="ml-4 text-xl font-bold text-purple-700">Dashboard</h1>
        </header>

        {/* Page Content */}
        <main className="md:p-6 min-h-screen p-3 bg-gradient-to-r from-purple-200 via-sky-300 to-purple-200">
          <Toaster />
          <Outlet></Outlet>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
