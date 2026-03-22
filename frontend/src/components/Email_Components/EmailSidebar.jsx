import React from "react";
import { emailMenuItems } from "../../config/emailConfig";
import { SquarePen } from "lucide-react";
const EmailSidebar = ({isComposeOpen , setIsComposeOpen, bulkIsOpen, setBulkIsOpen}) => {
  return (
    <div className="p-4 w-full max-w-xs border-1 rounded-md bg-white ">
      <div className="flex items-start gap-4 ">
           <img
        className="w-11 h-11 rounded-full cursor-pointer"
        src="https://lh3.googleusercontent.com/a/ACg8ocIY9oEyvbOdtxioPkSNA-km2ilrK_cxko3RZmfQErY0AV2KiQ31=s96-c"
        alt="User profile"
      />
     
        <div className="text-black ">
        <p className="font-semibold text-black hover:text-red-500">Shivam</p>
        <p className="text-gray-500">shivam@gmail.com</p>
        </div>

      
      </div>
        <button onClick={()=> setIsComposeOpen(!isComposeOpen)} className="w-full flex items-center justify-center font-semibold gap-2 bg-red-500 text-white px-2 py-1 mt-6 border rounded-sm"><SquarePen size={16} className=""/>Compose</button>
           <button onClick={()=> setBulkIsOpen(!bulkIsOpen)} className="w-full flex items-center justify-center font-semibold gap-2 bg-red-500 text-white px-2 py-1 mt-6 border rounded-sm"><SquarePen size={16} className=""/>Send Bulk Email</button>
      <h2 className="text-lg text-black font-semibold my-4">Emails</h2>

      <ul className="border-1 space-y-2">
        {emailMenuItems.map((item, index) => {
          const Icon = item.icon;
          const isInbox = item.label === "Inbox";
          const countDisplay = item.count.toString()
         const label = item.label
          return (
            <li
              key={index}
              className="group  flex items-center justify-between px-3 py-2 rounded-md  cursor-pointer
               
              "
            >
              <div className="flex items-center space-x-3 ">
                <Icon className="w-4 h-4 text-black group-hover:text-red-500" />
                <span className="text-sm font-medium text-black  group-hover:text-red-500 ">{label}</span>
              </div>

              <span
                className="text-sm font-bold text-black  group-hover:text-red-500
             
                   "
              >
                {countDisplay}
              </span>
            </li>
          );
        })}
      </ul>

      <button className="mt-4 text-sm text-gray-500 hover:underline">
        Show More
      </button>
    </div>
  );
};

export default EmailSidebar;
