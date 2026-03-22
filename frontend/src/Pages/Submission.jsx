import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
  getPaginationRowModel,
} from "@tanstack/react-table";
import { fetchSubmission, deleteSubmissions, fetchWorkflow_Submission } from "../redux/features/submissionSlice";
import { fetchWorkflows } from "../redux/features/Workflow_Slice";
import { useDispatch, useSelector } from "react-redux";
import { EyeIcon, PenBox, Beer, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import WorkflowSelect from "../components/WorkflowSelect";
import SelectColumns from "../components/SelectColumns";
import View_submission from "../components/View_submission";
import { toast } from 'react-toastify';
import { submissionExport } from "../redux/features/submissionSlice";
import { rolePermissions } from "../config/permissions";
import Export_filter from "../components/Export_filter";
import EditSubmission from "./EditSubmission";
const columnHelper = createColumnHelper();

const Submission = () => {
  // Redux state

  const [showRightSidebar, setShowRightSidebar] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null);


  const user_info = useSelector(state => state.auth.user);

  const workflows = useSelector((state) => state.workflow.workflows || []);
  const workflowLoading = useSelector((state) => state.workflow.loading);
  const workflowError = useSelector((state) => state.workflow.error);

  const submission = useSelector((state) => state.submission.submissions);
  const submissionLoading = useSelector((state) => state.submission.loading);
  const submissionError = useSelector((state) => state.submission.error);

  const workflowSubmission = useSelector((state) => state.submission.workflowSubmission);
  const workflowSubmissionLoading = useSelector((state) => state.submission.workflowSubmissionLoading);
  const workflowSubmissionError = useSelector((state) => state.submission.workflowSubmissionError);




  const [showExportFilter, setShowExportFilter] = useState(false)
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState(search);

  const [selectedWorkflow, setSelectedWorkflow] = useState({
  id: "all_submissions",
  name: "All Submissions",
});


  // New state to manage selected columns
  const [selectedColumns, setSelectedColumns] = useState([]);
  const permissions = rolePermissions[user_info?.role.toLowerCase()];
  const dispatch = useDispatch();


  // Combined loading and error states
  const isLoading = submissionLoading || workflowLoading;
  const error = submissionError || workflowError;

  // Set default selected workflow once workflows are loaded
useEffect(() => {
  if (!user_info?.company?.id) return;
  dispatch(fetchWorkflows());
}, [dispatch, user_info?.company?.id]);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(search), 500);
    return () => clearTimeout(timer);
  }, [search]);

  // Fetch submissions and workflows
useEffect(() => {
  if (!selectedWorkflow?.id || !user_info?.company?.id) return;

  if (selectedWorkflow.id === "all_submissions") {
    dispatch(fetchSubmission());
  } else {
    dispatch(
      fetchWorkflow_Submission({
        workflowId: selectedWorkflow.id,
        companyId: user_info.company.id,
      })
    );
  }
}, [dispatch, selectedWorkflow?.id, user_info?.company?.id]);

  // Sorting by createdAt
  const sortByDate = (data) =>
    [...data].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  // Filter by workflow
  const filterWorkflow = (data) => {
    if (!selectedWorkflow) return data;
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
        item.status?.toLowerCase().includes(term) ||
        item.requirements?.toLowerCase().includes(term)
    );
  };

  // Combine filters
