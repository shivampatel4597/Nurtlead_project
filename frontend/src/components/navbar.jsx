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
    <nav className=" fixed top-0 w-full bg-gray-50  text-black border-b border-gray-200 px-13 py-3 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-extrabold tracking-wide cursor-pointer">
       <span className=" text-black font-medium">Scalo</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-sm text-gray-600 font-medium">
          <li>
            <Link to="/dashboard" className="hover:text-blue-400 transition">
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/services" className="hover:text-blue-400 transition">
            Services
            </Link>
          </li>
          <li>
            <Link to="/dashboard" className="hover:text-blue-400 transition">
             Get Started
            </Link>
          </li>
       
         
        </ul>

<div className="flex">
 {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => navigate("/signin")}
            className="px-5 py-2 text-black text-sm  rounded-full font-semibold transition"
          >
           Sign In
          </button>
        </div>
   <div className="hidden md:flex items-center gap-4">
          <button
          
            className="px-5 py-2 bg-black text-white text-sm rounded-md font-semibold transition"
          >
            Start Free Trial
          </button>
        </div>
</div>
       

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex items-center text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden mt-3 bg-gray-800 rounded-lg shadow-md">
          <ul className="flex flex-col gap-4 p-4 text-lg font-medium">
            <li>
              <Link
                to="/dashboard"
                className="hover:text-blue-400 transition"
                onClick={() => setIsOpen(false)}
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                className="hover:text-blue-400 transition"
                onClick={() => setIsOpen(false)}
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/reports"
                className="hover:text-blue-400 transition"
                onClick={() => setIsOpen(false)}
              >
                Reports
              </Link>
            </li>
            <li>
              <Link
                to="/settings"
                className="hover:text-blue-400 transition"
                onClick={() => setIsOpen(false)}
              >
                Settings
              </Link>
            </li>
            <li>
              <button
                onClick={() => {
                  setIsOpen(false);
                  navigate("/signin");
                }}
                className="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-full font-semibold transition"
              >
                Log In
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;


