import React, { useEffect } from 'react'
import { useState } from 'react';
import {Navigate, Outlet } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import Sidebar from './Sidebar';
import Dashboard_header from './Dashboard_header';
import { fetchUser } from '../redux/features/authSlice';
const Protected_Layout = () => {

    const [isOpen, setIsOpen] = useState(true);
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
                <div className={`  flex-1 bg-[#F5F6FA]  h-[100vh] overflow-auto `}>
                    <Dashboard_header isOpen={isOpen} setIsOpen={setIsOpen} />
                    <main className='px-[2vw] h-full'>

                    <Outlet />
                    </main>
                </div>

            </div>



        </>

    )
}

export default Protected_Layout