import React, { useState } from "react";

import WorkflowLeads from "../components/WorkflowLeads";
import ManualLeads from "../components/ManualLeads";
import EditLead from "../components/EditLead";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import EditManual_Lead from "../components/EditManual_Lead";
import CreateLead from "../components/CreateLead";

const LeadsTable = () => {

  const [selectedLeadType, setSelectedLeadType] = useState("Workflow Leads");
  // to add lead 
const [selectedWorkflowId, setSelectedWorkflowId] = useState(null);
const [selectedManualCategoryId, setSelectedManualCategoryId] = useState(null); 
const [openAddLeadModal, setOpenAddLeadModal] = useState(false);
const [openAddManualLeadModal, setOpenAddManualLeadModal] = useState(false);
  // 🔥 Top-level control for editing any type of lead
  const [selectedLeadId, setSelectedLeadId] = useState(null);
  const [selectedManualLeadId, setSelectedManualLeadId] = useState(null);
  const [openLead_EditModal, setOpenEditModal] = useState(false);
  const [openManualLead_EditModal, setOpenManualLeadEditModal] = useState(false);

  // 🔥 Reusable edit handler 
  const handleEditLead = (id) => {
    setSelectedLeadId(id);
    setOpenEditModal(true);
  };

  const handleEdit_ManualLead = (id) => {
    setSelectedManualLeadId(id);
    setOpenManualLeadEditModal(true);
  }


  const handleAddLead = (workflowId) => {
    setSelectedWorkflowId(workflowId);
    setOpenAddLeadModal(true);
  }

  const handleAddManualLead = (manualCategoryId) => {
    setSelectedManualCategoryId(manualCategoryId);
    setOpenAddManualLeadModal(true);
  } 
  return (
    <>
      {/* 🔥 Edit Lead modal placed ONCE here => Never re-renders unnecessarily */}
      <EditLead
        selectedUser={selectedLeadId}
        openEditModal={openLead_EditModal}
        setOpenEditModal={setOpenEditModal}
      />
      <EditManual_Lead  
        selectedUser={selectedManualLeadId}
        openEditModal={openManualLead_EditModal}
        setOpenEditModal={setOpenManualLeadEditModal}
      />
      <CreateLead
      selectedWorkflowId={selectedWorkflowId}
      openAddLeadModal={openAddLeadModal}
      setOpenAddLeadModal={setOpenAddLeadModal} 
      />


    
      {/* Select Lead Category */}
      <div className="mb-2 mt-2 flex items-center justify-between">
        <p className="font-medium text-xl text-gray-600 ml-10">
          {`${selectedLeadType} selected.`}
        </p>

 <Select onValueChange={(value) => setSelectedLeadType(value)}>
  <SelectTrigger
    className="
    w-auto border rounded-md border-2 border-gray-500 bg-purple-200 text-md   shadow-md
    "
  >


    <SelectValue placeholder="Lead Category" />
  </SelectTrigger>

  <SelectContent>
    <SelectGroup>
      <SelectItem value="Workflow Leads">
        Workflow Leads
      </SelectItem>
      <SelectItem value="Manual Category Leads">
        Manual Category Leads
      </SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>

      </div>
<div className="w-full">
      {/* 🔥 Pass handleEditLead to BOTH components */}
      {selectedLeadType === "Workflow Leads" ? (
        <WorkflowLeads onEdit={handleEditLead} onAddLead = {handleAddLead} />
      ) : (
        <ManualLeads onEdit={handleEdit_ManualLead} />
      )}
</div>
      



    </>
  );
};

export default LeadsTable;
