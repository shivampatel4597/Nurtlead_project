import React, { useState } from 'react'
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button"
import { X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { DomainVerify_Req } from '../redux/features/EmailSlice';
import { toast } from 'react-toastify';

const Verifieddomain_form = ({ showDomainForm, setShowDomainForm, setOpenDnsModel, setDnsRecords }) => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.email);

  const [domain, setDomain] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const DOMAIN_REGEX =
      /^(?!:\/\/)([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;


    if (!domain) {
      toast.error("Domain is required");
      return;
    }

    if (!DOMAIN_REGEX.test(domain)) {
      toast.error("Enter a valid domain like example.com");
      return
    }

    try {
      const res = await dispatch(DomainVerify_Req({ domain })).unwrap();
      console.log(res)
      if (res?.result?.data?.isVerified === false) {

        setDomain("");
        setShowDomainForm(false);
        setOpenDnsModel(true)
        setDnsRecords(res?.result?.dnsRecords)
      } else {
        setDomain("")
         setShowDomainForm(false);
        toast.success(res?.result?.message)
      }


    } catch (error) {
      toast.error(error?.message || "Failed to send verification domain");
    }
  };

  return (
    <div
      className={`fixed top-0 right-0 h-full w-full bg-white/20 backdrop-blur-md shadow-md overflow-y-auto 
      transform ${showDomainForm ? 'translate-x-0' : 'translate-x-full'} 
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
              Enter your Domain
            </h1>
            <Button
              type="button"
              disabled={loading}
              onClick={() => setShowDomainForm(false)}
              size="sm"
              className="bg-blue-600 hover:bg-blue-400 rounded-full"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Input */}
          <Input
            type="text"
            placeholder="Enter domain..."
            value={domain}
            disabled={loading}
            onChange={(e) => setDomain(e.target.value)}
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

export default Verifieddomain_form;
