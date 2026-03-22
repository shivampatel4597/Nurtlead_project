import React from "react";
import Navbar from "./navbar";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";



const Public_Layout = () => {

  return (
<>
<Navbar/>
<main className=" min-h-screen">
<Outlet/>
</main>
<Footer/>
</>
  )
}

export default Public_Layout