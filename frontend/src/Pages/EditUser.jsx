import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux'
import { updateUser } from '../redux/features/userSlice';
import { useForm, Controller } from 'react-hook-form';
import { LoaderCircle, X } from 'lucide-react';
import { useParams } from 'react-router-dom';
import PhoneInput from "react-phone-input-2"
import "react-phone-input-2/lib/style.css"

import { parsePhoneNumberFromString } from "libphonenumber-js";
import { toast } from 'react-toastify';

const EditUser = () => {

    const { id } = useParams()
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const users = useSelector(state => state.user.users)
    const user_edit = users.find((user) => user.id == id)

    console.log(user_edit)

    const [loading, setLoading] = React.useState(false)
    const {
        register, handleSubmit, reset, formState: { errors }, control, setValue
    } = useForm()

    // useffect hook to initially load data in fields
    useEffect(() => {
        if (user_edit) {
            // Parse the phone number to get the full number with country code
            const phoneNumber = parsePhoneNumberFromString(user_edit.details.phone)
            
            // Get the full number without spaces or formatting (e.g., "919876543210")
            const fullPhoneNumber = phoneNumber ? phoneNumber.number.replace(/\+/g, '') : "";
            
            console.log(fullPhoneNumber)
            console.log(user_edit.details)
            
            reset({
                name: user_edit.details.name || "", 
                email: user_edit.details.email || "", 
                phone: fullPhoneNumber || "",
                address: user_edit.details.address || "", 
                gender: user_edit.details.gender || "",
                role: user_edit.details.role || "", 
                status: user_edit.details.status || "",  
                isoCountry: user_edit.details.isoCountry || "IN",
            })
        }

    }, [users, reset, user_edit])

    const onSubmit = async (formData) => {
        try {
            setLoading(true);
          const res =   await dispatch(updateUser({ id, update: formData })).unwrap();
          
          toast.success(res?.message);
            navigate(-1);
            reset()
        }catch(error){
            console.error("Error updating user:", error);
            toast.error(error?.message || 'Failed to update user');
            
        } finally {
            setLoading(false);
        }
    }
    
    return (
        <>
            <div className="flex items-center justify-center min-h-screen p-4">
                <div className="w-full max-w-2xl border-1 rounded-lg shadow-md md:flex-row overflow-hidden">
                    <div className="w-full p-8">
                        <div className='flex items-center justify-between'>
                            <h1 className="text-2xl font-semibold text-black mb-6 p-2">Edit User</h1>
                            <button className='bg-black text-white rounded-full cursor-pointer' onClick={() => navigate(-1)}>
                                <X />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

                            {/* for username and email */}
                            <div className='flex items-center justify-between space-x-6 w-full'>
                                <div className="flex-1">
                                    <label htmlFor="name" className="block mb-1 font-medium text-black">Name</label>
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
                                <div className="flex-1">
                                    <label htmlFor="email" className="block mb-1 font-medium text-black">Email</label>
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
                                        placeholder="Enter email address"
                                        className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    />
                                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                                </div>
                            </div>

                            {/* for phone_no and status */}
                            <div className='flex items-center justify-between space-x-6 w-full'>
                                {/* Mobile Input */}
                                <div className='flex-1'>
                                    <label htmlFor="phone" className="text-black block mb-1 font-medium">Phone no</label>
                                    
                                    <input type="hidden" {...register("isoCountry")} />

                                    <Controller
                                        name="phone"
                                        control={control}
                                        rules={{ required: "Phone no is required" }}
                                        render={({ field }) => (
                                            <PhoneInput
                                                country="in"
                                                value={field.value}
                                                onChange={(value, country) => {
                                                    field.onChange(value);
                                                    setValue("isoCountry", country.countryCode.toUpperCase());
                                                }}
                                                inputStyle={{ width: "100%" }}
                                            />
                                        )}
                                    />
                                    {errors.phone && (
                                        <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                                    )}
                                </div>

                                <div className='flex-1'>
                                    <div className='flex items-center justify-between space-x-6 w-full'>
                                        {/* status*/}
                                        <div className='w-full'>
                                            <label htmlFor="status" className="text-black block mb-1 font-medium">Status</label>
                                            <select id="status" {...register("status", { required: "Status is required" })} className="w-full px-4 py-2 border rounded-md bg-gray-100">
                                                <option value="ACTIVE">Active</option>
                                                <option value="INACTIVE">Inactive</option>
                                            </select>
                                            {errors.status && (
                                                <p className="text-red-500 text-sm mt-1">{errors.status.message}</p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* for department and position */}
                            <div className='flex items-center justify-between space-x-6 w-full'>
                                {/* Role Input */}
                                <div className="flex-1">
                                    <label htmlFor="role" className="block mb-1 font-medium text-black">Role</label>
                                    <input
                                        id="role"
                                        type="text"
                                        {...register("role", {
                                            required: "Role is required"
                                        })}
                                        placeholder="Enter role"
                                        className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    />
                                    {errors.role && <p className="text-red-500 text-sm mt-1">{errors.role.message}</p>}
                                </div>
                            </div>

                            {/* for gender and address */}
                            <div className='flex items-center justify-between space-x-6 w-full'>
                                {/* for gender */}
                                <div className='flex-1'>
                                    <label htmlFor='gender' className='block mb-1 font-medium text-black'>Gender</label>
                                    <input 
                                        id="gender" 
                                        type='text' 
                                        {...register("gender", { required: "Gender is required" })} 
                                        placeholder="Enter gender"
                                        className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500" 
                                    />
                                    {errors.gender && (
                                        <p className="text-red-500 text-sm mt-1">{errors.gender.message}</p>
                                    )}
                                </div>

                                {/* for address */}
                                <div className='flex-1'>
                                    <label htmlFor='address' className='text-black block mb-1 font-medium'>Address</label>
                                    <input 
                                        id="address" 
                                        type='text' 
                                        {...register("address", { required: "Address is required" })} 
                                        placeholder="Enter your address"
                                        className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500" 
                                    />
                                    {errors.address && (
                                        <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
                                    )}
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className='flex items-center justify-center gap-4'>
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