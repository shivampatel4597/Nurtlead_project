import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { X, Eye, EyeOff, LoaderCircle } from 'lucide-react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../redux/features/authSlice';

import { toast } from 'react-toastify';
import google from '../assets/google.png'

const Sign = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [googleloading, setgoogleLoading] = useState(false);
  const [eye, setEye] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const token = useSelector(state => state.auth.access_token);
  const role = useSelector(state => state.auth.role);

  // ✅ If already signed in, redirect based on role
  useEffect(() => {
    if (token) {
      if (role === 'admin') navigate('/admin_dashboard', { replace: true });
      else if (role === 'superadmin') navigate('/dashboard', { replace: true });
    }
  }, [token, role, navigate]);

  // ✅ Login handler
  const onSubmit = async (data) => {
    setLoading(true);
    const result = await dispatch(login({ login_details: data }));
    setLoading(false);

    if (login.fulfilled.match(result)) {
      console.log(result.payload.message)
      toast.success(result.payload.message);
      const userRole = result.payload.user_info.role;
      navigate(userRole === 'admin' ? '/admin_dashboard' : '/dashboard', { replace: true });
    } else {
      toast.error(result.payload?.message || "Login failed");
    }
  };
  // google login handler
  const googleLogins = async()=>{
    setgoogleLoading(true);
      window.location.href =`${import.meta.env.VITE_API_BASE_URL}/api/auth/google` ;
  }
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 p-4 ">
      <div className="w-full max-w-md bg-[#1F2937] rounded-lg shadow-md overflow-hidden ">
        <div className="w-full p-8">
          <div className='flex items-center justify-between'>
            <h1 className="text-2xl font-semibold text-white mb-6  py-2">Login</h1>
            <button className='bg-red-500 text-white hover:bg-red-700 rounded-full' onClick={() => navigate(-1)}>
              <X />
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email */}
            <div>
              <label htmlFor="email" className="text-white block mb-1 font-medium">Email</label>
              <input
                id="email"
                type="email"
                {...register("email", { required: "Email is required" })}
                placeholder="Enter your email"
                className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block mb-1 font-medium text-white">Password</label>
              <div className='flex items-center bg-gray-100 rounded-md'>
                <input
                  id="password"
                  type={eye ? "text" : "password"}
                  {...register("password", { required: "Password is required" })}
                  placeholder="Enter your password"
                  className="w-[90%] px-4 py-2 rounded-md bg-gray-100 focus:outline-none"
                />
                <button type="button" onClick={() => setEye(!eye)}>
                  {eye ? <Eye className='text-gray-600' /> : <EyeOff className='text-gray-400 hover:cursor-pointer' />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
            </div>

            {/* Buttons */}
            <div className='flex items-center justify-center gap-8  '>
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => reset()}
                  className=" hover:cursor-pointer text-white bg-black font-semibold px-16 py-2 rounded-md transition "
                >
                  Cancel
                </button>
              </div>
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-blue-600 hover:cursor-pointer hover:bg-purple-700 text-white font-semibold px-16 py-2 rounded-md transition"
                >
                  {loading ? <LoaderCircle className="animate-spin" /> : 'Submit'}
                </button>
              </div>
            </div>

{/* sign with google */}
{googleloading ?  <div className="text-center mt-4 text-sm text-gray-500 animate-pulse">
          Please wait, redirecting to Google...
        </div> :  
        
        <div className='flex items-center justify-center gap-4 border border-red-500 bg-red-500 rounded-md hover:cursor-pointer'>

    <button
      type="button"
      onClick={() => googleLogins()}
      className="hover:cursor-pointer flex items-center gap-6  text-red-600 font-semibold px-6 py-2  transition duration-200"
    >
      <img className='w-7 h-7  bg-white rounded-full' src={google} alt="Google" />
      <span className='text-white'>Sign in with Google</span>
    </button>
 
</div>}
         

          </form>
        </div>
      </div>
    </div>
  );
};

export default Sign;
