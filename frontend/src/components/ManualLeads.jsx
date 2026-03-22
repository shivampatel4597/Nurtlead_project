import React, { useCallback, useEffect, useMemo, useState, Suspense, lazy } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
  getPaginationRowModel
} from '@tanstack/react-table';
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
import { useDispatch, useSelector } from "react-redux";
import { EyeIcon, PenBox, Beer, Plus, ArrowDownToLine, MoveDown, FileDown } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import CSV_FILE from "../components/CSV_FILE";
// import View_lead from "../components/View_lead";
import View_Manual_lead from "./View_Manual_lead";
import { fetchUsers } from "../redux/features/userSlice";
import { rolePermissions } from "../config/permissions";
import { format } from "date-fns";
import Export_filter from "../components/Export_filter";

import WorkflowSelect from "../components/WorkflowSelect";

import { createManual_LeadCategory, fetchManual_LeadCategory} from "../redux/features/ManualLeadCategoryslice";
import {fetch_AllManualLeads, fetch_SpecificManualLeads, deleteLeads , Manual_leadExport  } from "../redux/features/ManualLeadSlice";
import Add_columns from "../components/Add_columns";
import CreateWorkflow_form from "../components/workflows/CreateWorkflow_form";
import { toast } from 'react-toastify';
import { updateLeads } from "../redux/features/ManualLeadSlice";



const columnHelper = createColumnHelper();

