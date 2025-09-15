import React from 'react'
import './App.css'

// Pages
import Home from './ll.jsx/Home'
import Leads from './ll.jsx/Leads'
import CreateLead from './ll.jsx/CreateLead'
import Support from './ll.jsx/Support'
import Manage_user from './ll.jsx/Manage_user'
import EditLead from './ll.jsx/EditLead'
import Settings from './ll.jsx/Settings'
import EditUser from './ll.jsx/EditUser'
import Customer from './ll.jsx/Customer'
import Sign from './ll.jsx/Sign'
import Task_page from './ll.jsx/Task_page'
import Register_companies from './ll.jsx/Register_companies'
import Submission from './ll.jsx/Submission'
import EditCustomer from './ll.jsx/Editcustomer'
import EditSubmission from './ll.jsx/EditSubmission'
import Dashboard from './ll.jsx/Dashboard'
import Create_Employee from './ll.jsx/Create_Employee'
import Admin_Calender from './ll.jsx/Admin_Calender'
import Notauthorize from './ll.jsx/Notauthorize'
import Alloted_task from './ll.jsx/Alloted_task'
import Tickets from './ll.jsx/Tickets'
import Ticket_ChatPage from './ll.jsx/Ticket_ChatPage'
import FAQs from './ll.jsx/FAQs'
import Email from './ll.jsx/Email'
import Email_smtp from './ll.jsx/Email_smtp'
import Webhook_Connec from './ll.jsx/Webhook_Connec'
import ProfileEdit from './ll.jsx/ProfileEdit'
import Admin_alltask from './ll.jsx/Admin_alltask'
import Completed_task from './ll.jsx/Completed_task'
import Todo_List from './ll.jsx/Todo_List'
import Services from './ll.jsx/Services'
import AnnouncementPage from './ll.jsx/AnnouncementPage'

// Layouts & Components
import Public_Layout from './components/Public_Layout'
import Protected_Layout from './components/Protected_Layout'
import { Role_protectedroute } from './components/Role_protectedroute'
import RedirectIfLoggedIn from './components/RedirectIfloggedin'

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Router>
      <Routes>
        {/* public route */}
        <Route path="/" element={<Public_Layout />}>
          <Route index element={<Home />} />
          {/* <Route path='/services' element={<Services/>}/> */}

          <Route
            path="/signin"
            element={
              <RedirectIfLoggedIn>
                <Sign />
              </RedirectIfLoggedIn>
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
