import { combineReducers } from "@reduxjs/toolkit";
import { logout } from "./features/authSlice";

import lead from './features/leadSlice';
import user from './features/userSlice';
import auth from './features/authSlice';
import task from './features/taskSlice';
import customer from './features/customerSlice';
import submission from './features/submissionSlice';
import company from './features/companySlice';
import adminDashboard from './features/Admin_das_slice';
import calendar from './features/CalendarSlice';
import ticket from './features/ticketSlice';
import superadminDashboard from './features/superadmin_slice';
import email from './features/EmailSlice';
import todo from './features/todoSlice';
import announcement from './features/AnnouncementSlice';
import thirdpartyapp from './features/ThirdParty_app_slice';
import workflow from './features/Workflow_Slice';
import manualLeadCategory from './features/ManualLeadCategoryslice';
import manuallead from './features/ManualLeadSlice'
import manualcustomer from './features/ManualCustomerSlice';


const appReducer = combineReducers({
  lead,
  user,
  auth,
  task,
  customer,
  submission,
  company,
  adminDashboard,
  calendar,
  ticket,
  superadminDashboard,
  email,
  todo,
  announcement,
  thirdpartyapp,
  workflow,
  manualLeadCategory,
  manuallead,
  manualcustomer
});

const rootReducer = (state, action) => {
  if (action.type === logout.type) {
    state = undefined; // 🔥 THIS CLEARS ALL REDUX STATE ON LOGOUT
  }
  return appReducer(state, action);
};

export default rootReducer;
