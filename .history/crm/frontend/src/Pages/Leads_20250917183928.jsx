import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
  getPaginationRowModel
} from '@tanstack/react-table';
import { fetchLeads, deleteLeads } from "../redux/features/leadSlice";
import { useDispatch, useSelector } from "react-redux";
import { EyeIcon, PenBox, Beer, Plus , ArrowDownToLine,  MoveDown, FileDown} from 'lucide-react';
import { useNavigate } from "react-router-dom";
import CSV_FILE from "../components/CSV_FILE";
import View_lead from "../components/View_lead";
import { rolePermissions } from "../config/permissions";
import { format } from "date-fns";
import Export_filter from "../components/Export_filter";
const columnHelper = createColumnHelper();

const LeadsTable = () => {
  const [showRightSidebar, setShowRightSidebar] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [rowSelection, setRowSelection] = useState({});
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState(search);
  const [showImportBox, setShowImportBox] = useState(false);
const [showExportFilter, setShowExportFilter] = useState(false)
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const leads = useSelector(state => state.lead.leads);
  
  const loading = useSelector(state => state.lead.loading);
  const error = useSelector(state => state.lead.error);
  const user_info = useSelector(state => state.auth.user);
  const permissions = rolePermissions[user_info?.role];
  console.log(permissions)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced(search);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    dispatch(fetchLeads());
  }, [dispatch]);

  const sortLeadByDate = leads =>
    [...leads].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const searchFilters = (leads, search) => {
    const searchTerm = search.toLowerCase().trim();
    return leads.filter(lead =>
      lead.name?.toLowerCase().includes(searchTerm) ||
      lead.email?.toLowerCase().includes(searchTerm) ||
      lead.phone?.toLowerCase().includes(searchTerm) ||
      lead.priority?.toLowerCase().includes(searchTerm) ||
      lead.status?.toLowerCase().includes(searchTerm) ||
      lead.note?.toLowerCase().includes(searchTerm)
    );
  };

  const handleDeleteUser = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this user?");
    if (confirmDelete) {
      try {
        await dispatch(deleteLeads({ id }));
        dispatch(fetchLeads());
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
    navigate(`/editLeads/${id}`);
  }, [navigate]);

  const columns = useMemo(() => [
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
    columnHelper.accessor("name", { header: "Name" }),
    columnHelper.accessor("email", { header: "Email" }),
    columnHelper.accessor("phone", { header: "Phone" }),
    columnHelper.accessor("priority", {
      header: "Priority",
      cell: info => {
        const value = info.getValue().toUpperCase();
        let color = "";
        switch (value) {
          case "HIGH": color = "bg-red-500 text-white"; break;
          case "MEDIUM": color = "bg-yellow-500 text-white"; break;
          case "LOW": color = "bg-green-500 text-white"; break;
          default: color = "bg-gray-500 text-white";
        }
        return <span className={`px-4 py-1 rounded-md text-xs font-semibold ${color}`}>{value}</span>;
      }
    }),
    columnHelper.accessor("status", {
      header: "Status",
      cell: info => {
        const value = info.getValue().toUpperCase();
        let color = "";
        switch (value) {
          case "ACTIVE": color = "bg-green-500 text-white"; break;
          case "INACTIVE": color = "bg-red-500 text-white"; break;
          case "PENDING": color = "bg-yellow-500 text-white"; break;
          case "CONVERTED": color = "bg-blue-500 text-white"; break;
          default: color = "bg-gray-500 text-white";
        }
        return <span className={`px-4 py-1 rounded-md text-xs font-semibold ${color}`}>{value}</span>;
      }
    }),
    columnHelper.accessor("note", { header: "Note" }),
    columnHelper.accessor(row => row._id, {
      id: "actions",
      header: "Actions",
      cell: info => {
        const id = info.row.original._id;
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
  ], [navigate, permissions, handleViewLead, handleEditLead]);

  const data = useMemo(() => {
    const result = searchFilters(leads, debounced);
    return sortLeadByDate(result);
  }, [leads, debounced]);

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

  const selectedRows = table.getSelectedRowModel().rows.map(row => row.original);
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loader"></span>
      </div>
    );
  }

  if (error) return <p>Error: {error}</p>;

  return (
    <>
      {showImportBox && <CSV_FILE setShowImportBox={setShowImportBox} />}
      <View_lead
        showRightSidebar={showRightSidebar}
        setShowRightSidebar={setShowRightSidebar}
        selectedUser={selectedUser}
      />
      {showExportFilter && <Export_filter setShowExportFilter={setShowExportFilter} showExportFilter={showExportFilter}/>}

     <div className="px-3 py-4 border border-gray-700 rounded-t-lg flex flex-col md:flex-row gap-3 md:gap-0 items-center justify-between">
  <input
    type="text"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    placeholder="Search by name, email, phone..."
    className="w-full md:w-1/2 px-4 py-2 text-gray-700 border border-gray-600 rounded-md focus:outline-none"
  />
  
<div className="flex gap-3 w-full md:w-auto justify-center md:justify-end">
  {permissions.canImport && (
    <button
      onClick={() => setShowImportBox(true)}
      className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-sm cursor-pointer shadow-md transition-all duration-300 ease-in-out"
    >
      <ArrowDownToLine size={18} className="rotate-180"/>
      <span className="font-medium">Import</span>
    </button>
  )}
  
    {permissions.canExportLead && (
    <button
      onClick={() => setShowExportFilter(!showExportFilter)}
      className="flex items-center gap-2 px-5 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-sm cursor-pointer shadow-md transition-all duration-300 ease-in-out"
    >
      <FileDown className="w-5 h-5 " />
      <span className="font-medium">Export</span>
    </button>
  )}
  {permissions.canAddLead && (
    <button
      onClick={() => navigate('/createLeads')}
      className="flex items-center gap-2 px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-sm cursor-pointer shadow-md transition-all duration-300 ease-in-out"
    >
      <Plus className="w-5 h-5" />
      <span className="font-medium">Add Lead</span>
    </button>
  )}
</div>

</div>


      <div className="bg-white border-1 border-gray-700 rounded-b-lg overflow-x-auto  py-2 ">
        <table className="min-w-full text-black px-2">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className=" px-4 py-3 text-black border-1 bg-gray-200 text-left font-semibold"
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
                <td colSpan={columns.length} className="text-center text-white font-bold py-6">
                  No leads found.
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="hover:bg-blue-50 transition">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-3 border-b border-gray-600 whitespace-nowrap">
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

export default LeadsTable;