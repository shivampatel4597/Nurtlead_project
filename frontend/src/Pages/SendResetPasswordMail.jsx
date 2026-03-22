import React, { useState } from "react";
import axios from "axios";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useDispatch, useSelector } from "react-redux";
import { forgotpassword } from "../redux/features/authSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
const SendResetPasswordMail = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

const dispatch = useDispatch()
 const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
   
    console.log(email)
  const result = await dispatch(forgotpassword({email}))

    if (forgotpassword.fulfilled.match(result)) {
        toast.success(result.payload.message);
        setEmail("")
     setLoading(false)
         navigate("/signin")
      } else {
        toast.error(result.payload?.message || " failed");
      }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <Card className="w-full max-w-md shadow-lg p-6">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-black/60 mb-5">Reset your password</CardTitle>
          <p className="text-sm italic   text-gray-600 mt-2">
            To reset your password, enter your email below and submit.
            You will receive instructions in your inbox.
          </p>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="mb-10">
              <Label htmlFor="email" className="text-gray-500 mb-2">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="yourname@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-blue-700 hover:bg-green-800 text-white"
              disabled={loading}
            >
              {loading ? "Sending..." : "Reset Password"}
            </Button>
          </form>

       
        </CardContent>
      </Card>
    </div>
  );
};

export default SendResetPasswordMail;
