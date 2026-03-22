import React, { useEffect, useState, useMemo, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetch_AllManualCustomers, fetch_SpecificManualCustomers , ManualCustomer_Export, updateManualCustomers} from "../redux/features/ManualCustomerSlice";
import Export_filter from "./Export_filter";
import { fetchManual_LeadCategory } from "../redux/features/ManualLeadCategoryslice";
import { fetchUsers } from "../redux/features/userSlice";
import WorkflowSelect from "./WorkflowSelect";
import SelectColumns from "./SelectColumns";

import View_Manual_Customer from "./View_Manual_Customer";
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
import { rolePermissions } from "../config/permissions";
import { EyeIcon, PenBox, FileDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  createColumnHelper,
  flexRender,
} from "@tanstack/react-table";

import { format } from "date-fns";
import { toast } from 'react-toastify';
const columnHelper = createColumnHelper();

const ManualCustomers = ({onEdit}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userInfo = useSelector((state) => state.auth.user);
  const users = useSelector((state) => state.user.users);
  const permissions = rolePermissions[userInfo?.role?.toLowerCase()];

  const categories = useSelector(
    (state) =>state.manualLeadCategory.manuaLeadCategories)


  const {manualcustomers, loading} = useSelector(
    (state) => state.manualcustomer
  );
 
  const manualCategoryCustomers = useSelector((state) =>state.manualcustomer.manualCategoryCustomers)

  const [selectedManualCategory, setSelectedManualCategory] = useState({
    id: "all_customers",
    name: "All Customers",
  });

  const [showRightSidebar, setShowRightSidebar] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState(search);
  const [selectedColumns, setSelectedColumns] = useState([]);
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
   const [showExportFilter, setShowExportFilter] = useState(false)
  // ✅ fetch manual customer categories
  useEffect(() => {
    if (!userInfo?.company?.id) return;
    dispatch(fetchManual_LeadCategory());
  }, [dispatch, userInfo?.company?.id]);

  // ✅ fetch customers
  useEffect(() => {
    if (!userInfo?.company?.id) return;

    if (selectedManualCategory.id === "all_customers") {
      dispatch(fetch_AllManualCustomers());
    } else {
      dispatch(
        fetch_SpecificManualCustomers({
          manualLeadCategoryId: selectedManualCategory.id,
          companyId: userInfo.company.id,
        })
      );
    }
  }, [dispatch, selectedManualCategory.id, userInfo?.company?.id]);

  
      useEffect(() => {
      dispatch(fetchUsers());
    }, [dispatch]);

  // debounce search
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(search), 500);
    return () => clearTimeout(timer);
  }, [search]);


 const handleEditCustomer = useCallback((id) => {
    onEdit(id);
  }, []);

     const handleAssignLead = useCallback(async ({leadId, assignedToId})=>{
        try{
        const result = await dispatch(updateManualCustomers({ id:leadId, update: {assignedToId}}));
  
        
                  if (updateManualCustomers.fulfilled.match(result)) {
                      toast.success(result.payload?.message || 'Customer assigned successfully');
                  } else {
                      toast.error(result.payload?.message || 'Failed to assigned customer');
                  }
    
        }catch(error){
    toast.error(result.payload?.message || 'Failed to update customer');
        }
      })

  // ✅ filter + sort
  const data = useMemo(() => {
    const base =
      selectedManualCategory.id === "all_customers"
        ? manualcustomers   
        : manualCategoryCustomers;

    return [...base]
      .filter((item) =>
        !debounced
          ? true
          : item.payload?.name?.toLowerCase().includes(debounced) ||
            item.payload?.email?.toLowerCase().includes(debounced) ||
            item.payload?.phone?.toLowerCase().includes(debounced)
      )
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [manualcustomers , manualCategoryCustomers, debounced, selectedManualCategory.id]);

  // ✅ columns (same style as workflow customers)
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
      columnHelper.accessor("note", {
        header: "Note",
        cell: (info) => info.getValue() ?? "—",
      }),
      columnHelper.display({
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const id = row.original.id;
          return (
            <div className="flex justify-center gap-2">
              {permissions.canView && (
                <button
                  onClick={() => {
                    setSelectedUser(id);
                    setShowRightSidebar(true);
                  }}
                >
                  <EyeIcon className="bg-blue-500 text-white p-[2px] rounded-sm" />
                </button>
              )}
              {permissions.canEdit && (
                <button onClick={() =>handleEditCustomer(id)}>
                  <PenBox className="bg-green-500 text-white p-[2px] rounded-sm" />
                </button>
              )}
            </div>
          );
        },
      }),
    ];
  }, [permissions, navigate]);

  const columns = useMemo(() => {
    if (selectedColumns.length === 0) return allColumns;
    return allColumns.filter((col) => selectedColumns.includes(col.id));
  }, [allColumns, selectedColumns]);

  const table = useReactTable({
    data,
    columns,
    state: { pagination },
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="leads_loader"></span>
      </div>
    );
  }

  return (
    <>
      {/* <View_Customer
        showRightSidebar={showRightSidebar}
        setShowRightSidebar={setShowRightSidebar}
        selectedUser={selectedUser}
      /> */}

      <View_Manual_Customer
        showRightSidebar={showRightSidebar}
        setShowRightSidebar={setShowRightSidebar}
        selectedUser={selectedUser}
      />
{showExportFilter && <Export_filter setShowExportFilter={setShowExportFilter} showExportFilter={showExportFilter} selectedId={selectedManualCategory.id}   onSubmit={(filters) => dispatch(ManualCustomer_Export(filters))} />}

      <div className="px-3 py-4 border border-gray-700 rounded-t-lg">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search"
          className="w-full px-4 py-1 border rounded-md mb-4"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <SelectColumns
            options={allColumns.map((c) => ({
              value: c.id,
              label: c.header,
            }))}
            selected={selectedColumns}
            setSelected={setSelectedColumns}
          />
          <WorkflowSelect
            options={[
              { id: "all_customers", name: "All Customers" },
              ...categories,
            ]}
            selected={selectedManualCategory}
            setSelected={setSelectedManualCategory}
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

      {/* TABLE */}
      <div className="bg-white border border-gray-700 rounded-b-lg overflow-x-auto py-2">
        <table className="min-w-full">
          <thead>
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((h) => (
                  <th key={h.id} className="border px-4 py-2 bg-blue-500 text-white">
                    {flexRender(h.column.columnDef.header, h.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center py-4">
                  No customers found.
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="border px-4 py-2">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default ManualCustomers;
