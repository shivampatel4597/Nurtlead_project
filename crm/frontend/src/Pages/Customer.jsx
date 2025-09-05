import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
  getPaginationRowModel
} from '@tanstack/react-table';
import { fetchCustomer } from "../redux/features/customerSlice";

import { useDispatch, useSelector } from "react-redux";
import { EyeIcon, PenBox, Beer } from 'lucide-react';
import { useNavigate } from "react-router-dom";

import ViewCustomer from "../components/viewCustomer";
import { rolePermissions } from "../config/permissions";
import { format } from "date-fns";
const columnHelper = createColumnHelper();

const Customer = () => {
  const [showRightSidebar, setShowRightSidebar] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
      const user_info = useSelector((state)=> state.auth.user)
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState(search);
    const permissions  = rolePermissions[user_info.role]
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const customers = useSelector(state => state.customer.customers);
  const loading = useSelector(state => state.customer.loading);
  const error = useSelector(state => state.customer.error);

  // Debounced Search
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(search), 500);
    return () => clearTimeout(timer);
  }, [search]);

 

  // View
  const handleViewLead = useCallback((id) => {
    setShowRightSidebar(true);
    setSelectedUser(id);
  }, []);

  // Edit
  const handleEditLead = useCallback((id) => {
    navigate(`/editCustomers/${id}`);
  }, [navigate]);

  // Columns
  const columns = useMemo(() => [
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
    columnHelper.accessor("name", { header: "Name", cell: info => info.getValue() }),
    columnHelper.accessor("email", { header: "Email", cell: info => info.getValue() }),
    columnHelper.accessor("phone", { header: "Phone", cell: info => info.getValue() }),
    columnHelper.accessor("priority", {
      header: "Priority",
      cell: info => {
        const value = info.getValue()?.toUpperCase() || "";
        const colorMap = {
          HIGH: "bg-red-500 text-white",
          MEDIUM: "bg-yellow-500 text-white",
          LOW: "bg-green-500 text-white",
        };
        return (
          <span className={`px-4 py-1 rounded-md text-xs font-semibold ${colorMap[value] || 'bg-gray-500 text-white'}`}>
            {value}
          </span>
        );
      }
    }),
    columnHelper.accessor("status", {
      header: "Status",
      cell: info => {
        const value = info.getValue()?.toUpperCase() || "";
        const colorMap = {
          ACTIVE: "bg-green-500 text-white",
          INACTIVE: "bg-red-500 text-white",
          PENDING: "bg-yellow-500 text-white",
          CONVERTED: "bg-blue-500 text-white"
        };
        return (
          <span className={`px-4 py-1 rounded-md text-xs font-semibold ${colorMap[value] || 'bg-gray-500 text-white'}`}>
            {value}
          </span>
        );
      }
    }),
    columnHelper.accessor("note", { header: "Note", cell: info => info.getValue() }),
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
          )

          }
            
            
          </div>
        );
      }
    }),
  ], [handleViewLead, handleEditLead]);

  // Fetch Customers
  useEffect(() => {
    dispatch(fetchCustomer());
  }, [dispatch]);

  // Filter + Sort
  const filteredData = useMemo(() => {
    let result = [...customers];
    const searchTerm = debounced.toLowerCase();
    if (searchTerm) {
      result = result.filter(item =>
        item.name?.toLowerCase().includes(searchTerm) ||
        item.email?.toLowerCase().includes(searchTerm) ||
        item.phone?.toLowerCase().includes(searchTerm) ||
        item.priority?.toLowerCase().includes(searchTerm) ||
        item.status?.toLowerCase().includes(searchTerm) ||
        item.note?.toLowerCase().includes(searchTerm)
      );
    }
    return result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [customers, debounced]);

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { pagination },
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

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
    {/* Search Input */}

  <div className='px-3 py-4  border border-gray-700 rounded-t-lg flex md:flex-row  items-center justify-between'>
    <input
      type='text'
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className='w-1/2 px-4 py-1  text-gray-700 border border-gray-600 rounded-md focus:outline-none'
      placeholder='Search'
    />
  </div>

      {/* Right Sidebar Viewer */}

<ViewCustomer showRightSidebar={showRightSidebar} setShowRightSidebar={setShowRightSidebar} selectedUser={selectedUser}/>
<div className="bg-white border-1 border-gray-700 rounded-b-lg overflow-x-auto  py-2 ">
  <table className="min-w-full text-gray-700">
    <thead>
      {table.getHeaderGroups().map(headerGroup => (
        <tr key={headerGroup.id}>
          {headerGroup.headers.map(header => (
            <th key={header.id} className="bg-gray-200  px-4 py-2 text-black font-semibold border border-gray-300">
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
            No customers found.
          </td>
        </tr>
      ) : (
        table.getRowModel().rows.map(row => (
          <tr key={row.id} className="hover:bg-blue-50">
            {row.getVisibleCells().map(cell => (
              <td key={cell.id} className="border px-4 py-2 whitespace-nowrap">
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

export default Customer;
