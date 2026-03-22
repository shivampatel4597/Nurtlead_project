// components/AddMultipleColumnsForm.jsx
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, X } from "lucide-react";
import { useDispatch } from "react-redux";
import { createColumns } from "../redux/features/leadSlice";
import { createManualLeadColumns } from "../redux/features/ManualLeadCategoryslice";
import { Loader2 } from "lucide-react";
import { fetchWorkflows } from "../redux/features/Workflow_Slice";
import { fetchManual_LeadCategory } from "../redux/features/ManualLeadCategoryslice";

const Add_columns = ({ selectedWorkflow, colType }) => {
// console.log(selectedWorkflow)

  const [open, setOpen] = useState(false);
  const [columns, setColumns] = useState([""]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  // ➕ Add new column input
  const addColumnRow = () => {
    setColumns((prev) => [...prev, ""]);
  };

  // ✏️ Update column name
  const updateColumnRow = (index, value) => {
    setColumns((prev) => prev.map((col, i) => (i === index ? value : col)));
  };

  // ❌ Remove column input
  const removeColumnRow = (index) => {
    setColumns((prev) => prev.filter((_, i) => i !== index));
  };

  // 🚀 Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (columns.some((col) => !col.trim())) {
      setError("All column names are required.");
      return;
    }

    const uniqueColumns = new Set(columns.map((col) => col.trim().toLowerCase()));
    if (uniqueColumns.size !== columns.length) {
      setError("Duplicate column names are not allowed.");
      return;
    }


    // check weather adding columns for workflow or for manual lead category

    if (colType == "Workflow Lead") {
      const existingDbColumns = selectedWorkflow?.leadFieldMappingConfig?.fields?.some((col) => (
        uniqueColumns.has(col.toLowerCase())
      ))

      if (existingDbColumns) {
        setError("One or more column names already exist in the database.");
        return;
      }


      try {
        setIsSubmitting(true);
        const res = await dispatch(
          createColumns({ workflowId: selectedWorkflow?.id, columnDetails: Array.from(uniqueColumns) })
        ).unwrap();
        await dispatch(fetchWorkflows())

        setOpen(false);
        setColumns([""]);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setIsSubmitting(false);
      }
    } else {
      const existingDbColumns = selectedWorkflow?.manualLeadsFieldMappingConfig?.fields.some((col) => (
        uniqueColumns.has(col.toLowerCase())
      ))

      if (existingDbColumns) {
        setError("One or more column names already exist in the database.");
        return;
      }


      try {
        setIsSubmitting(true);
        const res = await dispatch(
          createManualLeadColumns({ manualLeadCategoryId: selectedWorkflow?.id, columnDetails: Array.from(uniqueColumns) })
        ).unwrap();
        await dispatch(fetchManual_LeadCategory())

        setOpen(false);
        setColumns([""]);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setIsSubmitting(false);
      }
    }






  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="none"
          className="w-[100%] flex items-center bg-blue-500 text-white rounded-sm shadow-md shadow-gray-500"
        >
          <Plus className="w-5 h-5 mr-2" />
          {`Add Columns `}
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-sans">{`Add Columns ${colType}`}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {columns.map((col, index) => (
            <div key={index} className="flex items-end gap-2">
              <div className="flex-1 space-y-2">
                <Label htmlFor={`col-${index}`} className="text-sm">
                  Column Name
                </Label>
                <Input
                  id={`col-${index}`}
                  value={col}
                  onChange={(e) => updateColumnRow(index, e.target.value)}
                  placeholder="e.g., email"
                />
              </div>
              {columns.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => removeColumnRow(index)}
                  className="p-2"
                >
                  <X className="w-4 h-4 text-red-500" />
                </Button>
              )}
            </div>
          ))}

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <Button
            type="button"
            variant="outline"
            onClick={addColumnRow}
            className="w-full"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Another Column
          </Button>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-500 text-white"
          >
            {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin text-white" /> : "Submit Columns"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default Add_columns;
