import React from 'react'
import { Pencil, Trash, X } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { deleteCalenderEvents } from '../redux/features/CalendarSlice';
import { toast } from 'react-toastify';
const ViewEventCalender = ({viewEvent, setViewEvent, selectEvent}) => {
    const dispatch = useDispatch();
  console.log(selectEvent)


  const handleDeleteEvent = async()=>{
const result =await dispatch(deleteCalenderEvents(selectEvent._id))
if(deleteCalenderEvents.fulfilled.match(result)){
 toast.success(result.payload?.message)
 setViewEvent(!viewEvent)
}else{
  toast.error(result.payload?.message)
}
  }
  return (
    <>
    <div className=" w-96 px-10 bg-[#F0F4F9] shadow-md rounded-lg p-6   border-1 border-gray-300">
      <div className='flex items-center justify-end '>
         <button className='cursor-pointer hover:bg-gray-200 rounded-full p-3'><Pencil size={20} className=' text-gray-600'/></button>
     <button onClick={handleDeleteEvent} className='cursor-pointer hover:bg-gray-200 rounded-full p-3'><Trash size={20} className=' text-gray-600'/></button>
       <button  onClick={()=>setViewEvent(!viewEvent)} className='cursor-pointer hover:bg-gray-200 rounded-full p-3'><X size={20} className=' text-gray-600'/></button>
      </div>
<h1 className='font-bold text-md text-black'>Title</h1>
<p className='text-lg font-md  text-gray-600 px-2 py-1  rounded-md '>{selectEvent.title}</p>

<h1 className='font-bold text-md text-black'>Date</h1>
<p className='text-lg font-md  text-gray-600 px-2 py-1  rounded-md '>  {new Date(selectEvent.start).toLocaleDateString('en-GB')}</p>

<h1 className='font-bold text-md text-black'>Timing</h1>
<p className='text-lg font-md  text-gray-600 px-2 py-1  rounded-md '>{selectEvent.start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}- {selectEvent.end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>

    </div>
    
    </>
  )
}

export default ViewEventCalender