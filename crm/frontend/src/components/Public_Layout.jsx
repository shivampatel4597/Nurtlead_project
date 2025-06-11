import React from "react";
import Navbar from "./navbar";
import { Outlet } from "react-router-dom";



const Public_Layout = () => {

  return (
<>
<Navbar/>
<main className="py-6">
<Outlet/>
</main>
</>
  )
}

export default Public_Layout