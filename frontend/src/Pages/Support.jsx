import React, { useEffect, useState, useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
  getPaginationRowModel
} from '@tanstack/react-table';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTicket } from '../redux/features/ticketSlice';
import Add_ticket from '../components/Add_ticket';
import View_ticket from '../components/View_ticket';
import { Search, Plus } from 'lucide-react';
import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { updateTicket } from '../redux/features/ticketSlice';
import { toast } from 'react-toastify';
import { Switch } from "@/components/ui/switch"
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
  const user_info = useSelector((state)=> state.auth.user)
  const tickets = useSelector((state) => state.ticket.tickets);
  // console.log("tickets",tickets)
    const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
      const [rowSelection, setRowSelection] = useState({});
  const navigate = useNavigate()
  const [search, setSearch] = useState('');
  const [showRightSidebar, setShowRightSidebar] = useState(false);
  const [showTicket, setShowTicket] = useState(false)
  const [selectedTicket, setSelectedTicket] = useState(null)

  useEffect(() => {
    dispatch(fetchTicket());
  }, [dispatch]);

const filteredTickets = useMemo(() => {
  const data = Array.isArray(tickets) ? [...tickets] : [];

  // sort latest first
  data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  if (!search) return data;

  return data.filter(ticket =>
    ticket.subject?.toLowerCase().includes(search.toLowerCase()) ||
    ticket.ticketNo?.toLowerCase().includes(search.toLowerCase())
  );
}, [tickets, search]);



  
  const viewTicket_info = useCallback((id)=>{
     setSelectedTicket(id)
     console.log("hitting", id)
     setShowTicket(!showTicket)
     console.log("it is ")
  })

  const handleTicketChat = useCallback((id)=>{
    navigate(`/support/${id}`)
  })

// close the ticket by superadmin
const  handleCloseTicket = useCallback(
  async(status, ticketId)=>{

    status = status === "CLOSED" ? "OPEN" : "CLOSED"
const result = await dispatch(updateTicket({update:{status}, ticketId}))
if(updateTicket.fulfilled.match(result)){
   toast.success(result.payload?.message)
}else{
    toast.error(result.payload?.message)
}
  }

)






  const columns = useMemo(() =>
[
    columnHelper.accessor('ticketNo', {
      header: 'Ticket',
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('subject', {
      header: 'Title',
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('createdAt', {
      header: 'Created On',
      cell: (info) => {
        const dateObj = new Date(info.getValue());
        const date = format(dateObj, "dd-MM-yyyy")
        const time = format(dateObj, "hh:mm a")
        return `${date}  |  ${time}`;
      },
    }),
   
 columnHelper.accessor('status', {
    header: 'Status',
    cell: (info) => {
      const status = info.getValue();
      const ticketId = info.row.original.id;

    
        return (
          <div className='flex items-center justify-between'>
      <button
            className={`px-2 py-1 rounded text-xs text-white font-medium cursor-pointer  ${getStatusColor(status)}`}
            // onClick={() => handleCloseTicket("CLOSED",ticketId)}
            //  disabled={status === "CLOSED"}
          >
            {status}
          </button>

          <Switch  className="
    data-[state=checked]:bg-blue-600
    data-[state=unchecked]:bg-red-400
  " checked={status === "OPEN"} onCheckedChange={() => handleCloseTicket(status, ticketId)} />
          </div>
    

          


        );
      
    },
  }),
    columnHelper.display({
      id: 'action',
      header: 'Action',
   cell: (info) => {
  const id = info.row.original.id;
  return (
    <div className="flex items-center justify-center gap-4">
      <button onClick={() => viewTicket_info(id)} className="bg-green-500  text-white hover:bg-green-700 px-3 py-1 rounded-full text-sm cursor-pointer">View</button>
   
          <button   onClick={()=>  handleTicketChat(id)} className="bg-purple-600 text-white  hover:bg-purple-700 px-3 py-1 rounded text-sm cursor-pointer">Chat</button>
  
    </div>
  );
}

    }),
  ]
  , []);

  // console.log(filteredTickets)

  const table = useReactTable({
    data: Array.isArray(filteredTickets) ? filteredTickets:[],
    columns,
    getCoreRowModel: getCoreRowModel(),
      state: {
          pagination,
          rowSelection,
        },
        onPaginationChange: setPagination,
        onRowSelectionChange: setRowSelection,
       
        getPaginationRowModel: getPaginationRowModel(),
        enableRowSelection: true,
  });

  return (
    <div>
      {showRightSidebar && (
        <Add_ticket showRightSidebar={showRightSidebar} setShowRightSidebar={setShowRightSidebar}  />
      )}

{showTicket &&( <View_ticket showTicket={showTicket} setShowTicket={setShowTicket}  selectedTicket={selectedTicket}/>)}
      <div className="py-4">
        <h1 className="font-bold text-2xl text-black">Support Tickets</h1>
      </div>

      <div className="flex-1 flex flex-col bg-white border border-gray-600 rounded-t-lg">
        <div className=" flex flex-col md:flex-row items-center justify-between p-4 ">
 
            <input
              className="w-full md:w-1/2 px-4 py-2 text-gray-700 border border-gray-600 rounded-md focus:outline-none"
              placeholder="Search Tickets"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
       

{user_info.role !== "superadmin" &&  <button
            className="flex items-center gap-2 px-4 py-2 font-md rounded-md cursor-pointer bg-red-600 text-white hover:bg-red-700"
            onClick={() => setShowRightSidebar(!showRightSidebar)}
          >
            <Plus size={16} /> <span>Add New Ticket</span>
          </button>}
         
        </div>

        <hr className="text-gray-300 mt-4" />

       
      </div>

       <div className="bg-white border-1 border-gray-700 rounded-b-lg overflow-x-auto  py-2  mb-5">
          <table className="min-w-full text-black px-2">
            <thead className="bg-[#1e2235] text-white">
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <th key={header.id} className="px-4 py-3 text-black border-1 bg-gray-200 text-left font-semibold">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>

            <tbody>
              {table.getRowModel().rows.map(row => (
                <tr key={row.id} className="hover:bg-blue-50  transition">
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id} className="p-3 border text-black border-gray-700">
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

             {/* Pagination */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between items-center gap-3 py-4 text-white">
        {/* Page Controls */}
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

        {/* Page Size Selector */}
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
    </div>

  );
}