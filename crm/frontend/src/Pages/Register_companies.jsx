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
    if (!searchQuery.trim()) return companies;

    return companies?.filter((company) => {
      const name = company?.adminDetails?.name?.toLowerCase() || '';
      const companyName = company?.company?.companyName?.toLowerCase() || '';
      const email = company?.adminDetails?.email?.toLowerCase() || '';
      const plan = company?.company?.plan?.toLowerCase() || '';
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
      columnHelper.accessor('adminDetails.name', {
        header: 'Name',
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('company.companyName', {
        header: 'Company',
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('adminDetails.email', {
        header: 'Email',
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('company.plan', {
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
    <div className='flex flex-col  bg-[#151829] border-1 border-gray-600 p-6 rounded-lg shadow-md'>

  {showRightSide && (
    <Add_company
      showRightSide={showRightSide}
      setShowRightSide={setShowRightSide}
    />
  )}

  <div className='py-4'>
    <h1 className='font-bold text-2xl text-white'>Companies</h1>
  </div>

  <div className='flex-1 flex flex-col  shadow-lg'>
    <div className='py-4 flex flex-col md:flex-row items-center justify-between gap-4 '>

      {/* Search Bar */}
      <div className=' flex items-center gap-2 px-4 py-2 border border-gray-600 rounded-md bg-[#1e2235]  w-1/2 shadow-sm'>
        <Search size={18} className='text-gray-400' />
        <input
          className='flex-1 text-white bg-transparent focus:outline-none placeholder-gray-400 w-full'
          placeholder='Search by name, company, or email'
          type='text'
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Add Company Button */}
      <button
        className=' flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md bg-red-600 text-white hover:bg-red-700 transition duration-200 shadow-md'
        onClick={() => setShowRightSide(true)}
      >
        <Plus size={16} /> <span>Add Company</span>
      </button>
    </div>

   

     <table className='min-w-full text-[#D1D5DB] text-sm'>
        <thead className='bg-[#1e2235] text-white'>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className='px-4 py-3 text-left text-white font-semibold border border-gray-600'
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

        <tbody className='bg-[#181827]'>
          {table.getRowModel().rows.length > 0 ? (
            table.getRowModel().rows.map((row) => (
              <tr key={row.id} className='hover:bg-[#2C2C3A] transition'>
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className='px-4 py-3 border border-gray-700 whitespace-nowrap'
                  >
                    {flexRender(
                      cell.column.columnDef.cell,
                      cell.getContext()
                    )}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                className='text-center text-gray-400 py-6'
              >
                No companies found.
              </td>
            </tr>
          )}
        </tbody>
      </table>


  </div>
</div>

    </>
  );
};

export default Register_companies;
