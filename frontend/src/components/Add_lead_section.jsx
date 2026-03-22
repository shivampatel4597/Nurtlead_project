import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { createWorkflow } from "../redux/features/Workflow_Slice";
import { createManual_LeadCategory } from "../redux/features/Manual_lead_slice";
import { useDispatch } from "react-redux";

export default function Add_lead_section() {
  const dispatch = useDispatch()
  const [newWorkflowName, setNewWorkflowName] = useState("");
  const [categoryName, setCategoryName] = useState("");

  const handleWorkflowSubmit = () => {

    dispatch(createWorkflow(newWorkflowName))
  };

  const handleCategorySubmit = () => {
    console.log("Manual Category API Payload:", categoryName);
    dispatch(createManual_LeadCategory(categoryName))
  };


  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="rounded-sm px-4 bg-green-500 text-white hover:bg-green-600">
          Add section
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-lg">


        <Tabs defaultValue="workflow" className="w-full mt-4">
          <TabsList className="grid grid-cols-2 w-full">
            <TabsTrigger
              value="workflow"
              className="transition-colors data-[state=active]:bg-blue-500 data-[state=active]:text-white"
            >
              Workflow Lead
            </TabsTrigger>

            <TabsTrigger
              value="category"
              className="transition-colors data-[state=active]:bg-blue-500 data-[state=active]:text-white"
            >
              Manual Category
            </TabsTrigger>
          </TabsList>

          {/* ✅ WORKFLOW TAB – Only input field */}
          <TabsContent value="workflow" className="mt-4 space-y-4">
            <div className="space-y-2">
              <Label>Create New Workflow</Label>
              <Input
                placeholder="Enter new workflow name"
                value={newWorkflowName}
                onChange={(e) => setNewWorkflowName(e.target.value)}
              />
            </div>

            <Button
              className="w-full mt-4"
              onClick={handleWorkflowSubmit}
              disabled={!newWorkflowName}
            >
              Submit
            </Button>
          </TabsContent>

          {/* ✅ CATEGORY TAB */}
          <TabsContent value="category" className="mt-4 space-y-4">
            <div className="space-y-2">
              <Label>Category Name</Label>
              <Input
                placeholder="Enter category name"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
              />
            </div>

            <Button
              className="w-full mt-4"
              onClick={handleCategorySubmit}
              disabled={!categoryName}
            >
              Create Category
            </Button>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
