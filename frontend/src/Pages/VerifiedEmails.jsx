import React, { useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table";
import { format } from "date-fns";
import { Plus, RefreshCw } from "lucide-react";
import Verify_email_form from "../components/Verify_email_form";
import { fetchVerifiedMails, EmailVerify_Status, EmailVerify_Req } from "../redux/features/EmailSlice";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { toast } from 'react-toastify';

const columnHelper = createColumnHelper();

const VerifiedEmails = () => {

  const dispatch = useDispatch()
  // ✅ STATIC DATA (replace with API later)
  const verifiedEmails = useSelector(state => state.email.verifiedEmails);
  const [spinningMap, setSpinningMap] = useState({});   
   
  const [showEmailForm, setShowEmailForm] = useState(false)



  useEffect(() => {
    dispatch(fetchVerifiedMails());
  }, [dispatch]);


  // ✅ STATIC COLUMNS
  const columns = useMemo(
    () => [
      columnHelper.accessor("email", {
        header: "Email Address",
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor("createdAt", {
        header: "Added On",
        cell: (info) =>
        format(new Date(info.getValue()), "dd-MM-yyyy"),
      }),
      columnHelper.accessor("isVerified", {
        header: "Status",
        cell: (info) => (
          <span
            className={`px-3 py-1 rounded text-xs text-white ${info.getValue() ? "bg-green-600" : "bg-yellow-500"
              }`}
          >
            {info.getValue() ? "Verified" : "Pending"}
          </span>
        ),
      }),
      columnHelper.display({
        id: "refresh",
        header: "Refresh",
        cell: ({ row }) => {
          const email = row.original.email;
          const isVerified = row.original.isVerified;
          const spinning = spinningMap[email];

          const handleRefresh = async () => {
            setSpinningMap((prev) => ({ ...prev, [email]: true }));

            try {
              const res = await dispatch(EmailVerify_Status({ email })).unwrap();

              if (res.result.status === "Success") {
                toast.success("Email verfified succesfully.");
              } else {
                toast.info("Please check your mail box.");
              }
            } catch (err) {
              console.error(err);
            } finally {
              setSpinningMap((prev) => ({ ...prev, [email]: false }));
            }
          };

          return (
            <button
              disabled={isVerified || spinning}
              onClick={handleRefresh}
              className={`p-2 rounded-full transition ${isVerified
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-500 text-white"
                }`}
            >
              <RefreshCw
                className={`w-4 h-4 ${spinning ? "animate-spin" : ""
                  }`}
              />
            </button>
          );
        },
      })
      ,
      columnHelper.display({
        id: "resent",
        header: "Resend",
        cell: ({ row }) => {
          const email = row.original.email;
          const isVerified = row.original.isVerified;


          const handleRefresh = async () => {


            try {
              const res = await dispatch(EmailVerify_Req({ email })).unwrap();

              toast.success(res.result.message);
            } catch (err) {
              console.error(err);
            }
          };

          return (
            <button
              disabled={isVerified}
              onClick={handleRefresh}
              className={`px-4 py-1 text-md rounded-full transition ${isVerified
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-500 text-white"
                }`}
            >
              Resend
            </button>
          );
        },
      })



    ],
    []
  );

  // ✅ STATIC TABLE
  const table = useReactTable({
    data: verifiedEmails || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <>
      <Verify_email_form showEmailForm={showEmailForm} setShowEmailForm={setShowEmailForm} />
      <div className="p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold">Verified Emails</h1>

          <button onClick={() => setShowEmailForm(!showEmailForm)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg cursor-pointer">

            <Plus className="w-4 h-4" />
            Add Email
          </button>
        </div>

        {/* Table */}
        <div className="bg-white border rounded-lg overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="border px-4 py-2 bg-gray-100 text-left text-sm font-semibold"
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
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
                    className="text-center py-6 text-gray-500"
                  >
                    No verified emails found
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-50">
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className="border px-4 py-2 text-sm"
                      >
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
      </div>
    </>

  );
};

export default VerifiedEmails;
