import { configureStore } from '@reduxjs/toolkit';

import leadReducer from './features/leadSlice';
import userReducer from './features/userSlice';
import authReducer from './features/authSlice';
import taskReducder from './features/taskSlice';
import customerReducer from './features/customerSlice';
import submissionReducer from './features/submissionSlice'
import companyReducer from './features/companySlice'
import admindashboardReducer from './features/Admin_das_slice'
import calendarReducer from './features/CalendarSlice'
import ticketReducer from './features/ticketSlice'
import superadmindashboardReducer from './features/superadmin_slice'
import emailReducer from './features/EmailSlice'
import todoReducer from './features/todoSlice'
import announcementReducer from './features/AnnouncementSlice'
import thirdpartyappReducer from './features/ThirdParty_app_slice'
import workflowReducer from './features/Workflow_Slice'
import manualLeadReducer from './features/Manual_lead_slice'
const store = configureStore({
  reducer: {
    lead: leadReducer,
    user: userReducer,
    auth: authReducer,
    task: taskReducder,
    customer: customerReducer,
    submission: submissionReducer,
    company: companyReducer,
    adminDashboard: admindashboardReducer,
    calendar: calendarReducer,
    ticket: ticketReducer,
    superadminDashboard: superadmindashboardReducer,
    email: emailReducer,
    todo: todoReducer,
    announcement: announcementReducer,
    thirdpartyapp: thirdpartyappReducer,
    workflow: workflowReducer,
    manualLeadCategory: manualLeadReducer
  }
});

export default store;
