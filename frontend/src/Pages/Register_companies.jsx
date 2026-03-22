import React, { useState, useMemo, useEffect } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table';
import { Search, Plus } from 'lucide-react';

import { useDispatch, useSelector } from 'react-redux';
import { fetchCompanies } from '../redux/features/companySlice';
import Add_company from '../components/Add_company';
import { format } from 'date-fns';
const columnHelper = createColumnHelper();

const Register_companies = () => {
  const [showRightSide, setShowRightSide] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const companies = useSelector((state) => state.company.companies);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCompanies());
  }, [dispatch]);


  
  const filteredCompanies = useMemo(() => {
    const registerCompany = [...companies].sort((a,b)=> new Date(b.createdAt) - new Date(a.createdAt))
    if (!searchQuery.trim()) return registerCompany;

    return registerCompany?.filter((company) => {
      const name = company?.name?.toLowerCase() || '';
      const companyName = company?.companyName?.toLowerCase() || '';
      const email = company?.email?.toLowerCase() || '';
      const plan = company?.plan?.toLowerCase() || '';
      return (
        name.includes(searchQuery.toLowerCase()) ||
        companyName.includes(searchQuery.toLowerCase()) ||
        email.includes(searchQuery.toLowerCase()) ||
        plan.includes(searchQuery.toLowerCase())
      );
    });
  }, [companies, searchQuery]);

  const columns = useMemo(
    () => [
     columnHelper.accessor("createdAt", {
  id: "createdAtDate",
  header: "Date",
  cell: (info) => {
    const raw = info.getValue();
    if (!raw) return "—"; // fallback for missing value
    const date = new Date(raw);
    if (isNaN(date)) return "—"; // fallback for invalid value
    return format(date, "dd-MM-yyyy");
  },
}),

columnHelper.accessor("createdAt", {
  id: "createdAtTime",
  header: "Time",
  cell: (info) => {
    const raw = info.getValue();
    if (!raw) return "—"; // fallback for missing value
    const date = new Date(raw);
    if (isNaN(date)) return "—"; // fallback for invalid value
    return format(date, "hh:mm a");
  },
}),
      columnHelper.accessor('ownedBy.details.name', {
        header: 'Owner',
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('companyName', {
        header: 'Company',
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('email', {
        header: 'Email',
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('plan', {
        header: 'Plan',
        cell: (info) => info.getValue(),
      }),
      columnHelper.display({
        header: 'Action',
        cell: () => (
          <span>
            <button className='bg-blue-800 px-3 text-white text-sm py-1 rounded-md cursor-pointer'>
              Upgrade
            </button>
          </span>
        ),
      }),
    ],
    []
  );

  const table = useReactTable({
    data: filteredCompanies || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <>


      {showRightSide && (
        <Add_company
          showRightSide={showRightSide}
          setShowRightSide={setShowRightSide}
        />
      )}





      <div className="px-3 py-4  border border-gray-700 rounded-t-lg flex md:flex-row  items-center justify-between">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-1/2 px-4 py-1  text-gray-700 border border-gray-600 rounded-md focus:outline-none"
          placeholder="Search"
        />

        {/* Add Company Button */}
        <button
          className='w-l/2 flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md bg-red-600 text-white hover:bg-red-700 transition duration-200 shadow-md cursor-pointer'
          onClick={() => setShowRightSide(true)}
        >
          <Plus size={16} /> <span>Add Company</span>
        </button>
      </div>








      <div className="bg-white border-1 border-gray-700 rounded-b-lg overflow-x-auto  py-2">
        <table className="min-w-full text-gray-700">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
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
                  No companies found.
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


      {/* </div> */}


    </>
  );
};

export default Register_companies;
