import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchLeads } from "./leadSlice";
import { fetchSubmission } from "./submissionSlice";
import { fetchCustomer } from "./customerSlice";
import { getTask } from "./taskSlice";
import { fetchAllotedTask } from "./taskSlice";
// Async Thunk to fetch all dashboard-related data
export const admin_dashboard = createAsyncThunk(
  'adminDashboard/fetchAll',
  async (_, { dispatch }) => {
    const [leadsRes, submissionsRes, customersRes, taskRes, allotedTaskRes] = await Promise.all([
      dispatch(fetchLeads()),
      dispatch(fetchSubmission()),
      dispatch(fetchCustomer()),
      dispatch(getTask()),
      dispatch(fetchAllotedTask())
    ]);

// console.log("in slic alloted", allotedTaskRes.payload)

    return {
      leads: leadsRes.payload,
      submissions: submissionsRes.payload,
      customers: customersRes.payload,
      tasks: taskRes.payload,
      allotedTask : allotedTaskRes.payload
    };
  }
);

// Slice to manage dashboard state
const admin_dashboard_slice = createSlice({
  name: 'adminDashboard',
  initialState: {
    loading: false,
    customers: [],
    submissions: [],
    leads: [],
    tasks:[],
    allotedTask:[],
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(admin_dashboard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(admin_dashboard.fulfilled, (state, action) => {
        state.loading = false;
       
        state.customers = action.payload.customers;
        state.submissions = action.payload.submissions;
        state.leads = action.payload.leads;
        state.tasks = action.payload.tasks
        state.allotedTask = action.payload.allotedTask
      })
      .addCase(admin_dashboard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });
  },
});

export default admin_dashboard_slice.reducer;
