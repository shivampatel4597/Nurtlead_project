import React from 'react'
import { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import WorkflowCustomers from '../components/WorkflowCustomers';
import ManualCustomers from '../components/ManualCustomers';
import EditCustomer from '../components/Editcustomer';
import EditManualCustomer from '../components/EditManualCustomer';
import { set } from 'date-fns';
const Customer = () => {   
    const [selectedCustomerType, setSelectedCustomerType] = useState("Workflow Customers");
    const [selectedCustomerId, setSelectedCustomerId] = useState(null);
    const [selectedManualCustomerId, setSelectedManualCustomerId] = useState(null);
    const [openCustomer_EditModal, setOpenCustomerEditModal] = useState(false);
    const [openManualCustomer_EditModal, setOpenManualCustomerEditModal] = useState(false);

  const handleEditCustomer = (id) => {
    setSelectedCustomerId(id);
   setOpenCustomerEditModal(true);
  };

  const handleEditManualCustomer = (id) => {
    setSelectedManualCustomerId(id);
   setOpenManualCustomerEditModal(true);
  }

  return (
    <>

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
     {/* Select Customer Category */}
          <div className="mb-2 mt-2 flex items-center justify-between">
            <p className="font-medium text-xl italic text-gray-600 ml-10">
              {`${selectedCustomerType} selected.`}
            </p>
    
            <Select onValueChange={(value) => setSelectedCustomerType(value)}>
              <SelectTrigger className="w-auto border rounded-md border-2 border-gray-500 bg-purple-200 text-md  shadow-md">
                <SelectValue placeholder="Customer Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="Workflow Customers">Workflow Customers</SelectItem>
                  <SelectItem value="Manual Category Customers">Manual Category Customers</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

       
      {selectedCustomerType === "Workflow Customers" ? (
    <WorkflowCustomers onEdit={handleEditCustomer}/>
      ) : (
 <ManualCustomers onEdit={handleEditManualCustomer}/>
      )}
    </>
 
  )
}

export default Customer