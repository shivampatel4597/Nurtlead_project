import React from 'react'

const SuperadminDash_Compo = ({superAdminStats}) => {
  return (
    <>
<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 py-4 mt-5'>
  {superAdminStats.map((card, index) => (
    <div
      key={index}
      className={`group ${card.bg} border border-gray-100 shadow-md rounded-xl p-6 flex items-center justify-between hover:scale-105 transition-transform duration-300`}
    >
      {/* Text Content */}
      <div className='flex flex-col items-start justify-end   w-1/2'>
        <h4 className='text-white text-lg font-semibold'>{card.title}</h4>
        <p className='text-4xl font-bold text-white'>{card.value}</p>
      </div>

      {/* Icon */}
      <div className='  text-white opacity-70 group-hover:opacity-100 transition-opacity duration-200'>
        {card.icon}
      </div>
    </div>
  ))}
</div>

    
    </>
  )
}

export default SuperadminDash_Compo