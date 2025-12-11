import React, { useRef, useState } from "react";
import { FileDown, ArrowDownToLine, UploadCloud } from "lucide-react";
import { useDispatch } from "react-redux";
import { csvUpload} from "../redux/features/leadSlice";
import { Manual_csvUpload } from "../redux/features/ManualLeadSlice";
import { toast } from "react-toastify";
import { LoaderCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";

const CSV_FILE = ({ setShowImportBox, selectedCategory , idType }) => {
 
  const dispatch = useDispatch();
    const [loading, setLoading] = React.useState(false)
  const fileInputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [templateDownloaded, setTemplateDownloaded] = useState(false);

  const handleInputClick = () => {
    if (!templateDownloaded) return; // prevent selection until template is downloaded
    if (fileInputRef.current) {
      fileInputRef.current.value = null;
      fileInputRef.current.click();
    }
  };

  const handleChange = (e) => {
    setFile(e.target.files[0]);
  };

const handleSubmit = async (e) => {
  e.preventDefault();
   setLoading(true)
  if (!file) return;

  if(idType === "workflow")
  try {
    const res = await dispatch(
      csvUpload({ csvfile: file, workflowId: selectedCategory.id })
    ).unwrap();

    // await dispatch(fetchLeads()).unwrap();

    setFile(null);
    setLoading(false)
    setShowImportBox(false);
    setTemplateDownloaded(false);

    // ✅ Success toast with details
toast.success(
  <div className="flex flex-col items-center gap-1">
    <p className="font-bold text-lg">✅ {res.result.message}</p>
    <p className="text-sm">🟢 New Leads: {res.result.newLeads.count || 0}</p>
    {res.result.duplicateLeads?.length > 0 && (
      <p className="text-sm">⚠️ Duplicates: {res.result.duplicateLeads.length}</p>
    )}
  </div>,
  {
    autoClose: 7000,
    position: "top-center",
    icon: false, // we already have icons in content ✅
  }
);

  } catch (err) {
    console.error(err);
    toast.error("❌ Failed to upload CSV file!");
  }else{
     try {
    const res = await dispatch(
      Manual_csvUpload({ csvfile: file, manualLeadCategoryId: selectedCategory.id })
    ).unwrap();

    

    setFile(null);
    setLoading(false)
    setShowImportBox(false);
    setTemplateDownloaded(false);

    // ✅ Success toast with details
toast.success(
  <div className="flex flex-col items-center gap-1">
    <p className="font-bold text-lg">✅ {res.result.message}</p>
    <p className="text-sm">🟢 New Leads: {res.result.newLeads.count || 0}</p>
    {res.result.duplicateLeads?.length > 0 && (
      <p className="text-sm">⚠️ Duplicates: {res.result.duplicateLeads.length}</p>
    )}
  </div>,
  {
    autoClose: 7000,
    position: "top-center",
    icon: false, // we already have icons in content ✅
  }
);

  } catch (err) {
    console.error(err);
    toast.error("❌ Failed to upload CSV file!");
  }
  }
};

  const handleDownloadTemplate = () => {
    const headers = ["name", "email", "phone",];
    const csvContent =
      "data:text/csv;charset=utf-8," + headers.join(",") + "\n";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "lead_template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTemplateDownloaded(true); // allow user to select file
  };

  return (
    <Dialog open={true} onOpenChange={() => setShowImportBox(false)}>
      <DialogContent className="w-full max-w-md rounded-2xl shadow-xl bg-white p-6">
        {/* Header */}
        <DialogHeader className="border-b pb-4 mb-4">
          <DialogTitle className="text-xl font-semibold text-gray-800">
            Import CSV
          </DialogTitle>
          <p className="text-sm text-gray-500">
            Upload your leads using the provided CSV format.
          </p>
        </DialogHeader>

        {/* Sample Download */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-base font-medium text-gray-600">Need a sample?</p>
          <button
            onClick={handleDownloadTemplate}
            className="cursor-pointer px-3 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white text-sm flex items-center gap-2 transition-all duration-300"
          >
            <ArrowDownToLine size={16} /> Download
          </button>
        </div>

        {/* File Upload */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div
            onClick={handleInputClick}
            className={`flex flex-col items-center justify-center gap-2 p-6 rounded-lg border-2 transition-all duration-300 ${
              templateDownloaded
                ? "border-dashed border-blue-400 hover:border-blue-500 bg-blue-50 cursor-pointer"
                : "border-gray-300 bg-gray-100 cursor-not-allowed"
            }`}
          >
            <UploadCloud className="w-8 h-8 text-gray-500" />
            {file ? (
              <p className="text-gray-700 text-sm font-medium truncate max-w-xs">
                {file.name}
              </p>
            ) : (
              <p
                className={`text-sm ${
                  templateDownloaded ? "text-gray-500" : "text-gray-400"
                }`}
              >
                {templateDownloaded
                  ? "Click to select CSV file"
                  : "Download template first"}
              </p>
            )}
          </div>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleChange}
            className="hidden"
            disabled={!templateDownloaded}
          />

          {/* Footer Buttons */}
          <DialogFooter className="flex justify-end gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={() => setShowImportBox(false)}
              className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 font-medium transition-all duration-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                !templateDownloaded || !file
                  ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                  : "bg-blue-500 text-white hover:bg-blue-600"
              }`}
              disabled={!templateDownloaded || !file}
            >
          {loading ? <LoaderCircle className='animate-spin' /> : 'Submit'}
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CSV_FILE;
