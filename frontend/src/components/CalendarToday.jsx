import { useSelector } from "react-redux";
import {
  parseISO,
  format,
  isToday,
  addDays,
  isSameDay,
  compareAsc,
} from "date-fns";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarDays, Plus } from "lucide-react";

export default function CalendarToday() {
  const calendarEvents = useSelector(
    (state) => state.calendar.calenderEvents
  );
  const navigate = useNavigate();

  const [displayedEvents, setDisplayedEvents] = useState(calendarEvents);

  const todayEve = () => {
    const filtered = calendarEvents?.filter((event) =>
      isToday(parseISO(event.start))
    );
    setDisplayedEvents(filtered);
  };

  const tomorrowEve = () => {
    const tomorrow = addDays(new Date(), 1);
    const filtered = calendarEvents?.filter((event) =>
      isSameDay(parseISO(event.start), tomorrow)
    );
    setDisplayedEvents(filtered);
  };

  const showAll = () => {
    setDisplayedEvents(calendarEvents);
  };

  const getFirstMeeting = (events) => {
    const sorted = [...events].sort((a, b) =>
      compareAsc(parseISO(a.start), parseISO(b.start))
    );
    return sorted[0];
  };

  const firstMeeting = getFirstMeeting(displayedEvents);

  return (
    <div className="bg-white rounded-3xl shadow-sm p-6 space-y-6">

      {/* ===== HEADER ===== */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
            <CalendarDays className="text-blue-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Calendar</h2>
        </div>

        <button
          onClick={() => navigate("/calendar")}
          className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium px-4 py-2 rounded-xl"
        >
          <Plus size={18} />
          Add Event
        </button>
      </div>

      {/* ===== TABS ===== */}
      <div className="flex gap-3">
        <button
          onClick={todayEve}
          className="px-5 py-2 rounded-xl bg-orange-500 text-white font-medium"
        >
          Today
        </button>

        <button
          onClick={tomorrowEve}
          className="px-5 py-2 rounded-xl bg-gray-100 text-gray-800 font-medium"
        >
          Tomorrow
        </button>

        <button
          onClick={showAll}
          className="px-5 py-2 rounded-xl bg-gray-100 text-gray-800 font-medium"
        >
          Show All
        </button>
      </div>

      {/* ===== EVENTS / EMPTY STATE ===== */}
      <div className="min-h-[220px] flex items-center justify-center">
        {displayedEvents?.length > 0 ? (
          <div className="w-full space-y-3">
            {displayedEvents.map((event, idx) => {
              const meetStart = format(parseISO(event.start), "hh:mm a");
              return (
                <div
                  key={idx}
                  className="flex items-center gap-4 bg-gray-50 rounded-xl px-4 py-3"
                >
                  <div className="text-sm font-mono text-gray-500">
                    {meetStart}
                  </div>
                  <div className="font-semibold text-gray-800 truncate">
                    {event.title}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
              <CalendarDays className="text-gray-500" size={28} />
            </div>
            <p className="text-gray-700 font-semibold">No events found</p>
            <p className="text-gray-500 text-sm">
              Schedule your first event
            </p>
          </div>
        )}
      </div>

      {/* ===== FOOTER ===== */}
      <div className="border-t pt-4 text-center text-gray-500 text-sm">
        {firstMeeting
          ? `First meeting at ${format(
              parseISO(firstMeeting.start),
              "hh:mm a"
            )}`
          : "No meetings scheduled"}
      </div>
    </div>
  );
}
