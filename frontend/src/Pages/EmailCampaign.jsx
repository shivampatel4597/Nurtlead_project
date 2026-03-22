import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
  getPaginationRowModel
} from '@tanstack/react-table';

import { fetchCampaigns } from "../redux/features/EmailSlice";
import { fetchEmailTemplates } from "../redux/features/EmailSlice";
import { useDispatch, useSelector } from "react-redux";
import { Plus, Beer } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { deleteEmailCampaign } from "../redux/features/EmailSlice";
import { toast } from "react-toastify";
import EmailCampaing_Form from "../components/EmailCampaign_Form";

const columnHelper = createColumnHelper();

const EmailCampaign = () => {
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [rowSelection, setRowSelection] = useState({});
  const [showCampaignForm, setShowCampaignForm] = useState(false);
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState(search);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const emailCampaign = useSelector(state => state.email.campaign || []);
  

  const loading = useSelector(state => state.email.loading);
  // const error = useSelector(state => state.email.error);

  // Debounce Search
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(search), 500);
    return () => clearTimeout(timer);
  }, [search]);

  // Fetch Campaigns
  useEffect(() => {
    dispatch(fetchCampaigns());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchEmailTemplates());
  }, [dispatch]);
  // Search Filter
  const searchFilters = (data, term) => {
    if (!term.trim()) return data;
    term = term.toLowerCase();
    return data.filter(item =>
      item?.title?.toLowerCase().includes(term) ||
      item?.status?.toLowerCase().includes(term) ||
      (item?.id && item.id.toString().includes(term))
    );
  };

  // Sort By Date
  const sortByDate = (data) =>
    [...data].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  // Final Data
  const data = useMemo(() => {
    const filtered = searchFilters(emailCampaign, debounced);
    return sortByDate(filtered);
  }, [emailCampaign, debounced]);

  const handleDeleteUser = useCallback(async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this campaign?");
    if (confirmDelete) {
      try {
        const result = await dispatch(deleteEmailCampaign({ id })).unwrap();
        toast.success(result.message || 'campaign deleted successfully');

      } catch (err) {
        console.error("Failed to delete campaign", err);
      }
    }
  })



  // Table Columns
  const columns = useMemo(() => [
    columnHelper.display({
      id: "select",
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
          onChange={row.getToggleSelectedHandler()}
          className="h-4 w-4"
          onClick={(e) => e.stopPropagation()}
        />
      )
    }),

    columnHelper.accessor("title", {
      header: "Campaign/Subject",
      cell: info => info.getValue() || "No Name"
    }),

    columnHelper.accessor("createdAt", {
      header: "Date",
      cell: info =>
        format(new Date(info.getValue()), "dd-MM-yyyy")
    }),

    columnHelper.accessor("createdAt", {
      id: "createdAtTime",
      header: "Time",
      cell: info =>
        format(new Date(info.getValue()), "hh:mm a")
    }),
    columnHelper.accessor(row => row.totalMails, {
      id: "totalMails",
      header: "Send",
      cell: info => info.getValue() === 0 ? "-" : info.getValue()
    }),

    columnHelper.accessor(row => row.stats?.delivery, {
      id: "delivery",
      header: "Delivered",
      cell: info => info.getValue() === 0 ? "-" : info.getValue()
    }),

    columnHelper.accessor(row => row.stats?.open, {
      id: "open",
      header: "Opened",
      cell: info => info.getValue() === 0 ? "-" : info.getValue()
    }),

    columnHelper.accessor(row => row.stats?.click, {
      id: "click",
      header: "Clicked",
      cell: info => info.getValue() === 0 ? "-" : info.getValue()
    }),

    columnHelper.accessor(row => row.stats?.bounce, {
      id: "bounce",
      header: "Bounced",
      cell: info => info.getValue() === 0 ? "-" : info.getValue()
    }),



    columnHelper.accessor("status", {
      header: "Status",
      cell: info => {
        const value = info.getValue();
        const color =

          "bg-green-500"


        return (
          <span className={`px-3 py-1 rounded-md text-xs text-white ${color}`}>
            {value}
          </span>
        );
      }
    }),

    columnHelper.accessor("action", {
      header: "Delete",
      cell: info => {
        const id = info.row.original.id;



        return (
          <button onClick={(e) => {
            e.stopPropagation();      // ✅ STOP row click
            handleDeleteUser(id);
          }}>
            <Beer className="text-white cursor-pointer hover:bg-red-600 bg-red-500 p-[2px] rounded-sm" />
          </button>
        );
      }
    })
  ], []);

  const table = useReactTable({
    data,
    columns,
    state: { pagination, rowSelection },
    onPaginationChange: setPagination,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    enableRowSelection: true
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="leads_loader"></span>
      </div>
    );
  }

  // if (error) return <p className="text-red-500 text-center">{error}</p>;

  return (
    <>
      <EmailCampaing_Form
        showCampaignForm={showCampaignForm}
        setShowCampaignForm={setShowCampaignForm}
      />

      {/* Header */}
      <div className="px-3 py-4 border border-gray-300 rounded-t-lg flex flex-col md:flex-row gap-3 justify-between bg-white">

        <div className="flex flex-col space-y-4 w-full">
          <p className="font-black font text-4xl">Campaigns</p>
          <div className="flex items-center justify-between mt-5 w-full ">
            <input
              type="text"
              placeholder="Search campaign..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full md:w-1/2 px-4 py-2 border rounded-md"
            />

            <button
              onClick={() => setShowCampaignForm(true)}

              className="flex items-center gap-2 px-3 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-normal rounded-lg shadow cursor-pointer"
            >
              <Plus className="w-5 h-5" />
              Create Campaign
            </button>
          </div>
        </div>


      </div>

      {/* Table */}
      <div className="bg-white border border-gray-300 rounded-b-lg overflow-x-auto shadow-sm">
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} >
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="bg-gray-200 px-4 py-2 text-black    font-medium  tracking-wide  border border-gray-300"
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
                  No Campaign found.
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id} onClick={() => navigate(`/campaign_setup?campaignId=${row.original.id}&templateId=${row.original.emailTemplateId}`)} className="hover:bg-blue-50 transition">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="border px-4 py-2 whitespace-nowrap text-sm text-center">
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
      <div className="flex flex-col md:flex-row justify-between items-center mt-4 gap-3">
        <div className="flex gap-2">
          <button onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()} className="px-3 py-1 bg-gray-200 rounded">
            {"<<"}
          </button>
          <button onClick={table.previousPage} disabled={!table.getCanPreviousPage()} className="px-3 py-1 bg-gray-200 rounded">
            Previous
          </button>

          <span>
            Page <strong>{pagination.pageIndex + 1}</strong> of{" "}
            <strong>{table.getPageCount()}</strong>
          </span>

          <button onClick={table.nextPage} disabled={!table.getCanNextPage()} className="px-3 py-1 bg-gray-200 rounded">
            Next
          </button>
          <button onClick={() => table.setPageIndex(table.getPageCount() - 1)} disabled={!table.getCanNextPage()} className="px-3 py-1 bg-gray-200 rounded">
            {">>"}
          </button>
        </div>

        <select
          value={pagination.pageSize}
          onChange={e => table.setPageSize(Number(e.target.value))}
          className="border px-2 py-1 rounded"
        >
          {[5, 10, 20, 30, 50].map(size => (
            <option key={size}>{size}</option>
          ))}
        </select>
      </div>
    </>
  );
};

export default EmailCampaign;
