import React, { useCallback, useEffect, useMemo, useState, Suspense, lazy } from "react";



import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import WorkflowLeads from "../components/WorkflowLeads";
import ManualLeads from "../components/ManualLeads";
const LeadsTable = () => {

  const [selectedLeadType, setSelectedLeadType] = useState("Workflow Leads")








  return (
    <>

      <div className="mb-2 mt-2 flex  items-center justify-between">
         <p className="font-medium text-xl italic text-gray-600 ml-10">{`${selectedLeadType} selected.`}</p>
          <Select onValueChange={(value) => setSelectedLeadType(value)}>
          <SelectTrigger
            className="
      w-[200px]
      border border-gray-300
      rounded-md
      bg-transparent
      shadow-none
      text-gray-700
      outline-none
      ring-0
      focus:ring-0
      focus:outline-none
    "
          >
            <SelectValue placeholder="Lead Category" />
          </SelectTrigger>

          <SelectContent
            className="
      bg-white
      border border-gray-200
      shadow-md
      rounded-md
      ring-0
      focus:ring-0
      outline-none
    "
          >
            <SelectGroup>
              <SelectItem
                className="
          px-3 py-2
          cursor-pointer
          hover:bg-gray-100
          focus:bg-gray-100
          outline-none
        "
                value="Workflow Leads"
              >
                Workflow Leads
              </SelectItem>

              <SelectItem
                className="
          px-3 py-2
          cursor-pointer
          hover:bg-gray-100
          focus:bg-gray-100
          outline-none
        "
                value="Manual Category Leads"
              >
                Manual Category Leads
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>

      </div>

      {
        selectedLeadType === "Workflow Leads" ? (<WorkflowLeads />) : (<ManualLeads />)
      }
    </>


  )
};

export default LeadsTable;