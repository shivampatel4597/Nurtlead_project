import React from 'react'
import { registerCompanies } from '../redux/features/companySlice';
import { fetchCompanies } from '../redux/features/companySlice';
import { useForm, Controller } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from "react-redux";
const Add_company = ({ showRightSide, setShowRightSide}) => {
  
 const dispatch = useDispatch()

    const { register, handleSubmit, control, reset } = useForm()
   const onSubmit = async (data) => {
  const result = await dispatch(registerCompanies(data));

  if (registerCompanies.fulfilled.match(result)) {
    toast.success(result.payload.message);
    dispatch(fetchCompanies());
    setShowRightSide(false); // ✅ Close only on success
    reset(); // ✅ Optional: Reset the form
  } else {
    toast.error(result.payload?.message || "Something went wrong.");
  }
};

    return (
        <>
            <div className={`fixed top-0 right-0 h-full w-1/2 bg-[#171724] overflow-y-auto text-white p-6 transform ${showRightSide ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out z-50`}>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold">Add New Company</h2>
                    <button className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm font-medium cursor-pointer" onClick={() => setShowRightSide(false)}>Close</button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                    <div className='flex items-center gap-2'>
                        {/* Title */}
                    <div className="w-1/2 flex flex-col rounded-lg py-2 px-1 shadow-sm bg-[#171724]">
                        <label htmlFor="name" className="text-md text-gray-400 mb-1">Name <span className='text-red-600'>*</span></label>
                        <div className='border-1 border-gray-500 rounded-md px-2 py-1'>
                            <input
                                {...register('name')}
                                id="name"
                                type="text"
                                className="w-full text-lg text-gray-500 focus:outline-none"
                                placeholder="Enter name"
                            />
                        </div>
                    </div>
     <div className="w-1/2 flex flex-col rounded-lg py-1 px-1 shadow-sm bg-[#171724]">
                            <label htmlFor='companyName' className="text-md text-gray-400 mb-1">Company  <span className='text-red-600'>*</span></label>
                            <div className='border-1 border-gray-500 rounded-md px-2 py-1'>
                                <input
                                    {...register('companyName')}
                                    type='text'
                                    id='companyName'
                                    placeholder="Enter company name"
                                    className="w-full text-lg text-gray-500 focus:outline-none"
                                />
                            </div>
                        </div>
                     
                    </div>
                    

{/* username password */}
 <div className='flex items-center gap-2'>
                        {/* username */}
                    <div className="w-1/2 flex flex-col rounded-lg py-2 px-1 shadow-sm bg-[#171724]">
                        <label htmlFor="username" className="text-md text-gray-400 mb-1">UserName <span className='text-red-600'>*</span></label>
                        <div className='border-1 border-gray-500 rounded-md px-2 py-1'>
                            <input
                                {...register('userName')}
                                id="username"
                                type="text"
                                className="w-full text-lg text-gray-500 focus:outline-none"
                                placeholder="Enter Username"
                            />
                        </div>
                    </div>
     <div className="w-1/2 flex flex-col rounded-lg py-1 px-1 shadow-sm bg-[#171724]">
                            <label htmlFor='password' className="text-md text-gray-400 mb-1">Password  <span className='text-red-600'>*</span></label>
                            <div className='border-1 border-gray-500 rounded-md px-2 py-1'>
                                <input
                                    {...register('password')}
                                    type='text'
                                    id='password'
                                    placeholder="Enter password"
                                    className="w-full text-lg text-gray-500 focus:outline-none"
                                />
                            </div>
                        </div>
                     
                    </div>
                


                  


                    
                    {/* email */}
                    <div className='flex items-center gap-2'>
                        <div className="w-full flex flex-col rounded-lg py-1 px-1 shadow-sm bg-[#171724]">
                            <label htmlFor='email' className="text-md text-gray-400 mb-1">Email <span className='text-red-600'>*</span></label>
                            <div className='border-1 border-gray-500 rounded-md px-2 py-1'>
                                <input
                                    {...register('email')}
                                    type='email'
                                    id='email'
                                   placeholder="Enter email address"
                                    className="w-full text-lg text-gray-500 focus:outline-none "
                                />
                            </div>
                        </div>
                              

                    </div>

{/* accaount url and phone no */}
                    <div className='flex items-center gap-2'>
                      <div className="w-1/2 flex flex-col rounded-lg py-1 px-1 shadow-sm bg-[#171724]">
                            <label htmlFor='website' className="text-md text-gray-400 mb-1">Website name <span className='text-red-600'>*</span></label>
                            <div className='border-1 border-gray-500 rounded-md px-2 py-1'>
                                <input
                                    {...register('website')}
                                    type='text'
                                    id='website'
                                   placeholder="Enter website url"
                                    className="w-full text-lg text-gray-500 focus:outline-none "
                                />
                            </div>
                        </div>
                           <div className="w-1/2 flex flex-col rounded-lg py-1 px-1 shadow-sm bg-[#171724]">
                            <label htmlFor='phone' className="text-md text-gray-400 mb-1">Phone <span className='text-red-600'>*</span></label>
                            <div className='border-1 border-gray-500 rounded-md px-2 py-1'>
                                <input
                               {...register('phone', {
    required: 'Phone number is required',
    pattern: {
      value: /^[0-9]+$/,
      message: 'Only numbers are allowed',
    },
  })}
                                    type='tel'
                                    id='phone'
                                    
                                   placeholder="Enter phone no"
                                    className="w-full text-lg text-gray-500 focus:outline-none "
                                />
                            </div>
                        </div>     


                    </div>
                  
                  {/* Address */}
<div className="w-full flex flex-col rounded-lg py-1 px-1 shadow-sm bg-[#171724]">
                            <label htmlFor='address' className="text-md text-gray-400 mb-1">Enter address <span className='text-red-600'>*</span></label>
                            <div className='border-1 border-gray-500 rounded-md px-2 py-1'>
                                <input
                                    {...register('address')}
                                    type='text'
                                    id='address'
                                   placeholder="Enter address"
                                    className="w-full text-lg text-gray-500 focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="w-full flex flex-col rounded-lg py-1 px-1 shadow-sm bg-[#171724]">
  <label htmlFor='status' className="text-md text-gray-400 mb-1">
    Status <span className='text-red-600'>*</span>
  </label>
  <div className='border-1 border-gray-500 rounded-md px-2 py-1'>
    <select
      {...register('status')}
      id='status'
      className="w-full bg-transparent text-white text-lg cursor-pointer focus:outline-none"
    >
      <option value="" className="text-black">Select</option>
      <option value="active" className="text-black">Active</option>
      <option value="inactive" className="text-black">Inactive</option>
      <option value="suspended" className="text-black">Suspended</option>
    </select>
  </div>
</div>


{/* plan type and plan duration */}
<div className='flex items-center gap-2'>
                        <div className="w-1/2 flex flex-col rounded-lg py-1 px-1 shadow-sm bg-[#171724]">
                            <label htmlFor='plan_type' className="text-md text-gray-400 mb-1">Plan type<span className='text-red-600'>*</span></label>
                            <div className='border-1 border-gray-500 rounded-md px-2 py-1'>
                               <select   {...register('plan_type')} id='plan_type'  className="w-full bg-transparent text-white text-lg cursor-pointer focus:outline-none">
                            <option value="" className="text-black">Select</option>
                               <option value="monthly" className="text-black">Monthly</option>
  <option value="yearly" className="text-black">Yearly</option>
    <option value="quaterly" className="text-black">Quaterly</option>
                               </select>
                            </div>
                        </div>
                               <div className="w-1/2 flex flex-col rounded-lg py-1 px-1 shadow-sm bg-[#171724]">
                            <label htmlFor='plan' className="text-md text-gray-400 mb-1">Plan<span className='text-red-600'>*</span></label>
                            <div className='border-1 border-gray-500 rounded-md px-2 py-1'>
                               <select   {...register('plan')} id='plan'  className="w-full bg-transparent text-white text-lg cursor-pointer focus:outline-none">
                            <option value="" className="text-black">Select</option>
                               <option value="free" className="text-black">Free</option>
  <option value="pro" className="text-black">Pro</option>
  <option value="enterprise" className="text-black">Enterprise</option>
                               </select>
                            </div>
                        </div>

                    </div>

{/* submit button */}
                    <div className='flex items-center justify-end gap-8'>
                        <div className="text-right pt-4 ">
                            <button onClick={() => reset()}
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

        </>
    )
}

export default Add_company