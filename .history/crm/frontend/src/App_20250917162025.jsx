import React from 'react'
import './App.css'

// Pages
import Home from './Pages/Home'
import Leads from './Pages/Leads'
import CreateLead from './Pages/CreateLead'
import Support from './Pages/Support'
import Manage_user from './Pages/Manage_user'
import EditLead from './Pages/EditLead'
import Settings from './Pages/Settings'
import EditUser from './Pages/EditUser'
import Customer from './Pages/Customer'
import Sign from './Pages/Sign'
import Task_page from './Pages/Task_page'
import Register_companies from './Pages/Register_companies'
import Submission from './Pages/Submission'
import EditCustomer from './Pages/Editcustomer'
import EditSubmission from './Pages/EditSubmission'
import Dashboard from './Pages/Dashboard'
import Create_Employee from './Pages/Create_Employee'
import Admin_Calender from './Pages/Admin_Calender'
import Notauthorize from './Pages/Notauthorize'
import Alloted_task from './Pages/Alloted_task'
import Tickets from './Pages/Tickets'
import Ticket_ChatPage from './Pages/Ticket_ChatPage'
import FAQs from './Pages/FAQs'
import Email from './Pages/Email'
import Email_smtp from './Pages/Email_smtp'
import Webhook_Connec from './Pages/Webhook_Connec'
import ProfileEdit from './Pages/ProfileEdit'
import Admin_alltask from './Pages/Admin_alltask'
import Completed_task from './Pages/Completed_task'
import Todo_List from './Pages/Todo_List'
import Services from './Pages/Services'
import AnnouncementPage from './Pages/AnnouncementPage'

// Layouts & Components
import Public_Layout from './components/Public_Layout'
import Protected_Layout from './components/Protected_Layout'
import { Role_protectedroute } from './components/Role_protectedroute'
import Redirectlogin from './components/Redirectlogin'

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import AnnouncementForm from './Pages/AnnouncementForm'
import Reset_Password from './Pages/CreateNewPassword'
import CreateNewPassword from './Pages/CreateNewPassword'
import SendResetPasswordMail from './Pages/SendResetPasswordMail'

