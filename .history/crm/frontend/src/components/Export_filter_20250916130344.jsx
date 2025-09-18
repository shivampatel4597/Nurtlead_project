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

import { leadExport } from "../redux/features/leadSlice";

const Export_filter = ({ setShowExportFilter, showExportFilter }) => {
  const dispatch = useDispatch();
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [loading, setLoading] = useState(false);

  const handleFetchData = async () => {
    console.log(status, priority, startDate, endDate);
    // dispatch(leadExport(filters));
  };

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

          <div className="space-y-4"> {/* Status */} {/* <div className="grid gap-2"> <Label>Status</Label> <Select onValueChange={setStatus} value={status}> <SelectTrigger className="w-full"> <SelectValue placeholder="Select status" /> </SelectTrigger> <SelectContent> <SelectItem value="All">All</SelectItem> <SelectItem value="ACTIVE">ACTIVE</SelectItem> <SelectItem value="INACTIVE">INACTIVE</SelectItem> <SelectItem value="PENDING">PENDING</SelectItem> <SelectItem value="CONVERTED">CONVERTED</SelectItem> </SelectContent> </Select> </div> */} {/* Priority */} {/* <div className="grid gap-2"> <Label>Priority</Label> <Select onValueChange={setPriority} value={priority}> <SelectTrigger className="w-full"> <SelectValue placeholder="Select priority" /> </SelectTrigger> <SelectContent> <SelectItem value="All">All</SelectItem> <SelectItem value="HIGH">HIGH</SelectItem> <SelectItem value="MEDIUM">MEDIUM</SelectItem> <SelectItem value="LOW">LOW</SelectItem> </SelectContent> </Select> </div> */}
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
