import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux'
import { updateSubmissions } from '../redux/features/submissionSlice';
import { toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import { LoaderCircle, X } from 'lucide-react';
import { useParams } from 'react-router-dom';
const EditSubmission = () => {
    const { id } = useParams()
    const navigate = useNavigate()
      const dispatch = useDispatch()
    const submissions = useSelector(state => state.submission.submissions)
    const user = submissions.find((user) => user._id == id)

    const [loading, setLoading] = React.useState(false)
    const {
        register,
        handleSubmit, reset,
        formState: { errors }
    } = useForm();

    useEffect(() => {
  if (user) {
    reset({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      priority: user.priority?.toUpperCase() || "",
      status: user.status?.toUpperCase() || "",
      stage: user.stage || "", // <-- This was missing
      note: user.note || ""
    });
  }
}, [submissions, reset]);


    
  
const onSubmit = async (formData) => {

    setLoading(true);
   const result = await dispatch(updateSubmissions({ id, update: formData }));
  if(updateSubmissions.fulfilled.match(result)){
    toast.success(result.payload?.message)
  }
  else{
     toast.error(result.payload?.message)
  }
    navigate(-1);

    setLoading(false);

}


    return (
        <>

            <div className="flex items-center justify-center min-h-screen bg-gray-900 p-4 ">
                <div className="w-full max-w-2xl  bg-[#1F2937]  rounded-lg shadow-md md:flex-row overflow-hidden">

                    {/* Left Image Section */}


                    {/* Right Form Section */}
                    <div className=" w-full p-8">
                        <div className='flex  items-center justify-between '>
                            <h1 className="text-2xl font-semibold text-white mb-6  p-2">Edit Submission</h1>
                            <button className='bg-blue-600 text-white hover:bg-blue-500 rounded-sm cursor-pointer' onClick={() => navigate(-1)}><X /></button>

                        </div>



                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 ">

                            {/* Name Input */}
                            <div>
                                <label htmlFor="name" className="block mb-1 font-medium text-gray-700 text-white"> Name</label>
                                <input id="name"
                                    type="text"
                                    {...register("name", { required: "Name is required" })}
                                    placeholder="Enter your name"
                                    className="w-full  px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                />
                                {errors.name && (
                                    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                                )}
                            </div>

                            {/* Email Input */}
                            <div>
                                <label htmlFor="email" className=" text-white block mb-1 font-medium text-gray-700">Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    {...register("email", {
                                        required: "Email is required",
                                        pattern: {
                                             value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                            message: "Enter a valid email"
                                        }
                                    })}
                                    placeholder="Enter email"
                                    className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                />
                                {errors.email && (
                                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                                )}
                            </div>

                            {/* Mobile Input */}
                            <div>
                                <label htmlFor="phone" className=" text-white block mb-1 font-medium text-gray-700">Phone no</label>
                                <input

                                    id="phone"
                                    type="tel"
                                    {...register("phone", {
                                        required: "Phone number is required",
                                        pattern: {
                                            value: /^[6-9]\d{9}$/,
                                            message: "Enter a valid 10-digit mobile number"
                                        }
                                    })}
                                    placeholder="Enter mobile number"
                                    className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                />
                                {errors.phone && (
                                    <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                                )}
                            </div>



                            <div className='w-full flex items-center gap-3 '>
                               
                                {/* status*/}
                                <div className='w-1/3'>
                                    <label htmlFor="status" className=" text-white block mb-1 font-medium text-gray-700">Status</label>
                                    <select id="status" {...register("status", { required: "Status is required" })} className="w-full px-4 py-2 border rounded-md bg-gray-100">
                                     <option value="">Select...</option>
                                        <option>ACTIVE</option>
                                        <option>INACTIVE</option>
                                        <option>PENDING</option>
                                            <option>CONVERTED</option>
                                    </select>
                                    {errors.status && (
                                        <p className="text-red-500 text-sm mt-1">{errors.status.message}</p>
                                    )}
                                </div>
                                {/* priority*/}
                                <div className='w-1/3 '>
                                    <label htmlFor="priority" className=" text-white block mb-1 font-medium text-gray-700">Priority</label>
                                    <select id="priority" {...register("priority", { required: "Priority is required" })} className="w-full px-4 py-2 border rounded-md bg-gray-100">
                                          <option value="">Select...</option>
                                        <option value="high">HIGH</option>
                                        <option value="medium">MEDIUM</option>
                                        <option value="low">LOW</option>
                                    </select>
                                    {errors.priority && (
                                        <p className="text-red-500 text-sm mt-1">{errors.priority.message}</p>
                                    )}
                                </div>
                                 {/* stage*/}
                                <div className='w-1/3'>
                                    <label  htmlFor="stage" className=" text-white block mb-1 font-medium text-gray-700">Stage</label>
                                    <select id="stage" {...register("stage", { required: "Stage is required" })} className="w-full px-4 py-2 border rounded-md bg-gray-100">
                                     <option value="">Select...</option>
  <option value="Meeting Scheduled">Meeting Scheduled</option>
  <option value="Meeting Conducted">Meeting Conducted</option>
  <option value="Follow-up Required">Follow-up Required</option>
  <option value="Not Assigned">Not Assigned</option>
                                  
                                    </select>
                                    {errors.stage && (
                                        <p className="text-red-500 text-sm mt-1">{errors.stage.message}</p>
                                    )}
                                </div>
                                
                            </div>

                            {/* for notes */}
                            <div>
          <label htmlFor='note' className='text-white block mb-1 font-medium text-gray-700'>Note</label> 
                             <input id="note" type='text' {...register("note", {required:"Note is required"}) }   placeholder="Enter mobile number"
                                    className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
                            </div>
                            {errors.note && (
                                 <p className="text-red-500 text-sm mt-1">{errors.note.message}</p>
                            )}
                           
                            {/* Submit Button */}
                            <div className='flex  items-center  justify-center gap-4 ' >

                                <div className="text-center">
                                   <button
  type="submit"
  disabled={loading}
  className={`bg-blue-600 hover:bg-purple-700 text-white font-semibold px-10 py-4 rounded-md transition cursor-pointer ${loading && 'opacity-50 cursor-not-allowed'}`}
>
  {loading ? <LoaderCircle className="animate-spin" /> : 'Update'}
</button>

                                </div>
                            </div>

                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default EditSubmission