function App() {
  return (
    <Router>
      <Routes>
        {/* public route */}
        <Route path="/" element={<Public_Layout />}>
          <Route index element={<Home />} />
          {/* <Route path='/services' element={<Services/>}/> */}

    {/* new  password set */}
          <Route path="/reset_password" 
             element={<CreateNewPassword/>}
          />

           {/* send reset password mail*/}
          <Route path="/mail_resetpassword" 
             element={<SendResetPasswordMail/>}
          />
          <Route
            path="/signin"
            element={
             
              <Redirectlogin>

                <Sign />
              </Redirectlogin>
          
            }
          />
        </Route>

        <Route path="/notauthorized" element={<Notauthorize />} />

        {/* Protected route */}
        <Route element={<Protected_Layout />}>
          {/* Dashboard */}
          <Route
            path="/dashboard"
            element={
              <Role_protectedroute allowedRoles={["admin", "superadmin", "employee", "manager"]}>
                <Dashboard />
              </Role_protectedroute>
            }
          />

          {/* Tickets */}
          <Route
            path="/tickets"
            element={
              <Role_protectedroute allowedRoles={["superadmin"]}>
                <Support />
              </Role_protectedroute>
            }
          />

          <Route
            path="/set"
            element={
              <Role_protectedroute allowedRoles={["admin"]}>
                <Settings />
              </Role_protectedroute>
            }
          />

          {/* Leads */}
          <Route
            path="/leads"
            element={
              <Role_protectedroute allowedRoles={["admin", "manager", "employee"]}>
                <Leads />
              </Role_protectedroute>
            }
          />

          <Route
            path="/createLeads"
            element={
              <Role_protectedroute allowedRoles={["admin", "manager"]}>
                <CreateLead />
              </Role_protectedroute>
            }
          />

          <Route
            path="/editLeads/:id"
            element={
              <Role_protectedroute allowedRoles={["admin", "manager"]}>
                <EditLead />
              </Role_protectedroute>
            }
          />

          {/* Users */}
          <Route
            path="/manage_user"
            element={
              <Role_protectedroute allowedRoles={["admin"]}>
                <Manage_user />
              </Role_protectedroute>
            }
          />

          <Route
            path="editUsers/:id"
            element={
              <Role_protectedroute allowedRoles={["admin"]}>
                <EditUser />
              </Role_protectedroute>
            }
          />

          <Route
            path="/create_employee"
            element={
              <Role_protectedroute allowedRoles={["admin"]}>
                <Create_Employee />
              </Role_protectedroute>
            }
          />

          {/* Customers */}
          <Route path="/customers" element={<Customer />} />
          <Route path="/editCustomers/:id" element={<EditCustomer />} />

          {/* Submissions */}
          <Route
            path="/submission"
            element={
              <Role_protectedroute allowedRoles={["admin", "manager", "employee"]}>
                <Submission />
              </Role_protectedroute>
            }
          />
          <Route
            path="/editSubmissions/:id"
            element={
              <Role_protectedroute allowedRoles={["admin", "manager"]}>
                <EditSubmission />
              </Role_protectedroute>
            }
          />

          {/* Tasks */}
          <Route
            path="/create_task"
            element={
              <Role_protectedroute allowedRoles={["admin", "superadmin", "employee", "manager"]}>
                <Task_page />
              </Role_protectedroute>
            }
          />

          <Route
            path="/alloted_task"
            element={
              <Role_protectedroute allowedRoles={["admin", "superadmin", "employee", "manager"]}>
                <Alloted_task />
              </Role_protectedroute>
            }
          />

          <Route
            path="/all_task"
            element={
              <Role_protectedroute allowedRoles={["admin"]}>
                <Admin_alltask />
              </Role_protectedroute>
            }
          />

          <Route
            path="/completed_task"
            element={
              <Role_protectedroute allowedRoles={["admin"]}>
                <Completed_task />
              </Role_protectedroute>
            }
          />

          {/* Registered Companies (superadmin) */}
          <Route
            path="/registered_companies"
            element={
              <Role_protectedroute allowedRoles={["superadmin"]}>
                <Register_companies />
              </Role_protectedroute>
            }
          />

          {/* Announcements (superadmin) */}
          <Route
            path="/announcements"
            element={
              <Role_protectedroute allowedRoles={["superadmin"]}>
                <AnnouncementPage />
              </Role_protectedroute>
            }
          />
           <Route
            path="/announcement_form"
            element={
              <Role_protectedroute allowedRoles={["superadmin"]}>
         <AnnouncementForm/>
              </Role_protectedroute>
            }
          />

      

          {/* Todo */}
          <Route
            path="/manage_todo"
            element={
              <Role_protectedroute allowedRoles={["superadmin", "admin", "manager", "employee"]}>
                <Todo_List />
              </Role_protectedroute>
            }
          />

          {/* Calendar */}
          <Route
            path="/calendar"
            element={
              <Role_protectedroute allowedRoles={["superadmin", "admin", "manager", "employee"]}>
                <Admin_Calender />
              </Role_protectedroute>
            }
          />

          {/* Support */}
          <Route
            path="/support"
            element={
              <Role_protectedroute allowedRoles={["admin", "superadmin", "manager"]}>
                <Support />
              </Role_protectedroute>
            }
          />

          <Route
            path="/support/:id"
            element={
              <Role_protectedroute allowedRoles={["admin", "superadmin", "manager"]}>
                <Ticket_ChatPage />
              </Role_protectedroute>
            }
          />

          {/* Emails */}
          <Route
            path="/email"
            element={
              <Role_protectedroute allowedRoles={["admin"]}>
                <Email />
              </Role_protectedroute>
            }
          />

          {/* FAQs */}
          <Route
            path="/faq"
            element={
              <Role_protectedroute allowedRoles={["admin", "superadmin", "employee", "manager"]}>
                <FAQs />
              </Role_protectedroute>
            }
          />

          {/* Connectivity */}
          <Route
            path="/smtp_setup"
            element={
              <Role_protectedroute allowedRoles={["admin"]}>
                <Email_smtp />
              </Role_protectedroute>
            }
          />

          <Route
            path="/webhook_setup"
            element={
              <Role_protectedroute allowedRoles={["admin"]}>
                <Webhook_Connec />
              </Role_protectedroute>
            }
          />

          {/* Profile */}
          <Route
            path="/profile_edit"
            element={
              <Role_protectedroute allowedRoles={["superadmin", "admin"]}>
                <ProfileEdit />
              </Role_protectedroute>
            }
          />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
