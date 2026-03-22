import axiosInstance from "../../axios_utilities/axios_instance";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Send announcement
export const sendAnnouncement = createAsyncThunk(
  "announcement/send",
  async ({ announceData }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post(
        "/announcement/create_announcement",
        announceData
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Receive all announcements
export const receiveAnnouncement = createAsyncThunk(
  "announcement/receive",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/announcement/get_announcement");
      console.log("calling annoucment data ", res.data)
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);


// Receive announcement
export const deleteAnnouncement = createAsyncThunk(
  "announcement/delete",
  async ({id}, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.delete(`/announcement/${id}`);
      
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const Announcement_Slice = createSlice({
  name: "announcement",
  initialState: {
    announcements: [], // should be array, not string
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      // Sending
      .addCase(sendAnnouncement.pending, (state) => {
        state.loading = true;
      })
      .addCase(sendAnnouncement.fulfilled, (state, action) => {
        state.loading = false;
        state.announcements.push(action.payload.data); // add new announcement
      })
      .addCase(sendAnnouncement.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })


        // delete Announcement
      .addCase(deleteAnnouncement.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteAnnouncement.fulfilled, (state, action) => {
        state.loading = false;
        console.log(action.payload.data)
         state.announcements = state.announcements.filter((data)=> data._id !== action.payload.data._id); 
      })
      .addCase(deleteAnnouncement.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      // Receiving
      .addCase(receiveAnnouncement.pending, (state) => {
        state.loading = true;
      })
      .addCase(receiveAnnouncement.fulfilled, (state, action) => {
        state.loading = false;
       const newData = action.payload.data 
           // Compare with current announcements before replacing 
       if (JSON.stringify(newData) !== JSON.stringify(state.announcements)) 
          { state.announcements = newData; }
      })
      .addCase(receiveAnnouncement.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export default Announcement_Slice.reducer;
