import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";



// admin dashboard cards
export const admin_dashboard_cards = createAsyncThunk(
  'adminDashboard/cards',
  async (_, { rejectWithValue }) => {
    try {
      console.log("inside cards")
      const res = await axiosInstance.get('/adminDashboard/cards');
      console.log(res.data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Async Thunk to fetch performance data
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

export const admin_dashboard_submissions = createAsyncThunk(
  'adminDashboard/submission',
  async (submissionRange, { rejectWithValue }) => {
    try {
      console.log("inside submison range", submissionRange)
      const res = await axiosInstance.post('/adminDashboard/submission', submissionRange);
      // console.log(res.data);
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
    submission: {},
    cards: {},
    loading: false,
    cardsLoading: false,
    cardsError: null,
    error: null,
    submissionLoading: false,
    submissionError: null,

  },
  extraReducers: (builder) => {
    builder


      // For fetching performance data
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



      // For fetching performance data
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



          // For fetching cards data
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
      });
  },
});

export default admin_dashboard_slice.reducer;
