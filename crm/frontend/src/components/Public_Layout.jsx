import React from "react";
import Navbar from "./navbar";
import { Outlet } from "react-router-dom";



const Public_Layout = () => {

  return (
<>
<Navbar/>
<main className=" min-h-screen">
<Outlet/>
</main>
</>
  )
}

export default Public_Layout