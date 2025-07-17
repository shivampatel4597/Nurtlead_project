import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
  getPaginationRowModel,
} from "@tanstack/react-table";
import { fetchSubmission } from "../redux/features/submissionSlice";
import { deleteSubmissions } from "../redux/features/submissionSlice";
import { useDispatch, useSelector } from "react-redux";
import { EyeIcon, PenBox, Beer } from "lucide-react";
import { useNavigate } from "react-router-dom";

import View_submission from "../components/View_submission";

const columnHelper = createColumnHelper();

const Submission = () => {
  const [showRightSidebar, setShowRightSidebar] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const submissions = useSelector((state) => state.submission.submissions);
  console.log("submissiona are", submissions)
  const loading = useSelector((state) => state.submission.loading);
  const error = useSelector((state) => state.submission.error);

  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState(search);
  const [showImportBox, setShowImportBox] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced(search);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    dispatch(fetchSubmission());
  }, [dispatch]);

  const sorLeadByDate = (data) => {
    return [...data].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
  };

  const searchFilters = (data, search) => {
    const searchTerm = search.toLowerCase();
    return data.filter(
      (item) =>
        item.name?.toLowerCase().includes(searchTerm) ||
        item.email?.toLowerCase().includes(searchTerm) ||
        item.phone?.toLowerCase().includes(searchTerm) ||
        item.priority?.toLowerCase().includes(searchTerm) ||
        item.status?.toLowerCase().includes(searchTerm) ||
        item.note?.toLowerCase().includes(searchTerm)
    );
  };

   // for delete submissions
      const handleDelete = async(id)=>{
       const confirmDelete = window.confirm("Are you sure you want to delete this user?");
        if (confirmDelete) {
          try {
            await dispatch(deleteSubmissions({ id }));
            dispatch(fetchSubmission()); // Refresh after deletion
          } catch (err) {
            console.error("Failed to delete user", err);
          }
        }
      }

  // for view submissions
  const handleView = useCallback((id) => {
    setShowRightSidebar(true);
    setSelectedUser(id);
  }, []);

  // handle edit submission
  const handleEdit = useCallback((id)=>{
   navigate(`/editSubmissions/${id}`)
  })

  const columns = useMemo(
    () => [
      columnHelper.accessor("createdAt", {
         id: "createdAtDate", // ✅ Custom ID
        header: "Date",
        cell: (info) => {
          const date = new Date(info.getValue());
          return date.toLocaleDateString("en-GB");
        },
      }),

      columnHelper.accessor("createdAt",{
         id: "createdAtTime", // ✅ Custom ID
       header:"Time",
       cell:(info)=>{
        const date = new Date(info.getValue())
        return date.toLocaleTimeString()
       }
      }),
      columnHelper.accessor("name", {
        header: "Name",
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor("email", {
        header: "Email",
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor("phone", {
        header: "Phone",
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor("priority", {
        header: "Priority",
        cell: (info) => {
          const value = info.getValue()?.toUpperCase();
          let color = "bg-gray-500 text-white";
          if (value === "HIGH") color = "bg-red-500 text-white";
          else if (value === "MEDIUM") color = "bg-yellow-500 text-white";
          else if (value === "LOW") color = "bg-green-500 text-white";
          return (
            <span className={`px-4 py-1 rounded-md text-xs font-semibold ${color}`}>
              {value}
            </span>
          );
        },
      }),
      columnHelper.accessor("status", {
        header: "Status",
        cell: (info) => {
          const value = info.getValue()?.toUpperCase();
          let color = "bg-gray-500 text-white";
          if (value === "ACTIVE") color = "bg-green-500 text-white";
          else if (value === "INACTIVE") color = "bg-red-500 text-white";
          else if (value === "PENDING") color = "bg-yellow-500 text-white";
          else if (value === "CONVERTED") color = "bg-blue-500 text-white";
          return (
            <span className={`px-4 py-1 rounded-md text-xs font-semibold ${color}`}>
              {value}
            </span>
          );
        },
      }),
       columnHelper.accessor("stage", {
        header: "Stage",
        cell: (info) => {
          const value = info.getValue()?.toUpperCase();
          let color = "bg-gray-500 text-white";
          if (value === "Meeting Scheduled") color = "bg-green-500 text-white";
          else if (value === "Follow-up Required") color = "bg-red-500 text-white";
          else if (value === "Meeting Conducted") color = "bg-yellow-500 text-white";
        
          return (
            <span className={`px-4 py-1 rounded-md text-xs font-semibold ${color}`}>
              {value}
            </span>
          );
        },
      }),
      columnHelper.accessor("note", {
        header: "Note",
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor((row) => row._id, {
        id: "actions",
        header: "Actions",
        cell: (info) => {
          const id = info.row.original._id;
          return (
            <div className="flex items-center space-x-2">
              <button onClick={() => handleView(id)}>
                <EyeIcon className="text-white cursor-pointer hover:bg-blue-600 bg-blue-500 p-[2px] rounded-sm" />
              </button>
              <button onClick={() => handleEdit(id)}>
                <PenBox className="text-white cursor-pointer hover:bg-green-600 bg-green-500 p-[2px] rounded-sm" />
              </button>
              <button onClick={() => handleDelete(id)}>
                <Beer className="text-white cursor-pointer hover:bg-red-600 bg-red-500 p-[2px] rounded-sm" />
              </button>
            </div>
          );
        },
      }),
    ],
    [navigate]
  );

  const data = useMemo(() => {
    const result = searchFilters(submissions, debounced);
    return sorLeadByDate(result);
  }, [submissions, debounced]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    state: { pagination },
    onPaginationChange: setPagination,
  });

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loader"></span>
      </div>
    );

  if (error) return <p>Error: {error}</p>;

  return (
    <>
      <div className="py-[2vw] px-[1vw]  bg-[#1F2937] border-2 border-gray-600 rounded-md flex items-center justify-between ">
        <div className="w-1/2 p-2 ">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-2/3 bg-gray-900 py-2 px-3 rounded-md text-white focus:outline-none"
            placeholder="Search"
          />
        </div>
      
      </div>

<View_submission
 showRightSidebar={showRightSidebar}
        setShowRightSidebar={setShowRightSidebar}
        selectedUser={selectedUser}

/>
     

      <div className="w-full mt-15 bg-[#1F2937] p-[2vw] rounded-xl overflow-x-auto">
        <table className="min-w-full text-[#9CA3AF]">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="bg-[#374151] px-4 py-2 text-white">
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="border-1 px-4 py-2 whitespace-nowrap">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-4 text-white px-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
              className="px-3 py-1 bg-gray-700 rounded disabled:opacity-50"
            >
              {"<<"}
            </button>
            <button
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="px-3 py-1 bg-gray-700 rounded disabled:opacity-50"
            >
              Previous
            </button>
            <span>
              Page <strong>{table.getState().pagination.pageIndex + 1} of {table.getPageCount()}</strong>
            </span>
            <button
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="px-3 py-1 bg-gray-700 rounded disabled:opacity-50"
            >
              Next
            </button>
            <button
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
              className="px-3 py-1 bg-gray-700 rounded disabled:opacity-50"
            >
              {">>"}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span>Show</span>
            <select
              value={table.getState().pagination.pageSize}
              onChange={(e) => table.setPageSize(Number(e.target.value))}
              className="bg-gray-700 rounded text-white px-2 py-1"
            >
              {[5, 10, 20, 30, 50].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            <span>rows</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Submission;
