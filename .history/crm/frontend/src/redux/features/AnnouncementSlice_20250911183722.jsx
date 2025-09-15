import axiosInstance from '../../axios_utilities/axios_instance'
import {createSlice, createAsyncThunk } from '@reduxjs/toolkit'


export const sendAnnouncement = createAsyncThunk("send/annoucment", async({annouceData})=>{

const res = await axiosInstance.post("/announcement/create_announcement",annouceData)
return res.data
})

export const receiveAnnouncement = createAsyncThunk("receive/Announcement", async()=>{

    const res = await axiosInstance.get("/announcement/get_announcement")
    return res.data
})


const Announcement_Slice = createSlice({
    name:"announcement",
    initialState:{annoucement:"" ,
         loading:false,
        error:null},

    reducers:{},
    extraReducers: (builder)=>{
       builder

    //    for sending announcement
       .addCase(sendAnnouncement.pending, (state)=>{
           state.loading = true
       })
       .addCase(sendAnnouncement.fulfilled, (state,action)=>{
        state.loading = false
       })
       .addCase(sendAnnouncement.rejected, (state,action)=>{
        state.loading = false
        state.error = action.error.message
       })

        //    for receiving annoucements
       .addCase(receiveAnnouncement.pending, (state)=>{
           state.loading = true
       })
       .addCase(receiveAnnouncement.fulfilled, (state,action)=>{
        state.loading = false
       })
       .addCase(receiveAnnouncement.rejected, (state,action)=>{
        state.loading = false
        state.error = action.error.message
       })
    }
})

export default Announcement_Slice.reducer