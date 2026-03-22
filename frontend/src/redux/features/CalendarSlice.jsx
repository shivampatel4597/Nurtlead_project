import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";




export const getCalendarEvents = createAsyncThunk("calendar/getEvents", async () => {
    const res = await axiosInstance.get('/calendar/get_calendarevents')
   
    return res.data
})

export const createCalenderEvents = createAsyncThunk('calendar/createEvents', async (calendarEvent, { rejectWithValue }) => {

    try {
        const res = await axiosInstance.post('/calendar/createCalenderEvent', calendarEvent)

        return res.data
    }
    catch (err) {
        return rejectWithValue(err.response.data)
    }


})

export const updateCalendarEvents = createAsyncThunk("/calendar/update_calendar", async ({ id, update }, { rejectWithValue }) => {
    try {
    
        const res = await axiosInstance.put(`/calendar/${id}`, update)
        console.log(res.data)
        return res.data
    } catch (err) {
        return rejectWithValue(err.response.data)
    }
})

export const deleteCalenderEvents = createAsyncThunk('calendar/deleteEvents', async (id) => {
  
    const res = await axiosInstance.delete(`/calendar/delete_calendarevents/${id}`)
    console.log(res.data)
    return res.data
})


export const calenderSlice = createSlice({
    name: "calendar",
    initialState: {
        calenderEvents: [],

        loading: false,
        error: null
    },

    reducers: {},
    extraReducers: (builder) => {
        builder

            //  for creating calender events

            .addCase(createCalenderEvents.fulfilled, (state, action) => {

                state.calenderEvents = [...state.calenderEvents, action.payload.result.Created_Event]
            })


            //  for fetching calender event
            .addCase(getCalendarEvents.fulfilled, (state, action) => {
                state.loading = false
                state.calenderEvents = action.payload.result
            })


            // for deleting calender event
            .addCase(deleteCalenderEvents.fulfilled, (state, action) => {
                console.log(action.payload)
                console.log(action.payload.id)
                const event_Id = action.payload.result.id;
                state.calenderEvents = state.calenderEvents.filter((events, _) => (events.id !== event_Id))
            })

            // for clearing notfication of calender event
            .addCase(updateCalendarEvents.fulfilled, (state, action) => {
        
                const updatedEvent = action.payload.result;
                console.log(updatedEvent)
                state.calenderEvents = state.calenderEvents.map((event, _) => (event.id === updatedEvent.id ? updatedEvent : event))
            })

    }







})

export default calenderSlice.reducer