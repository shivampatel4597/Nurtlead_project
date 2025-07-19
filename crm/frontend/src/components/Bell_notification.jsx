import React, { useState } from 'react';
import { Bell, Clock } from 'lucide-react';


// import


const notifications = 

[
  {
    id: 1,
    name: 'John Doe',
    message: 'left 6 comments on Isla Nublar SOC2 compliance report',
    time: '4 min ago',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    id: 2,
    name: 'Thomas William',
    message:
      "“Oh, I finished de-bugging the phones, but the system's compiling for eighteen minutes...”",
    time: '8 min ago',
    avatar: 'https://randomuser.me/api/portraits/men/34.jpg',
  },
];

const Bell_notification = ({allocatedTask}) => {
  
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      {/* Bell Icon */}
      <button
        className="relative p-2 bg-gray-100 rounded-md hover:bg-gray-200 hover:cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <Bell size={24} className="text-gray-600" />
    {allocatedTask.length > 0 &&(<span className="absolute top-0 right-0 inline-flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
          {allocatedTask.length }
        </span>)}    
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-lg z-50">
          <div className="p-4 border-b font-semibold text-gray-800">Notifications</div>

          {allocatedTask.length  ?    
          <div className="max-h-80 overflow-y-auto">
       
            {allocatedTask.map((notif) => (
              <div key={notif.id} className="flex gap-3 p-4 hover:bg-gray-50 border-b">
              
                <div>
                  <p className="text-sm text-gray-800">
                    <span className="font-semibold ">{notif.createdByName}</span> ({notif.createdByRole})
                        <span className='text-sm mx-4'>{notif.title}</span>
                  </p>
              
                  {/* <div className="flex items-center text-xs text-gray-500 mt-1">
                    <Clock size={12} className="mr-1" />
                    {notif.time}
                  </div> */}
                </div>
              </div>
            ))}


          </div> : 
          <div className='text-center text-xl text-gray-400 font-md w-full py-3'>No task found</div> }
       

       {allocatedTask.length>0 &&  (<div className="text-center py-2 text-sm font-medium text-blue-600 hover:underline cursor-pointer">
            View All Notifications
          </div>)}   
         
        </div>
      )}
    </div>
  );
};

export default Bell_notification;
