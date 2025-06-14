import { createSlice, createAsyncThunk, isRejectedWithValue } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";

export const createTask = createAsyncThunk("/create_task", async(payload,  { rejectWithValue })=>{
    console.log("in slice", payload)
    try{
        const res = await axiosInstance.post("/task/create_task", payload)
    return res.data 
    }
    catch(err){
        return rejectWithValue(err.response.data)
    }
   
})


const taskSlice = createSlice({
    name: "task",
    initialState:{
        task:[],
       loading:false , error:null
    },

    reducers:{},
    extraReducers: (builder)=>{
        builder
        .addCase(createTask.pending, (state,action)=>{
            state.loading = true
        })
        .addCase(createTask.fulfilled, (state, action)=>{
            state.task.push(action.payload)
            state.loading = false
        })
        .addCase(createTask.rejected, async(state, action)=>{
            state.loading = false;
           state.error = action.error.message;
        })
    }

})

export default taskSlice.reducer