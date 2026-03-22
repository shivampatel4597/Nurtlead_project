import React, { useState } from 'react'
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button"
import { X } from 'lucide-react';
import { createEmailCampaign } from '../redux/features/EmailSlice';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { LoaderCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EmailCampaing_Form = ({ showCampaignForm, setShowCampaignForm }) => {
  const dispatch = useDispatch()
  const [title, setTitle] = useState("")
  const [loading, setLoading] = React.useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await dispatch(createEmailCampaign(title)).unwrap();
    console.log(result)

    setLoading(false);

    if (result.success === true) {
      toast.success("Campaign created successfully.");
      setShowCampaignForm(false);  // ⬅ CLOSE ONLY ON SUCCESS
      setTitle("");
      setTimeout(() => {
        navigate(`/template_designs?campaignId=${result?.result.id}`)
      }, 2000)
    }
  };

  return (

    <div className={`fixed top-0 right-0 h-full w-full bg-white/20 backdrop-blur-md  shadow-md overflow-y-auto text-white p-6 transform ${showCampaignForm ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out z-50`}>
      <div className="flex items-center h-full justify-center  ">
        <form
          onSubmit={handleSubmit}
          className="w-full h-64 max-w-md flex flex-col gap-4 bg-white p-6 rounded-lg shadow-md  shadow-blue-100"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold text-black">Campaign / Subject</h1>
            <Button type="button" onClick={() => setShowCampaignForm(false)} size="sm" className=" bg-blue-600 hover:bg-blue-400 cursor-pointer rounded-full">
              <X className="w-4 h-4 " />
            </Button>
          </div>

          {/* Input */}
          <Input
            type="text"
            placeholder="Write email subject..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-5 text-gray-400"
          />

          {/* Submit button */}

          {loading ? (
            <Button
              disabled
              className="self-center bg-blue-600 mt-10 w-24 flex items-center justify-center"
            >
              <LoaderCircle className="w-5 h-5 animate-spin text-white" />
            </Button>
          ) : (
            <Button
              type="submit"
              className="self-center bg-blue-600 hover:bg-blue-400 cursor-pointer mt-10 w-24"
            >
              Create
            </Button>
          )}


        </form>
      </div>
    </div>


  )
}

export default EmailCampaing_Form