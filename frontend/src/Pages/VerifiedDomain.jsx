import React, { useMemo, useState } from "react";
import {
    useReactTable,
    getCoreRowModel,
    flexRender,
    createColumnHelper,
} from "@tanstack/react-table";
import { format } from "date-fns";
import { Plus, RefreshCw } from "lucide-react";
import Verifieddomain_form from "../components/Verifieddomain_form";

import DnsRecords from "../components/DnsRecords";
import { fetchVerifiedDomains, DomainVerify_Status, DomainVerify_Req } from "../redux/features/EmailSlice";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { toast } from 'react-toastify';

const columnHelper = createColumnHelper();

const VerifiedDomain = () => {
    const dispatch = useDispatch()
    // ✅ STATIC DATA (replace with API later)
    const [openDnsModel, setOpenDnsModel] = useState(false)
    const verifiedDomains = useSelector(state => state.email.verifiedDomains);

    const [dnsRecords, setDnsRecords] = useState(null)
    const [spinningMap, setSpinningMap] = useState({});

    const [showDomainForm, setShowDomainForm] = useState(false)



    useEffect(() => {
        dispatch(fetchVerifiedDomains());
    }, [dispatch]);


    const handleDns = () => {
        setOpenDnsModel(!openDnsModel)
    }
    // ✅ STATIC COLUMNS
    const columns = useMemo(
        () => [
            columnHelper.accessor("domain", {
                header: "Domain name",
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
                    const domain = row.original.domain;
                    const isVerified = row.original.isVerified;
                    const spinning = spinningMap[domain];

                    const handleRefresh = async () => {
                        setSpinningMap((prev) => ({ ...prev, [domain]: true }));

                        try {
                            const res = await dispatch(DomainVerify_Status({ domain })).unwrap();
        
                            if (res.result.alreadyVerified) {
                                toast.success("Domain verfified succesfully.");
                            }else{
                                toast.error(res.result.message)
                            }
                        } catch (err) {
                            console.error(err);
                        } finally {
                            setSpinningMap((prev) => ({ ...prev, [domain]: false }));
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
                    const domain = row.original.domain;
                    const isVerified = row.original.isVerified;


                    const handleResend = async () => {


                        try {
                            const res = await dispatch(DomainVerify_Req({ domain })).unwrap();
                            
                            setOpenDnsModel(true)
                            setDnsRecords(res?.result?.dnsRecords)
                        } catch (err) {
                            console.error(err);
                        }
                    };

                    return (
                        <button
                            disabled={isVerified}
                            onClick={handleResend}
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
        data: verifiedDomains || [],
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    return (
        <>

            <DnsRecords records={dnsRecords} openDnsModel={openDnsModel} onClose={() => handleDns()} />
          

            <Verifieddomain_form  showDomainForm={showDomainForm} setShowDomainForm={setShowDomainForm} setOpenDnsModel={setOpenDnsModel} setDnsRecords={setDnsRecords}/>
            <div className="p-4">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <h1 className="text-3xl font-bold">Verified Domains</h1>

                    <button onClick={() => setShowDomainForm(!showDomainForm)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg cursor-pointer">

                        <Plus className="w-4 h-4" />
                        Add Domain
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

export default VerifiedDomain;
