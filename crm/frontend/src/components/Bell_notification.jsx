import React, { useState } from 'react';
import { Bell, Clock } from 'lucide-react';
import { useSelector } from 'react-redux';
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

const Bell_notification = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      {/* Bell Icon */}
      <button
        className="relative p-2 bg-gray-100 rounded-md hover:bg-gray-200"
        onClick={() => setOpen(!open)}
      >
        <Bell size={24} className="text-gray-600" />
        <span className="absolute top-0 right-0 inline-flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
          {notifications.length}
        </span>
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-lg z-50">
          <div className="p-4 border-b font-semibold text-gray-800">Notifications</div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.map((notif) => (
              <div key={notif.id} className="flex gap-3 p-4 hover:bg-gray-50 border-b">
                <img
                  src={notif.avatar}
                  alt={notif.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm text-gray-800">
                    <span className="font-semibold">{notif.name}</span> {notif.message}
                  </p>
                  <div className="flex items-center text-xs text-gray-500 mt-1">
                    <Clock size={12} className="mr-1" />
                    {notif.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center py-2 text-sm font-medium text-blue-600 hover:underline cursor-pointer">
            View All Notifications
          </div>
        </div>
      )}
    </div>
  );
};

export default Bell_notification;
