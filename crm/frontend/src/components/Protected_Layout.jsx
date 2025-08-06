import React, { useEffect } from 'react'
import { useState } from 'react';
import {Navigate, Outlet } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import Sidebar from './Sidebar';
import Dashboard_header from './Dashboard_header';
import { fetchUser } from '../redux/features/authSlice';
const Protected_Layout = () => {

    const [isOpen, setIsOpen] = useState(false);
    const dispatch = useDispatch()
    const  {user,loading} = useSelector((state)=> state.auth)
    


    useEffect(()=>{
        dispatch(fetchUser())
    },[dispatch])

    if(loading) return null;   
    // console.log(user) 

    if(!user){
        console.log("reached here")
      return <Navigate to="/signin" replace/>
    }
  

    return (
        <>
            <div className='flex min-h-screen '>
                <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
                <div className={`${isOpen ? "ml-55" : "ml-20"}  flex-1 bg-[#13111C]  p-[2vw] overflow-auto`}>
                    <Dashboard_header/>
                    <Outlet />
                </div>

            </div>



        </>

    )
}

export default Protected_Layout