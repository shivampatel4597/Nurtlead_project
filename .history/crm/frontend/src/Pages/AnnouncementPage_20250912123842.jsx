import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Search, Filter, Bell } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Navigate, useNavigate } from "react-router-dom";
import { receiveAnnouncement } from "../redux/features/AnnouncementSlice";
const announcementsData = [
  {
    id: 1,
    title: "Welcome to the New Announcement System!",
    date: "Jan 15, 2024",
    author: "Admin Team",
    type: "success",
    priority: "high",
    description:
      "We're excited to introduce our new announcement platform! Stay tuned for regular updates from HR, IT, and Management."
  },
  {
    id: 2,
    title: "System Maintenance This Weekend",
    date: "Jan 10, 2024",
    author: "IT Department",
    type: "warning",
    priority: "medium",
    description:
      "Please be aware that we have scheduled system maintenance for this weekend from 2:00 AM to 6:00 AM EST."
  }
];

const AnnouncementPage = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
const { announcements } = useSelector((state) => state.announcement);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [showRightSide, setShowRightSide] = useState(true);


useEffect(()=>{
dispatch(receiveAnnouncement())
, [dispatch]})

  const filteredAnnouncements = announcementsData.filter((announcement) => {
    const matchesSearch = announcement.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesType =
      filterType === "All" || announcement.type === filterType;
    return matchesSearch && matchesType;
  });



  return (
<>

     

  <div className="min-h-screen bg-gradient-to-r from-blue-200 to-blue-500 text-white">
      {/* HEADER */}

      {announcements && announcements((announcement, index)=>
      
      {
        
      }
      
      )}
      <div className="text-center py-10">
        <div className="flex justify-center mb-4">
          <Bell className="w-12 h-12" />
        </div>
        <h1 className="text-4xl font-bold">Company Announcements</h1>
        <p className="mt-2 text-lg">
          Stay updated with the latest news, updates, and important information
          across the organization
        </p>
      </div>

      {/* SEARCH & FILTER */}
      <div className=" p-4 rounded-lg max-w-5xl mx-auto flex flex-col md:flex-row gap-4 md:gap-6">
        <div className="flex-1 flex items-center bg-white text-black rounded-lg px-3 py-2">
          <Search className="w-5 h-5 mr-2" />
          <input
            type="text"
            placeholder="Search announcements..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 outline-none"
          />
        </div>
        {/* <select
          className="px-4 py-2 rounded-lg text-black"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="All">All Types</option>
          <option value="success">Success</option>
          <option value="warning">Warning</option>
        </select> */}

        <Select>
  <SelectTrigger className="w-[150px]  text-base shadow-md cursor-pointer">
    <SelectValue placeholder="Types" />
  </SelectTrigger>
  <SelectContent>
     <SelectItem value="all">All</SelectItem>
      <SelectItem value="updates">Feature Updates</SelectItem>
    <SelectItem value="offer/discount">Offers/Discount</SelectItem>
    <SelectItem value="referral">Referral</SelectItem>
    <SelectItem value="downtime">Downtime/Maintenance</SelectItem>
       <SelectItem value="greetings">Greetings</SelectItem>
  </SelectContent>
</Select>
        <button onClick={()=>navigate('/announcement_form')} className="bg-blue-400 shadow-md px-4 py-2 cursor-pointer rounded-lg">
       Add New
        </button>
      </div>

      {/* ANNOUNCEMENTS LIST */}
      <div className="max-w-5xl mx-auto mt-8 space-y-6">
        {filteredAnnouncements.map((announcement) => (
          <div
            key={announcement.id}
            className={`rounded-lg border p-6 ${
              announcement.type === "success"
                ? "border-green-500 bg-green-900 bg-opacity-20"
                : "border-yellow-500 bg-yellow-900 bg-opacity-20"
            }`}
          >
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">{announcement.title}</h2>
              <span
                className={`px-3 py-1 rounded-full text-sm ${
                  announcement.type === "success"
                    ? "bg-green-500 text-black"
                    : "bg-yellow-500 text-black"
                }`}
              >
                {announcement.type === "success" ? "Success" : "Warning"}
              </span>
            </div>

            <div className="flex items-center text-sm mt-2 opacity-80">
              <span className="mr-4">{announcement.date}</span>
              <span>By {announcement.author}</span>
            </div>

            <p className="mt-4 text-gray-200">{announcement.description}</p>

            <div className="mt-4">
              <span
                className={`text-xs px-3 py-1 rounded-full ${
                  announcement.priority === "high"
                    ? "bg-red-600 text-white"
                    : "bg-yellow-500 text-black"
                }`}
              >
                {announcement.priority} priority
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>


</>
  
  );
};

export default AnnouncementPage;
