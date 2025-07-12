import React from 'react'
import { User2Icon } from 'lucide-react';
import { useState } from 'react';
import Sidebar from '../components/Sidebar'
import { cards } from '../config/dashobardCards';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Dashborad = () => {
const user_info = useSelector((state)=> state.auth.user)
const navigate = useNavigate()
  return (
   <>
   <div>
      <h1 className='text-white font-bold text-2xl'>Dashboard</h1>
<div className=' text-xl font-bold   flex items-center justify-around py-4  bg-[#3C2371] '>


    <div className='w-full px-6 py-8 text-white rounded-md'>
      <h1 className='text-4xl font-bold text-black mb-3'>welcome back {user_info.name} </h1>
      <p className='text-sm'>14 new companies subscribed today</p>
    </div>
  <button onClick={()=> navigate('/registered_companies')} className='px-4 py-3 bg-[#131022] text-sm text-white rounded-md mr-20 tracking-wider cursor-pointer'>Companies</button>
 
</div>
{/* cards stats  */}
  <div>
<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 py-4'>
  { cards.map((card, _)=>(
         <div key={card.key} className='group  bg-[#1E1E2D] border-1 border-gray-100 shadow-md rounded-lg p-4  flex items-center justify-between'>
         <div className=' w-3/4'>
           <h4 className='text-white font-bold'> {card.title}</h4>
           <p className='text-2xl  font-semibold text-white'>{card.value}</p>
         </div>
         <div className='text-3xl group-hover:text-4xl '>
         <User2Icon/>
         </div>
         <div>
         
         </div>
         
           </div>

  ))

  }
 
  
</div>
  </div>
   </div>
  
   
   </>
  )
}

export default Dashborad