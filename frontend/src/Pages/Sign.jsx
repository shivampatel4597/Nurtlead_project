import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { X } from 'lucide-react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useDispatch, useSelector} from "react-redux";
import { login,logout } from '../redux/features/authSlice';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'react-toastify';


const Sign = () => {


  const navigate = useNavigate()
  const dispatch = useDispatch()
  const[loading, setLoading] = React.useState(false)
  const[eye, setEye] = useState(false)
  const {register, handleSubmit, reset, formState:{errors}} = useForm()

  // if already signin redirect to dashbaord page
const token = useSelector(state => state.auth.access_token);
if(localStorage.getItem('access_token')){
       return <Navigate to="/dashboard" replace />;
}
console.log(token || localStorage.getItem('access_token'))

  // login handler
  const onSubmit = async(data)=>{
    console.log("submitted", data)
    const result = await dispatch(login({login_details: data}))
  if(login.fulfilled.match(result)){
 toast.success(result.payload.message)
  navigate('/dashboard', {replace:true})
  }
  else{
    toast.error(result.payload?.message)
  }
 
  }


  return (
  <> 

    <div className="flex items-center justify-center min-h-screen bg-gray-900 p-4 ">
    <div className="w-full max-w-xl bg-[#1F2937]  rounded-lg shadow-md md:flex-row overflow-hidden">
          
       
         
  
          {/*  Form Section */}
          <div className=" w-full p-8">
            <div className='flex  items-center justify-between '>
    <h1 className="text-2xl font-semibold text-white mb-6  p-2">Login</h1> 
    <button className='bg-red-500 text-white hover:bg-red-700 cursor-pointer rounded-full  ' onClick={()=>navigate(-1)}><X/></button>
    
            </div>
        
        
  
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 ">
              
    
        
  
              {/* Email Input */}
              <div>
                   <label htmlFor="email" className=" text-white block mb-1 font-medium text-gray-700">Email</label>
                <input
                id="email"
                  type="email"
                  {...register("email", {
                    required: "Email is required",
                    // pattern: {
                    //   value: /^[\w-]+@([\w-]+\.)+[\w-]{2,4}$/,
                    //   message: "Enter a valid email"
                    // }
                  })}
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none "
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>
  
              {/* Mobile Input */}
              <div>
                   <label htmlFor="password" className="block mb-1 font-medium text-white">Password</label>
                   <div className='flex items-center bg-gray-100 rounded-md'>
 <input
                id="password"
                  type={eye ? "text" : "password"}
                  {...register("password", {
                    required: "Password is required",
                    // pattern:{
                    //   value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/,
                    //   message: "Enter a valid password must contain upper case lower case special character"
                    // }
                 
                  })}
                  placeholder="Enter your password"
                  className="w-[90%] px-4 py-2  rounded-md bg-gray-100 focus:outline-none "
                />
                <button onClick={()=>setEye(!eye)}>{eye ? <Eye className='text-gray-600'/>:<EyeOff className='text-gray-600'/>}</button>
                   </div>
               
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                )}
              </div>
  
  
              {/* Submit Button */}
              <div className='flex  items-center  justify-center gap-4 ' >
                 <div className="text-center">
                <button
                  type="submit"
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
  
 
  </>
  )
}

export default Sign