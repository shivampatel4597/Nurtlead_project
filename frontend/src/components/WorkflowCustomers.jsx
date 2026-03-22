import React, { useEffect, useState, useMemo, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllCustomer, fetchWorkflow_Customer, customerExport } from "../redux/features/customerSlice";
import { fetchWorkflows } from "../redux/features/Workflow_Slice";
import { fetchUsers } from "../redux/features/userSlice";
import WorkflowSelect from "./WorkflowSelect";
import SelectColumns from "./SelectColumns";
import Export_filter from "./Export_filter";
import View_Customer from "./View_Customer";
import { updateCustomers } from "../redux/features/customerSlice";
import { rolePermissions } from "../config/permissions";
import { EyeIcon, PenBox , FileDown} from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  createColumnHelper,
  flexRender,
} from "@tanstack/react-table";
import { format } from "date-fns";
import { toast } from 'react-toastify';
const WorkflowCustomers = ({onEdit}) => {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showRightSidebar, setShowRightSidebar] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const userInfo = useSelector((state) => state.auth.user);
   const users = useSelector((state) => state.user.users);
  const workflows = useSelector((state) => state.workflow.workflows);
  const workflowLoading = useSelector((state) => state.workflow.loading);
  const workflowError = useSelector((state) => state.workflow.error);
  const customersData = useSelector((state) => state.customer.workflowCustomers);
  const { customers, loading } = useSelector((state) => state.customer)
   const [showExportFilter, setShowExportFilter] = useState(false)
