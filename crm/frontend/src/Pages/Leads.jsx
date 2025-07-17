import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper, getPaginationRowModel
} from '@tanstack/react-table'
import { fetchLeads } from "../redux/features/leadSlice";
import { deleteLeads } from "../redux/features/leadSlice";
import { useDispatch, useSelector } from "react-redux";
import { EyeIcon, PenBox, Beer} from 'lucide-react'
import { useNavigate } from "react-router-dom";
import CSV_FILE from "../components/CSV_FILE";
import View_lead from "../components/View_lead";
import { rolePermissions } from "../config/permissions";


const columnHelper = createColumnHelper()




const LeadsTable = () => {

      const [showRightSidebar, setShowRightSidebar] = useState(false);
      const [selectedUser, setSelectedUser] = useState(null)

  const [pagination, setPagination] = useState({
  pageIndex: 0,
  pageSize: 10,
});


  const navigate = useNavigate();
  const dispatch = useDispatch()
  const leads = useSelector(state => state.lead.leads)
    const user_info = useSelector((state)=> state.auth.user)
    console.log(user_info)
    const permissions  = rolePermissions[user_info?.role]
 console.log(permissions)
    
  const loading = useSelector(state => state.lead.loading)
  const error = useSelector(state => state.lead.error)
  const[search, setSearch] = useState("")
  const[debounced, setDebounced] = useState(search)
  const [showImportBox, setShowImportBox] = useState(false) 

  // for debounced search bar result 
  useEffect(()=>{
const timer = setTimeout(()=>{
  setDebounced(search)
},500)
return ()=> clearTimeout(timer)
  }, [search])
// sortLead by date 
const sorLeadByDate = (leads)=>{
 return [...leads].sort((a,b)=> new Date(b.createdAt) - new Date(a.createdAt)) 
}

// filter leads by serachbar
const searchFilters = (leads, search)=>{
    const searchTerm = search.toLowerCase()
return leads.filter((leads)=>
leads.name?.toLowerCase().includes(searchTerm) ||
leads.email?.toLowerCase().includes(searchTerm) ||
leads.phone?.toLowerCase().includes(searchTerm) ||
leads.priority?.toLowerCase().includes(searchTerm) ||
leads.status?.toLowerCase().includes(searchTerm) ||
leads.note?.toLowerCase().includes(searchTerm) 
)

}

  // for delete lead
    const handleDeleteUser = async(id)=>{
     const confirmDelete = window.confirm("Are you sure you want to delete this user?");
      if (confirmDelete) {
        try {
          await dispatch(deleteLeads({ id }));
          dispatch(fetchLeads()); // Refresh after deletion
        } catch (err) {
          console.error("Failed to delete user", err);
        }
      }
    }
  // view lead
  const handleViewLead = useCallback((id)=>{
 {setShowRightSidebar(true);  
  setSelectedUser(id)}
  }) 
// edit lead
const handleEditLead = useCallback((id)=>{
 navigate(`/editLeads/${id}`)
})

  const columns = useMemo(()=>
  [

  columnHelper.accessor("createdAt", { header: "Date", cell: info => {
 const date = new Date(info.getValue())  
 return date.toLocaleDateString('en-GB')
  } }),
  columnHelper.accessor("name", {
    header: "Name", cell: info => info.getValue()
  }),

   
  columnHelper.accessor("email", { header: "Email", cell: info => info.getValue() }),
  columnHelper.accessor("phone", { header: "Phone", cell: info => info.getValue() }),
  // columnHelper.accessor("requirement", {header:"Requirement", cell:info => {
  //   let data = info.getValue()

  // }}),
columnHelper.accessor("priority", {
  header: "Priority",
  cell: info => {
    const value = info.getValue().toUpperCase();

    let color = "";
    switch (value) {
      case "HIGH":
        color = "bg-red-500 text-white";
        break;
      case "MEDIUM":
        color = "bg-yellow-500 text-white";
        break;
      case "LOW":
        color = "bg-green-500 text-white";
        break;
      default:
        color = "bg-gray-500 text-white";
    }

    return (
      <span className={` px-4 py-1 rounded-md text-xs font-semibold ${color}`}>
        {value}
      </span>
    );
  },
}),

  columnHelper.accessor("status", { header: "Status",
    
    cell: info => {
      
    let value = info.getValue().toUpperCase()
  
     let color = ""
     switch(value){
      case  "ACTIVE":
      color = "bg-green-500 text-white"
      break;

      case "INACTIVE" :
        color = "bg-red-500 text-white"
        break;

        case "PENDING" :
        color = "bg-yellow-500 text-white"
        break;

          case  "CONVERTED":
      color = "bg-blue-500 text-white"
      break;
     }

     return (

  <span className={`px-4 py-1 rounded-md text-xs font-semibold ${color}`}>{value}</span>
     )
    
    }
  
  
  }),
  columnHelper.accessor("note", { header: "Note", cell: info => info.getValue() }),
  columnHelper.accessor(row => row._id, {
  id: "actions",
  header: "Actions",
  cell: info => {
    const id = info.row.original._id;
   
    return (
      <div className="flex items-center justify-center space-x-2">

        {permissions.canView && (
             <button onClick={()=>handleViewLead(id)}>
          <EyeIcon className="text-white cursor-pointer hover:bg-blue-600 bg-blue-500 p-[2px] rounded-sm" />
        </button>
        )}
       
       {permissions.canEdit &&(
               <button onClick={() => handleEditLead(id) }>   
          <PenBox className="text-white cursor-pointer hover:bg-green-600 bg-green-500 p-[2px] rounded-sm" />
        </button>
       )

       }
   
   {permissions.canDelete && (
       <button onClick={()=>handleDeleteUser(id)}>
          <Beer className="text-white cursor-pointer hover:bg-red-600 bg-red-500 p-[2px] rounded-sm" />
        </button>
   )

   }
       
      </div>
    );
  }
}),

   
]
  ,[navigate])



   useEffect(() => {
    dispatch(fetchLeads())  // 🔥 this is how you run it
  }, [dispatch])

const data = useMemo(()=>{
 let result =  searchFilters(leads, debounced)
  
 return sorLeadByDate(result)  } , [leads, debounced])
   console.log(data)
  const table = useReactTable({data, columns, getCoreRowModel: getCoreRowModel() ,state: { pagination },
  onPaginationChange: setPagination,
  getPaginationRowModel: getPaginationRowModel(),})

 

 if (loading) return (
  <div className="flex items-center justify-center min-h-screen">
    <span className="loader"></span>
  </div>
);

  if (error) return <p>Error: {error}</p>


  return (
    <>
    <div className="py-[2vw] px-[1vw]  bg-[#1F2937]   border-2 border-gray-600 rounded-md flex items-center justify-between ">
<div className='w-1/2 p-2 '>
<input type='text' value={search} onChange={(e)=>setSearch(e.target.value)} className='w-2/3 bg-gray-900   py-2 px-3 rounded-md text-white focus:outline-none' placeholder='Search'/>
</div>

<div className="flex  items-center gap-6">
<div className="relative  ">
  {showImportBox ? <CSV_FILE setShowImportBox={setShowImportBox}/> : null}

{
  permissions.canImport && (
 <button onClick={()=>setShowImportBox(true)}  className="px-4 py-2 font-md rounded-md bg-blue-500 cursor-pointer text-white 
      hover:bg-blue-600">Import</button>  
  )
}
   
</div>
 { permissions.canAddLead && (
  <button className="px-4 py-2 font-md rounded-md bg-blue-500 cursor-pointer text-white 
      hover:bg-blue-600" onClick={()=>navigate('/createLeads')} >Add Lead</button>
 )

 }
    
</div>

        
   
    </div>

    <View_lead showRightSidebar={showRightSidebar} setShowRightSidebar={setShowRightSidebar} selectedUser={selectedUser} />
<div className="w-full mt-15   bg-[#1F2937] p-[2vw] rounded-xl overflow-x-auto">
   <table className="min-w-full  text-[#9CA3AF] "> 
     <thead>
      {table.getHeaderGroups().map(headerGroup =>(
        <tr key={headerGroup.id}>
          {headerGroup.headers.map(header =>(
            <th key={header.id} className="bg-[#374151] px-4 py-2 text-white">
                {flexRender(header.column.columnDef.header, header.getContext())}
            </th>
          ))}
        </tr>
      ))}   
     </thead>
     {/* table body data */}
     <tbody>
  {table.getRowModel().rows.length === 0 ? (
    <tr>
      <td colSpan={columns.length} className="text-center text-3xl py-4 text-white font-bold">
        No leads found.
      </td>
    </tr>
  ) : (
    table.getRowModel().rows.map(row => (
      <tr key={row.id}>
        {row.getVisibleCells().map(cell => (
          <td key={cell.id} className="border-1 px-4 py-2 whitespace-nowrap">
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </td>
        ))}
      </tr>
    ))
  )}
</tbody>

   </table>
  
 {/* for pagination */}
   <div className="flex items-center justify-between mt-4 text-white px-4">
  {/* Page Navigation */}
  <div className="flex items-center gap-2">
    <button
      onClick={() => table.setPageIndex(0)}
      disabled={!table.getCanPreviousPage()}
      className="px-3 py-1 bg-gray-700 rounded disabled:opacity-50"
    >
      {"<<"}
    </button>
    <button
      onClick={() => table.previousPage()}
      disabled={!table.getCanPreviousPage()}
      className="px-3 py-1 bg-gray-700 rounded disabled:opacity-50"
    >
      Previous
    </button>
    <span>
      Page{" "}
      <strong>
        {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
      </strong>
    </span>
    <button
      onClick={() => table.nextPage()}
      disabled={!table.getCanNextPage()}
      className="px-3 py-1 bg-gray-700 rounded disabled:opacity-50"
    >
      Next
    </button>
    <button
      onClick={() => table.setPageIndex(table.getPageCount() - 1)}
      disabled={!table.getCanNextPage()}
      className="px-3 py-1 bg-gray-700 rounded disabled:opacity-50"
    >
      {">>"}
    </button>
  </div>

  {/* Page Size Selector */}
  <div className="flex items-center gap-2">
    <span>Show</span>
    <select
      value={table.getState().pagination.pageSize}
      onChange={(e) => table.setPageSize(Number(e.target.value))}
      className="bg-gray-700 rounded text-white px-2 py-1"
    >
      {[5, 10, 20, 30, 50].map((size) => (
        <option key={size} value={size}>
          {size}
        </option>
      ))}
    </select>
    <span>rows</span>
  </div>
</div>
</div>


    </>
  );
};

export default LeadsTable;
