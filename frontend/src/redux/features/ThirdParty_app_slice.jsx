import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";

// GET ALL APPS
export const getApps = createAsyncThunk(
  "third_party_apps/get_apps",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("third_party_apps/get_apps");

      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Something went wrong");
    }
  }
);


const thirdpartyApp = createSlice({
    name: "thirdpartyapp",
    initialState: {
        apps: [],

        loading: false,
        error: null,
    },
    reducers: {},

    extraReducers: (builder) => {
        builder

            // CREATE TASK
            .addCase(getApps.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getApps.fulfilled, (state, action) => {
                state.loading = false;
                if (action.payload?.data) {
                 state.apps = action.payload.data.apps;
                }
            })
            .addCase(getApps.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || action.error.message;
            })
    }
})

export default thirdpartyApp.reducer