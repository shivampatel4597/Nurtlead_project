import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { resetPassword } from "../redux/features/authSlice";
const CreateNewPassword = () => {
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
    error: "",
    success: "",
    loading: false,
  });

  const [eye, setEye] = useState(false);
  const navigate = useNavigate()
  const dispatch = useDispatch()
   const [confirmPasswordEye, setConfirmPasswordEye] = useState(false);
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const id = searchParams.get("id");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // reset messages
    setFormData((prev) => ({ ...prev, error: "", success: "" }));

    if (!formData.password || !formData.confirmPassword) {
      return setFormData((prev) => ({
        ...prev,
        error: "Both fields are required.",
      }));
    }

    if (formData.password !== formData.confirmPassword) {
      return setFormData((prev) => ({
        ...prev,
        error: "Passwords do not match.",
      }));
    }

     setFormData((prev)=>({...prev, loading:true}))
    const result = await dispatch(resetPassword({id, token , password:formData.password}))

    if (resetPassword.fulfilled.match(result)) {
        toast.success(result.payload.message);
 
   setFormData((prev) => ({
        ...prev,
        password: "",
            confirmPassword: "",
            loading:false
      }))
       navigate("/signin")
      } else {
        toast.error(result.payload?.message || " failed");
      }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <Card className="w-full max-w-md shadow-lg rounded-none bg-gray-100">
        <CardHeader className="pb-2">
          <CardTitle className="text-2xl font-bold text-gray-800">
            Reset Password
          </CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* New Password */}
            <div>
              <Label htmlFor="password" className="mb-2 text-gray-500">
                New Password
              </Label>
               <div className="relative">
  <Input
                id="password"
                name="password"
              type={confirmPasswordEye ? "text" : "password"}
                placeholder="Enter new password"
                value={formData.password}
                onChange={handleChange}
              />
               <button
                  type="button"
                  onClick={() => setConfirmPasswordEye(!confirmPasswordEye)}
                  className="absolute inset-y-0 right-2 flex items-center"
                >
                  {confirmPasswordEye ? (
                    <Eye className="text-gray-400 hover:text-gray-600" />
                  ) : (
                    <EyeOff className="text-gray-400 hover:text-gray-600" />
                  )}
                </button>
               </div>
             
            </div>

            {/* Confirm Password with Eye Toggle */}
            <div className="space-y-1">
              <Label htmlFor="confirmPassword" className="mb-2 text-gray-600">
                Confirm Password
              </Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={eye ? "text" : "password"}
                  placeholder="Re-enter password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setEye(!eye)}
                  className="absolute inset-y-0 right-2 flex items-center"
                >
                  {eye ? (
                    <Eye className="text-gray-400 hover:text-gray-600" />
                  ) : (
                    <EyeOff className="text-gray-400 hover:text-gray-600" />
                  )}
                </button>
              </div>
            </div>

            {/* Error & Success Messages */}
            {formData.error && (
              <p className="text-sm text-red-500 font-medium bg-red-50 p-2 rounded-md">
                {formData.error}
              </p>
            )}
            {formData.success && (
              <p className="text-sm text-green-600 font-medium bg-green-50 p-2 rounded-md">
                {formData.success}
              </p>
            )}

            {/* Buttons */}
            <div className="flex gap-3">
              <Button
                type="button"
                variant="secondary"
                className="flex-1 bg-gray-700 hover:bg-gray-800 text-white"
                onClick={() => navigate('/signin')}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={formData.loading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              >
                {formData.loading ? "Resetting..." : "Reset"}
              </Button>
            </div>
          </form>
        </CardContent>

        <CardFooter className="pt-4 text-center text-xs text-gray-500">
          If the reset link has expired,{" "}
          <span className="underline cursor-pointer text-blue-600 hover:text-blue-800">
            request a new one
          </span>
          .
        </CardFooter>
      </Card>
    </div>
  );
};

export default CreateNewPassword;
