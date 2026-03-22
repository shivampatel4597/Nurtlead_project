import React, { Suspense, lazy } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Layouts & Components
import Public_Layout from "./components/Public_Layout";
import Protected_Layout from "./components/Protected_Layout";
import { Role_protectedroute } from "./components/Role_protectedroute";
import Redirectlogin from "./components/Redirectlogin";
import EmailCampaignDetails from "./Pages/EmailCampaignDetails";
import Template_designs from "./Pages/Template_designs";
import CampaignSetup from "./Pages/CampaignSetup";
import DesignEmail_Template from "./components/DesignEmail_Template";
import SendCampaign_Mails from "./Pages/SendCampaign_Mails";
import CreateManualLead from "./Pages/CreateManual_lead";
import VerifiedDomain from "./Pages/VerifiedDomain";
import Primarydashboard from "./components/Primarydashboard";
import Workflowdashboard from "./Pages/Workflowdashboard";
import ManualWorkflow from "./Pages/ManualWorkflow";
// Lazy-loaded Pages (Code Splitting)
const Home = lazy(() => import("./Pages/Home"));
const Leads = lazy(() => import("./Pages/Leads"));
// const CreateLead = lazy(() => import("./Pages/CreateLead"));
const Support = lazy(() => import("./Pages/Support"));
const Manage_user = lazy(() => import("./Pages/Manage_user"));
// const EditLead = lazy(() => import("./Pages/EditLead"));
const Settings = lazy(() => import("./Pages/Settings"));
const EditUser = lazy(() => import("./Pages/EditUser"));
const Customer = lazy(() => import("./Pages/Customer"));
const Sign = lazy(() => import("./Pages/Sign"));
const Task_page = lazy(() => import("./Pages/Task_page"));
const Register_companies = lazy(() => import("./Pages/Register_companies"));
const Submission = lazy(() => import("./Pages/Submission"));
const EditSubmission = lazy(() => import("./Pages/EditSubmission"));
const Dashboard = lazy(() => import("./Pages/Dashboard"));
const Create_Employee = lazy(() => import("./Pages/Create_Employee"));
const Admin_Calender = lazy(() => import("./Pages/Admin_Calender"));
const Notauthorize = lazy(() => import("./Pages/Notauthorize"));
const Alloted_task = lazy(() => import("./Pages/Alloted_task"));
const Tickets = lazy(() => import("./Pages/Tickets"));
const Ticket_ChatPage = lazy(() => import("./Pages/Ticket_ChatPage"));
const FAQs = lazy(() => import("./Pages/FAQs"));
const Email = lazy(() => import("./Pages/EmailCampaign"));
const Email_smtp = lazy(() => import("./Pages/Email_smtp"));
const Webhook_Connec = lazy(() => import("./Pages/Webhook_Connec"));
const ProfileEdit = lazy(() => import("./Pages/ProfileEdit"));
const Admin_alltask = lazy(() => import("./Pages/Admin_alltask"));
const Completed_task = lazy(() => import("./Pages/Completed_task"));
const Todo_List = lazy(() => import("./Pages/Todo_List"));
const Services = lazy(() => import("./Pages/Services"));
const AnnouncementPage = lazy(() => import("./Pages/AnnouncementPage"));
const AnnouncementForm = lazy(() => import("./Pages/AnnouncementForm"));
const CreateNewPassword = lazy(() => import("./Pages/CreateNewPassword"));
const SendResetPasswordMail = lazy(() => import("./Pages/SendResetPasswordMail"));
const Workflow = lazy(() => import("./Pages/Workflow"));
const Workflowdetails = lazy(() => import("./Pages/Workflowdetails"));
const VerifiedEmails = lazy(()=> import("./Pages/VerifiedEmails"))
function App() {

  return (
    <Router>
      <Suspense
        fallback={
          <div className="flex justify-center items-center h-screen text-gray-500 text-lg">
            Loading...
          </div>
        }
      >
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Public_Layout />}>
            <Route index element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/reset_password" element={<CreateNewPassword />} />
            <Route path="/mail_resetpassword" element={<SendResetPasswordMail />} />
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

          {/* Protected Routes */}
          <Route element={<Protected_Layout />}>
            {/* Dashboard */}
            <Route
              path="/dashboard"
              element={
                <Role_protectedroute allowedRoles={["admin", "superadmin", "employee", "manager"]}>
               <Dashboard/>
                </Role_protectedroute>
              }
            />


                       {/*workflow Dashboard */}
            <Route
              path="/workflow_dashboard"
              element={
                <Role_protectedroute allowedRoles={["admin",  "employee", "manager"]}>
                 <Workflowdashboard/>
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
            {/* <Route
              path="/createLeads/:workflowId"
              element={
                <Role_protectedroute allowedRoles={["admin", "manager"]}>
                  <CreateLead />
                </Role_protectedroute>
              }
            /> */}

                <Route
              path="/create_manual_leads/:manualLeadCategoryId"
              element={
                <Role_protectedroute allowedRoles={["admin", "manager"]}>
                 <CreateManualLead/>
                </Role_protectedroute>
              }
            />
            {/* <Route
              path="/editLeads/:id"
              element={
                <Role_protectedroute allowedRoles={["admin", "manager"]}>
                  <EditLead />
                </Role_protectedroute>
              }
            /> */}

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
            <Route path="/customers" element={
                    <Role_protectedroute allowedRoles={["admin", "manager", "employee"]}>
                  <Customer/>
                </Role_protectedroute>
            } />
        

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

            {/* Registered Companies */}
            <Route
              path="/registered_companies"
              element={
                <Role_protectedroute allowedRoles={["superadmin"]}>
                  <Register_companies />
                </Role_protectedroute>
              }
            />

            {/* Announcements */}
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
                  <AnnouncementForm />
                </Role_protectedroute>
              }
            />

            {/* Todo */}
            {/* <Route
              path="/manage_todo"
              element={
                <Role_protectedroute allowedRoles={["superadmin", "admin", "manager", "employee"]}>
                  <Todo_List />
                </Role_protectedroute>
              }
            /> */}

            {/* Calendar */}
            <Route
              path="/calendar"
              element={
                <Role_protectedroute allowedRoles={["superadmin", "admin", "manager", "employee"]}>
                  <Admin_Calender />
                </Role_protectedroute>
              }
            />

            {/* Support / Tickets */}
            <Route
              path="/support_ticket"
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
              path="/email_campaign"
              element={
                <Role_protectedroute allowedRoles={["admin"]}>
                  <Email />
                </Role_protectedroute>
              }
            />

            <Route
              path="/campaign_details/:campaignId"
              element={
                <Role_protectedroute allowedRoles={["admin", "manager"]}>
                  <EmailCampaignDetails />
                </Role_protectedroute>
              }
            />


            <Route
              path="/campaign_setup"
              element={
                <Role_protectedroute allowedRoles={["admin", "manager"]}>
                  <CampaignSetup />
                </Role_protectedroute>
              }
            />
                   <Route
              path="/design_email_template"
              element={
                <Role_protectedroute allowedRoles={["admin", "manager"]}>
                  <DesignEmail_Template/>
                </Role_protectedroute>
              }
            />

            <Route
              path="/template_designs"
              element={
                <Role_protectedroute allowedRoles={["admin", "manager"]}>
                  <Template_designs />
                </Role_protectedroute>
              }
            />

                       <Route
              path="/campaign_mails_share"
              element={
                <Role_protectedroute allowedRoles={["admin", "manager"]}>
            <SendCampaign_Mails/>
                </Role_protectedroute>
              }
            />

                <Route
              path="/verified_emails"
              element={
                <Role_protectedroute allowedRoles={["admin"]}>
                 <VerifiedEmails/>
                </Role_protectedroute>
              }
            />

              <Route
              path="/verified_domains"
              element={
                <Role_protectedroute allowedRoles={["admin"]}>
                <VerifiedDomain/>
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
            {/* <Route
              path="/smtp_setup"
              element={
                <Role_protectedroute allowedRoles={["admin"]}>
                  <Email_smtp />
                </Role_protectedroute>
              }
            /> */}

            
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

            {/* Workflows */}
            <Route
              path="/workflows"
              element={
                <Role_protectedroute allowedRoles={["admin"]}>
                  <Workflow />
                </Role_protectedroute>
              }
            />
  
        

            <Route
              path="/workflows/:workflow_id"
              element={
                <Role_protectedroute allowedRoles={["admin"]}>
                  <Workflowdetails />
                </Role_protectedroute>
              }
            />



            {/* Manual workflow */}

                     <Route
              path="/manual_workflow"
              element={
                <Role_protectedroute allowedRoles={["admin"]}>
                  <ManualWorkflow/>
                </Role_protectedroute>
              }
            />

            {/* Settings */}
            {/* <Route
              path="/set"
              element={
                <Role_protectedroute allowedRoles={["admin"]}>
                  <Settings />
                </Role_protectedroute>
              }
            /> */}
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
