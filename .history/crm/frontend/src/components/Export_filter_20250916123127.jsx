import React, { useState } from "react";
import { CSVLink } from "react-csv";
import { useDispatch } from "react-redux";
import { format } from "date-fns";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Calendar as CalendarPicker } from "@/components/ui/calendar";

import { leadExport } from "../redux/features/leadSlice";

const Export_filter = ({ setShowExportFilter, showExportFilter }) => {
  const dispatch = useDispatch();
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [dateRange, setDateRange] = useState({ from: null, to: null });

  const [loading, setLoading] = useState(false);
  const [csvData, setCsvData] = useState([]);
  const [readyToDownload, setReadyToDownload] = useState(false);

  const handleFetchData = async () => {
    console.log(status, priority, dateRange);
    let filters = {
      status: status !== "All" ? status : undefined,
      priority: priority !== "All" ? priority : undefined,
      fromDate: dateRange.from ? format(dateRange.from, "yyyy-MM-dd") : undefined,
      toDate: dateRange.to ? format(dateRange.to, "yyyy-MM-dd") : undefined,
    };

    dispatch(leadExport(filters));
  };

  return (
    <Dialog open={showExportFilter} onOpenChange={setShowExportFilter}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Export Leads</DialogTitle>
          <DialogClose />
        </DialogHeader>

        <div className="space-y-4">
          {/* Status */}
          <div className="grid gap-2">
            <Label>Status</Label>
            <Select onValueChange={setStatus} value={status}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All</SelectItem>
                <SelectItem value="ACTIVE">ACTIVE</SelectItem>
                <SelectItem value="INACTIVE">INACTIVE</SelectItem>
                <SelectItem value="PENDING">PENDING</SelectItem>
                <SelectItem value="CONVERTED">CONVERTED</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Priority */}
          <div className="grid gap-2">
            <Label>Priority</Label>
            <Select onValueChange={setPriority} value={priority}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All</SelectItem>
                <SelectItem value="HIGH">HIGH</SelectItem>
                <SelectItem value="MEDIUM">MEDIUM</SelectItem>
                <SelectItem value="LOW">LOW</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Date Range using Calendar */}
          <div className="grid gap-2">
            <Label>Date Range</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-start">
                  {dateRange.from && dateRange.to
                    ? `${format(dateRange.from, "MMM dd, yyyy")} - ${format(
                        dateRange.to,
                        "MMM dd, yyyy"
                      )}`
                    : "Select date range"}
                </Button>
              </PopoverTrigger>
              <PopoverContent align="start" className="p-0">
                <CalendarPicker
                  mode="range"
                  selected={dateRange}
                  onSelect={setDateRange}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Buttons */}
          <div className="flex gap-2">
            <Button
              onClick={handleFetchData}
              className="flex-1"
              disabled={loading}
            >
              {loading ? "Fetching..." : "Show Data"}
            </Button>

            {readyToDownload && (
              <CSVLink data={csvData} filename="leads.csv" className="flex-1">
                <Button className="w-full" variant="success">
                  Download CSV
                </Button>
              </CSVLink>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default Export_filter;
