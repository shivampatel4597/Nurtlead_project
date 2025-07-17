import React from 'react';
import { useForm } from 'react-hook-form';
import {toast} from 'react-toastify'
import { useDispatch , useSelector} from 'react-redux';
import { LoaderCircle, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createUserEmployee } from '../redux/features/userSlice';
const Create_Employee = () => {
  
      const dispatch = useDispatch()
  const navigate = useNavigate()
console.log("in create_employee")
  const[loading, setLoading] = React.useState(false)
 



  const {
    register,
    handleSubmit, reset,
    formState: { errors }
  } = useForm();

  const onSubmit = async (employeeData) => {
 


    setLoading(true)
    const result = await dispatch(createUserEmployee(employeeData))
    if(createUserEmployee.fulfilled.match(result)){
    toast.success(result.payload?.message)
    }else{
          toast.error(result.payload?.message)
    }
  
    setLoading(false)

    navigate('/create_employee')
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 p-4 ">
  <div className="w-full max-w-2xl bg-[#1F2937]  rounded-lg shadow-md md:flex-row overflow-hidden">
        
        {/* Left Image Section */}
       

        {/* Right Form Section */}
        <div className=" w-full p-8">
          <div className='flex  items-center justify-between '>
  <h1 className="text-2xl font-semibold text-white mb-6  p-2">Create User</h1> 
  <button className='bg-white hover:bg-gray-300 cursor-pointer' onClick={()=>navigate(-1)}><X/></button>
  
          </div>
      
      

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 ">
            
            {/* Name Input */}
            <div>
              <label htmlFor="name" className="block mb-1 font-medium text-gray-700 text-white">User Name</label>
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
   <div className="w-full rounded-lg py-1 px-1 shadow-sm  ">
                 <label htmlFor="email" className=" text-white block mb-1 font-medium text-gray-700">Email</label>
              <input
              id="email"
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[\w-]+@([\w-]+\.)+[\w-]{2,4}$/,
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

            <div className='w-full flex items-center gap-10 '>
                 
                     <div className='w-1/2 '>
                                    <label htmlFor="role" className=" text-white block mb-1 font-medium text-gray-700">Role</label>
                                    <select {...register("role", { required: "Role is required" })} className="w-full px-4 py-2 border rounded-md bg-gray-100">
                                          <option value="">Select...</option>
                                        <option value="manager">MANAGER</option>
                                        <option value="employee">EMPLOYEE</option>
                                       
                                    </select>
                                    {errors.priority && (
                                        <p className="text-red-500 text-sm mt-1">{errors.priority.message}</p>
                                    )}
                                </div>
         

{/* password */}
          <div className="w-1/2 flex flex-col rounded-lg py-1 px-1 shadow-sm  ">
                 <label htmlFor="password" className=" text-white block mb-1 font-medium text-gray-700">Password</label>
              <input
              id="password"
                type="text"
                {...register("password", {
                  required: "password is required",
                 
                })}
                placeholder="Enter password"
                className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
              )}
            </div>
            </div>

            
                     
        
        

            


  <div className='w-full flex items-center gap-10 '>
                           
                                {/* status*/}
                                <div className='w-1/2'>
                                    <label htmlFor="phone" className=" text-white block mb-1 font-medium text-gray-700">Status</label>
                                    <select {...register("status", { required: "status is required" })} className="w-full px-4 py-2 border rounded-md bg-gray-100">
                                     <option value="">Select...</option>
                                        <option value="active">ACTIVE</option>
                                        <option value="inactive">INACTIVE</option>
                                    
                                    </select>
                                    {errors.status && (
                                        <p className="text-red-500 text-sm mt-1">{errors.status.message}</p>
                                    )}
                                </div>

                                    {/* Mobile Input */}
            <div className='w-1/2'>
                 <label htmlFor="phone" className="block mb-1 font-medium text-white">Phone no</label>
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
                placeholder="Enter phone number"
                className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
              )}
            </div>
                            </div>

{/* for gender and address */}
                            <div className=' flex items-center  gap-10  w-full  '>
                                {/* for gender */}
                                <div className='w-1/2'>
                                    <label htmlFor='gender' className=' text-white block mb-1 font-medium text-gray-700'>Gender</label>
                                   <select {...register("gender", { required: "gender is required" })} className="w-full px-4 py-2 border rounded-md bg-gray-100">
                                     <option value="">Select...</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                          <option value="others">Others</option>
                                    
                                    </select>
                                       
                                </div>
                                {errors.gender && (
                                    <p className="text-red-500 text-sm mt-1">{errors.gender.message}</p>
                                )}

                                {/* for address */}
                                <div className='w-1/2'>
                                    <label htmlFor='address' className='text-white block mb-1 font-medium text-gray-700'>Address    </label>
                                    <input id="address" type='text' {...register("address", { required: "note is required" })} placeholder="Enter your address"
                                        className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                                </div>
                                {errors.address && (
                                    <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
                                )}

                            </div>
                    
            {/* Submit Button */}
            <div className='flex  items-center  justify-center gap-4 mt-20' >
               <div className="text-center">
              <button
                type="button"
                className=" hover:bg-red-300 text-red-600 font-semibold px-10 py-4 rounded-md transition border-1  border-red-300"
                onClick={()=>reset()}

              >
                Cancel
              </button>
            </div>
              <div className="text-center">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-purple-700 text-white font-semibold px-10 py-4 rounded-md transition"
              >
                {loading ? <LoaderCircle/>:'Submit'}
              </button>
            </div>
            </div>
          
          </form>
        </div>
      </div>
    </div>
  );
};

export default Create_Employee;
