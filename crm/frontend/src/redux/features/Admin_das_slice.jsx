import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchLeads } from "./leadSlice";
import { fetchSubmission } from "./submissionSlice";
import { fetchCustomer } from "./customerSlice";

// Async Thunk to fetch all dashboard-related data
export const admin_dashboard = createAsyncThunk(
  'adminDashboard/fetchAll',
  async (_, { dispatch }) => {
    const [leadsRes, submissionsRes, customersRes] = await Promise.all([
      dispatch(fetchLeads()),
      dispatch(fetchSubmission()),
      dispatch(fetchCustomer())
    ]);


    console.log( customersRes.payload, submissionsRes.payload)
    return {
      leads: leadsRes.payload,
      submissions: submissionsRes.payload,
      customers: customersRes.payload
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
        console.log(action.payload.customers)
        state.customers = action.payload.customers;
        state.submissions = action.payload.submissions;
        state.leads = action.payload.leads;
      })
      .addCase(admin_dashboard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });
  },
});

export default admin_dashboard_slice.reducer;
