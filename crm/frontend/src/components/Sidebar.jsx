import React, { useState } from "react";
import { useSelector } from "react-redux";
import Admin from "./SidebarRole_based/Admin";
// import Superadmin from "./SidebarRole_based/Superadmin";

const Sidebar = ({ isOpen, setIsOpen }) => {
// const role = useSelector((state)=> state.auth.role)
// console.log(role)
//  if(role == "superadmin"){
// return <Superadmin isOpen={isOpen} setIsOpen={setIsOpen}/>
//  }
//  else if(role == "admin"){
 return <Admin isOpen={isOpen} setIsOpen={setIsOpen} />
//  }
  
 
};

export default Sidebar;
