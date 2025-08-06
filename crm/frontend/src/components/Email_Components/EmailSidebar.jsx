import React from "react";
import { emailMenuItems } from "../../config/emailConfig";
const EmailSidebar = () => {
  return (
    <div className="p-4 w-full max-w-xs border-1 rounded-md bg-gray-800">
      <h2 className="text-lg text-white font-semibold mb-4">Emails</h2>

      <ul className="space-y-2">
        {emailMenuItems.map((item, index) => {
          const Icon = item.icon;
          const isInbox = item.label === "Inbox";
          const countDisplay = item.count.toString()
         const label = item.label
          return (
            <li
              key={index}
              className="flex items-center justify-between px-3 py-2 rounded-md hover:bg-gray-700 cursor-pointer
               
              "
            >
              <div className="flex items-center space-x-3 ">
                <Icon className="w-4 h-4 text-white" />
                <span className="text-md text-white ">{label}</span>
              </div>

              <span
                className="text-sm font-semibold text-white
             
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
