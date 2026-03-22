import React, { useEffect, useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css';
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop';

import EventCalendarForm from '../components/EventCalendarForm';
import ViewEventCalender from '../components/ViewEventCalender';
import Edit_Calendar_Eve from '../components/Edit_Calender_Eve';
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
  const [showEditForm, setShowEditForm] = useState(false)
  const [editEve, setEditEve] = useState({})
  const [viewEvent, setViewEvent] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectEvent, setSelectEvent] = useState(null);

  // Fetch calendar events on mount
  useEffect(() => {
    dispatch(getCalendarEvents());
  }, [dispatch]);

  // Sync Redux events into local state
  useEffect(() => {
    const formatted = Events.map((event) => ({
      ...event,
      start: new Date(event.start),
      end: new Date(event.end),
      title: event.title || "No Title",
    }));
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

  const handleEditEvent = (event) => {
    console.log("Editing event:", event);
    setEditEve(event);
    setViewEvent(false); // Close view modal
    setShowEditForm(true); // Open edit modal
  };

  // Close all modals
  const closeAllModals = () => {
    setShowForm(false);
    setViewEvent(false);
    setShowEditForm(false);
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

          {/* Event Creation Form */}
          {showForm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center  bg-opacity-50">
              <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
                <EventCalendarForm
                  showForm={showForm}
                  setShowForm={setShowForm}
                  timeSlot={selectedSlot}
                />
              </div>
            </div>
          )}

          {/* View Event Modal */}
          {viewEvent && (
            <div className="fixed inset-0 z-50 flex items-center justify-center  bg-opacity-50">
              <ViewEventCalender
                setViewEvent={setViewEvent}
                handleEditEvent={handleEditEvent}
                selectEvent={selectEvent}
              />
            </div>
          )}

          {/* Edit Event Modal - SEPARATE from view modal */}
          {showEditForm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center  bg-opacity-50">
              <Edit_Calendar_Eve 
                showEditForm={showEditForm} 
                setShowEditForm={setShowEditForm} 
                editEve={editEve} 
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Admin_Calender;