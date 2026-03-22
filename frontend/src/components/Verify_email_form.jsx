import React, { useState } from 'react'
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button"
import { X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { EmailVerify_Req } from '../redux/features/EmailSlice';
import { toast } from 'react-toastify';

const Verify_email_form = ({ showEmailForm, setShowEmailForm }) => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.email);

  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Email is required");
      return;
    }

    try {
     const res =  await dispatch(EmailVerify_Req({ email })).unwrap();

      toast.success(res.result.message);
      setEmail("");
      setShowEmailForm(false);
    } catch (error) {
      toast.error(error?.message || "Failed to send verification email");
    }
  };

  return (
    <div
      className={`fixed top-0 right-0 h-full w-full bg-white/20 backdrop-blur-md shadow-md overflow-y-auto 
      transform ${showEmailForm ? 'translate-x-0' : 'translate-x-full'} 
      transition-transform duration-300 ease-in-out z-50`}
    >
      <div className="flex items-center h-full justify-center">
        <form
          onSubmit={handleSubmit}
          className="w-full h-64 max-w-md flex flex-col gap-4 bg-white p-6 rounded-lg shadow-md shadow-blue-100"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold text-black">
              Enter your email
            </h1>
            <Button
              type="button"
              disabled={loading}
              onClick={() => setShowEmailForm(false)}
              size="sm"
              className="bg-blue-600 hover:bg-blue-400 rounded-full"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Input */}
          <Input
            type="email"
            placeholder="Enter email..."
            value={email}
            disabled={loading}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-5 text-gray-700"
          />

          {/* Submit button */}
          <Button
            type="submit"
            disabled={loading}
            className="self-center bg-blue-600 hover:bg-blue-400 mt-10 w-28"
          >
            {loading ? "Saving..." : "Save"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Verify_email_form;
