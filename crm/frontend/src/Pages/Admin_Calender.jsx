import React, { useEffect, useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css';
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop';

import EventCalendarForm from '../components/EventCalendarForm';
import ViewEventCalender from '../components/ViewEventCalender';
import { getCalendarEvents } from '../redux/features/CalendarSlice';
import { useSelector, useDispatch } from 'react-redux';

const localizer = momentLocalizer(moment);
const DnDCalendar = withDragAndDrop(Calendar);

const Admin_Calender = () => {
  const dispatch = useDispatch();
  const Events = useSelector((state) => state.calendar.calenderEvents);
  const loading = useSelector((state) => state.calendar.loading);

  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [viewEvent, setViewEvent] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectEvent, setSelectEvent] = useState(null);

  // Fetch calendar events on mount
  useEffect(() => {
    dispatch(getCalendarEvents());
    console.log("here")
  }, [dispatch]);

  // Sync Redux events into local state
 useEffect(() => {

    const formatted = Events.map((event) => ({
      ...event,
      start: new Date(event.start),
      end: new Date(event.end),
      title: event.title || "No Title",
    }));
       console.log(formatted)
    setEvents(formatted);

}, [Events]);


  const moveEvent = ({ event, start, end }) => {
    const updatedEvents = events.map((slot) =>
      slot._id === event._id ? { ...slot, start, end } : slot
    );
    setEvents(updatedEvents);
    // Optional: Send updated event to backend
  };

  const resizeEvent = ({ event, start, end }) => {
    const updatedEvents = events.map((slot) =>
      slot._id === event._id ? { ...slot, start, end } : slot
    );
 
    setEvents(updatedEvents);
    // Optional: Send updated event to backend
  };

  const handleSelectSlot = (slotInfo) => {
    let start = new Date(slotInfo.start);
    let end = new Date(slotInfo.end);

    if (start.getTime() === end.getTime()) {
      end = new Date(start.getTime() + 30 * 60 * 1000); // 30-minute slot
    }

    setSelectedSlot({ start, end });
    setShowForm(true);
  };

  const handleSelectedEvent = (event) => {
    setSelectEvent(event);
    setViewEvent(true);
  };

  return (
    <div className="relative p-4 h-[100vh] bg-white">
      {loading ? (
        <div className="flex items-center justify-center h-full">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-solid"></div>
        </div>
      ) : (
        <>
          <DnDCalendar
            defaultView="month"
            localizer={localizer}
            events={events}
            views={['month', 'week', 'day']}
            selectable
            resizable
            onSelectSlot={handleSelectSlot}
            onSelectEvent={handleSelectedEvent}
            onEventDrop={moveEvent}
            onEventResize={resizeEvent}
            style={{ height: 'calc(100vh - 4rem)' }}
          />

          {showForm && (
            <div className="absolute z-50 inset-0 top-40">
              <EventCalendarForm
                showForm={showForm}
                setShowForm={setShowForm}
                timeSlot={selectedSlot}
              />
            </div>
          )}

          {viewEvent && (
            <div className="absolute z-50 inset-0 flex items-center justify-center">
              <ViewEventCalender
                viewEvent={viewEvent}
                setViewEvent={setViewEvent}
                selectEvent={selectEvent}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Admin_Calender;
