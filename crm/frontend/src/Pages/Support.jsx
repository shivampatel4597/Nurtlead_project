import React, { useEffect, useState, useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTicket } from '../redux/features/ticketSlice';
import Add_ticket from '../components/Add_ticket';
import View_ticket from '../components/View_ticket';
import { Search, Plus } from 'lucide-react';
import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';


const columnHelper = createColumnHelper();

const getStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'resolved': return 'bg-green-600';
    case 'open': return 'bg-blue-600';
    case 'closed': return 'bg-yellow-500';
    case 'in-progress': return 'bg-pink-500';
    default: return 'bg-gray-600';
  }
};

export default function Support() {
  const dispatch = useDispatch();
  const tickets = useSelector((state) => state.ticket.tickets);
  const navigate = useNavigate()
  const [search, setSearch] = useState('');
  const [showRightSidebar, setShowRightSidebar] = useState(false);
  const [showTicket, setShowTicket] = useState(false)
  const [selectedTicket, setSelectedTicket] = useState(null)

  useEffect(() => {
    dispatch(fetchTicket());
  }, [dispatch]);

  const filteredTickets = useMemo(() => {
    return tickets?.filter(ticket =>
      ticket.title?.toLowerCase().includes(search.toLowerCase()) ||
      ticket.ticketNo?.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, tickets]);

  
  const viewTicket_info = useCallback((id)=>{
     setSelectedTicket(id)
     console.log("hitting", id)
     setShowTicket(!showTicket)
     console.log("it is ")
  })

  const handleTicketChat = useCallback((id)=>{
    navigate(`/support/${id}`)
  })

  const columns = useMemo(() => [
    columnHelper.accessor('ticketNo', {
      header: 'Ticket',
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('title', {
      header: 'Title',
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('createdAt', {
      header: 'Created On',
      cell: (info) => {
        const dateObj = new Date(info.getValue());
        const date = dateObj.toLocaleDateString();
        const time = dateObj.toLocaleTimeString();
        return `${date}  |  ${time}`;
      },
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
   cell: (info) => {
  const id = info.row.original._id;
  return (
    <div className="flex items-center justify-center gap-4">
      <button onClick={() => viewTicket_info(id)} className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm cursor-pointer">View</button>
   
          <button   onClick={()=>  handleTicketChat(id)} className="bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded text-sm cursor-pointer">Chat</button>
  
    </div>
  );
}

    }),
  ], []);

  console.log(filteredTickets)

  const table = useReactTable({
    data: filteredTickets || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="flex flex-col min-h-screen">
      {showRightSidebar && (
        <Add_ticket showRightSidebar={showRightSidebar} setShowRightSidebar={setShowRightSidebar}  />
      )}

{showTicket &&( <View_ticket showTicket={showTicket} setShowTicket={setShowTicket}  selectedTicket={selectedTicket}/>)}
      <div className="py-4">
        <h1 className="font-bold text-2xl text-white">Support Tickets</h1>
      </div>

      <div className="flex-1 flex flex-col bg-[#1E1E2D] border border-gray-700 rounded-md">
        <div className="p-[2vw] flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-2 px-4 py-2 border-2 border-gray-600 rounded-md bg-[#33333C]">
            <Search size={17} style={{ color: 'gray' }} />
            <input
              className="md:w-64 text-white bg-transparent focus:outline-none"
              placeholder="Search Tickets"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button
            className="flex items-center gap-2 px-4 py-2 font-md rounded-md bg-red-600 text-white hover:bg-red-700"
            onClick={() => setShowRightSidebar(!showRightSidebar)}
          >
            <Plus size={16} /> <span>Add New Ticket</span>
          </button>
        </div>

        <hr className="text-gray-300 mt-4" />

        <div className="overflow-x-auto p-4">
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
                <tr key={row.id} className="hover:bg-[#25293f]  transition">
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id} className="p-3 border text-white border-gray-700">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
              {filteredTickets.length === 0 && (
                <tr>
                  <td colSpan={columns.length} className="p-4 text-center text-gray-400">
                    No tickets found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
