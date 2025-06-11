import React from 'react'
import { useReactTable, getCoreRowModel,flexRender,createColumnHelper } from '@tanstack/react-table'


const columnHelper = createColumnHelper()

const colums = ()=>{
    columnHelper.accessor('createdAt', {header:"Date", cell: info =>{
      const date = new Date(info.getValue())
      return date.toLocaleString('en-GB')
    }})

    columnHelper.accessor('name', {header:"Name", cell: info => info.getValue() })

    columnHelper.accessor('email', {header: "Email", cell :  info => info.getValue()} )

    columnHelper.accessor("phone", {header:"Phone", cell : info => info.getValue() })
    columnHelper.accessor("priority", {header: "Priority", cell : info => info.getValue()})
    columnHelper.accessor("status", {header:"Status", cell:  info => info.getValue()})
}

const Customer = () => {
  return (
<>
<h1>customers</h1>

</>
  )
}

export default Customer