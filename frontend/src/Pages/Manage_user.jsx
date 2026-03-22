import React, { useEffect, useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table";

import userIcon from "../assets/user.svg";

import { fetchUsers, deleteUser } from "../redux/features/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { EyeIcon, PenBox, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import View_user from "../components/View_user";

const columnHelper = createColumnHelper();

const Roles_permission = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const users = useSelector((state) => state.user.users);
  console.log(users)
  const loading = useSelector((state) => state.user.loading);
  const error = useSelector((state) => state.user.error);

  const authUserRole = useSelector((state) => state.auth.role);

  const [showRightSidebar, setShowRightSidebar] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);


  // Delete user
  const handleDeleteUser = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this user?");
    if (confirmDelete) {
      try {
        await dispatch(deleteUser({ id }));
        dispatch(fetchUsers());
      } catch (err) {
        console.error("Failed to delete user", err);
      }
    }
  };

    useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const columns = useMemo(
    () => [
      columnHelper.accessor((row) => new Date(row.details.createdAt).toLocaleDateString("en-GB"), {
        id: "createdAt",
        header: "Date",
      }),
          columnHelper.accessor((row) => row.details.role, { header: "Role" }),
      columnHelper.accessor((row) => row.details.name, { header: "Name" }),
      columnHelper.accessor((row) => row.details.email, { header: "Email" }),
      columnHelper.accessor((row) => row.details.phone, { header: "Phone" }),
      columnHelper.accessor((row) => row.details.status, {
        header: "Status",
        cell: (info) => {
          const value = info.getValue();
          const color = value === "ACTIVE" ? "bg-green-500 text-white" : "bg-red-500 text-white";
          return <span className={`px-4 py-1 rounded-md text-xs font-semibold ${color}`}>{value}</span>;
        },
      }),
      columnHelper.accessor((row) => row.id, {
        id: "actions",
        header: "Actions",
        cell: (info) => {
          const user = info.row.original; 
          const id = user.id;

          return (
            <div className="flex items-center justify-start space-x-2 ">
           
                <button onClick={() => { setShowRightSidebar(true); setSelectedUser(user); }}>
                  <EyeIcon className="text-white cursor-pointer hover:bg-blue-600 bg-blue-500 p-[2px] rounded-sm" />
                </button>
            
              <button onClick={() => navigate(`/editUsers/${id}`)}>
                <PenBox className="text-white cursor-pointer hover:bg-green-600 bg-green-500 p-[2px] rounded-sm" />
              </button>
              <button onClick={() => handleDeleteUser(id)}>
                <Trash2 className="text-white cursor-pointer hover:bg-red-600 bg-red-500 p-[2px] rounded-sm" />
              </button>
            </div>
          );
        },
      }),
    ],
    [authUserRole, navigate]
  );



  const data = useMemo(() => users, [users]);
  // console.log(data)
  const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel() });

  if (loading) return <div className="flex items-center justify-center min-h-screen"><span className="leads_loader"></span></div>;
  if (error) return <div className="flex items-center justify-center min-h-screen text-red-500 font-bold">Error: {error}</div>;

  return (
    <>
      <View_user
        showRightSidebar={showRightSidebar}
        setShowRightSidebar={setShowRightSidebar}
        selectedUser={selectedUser}
      />
      <div className="px-3 py-4 border border-gray-700 rounded-t-lg flex items-center justify-between">
              <p className="font-black font text-3xl">Company Employees</p>
          <button
            className="px-4 py-2 font-md rounded-md bg-blue-500 text-white hover:bg-blue-600 cursor-pointer italic"
            onClick={() => navigate("/create_employee")}
          >
            Add New User
          </button>

   
      </div>
           <div className="bg-white border-1 border-gray-700 rounded-b-lg overflow-x-auto  py-2 ">
          {table.getRowModel().rows.length === 0 ? (
<div className="flex flex-col items-center justify-center py-14 text-center bg-gray-50 rounded-xl border border-dashed border-gray-300">
  <img
    src={userIcon}
    alt="No Users"
    className="w-[30%] h-full mb-4 opacity-80"
  />

  <h2 className="text-2xl font-semibold text-gray-800">
    No Users Found
  </h2>

 

  {/* Optional CTA */}
  <button
    className="mt-6 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition cursor-pointer"
   onClick={() => navigate("/create_employee")}
  >
    Add User
  </button>
</div>

          ) : (
            <table className="min-w-full text-black px-2">
              <thead>
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <th key={header.id} className=" px-4 py-3 text-black border-1 bg-gray-200 text-left font-semibold">
                        {flexRender(header.column.columnDef.header, header.getContext())}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className="hover:bg-blue-50 transition">
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-4 py-3 border-b border-gray-600 whitespace-nowrap">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
    </>
  );
};

export default Roles_permission;
