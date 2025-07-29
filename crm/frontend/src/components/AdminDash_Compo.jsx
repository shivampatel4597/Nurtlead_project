import React from 'react'
import Leads_bar from './Admin_charts/Leads/Leads_bar'
import Leads_pie from './Admin_charts/Leads/Leads_pie'
import Customer_bar from './Admin_charts/customers/Customer_bar'
import Customers_pie from './Admin_charts/customers/Customers_pie'
import Submission_bar from './Admin_charts/submissions/Submission_bar'
import Submission_pie from './Admin_charts/submissions/Submission_pie'
import Task_Priority from './Admin_charts/Tasks/Task_Priority'
import Task_Status from './Admin_charts/Tasks/Task_Status'
const AdminDash_Compo = ({customers, leads, submissions, tasks, stats }) => {
  return (
    <>
    <div>
        {/* cards stats  */}
  <div>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-6 mt-6">
  {stats.map((card, index) => (
    <div
      key={index}
      className={`group ${card.bg} shadow-lg rounded-xl p-5 flex items-center justify-between transition-transform duration-300 hover:scale-105`}
    >
      <div className="flex flex-col gap-4 w-3/4">
        <h4 className="text-white text-lg font-semibold tracking-wide">
          {card.title}
        </h4>
        <p className="text-4xl font-bold text-white">{card.value}</p>
      </div>

      <div className="flex items-center justify-center w-12 h-12 p-2 border-1  rounded-full bg-white/20 text-white text-2xl group-hover:scale-110 transition-transform duration-300">
        {card.icon}
      </div>
    </div>
  ))}
</div>

  </div>


  {/* for leads  */}
<div className='mt-5'>
  <h1 className='font-bold text-white text-2xl mb-5'>Leads</h1>

  <div className='w-full flex flex-col md:flex-row items-center justify-between gap-16'>
<div className='w-1/2  bg-gray-800 rounded-lg shadow-lg p-4  border-1 border-white '>
  <Leads_bar leads={leads} />

</div>

 <div className='w-1/2  bg-gray-800 rounded-lg shadow-lg p-4 border-1 border-white '>
<Leads_pie leads={leads}/>
  
</div>

  </div>
 


  <div>

  </div>


</div>

  {/* for customers  */}
<div className='mt-5'>
  <h1 className='font-bold text-white text-2xl mb-5'>Customers</h1>

  <div className='w-full flex items-center justify-between gap-16'>
<div className='w-1/2  bg-gray-800 rounded-lg shadow-lg p-4  border-1 border-white '>
<Customer_bar customers={customers}/>

</div>

 <div className='w-1/2  bg-gray-800 rounded-lg shadow-lg p-4 border-1 border-white '>
<Customers_pie customers={customers}/>
  
</div>

  </div>
 


  <div>

  </div>


</div>

  {/* for submissions  */}
<div className='mt-5'>
  <h1 className='font-bold text-white text-2xl mb-5'>Submissions</h1>

  <div className='w-full flex items-center justify-between gap-16'>
<div className='w-1/2  bg-gray-800 rounded-lg shadow-lg p-4  border-1 border-white '>
<Submission_bar submissions={submissions}/>

</div>

 <div className='w-1/2  bg-gray-800 rounded-lg shadow-lg p-4 border-1 border-white '>
<Submission_pie submissions={submissions}/>
  
</div>

  </div>
 


  <div>

  </div>


</div>

  {/* for tasks  */}
<div className='mt-5'>
  <h1 className='font-bold text-white text-2xl mb-5'>Tasks</h1>

  <div className='w-full flex items-center justify-between gap-16'>
<div className='w-1/2  bg-gray-800 rounded-lg shadow-lg p-4  border-1 border-white '>
<Task_Priority tasks={tasks}/>

</div>

 <div className='w-1/2  bg-gray-800 rounded-lg shadow-lg p-4 border-1 border-white '>
<Task_Status tasks={tasks}/>
  
</div>

  </div>
 


  <div>

  </div>


</div>
    </div>
    
    </>
  )
}

export default AdminDash_Compo