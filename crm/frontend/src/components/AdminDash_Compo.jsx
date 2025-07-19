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
<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 py-4 h-50 mt-5'>
  { stats.map((card, index)=>(
         <div key={index} className={`group  ${card.bg} border-1 border-gray-100 shadow-md rounded-lg p-4  flex items-center justify-between`}>
         <div className=' w-3/4 flex flex-col gap-6'>
           <h4 className='text-white text-xl font-bold'> {card.title}</h4>
           <p className='text-5xl  font-semibold text-white'>{card.value}</p>
         </div>
         <div className='text-3xl group-hover:text-4xl text-gray-600'>
  {card.icon}
         </div>
         <div>
         
         </div>
         
           </div>

  ))

  }
 
  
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