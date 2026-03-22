import React, { useState } from "react";

import WorkflowLeads from "../components/WorkflowLeads";
import ManualLeads from "../components/ManualLeads";
import EditLead from "../components/EditLead";


import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";


import EditManual_Lead from "../components/EditManual_Lead";
import CreateLead from "../components/CreateLead";

const LeadsTable = () => {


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
      <div className="mb-2 mt-2 flex items-center justify-between ">
       



<Tabs defaultValue="workflow" className="w-full">
  
  {/* Header */}
  <div className=" mb-2 mt-2 flex items-center justify-between">


    <TabsList className=" bg-purple-500">
      <TabsTrigger className="
      text-white
      data-[state=active]:bg-white
      data-[state=active]:text-purple-600
      
      data-[state=active]:shadow
      rounded-md
      px-4
    " value="workflow">Workflow Leads</TabsTrigger>
      <TabsTrigger className="
      text-white
      data-[state=active]:bg-white
      data-[state=active]:text-purple-600
      
      data-[state=active]:shadow
      rounded-md
      px-4
    " value="manual">Manual Category Leads</TabsTrigger>
    </TabsList>
  </div>

  {/* Workflow Leads */}
  <TabsContent value="workflow">
    <WorkflowLeads
      onEdit={handleEditLead}
      onAddLead={handleAddLead}
    />
  </TabsContent>

  {/* Manual Leads */}
  <TabsContent value="manual">
    <ManualLeads onEdit={handleEdit_ManualLead} />
  </TabsContent>

</Tabs>


      </div>




    </>
  );
};

export default LeadsTable;
