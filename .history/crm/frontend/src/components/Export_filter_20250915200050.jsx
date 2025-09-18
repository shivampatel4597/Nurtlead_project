import React, { useState } from "react";
import { CSVLink } from "react-csv";
import { useDispatch } from "react-redux";
import { Calendar as CalendarIcon } from "lucide-react";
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
import { Calendar } from "@/components/ui/calendar";

import { leadExport } from "../redux/features/leadSlice";

const Export_filter = ({ setShowExportFilter, showExportFilter }) => {
  const dispatch = useDispatch();
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
const [fromDate, setFromDate] = useState<Date | undefined>();
const [toDate, setToDate] = useState<Date | undefined>();


  const [loading, setLoading] = useState(false);
  const [csvData, setCsvData] = useState([]);
  const [readyToDownload, setReadyToDownload] = useState(false);

  const handleFetchData = async () => {
    console.log(status, priority, fromDate, toDate);
    let filters = { 
      status: status !== "All" ? status : undefined,
      priority: priority !== "All" ? priority : undefined,
      fromDate: fromDate ? format(fromDate, "yyyy-MM-dd") : undefined,
      toDate: toDate ? format(toDate, "yyyy-MM-dd") : undefined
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
          <div className="grid grid-cols-2 gap-4">
            {/* From Date */}
            <div className="grid gap-2">
              <Label>Start Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {fromDate ? format(fromDate, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={fromDate}
                    onSelect={setFromDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* To Date */}
            <div className="grid gap-2">
              <Label>End Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {toDate ? format(toDate, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={toDate}
                    onSelect={setToDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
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