const data = useMemo(() => {
  const baseData =
    selectedWorkflow.id === "all_submissions"
      ? submission
      : workflowSubmission;

      console.log("Base Data:", baseData);
  let filtered = [...baseData].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  filtered = searchFilter(filtered, debounced);
  return filtered;
}, [submission, workflowSubmission, debounced, selectedWorkflow]);



  // view submissions
  const handleView = useCallback((id) => {
    setShowRightSidebar(true);

    setSelectedUser(id);
  }, []);

  // handle delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      const result = await dispatch(deleteSubmissions({ id })).unwrap();

      toast.success(result.message || 'Submission deleted successfully');
      dispatch(fetchSubmission)

    }
  };

  // handle edit 
  const handleEdit = useCallback((id) => {
    setSelectedUser(id)
    setOpenEditModal(true)

  }, []);

  // Dynamic columns
  const allColumns = useMemo(() => {
const extraFields = Array.isArray(
  selectedWorkflow?.triggerConfig?.fieldMappings?.fields
)
  ? selectedWorkflow.triggerConfig.fieldMappings.fields
  : [];

const payloadKeys =
  selectedWorkflow.id === "all_submissions"
    ? ["name", "email", "phone"]
    : ["name", "email", "phone", ...extraFields];


    // console.log(payloadKeys)
    const payloadColumns = payloadKeys?.map((key) =>
      columnHelper.accessor((row) => row.payload?.[key], {
        id: key,
        header: key,
        cell: (info) => info.getValue() ?? "—",
      })
    );

    console.log(payloadColumns)
    return [
      columnHelper.accessor("createdAt", {
        id: "date",
        header: "Date",
        cell: (info) => format(new Date(info.getValue()), "dd-MM-yyyy"),
      }),
      columnHelper.accessor("createdAt", {
        id: "time",
        header: "Time",
        cell: (info) => format(new Date(info.getValue()), "hh:mm a"),
      }),
      ...payloadColumns,
      columnHelper.accessor("priority", {
        header: "Priority",
        cell: (info) => info.getValue() ?? "—",
      }),
      columnHelper.accessor("status", {
        header: "Status",
        cell: (info) => info.getValue() ?? "—",
      }),
      columnHelper.accessor("requirements", {
        header: "Requirements",
        cell: (info) => info.getValue() ?? "—",
      }),
      columnHelper.accessor("tag", {
        header: "Tags",
        cell: (info) => {
          const tags = info.getValue();

          if (!Array.isArray(tags) || tags.length === 0) return "—";

          return (
            <div className="flex flex-wrap gap-1">
              {tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 text-xs font-semibold
                       bg-purple-500 text-white rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          );
        },
      }),


      columnHelper.accessor("note", {
        header: "Note",
        cell: (info) => info.getValue() ?? "—",
      }),
      columnHelper.accessor((row) => row.id, {
        id: "actions",
        header: "Actions",
        cell: (info) => {
          const id = info.row.original.id;
          return (

            <div className="flex items-center gap-2">
              <button onClick={() => handleView(id)}>
                <EyeIcon className="text-white cursor-pointer hover:bg-blue-600 bg-blue-500 p-[2px] rounded-sm" />
              </button>
              <button onClick={() => handleEdit(id)}>
                <PenBox className="text-white bg-green-500 p-1 rounded-sm" />
              </button>
              <button onClick={() => handleDelete(id)}>
                <Beer className="text-white bg-red-500 p-1 rounded-sm" />
              </button>
            </div>
          );
        },
      }),
    ];
  }, [selectedWorkflow, handleEdit]);

  // Filter columns based on selectedColumns
  const columns = useMemo(() => {
    if (selectedColumns.length === 0) return allColumns; // Show all columns if none selected
    return allColumns.filter((column) => selectedColumns.includes(column.id));
  }, [allColumns, selectedColumns]);


  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    state: { pagination },
    onPaginationChange: setPagination,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="leads_loader"></span>
      </div>
    );
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (

    <div>
      <View_submission
        showRightSidebar={showRightSidebar}
        setShowRightSidebar={setShowRightSidebar}
        selectedUser={selectedUser}
      />

      <EditSubmission openEditModal={openEditModal} setOpenEditModal={setOpenEditModal} selectedUser={selectedUser} />


      {submission.length > 0 && showExportFilter && <Export_filter setShowExportFilter={setShowExportFilter} showExportFilter={showExportFilter} selectedId={selectedWorkflow.id} onSubmit={(filters) => dispatch(submissionExport(filters))} />}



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
  options={[{ id: "all_submissions", name: "All Submissions" }, ...workflows]}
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

      <div className="bg-white border border-gray-700 rounded-b-lg overflow-x-auto py-2">
        <table className="min-w-full text-gray-700">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="bg-blue-500 text-white px-4 py-2    font-medium  tracking-wide  border border-gray-300"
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
                  colSpan={columns.length}
                  className="text-center py-4 text-gray-500 font-bold text-xl"
                >
                  No submissions found.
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
    </div>
  );
};

export default Submission;