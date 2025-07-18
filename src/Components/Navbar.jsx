import { useState } from "react";
import { Link, NavLink } from "react-router";
import { FaHeart, FaBars, FaTimes } from "react-icons/fa";
import useAuth from "./../Hooks/useAuth";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, logOut, loading } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleToggle = () => setMenuOpen(!menuOpen);

  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success("Logged Out!");
      })
      .catch((err) => console.log(err));
    setMenuOpen(false);
  };

  const navItems = (
    <>
      {[
        { to: "/", label: "Home" },
        { to: "/biodatas", label: "Biodatas" },
        { to: "/about", label: "About Us" },
        { to: "/contactus", label: "Contact Us" },
      ].map(({ to, label }) => (
        <NavLink
          key={to}
          to={to}
          onClick={() => setMenuOpen(false)}
          className={({ isActive }) =>
            `px-3 py-2 md:text-lg transition-colors duration-200 ${
              isActive
                ? "text-purple-600 font-semibold"
                : "text-gray-700 hover:text-purple-600"
            }`
          }
        >
          {label}
        </NavLink>
      ))}

      {loading ? (
        <div className="px-3 py-2">
          <div className="w-5 h-5 border-2 border-dashed rounded-full animate-spin border-purple-500"></div>
        </div>
      ) : user ? (
        <>
          <NavLink
            to="/dashboard"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `px-3 py-2 md:text-lg transition-colors duration-200 ${
                isActive
                  ? "text-purple-600 font-semibold"
                  : "text-gray-700 hover:text-purple-600"
              }`
            }
          >
            Dashboard
          </NavLink>
          <button
            onClick={handleLogout}
            className="px-4 py-1 md:py-2 rounded-lg bg-gradient-to-r from-blue-500 to-sky-500 text-white font-semibold shadow-md hover:from-red-600 hover:to-pink-600 transition duration-300"
          >
            Logout
          </button>
        </>
      ) : (
        <NavLink
          to="/auth/login"
          onClick={() => setMenuOpen(false)}
          className={({ isActive }) =>
            `px-3 py-2 transition-colors duration-200 ${
              isActive
                ? "text-purple-600 font-semibold"
                : "text-gray-700 hover:text-purple-600"
            }`
          }
        >
          Login
        </NavLink>
      )}
    </>
  );

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 right-0 z-50 font-poppins">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo and Name */}
        <Link
          to="/"
          className="flex items-center gap-2 text-purple-600 font-bold text-xl"
        >
          <FaHeart className="text-purple-600" />
          JibonShathi
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-4 items-center">{navItems}</div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button onClick={handleToggle}>
            {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2 bg-white shadow">
          {navItems}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
