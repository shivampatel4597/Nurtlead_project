import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import DatePicker from 'react-datepicker'
import "react-datepicker/dist/react-datepicker.css";  
import { X } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { createCalenderEvents } from '../redux/features/CalendarSlice';
import { toast } from 'react-toastify';
const EventCalendarForm = ({ showForm ,setShowForm, timeSlot}) => {
  const dispatch = useDispatch()
  const {
    register,
 control, handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues:{
      start:timeSlot.start || null,
      end:timeSlot.end || null,
      title:""
    }
  });
  const onSubmit = async(data)=>{
    const result = await dispatch(createCalenderEvents(data))
  if(createCalenderEvents.fulfilled.match(result)){
    console.log(result.payload.message)
    toast.success(result.payload?.message)
  }else{
    toast.error(result.payload?.message)
  }
  setShowForm(!showForm)
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className=" bg-white shadow-md rounded-lg p-6 max-w-md mx-auto"
    >
      <div className='flex items-center justify-between '>
  <h2 className="text-xl font-bold mb-4 text-gray-800">Create New Event</h2>
      <button onClick={()=>setShowForm(!showForm)} className='mb-3 hover:bg-gray-200 rounded-full p-1'><X/></button>
      </div>
    

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
        placeholder='write your event'
          type="text"
          {...register('title', { required: 'Title is required' })}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        />
        {errors.title && (
          <p className="text-sm text-red-600 mt-1">{errors.title.message}</p>
        )}
      </div>

      <div className="mb-4">
        <div>

        </div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
       <Controller
      
       name="start"
       control={control}
       rules={{required:"Start time is required"}}
       render ={({field})=>(
        
  <DatePicker
   placeholderText='select Data and Time'
   showTimeSelect timeFormat='hh:mm aa'
   timeIntervals={30} 
   dateFormat=" d-MM-yyyy h:mm aa"
                 className=" border px-3 py-2 rounded border-gray-300"
                 selected={field.value}
                 onChange={field.onChange}
   />
       
 
       )}
       />
        {errors.start && (
          <p className="text-sm text-red-600 mt-1">{errors.start.message}</p>
        )}
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">End Time</label>
      <Controller
      
       name="end"
       control={control}
       rules={{required:"End time is required"}}
       render ={({field})=>(
        
  <DatePicker
   placeholderText='select Data and Time'
   showTimeSelect timeFormat='hh:mm aa'
   timeIntervals={30} 
   dateFormat=" d-MM-yyyy h:mm aa"
                 className=" border px-3 py-2 rounded border-gray-300"
                 selected={field.value}
                 onChange={field.onChange}
   />
       
 
       )}
       />
        {errors.end && (
          <p className="text-sm text-red-600 mt-1">{errors.end.message}</p>
        )}
      </div>

      <button
        type="submit"
        className=" bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-16 rounded-md transition duration-200"
      >
        Add Event
      </button>
    </form>
  );
};

export default EventCalendarForm;
