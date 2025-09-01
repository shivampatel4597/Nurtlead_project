import React from 'react'
import Leads_bar from './Admin_charts/Leads/Leads_bar'
import Leads_pie from './Admin_charts/Leads/Leads_pie'
import Customer_bar from './Admin_charts/customers/Customer_bar'
import Customers_pie from './Admin_charts/customers/Customers_pie'
import Submission_bar from './Admin_charts/submissions/Submission_bar'
import Submission_pie from './Admin_charts/submissions/Submission_pie'
import Task_Priority from './Admin_charts/Tasks/Task_Priority'
import Task_Status from './Admin_charts/Tasks/Task_Status'
import PerformanRangeSelector from './PerformanRangeSelector'
import DateRangeSelector from './PerformanRangeSelector'
import PerformanceChart from './PerformanceChart'
import { chartFiltered_data } from '../../utils/chartFiltered_data'
import { useState } from 'react'
import { subDays, format } from 'date-fns'
import { SubmissionsDetails } from './SubmissionsDetails'
import CalendarToday from './CalendarToday'
import WeeklyTaskSnapshot from './WeeklyTaskSnapshot'
import AllotedTaskSnapshot from './AllotedTaskSnapshot'



const AdminDash_Compo = ({customers, leads, submissions, tasks,allotedTask, stats , role}) => {

const [range, setRange] = useState({performance:{rangeType:'7days'}, submissions:{rangeType:'7days'}})
  const onRangeChange = (name, obj)=>{
 console.log(name, obj )
    setRange((prev)=>({
      ...prev, [name]:obj
    }))
   
   
    }
     console.log(range)

    const filterStats = stats.filter((stat)=> stat.roles.includes(role))

   const filterCustomers = 
  chartFiltered_data([...customers], range.performance.rangeType, range.performance.startDate, range.performance.endDate)


const filterLeads =  chartFiltered_data([...leads],  range.performance.rangeType, range.performance.startDate, range.performance.endDate)
  

const filterSubmissions =  chartFiltered_data([...submissions],  range.performance.rangeType, range.performance.startDate, range.performance.endDate)

const  filterSubmissionsPie_data = chartFiltered_data([...submissions],  range.submissions.rangeType, range.submissions.startDate, range.submissions.endDate)

      // console.log(filterLeads)
  return (

  
    <>
    <div>
        {/* cards stats  */}
  <div>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-6 mt-6">
 {filterStats.map((card, index) => 

 (
  
  <div 
    key={index}
    className={`group rounded-2xl p-4 flex items-center  justify-center 
     
      transition-all duration-300 ease-in-out transform hover:scale-105 border-l-6 ${card.borderColor} shadow-md shadow-gray-400`}
  >

    <div className='flex flex-col items-start gap-4  w-full h-full text-black '>
    {/* Text Section */}
    <div className="flex items-center justify-between   gap-20 w-full ">
     {/* Icon Section */}
    <div className={`w-12 h-12 flex items-center justify-center rounded-md p-2 
      backdrop-blur-md ${card.bg} text-white text-2xl shadow-md
      group-hover:scale-110 transition-transform duration-300`}>
      {card.icon}
    </div>
      {/* <p className={`text-sm font-bold text-white   px-2 py-1 rounded-full  ${card.bg}`}>+12%</p> */}
    </div>
    <div className='w-full flex items-start justify-between '>
      <div>
           <h4 className="text-black text-md font-semibold tracking-wide">
        {card.title}
      </h4>
       <p className="text-4xl font-bold text-black">{card.value}</p>
        </div>

<div className='flex flex-col items-start border border-white/30 gap-3 p-2 rounded'>
  {card.details && (
    <table className="text-white text-sm border border-white/30 border-collapse w-full">
      <tbody>
        {card.details.highPriority !== undefined && (
          <tr className="border border-black">
            <td className="border border-black px-2 py-1 bg-red-500">
              <span className='bg-red-500 text-white px-1 py-[0.5] font-semibold rounded-sm'>
                High
              </span>
            </td>
            <td className="border border-black bg-yellow-200 text-black px-2 py-1">
              {card.details.highPriority}
            </td>
          </tr>
        )}
        {card.details.overdue !== undefined && (
          <tr className="border border-black">
            <td className="border border-black px-2 py-1 bg-red-500">
              <span className='bg-red-500 text-white px-1 py-[0.5] font-semibold rounded-sm'>
                Overdue
              </span>
            </td>
            <td className="border border-black bg-yellow-200 text-black px-2 py-1">
              {card.details.overdue}
            </td>
          </tr>
        )}
      </tbody>
    </table>
  )}
</div>

   
     
      </div>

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
  <div className='w-full md:w-1/2 text-right mb-2'><PerformanRangeSelector name="performance" onRangeChange={onRangeChange} /></div>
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
  {/* <h1 className="text-xl font-semibold text-center text-black">Submissions</h1>
  <div className='text-right mb-2 p-6'><PerformanRangeSelector name="submissions" onRangeChange={onRangeChange} /></div> */}
  <div className='flex flex-col md:flex-row items-center  justify-between py-2 px-6 '>
 <h2 className=" text-l lg:text-xl font-bold text-gray-800 ">
      Submissions
        </h2>
  <div className='w-full md:w-1/2 text-right mb-2'><PerformanRangeSelector name="submissions" onRangeChange={onRangeChange} /></div>
  </div>

  <div className='w-full flex flex-col md:flex-row items-center justify-between gap-16 p-6'>

    <div className='w-full lg:w-1/2 ' >
       <h2 className="text-xl  text-center font-bold text-gray-800 mb-6">Submission Funnel</h2>
<SubmissionsDetails submissions={submissions} />
<div>

</div>
    </div>
  
    <div className='w-full lg:w-1/2 shadow-md shadow-gray-400 rounded-sm'>
      <Submission_pie submissions={filterSubmissionsPie_data.rawData} />
    </div>
  </div>
</div>

{/* for calender Events today and supporttickets */}
<div className='mt-10 bg-white text-black  rounded-sm'>



  <div className='w-full flex flex-col md:flex-row items-center justify-between gap-16 p-6  '>
    <div className='w-full lg:w-1/2'>
      <h1 className="text-xl font-semibold text-center text-black">Calander Events</h1>
      <CalendarToday/>
    </div>

  {/* for assigned task and alloted task */}
   
   {role === "admin" ?  <div className='w-full lg:w-1/2'>
      <h1 className="text-xl font-semibold text-center text-black">Task Snapshot</h1>
 <WeeklyTaskSnapshot tasks={tasks}/>

    </div> : 
    
    <div className='w-full lg:w-1/2'>
      <h1 className="text-xl font-semibold text-center text-black">Task Snapshot</h1>
    <AllotedTaskSnapshot tasks={allotedTask}/>
    </div> 

   }
    

    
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