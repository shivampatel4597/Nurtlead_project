import React, { useState } from "react";

import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";

import WorkflowCustomers from "../components/WorkflowCustomers";
import ManualCustomers from "../components/ManualCustomers";
import EditCustomer from "../components/Editcustomer";
import EditManualCustomer from "../components/EditManualCustomer";

const Customer = () => {
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);
  const [selectedManualCustomerId, setSelectedManualCustomerId] = useState(null);

  const [openCustomer_EditModal, setOpenCustomerEditModal] = useState(false);
  const [openManualCustomer_EditModal, setOpenManualCustomerEditModal] =
    useState(false);

  const handleEditCustomer = (id) => {
    setSelectedCustomerId(id);
    setOpenCustomerEditModal(true);
  };

  const handleEditManualCustomer = (id) => {
    setSelectedManualCustomerId(id);
    setOpenManualCustomerEditModal(true);
  };

  return (
    <>
      {/* 🔥 Edit Modals (mounted once) */}
      <EditCustomer
        selectedUser={selectedCustomerId}
        openEditModal={openCustomer_EditModal}
        setOpenEditModal={setOpenCustomerEditModal}
      />

      <EditManualCustomer
        selectedUser={selectedManualCustomerId}
        openEditModal={openManualCustomer_EditModal}
        setOpenEditModal={setOpenManualCustomerEditModal}
      />

      {/* 🔥 Customer Category Tabs */}
      <Tabs defaultValue="workflow" className="w-full">
        {/* Header */}
        <div className="mb-2 mt-2 flex items-center justify-between">
          <TabsList className="bg-purple-500">
            <TabsTrigger
              value="workflow"
              className="
                text-white
                data-[state=active]:bg-white
                data-[state=active]:text-purple-600
                data-[state=active]:shadow
                rounded-md
                px-4
              "
            >
              Workflow Customers
            </TabsTrigger>

            <TabsTrigger
              value="manual"
              className="
                text-white
                data-[state=active]:bg-white
                data-[state=active]:text-purple-600
                data-[state=active]:shadow
                rounded-md
                px-4
              "
            >
              Manual Category Customers
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Workflow Customers */}
        <TabsContent value="workflow">
          <WorkflowCustomers onEdit={handleEditCustomer} />
        </TabsContent>

        {/* Manual Customers */}
        <TabsContent value="manual">
          <ManualCustomers onEdit={handleEditManualCustomer} />
        </TabsContent>
      </Tabs>
    </>
  );
};

export default Customer;
