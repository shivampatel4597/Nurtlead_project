import React, { useMemo } from 'react';
import { useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table';

import Add_ticket from '../components/Add_ticket';
const tickets = [
  {
    id: 1,
    ticket:"Tkk53",
    subject: 'Support for theme',
    assignedTo: 'Richard Bennett',
    created: '25 Jan 2025, 01:22 PM',
    assignee: 'Darlee Robertson',
    priority: 'Low',
    status: 'Resolved',
  },
  {
    id: 2,
      ticket:"Tkk52",
    subject: 'Verify your email',
    assignedTo: 'Elizabeth Collins',
    created: '03 Feb 2025, 09:45 AM',
    assignee: 'Sharon Roy',
    priority: 'Medium',
    status: 'Open',
  },
  {
    id: 3,
      ticket:"Tkk56",
    subject: 'Calling for help',
    assignedTo: 'Michel Dubois',
    created: '14 Mar 2025, 06:10 PM',
    assignee: 'Vaughan Lewis',
    priority: 'High',
    status: 'Pending',
  },
];

const getStatusColor = (status) => {
  switch (status.toLowerCase()) {
    case 'resolved': return 'bg-green-600';
    case 'open': return 'bg-blue-600';
    case 'pending': return 'bg-yellow-500';
    default: return 'bg-gray-600';
  }
};

const getPriorityColor = (priority) => {
  switch (priority.toLowerCase()) {
    case 'high': return 'bg-red-500';
    case 'medium': return 'bg-yellow-400';
    case 'low': return 'bg-green-400';
    default: return 'bg-gray-400';
  }
};

const columnHelper = createColumnHelper();

export default function Support() {

    const [showRightSidebar, setShowRightSidebar] = useState(false);

  const columns = useMemo(() => [
        columnHelper.accessor('ticket', {
      header: 'Ticket',
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('subject', {
      header: 'Subject',
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('assignedTo', {
      header: 'Raised By',
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('created', {
      header: 'Created On',
      cell: (info) => info.getValue(),
    }),
  

    columnHelper.accessor('status', {
      header: 'Status',
      cell: (info) => (
        <span className={`px-2 py-1 rounded text-xs text-white font-medium ${getStatusColor(info.getValue())}`}>
          {info.getValue()}
        </span>
      ),
    }),
    columnHelper.display({
      id: 'action',
      header: 'Action',
      cell: () => (
        <div className="flex gap-2">
          <button className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm">View</button>
          <button className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm">Delete</button>
        </div>
      ),
    }),
  ], []);

  const table = useReactTable({
    data: tickets,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (

<div className='min-h-screen'>

  {showRightSidebar && (<Add_ticket showRightSidebar={showRightSidebar} setShowRightSidebar={setShowRightSidebar}/>)}

<div className="bg-[#151829] text-white rounded-xl p-6 shadow-md border-1 border-gray-600">
          <div className='py-4'>
    <h1 className='font-bold text-2xl text-white'>Support</h1>
  </div>
      <div className="flex justify-between items-center mb-4">
        
        <input
          type="text"
          placeholder="Search by subject, assignee..."
          className="bg-[#1e2235] text-white border border-gray-600 px-4 py-2 rounded-md w-1/2"
        />
        <button onClick={()=>setShowRightSidebar(!showRightSidebar)} className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md text-white font-semibold">
          + Add Ticket
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-700 text-sm">
          <thead className="bg-[#1e2235] text-white">
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th key={header.id} className="p-3 border border-gray-700 text-left font-semibold">
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.map(row => (
              <tr key={row.id} className="hover:bg-[#25293f] transition">
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id} className="p-3 border border-gray-700">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
 
</div>

    
  );
}

