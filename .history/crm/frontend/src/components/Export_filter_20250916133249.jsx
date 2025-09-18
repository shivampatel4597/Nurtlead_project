import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { format } from "date-fns";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { leadExport } from "../redux/features/leadSlice";

const Export_filter = ({ setShowExportFilter, showExportFilter }) => {
  const dispatch = useDispatch();
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [loading, setLoading] = useState(false);

  const handleFetchData = async () => {
 const handleFetchData = async () => { console.log(status, priority, startDate, endDate);
  //  // let filters = { // status: status !== "All" ? status : undefined, // priority: priority !== "All" ? priority : undefined, // fromDate: dateRange.from ? format(dateRange.from, "yyyy-MM-dd") : undefined, // toDate: dateRange.to ? format(dateRange.to, "yyyy-MM-dd") : undefined, // }; // console.log(filters) // dispatch(leadExport(filters)); };
  // };

  return (
    <Dialog open={showExportFilter} onOpenChange={setShowExportFilter}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Export Leads</DialogTitle>
          <DialogDescription>
            Choose filters to narrow down your tasks.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">

          <div className="flex items-center justify-between">
         <div className="grid gap-2"> <Label>Status</Label>
            <Select onValueChange={setStatus} value={status}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Select status" /> 
                </SelectTrigger>
              <SelectContent>
                 <SelectItem value="All">All</SelectItem>
                <SelectItem value="active">ACTIVE</SelectItem>
                <SelectItem value="inactive">INACTIVE</SelectItem>
                 <SelectItem value="pending">PENDING</SelectItem> 
                 <SelectItem value="converted">CONVERTED</SelectItem>
                  </SelectContent>
                   </Select> </div> 

                          <div className="grid gap-2"> <Label>Status</Label>
     <Select value={priority} onValueChange={setPriority}>
                               <SelectTrigger className="w-40">
                                 <SelectValue placeholder="Filter by priority" />
                               </SelectTrigger>
                               <SelectContent>
                                 <SelectItem value="All">All</SelectItem>
                                 <SelectItem value="high">High</SelectItem>
                                 <SelectItem value="medium">Medium</SelectItem>
                                 <SelectItem value="low">Low</SelectItem>
                               </SelectContent>
                             </Select>
                          </div>
          </div>

 

                
          {/* Date pickers */}
          <div className="grid gap-2">
            <label className="text-sm font-medium">Start Date</label>
            <DatePicker
              selected={startDate}
              onChange={(date) => setStartDate(date)}
              placeholderText="Select start date"
              dateFormat="MMM dd, yyyy"

              className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:outline-none"
              calendarClassName="rounded-lg shadow-lg border border-gray-200"
            />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium">End Date</label>
            <DatePicker
              selected={endDate}
              onChange={(date) => setEndDate(date)}
              placeholderText="Select end date"
              dateFormat="MMM dd, yyyy"
              className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:outline-none"
              calendarClassName="rounded-lg shadow-lg border border-gray-200"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-2 pt-2">
            <Button
              onClick={handleFetchData}
              className="flex-1"
              disabled={loading}
            >
              {loading ? "Fetching..." : "Show Data"}
            </Button>
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => {
                setStartDate(null);
                setEndDate(null);
              }}
            >
              Reset
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default Export_filter;
