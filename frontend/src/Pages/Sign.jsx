import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { X, Eye, EyeOff, LoaderCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../redux/features/authSlice';
import { fetchUser } from '../redux/features/authSlice';
import { toast } from 'react-toastify';
import google from '../assets/google.png';

const Sign = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [eye, setEye] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({defaultValues:{
    email:"", password:""
  }});
  const token = useSelector(state => state.auth.access_token);
  const role = useSelector(state => state.auth.role);

  useEffect(() => {
    if (token) {
      if (role === 'admin') navigate('/admin_dashboard', { replace: true });
      else if (role === 'superadmin') navigate('/dashboard', { replace: true });
    }
  }, [token, role, navigate]);

  const onSubmit = async (data) => {
    setLoading(true);
    const result = await dispatch(login({ login_details: data }));
    setLoading(false);

    if (login.fulfilled.match(result)) {
      toast.success(result.payload.message);
      
      reset({email:"", password:""})
   setTimeout(() => {
    navigate('/dashboard', { replace: true });
  }, 150); 
    } else {
      toast.error(result.payload?.message || "Login failed");
    }
  };

  const googleLogins = () => {
    setGoogleLoading(true);
    window.location.href = `${import.meta.env.VITE_BACKEND_URL}/api/auth/google`;
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#F5F6FA] p-4">
      <div className="w-full max-w-md border-1  shadow-xl shadow-gray-400 overflow-hidden">
        <div className="w-full p-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-black">Login</h1>
            <button
              className="p-2 rounded-full hover:bg-red-600 hover:text-white  transition"
              onClick={() => navigate(-1)}
            >
              <X  />
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Email */}
            <div>
              <label htmlFor="email" className="text-sm text-gray-500 font-medium mb-1 block">Email</label>
              <input
                id="email"
                type="email"
                {...register("email", { required: "Email is required" })}
                placeholder="Enter your email"
                className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="text-sm text-gray-500 font-medium mb-1 block">Password</label>
              <div className="flex items-center bg-gray-100 border border-gray-300 rounded-md">
                <input
                  id="password"
                  type={eye ? "text" : "password"}
                  {...register("password", { required: "Password is required" })}
                  placeholder="Enter your password"
                  className="w-full px-4 py-2 bg-transparent outline-none"
                />
                <button type="button" onClick={() => setEye(!eye)} className="px-2">
                  {eye ? <Eye className="text-gray-400" /> : <EyeOff className="text-gray-400" />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
            </div>
<div className='flex items-center justify-end '>
  <button type="button"  onClick={()=> navigate('/mail_resetpassword')} className=" text-sm px-2 text-blue-500 cursor-pointer hover:text-red-500">
                  Forgot Password?
                </button>
</div>  
            {/* Buttons */}
            <div className="flex justify-between items-center mt-6">
              <button
                type="button"
                onClick={() => reset()}
                className="w-[48%] bg-gray-700 text-white py-2 rounded-md hover:bg-gray-600 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-[48%] bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition flex justify-center items-center"
              >
                {loading ? <LoaderCircle className="animate-spin" /> : 'Login'}
              </button>
            </div>

            {/* Google Login */}
            {googleLoading ? (
              <div className="text-center mt-4 text-sm text-gray-400 animate-pulse">
                Please wait...
              </div>
            ) : (
              <div
                onClick={googleLogins}
                className="mt-6 flex items-center justify-center gap-4 bg-red-500 hover:bg-red-600 text-white font-medium py-2 rounded-md cursor-pointer transition"
              >
                <img src={google} alt="Google" className="w-6 h-6 bg-white p-1 rounded-full" />
                <span>Sign in with Google</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Sign;
