'use client'
import { useEffect } from "react"

import { fetchSubmission } from "../../redux/features/submissionSlice"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  X, Maximize2, Paperclip, Image, Smile, Calendar, Trash2, Send
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import React, { useState } from "react"
import { sendSingleEmails } from "../../redux/features/EmailSlice"
import Select from "react-select"
import { useSelector, useDispatch } from "react-redux"
const categoryOptions = [
  { value: "newsdssssssssssssss", label: "Newsddddddddddddddddddddddd" },
  { value: "updates", label: "Updates" },
  { value: "offers", label: "Offers" },
]

const ComposeEmail = ({ isComposeOpen, setIsComposeOpen }) => {
  const dispatch = useDispatch()
  // const leads = useSelector(state => state.lead.leads)
  // const submissions = useSelector(state => state.submission.submissions)
// const totalEmails = [...leads, ...submissions]
// const options = totalEmails&&totalEmails.map((user)=>({
//   value:user.email, label:user.email
// }))
  
    useEffect(() => {
 
    dispatch(fetchSubmission())
  }, [dispatch])
  const [selectedCategories, setSelectedCategories] = useState([])

  const handleEmail = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const data = Object.fromEntries(formData.entries())

    // Add the multi-select data manually
    data.emails = selectedCategories.map(opt => opt.value)

    console.log("Final message:", data)
    dispatch(sendSingleEmails({ emailMessage: data }))
  }

  return (
    <Dialog open={isComposeOpen} onOpenChange={setIsComposeOpen}>
      <DialogContent
        className={cn(
          "fixed top-[5%] left-1/2 -translate-x-1/2 translate-y-0",
          "w-[95%] sm:w-[70%] md:w-[50%] lg:w-[40%] xl:w-[35%]",
          "rounded-md border bg-white shadow-lg z-50",
          "animate-in slide-in-from-right duration-300",
          "[&>button]:hidden"
        )}
      >
        <form onSubmit={handleEmail}>

<div className="bg-red-500 text-white px-3 py-2 flex justify-between items-center rounded-sm mb-6">
  <h2 className="text-white text-sm font-medium">Compose New Email</h2>
  <div className="flex items-center gap-3 pr-1">
  
    <DialogClose asChild>
      <X className="w-4 h-4 cursor-pointer" />
    </DialogClose>
  </div>
</div>



          {/* Body */}
          <div className="w-full  space-y-4 ">
            {/* Multi select */}
       <Select
  isMulti
  name="emails"
  options={categoryOptions}
  value={selectedCategories}
  onChange={setSelectedCategories}
  placeholder="Select categories..."
  styles={{
    control: (base) => ({
      ...base,
      backgroundColor: "white",
      border: "1px solid gray",
      borderRadius: "4px",
      minHeight: "40px",
      boxShadow: "none",
      '&:hover': { borderColor: "#2563eb" }, // Tailwind blue-600
    }),
    multiValue: (base) => ({
      ...base,
      backgroundColor: "#e5e7eb",           // Tailwind gray-200
      borderRadius: "9999px",               // Fully rounded pill
      border: "1px solid #d1d5db",          // Tailwind gray-300
      paddingLeft: "6px",
      paddingRight: "6px",
    }),
    multiValueLabel: (base) => ({
      ...base,
      color: "#111827",                     // Tailwind gray-900
      fontWeight: "500",
    }),
    multiValueRemove: (base) => ({
      ...base,
      color: "#6b7280",                     // Tailwind gray-500
      cursor: "pointer",
      ':hover': {
        backgroundColor: "#ef4444",         // Tailwind red-500
        color: "white",
        borderRadius: "9999px",
      },
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isFocused ? "#2563eb" : "white",
      color: state.isFocused ? "white" : "#111827",
      cursor: "pointer",
      ':active': {
        backgroundColor: "#1d4ed8",         // Tailwind blue-700
      },
    }),
  }}
/>


            {/* Subject */}
            <Input placeholder="Subject" name="subject" />

            {/* Message */}
            <Textarea
              name="message"
              placeholder="Message"
              rows={6}
              className="h-48 focus:ring-0 focus:ring-offset-0 focus:outline-none"
            />

            {/* Footer */}
            <div className="flex justify-between items-center pt-2">
              <div className="flex gap-3 text-gray-600">
                <Image className="w-5 h-5 cursor-pointer" />
                <Paperclip className="w-5 h-5 cursor-pointer" />
                <Smile className="w-5 h-5 cursor-pointer" />
                <Calendar className="w-5 h-5 cursor-pointer" />
                <Trash2 className="w-5 h-5 cursor-pointer" />
              </div>
              <Button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white flex gap-2"
              >
                Send <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default ComposeEmail
