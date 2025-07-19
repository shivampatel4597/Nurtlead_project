import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


export const superadmin_dashboard = createAsyncThunk('superadminDashboard/fetchAll',async () =>{

  })

// Slice to manage dashboard state
const admin_dashboard_slice = createSlice({
  name: 'adminDashboard',
  initialState: {
    loading: false,
    customers: [],
    submissions: [],
    leads: [],
    tasks:[],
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
        state.tasks = action.payload.tasks
      })
      .addCase(admin_dashboard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });
  },
});

export default admin_dashboard_slice.reducer;
