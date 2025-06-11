import React from 'react'
import { User2Icon } from 'lucide-react';
import { useState } from 'react';
import Sidebar from '../components/Sidebar'
import { cards } from '../config/dashobardCards';

const Dashborad = () => {

  return (
   <>
   <div>
<div className='md:h-15 text-xl font-bold bg-gray-200  flex items-center p-4'>
  <h1>Dashboard</h1>
</div>
{/* cards stats  */}
  <div>
<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-4'>
  { cards.map((card, _)=>(
         <div key={card.key} className='group  bg-black shadow-md rounded-lg p-4  flex items-center justify-between'>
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