import React from 'react'
import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form'
import Select from 'react-select'
import { createTask } from '../redux/features/taskSlice';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from '../redux/features/userSlice';
import { toast } from 'react-toastify';




const Add_task = ({ showRightSidebar, setShowRightSidebar }) => {
  const dispatch = useDispatch()
  const users = useSelector((state)=>state.user.users)


  useEffect(() => {
       if(users.length == 0){
     dispatch(fetchUsers())  
       }
   }, [dispatch])

  console.log(users)

const options = users.map((user)=>({
     value:user._id,  label: user.name
}))

  const { register, handleSubmit, control, reset } = useForm()

  const onSubmit = async(data) => {
    console.log('Form Data:', data)
    const payload = {...data,assignedTo: data.assignedTo.map((item)=> item.value)}
   setShowRightSidebar(false)
     const result =  await dispatch(createTask(payload))
if(createTask.fulfilled.match(result)){
 toast.success(result.payload.message)
}else{
  toast.error(result.payload?.message)
}
  
  
  }

  return (
    <>
      <div className={`fixed top-0 right-0 h-full w-1/2 bg-[#171724] overflow-y-auto text-white p-6 transform ${showRightSidebar ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out z-50`}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">User Details</h2>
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

          {/* Category */}
          <div className="flex flex-col rounded-lg py-2 px-1 shadow-sm bg-[#171724]">
            <label htmlFor="category" className="text-md text-gray-400 mb-1">Category <span className='text-red-600'>*</span></label>
            <div className='border-1 border-gray-500 px-2 py-1 rounded-md'>
              <select
                {...register('category')}
                id="category"
                className="w-full text-lg py-1 text-white bg-[#171724] focus:outline-none"
              >
                <option value="">Select...</option>
                <option value="Email">Email</option>
                <option value="Calls">Calls</option>
                <option value="Meeting">Meeting</option>
              </select>
            </div>
          </div>

          {/* Responsible Persons */}
          <div className="flex flex-col rounded-lg py-2 px-1 shadow-sm bg-[#171724]">
            <label htmlFor="persons" className="text-md text-gray-400 mb-1">Responsible Persons <span className='text-red-600'>*</span></label>
            <Controller
              name="assignedTo"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  isMulti
                  options={options}
                  styles={{
                    control: (base) => ({ ...base, backgroundColor: "#171724", color: 'white', boxShadow: "none" }),
                    multiValue: (base) => ({ ...base, backgroundColor: 'red' }),
                    multiValueLabel: (base) => ({ ...base, color: 'white', fontWeight: "bold" }),
                    option: (base) => ({
                      ...base,
                      backgroundColor: '#1f2937',
                      color: 'white',
                      fontWeight: 'bold'
                    }),
                  }}
                />
              )}
            />
          </div>

          {/* Dates */}
          <div className='flex items-center gap-2'>
            <div className="w-1/2 flex flex-col rounded-lg py-1 px-1 shadow-sm bg-[#171724]">
              <label htmlFor='startDate' className="text-md text-gray-400 mb-1">Start Date <span className='text-red-600'>*</span></label>
              <div className='border-1 border-gray-500 rounded-md px-2 py-1'>
                <input
                  {...register('startDate')}
                  type='date'
                  id='startDate'
                  className="w-full text-lg text-gray-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="w-1/2 flex flex-col rounded-lg py-1 px-1 shadow-sm bg-[#171724]">
              <label htmlFor='dueDate' className="text-md text-gray-400 mb-1">Due Date <span className='text-red-600'>*</span></label>
              <div className='border-1 border-gray-500 rounded-md px-2 py-1'>
                <input
                  {...register('dueDate')}
                  type='date'
                  id='dueDate'
                  className="w-full text-lg text-gray-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Priority and Status */}
          <div className='flex items-center gap-2'>
            <div className="w-1/2 flex flex-col rounded-lg py-2 px-1 shadow-sm bg-[#171724]">
              <label htmlFor='priority' className="text-md text-gray-400 mb-1">Priority <span className='text-red-600'>*</span></label>
              <div className='border-1 border-gray-500 px-2 py-1 rounded-md'>
                <select
                  {...register('priority')}
                  id="priority"
                  className="w-full text-lg py-1 text-white bg-[#171724] focus:outline-none"
                >
                  <option value="">Select...</option>
                  <option value="High">High</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                </select>
              </div>
            </div>

            <div className="w-1/2 flex flex-col rounded-lg py-2 px-1 shadow-sm bg-[#171724]">
              <label htmlFor='status' className="text-md text-gray-400 mb-1">Status <span className='text-red-600'>*</span></label>
              <div className='border-1 border-gray-500 px-2 py-1 rounded-md'>
                <select
                  {...register('status')}
                  id="status"
                  className="w-full text-lg py-1 text-white bg-[#171724] focus:outline-none"
                >
                      <option value="">Select...</option>
                  <option value="Pending">Pending</option>
                  <option value="Inprogress">Inprogress</option>
                  <option value="Completed">Completed</option>

                </select>
              </div>
            </div>
          </div>


<div className='flex items-center justify-end gap-8'>
    <div className="text-right pt-4">
            <button  onClick={()=>reset()}
              type="button"
              className="bg-red-600 px-4 py-2 rounded text-white hover:bg-red-700 transition"
            >
            Cancel
            </button>
          </div>
          {/* Submit Button */}
          <div className="text-right pt-4">
            <button
              type="submit"
              className="bg-blue-600 px-4 py-2 rounded text-white hover:bg-blue-700 transition"
            >
              Save Task
            </button>
          </div>
</div>

        </form>
      </div>
    </>
  )
}

export default Add_task
