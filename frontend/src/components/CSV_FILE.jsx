import React, { useRef, useState } from "react";
import { FileDown, ArrowDownToLine, UploadCloud } from "lucide-react";
import { useDispatch } from "react-redux";
import { csvUpload} from "../redux/features/leadSlice";
import { Manual_csvUpload } from "../redux/features/ManualLeadSlice";
import { toast } from "react-toastify";
import { LoaderCircle } from "lucide-react";
import parseAndFilterDuplicates from "../../config/ParseCsvduplicate";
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
  // const [templateDownloaded, setTemplateDownloaded] = useState(true);

  const handleInputClick = () => {
   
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
  setLoading(true);

  if (!file) return;

  try {
    // ✅ FRONTEND DUPLICATE FILTER
    const {
          uniqueRows,
          duplicateRows,
          uniqueCsv,
          duplicateCsv
        } =
      await parseAndFilterDuplicates(file);
      console.log(uniqueCsv)
// console.log("unque rows", uniqueRows)
// console.log("duplicate", duplicateRows)
    if (uniqueRows.length === 0) {
      toast.error("No valid unique rows found in CSV");
      setLoading(false);
      return;
    }



    let res;

    if (idType === "workflow") {
      res = await dispatch(
        csvUpload({
          csvfile: uniqueCsv, // ✅ send clean data
          workflowId: selectedCategory.id,
        })
      ).unwrap();
    } else {
      res = await dispatch(
        Manual_csvUpload({
          csvfile: uniqueCsv, // ✅ send clean data
          manualLeadCategoryId: selectedCategory.id,
        })
      ).unwrap();
    }

    setFile(null);
    setShowImportBox(false);
    setTemplateDownloaded(false);
    setLoading(false);

    toast.success(
      `✅ Uploaded ${res?.result?.createdLeads.count} leads | ⚠️ ${res.result.duplicateLeads} duplicates skipped`
    );
  } catch (err) {
    setLoading(false)
   if(err?.type === "INVALID_HEADERS"){ 
    toast.error("Invalid CSV format (Download Template)")
    return
   }
    toast.error("❌ Failed to upload CSV file!");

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
            className="flex flex-col items-center justify-center gap-2 p-6 rounded-lg border-2 transition-all duration-300 
             
                border-dashed border-blue-400 hover:border-blue-500 bg-blue-50 cursor-pointer
                
            "
          >
            <UploadCloud className="w-8 h-8 text-gray-500" />
            {file ? (
              <p className="text-gray-700 text-sm font-medium truncate max-w-xs">
                {file.name}
              </p>
            ) : (
              <p
                className="text-sm 
                 text-gray-500
              "
              >
         
                   Click to select CSV file
          
              </p>
            )}
          </div>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleChange}
            className="hidden"
           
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
              !file
                  ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                  : "bg-blue-500 text-white hover:bg-blue-600"
              }`}
              disabled={ !file}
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
