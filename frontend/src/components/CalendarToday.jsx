import { useSelector } from "react-redux";
import { parseISO, format, isToday, addDays, isSameDay, compareAsc } from "date-fns";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function CalendarToday() {
  // Always read original events directly from Redux
  const calendarEvents = useSelector(state => state.calendar.calenderEvents);
const navigate = useNavigate()
  // Local state just for displaying filtered results
  const [displayedEvents, setDisplayedEvents] = useState(calendarEvents);

  const todayEve = () => {
    const filtered = calendarEvents?.filter(event =>
      isToday(parseISO(event.start))
    );
    setDisplayedEvents(filtered);
  };

  const tomorrowEve = () => {
    const tomorrow = addDays(new Date(), 1);
    const filtered = calendarEvents?.filter(event =>
      isSameDay(parseISO(event.start), tomorrow)
    );
    setDisplayedEvents(filtered);
  };

  const showAll = () => {
    setDisplayedEvents(calendarEvents);
  };

  const getFirstMeeting =(events)=>{
const sorted = [...events].sort((a,b)=> compareAsc(parseISO(a.start), parseISO(b.start)))
  return sorted[0]
  }

    const firstMeeting  = getFirstMeeting(displayedEvents)
  return (
    <div className="max-w-sm lg:max-w-lg p-3 mx-auto bg-white shadow-md shadow-gray-400 rounded-2xl space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-xl">📅</span>
          <h1 className="text-xl font-bold">Calendar</h1>
        </div>
        <button onClick={()=>navigate("/calendar")} className="cursor-pointer border-1  hover:bg-yellow-300 text-black px-4 py-1 rounded-sm font-semibold shadow-md shadow-gray-400">
          + Add Event
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2">
        <button 
          onClick={todayEve} 
          className="bg-yellow-400 text-black font-medium px-4 py-1 rounded-sm cursor-pointer"
        >
          Today
        </button>
        <button 
          onClick={tomorrowEve} 
          className="bg-blue-700 text-white font-medium px-4 py-1 rounded-sm cursor-pointer"
        >
          Tomorrow
        </button>
        <button 
          onClick={showAll} 
          className="bg-red-500 text-white font-medium px-4 py-1 rounded-sm cursor-pointer"
        >
          Show All
        </button>
      </div>

      {/* Event list */}
      <div className=" space-y-3  overflow-y-auto h-33">
        {displayedEvents?.length > 0 ? (
          displayedEvents.map((event, idx) => {
            const meetStart = format(parseISO(event.start), "hh:mm a");
            const meetEnd = format(parseISO(event.end), "hh:mm a");
            return (
              <div 
                key={idx} 
                className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3 shadow-sm"
              >
                <div className="text-gray-600 font-mono">{meetStart}</div>
                <div className="flex-1 ml-4">
                  <div className="font-semibold truncate">{event.title}</div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-center text-gray-500">No events found</p>
        )}
      </div>

      {/* Footer note */}
      <p className="text-center text-gray-500 text-sm border-t pt-2">
      {firstMeeting 
    ? `First meeting at ${format(parseISO(firstMeeting.start), "hh:mm a")}` 
    : "No meetings scheduled"}
      </p>
    </div>
  );
}
