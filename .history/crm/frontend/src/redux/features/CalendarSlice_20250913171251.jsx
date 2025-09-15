import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";




export const getCalendarEvents = createAsyncThunk("calendar/getEvents", async()=>{
    const res = await axiosInstance.get('/calendar/get_calendarevents')
    // console.log(res.data)
    return res.data
})

export const createCalenderEvents = createAsyncThunk('calendar/createEvents', async(calendarEvent,{rejectWithValue})=>{
   
   try{
  const res = await axiosInstance.post('/calendar/createCalenderEvent',calendarEvent )

    return res.data
   }
   catch(err){
    return rejectWithValue(err.response.data)
   }
  

})

export const updateCalendarEvents = createAsyncThunk("/calendar/update_calendar", async({id, update}, {rejectWithValue})=>{
    try{
        console.log(id, update)
  const res = await axiosInstance.put(`/calendar/${id}`, update)
  return res.data
    }catch(err){
  return rejectWithValue(err.response.data)
    }
})

export const deleteCalenderEvents = createAsyncThunk('calendar/deleteEvents', async(id)=>{
    console.log("trying to delete", id)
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
               
               reducers:{},
               extraReducers:(builder)=>{
                 builder

                //  for creating calender events
            .addCase(createCalenderEvents.pending, (state)=>{
                state.loading = true
            })

                .addCase(createCalenderEvents.fulfilled, (state, action)=>{
                    console.log(action.payload)
                    state.loading = false;
                    state.calenderEvents = [...state.calenderEvents, action.payload.savedEvents]
                })

                .addCase(createCalenderEvents.rejected, (state, action) => {
  state.loading = false;
  state.error = action.payload?.message || "Something went wrong";
})
            //  for fetching calender event
            .addCase(getCalendarEvents.fulfilled, (state,action)=>{
                state.loading = false
                state.calenderEvents = action.payload
            })
         

                // for deleting calender event
                .addCase(deleteCalenderEvents.fulfilled, (state,action)=>{
                    console.log(action.payload.id)
                   const event_Id = action.payload.id;
                   state.calenderEvents = state.calenderEvents.filter((events,_)=>(events._id !== event_Id))
                })

                   // for clearing notfication of calender event
                .addCase(updateCalendarEvents.fulfilled, (state,action)=>{
                    
                   const updatedEvent= action.payload.calendarEve;
                   state.calenderEvents = state.calenderEvents.map((events,_)=>(events._id === updatedEvent._id ? updatedEvent : evernt))
                })

               }







})

export default calenderSlice.reducer