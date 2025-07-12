import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { shallowEqual } from 'react-redux';
import { useState } from 'react';
import Sidebar from '../components/Sidebar'
import { Users, FileText, Send } from 'lucide-react';
import Leads_pie from '../components/Admin_charts/Leads/Leads_pie';
import Leads_bar from '../components/Admin_charts/Leads/Leads_bar';
import Customer_bar from '../components/Admin_charts/customers/Customer_bar';
import Customers_pie from '../components/Admin_charts/customers/Customers_pie';


import { useNavigate } from 'react-router-dom';
import { admin_dashboard } from '../redux/features/Admin_das_slice';
import Submission_bar from '../components/Admin_charts/submissions/Submission_bar';
import Submission_pie from '../components/Admin_charts/submissions/Submission_pie';
import Task_Priority from '../components/Admin_charts/Tasks/Task_Priority';
import Task_Status from '../components/Admin_charts/Tasks/Task_Status';
const Admin_dashboard = () => {
  
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const user_info = useSelector((state)=> state.auth.user)

  const {loading, customers, leads, submissions,tasks, error} = useSelector((state)=> state.adminDashboard || {}, shallowEqual)


  useEffect(()=>{
dispatch(admin_dashboard())
  }, [])
  // Loader spinner
 if (loading) return (
  <div className="flex items-center justify-center min-h-screen">
    <span className="loader"></span>
  </div>
);
       console.log(customers, leads, submissions, tasks)
const stats = [
  { title: 'Total Leads', value: leads?.length || 0, bg: 'bg-blue-400', icon: <Send size={68} /> },
  { title: 'Total Customers', value: customers?.length || 0, bg: 'bg-green-500', icon: <Users size={68} /> },
  { title: 'Total Submissions', value: submissions?.length || 0, bg: 'bg-purple-500', icon: <FileText size={68} /> },
];



  return (
<>
 <div>
      <h1 className='text-white font-bold text-2xl mb-5'>Admin Dashboard</h1>
<div className=' text-xl font-bold   flex items-center justify-around py-4  bg-[#1E1E2D] rounded-md mt-2 border-1 border-white '>


    <div className='w-full px-6 py-8 text-white rounded-md'>
      <h1 className='text-4xl  font-bold text-white mb-3'>welcome back {user_info.name} </h1>
    
    </div>
  <button onClick={()=> navigate('/manage_user')} className='px-4 py-3 bg-red-600  text-white rounded-md mr-20 tracking-wider cursor-pointer hover:border-2 hover:border-white'>Employees</button>
 
</div>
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

  <div className='w-full flex items-center justify-between gap-16'>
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

export default Admin_dashboard