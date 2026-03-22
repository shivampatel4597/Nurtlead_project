'use client';

import {
  Dialog,

  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  X,
  Maximize2,
  Paperclip,
  Image,
  Smile,
  Calendar,
  Trash2,
  Send,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { EmailUserGroup } from "./EmailUserGroup";
import React,{ useState } from "react";
const BulkEmailCompose = ({bulkIsOpen, setBulkIsOpen}) =>{

  const [userGroup,setUserGroup] = React.useState("")
  const [tag, setTag] = React.useState("")

const handleEmail = (e)=>{
  e.preventDefault()
  const formData = new FormData(e.target)
  const data = Object.fromEntries(formData.entries())
  const finalMessage = {...data, [tag]:tag, [userGroup]:userGroup}
  console.log(finalMessage)
}

  return (
    <Dialog open={bulkIsOpen} onOpenChange={setBulkIsOpen}>
      

      <DialogContent
className={cn(
    "fixed top-[5%] left-1/2 -translate-x-1/2 translate-y-0",
    "w-[95%] sm:w-[70%] md:w-[50%] lg:w-[40%] xl:w-[35%]",
    "rounded-md border bg-white shadow-lg z-50",
    "animate-in slide-in-from-right duration-300",
    "[&>button]:hidden"
  )}
      >
        {/* Header */}
        <form onSubmit={handleEmail}>
   <div className=" bg-red-500 text-white px-3  mt-3 py-2 flex justify-between items-center mb-6 rounded-sm">
          <DialogHeader>
            <DialogTitle className=" text-white text-sm font-normal p-0 m-0">Compose Bulk Email</DialogTitle>
          </DialogHeader>
          <div className="flex items-center gap-3">
            <Maximize2 className="w-4 h-4 cursor-pointer" />
            <DialogClose asChild>
              <X className="w-4 h-4 cursor-pointer" />
            </DialogClose>
          </div>
        </div>

        {/* Body */}
        <div className="w-sm  space-y-4">
       

{/* for select usertype and tag */}
           <div className="w-full  flex items-center gap-6 ">
             <div>
               <Select value={userGroup} onValueChange={setUserGroup}>
                 <SelectTrigger className="w-full">
                   <SelectValue placeholder="Select a user" />
                 </SelectTrigger>
                 <SelectContent>
                   <SelectGroup>
                     <SelectLabel>Users</SelectLabel>
                     <SelectItem value="submissions">Submissions</SelectItem>
                     <SelectItem value="customers">Customers</SelectItem>
                      <SelectItem value="leads">Leads</SelectItem>
                   </SelectGroup>
                 </SelectContent>
               </Select>
               </div>
                 <div>
               <Select value={tag} onValueChange={setTag}>
                 <SelectTrigger className="w-full">
                   <SelectValue placeholder="Select a tag" />
                 </SelectTrigger>
                 <SelectContent>
                   <SelectGroup>
                     <SelectLabel>Tag Type</SelectLabel>
                     <SelectItem value="submissions">Submissions</SelectItem>
                     <SelectItem value="customers">Customers</SelectItem>
                      <SelectItem value="leads">Leads</SelectItem>
                   </SelectGroup>
                 </SelectContent>
               </Select>
               </div>
               </div>

          {/* Subject */}
          <Input placeholder="Subject" name="subject"/>

          {/* Message */}
          <Textarea name="message" placeholder="Message" rows={6}  className="h-48 focus:ring-0 focus:ring-offset-0 focus:outline-none"/>

          {/* Footer */}
          <div className="flex justify-between items-center pt-2 ">
            <div className="flex gap-3 text-gray-600">
              <Image className="w-5 h-5 cursor-pointer" />
              <Paperclip className="w-5 h-5 cursor-pointer" />
              <Smile className="w-5 h-5 cursor-pointer" />
              <Calendar className="w-5 h-5 cursor-pointer" />
              <Trash2 className="w-5 h-5 cursor-pointer" />
            </div>
            <Button type="submit" className="bg-red-600 hover:bg-red-700 text-white flex gap-2">
              Send <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
        </form>
     
      </DialogContent>
    </Dialog>
  );
}

export default BulkEmailCompose