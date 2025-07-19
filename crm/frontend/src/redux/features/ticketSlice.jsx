import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";

// Create Ticket
export const createTicket = createAsyncThunk("ticket/create_ticket", async (payload, { rejectWithValue }) => {
  try {
    console.log(payload)
    const res = await axiosInstance.post("/ticket/create_ticket", payload);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response.data);
  }
});

// Fetch All Tickets
export const fetchTicket = createAsyncThunk("tickets/fetch_ticket", async (_, { rejectWithValue }) => {
  try {
    const res = await axiosInstance.get("/ticket");
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response.data);
  }
});

// Update Ticket
export const updateTicket = createAsyncThunk("tickets/updateTicket", async ({ update, id }, { rejectWithValue }) => {
  try {
    const res = await axiosInstance.put(`/ticket/${id}`, update);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response.data);
  }
});

const ticketSlice = createSlice({
  name: "ticket",
  initialState: {
    tickets: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Tickets
      .addCase(fetchTicket.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTicket.fulfilled, (state, action) => {
        state.loading = false;
        state.tickets = action.payload; // assuming action.payload is an array of tickets
      })
      .addCase(fetchTicket.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      // Create Ticket
      .addCase(createTicket.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTicket.fulfilled, (state, action) => {
        state.loading = false;
        state.tickets.push(action.payload); // assuming payload is the newly created ticket
      })
      .addCase(createTicket.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      // Update Ticket
      .addCase(updateTicket.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTicket.fulfilled, (state, action) => {
        state.loading = false;
        const updated = action.payload;
        const index = state.tickets.findIndex((t) => t._id === updated._id);
        if (index !== -1) {
          state.tickets[index] = updated;
        }
      })
      .addCase(updateTicket.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export default ticketSlice.reducer;
