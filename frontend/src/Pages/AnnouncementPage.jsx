import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Search, Bell, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import {
  receiveAnnouncement,
  deleteAnnouncement,
} from "../redux/features/AnnouncementSlice";
import { format } from "date-fns";
const AnnouncementPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { announcements } = useSelector((state) => state.announcement);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all"); // default "all"

  // useEffect(() => {
  //   dispatch(receiveAnnouncement());
  // }, [dispatch]);

  // ✅ Filtering logic
  const filteredAnnouncements = announcements?.filter((announcement) => {
    const matchesSearch = announcement.title
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesType =
      filterType === "all" || announcement.type === filterType;

    return matchesSearch && matchesType;
  });

  const deleteAnnouncemen = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this announcement?"
    );
    if (confirmDelete) {
      try {
        await dispatch(deleteAnnouncement({ id }));
      } catch (err) {
        console.error("Failed to delete", err);
      }
    }
  };

  return (
    <div className="min-h-screen">
      {/* HEADER */}
      <div className="text-center py-10">
        <div className="flex justify-center mb-4">
          <Bell className="w-12 h-12" />
        </div>
        <h1 className="text-4xl font-bold">Company Announcements</h1>
        <p className="mt-2 text-l italic">
          Stay updated with the latest news, updates, and important information
          across the organization
        </p>
      </div>

      {/* SEARCH & FILTER */}
      <div className="p-4 rounded-lg max-w-5xl mx-auto flex flex-col md:flex-row gap-4 md:gap-6">
        {/* Search Box */}
        <div className="flex-1 flex items-center bg-white text-black rounded-lg px-3 py-2 border-1 shadow-md border-gray-200">
          <Search className="w-5 h-5 mr-2" />
          <input
            type="text"
            placeholder="Search announcements..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 outline-none"
          />
        </div>

        {/* Filter Dropdown */}
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-[180px] text-base shadow-md cursor-pointer">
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

        <button
          onClick={() => navigate("/announcement_form")}
          className="bg-purple-400 text-white shadow-md px-4 py-2 cursor-pointer rounded-lg"
        >
          Add New
        </button>
      </div>

      {/* ANNOUNCEMENTS LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 mt-8">
        {filteredAnnouncements && filteredAnnouncements.length > 0 ? (
          filteredAnnouncements.map((announcement) => (
            <div
              key={announcement._id}
              className="rounded-lg border p-6 shadow-md"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-700">
                  {announcement.title}
                </h2>
                <button
                  onClick={() => deleteAnnouncemen(announcement._id)}
                  className="p-1 shadow-md hover:bg-red-500 hover:text-white cursor-pointer rounded"
                >
                  <X />
                </button>
              </div>

              <p className="mt-4 text-gray-500">{announcement.description}</p>

              <div className="flex items-center justify-between">

     <div className="mt-4">
                <span className="text-xs px-3 py-1 rounded-full bg-purple-500 text-white">
                  {announcement.type}
                </span>
              </div>
              
              <div className="mt-4">
                <span className="italic text-gray-600 text-sm">Expiry:</span>
                
                <span className="text-xs px-3 py-1 rounded-full bg-red-500 text-white ml-2">
   {format(new Date(announcement.expiresAt), "dd MMMM yyyy")}

                </span>
              </div>
                </div>

         
            </div>
          ))
        ) : (
          <p className="text-center col-span-2 text-gray-500">
            No announcements found.
          </p>
        )}
      </div>
    </div>
  );
};

export default AnnouncementPage;
