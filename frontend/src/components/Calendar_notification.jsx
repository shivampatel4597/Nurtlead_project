import React, { useState, useEffect } from 'react';
import { CalendarDays, Clock, X } from 'lucide-react';
import { useDispatch } from 'react-redux';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { updateCalendarEvents } from '../redux/features/CalendarSlice';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from '@/components/ui/dropdown-menu';
import { ScrollArea } from '@/components/ui/scroll-area';

dayjs.extend(relativeTime);

const CalendarNotification = ({ calendarEvents }) => {

  // console.log(calendarEvents)
  const [calendarEves, setCalendarEves] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    const filterCalendarEvents = calendarEvents.filter((task) => task.isRead === false);
    setCalendarEves(filterCalendarEvents);
  }, [calendarEvents]);

  const clearCalendarEve = (id) => {
    dispatch(updateCalendarEvents({ id, update: { isRead: true } }));
    setCalendarEves((prev) => prev.filter((event) => event._id !== id));
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="relative bg-[#161627] hover:bg-[#161627]/70  text-white p-2 rounded-md cursor-pointer">
          <CalendarDays size={20} />
          {calendarEves.length > 0 && (
            <span className="absolute top-0 right-0 inline-flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
              {calendarEves.length}
            </span>
          )}
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="max-w-sm p-0">
        <div className="p-4 border-b font-semibold text-gray-800">Calendar Events</div>

        {calendarEves.length > 0 ? (
          <ScrollArea className="max-h-80">
            {calendarEves.map((event, index) => (
              <div
                key={`calendar-${index}`}
                className="flex items-start justify-between gap-3 p-4 hover:bg-gray-50 border-b"
              >
                <div>
                  <p className="text-sm font-semibold text-purple-500">📅 Calendar Event</p>
                  <p className="text-sm text-gray-800">{event.title}</p>
                  <div className="flex items-center text-xs text-gray-500 mt-1">
                    <Clock size={12} className="mr-1" />
                    <span>
                      {dayjs(event.start).format('MMM D, YYYY h:mm A')} →{' '}
                      {dayjs(event.end).format('h:mm A')}
                    </span>
                  </div>
                </div>
                <X
                  onClick={() => clearCalendarEve(event._id)}
                  size={20}
                  className="bg-red-500 text-white rounded-full cursor-pointer p-0.5"
                />
              </div>
            ))}
          </ScrollArea>
        ) : (
          <div className="text-center text-sm text-gray-400 font-md w-full p-4">
            No Calendar Event found
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default CalendarNotification;
