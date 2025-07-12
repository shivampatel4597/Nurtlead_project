import React from 'react'
import './App.css'
import Home from './Pages/Home'
import Navbar from './components/navbar'
import Login from './Pages/Sign'
import Leads from './Pages/Leads'
import CreateLead from './Pages/CreateLead'
import Dashborad from './Pages/Dashborad'

import Public_Layout from './components/Public_Layout'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Protected_Layout from './components/Protected_Layout'
import Manage_user from './Pages/Manage_user'
import EditLead from './Pages/EditLead'
import Roles_permission from './Pages/Roles_permission'
import EditUser from './Pages/EditUser'
import Customer from './Pages/Customer'
import Sign from './Pages/Sign'
import Task_page from './Pages/Task_page'
import Register_companies from './Pages/Register_companies'
import Submission from './Pages/Submission'
import EditCustomer from './Pages/Editcustomer'
import EditSubmission from './Pages/EditSubmission'
import Admin_dashboard from './Pages/Admin_dashboard'
import Create_Employee from './Pages/Create_Employee'
import { Role_protectedroute } from './components/Role_protectedroute'
import Admin_Calender from './Pages/Admin_Calender'
import NotAuthorized from './Pages/Notauthorized'


function App() {


  return (
    <Router>
      <Routes>
        {/* public route */}
        <Route path="/" element={<Public_Layout />}>
          <Route index element={<Home />} />
          <Route path="/signin" element={<Sign />} />
        
        </Route>

  <Route path ="/notauthorized" element={<NotAuthorized/>}/>

        {/* Protected route */}
        <Route element={<Protected_Layout />}>

          {/* for dashboards */}
          <Route
            path="/dashboard"
            element={
              <Role_protectedroute allowedRoles={['superadmin']}>
                <Dashborad />
              </Role_protectedroute>
            }
          />


          <Route
            path="/admin_dashboard"
            element={
              <Role_protectedroute allowedRoles={['admin']}>
                <Admin_dashboard />
              </Role_protectedroute>
            }
          />

          {/* for leads */}
          <Route path="/leads" element={<Leads />} />
          <Route path="/createLeads" element={<CreateLead />} /> 
          <Route path='/editLeads/:id' element={<EditLead />} />

          {/* for users */}
          <Route path="/manage_user" element={<Manage_user />} />
          <Route path="/roles_permission" element={<Roles_permission />} />
          <Route path='editUsers/:id' element={<EditUser />} />
          <Route path="/create_employee" element={<Create_Employee/>}/>

          {/* for customers */}
          <Route path='/customers' element={<Customer />} />
          <Route path='/editCustomers/:id' element={<EditCustomer />} />

          {/* for submission */}
          <Route path='/submission' element={<Submission />} />
          <Route path='/editSubmissions/:id' element={<EditSubmission />} />

          {/* for task */}
          <Route path='/task' element={  <Role_protectedroute allowedRoles={["admin"]}>
               <Task_page/>
            </Role_protectedroute>} />

          {/* for superadmin  */}
          {/* registeredCompanies */}
          <Route path='/registered_companies' element={
            <Role_protectedroute allowedRoles={["superadmin"]}>
               <Register_companies />
            </Role_protectedroute>
            
            
            } />


            {/* for calander sechduler */}
            <Route path = "/calendar"  element={<Admin_Calender/>}/>

        </Route>
      </Routes>




    </Router>
  )
}

export default App
