import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";

export const superadmin_dashboard = createAsyncThunk(
  "dashboard/fetchSuperadminDashboard",
  async (_, thunkAPI) => {
    try {
      const [ticketsRes, leadsRes, companiesRes] = await Promise.all([
        axiosInstance.get("/ticket/superadmin/All_tickets"),
        axiosInstance.get("/leads/superadmin/All_leads"),
        axiosInstance.get("/company/getAll_companies"), // 👈 Fetch companies here
      ]);

      console.log( companiesRes.data)
      return {
        tickets: ticketsRes.data,
        leads: leadsRes.data,
        companies: companiesRes.data, // 👈 Include in return
      };
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

const superadmin_dashboard_slice = createSlice({
  name: "superadminDashboard",
  initialState: {
    loadingg: false,
    totalLeads: [],
    totalTickets: [],
    totalCompanies: [], // 👈 Add companies to state
    errorr: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(superadmin_dashboard.pending, (state) => {
        state.loadingg = true;
        state.error = null;
      })
      .addCase(superadmin_dashboard.fulfilled, (state, action) => {
        state.loadingg = false;
        state.totalLeads = action.payload.leads.allLeads;
        console.log(state.totalLeads)
        state.totalTickets = action.payload.tickets.allTickets;
        console.log(state.totalTickets)
        state.totalCompanies = action.payload.companies; 
      })
      .addCase(superadmin_dashboard.rejected, (state, action) => {
        state.loadingg = false;
        state.error = action.payload || "Something went wrong";
      });
  },
});

export default superadmin_dashboard_slice.reducer;
