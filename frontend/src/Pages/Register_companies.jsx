import React from 'react'
import { useState, useMemo} from 'react';
import { useReactTable, getCoreRowModel, flexRender, createColumnHelper } from '@tanstack/react-table';
import { Search, Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom';

import Add_company from '../components/Add_company';

const columnHelper = createColumnHelper()
    const data = [
 
 
  {
    name: "Daniel Green",
    company: "NextGen AI",
    email: "daniel.green@nextgenai.com",
    plan: "enterprise"
  }
];


const Register_companies = () => {
   const [showRightSide, setShowRightSide] = useState(false);
      const [selectedUser, setSelectedUser] = useState(null)
    const navigate = useNavigate();

    
  
      const columns = useMemo(()=>
        
   [
      columnHelper.accessor("name", {header:'Name', cell :(info)=> info.getValue()}),
      columnHelper.accessor("company", {header:"Company", cell: (info)=> info.getValue()}),
      columnHelper.accessor("email", {header:"Email", cell:(info)=> info.getValue()}),
      columnHelper.accessor("plan", {header:"Plan", cell:(info)=>info.getValue()}),
        columnHelper.display( {header:"Action", cell:()=><span><button className='bg-blue-800 px-3 text-white text-sm py-1 rounded-md cursor-pointer'>Upgrade</button></span>})
    ]
      , [])

      console.log("rendering", data)

      const table = useReactTable({data,columns, getCoreRowModel: getCoreRowModel()})
  return (
<>
 <div className='flex flex-col min-h-screen  '>
  {showRightSide && (
   <Add_company showRightSide={showRightSide} setShowRightSide={setShowRightSide}/>
  )}
 
    <div className='py-4'>
        <h1 className='font-bold text-xl text-white'>Companies</h1>
    </div>
    {/* for sth */}
      <div className="flex-1 flex flex-col  bg-[#1E1E2D] border-1 border-gray-700 rounded-md">
         <div className="p-[2vw]  flex flex-col md:flex-row items-center justify-between ">
            <div className='flex items-center  gap-2 px-4 py-2 border-2 border-gray-600 rounded-md  bg-[#33333C]'>
                <Search size={17} style={{color:"gray"}}/>
                <input className='md:w-64  text-white focus: outline-none ' placeholder='Search Task' type='text'/>
            </div>
            <button className="flex items-center gap-2  px-4 py-2 font-md rounded-md bg-red-600 cursor-pointer text-white hover:bg-red-700" onClick={()=> setShowRightSide(true)} ><Plus size={16}/> <span>Add Company</span></button>
          </div>
               <hr className='text-gray-300 mt-4'/>

{/*table for companies */}
<div className=' px-6 mt-5'>
 <table className="min-w-full    text-[#9CA3AF] ">
 <thead className='border-2 border-gray-500'>
      {table.getHeaderGroups().map(headerGroup =>(
        <tr key={headerGroup.id}>
          {headerGroup.headers.map(header =>(
            <th key={header.id} className="bg-[#171724] px-4 py-2 text-white">
                {flexRender(header.column.columnDef.header, header.getContext())}
            </th>
          ))}
        </tr>
      ))}
     </thead>

   {/* table body data */}
       <tbody className='bg-[#171724]'>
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
       
             

        
    
        </div>


        
    

   </div>
   

</>
  )
}

export default Register_companies