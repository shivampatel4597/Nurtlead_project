import React, { useState } from "react";
import { useSelector } from "react-redux";
import Admin from "./SidebarRole_based/Admin";
// import Superadmin from "./SidebarRole_based/Superadmin";

const Sidebar = ({ isOpen, setIsOpen }) => {

 return <Admin isOpen={isOpen} setIsOpen={setIsOpen} />

  
 
};

export default Sidebar;