// console.log(customers)  
  const customerWorkflowLoading = useSelector((state) => state.customer.workflowCustomerLoading);
  const permissions = rolePermissions[userInfo?.role.toLowerCase()];
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState(search);
  // New state to manage selected columns
  const [selectedColumns, setSelectedColumns] = useState([]);
  const [selectedWorkflow, setSelectedWorkflow] = useState({ id: "all_customers", name: "All Customers" });
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });

  const columnHelper = createColumnHelper();

  // ✅ Fetch workflows when companyId exists
  useEffect(() => {
    if (!userInfo?.company?.id) return;
    dispatch(fetchWorkflows(userInfo.company.id));
  }, [dispatch, userInfo?.company?.id]);


  // ✅ Fetch customers for the selected workflow
  useEffect(() => {
    if (!selectedWorkflow?.id || !userInfo?.company?.id) return;

    if (selectedWorkflow?.id == "all_customers") {
      // console.log("hitting this")
      dispatch(fetchAllCustomer())
    }
    else {
      dispatch(
        fetchWorkflow_Customer({
          workflowId: selectedWorkflow.id,
          companyId: userInfo.company.id,
        })
      );
    }

  }, [dispatch, selectedWorkflow?.id, userInfo?.company?.id]);

  
      useEffect(() => {
      dispatch(fetchUsers());
    }, [dispatch]);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(search), 500);
    return () => clearTimeout(timer);
  }, [search]);

  // Sorting by createdAt
  const sortByDate = (data) =>
    [...data].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  // Filter by workflow
  const filterWorkflow = (data) => {
    if (!selectedWorkflow || selectedWorkflow.id == "all_customers") return data;
    return data.filter((item) => item.workflowId === selectedWorkflow.id);
  };

  // Filter by search
  const searchFilter = (data, searchTerm) => {

    if (!searchTerm) return data;
    const term = searchTerm.toLowerCase();
    return data.filter(
      (item) =>
        item.payload?.Name?.toLowerCase().includes(term) ||
        item.payload?.email?.toLowerCase().includes(term) ||
        item.payload?.phone?.toLowerCase().includes(term) ||
        item.priority?.toLowerCase().includes(term) ||
        item.status?.toLowerCase().includes(term)

    );
  };

  const handleViewCustomer = useCallback((id) => {
  
    setShowRightSidebar(true);
    
    setSelectedUser(id);
  }, []);

  const handleEditCustomer = useCallback((id) => {
    onEdit(id);
  }, []);

   const handleAssignLead = useCallback(async ({leadId, assignedToId})=>{
      try{
      const result = await dispatch(updateCustomers({ id:leadId, update: {assignedToId}}));

      
                if (updateCustomers.fulfilled.match(result)) {
                    toast.success(result.payload?.message || 'Customer assigned successfully');
                } else {
                    toast.error(result.payload?.message || 'Failed to assigned customer');
                }
  
      }catch(error){
  toast.error(result.payload?.message || 'Failed to update customer');
      }
    })

  // ✅ Table data
  const data = useMemo(() => {
    const baseData =
      selectedWorkflow?.id === "all_customers" ? customers : customersData;

    let filteredData = sortByDate(baseData);
    filteredData = filterWorkflow(filteredData);
    filteredData = searchFilter(filteredData, debounced);
    return filteredData;
  }, [customersData, customers, debounced, selectedWorkflow]);

  // ✅ Define all columns
  const allColumns = useMemo(() => {
    const payloadKeys = ["name", "email", "phone"];

    const payloadColumns = payloadKeys.map((key) =>
      columnHelper.accessor((row) => row.payload?.[key], {
        id: key,
        header: key.charAt(0).toUpperCase() + key.slice(1),
        cell: (info) => info.getValue() ?? "—",
      })
    );

    return [

         columnHelper.display({
        id: 'select',
        header: ({ table }) => (
          <input
            type="checkbox"
            checked={table.getIsAllPageRowsSelected()}
            onChange={table.getToggleAllRowsSelectedHandler()}
          />
        ),
        cell: ({ row }) => (
          <input
            type="checkbox"
            checked={row.getIsSelected()}
            disabled={!row.getCanSelect()}
            onChange={row.getToggleSelectedHandler()}
          />
        )
      }),

      columnHelper.accessor("createdAt", {
        id: "date",
        header: "Date",
        cell: (info) =>
          info.getValue()
            ? format(new Date(info.getValue()), "dd-MM-yyyy")
            : "—",
      }),
      columnHelper.accessor("createdAt", {
        id: "time",
        header: "Time",
        cell: (info) =>
          info.getValue()
            ? format(new Date(info.getValue()), "hh:mm a")
            : "—",
      }),
      ...payloadColumns,
      columnHelper.accessor("priority", {
        header: "Priority",
        cell: (info) => info.getValue() ?? "—",
      }),

              columnHelper.accessor("assignedToId", {
              header: "Assigned To",
              cell: info => {
                const assignedToId = info.getValue();
                 const leadId= info.row.original.id;
      
                return (<Select onValueChange = {( assignedToId)=> handleAssignLead({leadId, assignedToId})} value={assignedToId ?? ""}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Assign Lead" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Employees</SelectLabel>
                {
                  users && users.map((user)=>(
          <SelectItem value={user?.details?.userId}>{user?.details?.name}</SelectItem>
                  ))
                }
            
                
              </SelectGroup>
            </SelectContent>
          </Select>);
              }
            }),

      columnHelper.accessor("status", {
        header: "Status",
        cell: (info) => info.getValue() ?? "—",
      }),
      columnHelper.accessor("note", {
        header: "Note",
        cell: (info) => info.getValue() ?? "—",
      }),

      columnHelper.accessor(row => row._id, {
        id: "actions",
        header: "Actions",
        cell: info => {
          const id = info.row.original.id;
          return (
            <div className="flex items-center justify-center space-x-2">
              {permissions.canView && (
                <button onClick={() => handleViewCustomer(id)}>
                  <EyeIcon className="text-white cursor-pointer hover:bg-blue-600 bg-blue-500 p-[2px] rounded-sm" />
                </button>
              )}
              {permissions.canEdit && (
                <button onClick={() => handleEditCustomer(id)}>
                  <PenBox className="text-white cursor-pointer hover:bg-green-600 bg-green-500 p-[2px] rounded-sm" />
                </button>
              )}

            </div>
          );
        }
      }),
    ];
  }, [columnHelper, permissions, handleViewCustomer, handleEditCustomer]);

  const columns = useMemo(() => {
    if (selectedColumns.length === 0) return allColumns;
    return allColumns.filter((column) => selectedColumns.includes(column.id))
  }, [allColumns, selectedColumns])
  // ✅ Initialize React Table
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    state: { pagination },
    onPaginationChange: setPagination,
  });

  // ✅ Loading handler
  if (workflowLoading || customerWorkflowLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="leads_loader"></span>
      </div>
    );
  }

  // ✅ Error handler
  if (workflowError) {
    return <p className="text-red-500 font-bold">Error: {workflowError}</p>;
  }

  // ✅ UI
  return (


    <>
      <View_Customer showRightSidebar={showRightSidebar}
        setShowRightSidebar={setShowRightSidebar}
        selectedUser={selectedUser} />


                {showExportFilter && <Export_filter setShowExportFilter={setShowExportFilter} showExportFilter={showExportFilter} selectedId={selectedWorkflow.id}   onSubmit={(filters) => dispatch(customerExport(filters))} />}

      <div>


        <div className="px-3 py-4 border border-gray-700 rounded-t-lg ">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            className="w-full px-4 py-1 border border-gray-600 rounded-md focus:outline-none mb-4"
          />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 items-center ">
            {/* Pass all column IDs to SelectColumns */}
            <SelectColumns
              options={allColumns.map((col) => ({ value: col.id, label: col.header }))}
              selected={selectedColumns}
              setSelected={setSelectedColumns}
            />
            <WorkflowSelect
              options={[{ id: "all_customers", name: "All Customers" }, ...workflows]}
              selected={selectedWorkflow}
              setSelected={setSelectedWorkflow}
            />

                {permissions.canExportLead && (
            <Button
              variant="none"
              onClick={() => setShowExportFilter(!showExportFilter)}
              className="flex items-center justify-center bg-purple-500 text-white rounded-sm shadow-md shadow-gray-500 w-[100%]"
            >
              <FileDown className="w-5 h-5 mr-2" />
              Export
            </Button>
          )}
          </div>

        </div>

        {/* Table */}
        <div className="bg-white border border-gray-700 rounded-b-lg overflow-x-auto py-2">
          <table className="min-w-full text-gray-700">
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="bg-blue-500  px-4 py-2 text-white    font-medium  tracking-wide  border border-gray-300"
                    >
                      {flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={allColumns.length}
                    className="text-center py-4 text-gray-500 font-bold text-xl"
                  >
                    No customers found.
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className="hover:bg-blue-50">
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="border px-4 py-2 whitespace-nowrap text-sm">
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
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between items-center gap-3 py-4 text-black">
          <div className="flex flex-wrap gap-1 items-center justify-center">
            <button
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
              className="w-10 px-2 py-1 bg-gray-700 text-white rounded disabled:opacity-50 text-sm"
            >
              {"<<"}
            </button>
            <button
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="w-14 px-2 py-1 border border-black rounded disabled:opacity-50 text-sm"
            >
              Prev
            </button>
            <span className="text-sm whitespace-nowrap">
              Page <strong>{table.getState().pagination.pageIndex + 1}</strong> of{" "}
              {table.getPageCount()}
            </span>
            <button
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="w-14 px-2 py-1 border border-black rounded disabled:opacity-50 text-sm"
            >
              Next
            </button>
            <button
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
              className="w-10 px-2 py-1 border border-black rounded disabled:opacity-50 text-sm"
            >
              {">>"}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm">Show</span>
            <select
              value={table.getState().pagination.pageSize}
              onChange={(e) => table.setPageSize(Number(e.target.value))}
              className="bg-white border border-black rounded px-2 py-1 text-sm"
            >
              {[5, 10, 20, 30, 50].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            <span className="text-sm">rows</span>
          </div>
        </div>
      </div>

    </>

  );
};

export default WorkflowCustomers;
