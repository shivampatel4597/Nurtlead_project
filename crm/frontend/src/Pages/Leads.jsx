import React, { useEffect, useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table'
import { fetchLeads } from "../redux/features/leadSlice";
import { deleteLeads } from "../redux/features/leadSlice";
import { useDispatch, useSelector } from "react-redux";
import { EyeIcon, PenBox, Beer} from 'lucide-react'
import { useNavigate } from "react-router-dom";
import CSV_FILE from "../components/CSV_FILE";
import View_lead from "../components/View_lead";




const columnHelper = createColumnHelper()




const LeadsTable = () => {

      const [showRightSidebar, setShowRightSidebar] = useState(false);
      const [selectedUser, setSelectedUser] = useState(null)
  

  const navigate = useNavigate();
  const dispatch = useDispatch()
  const leads = useSelector(state => state.lead.leads)
  const loading = useSelector(state => state.lead.loading)
  const error = useSelector(state => state.lead.error)
  const [showImportBox, setShowImportBox] = useState(false)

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
   const userRole = "manager" == "manager";
    return (
      <div className="flex items-center space-x-2">

        {userRole && (
             <button onClick={()=>{setShowRightSidebar(true);  setSelectedUser(id)}}>
          <EyeIcon className="text-white cursor-pointer hover:bg-blue-600 bg-blue-500 p-[2px] rounded-sm" />
        </button>
        )}
       
        <button onClick={() => navigate(`/editLeads/${id}`)}>
          <PenBox className="text-white cursor-pointer hover:bg-green-600 bg-green-500 p-[2px] rounded-sm" />
        </button>
        <button onClick={()=>handleDeleteUser(id)}>
          <Beer className="text-white cursor-pointer hover:bg-red-600 bg-red-500 p-[2px] rounded-sm" />
        </button>
      </div>
    );
  }
}),

   
]
  ,[navigate])
   useEffect(() => {
    dispatch(fetchLeads())  // 🔥 this is how you run it
  }, [dispatch])

const data = useMemo(()=> leads || [] , [leads])
console.log("data is ", data)
  const table = useReactTable({data, columns, getCoreRowModel: getCoreRowModel()})

 

 if (loading) return (
  <div className="flex items-center justify-center min-h-screen">
    <span className="loader"></span>
  </div>
);

  if (error) return <p>Error: {error}</p>
  // console.log(leads)

  return (
    <>
    <div className="p-[2vw]   border-2 border-gray-600 flex items-center justify-end space-x-6">

<div className="relative  ">
  {showImportBox ? <CSV_FILE setShowImportBox={setShowImportBox}/> : null}

    <button onClick={()=>setShowImportBox(true)}  className="px-4 py-2 font-md rounded-md bg-blue-500 cursor-pointer text-white 
      hover:bg-blue-600">Import</button>  
</div>
 
      <button className="px-4 py-2 font-md rounded-md bg-blue-500 cursor-pointer text-white 
      hover:bg-blue-600" onClick={()=>navigate('/createLeads')} >Add Lead</button>
        
   
    </div>

    <View_lead showRightSidebar={showRightSidebar} setShowRightSidebar={setShowRightSidebar} selectedUser={selectedUser} />
<div className="w-full mt-15   bg-[#1F2937] p-[2vw] rounded-xl overflow-x-auto">
   <table className="min-w-full   text-[#9CA3AF] "> 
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
      {table.getRowModel().rows.map(row=>(
        <tr key={row.id}>
{row.getVisibleCells().map(cell=>(
  <td key={cell.id} className="border-2 px-4 py-2 whitespace-nowrap">
     {flexRender(cell.column.columnDef.cell, cell.getContext())}
  </td>
))}
        </tr>
      ))}
     </tbody>
   </table>
</div>


    </>
  );
};

export default LeadsTable;
