import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";

// Create Ticket
export const createTicket = createAsyncThunk("ticket/create_ticket", async (payload, { rejectWithValue }) => {
  try {
    console.log(payload)
    const res = await axiosInstance.post("/ticket/create_tickets", payload);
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

export const fetchTicketChat = createAsyncThunk("tickets/fetch_ticketChat", async(ticketId, {rejectWithValue})=>{
  try{
    const res = await axiosInstance.get(`/ticket/${ticketId}`)
    return res.data

  }catch(err){
   return rejectWithValue(err.response.data)
  }
})

// Update Ticket
export const updateTicket = createAsyncThunk("tickets/updateTicket", async ({ update, ticketId }, { rejectWithValue }) => {
  try {
 console.log(update, ticketId)
    const res = await axiosInstance.put(`/ticket/${ticketId}`, {update});
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response.data);
  }
});

const ticketSlice = createSlice({
  name: "ticket",
  initialState: {
    tickets: [],
    ticketChats:[],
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
        console.log(action.payload)
        state.tickets.push(action.payload); // assuming payload is the newly created ticket
        console.log(state.tickets)
      })
      .addCase(createTicket.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })


      // getTicketChat
       .addCase(fetchTicketChat.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTicketChat.fulfilled, (state, action) => {
        state.loading = false;
        console.log(action.payload)
        state.ticketChats = action.payload; // assuming payload is the newly created ticket
        console.log(state.ticketChats)
        
      })
      .addCase(fetchTicketChat.rejected, (state, action) => {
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
        const updated = action.payload.updatedTicket;
        console.log(updated)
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
