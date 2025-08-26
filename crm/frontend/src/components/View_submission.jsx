import React from 'react'
import { useSelector } from 'react-redux'
const View_submission = ({showRightSidebar, setShowRightSidebar, selectedUser}) => {

   const submissions = useSelector((state) => state.submission.submissions);


      const data = submissions.filter((submission,index)=> submission._id == selectedUser)
   
  return (
<>
  <div className={`fixed top-0 right-0 h-full w-1/2 bg-gray-600 overflow-y-auto text-white p-6 transform ${showRightSidebar ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out z-50`}>
  <div className="flex items-center justify-between mb-6">
    <h2 className="text-2xl font-bold">User Details</h2>
    <button className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm font-medium cursor-pointer" onClick={() => setShowRightSidebar(false)}>Close</button>
  </div>

  {/* User Fields */}

  {data && data.map((user, index) =>(
       <div key={index} className="space-y-4">


  

    {/* Row 1 */}

 

    <div className="flex space-x-4">
     
      <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-800">
        <div className="text-sm text-gray-400 mb-1">Name</div>
        <div className="text-lg font-semibold">{user.name}</div>
      </div>
    <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-800">
        <div className="text-sm text-gray-400 mb-1">Email</div>
        <div className="text-lg font-semibold">{user.email}</div>
      </div>
     
     
    </div>

    {/* Row 2 */}
    <div className="flex space-x-4">
       <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-800">
        <div className="text-sm text-gray-400 mb-1">Phone</div>
        <div className="text-lg font-semibold">{user.phone}</div>
      </div>
    </div>

{/* Row*/}
    <div className="flex space-x-4">
       <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-800">
        <div className="text-sm text-gray-400 mb-1">Submission Requirements </div>
       
        <div className="max-h-32 overflow-y-auto border-1 rounded-md mt-2">
       {user.requirement?.map((item, index) =>{
          return (
                     <div key={index} className="h-8 text-lg font-semibold  ">
                      <h1 className='bg-gray-600 p-2 '>{item}</h1>
                      </div>
          )
        })

        }
    </div>
       
    
      </div>
    </div>

    {/* Row 3 */}
    <div className="flex space-x-4">
    
      <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-800">
        <div className="text-sm text-gray-400 mb-1">Status</div>
        <div className="text-lg font-semibold">{user.status}</div>
      </div>

       <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-800">
        <div className="text-sm text-gray-400 mb-1">Priority</div>
        <div className="text-lg font-semibold">{user.priority}</div>
      </div>

       <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-800">
        <div className="text-sm text-gray-400 mb-1">Stage</div>
        <div className="text-lg font-semibold">{user.stage}</div>
      </div>
    </div>

    {/* Row 4 */}
    <div className="flex space-x-4">
      <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-800">
        <div className="text-sm text-gray-400 mb-1">Note</div>
        <div className="text-lg font-semibold">{user.note}</div>
      </div>
   
    </div>

    
   

  </div>

  ))}


</div>


</>
  )
}

export default View_submission