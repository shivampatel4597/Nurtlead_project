import React, { useRef, useState, useEffect } from "react";
import { ArrowDownToLine, UploadCloud, LoaderCircle } from "lucide-react";
import { toast } from "react-toastify";
import { useSelector, useDispatch } from "react-redux";

import { csvUpload } from "../redux/features/leadSlice";
import { Manual_csvUpload } from "../redux/features/ManualLeadSlice";
import { fetchUsers } from "../redux/features/userSlice";

import parseAndFilterDuplicates from "../../config/ParseCsvduplicate";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";

const CSV_FILE = ({ setShowImportBox, selectedCategory, idType }) => {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user.users);

  const fileInputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [parsedCsv, setParsedCsv] = useState(null);
  const [leads, setLeads] = useState(0);
  const [loading, setLoading] = useState(false);
  const [selectedUserIds, setSelectedUserIds] = useState([]);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleSelectUser = (userId) => {
    setSelectedUserIds((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId]
    );
  };

  const handleInputClick = () => {
    fileInputRef.current?.click();
  };

  const handleChange = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    try {
      const parsed = await parseAndFilterDuplicates(selectedFile);

      if (parsed.uniqueRows.length === 0) {
        toast.error("No valid unique rows found in CSV");
        return;
      }

      setFile(selectedFile);
      setParsedCsv(parsed);
      setLeads(parsed.uniqueRows.length);
    } catch (err) {
      toast.error("Failed to read CSV file");
    }
  };

  /* 🔥 Lead distribution logic */
  const getLeadDistribution = () => {
    if (!leads || selectedUserIds.length === 0) return {};

    const base = Math.floor(leads / selectedUserIds.length);
    let remainder = leads % selectedUserIds.length;

    const distribution = {};

    selectedUserIds.forEach((userId) => {
      distribution[userId] = base + (remainder > 0 ? 1 : 0);
      if (remainder > 0) remainder--;
    });

    return distribution;
  };

  const leadDistribution = getLeadDistribution();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file || !parsedCsv) return;

    setLoading(true);

    try {
      const { uniqueCsv } = parsedCsv;
      let res;

      if (idType === "workflow") {
        res = await dispatch(
          csvUpload({
            csvfile: uniqueCsv,
            workflowId: selectedCategory.id,
            assignedUserIds: selectedUserIds,
          })
        ).unwrap();
      } else {
        res = await dispatch(
          Manual_csvUpload({
            csvfile: uniqueCsv,
            manualLeadCategoryId: selectedCategory.id,
            assignedUserIds: selectedUserIds,
          })
        ).unwrap();
      }

  toast.success(
      `✅ Uploaded ${res?.result?.createdLeads.count} leads | ⚠️ ${res.result.duplicateLeads.length} duplicates skipped`
    );


      setShowImportBox(false);
    } catch (err) {
      toast.error("❌ Failed to upload CSV file");
    } finally {
      setLoading(false);
      setFile(null);
      setParsedCsv(null);
      setLeads(0);
      setSelectedUserIds([]);
    }
  };

  const handleDownloadTemplate = () => {
    const headers = ["name", "email", "phone"];
    const csvContent =
      "data:text/csv;charset=utf-8," + headers.join(",") + "\n";

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "lead_template.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Dialog open onOpenChange={() => setShowImportBox(false)}>
      <DialogContent className="max-w-md h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Import CSV</DialogTitle>
          <p className="text-sm text-gray-500">
            Upload leads using the CSV template.
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Download Template */}
          <div className="flex justify-between items-center">
            <p className="text-sm">Need a sample?</p>
            <button
              type="button"
              onClick={handleDownloadTemplate}
              className="flex items-center gap-2 text-sm bg-green-500 text-white px-3 py-2 rounded"
            >
              <ArrowDownToLine size={16} /> Download
            </button>
          </div>

          {/* Hidden input */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleChange}
            className="hidden"
          />

          <p className="text-sm font-medium">Total leads: {leads}</p>

          {/* Upload Box */}
          <div
            onClick={handleInputClick}
            className="border-2 border-dashed p-6 rounded-lg text-center cursor-pointer bg-blue-50"
          >
            <UploadCloud className="mx-auto mb-2" />
            {file ? <p>{file.name}</p> : <p>Click to select CSV file</p>}
          </div>

          {/* User Selection with Lead Count */}
          <ScrollArea className="h-40 border rounded">
            {users.map((user) => {
              const assignedLeads = leadDistribution[user.id] || 0;
              const isSelected = selectedUserIds.includes(user.id);

              return (
                <div
                  key={user.id || user._id}
                  className="flex items-center justify-between p-2 hover:bg-gray-50"
                >
                  <div className="flex items-center gap-3">
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={() => handleSelectUser(user.id)}
                    />

                    <Avatar>
                      <AvatarImage src={user?.details?.image} />
                      <AvatarFallback>
                        {user?.details?.name?.[0] || "U"}
                      </AvatarFallback>
                    </Avatar>

                    <div>
                      <p className="text-sm font-medium">
                        {user?.details?.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {user?.details?.email}
                      </p>
                    </div>
                  </div>

                  {isSelected && (
                    <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                      {assignedLeads} leads
                    </span>
                  )}
                </div>
              );
            })}
          </ScrollArea>

          {/* Footer */}
          <DialogFooter>
            <button
              type="button"
              onClick={() => setShowImportBox(false)}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!file || loading}
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              {loading ? <LoaderCircle className="animate-spin" /> : "Submit"}
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CSV_FILE;
