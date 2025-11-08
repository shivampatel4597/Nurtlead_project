import React from 'react'

const SuperadminDash_Compo = ({superAdminStats}) => {
  console.log(superAdminStats)
  return (
    <>
  

<div>
  <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-6 mt-6">
 {superAdminStats.map((card, index) => 

 (
  
  <div 
    key={index}
    className={`group rounded-2xl p-4 flex items-center  justify-center 
     
      transition-all duration-300 ease-in-out transform hover:scale-105 border-l-6 ${card.borderColor} shadow-md shadow-gray-400`}
  >

    <div className='flex flex-col items-start gap-4  w-full h-full text-black '>
    {/* Text Section */}
    <div className="flex items-center justify-between   gap-20 w-full ">
     {/* Icon Section */}
    <div className={`w-12 h-12 flex items-center justify-center rounded-md p-2 
      backdrop-blur-md ${card.bg} text-white text-2xl shadow-md
      group-hover:scale-110 transition-transform duration-300`}>
      {card.icon}
    </div>
      {/* <p className={`text-sm font-bold text-white   px-2 py-1 rounded-full  ${card.bg}`}>+12%</p> */}
    </div>
    <div className='w-full flex items-start justify-between '>
      <div>
           <h4 className="text-black text-md font-semibold tracking-wide">
        {card.title}
      </h4>
      <div className='flex items-center gap-8'>
              <p className="text-4xl font-bold text-black">{card.value}</p>
              {/* {card.totalResolvedTickets} */}
              <div>
 {card.totalResolvedTickets !== undefined && (<span className='text-sm text-green-500'>{card.totalResolvedTickets}  Reoslved Ticket</span>)}
                </div>
      
        </div>
 
        </div>

<div className='flex flex-col items-start border border-white/30 gap-3 p-2 rounded'>
  {card.details && (
    <table className="text-white text-sm border border-white/30 border-collapse w-full">
      <tbody>
        {card.details.highPriority !== undefined && (
          <tr className="border border-black">
            <td className="border border-black px-2 py-1 bg-red-500">
              <span className='bg-red-500 text-white px-1 py-[0.5] font-semibold rounded-sm'>
                High
              </span>
            </td>
            <td className="border border-black bg-yellow-200 text-black px-2 py-1">
              {card.details.highPriority}
            </td>
          </tr>
        )}
        {card.details.overdue !== undefined && (
          <tr className="border border-black">
            <td className="border border-black px-2 py-1 bg-red-500">
              <span className='bg-red-500 text-white px-1 py-[0.5] font-semibold rounded-sm'>
                Overdue
              </span>
            </td>
            <td className="border border-black bg-yellow-200 text-black px-2 py-1">
              {card.details.overdue}
            </td>
          </tr>
        )}
      </tbody>
    </table>
  )}
</div>

   
     
      </div>

      </div>

   
  </div>
))}

</div>

  </div>

    
    </>
  )
}

export default SuperadminDash_Compo