import React, { useState, useEffect } from 'react';
import { Bell, Clock } from 'lucide-react';
import { io } from 'socket.io-client';
import { useSelector } from 'react-redux';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { getCalendarEvents } from '../redux/features/CalendarSlice';

dayjs.extend(relativeTime);

// Socket initialization (you can move this to a separate file for better control)
const socket = io('http://localhost:5000', {
  withCredentials: true,
});

const Bell_notification = ({ allocatedTask, calendarEvents }) => {
  const User_Auth = useSelector((state) => state.auth.user);
  const userId = User_Auth.id;

  const [open, setOpen] = useState(false);
  const [tasks, setTasks] = useState(allocatedTask);
  const [calendarEves, setCalendarEves] = useState(calendarEvents);

  const totalNotifications = tasks.length + calendarEves.length;

  useEffect(() => {
    setTasks(allocatedTask);
    setCalendarEves(calendarEvents);
  }, [allocatedTask, calendarEvents]);

  useEffect(() => {
    socket.emit('notification', userId);

    socket.on('receive-notification', (data) => {
      console.log('🔔 Notification received:', data);
      setTasks((prevTasks) => [...prevTasks, data]);
    });

    return () => {
      socket.off('receive-notification');
    };
  }, [userId]);

  return (
    <div className="relative">
      {/* Bell Icon */}
      <button
        className="relative p-2 bg-gray-100 rounded-md hover:bg-gray-200 hover:cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <Bell size={24} className="text-gray-600" />
        {totalNotifications > 0 && (
          <span className="absolute top-0 right-0 inline-flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
            {totalNotifications}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-lg z-50">
          <div className="p-4 border-b font-semibold text-gray-800">Notifications</div>

          {totalNotifications > 0 ? (
            <div className="max-h-80 overflow-y-auto">
              {/* Render Task Notifications */}
              {tasks.map((notif, index) => (
                <div key={`task-${index}`} className="flex gap-3 p-4 hover:bg-gray-50 border-b">
                  <div>
                    <p className="text-sm text-gray-800">
                      <span className="font-semibold text-blue-400">{notif.createdByName}</span> ({notif.createdByRole})
                    </p>
                    <p className="text-sm">{notif.title}</p>
                    <div className="flex items-center text-xs text-gray-500 mt-1">
                      <Clock size={12} className="mr-1" />
                      {dayjs(notif.createdAt).fromNow()}
                    </div>
                  </div>
                </div>
              ))}

              {/* Render Calendar Event Notifications */}
              {calendarEves.map((event, index) => (
                <div key={`calendar-${index}`} className="flex gap-3 p-4 hover:bg-gray-50 border-b">
                  <div>
                    <p className="text-sm font-semibold text-purple-500">📅 Calendar Event</p>
                    <p className="text-sm text-gray-800">{event.title}</p>
                    <div className="flex items-center text-xs text-gray-500 mt-1">
                      <Clock size={12} className="mr-1" />
                      {dayjs(event.date).fromNow()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-xl text-gray-400 font-md w-full py-3">No notification found</div>
          )}

          {totalNotifications > 0 && (
            <div className="text-center py-2 text-sm font-medium text-blue-600 hover:underline cursor-pointer">
              View All Notifications
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Bell_notification;
