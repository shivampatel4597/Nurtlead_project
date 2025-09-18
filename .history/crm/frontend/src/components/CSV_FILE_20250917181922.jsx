import React, { useRef, useState } from "react";
import { FileDown, ArrowDownToLine  } from "lucide-react";
import { useDispatch } from "react-redux";
import { csvUpload, fetchLeads } from "../redux/features/leadSlice";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";

const CSV_FILE = ({ setShowImportBox }) => {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [templateDownloaded, setTemplateDownloaded] = useState(false);

  const handleInputClick = () => {
    if (!templateDownloaded) return; // prevent file selection until template is downloaded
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
    if (!file) return;
    try {
      await dispatch(csvUpload(file)).unwrap();
      await dispatch(fetchLeads()).unwrap();
      setFile(null);
      setShowImportBox(false);
      setTemplateDownloaded(false); // reset
    } catch (err) {
      console.error(err);
    }
  };

  const handleDownloadTemplate = () => {
    const headers = ["Name", "Email", "Phone", "Status", "Priority", "Note"];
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
      <DialogContent className="w-full max-w-sm">
        <DialogHeader>
          <DialogTitle>Import CSV</DialogTitle>
        </DialogHeader>
        <div className="flex items-center gap-8">
          <p className="text-base text-blue-500">Need Sample?</p>
          <button className=" border-1 p-2 rounded-md bg-green-500  text-white flex items-center"><ArrowDownToLine size={16}/> <span className="ml-2 text-sm">Download</span></button>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
          <label className="font-semibold">Choose file:</label>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleChange}
            className="hidden"
            disabled={!templateDownloaded} // disable until template downloaded
          />
          <div
            onClick={handleInputClick}
            className={`flex flex-col items-center justify-center p-4 border-2 rounded-md cursor-pointer ${
              templateDownloaded
                ? "border-gray-300"
                : "border-gray-400 bg-gray-100 cursor-not-allowed"
            }`}
          >
            <FileDown />
            {file ? (
              <p className="text-gray-700 truncate text-xs mt-1">{file.name}</p>
            ) : (
              <p className="text-gray-400 mt-1">
                {templateDownloaded
                  ? "No file chosen"
                  : "Download template first"}
              </p>
            )}
          </div>

          {/* Download Template Button */}
          <button
            type="button"
            onClick={handleDownloadTemplate}
            className="px-3 py-1 font-bold rounded-md bg-gray-200 hover:bg-gray-300 cursor-pointer"
          >
            Download CSV Template
          </button>

          <DialogFooter className="justify-end space-x-2">
            <button
              type="button"
              onClick={() => setShowImportBox(false)}
              className="px-3 py-1 rounded-md border font-bold text-white bg-red-500 hover:bg-red-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1 font-bold rounded-md bg-blue-500 text-white hover:bg-blue-600"
              disabled={!templateDownloaded || !file} // cannot submit without template or file
            >
              Submit
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CSV_FILE;
