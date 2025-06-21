import React from 'react'
import { useSelector } from 'react-redux'

const View_user = ({showRightSidebar, setShowRightSidebar, selectedUser}) => {
  
  const users = useSelector(state => state.user.users)
  const data = users.filter((user,index)=> user._id == selectedUser)


  return (
  <>
   <div className={`fixed top-0 right-0 h-full w-1/2 bg-gray-600 overflow-y-auto text-white p-6 transform ${showRightSidebar ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out z-50`}>
  <div className="flex items-center justify-between mb-6">
    <h2 className="text-2xl font-bold">User Details</h2>
    <button className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm font-medium" onClick={() => setShowRightSidebar(false)}>Close</button>
  </div>

  {/* User Fields */}


  {data && data.map((user, index) =>(
       <div key={index} className="space-y-4">


  

    {/* Row 1 */}

    <div className="flex space-x-4">
      <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-800">
        <div className="text-sm text-gray-400 mb-1">Username</div>
        <div className="text-lg font-semibold">{user.userId.userName}</div>
      </div>
      <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-800">
        <div className="text-sm text-gray-400 mb-1">Role</div>
        <div className="text-lg font-semibold">{user.userId.role}</div>
      </div>
    </div>

    {/* Row 2 */}
    <div className="flex space-x-4">
     
      <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-800">
        <div className="text-sm text-gray-400 mb-1">Name</div>
        <div className="text-lg font-semibold">{user.name}</div>
      </div>

       <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-800">
        <div className="text-sm text-gray-400 mb-1">Gender</div>
        <div className="text-lg font-semibold">{user.gender}</div>
      </div>
    </div>

    {/* Row 3 */}
    <div className="flex space-x-4">
      <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-800">
        <div className="text-sm text-gray-400 mb-1">Email</div>
        <div className="text-lg font-semibold">{user.email}</div>
      </div>
     
    </div>

    {/* Row 4 */}
    <div className="flex space-x-4">
      <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-800">
        <div className="text-sm text-gray-400 mb-1">Phone</div>
        <div className="text-lg font-semibold">{user.phone}</div>
      </div>
      <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-800">
        <div className="text-sm text-gray-400 mb-1">Status</div>
        <div className="text-lg font-semibold">{user.status}</div>
      </div>
    </div>

    {/* Row 5 */}
    <div className="flex space-x-4">
      <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-800">
        <div className="text-sm text-gray-400 mb-1">Department</div>
        <div className="text-lg font-semibold">{user.department}</div>
      </div>
      <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-800">
        <div className="text-sm text-gray-400 mb-1">Position</div>
        <div className="text-lg font-semibold">{user.position}</div>
      </div>
    </div>

    {/* Row 6 */}
    <div className="flex">
      <div className="flex-1 border border-gray-700 rounded-lg p-4 shadow-sm bg-gray-800">
        <div className="text-sm text-gray-400 mb-1">Address</div>
        <div className="text-lg font-semibold">{user.address}</div>
      </div>
    </div>

  </div>

  ))}

</div>
  
  
  </>
  )
}

export default View_user
