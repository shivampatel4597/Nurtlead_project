import React, { useMemo, useState, useEffect } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table";
import { Building2 } from 'lucide-react';
// import { useDispatch, useSelector } from "react-redux";
// import { All_Companies } from "../../redux/features/superadmin_slice";
const columnHelper = createColumnHelper();

const RecentCompanies = ({companies}) => {



  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 5 });

  // fetchcompanies
 
  // Colors for status badges
  const statusColors = {
    active: "bg-blue-100 text-blue-700",
    inactive: "bg-gray-100 text-gray-600",
    suspended: "bg-red-100 text-red-700",
  };

  // Plan badge colors
  const planColors = {
    free: "bg-green-100 text-green-700",
    pro: "bg-gray-100 text-gray-700",
    enterprise: "bg-gray-100 text-gray-700",
  };

  // Define columns
  const columns = useMemo(
    () => [
      columnHelper.accessor("companyName", {
        header: "Company",
        cell: (info) => <span className="font-medium">{info.getValue()}</span>,
      }),
      columnHelper.accessor("plan", {
        header: "Plan",
        cell: (info) => (
          <span className={` py-1 rounded-full text-xs font-medium ${planColors[info.getValue()]}`}>
            {info.getValue()}
          </span>
        ),
      }),
      columnHelper.accessor("ownedBy.details.name", {
        header: "Users",
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor("status", {
        header: "Status",
        cell: (info) => (
          <span className={` py-1 rounded-full text-xs font-medium ${statusColors[info.getValue()]}`}>
            {info.getValue()}
          </span>
        ),
      }),
      //   columnHelper.accessor("revenue", {
      //     header: "Revenue",
      //     cell: (info) => info.getValue(),
      //   }),
    ],
    []
  );

  // Initialize table
  const table = useReactTable({
    data: Array.isArray(companies)? [...companies].sort((a,b)=> new Date(b.createdAt) - new Date(a.createdAt)):[],
    columns,
    state: { pagination },
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div className="w-full p-6 bg-white rounded-2xl shadow-sm">
      <h2 className="text-xl font-semibold flex items-center gap-2 mb-1">
        <span><Building2 /></span> Recent Companies
      </h2>
      <p className="text-gray-500 text-sm mb-4">
        Latest companies onboarded to your platform
      </p>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm border-collapse">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-4 py-3 text-gray-600 font-semibold text-left border-b"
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
                <td colSpan={columns.length} className="text-center py-6 text-gray-500">
                  No companies found.
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.slice(0, 5).map((row) => (
                <tr key={row.id} className="hover:bg-gray-50 transition">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-3 border-b whitespace-nowrap">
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
      {/* <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-4 px-4">
        <div className="flex items-center gap-2 text-sm hidden md:block">
          <span>Page</span>
          <strong>
            {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
          </strong>
        </div>

        <div className="flex items-center gap-2 ">
          <button
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            {"<<"}
          </button>
          <button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>
          <button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
          <button
            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
            disabled={!table.getCanNextPage()}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            {">>"}
          </button>
        </div>

      
        <div className="flex items-center gap-2 text-sm hidden md:block ">
          <span>Show</span>
          <select
            value={table.getState().pagination.pageSize}
            onChange={(e) => table.setPageSize(Number(e.target.value))}
            className="border rounded px-2 py-1"
          >
            {[5,10,20].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          <span>rows</span>
        </div>
      </div> */}
    </div>
  );
};

export default RecentCompanies
