import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Menu, X } from "lucide-react"; // hamburger and close icons
import { logout } from "../redux/features/authSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/signin");
  };

  return (
<nav className="fixed top-0 z-50 w-full bg-white/90 backdrop-blur border-b border-gray-200">
  <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

    {/* LOGO */}
    <div
      onClick={() => navigate("/")}
      className="text-xl font-bold tracking-tight cursor-pointer text-gray-900"
    >
      Nur<span className="text-blue-600">tlead</span>
    </div>

    {/* DESKTOP LINKS */}
    <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
      <li>
        <Link to="/dashboard" className="hover:text-blue-600 transition">
          Dashboard
        </Link>
      </li>
      <li>
        <Link to="/services" className="hover:text-blue-600 transition">
          Services
        </Link>
      </li>
      <li>
        <Link to="/dashboard" className="hover:text-blue-600 transition">
          Get Started
        </Link>
      </li>
    </ul>

    {/* DESKTOP ACTIONS */}
    <div className="hidden md:flex items-center gap-3">
      <button
        onClick={() => navigate("/signin")}
        className="text-sm font-medium text-gray-700 hover:text-blue-600 transition"
      >
        Sign in
      </button>

      <button
        className="px-5 py-2 rounded-full bg-blue-600 text-white text-sm font-semibold
                   hover:bg-blue-700 shadow-sm transition"
      >
        Start free trial
      </button>
    </div>

    {/* MOBILE TOGGLE */}
    <button
      onClick={() => setIsOpen(!isOpen)}
      className="md:hidden text-gray-700"
    >
      {isOpen ? <X size={26} /> : <Menu size={26} />}
    </button>
  </div>

  {/* MOBILE MENU */}
  {isOpen && (
    <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
      <ul className="flex flex-col gap-4 px-6 py-6 text-sm font-medium text-gray-700">
        <li>
          <Link
            to="/dashboard"
            onClick={() => setIsOpen(false)}
            className="hover:text-blue-600 transition"
          >
            Dashboard
          </Link>
        </li>
        <li>
          <Link
            to="/services"
            onClick={() => setIsOpen(false)}
            className="hover:text-blue-600 transition"
          >
            Services
          </Link>
        </li>
        <li>
          <Link
            to="/dashboard"
            onClick={() => setIsOpen(false)}
            className="hover:text-blue-600 transition"
          >
            Get Started
          </Link>
        </li>

        <div className="pt-4 border-t border-gray-200 flex flex-col gap-3">
          <button
            onClick={() => {
              setIsOpen(false);
              navigate("/signin");
            }}
            className="w-full py-2 rounded-lg border border-gray-300 text-gray-700"
          >
            Sign in
          </button>

          <button className="w-full py-2 rounded-lg bg-blue-600 text-white font-semibold">
            Start free trial
          </button>
        </div>
      </ul>
    </div>
  )}
</nav>

  );
};

export default Navbar;


