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
      <div className='flex flex-col min-h-screen'>
        {showRightSide && (
          <Add_company
            showRightSide={showRightSide}
            setShowRightSide={setShowRightSide}
          />
        )}

        <div className='py-4'>
          <h1 className='font-bold text-xl text-white'>Companies</h1>
        </div>

        <div className='flex-1 flex flex-col bg-[#1E1E2D] border-1 border-gray-700 rounded-md'>
          <div className='p-[2vw] flex flex-col md:flex-row items-center justify-between'>
            <div className='flex items-center gap-2 px-4 py-2 border-2 border-gray-600 rounded-md bg-[#33333C]'>
              <Search size={17} style={{ color: 'gray' }} />
              <input
                className='md:w-64 text-white focus:outline-none bg-[#33333C]'
                placeholder='Search by name, company, or email'
                type='text'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button
              className='flex items-center gap-2 px-4 py-2 font-md rounded-md bg-red-600 cursor-pointer text-white hover:bg-red-700'
              onClick={() => setShowRightSide(true)}
            >
              <Plus size={16} /> <span>Add Company</span>
            </button>
          </div>
          <hr className='text-gray-300 mt-4' />

          <div className='px-6 mt-5'>
            <table className='min-w-full text-[#9CA3AF]'>
              <thead className='border-2 border-gray-500'>
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        className='bg-[#171724] px-4 py-2 text-white'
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

              <tbody className='bg-[#171724]'>
                {table.getRowModel().rows.map((row) => (
                  <tr key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className='border-2 px-4 py-2 whitespace-nowrap'
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register_companies;
