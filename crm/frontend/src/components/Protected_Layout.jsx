import React, { useEffect } from 'react'
import { useState } from 'react';
import {Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Sidebar from './Sidebar';
import Dashboard_header from './Dashboard_header';
const Protected_Layout = () => {
    const [isOpen, setIsOpen] = useState(false);
    const access_token = useSelector((state)=> state.auth.access_token)



    if(!access_token){
      return <Navigate to="/signin" replace/>
    }
  

    return (
        <>
            <div className='flex min-h-screen '>
                <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
                <div className={`${isOpen ? "ml-55" : "ml-20"}  flex-1 bg-[#111827]  p-[2vw] overflow-auto`}>
                    <Dashboard_header/>
                    <Outlet />
                </div>

            </div>



        </>

    )
}

export default Protected_Layout