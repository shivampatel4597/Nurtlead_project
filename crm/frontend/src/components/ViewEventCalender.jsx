import React from 'react'
import { Pencil, Trash, X } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { deleteCalenderEvents } from '../redux/features/CalendarSlice';
import { toast } from 'react-toastify';

const ViewEventCalender = ({ viewEvent, setViewEvent, selectEvent }) => {
  const dispatch = useDispatch();

  const handleDeleteEvent = async () => {
    const result = await dispatch(deleteCalenderEvents(selectEvent._id));
    if (deleteCalenderEvents.fulfilled.match(result)) {
      toast.success(result.payload?.message);
      setViewEvent(!viewEvent);
    } else {
      toast.error(result.payload?.message);
    }
  };

  return (
    <div className="w-96 bg-gradient-to-b from-white to-gray-100 shadow-lg rounded-2xl p-6 border border-gray-200">
      {/* Header buttons */}
      <div className='flex justify-end gap-2 mb-4'>
        <button className='p-2 rounded-full hover:bg-gray-200 transition-colors'>
          <Pencil size={20} className='text-gray-600' />
        </button>
        <button onClick={handleDeleteEvent} className='p-2 rounded-full hover:bg-red-100 transition-colors'>
          <Trash size={20} className='text-red-600' />
        </button>
        <button onClick={() => setViewEvent(!viewEvent)} className='p-2 rounded-full hover:bg-gray-200 transition-colors'>
          <X size={20} className='text-gray-600' />
        </button>
      </div>

      {/* Event Title */}
      <div className='mb-4'>
        <h2 className='text-xl font-bold text-gray-800 mb-1'>Title</h2>
        <p className='text-gray-700 px-3 py-2 bg-gray-50 rounded-lg shadow-inner'>{selectEvent.title}</p>
      </div>

      {/* Event Date */}
      <div className='mb-4'>
        <h2 className='text-xl font-bold text-gray-800 mb-1'>Date</h2>
        <p className='text-gray-700 px-3 py-2 bg-blue-50 rounded-lg shadow-inner'>
          {new Date(selectEvent.start).toLocaleDateString('en-GB')}
        </p>
      </div>

      {/* Event Timing */}
      <div className='mb-4'>
        <h2 className='text-xl font-bold text-gray-800 mb-1'>Timing</h2>
        <p className='text-gray-700 px-3 py-2 bg-green-50 rounded-lg shadow-inner'>
          {new Date(selectEvent.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} -{' '}
          {new Date(selectEvent.end).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>

      {/* Optional: Add description if available */}
      {selectEvent.description && (
        <div>
          <h2 className='text-xl font-bold text-gray-800 mb-1'>Description</h2>
          <p className='text-gray-700 px-3 py-2 bg-yellow-50 rounded-lg shadow-inner'>{selectEvent.description}</p>
        </div>
      )}
    </div>
  )
}

export default ViewEventCalender;
