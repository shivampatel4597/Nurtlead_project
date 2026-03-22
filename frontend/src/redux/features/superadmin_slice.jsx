import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";

export const superadmin_dashboard_cards = createAsyncThunk(
  "superadminDashboard/cards",
  async (_, {rejectWithValue}) => {

    try {
      const res = await axiosInstance.get('/superadminDashboard/cards');
   
      return res.data;
    }  catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const All_Companies = createAsyncThunk(
  "superadminDashboard/all_companies",
  async (_, {rejectWithValue}) => {

    try {
      const res = await axiosInstance.get('/superadminDashboard/all_companies');
  
      return res.data;
    }  catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const superadmin_dashboard_slice = createSlice({
  name: "superadminDashboard",
  initialState: {
    cards: {},
    companies:[],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(superadmin_dashboard_cards.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(superadmin_dashboard_cards.fulfilled, (state, action) => {
        state.loading= false;
        state.cards = action.payload.result; 
      })
      .addCase(superadmin_dashboard_cards.rejected, (state, action) => {
        state.loading= false;
        state.error = action.payload || "Something went wrong";
      })

// all companies
      .addCase(All_Companies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(All_Companies.fulfilled, (state, action) => {
        state.loading= false;
        state.companies = action.payload.result; 
      })
      .addCase(All_Companies.rejected, (state, action) => {
        state.loading= false;
        state.error = action.payload || "Something went wrong";
      })
  },
});

export default superadmin_dashboard_slice.reducer;
