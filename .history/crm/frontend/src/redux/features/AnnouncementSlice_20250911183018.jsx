import axiosInstance from '../../axios_utilities/axios_instance'
import {createSlice, createAsyncThunk } from '@reduxjs/toolkit'


export const sendAnnouncement = createAsyncThunk("send/annoucment", async({annouceData})=>{
    console.log(emailMessage)
const res = await axiosInstance.post("/announcement/create_announcement",annouceData)
return res.data
})

export const receiveAnnouncement = createAsyncThunk("receive/Announcement", async()=>{
     console.log(emailMessage)
    const res = await axiosInstance.post("/announcement/get_announcement", emailMessage)
    return res.data
})


const Announcement_Slice = createSlice({
    name:"announcement",
    initialState:{  loading:false,
        error:null},

    reducers:{},
    extraReducers: (builder)=>{
       builder

    //    for individual email compose
       .addCase(sendSingleEmails.pending, (state)=>{
           state.loading = true
       })
       .addCase(sendSingleEmails.fulfilled, (state,action)=>{
        state.loading = false
       })
       .addCase(sendSingleEmails.rejected, (state,action)=>{
        state.loading = false
        state.error = action.error.message
       })

        //    for bulk email compose
       .addCase(sendBulkEmails.pending, (state)=>{
           state.loading = true
       })
       .addCase(sendBulkEmails.fulfilled, (state,action)=>{
        state.loading = false
       })
       .addCase(sendBulkEmails.rejected, (state,action)=>{
        state.loading = false
        state.error = action.error.message
       })
    }
})

export default Announcement_Slice.reducer