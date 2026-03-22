import React, { useEffect, useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
  getPaginationRowModel
} from '@tanstack/react-table';

import { fetchWorkflows } from "../redux/features/Workflow_Slice";
import { useDispatch, useSelector } from "react-redux";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CreateWorkflow_form from "../components/workflows/CreateWorkflow_form";
import { rolePermissions } from "../config/permissions";
import { format } from "date-fns";
import { createWorkflow } from "../redux/features/Workflow_Slice";

const columnHelper = createColumnHelper();

const Workflow = () => {
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [rowSelection, setRowSelection] = useState({});
  const [showWorkflowForm, setShowWorkflowForm] = useState(false)
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState(search);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const workflows = useSelector(state => state.workflow.workflows || []);
  console.log("Workflows data:", workflows);

  const loading = useSelector(state => state.workflow.loading);
  const error = useSelector(state => state.workflow.error);
  const user_info = useSelector(state => state.auth.user);
  
  const permissions = rolePermissions[user_info?.role?.toLowerCase()] || {};

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced(search);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    console.log("Dispatching fetchWorkflows...");
    dispatch(fetchWorkflows());
  }, [dispatch]);

  // ✅ Fixed: Sort workflows by date
  const sortWorkflowsByDate = workflowsToSort =>
    [...workflowsToSort].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  // ✅ Fixed: Search for workflow fields
  const searchFilters = (workflowsToFilter, searchTerm) => {
    if (!searchTerm.trim()) return workflowsToFilter;
    
    const term = searchTerm.toLowerCase().trim();
    return workflowsToFilter.filter(workflow =>
      workflow.name?.toLowerCase().includes(term) ||
      workflow.status?.toLowerCase().includes(term) ||
      workflow.description?.toLowerCase().includes(term) ||
      (workflow.id && workflow.id.toString().includes(term))
    );
  };

  // ✅ Fixed: Updated columns for workflow data
  const columns = useMemo(() => [
    columnHelper.display({
      id: 'select',
      header: ({ table }) => (
        <input
          type="checkbox"
          checked={table.getIsAllPageRowsSelected()}
          onChange={table.getToggleAllRowsSelectedHandler()}
          className="h-4 w-4"
        />
      ),
      cell: ({ row }) => (
        <input
          type="checkbox"
          checked={row.getIsSelected()}
          disabled={!row.getCanSelect()}
          onChange={row.getToggleSelectedHandler()}
          className="h-4 w-4"
        />
      )
    }),

 columnHelper.accessor("createdAt", {
      header: "Date",
      cell: info => {
        try {
          const date = new Date(info.getValue());
          return format(date, "dd-MM-yyyy");
        } catch {
          return "Invalid Date";
        }
      }
    }),

    columnHelper.accessor("createdAt", {
      id: "createdAtTime",
      header: "Time",
      cell: (info) => {
        try {
          const date = new Date(info.getValue());
          return format(date, "hh:mm a");
        } catch {
          return "Invalid Time";
        }
      },
    }),

    columnHelper.accessor("name", { 
      header: "Workflow Name",
      cell: info => info.getValue() || "Unnamed Workflow"
    }),

        columnHelper.accessor("_count.submission", { 
      header: "Workflow Submission",
      cell: info => info.getValue() || "-"
    }),

         columnHelper.accessor("_count.leads", { 
      header: "Workflow Leads",
      cell: info => info.getValue() || "-"
    }),

         columnHelper.accessor("_count.customers", { 
      header: "Workflow Customers",
      cell: info => info.getValue() || "-"
    }),

   

    columnHelper.accessor("isActive", {
      header: "Status",
      cell: info => {
        const value = info.getValue() ? "ACTIVE" :"INACTIVE"
        let color = "";
        switch (value) {
          case "ACTIVE": 
          case "RUNNING": 
            color = "bg-green-500 text-white"; break;
          case "INACTIVE": 
          case "STOPPED": 
            color = "bg-red-500 text-white"; break;
         
          default: color = "bg-gray-500 text-white";
        }
        return <span className={`px-3 py-1 rounded-md text-xs font-semibold ${color}`}>{value}</span>;
      }
    }),



  ], []);

  // ✅ Fixed: Use workflows data with proper dependencies
  const data = useMemo(() => {
    const result = searchFilters(workflows, debounced);
    return sortWorkflowsByDate(result);
  }, [workflows, debounced]);

  const table = useReactTable({
    data,
    columns,
    state: {
      pagination,
      rowSelection,
    },
    onPaginationChange: setPagination,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    enableRowSelection: true,
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) return <p className="text-red-500 text-center p-4">Error: {error}</p>;

  return (
    <>
    <CreateWorkflow_form showWorkflowForm={showWorkflowForm} setShowWorkflowForm={setShowWorkflowForm} formName={"Workflow"} onSubmit = {(title)=> dispatch(createWorkflow(title))} />
         <p className="font-black font text-3xl mb-5">Normal Workflow</p>
      <div className="px-3 py-4 border border-gray-300 rounded-t-lg flex flex-col md:flex-row gap-3 md:gap-0 items-center justify-between bg-white">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search workflows by name, status..."
          className="w-full md:w-1/2 px-4 py-2 text-gray-700 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        
        <div className="flex gap-3 w-full md:w-auto justify-center md:justify-end">
          <button
            onClick={() =>  setShowWorkflowForm(true)} // ✅ Fixed navigation path
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg cursor-pointer shadow-md transition-all duration-300 ease-in-out"
          >
            <Plus className="w-5 h-5" />
            <span className="font-medium">Create Workflow</span>
          </button>
        </div>
      </div>

      <div className="bg-white border border-gray-300 rounded-b-lg overflow-x-auto shadow-sm">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-6 py-3 text-left text-xs font-medium bg-blue-500 text-white uppercase tracking-wider"
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center py-8 text-gray-500">
                  {workflows.length === 0 ? "No workflows created yet." : "No workflows match your search."}
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr 
                  key={row.id} 
                  className="hover:bg-gray-50 transition cursor-pointer"
                  onClick={() => navigate(`/workflows/${row.original.id}`)} // ✅ Added click to navigate
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between items-center gap-3 py-4 mt-4">
        <div className="flex flex-wrap gap-2 items-center justify-center">
          <button
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 text-sm hover:bg-gray-300"
          >
            {"<<"}
          </button>
          <button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 text-sm hover:bg-gray-300"
          >
            Previous
          </button>
          <span className="text-gray-700 text-sm whitespace-nowrap px-2">
            Page <strong>{table.getState().pagination.pageIndex + 1}</strong> of{" "}
            <strong>{table.getPageCount()}</strong>
          </span>
          <button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 text-sm hover:bg-gray-300"
          >
            Next
          </button>
          <button
            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
            disabled={!table.getCanNextPage()}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 text-sm hover:bg-gray-300"
          >
            {">>"}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-gray-700 text-sm">Show</span>
          <select
            value={table.getState().pagination.pageSize}
            onChange={(e) => table.setPageSize(Number(e.target.value))}
            className="bg-white text-gray-700 border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            {[5, 10, 20, 30, 50].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          <span className="text-gray-700 text-sm">rows per page</span>
        </div>
      </div>
    </>
  );
};

export default Workflow;