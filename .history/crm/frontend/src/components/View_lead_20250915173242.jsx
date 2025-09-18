import React from 'react'
import { useSelector } from 'react-redux'
const View_lead = ({showRightSidebar, setShowRightSidebar, selectedUser}) => {


    const leads = useSelector(state => state.lead.leads)

      const data = leads.filter((lead,index)=> lead._id == selectedUser)   
   
  return (
<>
  <div className={`fixed top-0 right-0 h-full w-1/2 bg-white border-1 shadow-md overflow-y-auto text-white p-6 transform ${showRightSidebar ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out z-50`}>
  <div className="flex items-center justify-between mb-6">
    <h2 className="text-2xl text-black font-bold">User Details</h2>
    <button className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm font-medium cursor-pointer" onClick={() => setShowRightSidebar(false)}>Close</button>
  </div>

  {/* User Fields */}

  {data && data.map((user, index) =>(
       <div key={index} className="space-y-4 ">


  

    {/* Row 1 */}

 

    <div className="flex space-x-4">
     
      <div className="flex-1 border border-white rounded-lg p-4 shadow-sm  shadow-md">
        <div className="text-lg font-bold text-black mb-1">Name</div>
        <div className="text-md text-gray-500 font-semibold">{user.name}</div>
      </div>
    <div className="flex-1 border border-white rounded-lg p-4 shadow-sm  shadow-md">
        <div className="text-lg font-bold text-black mb-1">Email</div>
        <div className="text-md text-gray-500 font-semibold">{user.email}</div>
      </div>
     
     
    </div>

    {/* Row 2 */}
    <div className="flex space-x-4">
       <div className="flex-1 border border-white rounded-lg p-4 shadow-sm  shadow-md">
        <div className="text-lg font-bold text-black mb-1">Phone</div>
        <div className="text-md text-gray-500 font-semibold">{user.phone}</div>
      </div>
    </div>

{/* Row*/}
    <div className="flex space-x-4">
       <div className="flex-1 border border-white rounded-lg p-4 shadow-sm  shadow-md">
        <div className="text-lg font-bold text-black mb-1">Lead Requirements </div>
       
        <div className="  rounded-md mt-2">
       {user.requirement.map((item, index) =>{
          return (
                     <span key={index} className=" px-2 py-1 rounded-full bg-blue-500 text-md text-white font-semibold  border-1 mx-1">
                      {item}
                      </span>
          )
        })

        }
    </div>
       
    
      </div>
    </div>

    {/* Row 3 */}
    <div className="flex space-x-4">
    
      <div className="flex-1 border border-white rounded-lg p-4 shadow-sm  shadow-md">
        <div className="text-lg font-bold text-black mb-1">Status</div>
        <div className="text-md text-gray-500 font-semibold">{user.status}</div>
      </div>

       <div className="flex-1 border border-white rounded-lg p-4 shadow-sm  shadow-md">
        <div className="text-lg font-bold text-black mb-1">Priority</div>
        <div className="text-md text-gray-500 font-semibold">{user.priority}</div>
      </div>
    </div>

    {/* Row 4 */}
    <div className="flex space-x-4">
      <div className="flex-1 border border-white rounded-lg p-4 shadow-sm  shadow-md">
        <div className="text-lg font-bold text-black mb-1">Note</div>
        <div className="text-md text-gray-500 font-semibold">{user.note}</div>
      </div>
   
    </div>

    
   

  </div>

  ))}


</div>


</>
  )
}

export default View_lead