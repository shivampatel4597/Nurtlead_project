import React from 'react'
import { useSelector } from 'react-redux'

const View_ticket = ({showTicket, setShowTicket, selectedTicket}) => {
  console.log(selectedTicket)
  const tickets = useSelector(state => state.ticket.tickets)
  const data = tickets.filter((ticket,index)=> ticket._id == selectedTicket)
console.log(data)

  return (
  <>
   <div className={`fixed top-0 right-0 h-full w-full md:w-1/2 bg-white border-1 bg-gray-50 overflow-y-auto text-white p-6 transform ${showTicket ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out z-50`}>
  <div className="flex items-center justify-between mb-6">
    <h2 className="text-2xl font-bold text-black">Ticket Details</h2>
    <button className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm font-medium cursor-pointer" onClick={() => setShowTicket(false)}>Close</button>
  </div>

  {/* User Fields */}


  {data && data.map((ticket, index) =>(
       <div key={index} className="space-y-4">


  

    {/* Row 1 */}

    <div className="flex space-x-4">
   
      <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-50 text-black">
        <div className="text-sm text-gray-400 mb-1">Ticket No</div>
        <div className="text-lg font-semibold">{ticket.ticketNo}</div>
      </div>
    </div>

    {/* Row 2 */}
  
     
      <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-50 text-black">
        <div className="text-sm text-gray-400 mb-1">Title</div>
        <div className="text-lg font-semibold">{ticket.title}</div>
      </div>

       <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-50 text-black">
        <div className="text-sm text-gray-400 mb-1">Message</div>
        <div className="text-lg font-semibold">{ticket.message}</div>
      </div>
   

    {/* Row 3 */}
    <div className="flex space-x-4">
      <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-50 text-black">
        <div className="text-sm text-gray-400 mb-1">Status</div>
        <div className="text-lg font-semibold">{ticket.status}</div>
      </div>
     
    </div>

   




  </div>

  ))}

</div>
  
  
  </>
  )
}

export default View_ticket
