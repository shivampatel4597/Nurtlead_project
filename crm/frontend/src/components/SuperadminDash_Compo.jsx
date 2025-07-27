import React from 'react'

const SuperadminDash_Compo = ({superAdminStats}) => {
  return (
    <>
<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 py-4 h-50 mt-5'>
  { superAdminStats.map((card, index)=>(
         <div key={index} className={`group  ${card.bg} border-1 border-gray-100 shadow-md rounded-lg p-4  flex items-center justify-between`}>
         <div className=' w-3/4 flex flex-col gap-6'>
           <h4 className='text-white text-xl font-bold'> {card.title}</h4>
           <p className='text-5xl  font-semibold text-white'>{card.value}</p>
         </div>
         <div className='text-3xl grosup-hover:text-4xl text-gray-600'>
  {card.icon}
         </div>
         <div>
         
         </div>
         
           </div>

  ))

  }
 
  
</div>
    
    </>
  )
}

export default SuperadminDash_Compo