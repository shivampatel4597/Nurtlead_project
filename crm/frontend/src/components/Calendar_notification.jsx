import React, { useState, useEffect } from 'react';
import { CalendarDays, Clock, X } from 'lucide-react';

import { useSelector, useDispatch } from 'react-redux';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { getCalendarEvents } from '../redux/features/CalendarSlice';
import { updateTask } from '../redux/features/taskSlice';
import { updateCalendarEvents } from '../redux/features/CalendarSlice';
dayjs.extend(relativeTime);



const Calendar_notification = ({calendarEvents }) => {
//   const User_Auth = useSelector((state) => state.auth.user);
//   const userId = User_Auth.id;
 


  const [open, setOpen] = useState(false);

const dispatch = useDispatch()
const [calendarEves, setCalendarEves] = useState([]);



  useEffect(() => {
    const filterCalendarEvents = calendarEvents.filter((task)=> task.isRead === false)
   
    setCalendarEves(filterCalendarEvents);
  }, [calendarEvents]);



  const clearCalendarEve = (id)=>{
    dispatch(updateCalendarEvents({id, update:{isRead:true}}))

  }
  return (
    <div className="relative">
      {/* Bell Icon */}
      <button
        className="relative hover:bg-[#161627] p-2 rounded-md cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <CalendarDays className = "size={20} className=' text-gray-400"    />
        
        {calendarEves.length > 0 && (
          <span className="absolute top-0 right-0 inline-flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
            {calendarEves.length}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-lg z-50">
          <div className="p-4 border-b font-semibold text-gray-800 ">Notifications</div>

          {calendarEves.length > 0 ? (
            <div className="max-h-80 overflow-y-auto">
              {/* Render Task Notifications */}
             
              {/* Render Calendar Event Notifications */}
              {calendarEves.map((event, index) => (
                <div key={`calendar-${index}`} className="flex items-start justify-between gap-3 p-4 hover:bg-gray-100 ">
                  <div>
                    <p className="text-sm font-semibold text-purple-500">📅 Calendar Event</p>
                    <p className="text-sm text-gray-800">{event.title}</p>
                    <div className="flex items-center text-xs text-gray-500 mt-1">
                      <Clock size={12} className="mr-1" />
                       <span>
    {dayjs(event.start).format('MMM D, YYYY h:mm A')} → {dayjs(event.end).format('h:mm A')}
  </span>
                    </div>
                  </div>
                      <X onClick={()=>clearCalendarEve(event._id)} size={20} className=" bg-red-500 text-white rounded-full cursor-pointer" /> 
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-xl text-gray-400 font-md w-full py-3">No Calendar Event found</div>
          )}

        </div>
      )}
    </div>
  );
};

export default Calendar_notification;
