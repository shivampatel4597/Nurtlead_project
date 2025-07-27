import React from 'react'
import { useForm} from 'react-hook-form'

import { useDispatch, useSelector } from 'react-redux';

import { createTicket } from '../redux/features/ticketSlice';
import { toast } from 'react-toastify';
import { fetchTicket } from '../redux/features/ticketSlice';



const Add_ticket = ({ showRightSidebar, setShowRightSidebar }) => {
  const dispatch = useDispatch()


 const { register, handleSubmit, control, reset } = useForm()

  const onSubmit = async(payload) => {
    console.log('Form Data:', payload)
    
   
   setShowRightSidebar(false)
     const result =    await dispatch(createTicket(payload))  
   dispatch(fetchTicket())
     console.log(result)
if(createTicket.fulfilled.match(result)){
   
 toast.success(result.payload.message)
 
}else{
  toast.error(result.payload?.message)
}
  
  
  }

  return (
    <>
    <div className='w-full  fixed inset-0'>
 <div className={`fixed top-0 right-0 h-full w-1/2 bg-[#171724] overflow-y-auto text-white p-6 transform ${showRightSidebar ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out z-50`}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Add Ticket</h2>
          <button className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm font-medium" onClick={() => setShowRightSidebar(false)}>Close</button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Title */}
          <div className="flex flex-col rounded-lg py-2 px-1 shadow-sm bg-[#171724]">
            <label htmlFor="title" className="text-md text-gray-400 mb-1">Title <span className='text-red-600'>*</span></label>
            <div className='border-1 border-gray-500 rounded-md px-2 py-1'>
              <input
                {...register('title')}
                id="title"
                type="text"
                className="w-full text-lg text-white focus:outline-none"
                placeholder="Write your task"
              />
            </div>
          </div>


       

          

          {/* ticket type */}
       
            <div className=" flex flex-col rounded-lg py-2 px-1 shadow-sm bg-[#171724]">
              <label htmlFor='type' className="text-md text-gray-400 mb-1">Type<span className='text-red-600'>*</span></label>
              <div className='border-1 border-gray-500 px-2 py-1 rounded-md'>
                <select
                  {...register('type')}
                  id="type"
                  className="w-full text-lg py-1 text-white bg-[#171724] focus:outline-none cursor-pointer"
                >
                  <option value="">Select...</option>
                  <option value="Feature Request">Feature Request</option>
                  <option value="Issue">Issue</option>
                  <option value="Question">Question</option>
                </select>
              </div>
            
          
          </div>

{/* description box */}
<div  className="flex flex-col rounded-lg py-2 px-1 shadow-sm bg-[#171724]">
    <label htmlFor="message" className="text-md text-gray-400 mb-1">Message <span className='text-red-600'>*</span></label>
    
    <textarea id="message" rows={4} placeholder='write your message here...' className='border-1 border-gray-500 rounded-md px-2 py-1 '
    {...register('message')}
    
    >

    </textarea>
</div>

<div className='flex items-center justify-end gap-8'>
    <div className="text-right pt-4 ">
            <button  onClick={()=>reset()}
              type="button"
              className="bg-red-600 px-4 py-2 rounded text-white hover:bg-red-700 transition cursor-pointer"
            >
            Cancel
            </button>
          </div>
          {/* Submit Button */}
          <div className="text-right pt-4 ">
            <button
              type="submit"
              className="bg-blue-600 px-4 py-2 rounded text-white hover:bg-blue-700 transition cursor-pointer"
            >
              Save Task
            </button>
          </div>
</div>

        </form>
      </div>
    </div>
     
    </>
  )
}

export default Add_ticket
