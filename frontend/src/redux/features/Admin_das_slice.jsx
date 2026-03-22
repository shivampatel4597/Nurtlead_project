import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";



// admin dashboard cards
export const admin_dashboard_cards = createAsyncThunk(
  'adminDashboard/cards',
  async (_, { rejectWithValue }) => {
    try {
    
      const res = await axiosInstance.get('/adminDashboard/cards');
  
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const PrimaryDashboardcards = createAsyncThunk(
  'adminDashboard/primary_dashboard_cards',
  async (_, { rejectWithValue }) => {
    try {

      const res = await axiosInstance.get('/adminDashboard/primary_dashboard_cards');
 
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Async Thunk to fetch workflow dashboard performance data
export const admin_dashboard_performance = createAsyncThunk(
  'adminDashboard/performance',
  async (performanceRange, { rejectWithValue }) => {
    try {
      // console.log("inside performance range", performanceRange)
      const res = await axiosInstance.post('/adminDashboard/performance', performanceRange);
      // console.log(res.data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Async Thunk to fetch primary dashboard performance data
export const PrimaryDashboardPerformance = createAsyncThunk(
  'adminDashboard/primary_dashboard_performance',
  async (performanceRange, { rejectWithValue }) => {
    try {
    
      const res = await axiosInstance.post('/adminDashboard/primary_dashboard_performance', performanceRange);

      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);


export const admin_dashboard_submissions = createAsyncThunk(
  'adminDashboard/submission',
  async (submissionRange, { rejectWithValue }) => {
    try {
  
      const res = await axiosInstance.post('/adminDashboard/submission', submissionRange);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Slice
const admin_dashboard_slice = createSlice({
  name: 'adminDashboard',
  initialState: {
    performance: [],
    primaryDashboardPerformance:[],
    submission: {},
    cards: {},
    primaryDashboardCards:{},
    loading: false,
    cardsLoading: false,
    cardsError: null,
    error: null,
    submissionLoading: false,
    submissionError: null,

  },
  extraReducers: (builder) => {
    builder


      // For fetching workflow performance data
      .addCase(admin_dashboard_performance.pending, (state) => {
        state.loading = true;
      })
      .addCase(admin_dashboard_performance.fulfilled, (state, action) => {
        state.loading = false;
        state.performance = action.payload.result || [];
      })
      .addCase(admin_dashboard_performance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

       // For fetching primary dashboard performance data
      .addCase(PrimaryDashboardPerformance.pending, (state) => {
        state.loading = true;
      })
      .addCase(PrimaryDashboardPerformance.fulfilled, (state, action) => {
        state.loading = false;
        state.primaryDashboardPerformance = action.payload.result || [];
      })
      .addCase(PrimaryDashboardPerformance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })


      // For fetching workflow submission data
      .addCase(admin_dashboard_submissions.pending, (state) => {
        state.submissionLoading = true;
      })
      .addCase(admin_dashboard_submissions.fulfilled, (state, action) => {
        state.submissionLoading = false;
        state.submission = action.payload.result;
      })
      .addCase(admin_dashboard_submissions.rejected, (state, action) => {
        state.submissionLoading = false;
        state.submissionError = action.payload || action.error.message;
      })

      


          // For fetching workflow dashboard cards data
      .addCase(admin_dashboard_cards.pending, (state) => {
        state.cardsLoading = true;
      })
      .addCase(admin_dashboard_cards.fulfilled, (state, action) => {
        state.cardsLoading= false;
        state.cards = action.payload.result;
      })
      .addCase(admin_dashboard_cards.rejected, (state, action) => {
        state.cardsLoading = false;
        state.cardsError = action.payload || action.error.message;
      })


             // For fetching Primary dashboard cards data
      .addCase(PrimaryDashboardcards.pending, (state) => {
        state.cardsLoading = true;
      })
      .addCase(PrimaryDashboardcards.fulfilled, (state, action) => {
        state.cardsLoading= false;
        state.primaryDashboardCards = action.payload.result;
      })
      .addCase(PrimaryDashboardcards.rejected, (state, action) => {
        state.cardsLoading = false;
        state.cardsError = action.payload || action.error.message;
      })
  },
});

export default admin_dashboard_slice.reducer;
