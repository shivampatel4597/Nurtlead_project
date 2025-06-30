import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux'
import {updateUser } from '../redux/features/userSlice';
import { useForm } from 'react-hook-form';
import { LoaderCircle, X } from 'lucide-react';
import { useParams } from 'react-router-dom';


const EditUser = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const users = useSelector(state => state.user.users)
    const user_edit = users.find((user) => user._id == id)
  

    const [loading, setLoading] = React.useState(false)
    const {
        register, handleSubmit, reset, formState: { errors }
    } = useForm()

    // useffect hook to intially load data in fields
    useEffect(() => {
        if (user_edit) {
            reset({
                name: user_edit.name || "", email: user_edit.email || "", phone: user_edit.phone || "",
                address: user_edit.address || "", department: user_edit.department || "", gender: user_edit.gender || "",
                position: user_edit.position || "", status: user_edit.status || ""

            })
        }

    }, [users, reset])

    const onSubmit = async (formData) => {
        try {
            console.log("form data is",formData)
            setLoading(true);
            await dispatch(updateUser({ id, update: formData }));
            navigate(-1);
        } finally {
            setLoading(false);
        }
    }
    return (

        <>
            <div className="flex items-center justify-center min-h-screen bg-gray-900 p-4 ">
                <div className="w-full max-w-4xl bg-[#1F2937]   rounded-lg shadow-md md:flex-row overflow-hidden">




                    <div className=" w-full p-8">
                        <div className='flex  items-center justify-between '>
                            <h1 className="text-2xl font-semibold text-white mb-6  p-2">Edit User</h1>
                            <button className='bg-white hover:bg-gray-300 cursor-pointer' onClick={() => navigate(-1)}><X /></button>

                        </div>



                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 ">

{/* for username and email */}
                            <div className=' flex items-center justify-between space-x-6 w-full  '>
                                <div className="flex-1">
                                    <label htmlFor="name" className="block mb-1 font-medium text-white"> Name</label>
                                    <input
                                        id="name"
                                        type="text"
                                        {...register("name", { required: "Name is required" })}
                                        placeholder="Enter your name"
                                        className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    />
                                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                                </div>

                                {/* Email Input */}
                                <div className="flex-1 ">
                                    <label htmlFor="email" className="block mb-1 font-medium text-white">Email</label>
                                    <input
                                        id="email"
                                        type="email"
                                        {...register("email", {
                                            required: "Email is required",
                                            pattern: {
                                                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
,
                                                message: "Enter a valid email"
                                            }
                                        })}
                                        placeholder="Enter email address"
                                        className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    />
                                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                                </div>
                            </div>


  {/* for phone_no  and status */}
                            <div className=' flex items-center justify-between space-x-6 w-full  '>
                                {/* Mobile Input */}
                                <div className='flex-1'>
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



                                <div className=' flex-1 '>
                                    <div className=' flex items-center justify-between space-x-6 w-full '>
                                
                                      
                                        {/* status*/}
                                        <div className='w-full'>
                                            <label htmlFor="status" className=" text-white block mb-1 font-medium text-gray-700">Status</label>
                                            <select id="status" {...register("status", { required: "status is required" })} className="w-full px-4 py-2 border rounded-md bg-gray-100">

                                                <option>Active</option>
                                                <option>Inactive</option>
                                         
                                            </select>
                                            {errors.status && (
                                                <p className="text-red-500 text-sm mt-1">{errors.status.message}</p>
                                            )}
                                        </div>
                                    </div>

                                </div>
                            </div>

{/* for department and position */}
                            <div className=' flex items-center justify-between space-x-6 w-full  '>
                                <div className="flex-1">
                                    <label htmlFor="department" className="block mb-1 font-medium text-white">Department</label>
                                    <input
                                        id="department"
                                        type="text"
                                        {...register("department", { required: "department is required" })}
                                        placeholder="Enter your department"
                                        className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    />
                                    {errors.department && <p className="text-red-500 text-sm mt-1">{errors.department.message}</p>}
                                </div>

                                {/* Position Input */}
                                <div className="flex-1 ">
                                    <label htmlFor="position" className="block mb-1 font-medium text-white">Position</label>
                                    <input
                                        id="position"
                                        type="text"
                                        {...register("position", {
                                            required: "position is required"
                                           
                                        })}
                                        placeholder="Enter position"
                                        className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    />
                                    {errors.position && <p className="text-red-500 text-sm mt-1">{errors.position.message}</p>}
                                </div>
                            </div>

{/* for gender and address */}
                            <div className=' flex items-center justify-between space-x-6 w-full  '>
                                {/* for gender */}
                                <div className='flex-1'>
                                    <label htmlFor='gender' className='text-white block mb-1 font-medium text-gray-700'>Gender</label>
                                    <input id="gender" type='text' {...register("gender", { required: "gender is required" })} placeholder="Enter mobile number"
                                        className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                                </div>
                                {errors.gender && (
                                    <p className="text-red-500 text-sm mt-1">{errors.gender.message}</p>
                                )}

                                {/* for address */}
                                <div className='flex-1'>
                                    <label htmlFor='address' className='text-white block mb-1 font-medium text-gray-700'>Address    </label>
                                    <input id="address" type='text' {...register("address", { required: "note is required" })} placeholder="Enter your address"
                                        className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                                </div>
                                {errors.address && (
                                    <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
                                )}

                            </div>
                           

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

export default EditUser