import React from 'react'
import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form'
import Select from 'react-select'
import { createTask } from '../redux/features/taskSlice';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from '../redux/features/userSlice';
import { toast } from 'react-toastify';
import { getTask } from '../redux/features/taskSlice';
import { LoaderCircle } from 'lucide-react';


const Add_task = ({ showRightSidebar, setShowRightSidebar }) => {
  const dispatch = useDispatch()
  const users = useSelector((state)=>state.user.users)
  // console.log(users)
 const [loading, setLoading] = React.useState(false)


  useEffect(() => {
    
     dispatch(fetchUsers())  
       
   }, [dispatch])



const options = users&&users.map((user)=>({
     value:user.details.userId,  label: user.details.name
}))


const categoryOptions = [
  { value: "Content & Design", label: "Content & Design" },
  { value: "Video Editing", label: "Video Editing" },
  { value: "Graphic Design", label: "Graphic Design" },
  { value: "Social Media Posting", label: "Social Media Posting" },
  { value: "Meta Ad", label: "Meta Ad" },
  { value: "LMS", label: "LMS" },
  { value: "Website", label: "Website" },
  { value: "Landing Page", label: "Landing Page" },
  { value: "E-Commerce", label: "E-Commerce" },
  { value: "Customer Support", label: "Customer Support" },
  { value: "Email", label: "Email" },
  { value: "Meeting", label: "Meeting" },
  { value: "Call", label: "Call" },
  { value: "Other", label: "Other" }
];




  const { register, handleSubmit, control, reset, formState:{errors} } = useForm()

  const onSubmit = async(data) => {

    setLoading(true)
 const payload = {
  ...data,
  assignedTo:
    data.assignedTo?.map(
      item => item.value
    ),
  category: data?.category.value,
  startDate: new Date(data.startDate).toISOString(),
  dueDate: new Date(data.dueDate).toISOString(),
};

  
  
     const result =  await dispatch(createTask(payload))
  
     console.log(result)
if(createTask.fulfilled.match(result)){
  reset()
  setLoading(false)
  setShowRightSidebar(false)
 toast.success(result.payload.message)
 
}else{
  toast.error(result.payload?.message)
}
  
  
  }

  return (
    <>
      <div className={`fixed top-0 right-0 h-full w-full sm:w-1/2 bg-white border-l border-gray-200 shadow-lg overflow-y-auto p-6 transform ${
          showRightSidebar ? 'translate-x-0' : 'translate-x-full'
        } transition-transform duration-300 ease-in-out z-50`}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-500">User Details</h2>
          <button className="bg-red-600 text-white hover:bg-red-700 px-3 py-1 rounded text-sm font-medium cursor-pointer" onClick={() => {setShowRightSidebar(false), reset()}}>Close</button>
        </div>

       <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

  {/* Title */}
  <div className="flex flex-col rounded-lg py-2 px-1">
    <label htmlFor="title" className="text-lg font-medium text-gray-400 mb-1">
      Title <span className='text-red-600'>*</span>
    </label>
    <div className='border-1 border-gray-500 rounded-md px-2 py-1'>
      <input
        {...register('title', { required: 'Title is required' })}
        id="title"
        type="text"
        className="w-full text-base text-black focus:outline-none"
        placeholder="Write your task"
      />
    </div>
    {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
  </div>

  {/* Description */}
  <div className="flex flex-col rounded-lg py-2 px-1">
    <label htmlFor="description" className="text-lg font-medium text-gray-400 mb-1">
      Description <span className='text-red-600'>*</span>
    </label>
    <div className='border-1 border-gray-500 rounded-md px-2 py-1'>
      <textarea
        {...register('description', { required: 'Description is required' })}
        rows="5"
        id="description"
        className="w-full text-base text-black focus:outline-none"
        placeholder="Write your task"
      />
    </div>
    {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
  </div>

  {/* Category */}
  <div className="flex flex-col rounded-lg py-2 px-1">
    <label className="text-lg font-medium text-gray-400 mb-1">Category <span className='text-red-600'>*</span></label>
   <Controller
  name="category"
  control={control}
  rules={{ required: 'Category is required' }}
  render={({ field }) => (
    <Select
      {...field}
      options={categoryOptions}
      placeholder="Select..."
      value={field.value}  // keep current selected value
      onChange={(selectedOption) => field.onChange(selectedOption)} // update on change
    />
  )}
/>

    {errors.category && <p className="text-red-500 text-sm">{errors.category.message}</p>}
  </div>

  {/* AssignedTo */}
  <div className="flex flex-col rounded-lg py-2 px-1">
    <label className="text-lg font-medium text-gray-400 mb-1">
      Responsible Persons <span className='text-red-600'>*</span>
    </label>
    <Controller
  name="assignedTo"
  control={control}
  rules={{ required: 'Please select at least one person' }}
  render={({ field }) => (
    <Select
      {...field}
      isMulti
      options={options}
      value={field.value}  // keep selected values
      onChange={(selectedOptions) => field.onChange(selectedOptions)} // update on change
    />
  )}
/>

    {errors.assignedTo && <p className="text-red-500 text-sm">{errors.assignedTo.message}</p>}
  </div>

  {/* Dates */}
  <div className="flex items-center gap-2">
    <div className="w-1/2 flex flex-col rounded-lg py-1 px-1">
      <label htmlFor='startDate' className="text-lg font-medium text-gray-400 mb-1">
        Start Date <span className='text-red-600'>*</span>
      </label>
      <div className='border-1 border-gray-500 rounded-md px-2 py-1'>
        <input
          {...register('startDate', { required: 'Start date is required' })}
          type='date'
          id='startDate'
          defaultValue={new Date().toISOString().split('T')[0]}
          className="w-full text-lg text-gray-500 focus:outline-none cursor-pointer"
        />
      </div>
      {errors.startDate && <p className="text-red-500 text-sm">{errors.startDate.message}</p>}
    </div>

    <div className="w-1/2 flex flex-col rounded-lg py-1 px-1">
      <label htmlFor='dueDate' className="text-lg font-medium text-gray-400 mb-1">
        Due Date <span className='text-red-600'>*</span>
      </label>
      <div className='border-1 border-gray-500 rounded-md px-2 py-1'>
        <input
          {...register('dueDate', { required: 'Due date is required' })}
          type='date'
          id='dueDate'
          className="w-full text-lg text-gray-500 focus:outline-none cursor-pointer"
        />
      </div>
      {errors.dueDate && <p className="text-red-500 text-sm">{errors.dueDate.message}</p>}
    </div>
  </div>

  {/* Priority */}
  <div className="flex flex-col rounded-lg py-2 px-1">
    <label htmlFor='priority' className="text-lg font-medium text-gray-400 mb-1">
      Priority <span className='text-red-600'>*</span>
    </label>
    <div className='border-1 border-gray-500 px-2 py-1 rounded-md'>
      <select
        {...register('priority', { required: 'Please select priority' })}
        id="priority"
        className="w-full text-base py-1 text-gray-400 focus:outline-none cursor-pointer"
      >
        <option value="">Select...</option>
        <option value="HIGH">High</option>
        <option value="LOW">Low</option>
        <option value="MEDIUM">Medium</option>
      </select>
    </div>
    {errors.priority && <p className="text-red-500 text-sm">{errors.priority.message}</p>}
  </div>

  {/* Submit Button */}
<div className="w-full">
  <button
    type="submit"
    disabled={loading}
    className="w-full flex items-center justify-center bg-blue-600 px-4 py-2 rounded text-white hover:bg-blue-700 transition cursor-pointer"
  >
    {loading ? (
      <LoaderCircle className="animate-spin w-5 h-5" />
    ) : (
      "Save Task"
    )}
  </button>
</div>

</form>

      </div>
    </>
  )
}

export default Add_task
