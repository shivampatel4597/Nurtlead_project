import React from 'react'
import Leads_bar from './Admin_charts/Leads/Leads_bar'
import Leads_pie from './Admin_charts/Leads/Leads_pie'
import Customer_bar from './Admin_charts/customers/Customer_bar'
import Customers_pie from './Admin_charts/customers/Customers_pie'
import Submission_bar from './Admin_charts/submissions/Submission_bar'
import Submission_pie from './Admin_charts/submissions/Submission_pie'
import Task_Priority from './Admin_charts/Tasks/Task_Priority'
import Task_Status from './Admin_charts/Tasks/Task_Status'
import DateRangeSelector from './DateRangeSelector'
import PerformanceChart from './PerformanceChart'
import { chartFiltered_data } from '../../utils/chartFiltered_data'
import { useState } from 'react'
import { subDays, format } from 'date-fns'
import { SubmissionsDetails } from './SubmissionsDetails'



const AdminDash_Compo = ({customers, leads, submissions, tasks, stats }) => {
const [range, setRange] = useState({rangeType:'today'})
  const onRangeChange = (obj)=>{

    setRange(obj)
   
    }

   const filterCustomers = 
  chartFiltered_data([...customers], range.rangeType, range.startDate, range.endDate)


const filterLeads =  chartFiltered_data([...leads], range.rangeType, range.startDate, range.endDate)
  

const filterSubmissions =  chartFiltered_data([...submissions], range.rangeType, range.startDate, range.endDate)
  

      console.log(filterLeads)
  return (

  
    <>
    <div>
        {/* cards stats  */}
  <div>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-6 mt-6">
 {stats.map((card, index) => (
  <div
    key={index}
    className={`group ${card.bg}  bg-gradient-to-br from-${card.bg} to-white/30  rounded-2xl p-4 flex items-center  justify-center 
     
      transition-all duration-300 ease-in-out transform hover:scale-105 `}
  >

    <div className='flex flex-col items-start gap-4  w-full h-full'>
    {/* Text Section */}
    <div className="flex items-center justify-between   gap-20 w-full ">
     {/* Icon Section */}
    <div className="w-12 h-12 flex items-center justify-center rounded-md p-2 
      backdrop-blur-md bg-white/30 text-white text-2xl shadow-md
      group-hover:scale-110 transition-transform duration-300">
      {card.icon}
    </div>
      <p className="text-sm font-bold text-white px-2 py-1 rounded-full bg-white/30">+12%</p>
    </div>
  <h4 className="text-white/90 text-md font-semibold tracking-wide">
        {card.title}
      </h4>
       <p className="text-4xl font-bold text-white">{card.value}</p>
      </div>

   
  </div>
))}

</div>

  </div>

<div className='mt-10 text-white w-full rounded-md bg-white border-1'>
  <div className='flex flex-col md:flex-row items-center  justify-between py-2 px-6 '>
 <h2 className=" text-l lg:text-xl font-bold text-gray-800 ">
          Performance Overview
        </h2>
  <div className='w-full md:w-1/2 text-right mb-2'><DateRangeSelector onRangeChange={onRangeChange} /></div>
  </div>
     <hr className='border-1'/>
<PerformanceChart  leads={ filterLeads} customers={filterCustomers} submissions={filterSubmissions}/>
</div>


  {/* for leads  */}
{/* <div className='mt-10 bg-[#05051A] shadow-md shadow-cyan-400  rounded-sm'>
  <h1 className="text-xl font-semibold  text-center text-white ">Leads</h1>
  <div className='text-right mb-2'><DateRangeSelector onRangeChange={onRangeChange}/></div>

  <div className='w-full   flex flex-col md:flex-row items-center justify-between gap-16 '>
<div className='w-full lg:w-1/2   '>
  <Leads_bar leads={filterLeads.rawData} />

</div>

 <div className=' w-full lg:w-1/2'>
<Leads_pie leads={filterLeads.rawData}/>
  
</div>

  </div>
 


  <div>

  </div>


</div> */}

  {/* for customers  */}
{/* <div className='mt-10 bg-[#05051A] shadow-md shadow-cyan-400 rounded-sm'>
  <h1 className="text-xl font-semibold text-center text-white">Customers</h1>
  <div className='text-right mb-2'><DateRangeSelector onRangeChange={onRangeChange} /></div>

  <div className='w-full flex flex-col md:flex-row items-center justify-between gap-16'>
    <div className='w-full lg:w-1/2   '>
      <Customer_bar customers={filterCustomers.rawData} />
    </div>
    <div className='w-full lg:w-1/2  '>
      <Customers_pie customers={filterCustomers.rawData} />
    </div>
  </div>
</div> */}

  {/* for submissions  */}
<div className='mt-10 bg-white shadow-md  rounded-sm'>
  <h1 className="text-xl font-semibold text-center text-white">Submissions</h1>
  <div className='text-right mb-2'><DateRangeSelector onRangeChange={onRangeChange} /></div>

  <div className='w-full flex flex-col md:flex-row items-center justify-between gap-16 '>

    <div className='w-full lg:w-1/2' >
<SubmissionsDetails/>
<div>

</div>
    </div>
    {/* <div className='w-full lg:w-1/2  '>
      <Submission_bar submissions={filterSubmissions.rawData} />
    </div> */}
    <div className='w-full lg:w-1/2  '>
      <Submission_pie submissions={filterSubmissions.rawData} />
    </div>
  </div>
</div>


{/* for tasks */}
{/* <div className='mt-10 bg-[#05051A] shadow-md shadow-cyan-400 rounded-sm'>
  <h1 className="text-xl font-semibold text-center text-white">Tasks</h1>
  <div className='text-right mb-2'><DateRangeSelector onRangeChange={onRangeChange} /></div>

  <div className='w-full flex flex-col md:flex-row items-center justify-between gap-16'>
    <div className='w-full lg:w-1/2  '>
      <Task_Priority tasks={tasks} />
    </div>
    <div className='w-full lg:w-1/2  '>
      <Task_Status tasks={tasks} />
    </div>
  </div>
</div> */}

    </div>
    
    </>
  )
}

export default AdminDash_Compo