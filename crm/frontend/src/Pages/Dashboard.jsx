import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { shallowEqual } from 'react-redux';
import { useState } from 'react';
import { Users, FileText, Send, Building2, UserCheck , Tickets} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AdminDash_Compo from '../components/AdminDash_Compo';
import SuperadminDash_Compo from '../components/SuperadminDash_Compo';
import { admin_dashboard } from '../redux/features/Admin_das_slice';
import { superadmin_dashboard } from '../redux/features/superadmin_slice';




const Dashboard = () => {
  
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const user_info = useSelector((state)=> state.auth.user)

  const {loading, customers, leads, submissions,tasks, error} = useSelector((state)=> state.adminDashboard || {}, shallowEqual)
  const {loadingg, totalLeads, totalTickets, totalCompanies, errorr} = useSelector((state)=>state.superadminDashboard || {}, shallowEqual )
  console.log("leads", leads)
  // active companies
  const totalActive_companies = totalCompanies.filter((company)=>company.company.status.toLowerCase() === 'active'  )
  const isValidRole = ['admin', 'manager', 'employee'].includes(user_info?.role)
  const role = user_info?.role
 useEffect(() => {   
    // Trigger effect only if user has a valid role
    if(isValidRole){
      dispatch(admin_dashboard());
    }else if(role === "superadmin"){
      dispatch(superadmin_dashboard())
    }
  }, [user_info, dispatch]);

  // Loader spinner
 if (loading) return (
  <div className="flex items-center justify-center min-h-screen">
    <span className="loader"></span>
  </div>
);
      //  console.log(customers, leads, submissions, tasks)
const stats = [
  { title: 'Total Leads', value: leads?.length || 0, bg: 'bg-blue-400', icon: <Send size={68} color="white" /> },
  { title: 'Total Customers', value: customers?.length || 0, bg: 'bg-green-500', icon: <Users size={68} color="white" /> },
  { title: 'Total Submissions', value: submissions?.length || 0, bg: 'bg-purple-500', icon: <FileText size={68} color="white" /> },
];

const superAdminStats = [
  { title: 'Registered Companies', value: totalCompanies?.length || 0, bg: 'bg-blue-400', icon: <Building2 size={68} color="white" /> },
  { title: 'Active Companies', value: totalActive_companies?.length || 0, bg: 'bg-green-500', icon: <Users size={68} color="white"  /> },
  { title: 'Total Leads', value: totalLeads?.length || 0, bg: 'bg-purple-500', icon: <UserCheck size={68} color="white"  /> },
    { title: 'Support Tickets', value: totalTickets?.length || 0, bg: 'bg-yellow-500', icon: <Tickets size={68} color="white"  /> },
];


  return (
<>
 <div>

<div className=' text-xl font-bold   flex items-center justify-between py-4  bg-[#13111C] rounded-md mt-2  '>


    <div className='w-full  py-8 text-white rounded-md'>
      <h1 className='text-4xl  font-bold text-white mb-3'>Welcome back - {user_info.name} </h1>
    
    </div>
  <div  className='px-6 py-2 bg-red-600 text-[0.8rem]  text-white rounded-full  tracking-wider cursor-pointer hover:border-2 hover:border-white'>{user_info.role.toUpperCase()}</div>
 
</div>


<hr class="border-t border-gray-700" />




{isValidRole && (
<AdminDash_Compo stats={stats} customers={customers} leads={leads} submissions={submissions} tasks={tasks}/>
)}

{!isValidRole && (
<SuperadminDash_Compo superAdminStats={superAdminStats}/>
)}

   </div>

</>
  )
}

export default Dashboard