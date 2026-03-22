import React from 'react';
import { Pencil, Trash, X, Calendar, Clock, Info, LoaderCircle } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { deleteCalenderEvents } from '../redux/features/CalendarSlice';
import { toast } from 'react-toastify';

const ViewEventCalender = ({ setViewEvent,  selectEvent, handleEditEvent }) => {
  const dispatch = useDispatch();
const [loading, setLoading] = React.useState(false)
  const handleDeleteEvent = async () => {
    setLoading(true)
    const result = await dispatch(deleteCalenderEvents(selectEvent.id));
    if (deleteCalenderEvents.fulfilled.match(result)) {
      setLoading(false)
      toast.success(result.payload?.message);
      setViewEvent(false);  
    } else {
      toast.error(result.payload?.message);
    }
  };


  const handleEdit = ()=>{
  
    handleEditEvent(selectEvent)
  }

  return (
    <div className="w-96 bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 relative overflow-hidden">
      {/* Decorative background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-pink-50 opacity-70 pointer-events-none rounded-2xl"></div>

      {/* Content container */}
      <div className="relative z-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Event Details</h2>
          <div className="flex gap-2">
            <button
              title="Edit Event"
              className="p-2 rounded-full bg-indigo-50 hover:bg-indigo-100 transition"
              onClick={

                ()=>handleEdit()
              }
            >
              <Pencil size={18} className="text-indigo-600" />
            </button>
            <button
              title="Delete Event"
              onClick={handleDeleteEvent}
              className="p-2 rounded-full bg-red-50 hover:bg-red-100 transition"
            >
              <Trash size={18} className="text-red-600" />
            </button>
            <button
              title="Close"
              onClick={() => setViewEvent(false)}
              className="p-2 rounded-full bg-gray-50 hover:bg-gray-100 transition"
            >
              <X size={18} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Title Section */}
        <div className="mb-5">
          <h3 className="text-sm font-medium text-gray-500 mb-1">Title</h3>
          <p className="text-lg font-semibold text-gray-800 bg-gray-50 rounded-xl px-4 py-2 shadow-inner">
            {selectEvent.title}
          </p>
        </div>

        {/* Date Section */}
        <div className="mb-5">
          <h3 className="text-sm font-medium text-gray-500 mb-1 flex items-center gap-2">
            <Calendar size={16} className="text-indigo-500" /> Date
          </h3>
          <p className="text-gray-700 bg-blue-50 rounded-xl px-4 py-2 font-medium shadow-inner">
            {new Date(selectEvent.start).toLocaleDateString('en-GB', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
            })}
          </p>
        </div>

        {/* Timing Section */}
        <div className="mb-5">
          <h3 className="text-sm font-medium text-gray-500 mb-1 flex items-center gap-2">
            <Clock size={16} className="text-green-500" /> Timing
          </h3>
          <p className="text-gray-700 bg-green-50 rounded-xl px-4 py-2 font-medium shadow-inner">
            {new Date(selectEvent.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} –{' '}
            {new Date(selectEvent.end).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>

        {/* Optional Description */}
        {selectEvent.description && (
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-1 flex items-center gap-2">
              <Info size={16} className="text-yellow-500" /> Description
            </h3>
            <p className="text-gray-800 bg-yellow-50 rounded-xl px-4 py-3 text-sm leading-relaxed shadow-inner">
              {selectEvent.description}
            </p>
          </div>
        )}
      </div>

{
  loading ?   <div className="flex items-center justify-center w-full py-2 border-1 border-blackcre rounded-md ">
      <LoaderCircle className="animate-spin text-red-500 w-5 h-5" />
      <span className="ml-2 font-medium text-red-500">Deleting event...</span>
    </div> : null
}
      
    </div>
  );
};

export default ViewEventCalender;