const ManualLeads = ({onEdit}) => {


  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showRightSidebar, setShowRightSidebar] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const user_info = useSelector(state => state.auth.user);
  const users = useSelector((state) => state.user.users);
  const manuaLeadCategories = useSelector((state) => state.manualLeadCategory.manuaLeadCategories)
  const manuaLeadCategoryLoading = useSelector((state) => state.manualLeadCategory.manuaLeadCategoryLoading)
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [showWorkflowForm, setShowWorkflowForm] = useState(false)
  const [rowSelection, setRowSelection] = useState({});
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState(search);
  const [selectedColumns, setSelectedColumns] = useState([]);
  const [showImportBox, setShowImportBox] = useState(false);
  const All_Manualleads = useSelector((state) => state.manuallead.manualleads)
  
  const loading = useSelector((state) => state.manuallead.loading)
  const Manual_CategoryWise_Lead = useSelector((state) => state.manuallead.manualCategoryLeads);
  const Manual_CategoryWiseLead_Loader = useSelector(state => state.manuallead.manualCategoryLeadsLoading)
  const [showExportFilter, setShowExportFilter] = useState(false)
  const [selectedManualCategory, setSelectedManualCategory] = useState({ id: "all_leads", name: "All Leads" });
  const permissions = rolePermissions[user_info?.role.toLowerCase()];




  // fetch manuallead categories type
  useEffect(() => {
    if (!user_info?.company?.id) return;
    dispatch(fetchManual_LeadCategory())
  }, [dispatch]);


  // ✅ Fetch manual leads for the selected manual category/type
  useEffect(() => {
    // console.log("inside this select manual categort ", selectedManualCategory)
    if (!selectedManualCategory?.id || !user_info?.company?.id) return;

    if (selectedManualCategory?.id == "all_leads") {
  // console.log("hitting inside manual lead controlelr")
       dispatch(fetch_AllManualLeads())
    }
    else {
      dispatch(
        fetch_SpecificManualLeads({
          manualLeadCategoryId: selectedManualCategory.id,
          companyId: user_info.company.id,
        })
      );
    }

  }, [dispatch, selectedManualCategory?.id, user_info?.company?.id]);

      useEffect(() => {
      dispatch(fetchUsers());
    }, [dispatch]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced(search);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);


  // Sorting by createdAt
  const sortByDate = (data) =>{
    console.log(data)
   return  [...data].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }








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

  const handleDeleteUser = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this user?");
    if (confirmDelete) {
      try {
        const result = await dispatch(deleteLeads({ id })).unwrap();
        toast.success(result.message || 'Lead deleted successfully');
        dispatch(fetchWorkflows())
      } catch (err) {
        console.error("Failed to delete user", err);
      }
    }
  };

  const handleViewLead = useCallback((id) => {

    setShowRightSidebar(true);
    setSelectedUser(id);
  }, []);

  const handleEditLead = useCallback((id) => {
 onEdit(id);
  }, []);

    const handleAssignLead = useCallback(async ({leadId, assignedToId})=>{
      try{
      const result = await dispatch (updateLeads({ id:leadId, update: {assignedToId}}));
                if (updateLeads.fulfilled.match(result)) {
                    toast.success(result.payload?.message || 'Lead assigned successfully');
                } else {
                    toast.error(result.payload?.message || 'Failed to assigned lead');
                }
  
      }catch(error){
  toast.error(result.payload?.message || 'Failed to update lead');
      }
    })

  const data = useMemo(() => {
    const baseData =
      selectedManualCategory?.id === "all_leads" ? All_Manualleads : Manual_CategoryWise_Lead;

    let filteredData = sortByDate(baseData);
    filteredData = searchFilter(filteredData, debounced);
    return filteredData;
  }, [Manual_CategoryWise_Lead, All_Manualleads, debounced, selectedManualCategory]);


  const allColumns = useMemo(() => {

    //  const payloadKeys = ["name", "email", "phone"];   
 const extraFields = Array.isArray( selectedManualCategory?.
      manualLeadsFieldMappingConfig?.fields)
  ?  selectedManualCategory.
      manualLeadsFieldMappingConfig.fields
  : [];
    const payloadKeys = selectedManualCategory?.id === "all_leads" ? ["name", "email", "phone"] : ["name", "email", "phone", ...extraFields];

    const payloadColumns = payloadKeys?.map((key) =>
      columnHelper.accessor(row => row.payload?.[key], {
        id: key,
        header: key.charAt(0).toUpperCase() + key.slice(1), // capitalize header
        cell: (info) => info.getValue() ?? "—",
      })
    );
    // console.log(payloadColumns)
    return [
      // ✅ Checkbox column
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
        header: "Date",
        cell: info => {
          const date = new Date(info.getValue());
          return format(date, "dd-MM-yyyy")
        }
      }),
      columnHelper.accessor("createdAt", {
        id: "createdAtTime",
        header: "Time",
        cell: (info) => {
          const date = new Date(info.getValue());
          return format(date, "hh:mm a")
        },
      }),

      ...payloadColumns,
      columnHelper.accessor("priority", {
        header: "Priority",
        cell: info => {
          const value = info.getValue();
          let color = "";
          switch (value) {
            case "HIGH": color = "bg-red-500 text-white"; break;
            case "MEDIUM": color = "bg-yellow-500 text-white"; break;
            case "LOW": color = "bg-green-500 text-white"; break;
            //  default: color = "bg-white";
          }
          return <span className={`px-4 py-1 rounded-md text-xs font-semibold ${color}`}>{value}</span>;
        }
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
        cell: info => {
          const value = info.getValue();
          let color = "";
          switch (value) {
            case "ACTIVE": color = "bg-green-500 text-white"; break;
            case "INACTIVE": color = "bg-red-500 text-white"; break;
            case "PENDING": color = "bg-yellow-500 text-white"; break;
            case "CONVERTED": color = "bg-blue-500 text-white"; break;
            // default: color = "bg-white";
          }
          return <span className={`px-4 py-1 rounded-md text-xs font-semibold ${color}`}>{value}</span>;
        }
      }),
      columnHelper.accessor("requirements", {
        header: "Requirements",
        cell: (info) => info.getValue() ?? "—",
      }),
      columnHelper.accessor("note", { header: "Note" }),
      columnHelper.accessor(row => row._id, {
        id: "actions",
        header: "Actions",
        cell: info => {
          const id = info.row.original.id;
          return (
            <div className="flex items-center justify-center space-x-2">
              {permissions.canView && (
                <button onClick={() => handleViewLead(id)}>
                  <EyeIcon className="text-white cursor-pointer hover:bg-blue-600 bg-blue-500 p-[2px] rounded-sm" />
                </button>
              )}
              {permissions.canEdit && (
                <button onClick={() => handleEditLead(id)}>
                  <PenBox className="text-white cursor-pointer hover:bg-green-600 bg-green-500 p-[2px] rounded-sm" />
                </button>
              )}
              {permissions.canDelete && (
                <button onClick={() => handleDeleteUser(id)}>
                  <Beer className="text-white cursor-pointer hover:bg-red-600 bg-red-500 p-[2px] rounded-sm" />
                </button>
              )}
            </div>
          );
        }
      }),
    ]
  }, [navigate, permissions, handleViewLead, handleEditLead, selectedManualCategory]);


  const columns = useMemo(() => {
    if (selectedColumns.length === 0) return allColumns;
    return allColumns.filter((column) => selectedColumns.includes(column.id))
  }, [allColumns, selectedColumns])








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

  // const selectedRows = table.getSelectedRowModel().rows.map(row => row.original);
  if (loading || manuaLeadCategoryLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="leads_loader"></span>
      </div>
    );
  }



  return (
    <>




      <CreateWorkflow_form showWorkflowForm={showWorkflowForm} setShowWorkflowForm={setShowWorkflowForm} formName={"Lead Category Name"} onSubmit={(title) => dispatch(createManual_LeadCategory(title))} />
      {showImportBox && <CSV_FILE setShowImportBox={setShowImportBox} selectedCategory={selectedManualCategory} idType="manual"/>}


        <View_Manual_lead
          showRightSidebar={showRightSidebar}
          setShowRightSidebar={setShowRightSidebar}
          selectedUser={selectedUser}
        />
   

 {showExportFilter && <Export_filter setShowExportFilter={setShowExportFilter} showExportFilter={showExportFilter} selectedId={selectedManualCategory.id}  onSubmit={(filters) => dispatch(Manual_leadExport(filters))} />}


      <div className="px-3 py-4 border border-gray-700 rounded-t-lg ">

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 items-center mb-4">
          <WorkflowSelect
            options={[{ id: "all_leads", name: "All Leads" }, ...manuaLeadCategories]}
            selected={selectedManualCategory}
            setSelected={setSelectedManualCategory}
          />

          {permissions.canImport && selectedManualCategory.id !== "all_leads" && (
            <Button
              variant="none"
              onClick={() => setShowImportBox(true)}
              className="flex items-center justify-center bg-pink-500 text-white rounded-sm shadow-md shadow-gray-500 w-[100%]"
            >
              <ArrowDownToLine size={18} className="rotate-180 mr-2" />
              Import
            </Button>
          )}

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


          {permissions.canAddLead && selectedManualCategory?.id !== "all_leads" && (
            <Button
              variant="none"
              onClick={() => navigate(`/create_manual_leads/${selectedManualCategory.id}`)}
              className=" w-[100%] flex items-center justify-center bg-green-500 text-white rounded-sm shadow-md shadow-gray-500 "
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Lead
            </Button>
          )}


          {/* {selectedManualCategory?.id !== "all_leads" && (
            <Add_columns selectedWorkflow={selectedWorkflow} colType={"Manual Lead"} />
          )

          } */}


          <Button
            onClick={() => setShowWorkflowForm(true)}
            variant="none"
            className="w-[100%] cursor-pointer  flex items-center justify-center gap-2 bg-yellow-600 text-white rounded-sm shadow-md shadow-gray-500 px-3 py-2"
          >
            <Plus className="flex-shrink-0 bg-yello-200 rounded-full border-1" />
            <span className="text-sm">Manual Category</span>
          </Button>

        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, email, phone..."
          className="w-full  px-4 py-2 text-gray-700 border border-gray-600 rounded-md focus:outline-none"
        />

      </div>


      <div className="bg-white border border-gray-700 rounded-b-lg overflow-x-auto py-2">
        <table className="min-w-full text-gray-700">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="bg-blue-500 px-4 py-2 text-white    font-medium  tracking-wide  border border-gray-300"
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
                <td colSpan={columns.length} className="text-center py-4 text-gray-500 font-bold text-xl">
                  No leads found.
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="hover:bg-blue-50 transition">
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
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between items-center gap-3 py-4 text-white">
        {/* Page Controls */}
        <div className="flex flex-wrap gap-1 items-center justify-center">
          <button
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
            className="w-10 px-2 py-1 bg-gray-700 rounded disabled:opacity-50 text-sm"
          >
            {"<<"}
          </button>
          <button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="w-14 px-2 py-1 border border-black text-black rounded disabled:opacity-50 text-sm"
          >
            Prev
          </button>
          <span className="text-black text-sm whitespace-nowrap">
            Page <strong>{table.getState().pagination.pageIndex + 1}</strong> of{" "}
            {table.getPageCount()}
          </span>
          <button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="w-14 px-2 py-1 border border-black text-black rounded disabled:opacity-50 text-sm"
          >
            Next
          </button>
          <button
            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
            disabled={!table.getCanNextPage()}
            className="w-10 px-2 py-1 border border-black text-black rounded disabled:opacity-50 text-sm"
          >
            {">>"}
          </button>
        </div>

        {/* Page Size Selector */}
        <div className="flex items-center gap-2">
          <span className="text-black text-sm">Show</span>
          <select
            value={table.getState().pagination.pageSize}
            onChange={(e) => table.setPageSize(Number(e.target.value))}
            className="bg-white text-black border border-black rounded px-2 py-1 text-sm"
          >
            {[5, 10, 20, 30, 50].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          <span className="text-black text-sm">rows</span>
        </div>
      </div>
    </>
  );
};

export default ManualLeads;