import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { X, Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../redux/features/authSlice";
import { toast } from "react-toastify";
import google from "../assets/google.png";

const Sign = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [eye, setEye] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: { email: "", password: "" },
  });

  const token = useSelector((state) => state.auth.access_token);
  const role = useSelector((state) => state.auth.role);

  useEffect(() => {
    if (token) {
      navigate("/dashboard", { replace: true });
    }
  }, [token, role, navigate]);

  const onSubmit = async (data) => {
    setLoading(true);
    const result = await dispatch(login({ login_details: data }));
    setLoading(false);

    if (login.fulfilled.match(result)) {
      toast.success(result.payload.message);
      reset();
      navigate("/dashboard", { replace: true });
    } else {
      toast.error(result.payload?.message || "Login failed");
    }
  };

  const googleLogins = () => {
    setGoogleLoading(true);
    window.location.href = `${import.meta.env.VITE_BACKEND_URL}/api/auth/google`;
  };

  return (
 <>

<div className="w-full h-screen flex items-center justify-center  px-4 mt-15">

<div className="min-h-screen flex items-center justify-center  px-4">
  {/* AUTH WRAPPER */}
  <div className="w-full max-w-4xl bg-white   overflow-hidden grid grid-cols-1 md:grid-cols-2">

    {/* LEFT IMAGE */}
    <div className="hidden  md:flex  items-center justify-center  p-6">
      <img
        src="https://img.freepik.com/free-photo/3d-render-secure-login-password-illustration_107791-16640.jpg?semt=ais_hybrid&w=740&q=80"
        alt="Login Illustration"
        className="max-w-sm w-full object-contain  rounded-sm"
      />
    </div>

    {/* RIGHT FORM */}
    <div className="relative p-6 sm:p-8 ">

      {/* CLOSE */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
      >
        <X size={20} />
      </button>

      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back 👋
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Login to continue
        </p>
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        {/* EMAIL */}
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">
            Email
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            {...register("email", { required: "Email is required" })}
            className="
              w-full rounded-lg border border-gray-300
              px-3 py-2.5 text-sm
              focus:outline-none focus:ring-2 focus:ring-blue-500
            "
          />
          {errors.email && (
            <p className="text-xs text-red-500 mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* PASSWORD */}
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">
            Password
          </label>
          <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2.5">
            <input
              type={eye ? "text" : "password"}
              placeholder="••••••••"
              {...register("password", { required: "Password is required" })}
              className="w-full text-sm outline-none bg-transparent"
            />
            <button type="button" onClick={() => setEye(!eye)}>
              {eye ? (
                <Eye size={16} className="text-gray-400" />
              ) : (
                <EyeOff size={16} className="text-gray-400" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs text-red-500 mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* FORGOT */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => navigate("/mail_resetpassword")}
            className="text-xs text-blue-600 hover:underline"
          >
            Forgot password?
          </button>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="w-1/2 rounded-lg border border-gray-300 py-2 text-sm text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="w-1/2 rounded-lg bg-blue-600 py-2 text-sm text-white font-semibold hover:bg-blue-700 flex items-center justify-center"
          >
            {loading ? (
              <LoaderCircle className="animate-spin" size={16} />
            ) : (
              "Login"
            )}
          </button>
        </div>

        {/* DIVIDER */}
        <div className="flex items-center gap-3 my-4">
          <div className="h-px bg-gray-200 flex-1" />
          <span className="text-[10px] text-gray-400">OR</span>
          <div className="h-px bg-gray-200 flex-1" />
        </div>

        {/* GOOGLE */}
        <button
          type="button"
          onClick={googleLogins}
          className="w-full flex items-center justify-center gap-2 rounded-lg border border-gray-300 py-2 text-sm hover:bg-gray-50"
        >
          <img src={google} alt="Google" className="w-4 h-4" />
          <span className="font-medium text-gray-700">
            Continue with Google
          </span>
        </button>

        {googleLoading && (
          <p className="text-center text-xs text-gray-400 mt-1 animate-pulse">
            Redirecting…
          </p>
        )}
      </form>
    </div>
  </div>
</div>


</div>

     
 </>
  );
};

export default Sign;
