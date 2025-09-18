import React, { useState } from "react";
import { CSVLink } from "react-csv";
import axios from "axios";
import { X } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { leadExport } from "../redux/features/leadSlice";
import { useDispatch } from "react-redux";
const Export_filter = ({ setShowExportFilter, showExportFilter }) => {
  const dispatch = useDispatch()
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [csvData, setCsvData] = useState([]);
  const [readyToDownload, setReadyToDownload] = useState(false);

  const handleFetchData = async () => {
    console.log(status, priority, fromDate,toDate )
      let filters = { status, priority, fromDate, toDate }
    dispatch(leadExport(filters))
    // try {
    //   setLoading(true);
    //   const response = await axios.get("/api/leads", {
    //     params: { status, priority, fromDate, toDate },
    //   });
    //   setCsvData(response.data);
    //   setReadyToDownload(true);
    //   setLoading(false);
    // } catch (error) {
    //   console.error("Error fetching leads:", error);
    //   setLoading(false);
    // }
  };

  return (
    <Dialog open={showExportFilter} onOpenChange={setShowExportFilter}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Export Leads</DialogTitle>
          <DialogClose asChild>
         
          </DialogClose>
        </DialogHeader>

        <div className="space-y-4">
          {/* Status */}
          <div className="grid gap-2">
            <Label>Status</Label>
            <Select  onValueChange={setStatus} value={status}>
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

          {/* Date Range */}
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>From</Label>
              <Input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label>To</Label>
              <Input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
              />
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
              <CSVLink
                data={csvData}
                filename="leads.csv"
                className="flex-1"
              >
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
