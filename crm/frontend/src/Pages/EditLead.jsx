import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux'
import { updateLeads } from '../redux/features/leadSlice';
import { toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import { LoaderCircle, X } from 'lucide-react';
import { useParams } from 'react-router-dom';
const EditLead = () => {
    const { id } = useParams()
    const navigate = useNavigate()
      const dispatch = useDispatch()
    const leads = useSelector(state => state.lead.leads)
    const user = leads.find((user) => user._id == id)

    const [loading, setLoading] = React.useState(false)
    const {
        register,
        handleSubmit, reset,
        formState: { errors }
    } = useForm();

    useEffect(() => {
        if (user) {
            reset({ name: user.name || "", email: user.email || "", phone: user.phone || "",
                 priority: user.priority.toUpperCase() || "", status: user.status.toUpperCase() || "", note:user.note || "" })
        }
    }, [leads, reset])


    
  
const onSubmit = async (formData) => {

    setLoading(true);
   const result = await dispatch(updateLeads({ id, update: formData }));
  if(updateLeads.fulfilled.match(result)){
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
                            <h1 className="text-2xl font-semibold text-white mb-6  p-2">Edit Lead</h1>
                            <button className='bg-white hover:bg-gray-300 cursor-pointer' onClick={() => navigate(-1)}><X /></button>

                        </div>



                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 ">

                            {/* Name Input */}
                            <div>
                                <label htmlFor="name" className="block mb-1 font-medium text-gray-700 text-white">Lead Name</label>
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



                            <div className=' flex items-center '>
                                {/* priority*/}
                                <div className='w-full'>
                                    <label htmlFor="phone" className=" text-white block mb-1 font-medium text-gray-700">Priority</label>
                                    <select {...register("priority", { required: "Priority is required" })} className="w-1/2 px-4 py-2 border rounded-md bg-gray-100">
                                          <option value="">Select...</option>
                                        <option value="high">HIGH</option>
                                        <option value="medium">MEDIUM</option>
                                        <option value="low">LOW</option>
                                    </select>
                                    {errors.priority && (
                                        <p className="text-red-500 text-sm mt-1">{errors.priority.message}</p>
                                    )}
                                </div>
                                {/* status*/}
                                <div className='w-full'>
                                    <label htmlFor="phone" className=" text-white block mb-1 font-medium text-gray-700">Status</label>
                                    <select {...register("status", { required: "status is required" })} className="w-1/2 px-4 py-2 border rounded-md bg-gray-100">
                                     <option value="">Select...</option>
                                        <option value="active">ACTIVE</option>
                                        <option value="inactive">INACTIVE</option>
                                        <option value="pending">PENDING</option>
                                            <option value="converted">CONVERTED</option>
                                    </select>
                                    {errors.status && (
                                        <p className="text-red-500 text-sm mt-1">{errors.status.message}</p>
                                    )}
                                </div>
                            </div>

                            {/* for notes */}
                            <div>
          <label htmlFor='note' className='text-white block mb-1 font-medium text-gray-700'>Note</label> 
                             <input id="note" type='text' {...register("note", {required:"note is required"}) }   placeholder="Enter mobile number"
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
                                        className="bg-blue-600 hover:bg-purple-700 text-white font-semibold px-10 py-4 rounded-md transition"
                                    >
                                        {loading ? <LoaderCircle /> : 'Update'}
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

export default EditLead