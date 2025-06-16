import React from "react";
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/features/authSlice";
const Navbar = () => {
  const dispatch = useDispatch()
  const access_token = useSelector(state => state.auth.access_token);
  console.log("working")
  const navigate = useNavigate()

  // logout handler
  const handleLogout= ()=>{
    dispatch(logout())
      navigate("/")
  }
  return (
    <nav className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <div className="text-3xl font-bold">crm <span className="italic text-2xl  font-medium">Dashboard</span></div>
      <ul className="hidden md:flex gap-6">
        <li><Link to="/dashboard" className="text-gray-300 hover:text-white cursor-pointer">Dashboard</Link></li>
        <li><Link to="/clients" className=" text-gray-300 hover:text-white cursor-pointer">Clients</Link></li>
        <li><Link to="/reports" className="text-gray-300 hover:text-white cursor-pointer">Reports</Link></li>
        <li><Link to="/settings" className="text-gray-300 hover:text-white cursor-pointer">Settings</Link></li>
      </ul>
      <div className="flex items-center gap-4">
     <div className="flex items-center gap-4">
        {!access_token ? (
          <button
            onClick={() => navigate('/signin')}
            className="px-4 py-2 bg-white text-black rounded-md font-bold hover:bg-gray-200 hover:rounded-full cursor-pointer"
          >
            Sign in
          </button>
        ) : (
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded-md font-bold hover:bg-red-600 hover:rounded-full cursor-pointer"
          >
            Logout
          </button>
        )}
      </div>
   
      </div> 
    </nav>
  );
};

export default Navbar;
